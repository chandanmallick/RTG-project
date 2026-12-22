"""
Read-only, anchor-based parser and on-the-fly API comparison engine
for ERLDC Daily Power Supply Position (PSP) Excel reports (.xls / .xlsx).
"""

from __future__ import annotations

import os
import re
from datetime import datetime, timedelta
from typing import Any, Dict, List, Optional, Tuple

import xlrd
from openpyxl import load_workbook

PSP_EXCEL_BASE_DIR = r"\\10.3.95.200\HTTP-Access\Control_Room_Report\PSP"

_STATE_ALIASES = {
    "ORISSA": "ODISHA",
    "RAILWAYS": "RAILWAYS_ER ISTS",
    "RAILWAYS_ER": "RAILWAYS_ER ISTS",
    "RAILWAYS ER ISTS": "RAILWAYS_ER ISTS",
    "TOTAL": "REGION",
    "EASTERN REGION": "REGION",
    "EAST REGION": "REGION",
}

_MONTH_NUM_TO_ABBR = {
    1: "Jan", 2: "Feb", 3: "Mar", 4: "Apr", 5: "May", 6: "Jun",
    7: "Jul", 8: "Aug", 9: "Sep", 10: "Oct", 11: "Nov", 12: "Dec",
}


class _SheetAdapter:
    """Unified read-only interface over xlrd.Sheet and openpyxl Worksheet."""

    def __init__(self, rows: List[List[Any]]):
        self._rows = rows
        self.nrows = len(rows)
        self.ncols = max((len(r) for r in rows), default=0)

    def cell_value(self, r: int, c: int) -> Any:
        if 0 <= r < self.nrows and 0 <= c < len(self._rows[r]):
            return self._rows[r][c]
        return None


def _open_sheet_readonly(filepath: str) -> _SheetAdapter:
    ext = os.path.splitext(filepath)[1].lower()
    if ext == ".xls":
        wb = xlrd.open_workbook(filepath)
        sh = wb.sheet_by_index(0)
        rows = [[sh.cell_value(r, c) for c in range(sh.ncols)] for r in range(sh.nrows)]
        return _SheetAdapter(rows)
    wb = load_workbook(filepath, read_only=True, data_only=True)
    try:
        ws = wb.active
        rows = [list(r) for r in ws.iter_rows(values_only=True)]
        return _SheetAdapter(rows)
    finally:
        wb.close()


def _safe_cell(sh: _SheetAdapter, r: int, c: Optional[int]) -> Any:
    if c is None or r < 0 or r >= sh.nrows or c < 0 or c >= sh.ncols:
        return None
    return sh.cell_value(r, c)


def _clean_num(val: Any) -> Optional[float]:
    if val is None:
        return None
    if isinstance(val, (int, float)):
        return float(val)
    s = str(val).strip()
    if s in ("", "-", "--", "N/A", "NA", "NIL", "None"):
        return None
    s = s.replace(",", "")
    try:
        return float(s)
    except ValueError:
        return None


def _clean_num_zero(val: Any) -> float:
    n = _clean_num(val)
    return n if n is not None else 0.0


def _clean_time(val: Any) -> str:
    if val is None:
        return ""
    if isinstance(val, (int, float)):
        fv = float(val)
        if 0.0 <= fv <= 1.0:
            total_mins = int(round(fv * 1440)) % 1440
            return f"{total_mins // 60:02d}:{total_mins % 60:02d}"
        return str(val).strip()
    s = str(val).strip()
    if not s or s in ("-", "--", "N/A", "NA"):
        return ""
    m = re.match(r"^(\d{1,2})[:.](\d{1,2})(?::(\d{1,2}))?$", s)
    if m:
        hh = int(m.group(1))
        mm = int(m.group(2))
        if m.group(3) is not None:
            ss = int(m.group(3))
            return f"{hh:02d}:{mm:02d}:{ss:02d}"
        return f"{hh:02d}:{mm:02d}"
    return s


def _canon_state(name: Any) -> str:
    s = re.sub(r"\s+", " ", str(name or "").strip()).upper()
    if not s:
        return ""
    if s in _STATE_ALIASES:
        return _STATE_ALIASES[s]
    if s.startswith("RAILWAYS"):
        return "RAILWAYS_ER ISTS"
    return s


def _canon_station(name: Any) -> Tuple[str, Optional[float]]:
    raw = re.sub(r"\s+", " ", str(name or "").strip())
    if not raw:
        return "", None
    upper = raw.upper()
    is_infirm = "INFIRM" in upper
    # Extract capacity breakup like (2*660) or (2 * 800)
    cap_mw = None
    m = re.search(r"\((\d+(?:\.\d+)?)\s*\*\s*(\d+(?:\.\d+)?)\)", upper)
    if m:
        cap_mw = float(m.group(1)) * float(m.group(2))
    else:
        m2 = re.search(r"\((\d+(?:\.\d+)?)\)", upper)
        if m2:
            cap_mw = float(m2.group(1))
    cleaned = re.sub(r"\([^)]*\)", "", upper).strip()
    cleaned = re.sub(r"\s+", " ", cleaned)
    if is_infirm and "INFIRM" not in cleaned:
        cleaned = f"{cleaned}_INFIRM"
    return cleaned, cap_mw


def _extract_date_and_rev(filename: str) -> Tuple[Optional[str], int]:
    upper = filename.upper()
    date_str = None
    m_dmy = re.search(r"(\d{2})(\d{2})(\d{4})", filename)
    if m_dmy:
        dd, mm, yyyy = m_dmy.groups()
        try:
            date_str = datetime(int(yyyy), int(mm), int(dd)).strftime("%Y-%m-%d")
        except ValueError:
            date_str = None
    if not date_str:
        m_ymd = re.search(r"(\d{4})[-_](\d{2})[-_](\d{2})", filename)
        if m_ymd:
            yyyy, mm, dd = m_ymd.groups()
            try:
                date_str = datetime(int(yyyy), int(mm), int(dd)).strftime("%Y-%m-%d")
            except ValueError:
                date_str = None

    rev_rank = 0
    m_rev = re.search(r"[ _]R(?:EV)?(\d+)[ _\.]", upper)
    if m_rev:
        rev_rank = int(m_rev.group(1))
    elif "_R." in upper or "_REV" in upper or " R." in upper or " REV" in upper:
        rev_rank = 1
    return date_str, rev_rank


def resolve_latest_psp_excel(target_date_str: str) -> Optional[Dict[str, Any]]:
    """
    Locate the authoritative (highest rev_rank, latest mtime) PSP Excel file
    for target_date_str (YYYY-MM-DD) using targeted {YYYY} folder scanning.
    """
    dt = datetime.strptime(target_date_str, "%Y-%m-%d")
    year_dir = os.path.join(PSP_EXCEL_BASE_DIR, f"{dt.year}")
    if not os.path.isdir(year_dir):
        return None

    expected_month_folder = f"{dt.month:02d} {_MONTH_NUM_TO_ABBR[dt.month]}'{dt.year % 100:02d}"
    candidate_dirs = []
    exact_dir = os.path.join(year_dir, expected_month_folder)
    if os.path.isdir(exact_dir):
        candidate_dirs.append(exact_dir)
    else:
        for root, dirs, _ in os.walk(year_dir):
            candidate_dirs.append(root)

    candidates: List[Dict[str, Any]] = []
    for folder in candidate_dirs:
        try:
            entries = os.listdir(folder)
        except OSError:
            continue
        for fname in entries:
            if fname.startswith("~$"):
                continue
            ext = os.path.splitext(fname)[1].lower()
            if ext not in (".xls", ".xlsx"):
                continue
            f_date, rev_rank = _extract_date_and_rev(fname)
            if f_date != target_date_str:
                continue
            fpath = os.path.join(folder, fname)
            try:
                st = os.stat(fpath)
            except OSError:
                continue
            candidates.append({
                "filepath": fpath,
                "filename": fname,
                "date": f_date,
                "rev_rank": rev_rank,
                "mtime": st.st_mtime,
                "size": st.st_size,
            })

    if not candidates:
        return None
    candidates.sort(key=lambda item: (item["rev_rank"], item["mtime"]), reverse=True)
    return candidates[0]


def _detect_sections(sh: _SheetAdapter) -> List[Tuple[str, int]]:
    anchors: List[Tuple[str, int]] = []
    for r in range(sh.nrows):
        val = str(_safe_cell(sh, r, 0) or "").strip()
        if not val:
            continue
        vu = re.sub(r"\s+", " ", val.upper())
        sec = None
        if re.match(r"^2\s*\(\s*A\s*\)", vu):
            sec = "2A"
        elif re.match(r"^2\s*\(\s*B\s*\)", vu):
            sec = "2B"
        elif re.match(r"^2\s*\(\s*C\s*\)", vu):
            sec = "2C"
        elif re.match(r"^3\s*\(\s*A\s*\)", vu):
            sec = "3A"
        elif re.match(r"^3\s*\(\s*B\s*\)", vu):
            sec = "3B"
        elif re.match(r"^4\s*\(\s*A\s*\)", vu):
            sec = "4A"
        elif re.match(r"^4\s*\(\s*B\s*\)", vu):
            sec = "4B"
        elif re.match(r"^5\s*A[\.\s]", vu) or re.match(r"^5\s*\(\s*A\s*\)", vu):
            sec = "5A"
        elif re.match(r"^5\s*B[\.\s]", vu) or re.match(r"^5\s*\(\s*B\s*\)", vu):
            sec = "5B"
        elif re.match(r"^5[\.\s]+TRANSNATIONAL", vu):
            sec = "5_LEGACY"
        elif re.match(r"^6[\.\s]+FREQUENCY", vu):
            sec = "6"
        elif re.match(r"^7[\.\s]+VOLTAGE", vu):
            sec = "7"
        elif re.match(r"^8\s*\(\s*A\s*\)", vu):
            sec = "8A"
        if sec:
            anchors.append((sec, r))
    return anchors


