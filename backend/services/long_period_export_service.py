"""Excel (multi-sheet DataFrame), HTML, Word (.docx), and PDF exports for Long-Period Frequency Analysis."""
from __future__ import annotations

from collections import defaultdict
from datetime import datetime
import html
import io
import json
from typing import Any, Dict, List, Optional

from docx import Document
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Pt, RGBColor
import openpyxl
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


def _fmt_date(ts: Any) -> str:
    s = str(ts or "").strip()
    if len(s) >= 10 and "-" in s[:10]:
        return f"{s[8:10]}-{s[5:7]}-{s[2:4]}"
    return s


def _fmt_dt(ts: Any) -> str:
    s = str(ts or "").strip()
    if len(s) >= 16 and "-" in s[:10]:
        return f"{s[8:10]}-{s[5:7]}-{s[2:4]} {s[11:16]}"
    return s


def _compute_stats(
    frequency: List[Optional[float]],
    deviation: List[Optional[float]],
    timestamps: List[str],
    is_state: bool,
    event_type: str,
) -> Dict[str, Any]:
    high = event_type == "high"
    thresh = 50.05 if high else 49.90
    valid = 0
    ev_count = 0
    helping = 0
    adverse = 0
    peak_val = None
    peak_ts = "—"
    peak_hz = None

    extreme_idx = None
    extreme_freq = None
    for idx, f in enumerate(frequency or []):
        if f is None:
            continue
        if extreme_freq is None or (f > extreme_freq if high else f < extreme_freq):
            extreme_freq = f
            extreme_idx = idx

    helped_at_extreme = False
    adverse_at_extreme = False
    for i, (f, d, ts) in enumerate(zip(frequency or [], deviation or [], timestamps or [])):
        if f is None or d is None:
            continue
        valid += 1
        in_ev = (f > thresh) if high else (f < thresh)
        if not in_ev:
            continue
        ev_count += 1
        is_help = (
            (d > 0)
            if (high and is_state)
            else (d < 0)
            if (high and not is_state)
            else (d < 0)
            if (not high and is_state)
            else (d > 0)
        )
        if is_help:
            helping += 1
            if i == extreme_idx:
                helped_at_extreme = True
        else:
            adverse += 1
            if i == extreme_idx:
                adverse_at_extreme = True
            if peak_val is None or abs(d) > abs(peak_val):
                peak_val = d
                peak_ts = _fmt_dt(ts)
                peak_hz = f

    pct = round((adverse / valid) * 100, 1) if valid else 0.0
    helping_ev_pct = round((helping / ev_count) * 100, 1) if ev_count else 0.0
    adverse_ev_pct = round((adverse / ev_count) * 100, 1) if ev_count else 0.0
    label = ("UD" if is_state else "OI") if high else ("OD" if is_state else "UI")
    return {
        "label": label,
        "pct": pct,
        "helping_ev_pct": helping_ev_pct,
        "adverse_ev_pct": adverse_ev_pct,
        "helped_at_extreme": helped_at_extreme,
        "adverse_at_extreme": adverse_at_extreme,
        "green_tick": helping_ev_pct > 60.0 and helped_at_extreme,
        "adverse_red_flag": adverse_ev_pct > 60.0 and adverse_at_extreme,
        "peak_val": peak_val,
        "peak_ts": peak_ts,
        "peak_hz": peak_hz,
        "adverse_mins": adverse,
        "valid_mins": valid,
        "event_mins": ev_count,
    }


def _all_generators(data: Dict[str, Any]) -> List[Dict[str, Any]]:
    out = []
    for st in data.get("states") or []:
        for g in st.get("generators") or []:
            out.append({**g, "_group": f"State: {st.get('name')}"})
    for g in data.get("ipp_generators") or []:
        out.append({**g, "_group": "IPP"})
    for g in data.get("isgs_generators") or []:
        out.append({**g, "_group": "ISGS"})
    return out


def _compute_intra_state_thermal_min_dc(data: Dict[str, Any], event_type: str = "high") -> Dict[str, Any]:
    """Compute Min (High Freq >50.05 Hz) or Max (Low Freq <49.90 Hz) Actual Gen (% of Normative DC) per date for State Thermal generators."""
    high = event_type == "high"
    timestamps = data.get("timestamps") or []
    freq = data.get("frequency") or []
    dates_ordered: List[str] = []
    seen_d = set()
    for ts in timestamps:
        d = _fmt_date(ts)
        if d and d not in seen_d:
            seen_d.add(d)
            dates_ordered.append(d)

    rows: List[Dict[str, Any]] = []
    for st in data.get("states") or []:
        st_name = str(st.get("name") or "")
        for g in st.get("generators") or []:
            if (g.get("gen_type") or "Thermal") != "Thermal":
                continue
            act = g.get("actual") or []
            dc = g.get("dc") or []
            cap_bar = g.get("capacity_on_bar") or []
            inst_cap = g.get("installed_capacity")
            x_factor = 0.937
            by_date: Dict[str, List[float]] = defaultdict(list)
            overall_vals: List[float] = []
            for i, ts in enumerate(timestamps):
                f = freq[i] if i < len(freq) else None
                a = act[i] if i < len(act) else None
                cb = cap_bar[i] if i < len(cap_bar) else None
                if cb is not None and float(cb) > 0:
                    norm_dc = float(cb) * x_factor
                elif inst_cap is not None and float(inst_cap) > 0:
                    norm_dc = float(inst_cap) * x_factor
                else:
                    d_val = dc[i] if i < len(dc) else None
                    norm_dc = float(d_val) if (d_val is not None and float(d_val) > 0) else None
                in_ev = (f is not None and (f > 50.05 if high else f < 49.90))
                if in_ev and a is not None and norm_dc is not None and norm_dc > 0:
                    pct = (float(a) / norm_dc) * 100.0
                    by_date[_fmt_date(ts)].append(pct)
                    overall_vals.append(pct)
            day_vals = {
                d: (round(min(by_date[d]) if high else max(by_date[d])) if by_date.get(d) else None)
                for d in dates_ordered
            }
            rows.append({
                "plant": str(g.get("name") or ""),
                "state": st_name,
                "day_mins": day_vals,
                "overall_min": (round(min(overall_vals) if high else max(overall_vals)) if overall_vals else None),
            })
    return {"dates": dates_ordered, "rows": rows}


def build_long_period_excel(data: Dict[str, Any], event_type: str = "low") -> bytes:
    wb = openpyxl.Workbook()
    header_fill = PatternFill("solid", fgColor="0F172A")
    header_font = Font(bold=True, color="FFFFFF", size=10)
    thin = Side(style="thin", color="CBD5E1")
    border = Border(left=thin, right=thin, top=thin, bottom=thin)

    def style_header(ws):
        for cell in ws[1]:
            cell.fill = header_fill
            cell.font = header_font
            cell.alignment = Alignment(horizontal="center", vertical="center")
            cell.border = border
        ws.freeze_panes = "A2"

    timestamps = data.get("timestamps") or []
    freq = data.get("frequency") or []

    ws_sum = wb.active
    ws_sum.title = "Summary_Availability"
    ws_sum.append(["Group", "Entity", "Type", "WBES / RTG ID", "SCADA / Curve Header", "Actual Pts", "Schedule Pts", "Total Pts", "Helping % (Event)", "Deteriorating % (Event)", "Peak Adverse (MW)", "Peak Time", "Peak Hz", "CRMS Msgs", "Unit Outages"])
    for st in data.get("states") or []:
        st_stat = _compute_stats(freq, st.get("deviation") or [], timestamps, True, event_type)
        ws_sum.append([
            "State", st.get("name"), "State", st.get("wbes_name") or "", st.get("curve_actual") or "",
            sum(1 for v in (st.get("actual") or []) if v is not None),
            sum(1 for v in (st.get("schedule") or []) if v is not None),
            len(timestamps),
            st_stat["helping_ev_pct"], st_stat["adverse_ev_pct"], st_stat["peak_val"], st_stat["peak_ts"], st_stat["peak_hz"],
            len(st.get("crms_messages") or []), 0,
        ])
    for g in _all_generators(data):
        gs = _compute_stats(freq, g.get("deviation") or [], timestamps, False, event_type)
        ws_sum.append([
            g["_group"], g.get("name"), f"{g.get('gen_type', 'Thermal')} ({g.get('utility_type', '')})",
            g.get("rtg_plant_id") or "", g.get("scada_header") or "",
            g.get("actual_points", 0), g.get("schedule_points", 0), len(timestamps),
            gs["helping_ev_pct"], gs["adverse_ev_pct"], gs["peak_val"], gs["peak_ts"], gs["peak_hz"],
            len(g.get("crms_messages") or []), len(g.get("outages") or []),
        ])
    style_header(ws_sum)

    ws_st = wb.create_sheet("States_Data")
    st_headers = ["Timestamp (dd-mm-yy hh:mm)", "Frequency (Hz)"]
    states = data.get("states") or []
    for st in states:
        nm = st.get("name")
        st_headers.extend([f"{nm} Schedule (MW)", f"{nm} Actual (MW)", f"{nm} Deviation (MW)"])
    ws_st.append(st_headers)
    for i, ts in enumerate(timestamps):
        row = [_fmt_dt(ts), freq[i] if i < len(freq) else None]
        for st in states:
            row.extend([
                (st.get("schedule") or [])[i] if i < len(st.get("schedule") or []) else None,
                (st.get("actual") or [])[i] if i < len(st.get("actual") or []) else None,
                (st.get("deviation") or [])[i] if i < len(st.get("deviation") or []) else None,
            ])
        ws_st.append(row)
    style_header(ws_st)

    def write_gen_sheet(sheet_name: str, gens: List[Dict[str, Any]], include_state: bool = False):
        ws = wb.create_sheet(sheet_name)
        cols = (["State"] if include_state else []) + ["Generator", "Gen Type", "Utility Type", "Installed Cap (MW)", "Timestamp (dd-mm-yy hh:mm)", "Frequency (Hz)", "Capacity on Bar (MW)", "DC (MW)", "55% DC (MW)", "Schedule (MW)", "Actual (MW)", "Deviation (MW)"]
        ws.append(cols)
        for g in gens:
            dc, dc55, cob, sch, act, dev = g.get("dc") or [], g.get("dc55") or [], g.get("capacity_on_bar") or [], g.get("schedule") or [], g.get("actual") or [], g.get("deviation") or []
            for i, ts in enumerate(timestamps):
                row = ([g.get("state_name")] if include_state else []) + [
                    g.get("name"), g.get("gen_type"), g.get("utility_type"), g.get("installed_capacity"), _fmt_dt(ts),
                    freq[i] if i < len(freq) else None,
                    cob[i] if i < len(cob) else None,
                    dc[i] if i < len(dc) else None,
                    dc55[i] if i < len(dc55) else None,
                    sch[i] if i < len(sch) else None,
                    act[i] if i < len(act) else None,
                    dev[i] if i < len(dev) else None,
                ]
                ws.append(row)
        style_header(ws)

    state_gens = [g for st in states for g in (st.get("generators") or [])]
    write_gen_sheet("State_Generators", state_gens, include_state=True)
    write_gen_sheet("IPP_Generators", data.get("ipp_generators") or [], include_state=False)
    write_gen_sheet("ISGS_Generators", data.get("isgs_generators") or [], include_state=False)

    ws_crms = wb.create_sheet("CRMS_Messages")
    ws_crms.append(["Time (dd-mm-yy hh:mm)", "Category", "Issued To", "Message No", "Remarks"])
    for m in data.get("crms_messages") or []:
        ws_crms.append([_fmt_dt(m.get("timestamp") or m.get("message_date")), ", ".join(m.get("category") or []), ", ".join(m.get("issued_to") or []), m.get("message_no") or "", m.get("remarks") or ""])
    style_header(ws_crms)

    ws_out = wb.create_sheet("Unit_Outages")
    ws_out.append(["Group", "Generator", "Unit Name", "Capacity (MW)", "Outage Type", "Outage Time", "Revival / Expected", "Reason"])
    for g in _all_generators(data):
        for o in g.get("outages") or []:
            ws_out.append([g["_group"], g.get("name"), o.get("unit_name"), o.get("capacity_mw"), o.get("outage_type"), o.get("outage_time"), o.get("revival_time"), o.get("reason")])
    style_header(ws_out)

    buf = io.BytesIO()
    wb.save(buf)
    return buf.getvalue()


