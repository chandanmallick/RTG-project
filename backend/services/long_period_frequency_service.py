"""Unified 1-minute Long-Period and Event-Period Frequency Analysis service."""
from __future__ import annotations

import asyncio
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta
import math
import os
from typing import Any, Dict, List, Optional

from python_calamine import load_workbook as load_calamine_workbook

from services.curve_frequency_service import load_curve_frequency_range
from services.db_handler import MongoService


def _clean(value: Any) -> str:
    return str(value or "").strip()


def _to_float(value: Any) -> Optional[float]:
    try:
        num = float(value)
        return round(num, 2) if math.isfinite(num) else None
    except (TypeError, ValueError):
        return None


def _date_list(start_date: str, end_date: str) -> List[str]:
    cur = date.fromisoformat(start_date)
    end = date.fromisoformat(end_date)
    if end < cur:
        raise ValueError("End date must be on or after start date.")
    if (end - cur).days + 1 > 31:
        raise ValueError("Select at most 31 days per analysis.")
    out: List[str] = []
    while cur <= end:
        out.append(cur.isoformat())
        cur += timedelta(days=1)
    return out


def _build_1min_timeline(start_dt: datetime, end_dt: datetime) -> List[str]:
    cur = start_dt.replace(second=0, microsecond=0)
    end = end_dt.replace(second=0, microsecond=0)
    out: List[str] = []
    while cur <= end:
        out.append(cur.strftime("%Y-%m-%dT%H:%M"))
        cur += timedelta(minutes=1)
    return out


def _normalize_state_key(name: str) -> str:
    text = _clean(name).upper().replace("_", " ").replace("-", " ")
    text = " ".join(text.split())
    aliases = {
        "WB": "WEST BENGAL",
        "W BENGAL": "WEST BENGAL",
        "W. BENGAL": "WEST BENGAL",
        "WBPDCL": "WEST BENGAL",
        "CESC": "WEST BENGAL",
        "DPL": "WEST BENGAL",
        "WESTBENGAL": "WEST BENGAL",
        "BSEB": "BIHAR",
        "JSEB": "JHARKHAND",
        "GRIDCO": "ODISHA",
        "ORISSA": "ODISHA",
    }
    return aliases.get(text, text)


def _read_curve_raw_state_actuals(day_iso: str, curve_headers: List[str]) -> Dict[str, Dict[str, Optional[float]]]:
    """Read 30-sec data from Curve file 'Raw' sheet (header row 1, data rows 3:2882) and convert to 1-min."""
    from routes.psp_routes import curve_file_name_for_date, get_psp_config_with_curve_defaults, path_exists_with_timeout

    result: Dict[str, Dict[str, Optional[float]]] = {h: {} for h in curve_headers if h}
    if not result:
        return result

    config = get_psp_config_with_curve_defaults()
    curve_dir = _clean(config.get("curve_file_dir"))
    if not curve_dir:
        return result
    file_path = os.path.join(curve_dir, curve_file_name_for_date(day_iso))
    exists, _ = path_exists_with_timeout(file_path)
    if not exists:
        return result

    wb = load_calamine_workbook(file_path)
    try:
        if "Raw" not in wb.sheet_names:
            return result
        rows = wb.get_sheet_by_name("Raw").to_python(skip_empty_area=False)
    finally:
        wb.close()

    if not rows:
        return result

    # Header is 1st row (index 0)
    header_idx_map: Dict[str, int] = {}
    for idx, cell in enumerate(rows[0]):
        key = _clean(cell).lower()
        if key and key not in header_idx_map:
            header_idx_map[key] = idx

    target_cols = {
        h: header_idx_map.get(h.lower())
        for h in result
        if header_idx_map.get(h.lower()) is not None
    }
    if not target_cols:
        return result

    # Data is 30sec interval, rows 3:2882 (1-indexed) -> slices rows[2:2882]
    data_rows = rows[2:2882]
    buckets: Dict[str, Dict[str, List[float]]] = {h: defaultdict(list) for h in target_cols}

    for row_offset, row in enumerate(data_rows):
        minute_idx = row_offset // 2
        if minute_idx >= 1440:
            break
        ts = f"{day_iso}T{minute_idx // 60:02d}:{minute_idx % 60:02d}"
        for h, col_idx in target_cols.items():
            if col_idx < len(row):
                num = _to_float(row[col_idx])
                if num is not None:
                    buckets[h][ts].append(num)

    for h, ts_map in buckets.items():
        for ts, vals in ts_map.items():
            result[h][ts] = round(sum(vals) / len(vals), 2) if vals else None
    return result