def _discover_col_map(sh: _SheetAdapter, start_r: int, end_r: int, rules: Dict[str, List[str]]) -> Dict[str, Optional[int]]:
    col_map: Dict[str, Optional[int]] = {k: None for k in rules}
    band_end = min(end_r, start_r + 6)
    # Match from the bottom-most header row upward so leaf column headers
    # take precedence over merged group headers above them.
    for key, patterns in rules.items():
        found_c: Optional[int] = None
        for r in range(band_end - 1, start_r - 1, -1):
            for c in range(sh.ncols):
                v = str(_safe_cell(sh, r, c) or "").strip()
                if not v:
                    continue
                txt = re.sub(r"\s+", " ", v.upper())
                if any(re.search(pat, txt) for pat in patterns):
                    found_c = c
                    break
            if found_c is not None:
                break
        if found_c is None:
            # Fallback: combined column text across header band
            for c in range(sh.ncols):
                parts = []
                for r in range(start_r, band_end):
                    v = str(_safe_cell(sh, r, c) or "").strip()
                    if v:
                        parts.append(re.sub(r"\s+", " ", v.upper()))
                txt = " | ".join(parts)
                if txt and any(re.search(pat, txt) for pat in patterns):
                    found_c = c
                    break
        col_map[key] = found_c
    return col_map