def build_long_period_html(data: Dict[str, Any], event_type: str = "low") -> str:
    timestamps = data.get("timestamps") or []
    op_label = "High Frequency (> 50.05 Hz)" if event_type == "high" else "Low Frequency (< 49.90 Hz)"
    thermal_tbl_html = ""
    if event_type == "high":
        min_dc = _compute_intra_state_thermal_min_dc(data)
        if min_dc["rows"]:
            d_cols = "".join(f"<th>{html.escape(d)}</th>" for d in min_dc["dates"])
            body_rows = ""
            # Group consecutive rows by State for clean rowspan
            i = 0
            rlist = min_dc["rows"]
            while i < len(rlist):
                st = rlist[i]["state"]
                span = 1
                while i + span < len(rlist) and rlist[i + span]["state"] == st:
                    span += 1
                for j in range(span):
                    row = rlist[i + j]
                    st_td = f'<td rowspan="{span}" style="font-weight:800;text-align:center;background:#F8FAFC">{html.escape(st)}</td>' if j == 0 else ""
                    d_tds = ""
                    for d in min_dc["dates"]:
                        val = row["day_mins"].get(d)
                        if val is None:
                            d_tds += '<td style="text-align:center">—</td>'
                        else:
                            bg = "background:#FADBD8;color:#991B1B;font-weight:800;" if val > 60 else "font-weight:700;"
                            d_tds += f'<td style="text-align:center;{bg}">{val}%</td>'
                    body_rows += f"<tr><td><b>{html.escape(row['plant'])}</b></td>{st_td}{d_tds}</tr>"
                i += span
            thermal_tbl_html = f"""
            <div class="card">
              <div class="card-title"><span class="gen-name" style="text-decoration:underline">Performance of Intra-state Thermal generators:</span></div>
              <table class="perf-tbl">
                <thead>
                  <tr><th rowspan="2">Thermal Plants</th><th rowspan="2">State</th><th colspan="{len(min_dc['dates'])}">Minimum Actual Generation (% of DC)</th></tr>
                  <tr>{d_cols}</tr>
                </thead>
                <tbody>{body_rows}</tbody>
              </table>
            </div>"""

    payload_json = json.dumps({
        "timestamps": timestamps,
        "frequency": data.get("frequency") or [],
        "states": data.get("states") or [],
        "ipp_generators": data.get("ipp_generators") or [],
        "isgs_generators": data.get("isgs_generators") or [],
        "event_type": "high" if event_type == "high" else "low",
    }).replace("</", "<\\/")

    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Frequency Analysis — Consolidated Plots &amp; Outages</title>