def _expand_96_blocks_to_1min(day_iso: str, blocks: List[Any]) -> Dict[str, Optional[float]]:
    out: Dict[str, Optional[float]] = {}
    for b_idx in range(min(96, len(blocks or []))):
        val = _to_float(blocks[b_idx])
        if val is None:
            continue
        start_min = b_idx * 15
        for m in range(start_min, start_min + 15):
            ts = f"{day_iso}T{m // 60:02d}:{m % 60:02d}"
            out[ts] = val
    return out


def _match_crms_messages(entity: Dict[str, Any], messages: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    tokens = {
        _clean(entity.get(k)).lower()
        for k in ("crms_utility_name", "plant_name", "wbes_name", "mis_name", "curve_actual")
        if _clean(entity.get(k))
    }
    matched: List[Dict[str, Any]] = []
    for m in messages or []:
        cats = [str(c).lower() for c in (m.get("category") or [])]
        issued_to = [str(x).strip().lower() for x in (m.get("issued_to") or [])]
        is_freq_msg = any("freq" in c for c in cats) or "all" in issued_to or not issued_to
        entity_hit = any(
            t and (t in target or target in t)
            for t in tokens
            for target in issued_to
        )
        if is_freq_msg or entity_hit:
            matched.append(m)
    return matched


def _norm_header(value: Any) -> str:
    return " ".join(str(value or "").strip().upper().split())


def _parse_er_web_ts(val: Any) -> Optional[str]:
    if val is None or val == "":
        return None
    if isinstance(val, datetime):
        return val.strftime("%Y-%m-%dT%H:%M")
    if isinstance(val, date):
        return datetime(val.year, val.month, val.day).strftime("%Y-%m-%dT%H:%M")
    if isinstance(val, (int, float)):
        try:
            dt = datetime(1899, 12, 30) + timedelta(days=float(val))
            return dt.strftime("%Y-%m-%dT%H:%M")
        except Exception:
            return None
    s = str(val).strip()
    for fmt in ("%d-%m-%Y %H:%M:%S", "%d-%m-%Y %H:%M", "%Y-%m-%d %H:%M:%S", "%Y-%m-%d %H:%M", "%Y-%m-%dT%H:%M:%S", "%Y-%m-%dT%H:%M", "%d/%m/%Y %H:%M:%S", "%d/%m/%Y %H:%M"):
        try:
            return datetime.strptime(s, fmt).strftime("%Y-%m-%dT%H:%M")
        except ValueError:
            pass
    return None


def _load_er_web_generator_actuals(
    days: List[str],
    scada_headers: List[str],
    er_web_root: Any,
) -> Dict[str, Dict[str, Optional[float]]]:
    """Read 1-minute generator actuals (MW) from ER_THERMAL_GEN_ddmmyyyy.xlsx using SCADA Actual Name."""
    result: Dict[str, Dict[str, Optional[float]]] = defaultdict(dict)
    if not scada_headers:
        return result
    norm_targets = {_norm_header(sh): sh for sh in scada_headers if _norm_header(sh)}
    for day_iso in days:
        try:
            dt_day = date.fromisoformat(day_iso)
            source = er_web_root / f"ER_THERMAL_GEN_{dt_day:%d%m%Y}.xlsx"
            if not source.is_file():
                continue
            wb = load_calamine_workbook(str(source))
            sheet_name = "DATA" if "DATA" in wb.sheet_names else wb.sheet_names[0]
            rows = wb.get_sheet_by_name(sheet_name).to_python()
            key_row_idx = None
            for idx, row in enumerate(rows[:15]):
                first = _norm_header(row[0] if row else "")
                if first in {"DATE AND TIME", "DATE & TIME", "DATETIME", "DATE/TIME", "DATE_TIME"}:
                    key_row_idx = idx
                    break
            if key_row_idx is None or key_row_idx < 1:
                continue
            header_row = rows[key_row_idx - 1]
            col_map: Dict[str, int] = {}
            for col_idx, cell in enumerate(header_row):
                nh = _norm_header(cell)
                if nh in norm_targets and norm_targets[nh] not in col_map:
                    col_map[norm_targets[nh]] = col_idx
            if not col_map:
                continue
            for row in rows[key_row_idx + 1:]:
                if not row:
                    continue
                ts = _parse_er_web_ts(row[0])
                if not ts:
                    continue
                row_len = len(row)
                for shdr, col_idx in col_map.items():
                    if col_idx < row_len:
                        val = _to_float(row[col_idx])
                        if val is not None:
                            result[shdr][ts] = val
        except Exception:
            continue
    return result


def _classify_gen_type(fuel_type: str, name: str, scada_hdr: str) -> str:
    ft = _norm_header(fuel_type)
    nm = _norm_header(f"{name} {scada_hdr}")
    if any(k in ft for k in ("HYD", "PSP", "WATER")) or any(k in nm for k in (" HPS", " HEP", "HYDRO", "PSP")):
        return "Hydro"
    if any(k in ft for k in ("SOLAR", "WIND", "RE")):
        return "RE / Other"
    return "Thermal"


def _parse_outage_dt(val: Any) -> Optional[datetime]:
    s = _clean(val)
    if not s:
        return None
    for fmt in ("%Y-%m-%d %H:%M:%S", "%Y-%m-%d %H:%M", "%Y-%m-%dT%H:%M:%S", "%Y-%m-%dT%H:%M", "%d/%m/%Y %H:%M", "%d-%m-%Y %H:%M"):
        try:
            return datetime.strptime(s[:19], fmt)
        except ValueError:
            pass
    return None


def _norm_station_token(val: Any) -> str:
    s = _norm_header(val)
    for suffix in (" TPS", " STPS", " STPP", " TPP", " HPS", " HEP", " PP", " STAGE", " STG"):
        if s.endswith(suffix):
            s = s[: -len(suffix)].strip()
    return "".join(ch for ch in s if ch.isalnum())


def _load_installed_capacities(db: MongoService, rtg_ids: List[str]) -> Dict[str, float]:
    """Fetch effective_capacity (fallback installed_capacity) from RTG generator/get_details API with MongoDB caching."""
    from routes.frequency_routes import get_legacy_session_no_verify
    from services.token_service import TokenService

    caps: Dict[str, float] = {}
    if not rtg_ids:
        return caps

    cache_col = db.db["rtg_generator_details"]
    for doc in cache_col.find({"plant_id": {"$in": rtg_ids}}, {"_id": 0, "plant_id": 1, "effective_capacity": 1, "installed_capacity": 1, "raw": 1}):
        raw_d = doc.get("raw") or {}
        val = _to_float(doc.get("effective_capacity") or raw_d.get("effective_capacity") or doc.get("installed_capacity"))
        if val is not None and val > 0:
            caps[_clean(doc.get("plant_id"))] = val

    missing = [pid for pid in rtg_ids if pid not in caps]
    if not missing:
        return caps

    rtg_cfg = db.pipeline_config_collection.find_one({"config_type": "RTG"})
    if not rtg_cfg:
        return caps
    try:
        token = TokenService.get_token(rtg_cfg["rtg_token_url"], rtg_cfg["rtg_username"], rtg_cfg["rtg_password"])
    except Exception:
        return caps

    headers = {"Authorization": f"Token {token}"}
    session = get_legacy_session_no_verify()

    def _fetch_one_cap(pid: str):
        try:
            url = f"https://rtgapi.grid-india.in/sendData/generator/get_details/{pid}/"
            r = session.get(url, headers=headers, timeout=10)
            if r.status_code == 200:
                data = r.json() or {}
                ec = _to_float(data.get("effective_capacity") or data.get("installed_capacity"))
                if ec is not None and ec > 0:
                    return pid, ec, data
        except Exception:
            pass
        return pid, None, None

    with ThreadPoolExecutor(max_workers=10) as pool:
        for pid, ec, raw in pool.map(_fetch_one_cap, missing):
            if ec is not None:
                caps[pid] = ec
                try:
                    cache_col.update_one(
                        {"plant_id": pid},
                        {"$set": {
                            "plant_id": pid,
                            "effective_capacity": ec,
                            "installed_capacity": _to_float((raw or {}).get("installed_capacity")) or ec,
                            "raw": raw,
                            "updated_at": datetime.utcnow().isoformat(),
                        }},
                        upsert=True,
                    )
                except Exception:
                    pass
    return caps


def _load_crms_unit_outages(db: MongoService, days: List[str], start_dt: datetime, end_dt: datetime) -> List[Dict[str, Any]]:
    from routes.pipeline_routes import fetch_generation_outage_history_rows

    rows: List[Dict[str, Any]] = []
    seen_keys = set()
    lookback_start = (date.fromisoformat(days[0]) - timedelta(days=30)).isoformat()
    try:
        hist_rows, _, _ = fetch_generation_outage_history_rows(db, lookback_start, days[-1])
        for r in hist_rows or []:
            elem = _clean(r.get("ELEMENT_NAME"))
            if not elem:
                continue
            station = elem.split(" - ")[0].strip() if " - " in elem else elem
            t_start = _parse_outage_dt(r.get("Tripped_Time") or f"{r.get('OUTAGE_DATE', '')} {r.get('OUTAGE_TIME', '')}".strip())
            t_end = _parse_outage_dt(r.get("Synchronization_Time") or r.get("exprecteTimeOfRestoration"))
            if t_start and t_start > end_dt:
                continue
            if t_end and t_end < start_dt:
                continue
            key = (_norm_header(elem), _clean(r.get("Tripped_Time")))
            if key in seen_keys:
                continue
            seen_keys.add(key)
            rows.append({
                "station_token": _norm_station_token(station),
                "station_raw": _norm_header(station),
                "unit_name": elem,
                "capacity_mw": _to_float(r.get("INSTALLED_CAPACITY")),
                "outage_type": _clean(r.get("TYPE")),
                "reason": _clean(r.get("OUT_REASON")),
                "outage_time": _clean(r.get("Tripped_Time") or f"{r.get('OUTAGE_DATE', '')} {r.get('OUTAGE_TIME', '')}".strip()),
                "revival_time": _clean(r.get("Synchronization_Time") or r.get("exprecteTimeOfRestoration") or "Continuing"),
                "_t_start": t_start,
                "_t_end": t_end,
            })
    except Exception:
        pass

    try:
        cur_doc = db.db["rtg_current_crms_outages"].find_one({}, {"_id": 0, "groups": 1}) or {}
        existing_units = {_norm_header(x["unit_name"]) for x in rows}
        for grp in (cur_doc.get("groups") or {}).values():
            for r in grp or []:
                station = _clean(r.get("station_name") or r.get("unit_name"))
                unit_nm = _clean(r.get("unit_name") or station)
                if not station or _norm_header(unit_nm) in existing_units:
                    continue
                t_start = _parse_outage_dt(f"{r.get('outage_date', '')} {r.get('outage_time', '')}".strip())
                t_end = _parse_outage_dt(r.get("expected_revival"))
                if t_start and t_start > end_dt:
                    continue
                if t_end and t_end < start_dt:
                    continue
                existing_units.add(_norm_header(unit_nm))
                rows.append({
                    "station_token": _norm_station_token(station),
                    "station_raw": _norm_header(station),
                    "unit_name": unit_nm,
                    "capacity_mw": _to_float(r.get("capacity_mw")),
                    "outage_type": _clean(r.get("outage_type")),
                    "reason": _clean(r.get("reason")),
                    "outage_time": _clean(f"{r.get('outage_date', '')} {r.get('outage_time', '')}".strip() or "Active"),
                    "revival_time": _clean(r.get("expected_revival") or "Continuing"),
                    "_t_start": t_start,
                    "_t_end": t_end,
                })
    except Exception:
        pass
    return rows


def _compute_capacity_on_bar_series(
    installed_cap: Optional[float],
    matched_outages: List[Dict[str, Any]],
    timeline_dts: List[datetime],
) -> List[Optional[float]]:
    if installed_cap is None or installed_cap <= 0:
        return [None] * len(timeline_dts)
    if not matched_outages:
        return [round(installed_cap, 2)] * len(timeline_dts)
    out: List[Optional[float]] = []
    for dt_pt in timeline_dts:
        out_mw = 0.0
        for o in matched_outages:
            cap = o.get("capacity_mw") or 0.0
            ts_s = o.get("_t_start")
            ts_e = o.get("_t_end")
            if (ts_s is None or ts_s <= dt_pt) and (ts_e is None or dt_pt <= ts_e):
                out_mw += float(cap)
        out.append(max(0.0, round(installed_cap - out_mw, 2)))
    return out


def _norm_unit_key(val: Any) -> str:
    return "".join(ch for ch in _norm_header(val) if ch.isalnum())


def _match_gen_outages(
    g: Dict[str, Any],
    outage_rows: List[Dict[str, Any]],
    unit_to_plant_ids: Optional[Dict[str, set]] = None,
) -> List[Dict[str, Any]]:
    import re

    gen_ids = {x for x in (_clean(g.get("plant_id")), _clean(g.get("rtg_plant_id"))) if x}
    primary_tokens = {
        _norm_station_token(g.get("plant_name")),
        _norm_station_token(g.get("wbes_name")),
        _norm_station_token(g.get("rtg_plant_name")),
    }
    primary_tokens = {c for c in primary_tokens if len(c) >= 3}
    scada_token = _norm_station_token(g.get("scada_header"))
    all_tokens = set(primary_tokens)
    if len(scada_token) >= 3:
        all_tokens.add(scada_token)
    if not all_tokens and not gen_ids:
        return []

    matched: List[Dict[str, Any]] = []
    seen_units = set()
    u_map = unit_to_plant_ids or {}
    for o in outage_rows:
        ukey = _norm_unit_key(o.get("unit_name"))
        if ukey and ukey in u_map:
            if not (gen_ids & u_map[ukey]):
                continue
            if o["unit_name"] not in seen_units:
                seen_units.add(o["unit_name"])
                matched.append({k: v for k, v in o.items() if k not in {"station_token", "station_raw"}})
            continue

        st = o["station_token"]
        raw_st = o.get("station_raw") or ""
        if not st:
            continue
        paren_m = re.search(r"\(([^)]+)\)", raw_st)
        if paren_m:
            qual = _norm_station_token(paren_m.group(1))
            if qual and not any(t == qual or (len(t) >= 4 and len(qual) >= 4 and (t in qual or qual in t)) for t in primary_tokens):
                continue

        if any(t == st or (len(t) >= 4 and len(st) >= 4 and (t in st or st in t)) for t in all_tokens):
            if o["unit_name"] not in seen_units:
                seen_units.add(o["unit_name"])
                matched.append({k: v for k, v in o.items() if k not in {"station_token", "station_raw"}})
    return matched


async def compute_long_period_plots(
    start_date: str,
    end_date: str,
    start_time: Optional[str] = None,
    end_time: Optional[str] = None,
) -> Dict[str, Any]:
    from routes.frequency_routes import (
        THERMAL_GENERATION_ROOT,
        fetch_crms_frequency_messages,
        fetch_rtg_schedule_raw,
        fetch_wbes_schedule_raw,
        get_wbes_identifier,
        normalize_wbes_identifier,
    )

    days = _date_list(start_date, end_date)
    st_time = _clean(start_time) or "00:00"
    en_time = _clean(end_time) or "23:59"
    start_dt = datetime.fromisoformat(f"{days[0]}T{st_time[:5]}:00")
    end_dt = datetime.fromisoformat(f"{days[-1]}T{en_time[:5]}:00")
    if end_dt < start_dt:
        raise ValueError("End timestamp must be after start timestamp.")

    timeline = _build_1min_timeline(start_dt, end_dt)

    # 1. Frequency from Curve file (30s -> 1min)
    curve_freq = load_curve_frequency_range(days[0], days[-1], refresh=False)
    freq_buckets: Dict[str, List[float]] = defaultdict(list)
    for pt in curve_freq.get("points") or []:
        ts = _clean(pt.get("timestamp"))[:16]
        val = _to_float(pt.get("frequency"))
        if ts and val is not None and val >= 45:
            freq_buckets[ts].append(val)
    freq_series = [
        round(sum(freq_buckets[ts]) / len(freq_buckets[ts]), 3) if freq_buckets.get(ts) else None
        for ts in timeline
    ]

    # 2. Load mappings and units_data state/utility/fuel metadata
    db = MongoService()
    mappings = list(db.map_collection.find({}, {"_id": 0}))
    units_meta: Dict[str, Dict[str, str]] = {}
    unit_to_plant_ids: Dict[str, set] = defaultdict(set)
    for u in db.db["units_data"].find({"ACTIVE": 1}, {"_id": 0, "plant_id": 1, "rtg_plant_id": 1, "Unit_Name": 1, "state_name": 1, "owner_name": 1, "utility_type": 1, "fuel_type": 1, "FuelName": 1}):
        pid = _clean(u.get("plant_id"))
        rpid = _clean(u.get("rtg_plant_id"))
        ukey = _norm_unit_key(u.get("Unit_Name"))
        if ukey:
            if pid:
                unit_to_plant_ids[ukey].add(pid)
            if rpid:
                unit_to_plant_ids[ukey].add(rpid)
        if pid and pid not in units_meta:
            units_meta[pid] = {
                "state_name": _normalize_state_key(u.get("state_name") or u.get("owner_name") or ""),
                "utility_type": _clean(u.get("utility_type")),
                "owner_name": _clean(u.get("owner_name")),
                "fuel_type": _clean(u.get("fuel_type") or u.get("FuelName") or ""),
            }

    state_rows = [
        m for m in mappings
        if m.get("is_state") and _clean(m.get("plant_id")) not in {"STATE_ER", "SYSTEM_FREQUENCY"}
    ]
    gen_rows = [
        m for m in mappings
        if not m.get("is_state") and not m.get("is_frequency") and _clean(m.get("plant_id")) != "SYSTEM_FREQUENCY"
    ]

    # 3. State Actuals from Curve "Raw" sheet (30s -> 1min) & Schedules from WBES
    curve_headers = sorted({_clean(s.get("curve_actual")) for s in state_rows if _clean(s.get("curve_actual"))})
    state_actual_by_hdr: Dict[str, Dict[str, Optional[float]]] = {h: {} for h in curve_headers}
    for day_iso in days:
        day_raw = _read_curve_raw_state_actuals(day_iso, curve_headers)
        for h, ts_map in day_raw.items():
            state_actual_by_hdr[h].update(ts_map)

    wbes_names = sorted({get_wbes_identifier(s) for s in state_rows if get_wbes_identifier(s)})
    state_sched_by_wbes: Dict[str, Dict[str, Optional[float]]] = defaultdict(dict)
    for day_iso in days:
        if not wbes_names:
            continue
        try:
            ddmmyyyy = datetime.fromisoformat(day_iso).strftime("%d-%m-%Y")
            raw_wbes = fetch_wbes_schedule_raw(ddmmyyyy, wbes_names, force_refresh=False) or []
            for item in raw_wbes:
                if not isinstance(item, dict):
                    continue
                acr = normalize_wbes_identifier(item.get("Acronym"))
                vals = (item.get("NetScheduleSummary") or {}).get("TotalNetSchdAmount") or []
                state_sched_by_wbes[acr].update(_expand_96_blocks_to_1min(day_iso, vals))
        except Exception:
            pass

    # 4. Generator RTG Schedule & DC (parallel) + ER_WEB Actuals (1-min)
    rtg_ids = sorted({_clean(g.get("rtg_plant_id") or g.get("plant_id")) for g in gen_rows if _clean(g.get("rtg_plant_id") or g.get("plant_id"))})
    gen_rtg_sched: Dict[str, Dict[str, Optional[float]]] = defaultdict(dict)
    gen_rtg_dc: Dict[str, Dict[str, Optional[float]]] = defaultdict(dict)

    def _fetch_one_rtg(day_iso: str, pid: str):
        try:
            res = fetch_rtg_schedule_raw(day_iso, pid) or {}
            return day_iso, pid, res.get("schedule") or [], res.get("dc") or []
        except Exception:
            return day_iso, pid, [], []

    def _has_nonzero(arr: List[Any]) -> bool:
        return any(abs(_to_float(x) or 0.0) > 1e-6 for x in (arr or []))

    rtg_sched_nonzero: Dict[tuple, bool] = {}
    rtg_dc_nonzero: Dict[tuple, bool] = {}
    tasks = [(d, pid) for d in days for pid in rtg_ids]
    if tasks:
        with ThreadPoolExecutor(max_workers=10) as pool:
            for day_iso, pid, sched_arr, dc_arr in pool.map(lambda args: _fetch_one_rtg(*args), tasks):
                rtg_sched_nonzero[(day_iso, pid)] = _has_nonzero(sched_arr)
                rtg_dc_nonzero[(day_iso, pid)] = _has_nonzero(dc_arr)
                if sched_arr:
                    gen_rtg_sched[pid].update(_expand_96_blocks_to_1min(day_iso, sched_arr))
                if dc_arr:
                    gen_rtg_dc[pid].update(_expand_96_blocks_to_1min(day_iso, dc_arr))

    # 4b. WBES fallback for ISGS & IPP generators when RTG schedule/DC is missing or all-zero
    wbes_fallback_by_day: Dict[str, Dict[str, List[str]]] = defaultdict(lambda: defaultdict(list))
    for g in gen_rows:
        pid = _clean(g.get("rtg_plant_id") or g.get("plant_id"))
        u_info = units_meta.get(_clean(g.get("plant_id"))) or units_meta.get(pid) or {}
        u_type = _clean(u_info.get("utility_type") or g.get("type") or "IPP").upper()
        if "STATE" in u_type:
            continue
        wbes_acr = normalize_wbes_identifier(get_wbes_identifier(g))
        if not pid or not wbes_acr:
            continue
        for day_iso in days:
            if not rtg_sched_nonzero.get((day_iso, pid)) or not rtg_dc_nonzero.get((day_iso, pid)):
                wbes_fallback_by_day[day_iso][wbes_acr].append(pid)

    for day_iso, acr_map in wbes_fallback_by_day.items():
        try:
            day_ddmmyyyy = date.fromisoformat(day_iso).strftime("%d-%m-%Y")
            wbes_res = fetch_wbes_schedule_raw(day_ddmmyyyy, list(acr_map.keys()))
            for item in wbes_res or []:
                acr = normalize_wbes_identifier(item.get("Acronym"))
                if acr not in acr_map:
                    continue
                w_sched = (item.get("NetScheduleSummary") or {}).get("TotalNetSchdAmount") or []
                decl = (item.get("DeclarationList") or [{}])[0]
                w_dc = ((decl.get("DeclarationData") or {}).get("ThermalDCJsonData") or {}).get("SellerInpOnbarAmount") or []
                for pid in acr_map[acr]:
                    if not rtg_sched_nonzero.get((day_iso, pid)) and _has_nonzero(w_sched):
                        gen_rtg_sched[pid].update(_expand_96_blocks_to_1min(day_iso, w_sched))
                    if not rtg_dc_nonzero.get((day_iso, pid)) and _has_nonzero(w_dc):
                        gen_rtg_dc[pid].update(_expand_96_blocks_to_1min(day_iso, w_dc))
        except Exception:
            pass

    scada_headers = sorted({_clean(g.get("scada_header")) for g in gen_rows if _clean(g.get("scada_header"))})
    gen_actual_by_scada: Dict[str, Dict[str, Optional[float]]] = (
        await asyncio.to_thread(_load_er_web_generator_actuals, days, scada_headers, THERMAL_GENERATION_ROOT)
        if scada_headers
        else {}
    )

    # 5. CRMS Deviation & Frequency messages + Unit Outages
    crms_messages: List[Dict[str, Any]] = []
    try:
        msgs, _ = await fetch_crms_frequency_messages(start_dt, end_dt)
        crms_messages = msgs or []
    except Exception:
        crms_messages = []

    crms_outages = await asyncio.to_thread(_load_crms_unit_outages, db, days, start_dt, end_dt)
    installed_caps = await asyncio.to_thread(_load_installed_capacities, db, rtg_ids)
    timeline_dts = [datetime.fromisoformat(f"{ts}:00") for ts in timeline]

    # 6. Assemble State, State-Generator, IPP, ISGS datasets
    state_gens_by_state: Dict[str, List[Dict[str, Any]]] = defaultdict(list)
    ipp_generators: List[Dict[str, Any]] = []
    isgs_generators: List[Dict[str, Any]] = []

    for g in gen_rows:
        pid = _clean(g.get("rtg_plant_id") or g.get("plant_id"))
        scada_hdr = _clean(g.get("scada_header"))
        u_info = units_meta.get(_clean(g.get("plant_id"))) or units_meta.get(pid) or {}
        u_type = _clean(u_info.get("utility_type") or g.get("type") or "IPP").upper()
        state_key = _normalize_state_key(g.get("state_name") or u_info.get("state_name") or "")
        gen_type = _classify_gen_type(u_info.get("fuel_type", ""), _clean(g.get("plant_name")), scada_hdr)

        sched_map = gen_rtg_sched.get(pid, {})
        dc_map = gen_rtg_dc.get(pid, {})
        act_map = gen_actual_by_scada.get(scada_hdr, {})

        dc_arr = [dc_map.get(ts) for ts in timeline]
        dc55_arr = [round(v * 0.55, 2) if v is not None else None for v in dc_arr]
        sched_arr = [sched_map.get(ts) for ts in timeline]
        act_arr = [act_map.get(ts) for ts in timeline]
        dev_arr = [
            round(a - s, 2) if (a is not None and s is not None) else None
            for a, s in zip(act_arr, sched_arr)
        ]

        has_any = any(v is not None for v in dc_arr) or any(v is not None for v in act_arr)
        if not has_any:
            continue

        matched_outages = _match_gen_outages(g, crms_outages, unit_to_plant_ids)
        inst_cap = installed_caps.get(pid)
        cap_on_bar_arr = _compute_capacity_on_bar_series(inst_cap, matched_outages, timeline_dts)
        clean_outages = [{k: v for k, v in o.items() if not k.startswith("_")} for o in matched_outages]

        gen_obj = {
            "id": _clean(g.get("plant_id")) or pid,
            "name": _clean(g.get("plant_name")) or pid,
            "rtg_plant_id": pid,
            "scada_header": scada_hdr,
            "mis_name": _clean(g.get("mis_name")),
            "utility_type": u_type,
            "gen_type": gen_type,
            "state_name": state_key,
            "installed_capacity": inst_cap,
            "actual_points": sum(1 for v in act_arr if v is not None),
            "schedule_points": sum(1 for v in sched_arr if v is not None),
            "dc": dc_arr,
            "dc55": dc55_arr,
            "capacity_on_bar": cap_on_bar_arr,
            "schedule": sched_arr,
            "actual": act_arr,
            "deviation": dev_arr,
            "crms_messages": _match_crms_messages(g, crms_messages),
            "outages": clean_outages,
        }

        if "STATE" in u_type and state_key:
            state_gens_by_state[state_key].append(gen_obj)
        elif u_type == "ISGS":
            isgs_generators.append(gen_obj)
        else:
            ipp_generators.append(gen_obj)

    states_out: List[Dict[str, Any]] = []
    for s in state_rows:
        sname = _normalize_state_key(s.get("plant_name"))
        wbes_key = normalize_wbes_identifier(get_wbes_identifier(s))
        curve_col = _clean(s.get("curve_actual"))
        sched_map = state_sched_by_wbes.get(wbes_key, {})
        act_map = state_actual_by_hdr.get(curve_col, {})

        sched_arr = [sched_map.get(ts) for ts in timeline]
        act_arr = [act_map.get(ts) for ts in timeline]
        dev_arr = [
            round(a - s_val, 2) if (a is not None and s_val is not None) else None
            for a, s_val in zip(act_arr, sched_arr)
        ]
        states_out.append({
            "id": _clean(s.get("plant_id")),
            "name": _clean(s.get("plant_name")),
            "wbes_name": get_wbes_identifier(s),
            "curve_actual": curve_col,
            "schedule": sched_arr,
            "actual": act_arr,
            "deviation": dev_arr,
            "crms_messages": _match_crms_messages(s, crms_messages),
            "generators": sorted(state_gens_by_state.get(sname, []), key=lambda x: x["name"]),
        })

    return {
        "success": True,
        "start_date": days[0],
        "end_date": days[-1],
        "start_time": timeline[0] if timeline else "",
        "end_time": timeline[-1] if timeline else "",
        "interval_minutes": 1,
        "timestamps": timeline,
        "frequency": freq_series,
        "crms_messages": crms_messages,
        "states": states_out,
        "ipp_generators": sorted(ipp_generators, key=lambda x: x["name"]),
        "isgs_generators": sorted(isgs_generators, key=lambda x: x["name"]),
    }