def parse_psp_excel(filepath: str, fallback_date: str) -> Dict[str, Any]:
    sh = _open_sheet_readonly(filepath)

    # Extract header date from top-left cells (rows 0-9, cols 0-4)
    header_date = fallback_date
    for r in range(min(10, sh.nrows)):
        for c in range(min(5, sh.ncols)):
            txt = str(_safe_cell(sh, r, c) or "")
            m = re.search(r"For\s+([0-9]{1,2}-[A-Za-z]{3}-[0-9]{4})", txt, re.IGNORECASE)
            if m:
                try:
                    header_date = datetime.strptime(m.group(1), "%d-%b-%Y").strftime("%Y-%m-%d")
                except ValueError:
                    pass
                break

    anchors = _detect_sections(sh)
    bounds: Dict[str, Tuple[int, int]] = {}
    for idx, (sec, r_start) in enumerate(anchors):
        r_end = anchors[idx + 1][1] if idx + 1 < len(anchors) else sh.nrows
        bounds[sec] = (r_start, r_end)

    result: Dict[str, Any] = {
        "report_date": header_date,
        "nrows": sh.nrows,
        "ncols": sh.ncols,
        "layout": "compact" if sh.ncols < 30 else "modern",
        "section_2a": [],
        "section_2c": [],
        "section_3a": [],
        "section_3a_subtotals": [],
        "section_3b": [],
        "section_4b": [],
        "section_5b": [],
        "section_6_bands": {},
        "section_6_stats": {},
    }

    # --- Section 2(A): State Energy Met ---
    if "2A" in bounds:
        s, e = bounds["2A"]
        cmap = _discover_col_map(sh, s, e, {
            "thermal": [r"\bTHERMAL\b"],
            "hydro": [r"\bHYDRO\b"],
            "gas": [r"\bGAS\b"],
            "renewable": [r"RENEW"],
            "others": [r"\bOTHERS\b"],
            "total": [r"\bTOTAL\b"],
            "sch": [r"NET\s*SCH"],
            "drawal": [r"\bDRAWAL\b"],
            "deviation": [r"\bDEVIATION\b"],
            "availability": [r"\bAVAILABILITY\b"],
            "requirement": [r"REQUIRE"],
            "shortage": [r"SHORTAGE"],
            "consumption": [r"CONSUM"],
        })
        for r in range(s + 1, e):
            st_raw = str(_safe_cell(sh, r, 0) or "").strip()
            if not st_raw or st_raw.upper() in ("STATE", "THERMAL"):
                continue
            st = _canon_state(st_raw)
            if not st or st == "REGION":
                continue
            result["section_2a"].append({
                "state": st,
                "thermal": _clean_num_zero(_safe_cell(sh, r, cmap["thermal"])),
                "hydro": _clean_num_zero(_safe_cell(sh, r, cmap["hydro"])),
                "gas": _clean_num_zero(_safe_cell(sh, r, cmap["gas"])),
                "renewable": _clean_num_zero(_safe_cell(sh, r, cmap["renewable"])),
                "others": _clean_num_zero(_safe_cell(sh, r, cmap["others"])),
                "total": _clean_num_zero(_safe_cell(sh, r, cmap["total"])),
                "drawal_schedule": _clean_num_zero(_safe_cell(sh, r, cmap["sch"])),
                "actual_drawal": _clean_num_zero(_safe_cell(sh, r, cmap["drawal"])),
                "ui": _clean_num_zero(_safe_cell(sh, r, cmap["deviation"])),
                "availability": _clean_num_zero(_safe_cell(sh, r, cmap["availability"])),
                "requirement": _clean_num_zero(_safe_cell(sh, r, cmap["requirement"])),
                "shortage": _clean_num_zero(_safe_cell(sh, r, cmap["shortage"])),
                "consumption": _clean_num_zero(_safe_cell(sh, r, cmap["consumption"])),
            })

    # --- Section 2(C): Max Demand Met of the Day ---
    if "2C" in bounds:
        s, e = bounds["2C"]
        cmap = _discover_col_map(sh, s, e, {
            "max_demand": [r"MAXIMUM DEMAND MET"],
            "time": [r"\bTIME\b"],
            "shortage": [r"SHORTAGE"],
            "requirement": [r"REQUIREMENT AT THE MAX"],
        })
        for r in range(s + 1, e):
            st_raw = str(_safe_cell(sh, r, 0) or "").strip()
            if not st_raw or st_raw.upper() == "STATE":
                continue
            st = _canon_state(st_raw)
            if not st:
                continue
            result["section_2c"].append({
                "state": st,
                "max_demand": _clean_num_zero(_safe_cell(sh, r, cmap["max_demand"])),
                "time": _clean_time(_safe_cell(sh, r, cmap["time"])),
                "shortage": _clean_num_zero(_safe_cell(sh, r, cmap["shortage"])),
                "requirement": _clean_num_zero(_safe_cell(sh, r, cmap["requirement"])),
            })

    # --- Section 3(A): State Entities Generation ---
    if "3A" in bounds:
        s, e = bounds["3A"]
        current_state = ""
        cmap: Dict[str, Optional[int]] = {}
        current_group_indices: List[int] = []
        for r in range(s + 1, e):
            col0 = str(_safe_cell(sh, r, 0) or "").strip()
            row_vals = [c for c in range(1, sh.ncols) if str(_safe_cell(sh, r, c) or "").strip() != ""]
            if col0 and not row_vals and col0.upper() not in ("STATION/CONSTITUENTS",):
                current_state = _canon_state(col0)
                current_group_indices = []
                continue
            if "INST. CAPACITY" in " ".join(str(_safe_cell(sh, r, c) or "").upper() for c in range(sh.ncols)):
                cmap = _discover_col_map(sh, r, min(e, r + 4), {
                    "inst_cap": [r"INST\.\s*CAPACITY"],
                    "peak": [r"19:00|PEAK\s*MW"],
                    "off_peak": [r"03:00|OFF\s*PEAK"],
                    "day_peak": [r"DAY\s*PEAK"],
                    "min_gen": [r"MIN\s*GENERATION"],
                    "gross_mu": [r"GROSS\s*\(MU\)"],
                    "net_mu": [r"NET\s*\(MU\)"],
                    "avg_mw": [r"AVG"],
                })
                dp_col = cmap.get("day_peak")
                mg_col = cmap.get("min_gen")
                if dp_col is not None:
                    hi = mg_col if (mg_col is not None and mg_col > dp_col) else sh.ncols
                    dp_hrs_col = None
                    for hr_r in range(r, min(e, r + 4)):
                        for hr_c in range(dp_col + 1, hi):
                            cell_u = str(_safe_cell(sh, hr_r, hr_c) or "").upper().strip()
                            if "HRS" in cell_u or "TIME" in cell_u:
                                dp_hrs_col = hr_c
                                break
                        if dp_hrs_col is not None:
                            break
                    if dp_hrs_col is not None:
                        cmap["day_peak_hrs"] = dp_hrs_col
                continue
            if not col0 or col0.upper().startswith("STATION") or not row_vals:
                continue
            col0_u = col0.upper()
            if (col0_u.startswith("SUB-TOTAL") or col0_u.startswith("TOTAL ")) and "(" not in col0_u:
                is_thermal_grp = ("THERMAL" in col0_u) or ("CESC" in col0_u)
                if "THERMAL" in col0_u:
                    fuel_cat = "THERMAL"
                elif "CESC" in col0_u:
                    fuel_cat = "CESC"
                elif "HYDEL" in col0_u or "HYDRO" in col0_u:
                    fuel_cat = "HYDEL"
                elif "RES" in col0_u:
                    fuel_cat = "RES"
                elif "CPP" in col0_u:
                    fuel_cat = "CPP_IMPORT"
                elif "OTHER" in col0_u:
                    fuel_cat = "OTHERS"
                else:
                    fuel_cat = None
                if fuel_cat and current_group_indices:
                    for idx in current_group_indices:
                        result["section_3a"][idx]["fuel_category"] = fuel_cat
                        result["section_3a"][idx]["is_thermal"] = is_thermal_grp
                    current_group_indices = []
                elif not fuel_cat:
                    current_group_indices = []
                result["section_3a_subtotals"].append({
                    "state": current_state,
                    "label": col0_u,
                    "installed_capacity": _clean_num_zero(_safe_cell(sh, r, cmap.get("inst_cap"))),
                    "net_mu": _clean_num_zero(_safe_cell(sh, r, cmap.get("net_mu"))),
                    "gross_mu": _clean_num_zero(_safe_cell(sh, r, cmap.get("gross_mu"))),
                })
                continue
            station_key, parsed_cap = _canon_station(col0)
            inst_cap = _clean_num(_safe_cell(sh, r, cmap.get("inst_cap")))
            current_group_indices.append(len(result["section_3a"]))
            result["section_3a"].append({
                "state": current_state,
                "raw_name": col0,
                "station_key": station_key,
                "fuel_category": None,
                "is_thermal": "THERMAL" in station_key.upper(),
                "installed_capacity": inst_cap if inst_cap is not None else (parsed_cap or 0.0),
                "peak_mw": _clean_num_zero(_safe_cell(sh, r, cmap.get("peak"))),
                "off_peak_mw": _clean_num_zero(_safe_cell(sh, r, cmap.get("off_peak"))),
                "day_peak_mw": _clean_num_zero(_safe_cell(sh, r, cmap.get("day_peak"))),
                "day_peak_raw": _clean_num(_safe_cell(sh, r, cmap.get("day_peak"))),
                "day_peak_time": _clean_time(_safe_cell(sh, r, cmap.get("day_peak_hrs"))) if cmap.get("day_peak_hrs") is not None else "",
                "min_gen_mw": _clean_num(_safe_cell(sh, r, cmap.get("min_gen"))),
                "net_mu": _clean_num_zero(_safe_cell(sh, r, cmap.get("net_mu"))),
                "gross_mu": _clean_num_zero(_safe_cell(sh, r, cmap.get("gross_mu"))),
                "avg_mw": _clean_num_zero(_safe_cell(sh, r, cmap.get("avg_mw"))),
            })

    # --- Section 3(B): Regional Entities / ISGS Generation ---
    if "3B" in bounds:
        s, e = bounds["3B"]
        cmap = _discover_col_map(sh, s, e, {
            "inst_cap": [r"INST\.\s*CAPACITY"],
            "peak": [r"19:00|PEAK\s*MW"],
            "off_peak": [r"03:00|OFF\s*PEAK"],
            "day_peak": [r"DAY\s*PEAK"],
            "min_gen": [r"MIN\s*GENERATION"],
            "schd_mu": [r"SCHD\s*\(MU\)"],
            "gross_mu": [r"GROSS\s*GEN"],
            "net_mu": [r"NET\s*GEN"],
            "avg_mw": [r"AVG"],
        })
        current_entity = ""
        for r in range(s + 1, e):
            col0 = str(_safe_cell(sh, r, 0) or "").strip()
            row_vals = [c for c in range(1, sh.ncols) if str(_safe_cell(sh, r, c) or "").strip() != ""]
            if not col0 or col0.upper().startswith("STATION"):
                continue
            if not row_vals:
                current_entity = col0.upper()
                continue
            if col0.upper().startswith("SUB-TOTAL") or col0.upper().startswith("TOTAL"):
                continue
            station_key, parsed_cap = _canon_station(col0)
            inst_cap = _clean_num(_safe_cell(sh, r, cmap.get("inst_cap")))
            result["section_3b"].append({
                "owner_entity": current_entity,
                "raw_name": col0,
                "station_key": station_key,
                "installed_capacity": inst_cap if inst_cap is not None else (parsed_cap or 0.0),
                "peak_mw": _clean_num_zero(_safe_cell(sh, r, cmap.get("peak"))),
                "off_peak_mw": _clean_num_zero(_safe_cell(sh, r, cmap.get("off_peak"))),
                "day_peak_mw": _clean_num_zero(_safe_cell(sh, r, cmap.get("day_peak"))),
                "day_peak_raw": _clean_num(_safe_cell(sh, r, cmap.get("day_peak"))),
                "min_gen_mw": _clean_num(_safe_cell(sh, r, cmap.get("min_gen"))),
                "schd_mu": _clean_num(_safe_cell(sh, r, cmap.get("schd_mu"))),
                "gross_mu": _clean_num_zero(_safe_cell(sh, r, cmap.get("gross_mu"))),
                "net_mu": _clean_num_zero(_safe_cell(sh, r, cmap.get("net_mu"))),
                "avg_mw": _clean_num_zero(_safe_cell(sh, r, cmap.get("avg_mw"))),
            })

    # --- Section 4(B): Inter-Regional Schedule & Actual ---
    if "4B" in bounds:
        s, e = bounds["4B"]
        cmap = _discover_col_map(sh, s, e, {
            "isgs_sch": [r"ISGS\+GNA"],
            "bilt_sch": [r"T-GNA\s*BILATERAL|BILATERAL"],
            "total_sch": [r"TOTAL\s*IR\s*SCHEDULE"],
            "total_act": [r"TOTAL\s*IR\s*ACTUAL"],
            "net_ui": [r"NET\s*IR\s*UI"],
        })
        for r in range(s + 1, e):
            corridor = str(_safe_cell(sh, r, 0) or "").strip()
            if not corridor or corridor.upper() == "TOTAL" or "-" not in corridor:
                continue
            result["section_4b"].append({
                "corridor": corridor.upper(),
                "isgs_sch": _clean_num_zero(_safe_cell(sh, r, cmap.get("isgs_sch"))),
                "bilt_sch": _clean_num_zero(_safe_cell(sh, r, cmap.get("bilt_sch"))),
                "total_ir_schedule": _clean_num_zero(_safe_cell(sh, r, cmap.get("total_sch"))),
                "total_ir_actual": _clean_num_zero(_safe_cell(sh, r, cmap.get("total_act"))),
                "net_ir_ui": _clean_num_zero(_safe_cell(sh, r, cmap.get("net_ui"))),
            })

    # --- Section 5B / 5_LEGACY: Transnational Schedule & Actual ---
    sec5_key = "5B" if "5B" in bounds else ("5_LEGACY" if "5_LEGACY" in bounds else None)
    if sec5_key:
        s, e = bounds[sec5_key]
        cmap = _discover_col_map(sh, s, e, {
            "sch": [r"SCHEDULED\s*ENERGY"],
            "act": [r"ACTUAL\s*ENERGY"],
            "peak": [r"DAY\s*PEAK"],
            "min": [r"DAY\s*MIN"],
            "avg": [r"DAY\s*AVERAGE"],
        })
        for r in range(s + 1, e):
            country = str(_safe_cell(sh, r, 0) or "").strip()
            if not country or country.upper() in ("COUNTRY", "SL.NO."):
                continue
            sch_val = _clean_num(_safe_cell(sh, r, cmap.get("sch")))
            act_val = _clean_num(_safe_cell(sh, r, cmap.get("act")))
            if sch_val is None and act_val is None:
                continue
            result["section_5b"].append({
                "country": country.upper(),
                "scheduled_mu": sch_val or 0.0,
                "actual_mu": act_val or 0.0,
                "day_peak_mw": _clean_num_zero(_safe_cell(sh, r, cmap.get("peak"))),
                "day_min_mw": _clean_num_zero(_safe_cell(sh, r, cmap.get("min"))),
                "day_avg_mw": _clean_num_zero(_safe_cell(sh, r, cmap.get("avg"))),
            })

    # --- Section 6: Frequency Profile ---
    if "6" in bounds:
        s, e = bounds["6"]
        for r in range(s + 1, e):
            c0 = str(_safe_cell(sh, r, 0) or "").strip().upper()
            if c0 == "RANGE(HZ)" and r + 1 < e:
                for c in range(1, sh.ncols):
                    band = str(_safe_cell(sh, r, c) or "").strip()
                    val = _clean_num(_safe_cell(sh, r + 1, c))
                    if band and val is not None:
                        result["section_6_bands"][band] = val
            elif c0 == "FREQUENCY":
                # Header row for Max/Min/Avg/FVI/SD/15m Max/15m Min -> data is next row
                if r + 1 < e:
                    # Find columns from r-1 and r
                    c_map = _discover_col_map(sh, max(s, r - 1), min(e, r + 1), {
                        "max_freq": [r"MAXIMUM"],
                        "min_freq": [r"MINIMUM"],
                        "avg_freq": [r"AVERAGE"],
                        "fvi": [r"VARIATION"],
                        "sd": [r"STANDARD"],
                    })
                    dr = r + 1
                    result["section_6_stats"] = {
                        "max_freq": _clean_num(_safe_cell(sh, dr, c_map.get("max_freq"))),
                        "min_freq": _clean_num(_safe_cell(sh, dr, c_map.get("min_freq"))),
                        "avg_freq": _clean_num(_safe_cell(sh, dr, c_map.get("avg_freq"))),
                        "fvi": _clean_num(_safe_cell(sh, dr, c_map.get("fvi"))),
                        "sd": _clean_num(_safe_cell(sh, dr, c_map.get("sd"))),
                    }
                    # Also check 15m max/min at rightmost columns
                    last_vals = [(c, _clean_num(_safe_cell(sh, dr, c))) for c in range(sh.ncols) if _clean_num(_safe_cell(sh, dr, c)) is not None]
                    if len(last_vals) >= 2:
                        result["section_6_stats"]["freq_15m_max"] = last_vals[-2][1]
                        result["section_6_stats"]["freq_15m_min"] = last_vals[-1][1]

    return result