<script src="https://cdn.jsdelivr.net/npm/echarts@5/dist/echarts.min.js"></script>
<style>
.chart-state, .chart-gen {{ user-select: none; -webkit-user-select: none; -moz-user-select: none; -ms-user-select: none; }}
body {{ font-family: Segoe UI, Arial, sans-serif; margin: 20px; background: #F8FAFC; color: #0F172A; }}
h1 {{ color: #03624C; margin-bottom: 4px; font-size: 20px; }}
.meta {{ color: #475569; font-size: 13px; margin-bottom: 18px; }}
.card {{ background: #FFFFFF; border: 1px solid #CBD5E1; border-radius: 10px; padding: 14px; margin-bottom: 18px; }}
.card-title {{ font-weight: 900; font-size: 17px; margin-bottom: 10px; display: flex; gap: 8px; flex-wrap: wrap; align-items: center; border-bottom: 1px solid #E2E8F0; padding-bottom: 6px; }}
.gen-name {{ font-size: 17.5px; font-weight: 900; color: #0F172A; letter-spacing: 0.2px; }}
.badge {{ font-size: 11px; padding: 3px 9px; border-radius: 999px; font-weight: 800; background: #E2E8F0; color: #0F172A; }}
.badge-group {{ background: #0F172A; color: #FFFFFF; text-transform: uppercase; }}
.badge-hydro {{ background: #E0F2FE; color: #0369A1; }}
.badge-thermal {{ background: #FEF3C7; color: #92400E; }}
.green-tick {{ margin-left: auto; background: #DCFCE7; color: #15803D; border: 1.5px solid #16A34A; padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 900; display: inline-flex; align-items: center; gap: 4px; }}
.grid2 {{ display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }}
@media (max-width: 1000px) {{ .grid2 {{ grid-template-columns: 1fr; }} }}
.chart-state {{ width: 100%; height: 420px; }}
.chart-gen {{ width: 100%; height: 340px; }}
.outage-box {{ margin-top: 10px; padding: 10px; border-radius: 8px; background: #FFFBEB; border: 1px solid #FCD34D; }}
.outage-title {{ font-weight: 800; font-size: 12.5px; color: #92400E; margin-bottom: 6px; }}
table {{ border-collapse: collapse; width: 100%; font-size: 12px; background: #fff; }}
th {{ background: #FEF3C7; text-align: left; padding: 6px 8px; border: 1px solid #FDE68A; }}
td {{ border: 1px solid #FDE68A; padding: 5px 8px; }}
.perf-tbl th {{ background: #F1F5F9; color: #0F172A; text-align: center; border: 1px solid #94A3B8; font-weight: 800; }}
.perf-tbl td {{ border: 1px solid #94A3B8; }}
.hero-bar {{ margin: 28px 0 14px; padding: 14px 18px; border-radius: 10px; color: #FFFFFF; font-size: 19px; font-weight: 900; letter-spacing: 0.6px; text-transform: uppercase; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 12px rgba(15,23,42,0.12); }}
.hero-states {{ background: linear-gradient(90deg, #03624C 0%, #0F172A 100%); }}
.hero-ipp {{ background: linear-gradient(90deg, #4338CA 0%, #1E1B4B 100%); }}
.hero-isgs {{ background: linear-gradient(90deg, #0369A1 0%, #0F172A 100%); }}
.hero-pill {{ background: rgba(255,255,255,0.18); padding: 4px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 800; }}
.state-banner {{ margin: 20px 0 10px; padding: 10px 14px; border-left: 6px solid #03624C; background: #E2E8F0; border-radius: 6px; font-size: 17px; font-weight: 900; color: #0F172A; display: flex; justify-content: space-between; align-items: center; }}
.cluster-h {{ margin: 12px 0 8px; font-size: 13.5px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.4px; padding: 5px 10px; border-radius: 6px; display: inline-block; }}
.cluster-thermal {{ background: #FEF3C7; color: #92400E; border: 1px solid #FCD34D; }}
.cluster-hydro {{ background: #E0F2FE; color: #0369A1; border: 1px solid #BAE6FD; }}
</style></head>
<body>
<h1>Frequency Analysis — Consolidated Plots &amp; Outage Data ({html.escape(op_label)})</h1>
<div class="meta">Period: <b>{_fmt_dt(data.get('start_time'))}</b> to <b>{_fmt_dt(data.get('end_time'))}</b> | 1-min Interval ({len(timestamps)} pts)</div>
{thermal_tbl_html}
<div id="root"></div>
<script>
const D = {payload_json};
const fmtDate = (v) => {{ const m = String(v||"").match(/(\\d{{4}})-(\\d{{2}})-(\\d{{2}})/); return m ? `${{m[3]}}-${{m[2]}}-${{m[1].slice(2)}}` : ""; }};
const fmtTime = (v) => {{ const m = String(v||"").match(/[T\\s](\\d{{2}}:\\d{{2}})/); return m ? m[1] : String(v||"").slice(0,5); }};
const fmtDT = (v) => `${{fmtDate(v)}} ${{fmtTime(v)}}`.trim();
const daySegments = (() => {{
  const segs = []; let cur = null;
  D.timestamps.forEach((ts) => {{
    const d = String(ts||"").slice(0,10);
    if (!cur || cur.d !== d) {{ if (cur) segs.push(cur); cur = {{ d, label: fmtDate(ts), start: ts, end: ts }}; }}
    else cur.end = ts;
  }});
  if (cur) segs.push(cur);
  return segs;
}})();
const dayMarkLines = daySegments.flatMap(s => [{{ xAxis: s.start }}, {{ xAxis: s.end }}]);
const dayMarkAreas = daySegments.map((s, idx) => [{{
  xAxis: s.start, name: s.label,
  itemStyle: {{ color: idx % 2 === 0 ? "rgba(248,250,252,0.28)" : "rgba(226,232,240,0.22)" }},
  label: {{ show: true, position: "insideBottom", formatter: s.label, fontWeight: 900, fontSize: 11.5, color: "#0F172A", backgroundColor: "rgba(241,245,249,0.92)", padding: [2,8], borderRadius: 4 }}
}}, {{ xAxis: s.end }}]);

const getMeta = (isState) => {{
  const high = D.event_type === "high";
  if (high && isState) return {{ t: 50.05, ev: f => f > 50.05, help: d => d > 0, hc: "rgba(6,182,212,0.30)", hl: "Helping Grid Overdrawal (Cyan)", ac: "rgba(234,179,8,0.30)", al: "Under Drawal (Gold)", short: "UD" }};
  if (high && !isState) return {{ t: 50.05, ev: f => f > 50.05, help: d => d < 0, hc: "rgba(16,185,129,0.30)", hl: "Under Injection - Helping Grid (Green)", ac: "rgba(249,115,22,0.32)", al: "Over Injection (Orange)", short: "OI" }};
  if (!high && isState) return {{ t: 49.90, ev: f => f < 49.90, help: d => d < 0, hc: "rgba(6,182,212,0.30)", hl: "Helping Grid (Cyan)", ac: "rgba(234,179,8,0.30)", al: "Over Drawal (Gold)", short: "OD" }};
  return {{ t: 49.90, ev: f => f < 49.90, help: d => d > 0, hc: "rgba(16,185,129,0.30)", hl: "Over Injection - Helping Grid (Green)", ac: "rgba(249,115,22,0.32)", al: "Under Injection (Orange)", short: "UI" }};
}};

const extremeIdx = (() => {{
  const high = D.event_type === "high";
  let bestI = -1, bestF = null;
  D.frequency.forEach((f, i) => {{
    if (f == null) return;
    if (bestF == null || (high ? f > bestF : f < bestF)) {{ bestF = f; bestI = i; }}
  }});
  return bestI;
}})();

const evalCompliance = (dev, isState) => {{
  const m = getMeta(isState);
  let evCnt = 0, helpCnt = 0, helpAtPeak = false;
  (dev || []).forEach((d, i) => {{
    const f = D.frequency[i];
    if (f == null || d == null || !m.ev(f)) return;
    evCnt++;
    if (m.help(d)) {{
      helpCnt++;
      if (i === extremeIdx) helpAtPeak = true;
    }}
  }});
  const helpPct = evCnt ? (helpCnt / evCnt) * 100 : 0;
  return helpPct > 60 && helpAtPeak;
}};

const touchedBelow60 = (g) => {{
  const high = D.event_type === "high";
  let hit = false;
  (g.actual || []).forEach((a, i) => {{
    const f = D.frequency[i], dc = (g.dc || [])[i];
    if (f == null || a == null || dc == null || dc <= 0) return;
    if (high ? f > 50.05 : f < 49.90) {{
      if ((a / dc) * 100 < 60) hit = true;
    }}
  }});
  return hit;
}};

const root = document.getElementById("root");
const charts = [];
const makeChart = (el, opt) => {{ const c = echarts.init(el); c.setOption(opt); charts.push(c); }};
window.addEventListener("resize", () => charts.forEach(c => c.resize()));

const renderDevFreq = (el, title, dev, isState) => {{
  const m = getMeta(isState);
  const h = [], a = [], vf = [];
  let valid = 0, adv = 0, peak = null, peakTs = "", peakF = null;
  (dev || []).forEach((d, i) => {{
    const f = D.frequency[i]; const inEv = f != null && m.ev(f);
    vf.push(inEv ? f : null);
    if (f != null && d != null) valid++;
    if (!inEv || d == null) {{ h.push(0); a.push(0); return; }}
    if (m.help(d)) {{ h.push(d); a.push(0); }} else {{
      h.push(0); a.push(d); adv++;
      if (peak == null || Math.abs(d) > Math.abs(peak)) {{ peak = d; peakTs = fmtDT(D.timestamps[i]); peakF = f; }}
    }}
  }});
  const vals = (dev || []).filter(v => v != null).map(Math.abs);
  const maxAbs = Math.max(50, ...(vals.length ? vals : [50]));
  const pct = valid ? ((adv / valid) * 100).toFixed(1) : "0.0";
  const cond = D.event_type === "high" ? "Freq>50.05" : "Freq<49.90";
  const sub = `% ${{m.short}} (${{cond}}): ${{pct}}% | Max ${{m.short}}: ${{peak != null ? Math.round(peak) + " MW (" + peakTs + " | " + peakF.toFixed(2) + " Hz)" : "0 MW"}}`;
  makeChart(el, {{
    animation: false,
    title: {{ text: title, subtext: sub, left: 8, top: 2, textStyle: {{ fontSize: 13.5, fontWeight: 800 }}, subtextStyle: {{ fontSize: 11.5, fontWeight: 700, color: "#1E293B" }} }},
    tooltip: {{ trigger: "axis" }},
    legend: {{ top: 44, left: 8, textStyle: {{ fontSize: 11 }} }},
    grid: {{ left: 60, right: 60, top: 92, bottom: 52 }},
    dataZoom: [{{ type: "inside" }}, {{ type: "slider", height: 14, bottom: 4 }}],
    xAxis: {{ type: "category", data: D.timestamps, boundaryGap: false, axisLabel: {{ fontSize: 10.5, formatter: fmtTime }} }},
    yAxis: [
      {{ type: "value", name: "MW", nameGap: 14, min: -maxAbs, max: maxAbs, splitLine: {{ lineStyle: {{ type: "dashed" }} }} }},
      {{ type: "value", name: "Hz", nameGap: 14, position: "right", min: 49.4, max: 50.6, splitLine: {{ show: false }} }}
    ],
    series: [
      {{ name: m.hl, type: "line", data: h, symbol: "none", lineStyle: {{ width: 0 }}, areaStyle: {{ color: m.hc }}, itemStyle: {{ color: m.hc }}, markArea: {{ silent: true, data: dayMarkAreas }}, markLine: {{ silent: true, symbol: "none", lineStyle: {{ color: "#94A3B8", type: "dashed", width: 1 }}, label: {{ show: false }}, data: dayMarkLines }} }},
      {{ name: m.al, type: "line", data: a, symbol: "none", lineStyle: {{ width: 0 }}, areaStyle: {{ color: m.ac }}, itemStyle: {{ color: m.ac }} }},
      {{ name: "Deviation (MW)", type: "line", data: dev, showSymbol: false, lineStyle: {{ width: 2, color: isState ? "#059669" : "#DC2626" }}, itemStyle: {{ color: isState ? "#059669" : "#DC2626" }} }},
      {{ name: "Frequency (Hz)", type: "line", yAxisIndex: 1, data: D.frequency, showSymbol: false, lineStyle: {{ width: 1.6, type: "dotted", color: isState ? "#7C3AED" : "#1D4ED8" }}, markLine: {{ silent: true, symbol: "none", data: [{{ yAxis: m.t }}], lineStyle: {{ color: "#EF4444", type: "dashed" }} }} }},
      {{ name: "Violation", type: "line", yAxisIndex: 1, data: vf, symbol: "none", lineStyle: {{ width: 0 }}, areaStyle: {{ color: "rgba(239,68,68,0.18)", origin: m.t }}, tooltip: {{ show: false }} }}
    ]
  }});
}};

const renderGen1 = (el, g) => {{
  makeChart(el, {{
    animation: false,
    title: {{ text: "Plot 1: DC, Actual, 55% DC, Schedule & Frequency", left: 8, top: 2, textStyle: {{ fontSize: 13.5, fontWeight: 800 }} }},
    tooltip: {{ trigger: "axis" }},
    legend: {{ top: 28, left: 8, textStyle: {{ fontSize: 11 }}, selected: {{ "Schedule (MW)": false }} }},
    grid: {{ left: 60, right: 60, top: 82, bottom: 52 }},
    dataZoom: [{{ type: "inside" }}, {{ type: "slider", height: 14, bottom: 4 }}],
    xAxis: {{ type: "category", data: D.timestamps, axisLabel: {{ fontSize: 10.5, formatter: fmtTime }} }},
    yAxis: [
      {{ type: "value", name: "MW", nameGap: 14, splitLine: {{ lineStyle: {{ type: "dashed" }} }} }},
      {{ type: "value", name: "Hz", nameGap: 14, position: "right", min: 49.4, max: 50.6, splitLine: {{ show: false }} }}
    ],
    series: [
      {{ name: "DC (MW)", type: "line", data: g.dc, showSymbol: false, lineStyle: {{ width: 2, color: "#4F46E5" }}, markArea: {{ silent: true, data: dayMarkAreas }}, markLine: {{ silent: true, symbol: "none", lineStyle: {{ color: "#94A3B8", type: "dashed", width: 1 }}, label: {{ show: false }}, data: dayMarkLines }} }},
      {{ name: "Actual (MW)", type: "line", data: g.actual, showSymbol: false, lineStyle: {{ width: 2, color: "#059669" }} }},
      {{ name: "55% DC (MW)", type: "line", data: g.dc55, showSymbol: false, lineStyle: {{ width: 1.5, type: "dashed", color: "#D97706" }} }},
      {{ name: "Capacity on Bar (MW)", type: "line", data: g.capacity_on_bar, showSymbol: false, lineStyle: {{ width: 1.8, type: "dashed", color: "#64748B" }} }},
      {{ name: "Schedule (MW)", type: "line", data: g.schedule, showSymbol: false, lineStyle: {{ width: 2, type: "dotted", color: "#000000" }}, itemStyle: {{ color: "#000000" }}, z: 5 }},
      {{ name: "Frequency (Hz)", type: "line", yAxisIndex: 1, data: D.frequency, showSymbol: false, lineStyle: {{ width: 1.5, type: "dotted", color: "#7C3AED" }} }}
    ]
  }});
}};

const appendGen = (parent, g, groupLabel, isStateGen) => {{
  const card = document.createElement("div"); card.className = "card";
  const gt = g.gen_type || "Thermal";
  let tickHtml = "";
  if (isStateGen && touchedBelow60(g)) {{
    tickHtml = `<span class="green-tick">&#10004; Below 60% DC</span>`;
  }} else if (!isStateGen && evalCompliance(g.deviation, false)) {{
    tickHtml = `<span class="green-tick">&#10004; Helped &gt;60% &amp; at Peak Freq</span>`;
  }}
  card.innerHTML = `<div class="card-title"><span class="gen-name">${{g.name}}</span><span class="badge badge-group">${{groupLabel}}</span><span class="badge ${{gt === "Hydro" ? "badge-hydro" : "badge-thermal"}}">${{gt}}</span><span class="badge">SCADA: ${{g.scada_header || "—"}}</span>${{tickHtml}}</div><div class="grid2"><div class="chart-gen"></div><div class="chart-gen"></div></div>`;
  parent.appendChild(card);
  const divs = card.querySelectorAll(".chart-gen");
  renderGen1(divs[0], g);
  renderDevFreq(divs[1], "Plot 2: Frequency (Hz) vs Deviation (MW)", g.deviation, false);
  if ((g.outages || []).length) {{
    const ob = document.createElement("div"); ob.className = "outage-box";
    ob.innerHTML = `<div class="outage-title">CRMS Unit Outage(s) During Selected Period (${{g.outages.length}})</div><table><thead><tr><th>Unit</th><th>MW</th><th>Type</th><th>Outage Time</th><th>Revival</th><th>Reason</th></tr></thead><tbody>${{g.outages.map(o => `<tr><td><b>${{o.unit_name}}</b></td><td>${{o.capacity_mw ?? "—"}}</td><td>${{o.outage_type || "—"}}</td><td>${{fmtDT(o.outage_time) || o.outage_time || "—"}}</td><td>${{fmtDT(o.revival_time) || o.revival_time || "—"}}</td><td>${{o.reason || "—"}}</td></tr>`).join("")}}</tbody></table>`;
    card.appendChild(ob);
  }}
}};

const appendClustered = (parent, list, groupLabel, isStateGen) => {{
  const thermal = list.filter(g => (g.gen_type || "Thermal") === "Thermal");
  const hydro = list.filter(g => g.gen_type === "Hydro");
  const other = list.filter(g => g.gen_type && g.gen_type !== "Thermal" && g.gen_type !== "Hydro");
  [
    {{ title: `Thermal Generators (${{thermal.length}})`, cls: "cluster-thermal", items: thermal }},
    {{ title: `Hydro Generators (${{hydro.length}})`, cls: "cluster-hydro", items: hydro }},
    {{ title: `Other Generators (${{other.length}})`, cls: "cluster-thermal", items: other }},
  ].forEach(c => {{
    if (!c.items.length) return;
    const ch = document.createElement("div"); ch.className = `cluster-h ${{c.cls}}`; ch.textContent = c.title; parent.appendChild(ch);
    c.items.forEach(g => appendGen(parent, g, groupLabel, isStateGen));
  }});
}};

if (D.states.length) {{
  const hero = document.createElement("div"); hero.className = "hero-bar hero-states";
  hero.innerHTML = `<span>States &amp; State Generators</span><span class="hero-pill">${{D.states.length}} States</span>`;
  root.appendChild(hero);
  D.states.forEach(st => {{
    const h = document.createElement("div"); h.className = "state-banner";
    h.innerHTML = `<span>${{st.name}}</span><span class="badge">${{(st.generators || []).length}} Generators</span>`;
    root.appendChild(h);
    const card = document.createElement("div"); card.className = "card";
    const stTick = evalCompliance(st.deviation, true) ? `<span class="green-tick">&#10004; Helped &gt;60% &amp; at Peak Freq</span>` : "";
    card.innerHTML = `<div class="card-title"><span class="gen-name">${{st.name}}</span><span class="badge badge-group">STATE</span><span class="badge">WBES: ${{st.wbes_name || "—"}}</span><span class="badge">Curve: ${{st.curve_actual || "—"}}</span>${{stTick}}</div><div class="chart-state"></div>`;
    root.appendChild(card);
    renderDevFreq(card.querySelector(".chart-state"), `${{st.name}}: Frequency (Hz) vs Deviation (MW)`, st.deviation, true);
    appendClustered(root, st.generators || [], st.name, true);
  }});
}}

if (D.ipp_generators.length) {{
  const hero = document.createElement("div"); hero.className = "hero-bar hero-ipp";
  hero.innerHTML = `<span>IPP Generators</span><span class="hero-pill">${{D.ipp_generators.length}} Generators</span>`;
  root.appendChild(hero);
  appendClustered(root, D.ipp_generators, "IPP", false);
}}

if (D.isgs_generators.length) {{
  const hero = document.createElement("div"); hero.className = "hero-bar hero-isgs";
  hero.innerHTML = `<span>ISGS Generators</span><span class="hero-pill">${{D.isgs_generators.length}} Generators</span>`;
  root.appendChild(hero);
  appendClustered(root, D.isgs_generators, "ISGS", false);
}}
</script></body></html>"""


def _set_cell_bg(cell, hex_color: str):
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


def _set_cell_margins(cell, top: int = 70, bottom: int = 70, left: int = 100, right: int = 100):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement("w:tcMar")
    for side, val in (("top", top), ("bottom", bottom), ("left", left), ("right", right)):
        node = OxmlElement(f"w:{side}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tcMar.append(node)
    tcPr.append(tcMar)


def _set_table_borders(tbl, color: str = "334155"):
    tblPr = tbl._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        f'<w:top w:val="single" w:sz="6" w:space="0" w:color="000000"/>'
        f'<w:bottom w:val="single" w:sz="6" w:space="0" w:color="000000"/>'
        f'<w:left w:val="single" w:sz="6" w:space="0" w:color="000000"/>'
        f'<w:right w:val="single" w:sz="6" w:space="0" w:color="000000"/>'
        f'<w:insideH w:val="single" w:sz="4" w:space="0" w:color="{color}"/>'
        f'<w:insideV w:val="single" w:sz="4" w:space="0" w:color="{color}"/>'
        f'</w:tblBorders>'
    )
    tblPr.append(borders)


def _set_page_border(section, color: str = "1E293B"):
    sectPr = section._sectPr
    pgBorders = parse_xml(
        f'<w:pgBorders {nsdecls("w")} w:offsetFrom="text">'
        f'<w:top w:val="single" w:sz="8" w:space="12" w:color="{color}"/>'
        f'<w:bottom w:val="single" w:sz="8" w:space="12" w:color="{color}"/>'
        f'<w:left w:val="single" w:sz="8" w:space="12" w:color="{color}"/>'
        f'<w:right w:val="single" w:sz="8" w:space="12" w:color="{color}"/>'
        f'</w:pgBorders>'
    )
    sectPr.append(pgBorders)


def _add_page_number_footer(section, left_label: str):
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    footer = section.footer
    footer.is_linked_to_previous = False
    p = footer.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(0)

    def _add_run(txt: str):
        r = p.add_run(txt)
        r.font.name = "Calibri"
        r.font.size = Pt(8.5)
        r.font.color.rgb = RGBColor(71, 85, 105)
        return r

    def _add_field(field_name: str):
        r = _add_run("")
        fld_begin = parse_xml(f'<w:fldChar {nsdecls("w")} w:fldCharType="begin"/>')
        instr = parse_xml(f'<w:instrText {nsdecls("w")} xml:space="preserve"> {field_name} </w:instrText>')
        fld_sep = parse_xml(f'<w:fldChar {nsdecls("w")} w:fldCharType="separate"/>')
        fld_end = parse_xml(f'<w:fldChar {nsdecls("w")} w:fldCharType="end"/>')
        r._r.append(fld_begin)
        r._r.append(instr)
        r._r.append(fld_sep)
        r._r.append(fld_end)

    _add_run(f"{left_label}    |    Page ")
    _add_field("PAGE")
    _add_run(" of ")
    _add_field("NUMPAGES")
def _set_row_repeat_header(row):
    trPr = row._tr.get_or_add_trPr()
    trPr.append(OxmlElement("w:tblHeader"))
    trPr.append(OxmlElement("w:cantSplit"))


def _set_row_cant_split(row):
    trPr = row._tr.get_or_add_trPr()
    trPr.append(OxmlElement("w:cantSplit"))


def _freq_excursion_summary(freq: List[Optional[float]], timestamps: List[str], event_type: str) -> Dict[str, Any]:
    high = event_type == "high"
    valid_pts = [(f, ts) for f, ts in zip(freq or [], timestamps or []) if f is not None]
    total = len(valid_pts)
    if not valid_pts:
        return {
            "extreme_freq": "—",
            "extreme_time": "—",
            "total_mins": 0,
            "bands": [("0 (0.0%)", "0 (0.0%)", "0 (0.0%)")],
        }
    ext_f, ext_ts = max(valid_pts, key=lambda x: x[0]) if high else min(valid_pts, key=lambda x: x[0])
    thresholds = (50.05, 50.10, 50.25) if high else (49.90, 49.70, 49.50)
    band_strs = []
    for th in thresholds:
        cnt = sum(1 for f, _ in valid_pts if (f > th if high else f < th))
        pct = round((cnt / total) * 100.0, 1) if total else 0.0
        band_strs.append(f"{cnt} ({pct}%)")
    return {
        "extreme_freq": f"{ext_f:.2f} Hz",
        "extreme_time": _fmt_dt(ext_ts),
        "total_mins": total,
        "b1": band_strs[0],
        "b2": band_strs[1],
        "b3": band_strs[2],
    }


def _clustered_isgs_ipp_entries(
    data: Dict[str, Any],
    freq: List[Optional[float]],
    timestamps: List[str],
    event_type: str,
) -> List[Dict[str, Any]]:
    """Return ISGS & IPP rows clustered by (Sector, Fuel) in order: ISGS-Thermal, ISGS-Hydro, IPP-Thermal, IPP-Hydro."""
    clusters = [
        ("ISGS", "Thermal", data.get("isgs_generators") or []),
        ("ISGS", "Hydro", data.get("isgs_generators") or []),
        ("IPP", "Thermal", data.get("ipp_generators") or []),
        ("IPP", "Hydro", data.get("ipp_generators") or []),
    ]
    out: List[Dict[str, Any]] = []
    for sector, fuel_target, glist in clusters:
        matched = []
        for g in glist:
            raw_fuel = str(g.get("gen_type") or "Thermal").strip()
            norm_fuel = "Hydro" if "hyd" in raw_fuel.lower() else "Thermal"
            if norm_fuel != fuel_target:
                continue
            s = _compute_stats(freq, g.get("deviation") or [], timestamps, False, event_type)
            matched.append({
                "is_cluster_header": False,
                "name": str(g.get("name") or ""),
                "sector_fuel": f"{sector} - {norm_fuel}",
                "helping": f"{s['helping_ev_pct']}%",
                "adverse": f"{s['adverse_ev_pct']}%",
                "peak": f"{s['peak_val'] if s['peak_val'] is not None else 0} MW ({s['peak_ts']})",
                "msgs": str(len(g.get("crms_messages") or [])),
            })
        if matched:
            matched.sort(key=lambda x: x["name"].lower())
            out.append({"is_cluster_header": True, "label": f"{sector} — {fuel_target} ({len(matched)})"})
            out.extend(matched)
    return out


def _state_perf_analysis(data: Dict[str, Any], freq: List[Optional[float]], timestamps: List[str], event_type: str) -> Dict[str, Any]:
    rows = []
    contributing_states = []
    helping_states = []
    for st in data.get("states") or []:
        name = str(st.get("name") or "")
        s = _compute_stats(freq, st.get("deviation") or [], timestamps, True, event_type)
        rows.append([
            name,
            f"{s['helping_ev_pct']}%",
            f"{s['adverse_ev_pct']}%",
            f"{s['peak_val'] if s['peak_val'] is not None else 0} MW ({s['peak_ts']})",
            str(len(st.get("crms_messages") or [])),
        ])
        if s.get("adverse_red_flag"):
            contributing_states.append(name)
        if s.get("green_tick"):
            helping_states.append(name)
    return {
        "rows": rows,
        "contributing_states": contributing_states,
        "helping_states": helping_states,
    }


def _clustered_state_generator_entries(
    data: Dict[str, Any],
    freq: List[Optional[float]],
    timestamps: List[str],
    event_type: str,
) -> List[Dict[str, Any]]:
    """Cluster state generators by Thermal and Hydro, calculating Min Gen (% Normative DC)."""
    high = event_type == "high"
    thermal_rows = []
    hydro_rows = []
    for st in data.get("states") or []:
        st_name = str(st.get("name") or "")
        for g in st.get("generators") or []:
            raw_fuel = str(g.get("gen_type") or "Thermal").strip()
            norm_fuel = "Hydro" if "hyd" in raw_fuel.lower() else "Thermal"
            x_factor = 0.99 if norm_fuel == "Hydro" else 0.937
            s = _compute_stats(freq, g.get("deviation") or [], timestamps, False, event_type)
            act = g.get("actual") or []
            dc = g.get("dc") or []
            cap_bar = g.get("capacity_on_bar") or []
            inst_cap = g.get("installed_capacity")
            pcts = []
            for i, f in enumerate(freq):
                if f is None or not (f > 50.05 if high else f < 49.90):
                    continue
                a = act[i] if i < len(act) else None
                if a is None:
                    continue
                cb = cap_bar[i] if i < len(cap_bar) else None
                if cb is not None and float(cb) > 0:
                    norm_dc = float(cb) * x_factor
                elif inst_cap is not None and float(inst_cap) > 0:
                    norm_dc = float(inst_cap) * x_factor
                else:
                    d_val = dc[i] if i < len(dc) else None
                    norm_dc = float(d_val) if (d_val is not None and float(d_val) > 0) else None
                if norm_dc is not None and norm_dc > 0:
                    pcts.append((float(a) / norm_dc) * 100.0)
            entry = {
                "is_cluster_header": False,
                "state": st_name,
                "name": str(g.get("name") or ""),
                "fuel": norm_fuel,
                "min_norm_dc": f"{round(min(pcts) if high else max(pcts))}%" if pcts else "—",
                "helping": f"{s['helping_ev_pct']}%",
                "adverse": f"{s['adverse_ev_pct']}%",
            }
            if norm_fuel == "Hydro":
                hydro_rows.append(entry)
            else:
                thermal_rows.append(entry)

    out: List[Dict[str, Any]] = []
    for fuel_lbl, group_list in [("Thermal", thermal_rows), ("Hydro", hydro_rows)]:
        if group_list:
            group_list.sort(key=lambda x: (x["state"].lower(), x["name"].lower()))
            out.append({"is_cluster_header": True, "label": f"{fuel_lbl} — State Generators ({len(group_list)})"})
            out.extend(group_list)
    return out


def build_long_period_word(data: Dict[str, Any], event_type: str = "low") -> bytes:
    from docx.enum.section import WD_ORIENT
    from docx.enum.table import WD_TABLE_ALIGNMENT
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.shared import Inches

    doc = Document()
    for section in doc.sections:
        section.orientation = WD_ORIENT.PORTRAIT
        section.page_width = Inches(8.27)
        section.page_height = Inches(11.69)
        section.top_margin = Inches(0.6)
        section.bottom_margin = Inches(0.6)
        section.left_margin = Inches(0.55)
        section.right_margin = Inches(0.55)
        _set_page_border(section, color="1E293B")

    normal_style = doc.styles["Normal"]
    normal_style.font.name = "Calibri"
    normal_style.font.size = Pt(9.5)
    normal_style.font.color.rgb = RGBColor(15, 23, 42)

    timestamps = data.get("timestamps") or []
    freq = data.get("frequency") or []
    high = event_type == "high"
    op_label = "High Frequency (> 50.05 Hz)" if high else "Low Frequency (<49.9 Hz)"
    thresh_label = "f > 50.05 Hz" if high else "f <49.9 Hz"
    contrib_col = (
        f"Contribution to High Frequency (% Time UD/OI, {thresh_label})"
        if high else
        f"Contribution to Low Frequency (% Time OD/UI, {thresh_label})"
    )

    for section in doc.sections:
        _add_page_number_footer(section, f"ERLDC | {op_label}")

    def add_p(text_val: str, size: float = 9.5, bold: bool = False, italic: bool = False, color=(15, 23, 42), space_before: float = 0, space_after: float = 4, align=WD_ALIGN_PARAGRAPH.LEFT):
        p = doc.add_paragraph()
        p.alignment = align
        p.paragraph_format.space_before = Pt(space_before)
        p.paragraph_format.space_after = Pt(space_after)
        run = p.add_run(text_val)
        run.font.name = "Calibri"
        run.font.size = Pt(size)
        run.bold = bold
        run.italic = italic
        run.font.color.rgb = RGBColor(*color)
        return p

    def add_section_heading(text_val: str):
        p = add_p(text_val, size=11.0, bold=True, color=(0, 0, 0), space_before=10, space_after=4)
        p.paragraph_format.keep_with_next = True
        return p

    def add_caption(text_val: str):
        return add_p(text_val, size=8.5, bold=True, italic=True, color=(15, 23, 42), space_before=3, space_after=8, align=WD_ALIGN_PARAGRAPH.CENTER)

    def add_table(headers: List[str], rows: List[List[str]], cell_bgs: Optional[Dict[tuple, str]] = None, cell_colors: Optional[Dict[tuple, tuple]] = None, col_widths: Optional[List[float]] = None, right_align_cols: Optional[set] = None, cluster_rows: Optional[set] = None):
        tbl = doc.add_table(rows=1 + len(rows), cols=len(headers))
        tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        tbl.autofit = False
        _set_table_borders(tbl)
        _set_row_repeat_header(tbl.rows[0])
        for idx, h in enumerate(headers):
            cell = tbl.rows[0].cells[idx]
            if col_widths and idx < len(col_widths):
                cell.width = Inches(col_widths[idx])
            _set_cell_bg(cell, "000000")
            _set_cell_margins(cell, top=65, bottom=65, left=65, right=65)
            p = cell.paragraphs[0]
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER if (right_align_cols and idx in right_align_cols) else WD_ALIGN_PARAGRAPH.LEFT
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(0)
            run = p.add_run(h)
            run.font.name = "Calibri"
            run.bold = True
            run.font.size = Pt(8.0)
            run.font.color.rgb = RGBColor(255, 255, 255)

        for r_idx, r in enumerate(rows, start=1):
            _set_row_cant_split(tbl.rows[r_idx])
            is_cluster = cluster_rows and (r_idx - 1) in cluster_rows
            if is_cluster:
                merged = tbl.cell(r_idx, 0).merge(tbl.cell(r_idx, len(headers) - 1))
                _set_cell_bg(merged, "E5E7EB")
                _set_cell_margins(merged, top=50, bottom=50, left=65, right=65)
                p = merged.paragraphs[0]
                p.paragraph_format.space_before = Pt(0)
                p.paragraph_format.space_after = Pt(0)
                run = p.add_run(str(r[0]))
                run.font.name = "Calibri"
                run.bold = True
                run.font.size = Pt(8.0)
                run.font.color.rgb = RGBColor(0, 0, 0)
                continue
            bg_default = "F8FAFC" if (r_idx % 2 == 0) else "FFFFFF"
            for c_idx, val in enumerate(r):
                cell = tbl.rows[r_idx].cells[c_idx]
                if col_widths and c_idx < len(col_widths):
                    cell.width = Inches(col_widths[c_idx])
                bg = cell_bgs.get((r_idx - 1, c_idx), bg_default) if cell_bgs else bg_default
                _set_cell_bg(cell, bg)
                _set_cell_margins(cell, top=50, bottom=50, left=65, right=65)
                p = cell.paragraphs[0]
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER if (right_align_cols and c_idx in right_align_cols) else WD_ALIGN_PARAGRAPH.LEFT
                p.paragraph_format.space_before = Pt(0)
                p.paragraph_format.space_after = Pt(0)
                run = p.add_run(str(val if val is not None else "-"))
                run.font.name = "Calibri"
                run.font.size = Pt(8.0)
                if cell_colors and (r_idx - 1, c_idx) in cell_colors:
                    run.font.color.rgb = RGBColor(*cell_colors[(r_idx - 1, c_idx)])
                    run.bold = True
                else:
                    run.font.color.rgb = RGBColor(15, 23, 42)
        return tbl

    # Header Block (Portrait width = 7.17 inches)
    add_p(f"High Frequency Analysis Report ({op_label})" if high else f"Low Frequency Analysis Report ({op_label})", size=14.0, bold=True, color=(0, 0, 0), space_after=2, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_p(f"Analysis Period: {_fmt_dt(data.get('start_time'))} to {_fmt_dt(data.get('end_time'))}  |  1-Minute Interval ({len(timestamps)} samples)", size=9.0, color=(51, 65, 85), space_after=2, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_p("Note: All interactive curves and plots are provided in the attached HTML file.", size=8.5, italic=True, color=(71, 85, 105), space_after=8, align=WD_ALIGN_PARAGRAPH.CENTER)

    table_no = 1
    ex_sum = _freq_excursion_summary(freq, timestamps, event_type)
    ex_headers = (
        ["Max Freq.", "Time", "> 50.05 Hz (Min & %)", "> 50.10 Hz (Min & %)", "> 50.25 Hz (Min & %)", "Total (Min)"]
        if high else
        ["Min Freq.", "Time", "<49.9 Hz (Min & %)", "< 49.7 Hz (Min & %)", "< 49.5 Hz (Min & %)", "Total (Min)"]
    )
    add_table(
        ex_headers,
        [[ex_sum["extreme_freq"], ex_sum["extreme_time"], ex_sum["b1"], ex_sum["b2"], ex_sum["b3"], str(ex_sum["total_mins"])]],
        col_widths=[0.95, 1.35, 1.35, 1.35, 1.35, 0.82],
        right_align_cols={0, 1, 2, 3, 4, 5},
    )
    add_caption(f"Table {table_no}: System Frequency Excursion Summary (Combined Selected Period)")
    table_no += 1

    # 1. State Performance Summary
    add_section_heading("1. State Performance Summary")
    st_perf = _state_perf_analysis(data, freq, timestamps, event_type)
    add_p(
        "Major states contributing the high frequency:" if high else "Major states contributing the low frequency:",
        size=9.5, bold=True, color=(0, 0, 0), space_after=2,
    )
    if st_perf["contributing_states"]:
        for st_n in st_perf["contributing_states"]:
            add_p(f"• {st_n}", size=9.5, color=(15, 23, 42), space_after=1)
    else:
        add_p("• None", size=9.0, color=(71, 85, 105), space_after=2)

    add_p(
        "Major states helped grid by overdrawing/under-injecting during the high frequency period:"
        if high else
        "Major states helped grid by under-drawing/over-injecting during the low frequency period:",
        size=9.5, bold=True, color=(0, 0, 0), space_before=4, space_after=2,
    )
    if st_perf["helping_states"]:
        for st_n in st_perf["helping_states"]:
            add_p(f"• {st_n}", size=9.5, color=(15, 23, 42), space_after=1)
    else:
        add_p("• None", size=9.0, color=(71, 85, 105), space_after=4)

    st_headers = [
        "State",
        f"Helping Grid (% Time {'OD/UI' if high else 'UD/OI'}, {thresh_label})",
        contrib_col,
        f"Max {'UD/OI' if high else 'OD/UI'}",
        "Violation Messages",
    ]
    add_table(st_headers, st_perf["rows"], col_widths=[1.15, 1.65, 1.80, 1.67, 0.90], right_align_cols={1, 2, 4})
    add_caption(f"Table {table_no}: State-wise Drawal Performance Summary (Combined Selected Period)")
    table_no += 1
    add_p(
        "*OD= Over Drawal, UD= Under Drawl/UI = Under Injection, OI= Over Injection",
        size=8.0, italic=True, color=(71, 85, 105), space_after=6,
    )

    # 1.1 Intra-state Thermal Generators (Min/Max Actual Gen % of Normative DC)
    min_dc = _compute_intra_state_thermal_min_dc(data, event_type)
    if min_dc["rows"]:
        add_section_heading(
            "1.1. Performance of Intra-State Thermal Generators (Min Actual Gen % of Normative DC)"
            if high else
            "1.1. Performance of Intra-State Thermal Generators (Max Actual Gen % of Normative DC)"
        )
        add_p(
            (
                "During High frequency all state generators are supposed to be minimize the generation as minimum as possible. "
                "Currently, MTDL for all ISGS are 55% of normative DC. However, all state generators are yet to be run machines at 55% of MCR. "
                "Minimum generation achieved by state generators in terms of Normative DC during the event are as follows:"
            ) if high else (
                "During Low frequency all state generators are supposed to be maximize the generation as maximum as possible. "
                "All reserve should be dispatched in the market. In the below table, it is shown maximum generation achieved by the generator "
                "as % of normative DC. Generating station operating below <90% are marked in red colored."
            ),
            size=9.5, color=(15, 23, 42), space_after=4,
        )
        d_cols = min_dc["dates"]
        metric_lbl = "Min Gen % Normative DC" if high else "Max Gen % Normative DC"
        headers = ["Thermal Plants", "State"] + [f"{metric_lbl} ({d})" for d in d_cols]
        t_rows = []
        bgs: Dict[tuple, str] = {}
        fcolors: Dict[tuple, tuple] = {}
        for r_idx, r in enumerate(min_dc["rows"]):
            vals = []
            for d_idx, d in enumerate(d_cols):
                v = r["day_mins"].get(d)
                vals.append(f"{v}%" if v is not None else "-")
                is_flagged = (v is not None) and (v >= 60 if high else v < 90)
                if is_flagged:
                    bgs[(r_idx, 2 + d_idx)] = "FEE2E2"
                    fcolors[(r_idx, 2 + d_idx)] = (153, 27, 27)
            t_rows.append([r["plant"], r["state"]] + vals)
        rem_w = max(0.75, 3.77 / max(1, len(d_cols)))
        c_widths = [2.05, 1.35] + [rem_w] * len(d_cols)
        tbl = add_table(headers, t_rows, cell_bgs=bgs, cell_colors=fcolors, col_widths=c_widths, right_align_cols=set(range(2, 2 + len(d_cols))))
        i = 0
        rlist = min_dc["rows"]
        while i < len(rlist):
            span = 1
            while i + span < len(rlist) and rlist[i + span]["state"] == rlist[i]["state"]:
                span += 1
            if span > 1:
                merged = tbl.cell(1 + i, 1).merge(tbl.cell(1 + i + span - 1, 1))
                merged.text = rlist[i]["state"]
                for run in merged.paragraphs[0].runs:
                    run.font.name = "Calibri"
                    run.font.size = Pt(8.0)
                    run.bold = True
            i += span
        add_caption(f"Table {table_no}: Intra-State Thermal Generators " + ("Minimum" if high else "Maximum") + " Generation (% of Normative DC) by Date")
        add_p("Normative DC for State Generator = Capacity on bar (MW) * X, where X = 0.937 for Thermal and X = 0.99 for Hydro.", size=8.0, italic=True, color=(71, 85, 105), space_after=6)
        table_no += 1

    # 2. ISGS / IPP Performance Summary (Combined period, Sector & Fuel combined & clustered)
    add_section_heading("2. ISGS / IPP Performance Summary (Deviation vs Frequency)")
    clustered = _clustered_isgs_ipp_entries(data, freq, timestamps, event_type)
    ii_rows: List[List[str]] = []
    cluster_idx: set = set()
    for item in clustered:
        if item["is_cluster_header"]:
            cluster_idx.add(len(ii_rows))
            ii_rows.append([item["label"], "", "", "", "", ""])
        else:
            ii_rows.append([item["name"], item["sector_fuel"], item["helping"], item["adverse"], item["peak"], item["msgs"]])
    ii_headers = [
        "Generator",
        "Sector & Fuel Type",
        f"Helping Grid (% Time {'UI' if high else 'OI'}, {thresh_label})",
        f"Contribution to High Frequency (% Time OI, {thresh_label})" if high else f"Contribution to Low Frequency (% Time UI, {thresh_label})",
        f"Max {'OI' if high else 'UI'}",
        "Violation Messages",
    ]
    add_table(ii_headers, ii_rows, col_widths=[1.35, 1.05, 1.30, 1.45, 1.32, 0.70], right_align_cols={2, 3, 5}, cluster_rows=cluster_idx)
    add_caption(f"Table {table_no}: ISGS & IPP Generator Performance Summary (Combined Selected Period)")
    table_no += 1

    # 3. State Generators Summary (Clustered by Thermal and Hydro, % Normative DC)
    add_section_heading("3. State Generators Summary")
    sg_entries = _clustered_state_generator_entries(data, freq, timestamps, event_type)
    sg_rows: List[List[str]] = []
    sg_clusters: set = set()
    for item in sg_entries:
        if item["is_cluster_header"]:
            sg_clusters.add(len(sg_rows))
            sg_rows.append([item["label"], "", "", "", "", ""])
        else:
            sg_rows.append([item["state"], item["name"], item["fuel"], item["min_norm_dc"], item["helping"], item["adverse"]])
    add_table(
        ["State", "Generator Name", "Fuel Type", "Min Gen (% Normative DC)" if high else "Max Gen (% Normative DC)", "Helping Grid %", contrib_col if high else f"Contribution to Low Frequency (% Time UI, {thresh_label})"],
        sg_rows,
        col_widths=[1.10, 1.65, 0.75, 1.15, 1.02, 1.50],
        right_align_cols={3, 4, 5},
        cluster_rows=sg_clusters,
    )
    add_caption(f"Table {table_no}: State-Sector Generators Performance Summary (Combined Selected Period)")

    buf = io.BytesIO()
    doc.save(buf)
    return buf.getvalue()


def build_long_period_pdf(data: Dict[str, Any], event_type: str = "low") -> bytes:
    from reportlab.platypus import KeepTogether

    buf = io.BytesIO()
    doc = SimpleDocTemplate(buf, pagesize=A4, leftMargin=28, rightMargin=28, topMargin=28, bottomMargin=30)
    styles = getSampleStyleSheet()
    black = colors.HexColor("#000000")
    slate = colors.HexColor("#334155")

    h1 = ParagraphStyle("MinTitle", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=14, leading=17, textColor=black, alignment=1, spaceAfter=3)
    meta_s = ParagraphStyle("MinMeta", parent=styles["Normal"], fontName="Helvetica", fontSize=8.5, leading=11, textColor=slate, alignment=1, spaceAfter=2)
    body_s = ParagraphStyle("MinBody", parent=styles["Normal"], fontName="Helvetica", fontSize=9, leading=12, textColor=colors.HexColor("#0F172A"), spaceAfter=4)
    contrib_hdr_s = ParagraphStyle("MinContribH", parent=body_s, fontName="Helvetica-Bold", textColor=black, spaceAfter=1)
    help_hdr_s = ParagraphStyle("MinHelpH", parent=body_s, fontName="Helvetica-Bold", textColor=black, spaceBefore=3, spaceAfter=1)
    bullet_s = ParagraphStyle("MinBullet", parent=body_s, leftIndent=10, spaceAfter=1)
    note_s = ParagraphStyle("MinNote", parent=styles["Normal"], fontName="Helvetica-Oblique", fontSize=8, leading=10.5, textColor=colors.HexColor("#475569"), spaceAfter=6)
    h2 = ParagraphStyle("MinSec", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=10.5, leading=13.5, textColor=black, spaceBefore=10, spaceAfter=4, keepWithNext=True)
    cap_s = ParagraphStyle("MinCap", parent=styles["Normal"], fontName="Helvetica-BoldOblique", fontSize=8.5, leading=11, textColor=black, alignment=1, spaceBefore=4, spaceAfter=8)
    th_s = ParagraphStyle("MinTH", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=7.5, leading=9.5, textColor=colors.white)
    th_c_s = ParagraphStyle("MinTHC", parent=th_s, alignment=1)
    td_s = ParagraphStyle("MinTD", parent=styles["Normal"], fontName="Helvetica", fontSize=7.5, leading=9.5, textColor=colors.HexColor("#0F172A"))
    td_c_s = ParagraphStyle("MinTDC", parent=td_s, alignment=1)
    td_bold_s = ParagraphStyle("MinTDB", parent=td_s, fontName="Helvetica-Bold", textColor=black)
    td_warn_s = ParagraphStyle("MinTDW", parent=td_c_s, fontName="Helvetica-Bold", textColor=colors.HexColor("#991B1B"))

    def pcell(val: Any, st=td_s):
        return Paragraph(html.escape(str(val if val not in (None, "") else "-")), st)

    timestamps = data.get("timestamps") or []
    freq = data.get("frequency") or []
    high = event_type == "high"
    op_label = "High Frequency (> 50.05 Hz)" if high else "Low Frequency (<49.9 Hz)"
    thresh_label = "f > 50.05 Hz" if high else "f <49.9 Hz"
    contrib_col = (
        f"Contribution to High Frequency (% Time UD/OI, {thresh_label})"
        if high else
        f"Contribution to Low Frequency (% Time OD/UI, {thresh_label})"
    )

    def mk_table(headers: List[str], body_rows: List[List[Any]], col_widths: List[float], center_cols: Optional[set] = None, extra_styles: Optional[List[Any]] = None):
        hdr_row = [pcell(h, th_c_s if (center_cols and i in center_cols) else th_s) for i, h in enumerate(headers)]
        tbl = Table([hdr_row] + body_rows, colWidths=col_widths, repeatRows=1)
        st = [
            ("BACKGROUND", (0, 0), (-1, 0), black),
            ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#F8FAFC")]),
            ("BOX", (0, 0), (-1, -1), 0.9, black),
            ("INNERGRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#334155")),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ("LEFTPADDING", (0, 0), (-1, -1), 4),
            ("RIGHTPADDING", (0, 0), (-1, -1), 4),
            ("TOPPADDING", (0, 0), (-1, -1), 4),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
        ]
        if extra_styles:
            st.extend(extra_styles)
        tbl.setStyle(TableStyle(st))
        return tbl

    story = [
        Paragraph(f"High Frequency Analysis Report ({html.escape(op_label)})" if high else f"Low Frequency Analysis Report ({html.escape(op_label)})", h1),
        Paragraph(f"Analysis Period: {_fmt_dt(data.get('start_time'))} to {_fmt_dt(data.get('end_time'))}  |  1-Minute Interval ({len(timestamps)} samples)", meta_s),
        Paragraph("Note: All interactive curves and plots are provided in the attached HTML file.", meta_s),
        Spacer(1, 6),
    ]

    # Portrait A4 width = 595.27 pt - 56 pt margins = 539 pt
    table_no = 1
    ex_sum = _freq_excursion_summary(freq, timestamps, event_type)
    ex_headers = (
        ["Max Freq.", "Time", "> 50.05 Hz (Min & %)", "> 50.10 Hz (Min & %)", "> 50.25 Hz (Min & %)", "Total (Min)"]
        if high else
        ["Min Freq.", "Time", "<49.9 Hz (Min & %)", "< 49.7 Hz (Min & %)", "< 49.5 Hz (Min & %)", "Total (Min)"]
    )
    ex_tbl = mk_table(
        ex_headers,
        [[pcell(v, td_c_s) for v in [ex_sum["extreme_freq"], ex_sum["extreme_time"], ex_sum["b1"], ex_sum["b2"], ex_sum["b3"], str(ex_sum["total_mins"])]]],
        col_widths=[70, 100, 103, 103, 103, 60],
        center_cols={0, 1, 2, 3, 4, 5},
    )
    story.append(KeepTogether([ex_tbl, Paragraph(f"Table {table_no}: System Frequency Excursion Summary (Combined Selected Period)", cap_s)]))
    table_no += 1

    # 1. State Performance Summary
    story.append(Paragraph("1. State Performance Summary", h2))
    st_perf = _state_perf_analysis(data, freq, timestamps, event_type)
    story.append(Paragraph("Major states contributing the high frequency:" if high else "Major states contributing the low frequency:", contrib_hdr_s))
    if st_perf["contributing_states"]:
        for st_n in st_perf["contributing_states"]:
            story.append(Paragraph(f"• {html.escape(st_n)}", bullet_s))
    else:
        story.append(Paragraph("• None", bullet_s))

    story.append(Paragraph(
        "Major states helped grid by overdrawing/under-injecting during the high frequency period:"
        if high else
        "Major states helped grid by under-drawing/over-injecting during the low frequency period:",
        help_hdr_s,
    ))
    if st_perf["helping_states"]:
        for st_n in st_perf["helping_states"]:
            story.append(Paragraph(f"• {html.escape(st_n)}", bullet_s))
    else:
        story.append(Paragraph("• None", bullet_s))

    st_headers = [
        "State",
        f"Helping Grid (% Time {'OD/UI' if high else 'UD/OI'}, {thresh_label})",
        contrib_col,
        f"Max {'UD/OI' if high else 'OD/UI'}",
        "Violation Messages",
    ]
    st_body = [
        [pcell(r[0]), pcell(r[1], td_c_s), pcell(r[2], td_c_s), pcell(r[3]), pcell(r[4], td_c_s)]
        for r in st_perf["rows"]
    ]
    st_tbl = mk_table(st_headers, st_body, col_widths=[88, 122, 136, 128, 65], center_cols={1, 2, 4})
    story.append(KeepTogether([
        st_tbl,
        Paragraph(f"Table {table_no}: State-wise Drawal Performance Summary (Combined Selected Period)", cap_s),
        Paragraph("*OD= Over Drawal, UD= Under Drawl/UI = Under Injection, OI= Over Injection", note_s),
    ]))
    table_no += 1

    # 1.1 Intra-state Thermal Generators
    min_dc = _compute_intra_state_thermal_min_dc(data, event_type)
    if min_dc["rows"]:
        story.append(Paragraph(
            "1.1. Performance of Intra-State Thermal Generators (Min Actual Gen % of Normative DC)"
            if high else
            "1.1. Performance of Intra-State Thermal Generators (Max Actual Gen % of Normative DC)",
            h2,
        ))
        story.append(Paragraph(
            (
                "During High frequency all state generators are supposed to be minimize the generation as minimum as possible. "
                "Currently, MTDL for all ISGS are 55% of normative DC. However, all state generators are yet to be run machines at 55% of MCR. "
                "Minimum generation achieved by state generators in terms of Normative DC during the event are as follows:"
            ) if high else (
                "During Low frequency all state generators are supposed to be maximize the generation as maximum as possible. "
                "All reserve should be dispatched in the market. In the below table, it is shown maximum generation achieved by the generator "
                "as % of normative DC. Generating station operating below <90% are marked in red colored."
            ),
            body_s,
        ))
        d_cols = min_dc["dates"]
        metric_lbl = "Min Gen % Normative DC" if high else "Max Gen % Normative DC"
        headers = ["Thermal Plants", "State"] + [f"{metric_lbl} ({d})" for d in d_cols]
        t_body = []
        ex = []
        for r_idx, r in enumerate(min_dc["rows"], start=1):
            row_cells = [pcell(r["plant"]), pcell(r["state"], td_bold_s)]
            for d_idx, d in enumerate(d_cols):
                v = r["day_mins"].get(d)
                is_warn = (v is not None) and (v >= 60 if high else v < 90)
                row_cells.append(pcell(f"{v}%" if v is not None else "-", td_warn_s if is_warn else td_c_s))
                if is_warn:
                    ex.append(("BACKGROUND", (2 + d_idx, r_idx), (2 + d_idx, r_idx), colors.HexColor("#FEE2E2")))
            t_body.append(row_cells)
        i = 0
        rlist = min_dc["rows"]
        while i < len(rlist):
            span = 1
            while i + span < len(rlist) and rlist[i + span]["state"] == rlist[i]["state"]:
                span += 1
            if span > 1:
                ex.append(("SPAN", (1, 1 + i), (1, 1 + i + span - 1)))
            i += span
        rem_w = max(55.0, 289.0 / max(1, len(d_cols)))
        c_widths = [150.0, 100.0] + [rem_w] * len(d_cols)
        th_tbl = mk_table(headers, t_body, col_widths=c_widths, center_cols=set(range(2, 2 + len(d_cols))), extra_styles=ex)
        story.append(th_tbl)
        story.append(Paragraph(f"Table {table_no}: Intra-State Thermal Generators " + ("Minimum" if high else "Maximum") + " Generation (% of Normative DC) by Date", cap_s))
        story.append(Paragraph("Normative DC for State Generator = Capacity on bar (MW) * X, where X = 0.937 for Thermal and X = 0.99 for Hydro.", note_s))
        table_no += 1

    # 2. ISGS / IPP Performance Summary
    story.append(Paragraph("2. ISGS / IPP Performance Summary (Deviation vs Frequency)", h2))
    ii_headers = [
        "Generator",
        "Sector & Fuel Type",
        f"Helping Grid (% Time {'UI' if high else 'OI'}, {thresh_label})",
        f"Contribution to High Frequency (% Time OI, {thresh_label})" if high else f"Contribution to Low Frequency (% Time UI, {thresh_label})",
        f"Max {'OI' if high else 'UI'}",
        "Violation Messages",
    ]
    clustered = _clustered_isgs_ipp_entries(data, freq, timestamps, event_type)
    ii_body = []
    ii_ex = []
    for item in clustered:
        r_idx = len(ii_body) + 1
        if item["is_cluster_header"]:
            ii_body.append([pcell(item["label"], td_bold_s), pcell(""), pcell(""), pcell(""), pcell(""), pcell("")])
            ii_ex.append(("SPAN", (0, r_idx), (-1, r_idx)))
            ii_ex.append(("BACKGROUND", (0, r_idx), (-1, r_idx), colors.HexColor("#E5E7EB")))
        else:
            ii_body.append([
                pcell(item["name"]),
                pcell(item["sector_fuel"]),
                pcell(item["helping"], td_c_s),
                pcell(item["adverse"], td_c_s),
                pcell(item["peak"]),
                pcell(item["msgs"], td_c_s),
            ])
    ii_tbl = mk_table(ii_headers, ii_body, col_widths=[98, 76, 98, 112, 100, 55], center_cols={2, 3, 5}, extra_styles=ii_ex)
    story.append(ii_tbl)
    story.append(Paragraph(f"Table {table_no}: ISGS & IPP Generator Performance Summary (Combined Selected Period)", cap_s))
    table_no += 1

    # 3. State Generators Summary
    story.append(Paragraph("3. State Generators Summary", h2))
    sg_headers = ["State", "Generator Name", "Fuel Type", "Min Gen (% Normative DC)" if high else "Max Gen (% Normative DC)", "Helping Grid %", contrib_col if high else f"Contribution to Low Frequency (% Time UI, {thresh_label})"]
    sg_entries = _clustered_state_generator_entries(data, freq, timestamps, event_type)
    sg_body = []
    sg_ex = []
    for item in sg_entries:
        r_idx = len(sg_body) + 1
        if item["is_cluster_header"]:
            sg_body.append([pcell(item["label"], td_bold_s), pcell(""), pcell(""), pcell(""), pcell(""), pcell("")])
            sg_ex.append(("SPAN", (0, r_idx), (-1, r_idx)))
            sg_ex.append(("BACKGROUND", (0, r_idx), (-1, r_idx), colors.HexColor("#E5E7EB")))
        else:
            sg_body.append([
                pcell(item["state"]),
                pcell(item["name"]),
                pcell(item["fuel"]),
                pcell(item["min_norm_dc"], td_c_s),
                pcell(item["helping"], td_c_s),
                pcell(item["adverse"], td_c_s),
            ])
    sg_tbl = mk_table(sg_headers, sg_body, col_widths=[80, 125, 58, 86, 78, 112], center_cols={3, 4, 5}, extra_styles=sg_ex)
    story.append(sg_tbl)
    story.append(Paragraph(f"Table {table_no}: State-Sector Generators Performance Summary (Combined Selected Period)", cap_s))

    def _draw_page_chrome(canvas, doc_obj):
        canvas.saveState()
        w, h = A4
        canvas.setStrokeColor(colors.HexColor("#1E293B"))
        canvas.setLineWidth(0.9)
        canvas.rect(18, 20, w - 36, h - 38)
        canvas.setFont("Helvetica", 8)
        canvas.setFillColor(colors.HexColor("#475569"))
        canvas.drawString(28, 11, f"ERLDC | {op_label}")
        canvas.drawRightString(w - 28, 11, f"Page {doc_obj.page}")
        canvas.restoreState()

    doc.build(story, onFirstPage=_draw_page_chrome, onLaterPages=_draw_page_chrome)
    return buf.getvalue()