def _cmp_row(
    section: str,
    entity: str,
    metric: str,
    excel_val: Any,
    api_val: Any,
    unit: str,
    tol: float = 0.05,
) -> Dict[str, Any]:
    if isinstance(excel_val, (int, float)) or isinstance(api_val, (int, float)):
        ev = float(excel_val) if excel_val is not None else 0.0
        av = float(api_val) if api_val is not None else 0.0
        diff = round(ev - av, 4)
        matched = abs(diff) <= tol
        return {
            "section": section,
            "entity": entity,
            "metric": metric,
            "excel_val": round(ev, 4) if excel_val is not None else None,
            "api_val": round(av, 4) if api_val is not None else None,
            "diff": diff,
            "unit": unit,
            "matched": matched,
        }
    es = str(excel_val or "").strip()
    as_ = str(api_val or "").strip()
    return {
        "section": section,
        "entity": entity,
        "metric": metric,
        "excel_val": es or "-",
        "api_val": as_ or "-",
        "diff": "-" if es == as_ else "Diff",
        "unit": unit,
        "matched": es == as_,
    }


def compare_psp_excel_with_api(db: Any, target_date_str: str) -> Dict[str, Any]:
    """
    On-the-fly comparison between the latest revised PSP Excel file and
    the API PSP document stored in RTG_DB > psp_data. Saves nothing.
    """
    file_meta = resolve_latest_psp_excel(target_date_str)
    if not file_meta:
        return {
            "date": target_date_str,
            "available": False,
            "error": f"No PSP Excel file found for {target_date_str} in {PSP_EXCEL_BASE_DIR}",
            "sections": [],
            "rows": [],
        }

    parsed = parse_psp_excel(file_meta["filepath"], target_date_str)
    psp_doc = db.psp_collection.find_one({"date": target_date_str}) or {}

    rows: List[Dict[str, Any]] = []

    # 1. Section 2(A) vs pspstateloaddetailsER
    api_2a = {_canon_state(x.get("STATE_NAME")): x for x in (psp_doc.get("pspstateloaddetailsER") or [])}
    for ex in parsed["section_2a"]:
        api = api_2a.get(ex["state"])
        if not api:
            rows.append(_cmp_row("2A", ex["state"], "State Energy (Row Missing in API)", ex["consumption"], None, "MU"))
            continue
        for label, ex_k, api_k in [
            ("Thermal Gen", "thermal", "THERMAL"),
            ("Hydro Gen", "hydro", "HYDRO"),
            ("Total Gen", "total", "TOTAL"),
            ("Drawal Schedule", "drawal_schedule", "DRAWAL_SCHDULE"),
            ("Actual Drawal", "actual_drawal", "ACTUAL_DRAWAL"),
            ("Availability", "availability", "AVAILABILITY"),
            ("Requirement", "requirement", "REQUIREMENT"),
            ("Shortage", "shortage", "SHORTAGE"),
            ("Consumption", "consumption", "CONSUMPTION"),
        ]:
            rows.append(_cmp_row("2A", ex["state"], label, ex[ex_k], api.get(api_k), "MU", tol=0.02))

    # 2. Section 2(C) vs pspstatedemandrequirement
    api_2c = {_canon_state(x.get("STATE_NAME")): x for x in (psp_doc.get("pspstatedemandrequirement") or [])}
    for ex in parsed["section_2c"]:
        api = api_2c.get(ex["state"])
        if not api:
            rows.append(_cmp_row("2C", ex["state"], "Max Demand Met (Row Missing in API)", ex["max_demand"], None, "MW"))
            continue
        rows.append(_cmp_row("2C", ex["state"], "Max Demand Met", ex["max_demand"], api.get("MAX_DEMAND"), "MW", tol=1.0))
        rows.append(_cmp_row("2C", ex["state"], "Max Demand Time", ex["time"], _clean_time(api.get("MAX_DEMAND_TIME")), ""))
        rows.append(_cmp_row("2C", ex["state"], "Shortage at Max Demand", ex["shortage"], api.get("MAX_DEMAND_SHORTAGE"), "MW", tol=1.0))
        rows.append(_cmp_row("2C", ex["state"], "Requirement at Max Demand", ex["requirement"], api.get("MAX_DEMAND_REQUIREMENT"), "MW", tol=1.0))

    # 3. Section 3(A) vs pspstateentitiesgeneration
    api_3a: Dict[Tuple[str, str], Dict[str, Any]] = {}
    for x in (psp_doc.get("pspstateentitiesgeneration") or []):
        sk, _ = _canon_station(x.get("CONSTITUENT_NAME"))
        api_3a[(_canon_state(x.get("STATE_NAME")), sk)] = x
    for ex in parsed["section_3a"]:
        api = api_3a.get((ex["state"], ex["station_key"]))
        entity_label = f"{ex['state']} - {ex['station_key']}"
        if not api:
            rows.append(_cmp_row("3A", entity_label, "Net Energy (Missing in API)", ex["net_mu"], None, "MU"))
            continue
        rows.append(_cmp_row("3A", entity_label, "Inst. Capacity", ex["installed_capacity"], api.get("INSTALLED_CAPACITY"), "MW", tol=0.5))
        rows.append(_cmp_row("3A", entity_label, "19:00 Peak", ex["peak_mw"], api.get("PEAK_MW"), "MW", tol=1.0))
        rows.append(_cmp_row("3A", entity_label, "03:00 Off-Peak", ex["off_peak_mw"], api.get("OFF_PEAK_MW"), "MW", tol=1.0))
        rows.append(_cmp_row("3A", entity_label, "Day Peak", ex["day_peak_mw"], api.get("DAY_PEAK_MW"), "MW", tol=1.0))
        rows.append(_cmp_row("3A", entity_label, "Day Energy Net", ex["net_mu"], api.get("DAY_ENERGY"), "MU", tol=0.05))

    # 4. Section 3(B) vs pspregionalentitiesgeneration
    api_3b: Dict[str, Dict[str, Any]] = {}
    for x in (psp_doc.get("pspregionalentitiesgeneration") or []):
        sk, _ = _canon_station(x.get("CONSTITUENT_NAME"))
        api_3b[sk] = x
    for ex in parsed["section_3b"]:
        api = api_3b.get(ex["station_key"])
        if not api:
            rows.append(_cmp_row("3B", ex["station_key"], "Net Gen (Missing in API)", ex["net_mu"], None, "MU"))
            continue
        rows.append(_cmp_row("3B", ex["station_key"], "Inst. Capacity", ex["installed_capacity"], api.get("INSTALLED_CAPACITY"), "MW", tol=0.5))
        rows.append(_cmp_row("3B", ex["station_key"], "19:00 Peak", ex["peak_mw"], api.get("PEAK_MW"), "MW", tol=1.0))
        rows.append(_cmp_row("3B", ex["station_key"], "03:00 Off-Peak", ex["off_peak_mw"], api.get("OFF_PEAK_MW"), "MW", tol=1.0))
        rows.append(_cmp_row("3B", ex["station_key"], "Day Peak", ex["day_peak_mw"], api.get("DAY_PEAK_MW"), "MW", tol=1.0))
        rows.append(_cmp_row("3B", ex["station_key"], "Gross Gen", ex["gross_mu"], api.get("DAY_ENERGY_GROSS"), "MU", tol=0.05))
        rows.append(_cmp_row("3B", ex["station_key"], "Net Gen", ex["net_mu"], api.get("DAY_ENERGY_ACTUAL"), "MU", tol=0.05))

    # 5. Section 4(B) vs pspinterregionalscheduleactual
    api_4b = {}
    for x in (psp_doc.get("pspinterregionalscheduleactual") or []):
        cor = f"{str(x.get('FROM_REGION_NAME') or '').upper()}-{str(x.get('TO_REGION_NAME') or '').upper()}"
        api_4b[cor] = x
    for ex in parsed["section_4b"]:
        api = api_4b.get(ex["corridor"])
        if not api:
            rows.append(_cmp_row("4B", ex["corridor"], "Total IR Actual (Missing in API)", ex["total_ir_actual"], None, "MU"))
            continue
        rows.append(_cmp_row("4B", ex["corridor"], "Total IR Schedule", ex["total_ir_schedule"], api.get("TOTAL_IR_SCHEDULE"), "MU", tol=0.05))
        rows.append(_cmp_row("4B", ex["corridor"], "Total IR Actual", ex["total_ir_actual"], api.get("TOTAL_IR_ACTUAL"), "MU", tol=0.05))
        rows.append(_cmp_row("4B", ex["corridor"], "Net IR UI", ex["net_ir_ui"], api.get("NET_IR_UI"), "MU", tol=0.05))

    # 6. Section 5B vs pspTransnationalExchangeState
    api_5b = {str(x.get("STATE_NAME") or "").strip().upper(): x for x in (psp_doc.get("pspTransnationalExchangeState") or [])}
    for ex in parsed["section_5b"]:
        c_key = "NEPAL" if ex["country"].startswith("NEPAL") else ex["country"]
        api = api_5b.get(ex["country"]) or api_5b.get(c_key)
        if not api:
            rows.append(_cmp_row("5B", ex["country"], "Actual Exchange (Missing in API)", ex["actual_mu"], None, "MU"))
            continue
        rows.append(_cmp_row("5B", ex["country"], "Scheduled Exchange", ex["scheduled_mu"], api.get("Scheduled_EX"), "MU", tol=0.05))
        rows.append(_cmp_row("5B", ex["country"], "Actual Exchange", ex["actual_mu"], api.get("ACTUAL_EX"), "MU", tol=0.05))
        rows.append(_cmp_row("5B", ex["country"], "Day Peak", ex["day_peak_mw"], api.get("Day_Peak"), "MW", tol=1.0))
        rows.append(_cmp_row("5B", ex["country"], "Day Min", ex["day_min_mw"], api.get("DAY_MIN"), "MW", tol=1.0))

    # 7. Section 6 vs pspFrequencyProfileMaxMin & pspFrequencyProfile
    api_6_list = psp_doc.get("pspFrequencyProfileMaxMin") or []
    api_6 = api_6_list[0] if api_6_list else {}
    s6 = parsed["section_6_stats"]
    if s6:
        rows.append(_cmp_row("6", "FREQUENCY STATS", "Max Freq", s6.get("max_freq"), api_6.get("MAX_FREQ"), "Hz", tol=0.01))
        rows.append(_cmp_row("6", "FREQUENCY STATS", "Min Freq", s6.get("min_freq"), api_6.get("MIN_FREQ"), "Hz", tol=0.01))
        rows.append(_cmp_row("6", "FREQUENCY STATS", "Avg Freq", s6.get("avg_freq"), api_6.get("AVERAGE_FREQUENCY"), "Hz", tol=0.01))
        rows.append(_cmp_row("6", "FREQUENCY STATS", "FVI", s6.get("fvi"), api_6.get("FREQ_VARIATION_INDEX"), "", tol=0.01))
        rows.append(_cmp_row("6", "FREQUENCY STATS", "Std Deviation", s6.get("sd"), api_6.get("STANDARD_DEVIATION"), "", tol=0.01))
        rows.append(_cmp_row("6", "FREQUENCY STATS", "15-Min Max", s6.get("freq_15m_max"), api_6.get("FREQ_15_MINS_MAX"), "Hz", tol=0.01))
        rows.append(_cmp_row("6", "FREQUENCY STATS", "15-Min Min", s6.get("freq_15m_min"), api_6.get("FREQ_15_MINS_MIN"), "Hz", tol=0.01))

    api_bands_list = psp_doc.get("pspFrequencyProfile") or []
    api_bands_doc = api_bands_list[0] if api_bands_list else {}
    api_bands: Dict[str, Optional[float]] = {}
    for i in range(1, 11):
        b_name = api_bands_doc.get(f"FREQ{i}")
        b_val = api_bands_doc.get(f"FREQ{i}_VALUE")
        if b_name:
            norm_b = re.sub(r"\s+", " ", str(b_name).strip())
            api_bands[norm_b] = _clean_num(b_val)

    for band, ex_val in (parsed.get("section_6_bands") or {}).items():
        norm_b = re.sub(r"\s+", " ", str(band).strip())
        api_val = api_bands.get(norm_b)
        rows.append(_cmp_row("6", "FREQUENCY BANDS (%)", f"{norm_b} Hz", ex_val, api_val, "%", tol=0.02))

    section_labels = {
        "2A": "2(A) State Energy Met",
        "2C": "2(C) Max Demand Met",
        "3A": "3(A) State Entities Gen",
        "3B": "3(B) Regional / ISGS Gen",
        "4B": "4(B) Inter-Regional",
        "5B": "5B Transnational",
        "6": "6. Frequency Profile",
    }
    sections_summary = []
    for key, label in section_labels.items():
        sec_rows = [r for r in rows if r["section"] == key]
        mismatches = sum(1 for r in sec_rows if not r["matched"])
        sections_summary.append({
            "key": key,
            "label": label,
            "total": len(sec_rows),
            "matched": len(sec_rows) - mismatches,
            "mismatches": mismatches,
        })

    return {
        "date": target_date_str,
        "available": True,
        "file": {
            "filename": file_meta["filename"],
            "filepath": file_meta["filepath"],
            "rev_rank": file_meta["rev_rank"],
            "mtime": datetime.fromtimestamp(file_meta["mtime"]).strftime("%Y-%m-%d %H:%M:%S"),
            "size": file_meta["size"],
            "report_date": parsed["report_date"],
            "nrows": parsed["nrows"],
            "ncols": parsed["ncols"],
            "layout": parsed["layout"],
        },
        "total_compared": len(rows),
        "total_mismatches": sum(1 for r in rows if not r["matched"]),
        "sections": sections_summary,
        "rows": rows,
    }


def _find_curve_file(target_date_str: str) -> Optional[str]:
    curve_dir = r"\\10.3.95.200\HTTP-Access\Control_Room_Report\curve"
    if not os.path.isdir(curve_dir):
        return None
    dt = datetime.strptime(target_date_str, "%Y-%m-%d")
    ddmmyyyy = dt.strftime("%d%m%Y")
    for ext in (".xlsm", ".xlsx"):
        cand = os.path.join(curve_dir, f"curve_{ddmmyyyy}{ext}")
        if os.path.isfile(cand):
            return cand
    try:
        for fname in os.listdir(curve_dir):
            if fname.startswith("~$"):
                continue
            if ddmmyyyy in fname and os.path.splitext(fname)[1].lower() in (".xlsm", ".xlsx"):
                return os.path.join(curve_dir, fname)
    except OSError:
        pass
    return None


def _norm_plant_token(val: Any) -> str:
    s = re.sub(r"\([^)]*\)", "", str(val or "").upper())
    s = re.sub(r"[^A-Z0-9]+", " ", s).strip()
    return s


def run_psp_excel_deep_check(db: Any, target_date_str: str) -> Dict[str, Any]:
    """
    On-the-fly deep check of PSP Excel:
    - Section 3A State Entity Generation rules + 7-day trend series + CRMS outage capacity-on-bar check
    - 3A vs 2A State Control Area Generation consistency + 2A horizontal total check
    - 2A Net SCH (Curve SCHD&DC), Drawal (Curve 30SEC AW5:BC2887), and Shortage (MU Excel + 15-min blockwise)
    Saves nothing to DB.
    """
    from datetime import timedelta

    file_meta = resolve_latest_psp_excel(target_date_str)
    if not file_meta:
        return {
            "date": target_date_str,
            "available": False,
            "error": f"No PSP Excel file found for {target_date_str} in {PSP_EXCEL_BASE_DIR}",
        }

    parsed = parse_psp_excel(file_meta["filepath"], target_date_str)
    target_dt = datetime.strptime(target_date_str, "%Y-%m-%d").date()

    # --- 1. Build 7-day trend lookup for 3A stations from DB psp_data ---
    last_7_dates = [(target_dt - timedelta(days=i)).strftime("%Y-%m-%d") for i in range(6, -1, -1)]
    trend_peak_map: Dict[Tuple[str, str], List[Dict[str, Any]]] = {}
    trend_energy_map: Dict[Tuple[str, str], List[Dict[str, Any]]] = {}
    psp_docs_7d = {
        d["date"]: d
        for d in db.psp_collection.find(
            {"date": {"$in": last_7_dates}},
            {"_id": 0, "date": 1, "pspstateentitiesgeneration": 1},
        )
    }
    for d_str in last_7_dates:
        doc_d = psp_docs_7d.get(d_str) or {}
        for item in (doc_d.get("pspstateentitiesgeneration") or []):
            st = _canon_state(item.get("STATE_NAME"))
            sk, _ = _canon_station(item.get("CONSTITUENT_NAME"))
            if not sk:
                continue
            trend_peak_map.setdefault((st, sk), []).append({
                "date": d_str,
                "value": _clean_num(item.get("DAY_PEAK_MW")),
            })
            trend_energy_map.setdefault((st, sk), []).append({
                "date": d_str,
                "value": _clean_num(item.get("DAY_ENERGY")),
            })

    # --- 2. Build CRMS outage lookup for target_date_str ---
    outage_doc = db.db["psp_generation_outage_daily"].find_one({"date": target_date_str}, {"_id": 0, "rows": 1}) or {}
    outage_rows = outage_doc.get("rows") or []

    # Map plant names from frequency_mapping & station_mapping to outage keys
    fm_docs = list(db.db["frequency_mapping"].find({}, {"_id": 0, "plant_name": 1, "mis_name": 1, "crms_utility_name": 1, "wbes_name": 1, "is_state": 1}))
    sm_docs = list(db.db["station_mapping"].find({}, {"_id": 0, "plant_name": 1, "outage_key": 1, "state_name": 1}))
    units_docs = list(db.db["units_data"].find(
        {"ACTIVE": 1},
        {"_id": 0, "Generating_Station_Name": 1, "Unit_Number": 1, "rtg_plant_id": 1, "rtg_plant_name": 1, "plant_id": 1},
    ))
    unit_to_pid: Dict[Tuple[str, int], str] = {}
    name_to_pids: Dict[str, set] = {}
    for ud in units_docs:
        pid = str(ud.get("rtg_plant_id") or ud.get("plant_id") or "").strip()
        if not pid:
            continue
        gs_n = _norm_plant_token(ud.get("Generating_Station_Name"))
        try:
            u_num = int(str(ud.get("Unit_Number") or "").strip())
        except ValueError:
            u_num = None
        if gs_n and u_num is not None:
            unit_to_pid[(gs_n, u_num)] = pid
        for nm_key in (ud.get("rtg_plant_name"),):
            nm_n = _norm_plant_token(nm_key)
            if nm_n:
                name_to_pids.setdefault(nm_n, set()).add(pid)
    for fm in fm_docs:
        pid = str(fm.get("rtg_plant_id") or fm.get("plant_id") or "").strip()
        if not pid:
            continue
        for nm_key in (fm.get("plant_name"), fm.get("mis_name"), fm.get("crms_utility_name")):
            nm_n = _norm_plant_token(nm_key)
            if nm_n:
                name_to_pids.setdefault(nm_n, set()).add(pid)

    crms_alias_by_plant: Dict[str, List[str]] = {}
    for fm in fm_docs:
        pk = _norm_plant_token(fm.get("plant_name"))
        if pk:
            aliases = [pk]
            for f_key in ("mis_name", "crms_utility_name"):
                t = _norm_plant_token(fm.get(f_key))
                if t:
                    aliases.append(t)
            crms_alias_by_plant[pk] = aliases
    for sm in sm_docs:
        pk = _norm_plant_token(sm.get("plant_name"))
        ok = _norm_plant_token(sm.get("outage_key"))
        if pk and ok:
            crms_alias_by_plant.setdefault(pk, [pk]).append(ok)

    def _parse_outage_dt(d_val: Any, t_val: Any) -> Optional[datetime]:
        ds = str(d_val or "").strip()
        if not ds or ds.lower() in ("none", "null", "-"):
            return None
        ts = _clean_time(t_val) or "00:00"
        if ts == "24:00":
            ts = "23:59"
        for dfmt in ("%d/%m/%Y", "%Y-%m-%d", "%d-%m-%Y"):
            try:
                return datetime.strptime(f"{ds[:10]} {ts[:5]}", f"{dfmt} %H:%M")
            except Exception:
                continue
        return None

    def _parse_moment_dt(base_date_str: str, time_str: str) -> Optional[datetime]:
        t = _clean_time(time_str)
        if not t:
            return None
        try:
            d0 = datetime.strptime(base_date_str, "%Y-%m-%d")
            if t == "24:00":
                return d0 + timedelta(hours=23, minutes=59)
            hh, mm = [int(p) for p in t.split(":")[:2]]
            return d0.replace(hour=max(0, min(23, hh)), minute=max(0, min(59, mm)))
        except Exception:
            return None

    def _matched_outage_rows(state_name: str, station_key: str) -> List[Dict[str, Any]]:
        sk_norm = _norm_plant_token(station_key)
        if not sk_norm:
            return []
        aliases = set(crms_alias_by_plant.get(sk_norm, [sk_norm]))
        base_tokens = set(aliases)
        for a in list(aliases):
            stripped = re.sub(r"\b(TPS|STPS|TPP|HPP|HES|GPS|TPP\s*STAGE.*)$", "", a).strip()
            if len(stripped) >= 3:
                base_tokens.add(stripped)
        matched = []
        for r in outage_rows:
            if str(r.get("SECTOR") or "").upper() == "CENTRAL SECTOR":
                continue
            loc = _canon_state(r.get("LOCATION"))
            if state_name and loc and loc != state_name:
                continue
            el_norm = _norm_plant_token(r.get("ELEMENT_NAME"))
            if not el_norm:
                continue
            target_pids = name_to_pids.get(sk_norm) or set()
            if not target_pids:
                for a in aliases:
                    target_pids.update(name_to_pids.get(a, set()))
            try:
                unit_num = int(str(r.get("UNIT_NUMBER") or "").strip())
            except ValueError:
                unit_num = None
            unit_pid = unit_to_pid.get((el_norm, unit_num)) if unit_num is not None else None
            # Prefer dynamic Unit Master (units_data.rtg_plant_id) stage match when both sides resolve
            if target_pids and unit_pid:
                if unit_pid in target_pids:
                    matched.append(r)
                continue
            if any(tok == el_norm or (len(tok) >= 4 and (tok in el_norm or el_norm in tok)) for tok in base_tokens):
                matched.append(r)
        return matched

    def _calc_outage_at_moment(matched: List[Dict[str, Any]], moment_dt: Optional[datetime]) -> Tuple[float, str]:
        mw = 0.0
        names: List[str] = []
        for r in matched:
            out_dt = _parse_outage_dt(r.get("OUTAGE_DATE"), r.get("OUTAGE_TIME"))
            rev_dt = _parse_outage_dt(r.get("REVIVAL_DATE"), r.get("REVIVAL_TIME"))
            if moment_dt is not None and out_dt is not None:
                is_out = (out_dt <= moment_dt) and (rev_dt is None or moment_dt < rev_dt)
            else:
                # If no timestamp available, consider unit out for the day
                is_out = True
            if is_out:
                cap = _clean_num_zero(r.get("INSTALLED_CAPACITY"))
                mw += cap
                trip_s = f"{r.get('OUTAGE_DATE') or ''} {r.get('OUTAGE_TIME') or ''}".strip() or "N/A"
                rev_s = f"{r.get('REVIVAL_DATE') or ''} {r.get('REVIVAL_TIME') or ''}".strip() or "Ongoing"
                names.append(f"{r.get('ELEMENT_NAME')} U{r.get('UNIT_NUMBER')} ({cap:g} MW | Out: {trip_s} | Rev: {rev_s})")
        return round(mw, 2), "; ".join(names)

    dt_1900 = _parse_moment_dt(target_date_str, "19:00")
    dt_0300 = _parse_moment_dt(target_date_str, "03:00")

    # --- 3. Section 3A Checks ---
    BYPASSED_3A_GENERATORS = {"MACHKUND", "PURULIA PSP"}
    checks_3a: List[Dict[str, Any]] = []
    for row in parsed["section_3a"]:
        station_u = str(row.get("station_key") or "").upper()
        is_bypassed_gen = any(bg in station_u for bg in BYPASSED_3A_GENERATORS)
        inst_cap = row["installed_capacity"]
        peak_mw = row["peak_mw"]
        off_peak_mw = row["off_peak_mw"]
        day_peak_raw = row.get("day_peak_raw")
        has_day_peak = day_peak_raw is not None
        day_peak_mw = day_peak_raw
        day_peak_time = _clean_time(row.get("day_peak_time")) or ""
        avg_mw = row["avg_mw"]
        min_gen_mw = row.get("min_gen_mw")
        gross_mu = row["gross_mu"]
        net_mu = row["net_mu"]

        dt_dp = _parse_moment_dt(target_date_str, day_peak_time) if day_peak_time else None
        matched_out = _matched_outage_rows(row["state"], row["station_key"])
        out_mw_dp, out_units_dp = _calc_outage_at_moment(matched_out, dt_dp)
        out_mw_19, out_units_19 = _calc_outage_at_moment(matched_out, dt_1900)
        out_mw_03, out_units_03 = _calc_outage_at_moment(matched_out, dt_0300)

        # Union tooltip detailing all matched unit outages with trip & restoration times
        _, out_units_all = _calc_outage_at_moment(matched_out, None)

        cap_bar_dp = round(max(0.0, inst_cap - out_mw_dp), 2) if inst_cap > 0 else 0.0
        cap_bar_19 = round(max(0.0, inst_cap - out_mw_19), 2) if inst_cap > 0 else 0.0
        cap_bar_03 = round(max(0.0, inst_cap - out_mw_03), 2) if inst_cap > 0 else 0.0

        chk_day_peak_ge = True if (is_bypassed_gen or not has_day_peak) else (
            day_peak_mw + 0.5 >= peak_mw
            and day_peak_mw + 0.5 >= off_peak_mw
            and day_peak_mw + 0.5 >= avg_mw
        )
        is_thermal = bool(row.get("is_thermal")) or ("THERMAL" in station_u)
        if is_bypassed_gen or net_mu <= 0:
            chk_gross_gt_net = True
        elif is_thermal:
            chk_gross_gt_net = round(gross_mu, 4) > round(net_mu, 4)
        else:
            chk_gross_gt_net = round(gross_mu, 4) >= round(net_mu, 4)
        chk_day_peak_gt_min = True if (is_bypassed_gen or not has_day_peak or min_gen_mw is None or min_gen_mw <= 0) else (day_peak_mw > min_gen_mw)

        chk_cap_dp = True if (is_bypassed_gen or not has_day_peak or cap_bar_dp <= 0) else (day_peak_mw <= cap_bar_dp + 0.5)
        chk_cap_19 = True if (is_bypassed_gen or cap_bar_19 <= 0) else (peak_mw <= cap_bar_19 + 0.5)
        chk_cap_03 = True if (is_bypassed_gen or cap_bar_03 <= 0) else (off_peak_mw <= cap_bar_03 + 0.5)
        chk_cap_on_bar = chk_cap_dp and chk_cap_19 and chk_cap_03

        reasons = []
        if not chk_day_peak_ge:
            reasons.append("Day Peak < Peak/Off-Peak/Avg")
        if not chk_gross_gt_net:
            reasons.append("Gross MU <= Net MU (Thermal)" if is_thermal else "Gross MU < Net MU")
        if not chk_day_peak_gt_min:
            reasons.append("Day Peak <= Min Gen")
        if not chk_cap_dp:
            reasons.append(f"Day Peak > Cap on Bar ({f'at {day_peak_time}' if day_peak_time else 'DP'})")
        if not chk_cap_19:
            reasons.append("19:00 Peak > Cap on Bar")
        if not chk_cap_03:
            reasons.append("03:00 Off-Peak > Cap on Bar")

        overall_ok = chk_day_peak_ge and chk_gross_gt_net and chk_day_peak_gt_min and chk_cap_on_bar
        checks_3a.append({
            "state": row["state"],
            "station": row["station_key"],
            "raw_name": row["raw_name"],
            "fuel_category": row.get("fuel_category"),
            "is_thermal": is_thermal,
            "inst_cap": inst_cap,
            "day_peak_time": day_peak_time,
            "outage_mw": out_mw_dp,
            "outage_mw_day_peak": out_mw_dp,
            "outage_mw_peak": out_mw_19,
            "outage_mw_off_peak": out_mw_03,
            "outage_units": out_units_all or out_units_dp or out_units_19 or out_units_03,
            "cap_on_bar": cap_bar_dp,
            "cap_on_bar_day_peak": cap_bar_dp,
            "cap_on_bar_peak": cap_bar_19,
            "cap_on_bar_off_peak": cap_bar_03,
            "chk_cap_dp": chk_cap_dp,
            "chk_cap_19": chk_cap_19,
            "chk_cap_03": chk_cap_03,
            "peak_mw": peak_mw,
            "off_peak_mw": off_peak_mw,
            "day_peak_mw": day_peak_mw,
            "avg_mw": avg_mw,
            "min_gen_mw": min_gen_mw,
            "gross_mu": gross_mu,
            "net_mu": net_mu,
            "chk_day_peak_ge": chk_day_peak_ge,
            "chk_gross_gt_net": chk_gross_gt_net,
            "chk_day_peak_gt_min": chk_day_peak_gt_min,
            "chk_cap_on_bar": chk_cap_on_bar,
            "overall_ok": overall_ok,
            "bypassed": is_bypassed_gen,
            "reasons": reasons,
            "day_peak_7d_series": trend_peak_map.get((row["state"], row["station_key"]), []),
            "net_mu_7d_series": trend_energy_map.get((row["state"], row["station_key"]), []),
        })
    checks_3a.sort(key=lambda x: (0 if not x["overall_ok"] else 1, x["state"], x["station"]))

    # --- 4. Section 3A vs 2A Consistency ---
    sub_by_state: Dict[str, Dict[str, float]] = {}
    for sub in parsed.get("section_3a_subtotals", []):
        st = sub["state"]
        lbl = sub["label"]
        bucket = sub_by_state.setdefault(st, {})
        bucket[lbl] = round(bucket.get(lbl, 0.0) + sub["net_mu"], 4)

    checks_3a_2a: List[Dict[str, Any]] = []
    for row2a in parsed["section_2a"]:
        st = row2a["state"]
        if st == "RAILWAYS_ER ISTS":
            continue
        subs = sub_by_state.get(st, {})

        # 2A horizontal sum check
        left_sum = round(
            row2a["thermal"] + row2a["hydro"] + row2a.get("gas", 0.0) + row2a["renewable"] + row2a["others"],
            3,
        )
        horiz_diff = round(row2a["total"] - left_sum, 3)
        checks_3a_2a.append({
            "state": st,
            "check_name": "2A Total == Sum of Components",
            "val_3a": left_sum,
            "val_2a": row2a["total"],
            "diff": horiz_diff,
            "matched": abs(horiz_diff) <= 0.03,
        })

        for label_3a, key_2a, disp in [
            ("TOTAL THERMAL", "thermal", "3A Total THERMAL vs 2A Thermal"),
            ("TOTAL HYDEL", "hydro", "3A Total HYDEL vs 2A Hydro"),
            ("TOTAL RES", "renewable", "3A Total RES vs 2A Renewable"),
        ]:
            if label_3a in subs:
                v3 = subs[label_3a]
                if st == "WEST BENGAL" and label_3a == "TOTAL THERMAL":
                    v3 += subs.get("TOTAL CESC", 0.0)
                v3 = round(v3, 3)
                v2 = round(row2a[key_2a], 3)
                diff = round(v3 - v2, 3)
                checks_3a_2a.append({
                    "state": st,
                    "check_name": disp,
                    "val_3a": v3,
                    "val_2a": v2,
                    "diff": diff,
                    "matched": abs(diff) <= 0.05,
                })

        # Total State in 3A vs Total in 2A
        total_st_val = None
        for k, v in subs.items():
            if k.startswith("TOTAL ") and _canon_state(k.replace("TOTAL ", "")) == st:
                total_st_val = round(v, 3)
                break
        if total_st_val is not None:
            v2_tot = round(row2a["total"], 3)
            diff_tot = round(total_st_val - v2_tot, 3)
            checks_3a_2a.append({
                "state": st,
                "check_name": "3A State Total vs 2A Total",
                "val_3a": total_st_val,
                "val_2a": v2_tot,
                "diff": diff_tot,
                "matched": abs(diff_tot) <= 0.05,
            })

    checks_3a_2a.sort(key=lambda x: (0 if not x["matched"] else 1, x["state"], x["check_name"]))

    # --- 5. Section 2A Cross-Checks: Curve Net SCH, Curve 30SEC Drawal, Shortage ---
    curve_path = _find_curve_file(target_date_str)
    curve_sched_net: Dict[str, Optional[float]] = {}
    curve_drawal: Dict[str, Optional[float]] = {}
    curve_error = None

    wbes_by_state: Dict[str, str] = {}
    for fm in fm_docs:
        if fm.get("is_state") and fm.get("wbes_name"):
            wbes_by_state[_canon_state(fm.get("plant_name"))] = str(fm["wbes_name"]).strip().upper()

    if curve_path:
        try:
            cwb = load_workbook(curve_path, data_only=True, read_only=True)
            if "SCHD&DC" in cwb.sheetnames:
                ws_sch = cwb["SCHD&DC"]
                sch_rows = list(ws_sch.iter_rows(min_row=1, max_row=105, values_only=True))
                header_row_idx = None
                col_by_heading: Dict[str, int] = {}
                for ri in range(min(5, len(sch_rows))):
                    for ci, val in enumerate(sch_rows[ri] or []):
                        vs = str(val or "").strip().upper()
                        if "_SCHED_NET" in vs:
                            header_row_idx = ri
                            col_by_heading[vs] = ci
                if header_row_idx is not None:
                    data_rows = sch_rows[header_row_idx + 1: header_row_idx + 97]
                    for st, wbes_name in wbes_by_state.items():
                        target_col_name = f"{wbes_name}_SCHED_NET"
                        ci = col_by_heading.get(target_col_name)
                        if ci is not None:
                            vals = [_clean_num(r[ci]) for r in data_rows if r and ci < len(r) and _clean_num(r[ci]) is not None]
                            if vals:
                                curve_sched_net[st] = round(sum(vals) / 4000.0, 3)

            if "30SEC" in cwb.sheetnames:
                ws_30 = cwb["30SEC"]
                # AW5:BC2887 => min_col=49, max_col=55, min_row=5, max_row=2887
                r30 = list(ws_30.iter_rows(min_row=5, max_row=2887, min_col=49, max_col=55, values_only=True))
                if len(r30) >= 4:
                    # Row 5 (idx 0) = 'actual', Row 6 (idx 1) = state names, Row 7 (idx 2) = omitted, Rows 8..2887 (idx 3..) = data
                    drawal_alias = {
                        "bseb": "BIHAR",
                        "jseb": "JHARKHAND",
                        "dvc": "DVC",
                        "gridco": "ODISHA",
                        "wbseb": "WEST BENGAL",
                        "sikkim": "SIKKIM",
                    }
                    hdr_row = r30[1]
                    data_30 = r30[3:]
                    for ci, hval in enumerate(hdr_row):
                        hk = str(hval or "").strip().lower()
                        st_canon = drawal_alias.get(hk)
                        if st_canon:
                            vals = [_clean_num(row[ci]) for row in data_30 if row and ci < len(row) and _clean_num(row[ci]) is not None]
                            if vals:
                                curve_drawal[st_canon] = round(sum(vals) / 120000.0, 3)
            cwb.close()
        except Exception as exc:
            curve_error = str(exc)
    else:
        curve_error = f"Curve file not found for {target_date_str}"

    # Shortage Excel + 15-min DemandAndShortageData check
    from routes.psp_routes import build_shortage_excel_crosscheck
    shortage_cc = build_shortage_excel_crosscheck(db, target_date_str)
    sc_by_state = {r["state"]: r for r in (shortage_cc.get("rows") or [])}

    def _within_pct(v1: float, v2: Optional[float], pct: float = 2.0) -> Tuple[bool, Optional[float]]:
        if v2 is None:
            return False, None
        denom = max(abs(v1), abs(v2))
        if denom < 1e-6:
            return True, 0.0
        err_pct = round(abs(v1 - v2) / denom * 100.0, 2)
        return err_pct <= pct, err_pct

    checks_2a_crosscheck: List[Dict[str, Any]] = []
    for row2a in parsed["section_2a"]:
        st = row2a["state"]
        if st == "RAILWAYS_ER ISTS":
            continue
        sch_2a = round(row2a["drawal_schedule"], 3)
        sch_cv = curve_sched_net.get(st)
        sch_diff = round(sch_2a - sch_cv, 3) if sch_cv is not None else None
        sch_ok, sch_err_pct = _within_pct(sch_2a, sch_cv, 0.5)

        drw_2a = round(row2a["actual_drawal"], 3)
        drw_cv = curve_drawal.get(st)
        drw_diff = round(drw_2a - drw_cv, 3) if drw_cv is not None else None
        drw_ok, drw_err_pct = _within_pct(drw_2a, drw_cv, 2.0)

        sc_row = sc_by_state.get(st, {})
        ex_mu = sc_row.get("excel_mu")
        abs_2a_short = round(abs(row2a["shortage"]), 3)
        block_series = sc_row.get("blockwise_series") or []
        nonzero_blocks = [b for b in block_series if b.get("shortage_mw") is not None and abs(float(b["shortage_mw"])) > 0]
        has_nonzero_block = len(nonzero_blocks) > 0

        mu_mismatch = (ex_mu is None) or abs(abs_2a_short - float(ex_mu)) > 0.02
        block_mismatch = (has_nonzero_block and (abs_2a_short == 0 or (ex_mu is not None and float(ex_mu) == 0)))
        short_ok = not mu_mismatch and not block_mismatch

        short_reason = "Matched"
        if mu_mismatch and block_mismatch:
            short_reason = f"MU mismatch & {len(nonzero_blocks)} non-zero 15-min shortage blocks"
        elif block_mismatch:
            short_reason = f"Non-zero 15-min blockwise shortage data ({len(nonzero_blocks)} blocks, Peak {sc_row.get('peak_block_shortage_mw')} MW)"
        elif mu_mismatch:
            short_reason = "Excel MU value mismatch (Report on energy shortage)"

        overall_2a_ok = sch_ok and drw_ok and short_ok
        checks_2a_crosscheck.append({
            "state": st,
            "sch_2a": sch_2a,
            "sch_curve": sch_cv,
            "sch_diff": sch_diff,
            "sch_err_pct": sch_err_pct,
            "sch_ok": sch_ok,
            "drw_2a": drw_2a,
            "drw_curve": drw_cv,
            "drw_diff": drw_diff,
            "drw_err_pct": drw_err_pct,
            "drw_ok": drw_ok,
            "shortage_2a": row2a["shortage"],
            "shortage_excel_mu": ex_mu,
            "nonzero_block_count": len(nonzero_blocks),
            "peak_block_shortage_mw": sc_row.get("peak_block_shortage_mw"),
            "short_ok": short_ok,
            "short_reason": short_reason,
            "overall_ok": overall_2a_ok,
        })
    checks_2a_crosscheck.sort(key=lambda x: (0 if not x["overall_ok"] else 1, x["state"]))

    return {
        "date": target_date_str,
        "available": True,
        "file": {
            "filename": file_meta["filename"],
            "rev_rank": file_meta["rev_rank"],
            "mtime": datetime.fromtimestamp(file_meta["mtime"]).strftime("%Y-%m-%d %H:%M:%S"),
            "report_date": parsed["report_date"],
        },
        "curve_file": os.path.basename(curve_path) if curve_path else None,
        "curve_error": curve_error,
        "tolerances": {"schedule_pct": 0.5, "drawal_pct": 2.0},
        "summary": {
            "3a_total": len(checks_3a),
            "3a_mismatches": sum(1 for r in checks_3a if not r["overall_ok"]),
            "3a_2a_total": len(checks_3a_2a),
            "3a_2a_mismatches": sum(1 for r in checks_3a_2a if not r["matched"]),
            "2a_cc_total": len(checks_2a_crosscheck),
            "2a_cc_mismatches": sum(1 for r in checks_2a_crosscheck if not r["overall_ok"]),
        },
        "checks_3a": checks_3a,
        "checks_3a_2a": checks_3a_2a,
        "checks_2a_crosscheck": checks_2a_crosscheck,
    }


def build_2a_curve_diff_trend(
    db: Any,
    state_name: str,
    metric: str,
    start_date_str: str,
    end_date_str: str,
) -> Dict[str, Any]:
    """Build daily Curve vs 2A PSP difference trend (MU & %) for a state and date range."""
    st_canon = _canon_state(state_name)
    m_key = "schedule" if str(metric or "").strip().lower().startswith("sch") else "drawal"
    tol_pct = 0.5 if m_key == "schedule" else 2.0

    s_dt = datetime.strptime(start_date_str, "%Y-%m-%d").date()
    e_dt = datetime.strptime(end_date_str, "%Y-%m-%d").date()
    if s_dt > e_dt:
        s_dt, e_dt = e_dt, s_dt
    # Cap range to 62 days for responsive on-the-fly Excel parsing
    if (e_dt - s_dt).days > 62:
        s_dt = e_dt - timedelta(days=62)

    fm_docs = list(db.db["frequency_mapping"].find({}, {"_id": 0, "plant_name": 1, "is_state": 1, "wbes_name": 1}))
    wbes_by_state: Dict[str, str] = {}
    for fm in fm_docs:
        if fm.get("is_state") and fm.get("wbes_name"):
            wbes_by_state[_canon_state(fm.get("plant_name"))] = str(fm["wbes_name"]).strip().upper()
    target_wbes = wbes_by_state.get(st_canon)

    drawal_alias = {
        "bseb": "BIHAR",
        "jseb": "JHARKHAND",
        "dvc": "DVC",
        "gridco": "ODISHA",
        "wbseb": "WEST BENGAL",
        "sikkim": "SIKKIM",
    }

    rows: List[Dict[str, Any]] = []
    curr = s_dt
    while curr <= e_dt:
        d_str = curr.isoformat()
        curr += timedelta(days=1)

        psp_val: Optional[float] = None
        curve_val: Optional[float] = None

        fmeta = resolve_latest_psp_excel(d_str)
        if fmeta:
            try:
                parsed = parse_psp_excel(fmeta["filepath"], d_str)
                for r2a in parsed.get("section_2a") or []:
                    if _canon_state(r2a.get("state")) == st_canon:
                        psp_val = round(float(r2a["drawal_schedule"] if m_key == "schedule" else r2a["actual_drawal"]), 3)
                        break
            except Exception:
                pass

        cpath = _find_curve_file(d_str)
        if cpath:
            try:
                cwb = load_workbook(cpath, data_only=True, read_only=True)
                if m_key == "schedule" and target_wbes and "SCHD&DC" in cwb.sheetnames:
                    ws_sch = cwb["SCHD&DC"]
                    sch_rows = list(ws_sch.iter_rows(min_row=1, max_row=105, values_only=True))
                    h_idx = None
                    col_idx = None
                    target_col = f"{target_wbes}_SCHED_NET"
                    for ri in range(min(5, len(sch_rows))):
                        for ci, val in enumerate(sch_rows[ri] or []):
                            vs = str(val or "").strip().upper()
                            if vs == target_col:
                                h_idx = ri
                                col_idx = ci
                                break
                        if col_idx is not None:
                            break
                    if h_idx is not None and col_idx is not None:
                        data_rows = sch_rows[h_idx + 1: h_idx + 97]
                        vals = [_clean_num(r[col_idx]) for r in data_rows if r and col_idx < len(r) and _clean_num(r[col_idx]) is not None]
                        if vals:
                            curve_val = round(sum(vals) / 4000.0, 3)
                elif m_key == "drawal" and "30SEC" in cwb.sheetnames:
                    ws_30 = cwb["30SEC"]
                    r30 = list(ws_30.iter_rows(min_row=5, max_row=2887, min_col=49, max_col=55, values_only=True))
                    if len(r30) >= 4:
                        state_hdr = r30[1]
                        data_rows = r30[3:]
                        for ci, h in enumerate(state_hdr):
                            hs = str(h or "").strip().lower()
                            if drawal_alias.get(hs) == st_canon:
                                vals = [_clean_num(r[ci]) for r in data_rows if r and ci < len(r) and _clean_num(r[ci]) is not None]
                                if vals:
                                    curve_val = round(sum(vals) / 120000.0, 3)
                                break
                cwb.close()
            except Exception:
                pass

        diff_mu = None
        diff_pct = None
        ok = False
        if psp_val is not None and curve_val is not None:
            diff_mu = round(psp_val - curve_val, 3)
            denom = max(abs(psp_val), abs(curve_val))
            diff_pct = 0.0 if denom < 1e-6 else round((psp_val - curve_val) / denom * 100.0, 2)
            ok = abs(diff_pct) <= tol_pct

        rows.append({
            "date": d_str,
            "psp_mu": psp_val,
            "curve_mu": curve_val,
            "diff_mu": diff_mu,
            "diff_pct": diff_pct,
            "ok": ok,
        })

    return {
        "state": st_canon,
        "metric": m_key,
        "metric_label": "Schedule (Net SCH)" if m_key == "schedule" else "Drawal",
        "tolerance_pct": tol_pct,
        "start_date": s_dt.isoformat(),
        "end_date": e_dt.isoformat(),
        "rows": rows,
    }
