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
        "green_tick": helping_ev_pct > 60.0 and helped_at_extreme,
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


def _compute_intra_state_thermal_min_dc(data: Dict[str, Any]) -> Dict[str, Any]:
    """Compute Min Actual Generation (% of DC) per date during High Freq (>50.05 Hz) for State Thermal generators."""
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
            by_date: Dict[str, List[float]] = defaultdict(list)
            overall_vals: List[float] = []
            for i, ts in enumerate(timestamps):
                f = freq[i] if i < len(freq) else None
                a = act[i] if i < len(act) else None
                d_val = dc[i] if i < len(dc) else None
                if f is not None and f > 50.05 and a is not None and d_val is not None and d_val > 0:
                    pct = (float(a) / float(d_val)) * 100.0
                    by_date[_fmt_date(ts)].append(pct)
                    overall_vals.append(pct)
            day_mins = {d: (round(min(by_date[d])) if by_date.get(d) else None) for d in dates_ordered}
            rows.append({
                "plant": str(g.get("name") or ""),
                "state": st_name,
                "day_mins": day_mins,
                "overall_min": round(min(overall_vals)) if overall_vals else None,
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
        cols = (["State"] if include_state else []) + ["Generator", "Gen Type", "Utility Type", "Timestamp (dd-mm-yy hh:mm)", "Frequency (Hz)", "DC (MW)", "55% DC (MW)", "Schedule (MW)", "Actual (MW)", "Deviation (MW)"]
        ws.append(cols)
        for g in gens:
            dc, dc55, sch, act, dev = g.get("dc") or [], g.get("dc55") or [], g.get("schedule") or [], g.get("actual") or [], g.get("deviation") or []
            for i, ts in enumerate(timestamps):
                row = ([g.get("state_name")] if include_state else []) + [
                    g.get("name"), g.get("gen_type"), g.get("utility_type"), _fmt_dt(ts),
                    freq[i] if i < len(freq) else None,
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


def build_long_period_word(data: Dict[str, Any], event_type: str = "low") -> bytes:
    doc = Document()
    timestamps = data.get("timestamps") or []
    freq = data.get("frequency") or []
    op_label = "High Frequency (> 50.05 Hz)" if event_type == "high" else "Low Frequency (< 49.90 Hz)"

    title = doc.add_heading(f"Frequency Analysis Report — {op_label}", level=1)
    for run in title.runs:
        run.font.color.rgb = RGBColor(3, 98, 76)
    p = doc.add_paragraph(f"Period: {_fmt_dt(data.get('start_time'))} to {_fmt_dt(data.get('end_time'))} | 1-min Interval ({len(timestamps)} pts)")
    p.runs[0].font.size = Pt(10)
    note = doc.add_paragraph("Note: All interactive curves and plots are provided in the attached HTML file.")
    note.runs[0].italic = True
    note.runs[0].font.size = Pt(9.5)

    def add_table(headers: List[str], rows: List[List[str]], cell_bgs: Optional[Dict[tuple, str]] = None):
        tbl = doc.add_table(rows=1 + len(rows), cols=len(headers))
        tbl.style = "Table Grid"
        for idx, h in enumerate(headers):
            cell = tbl.rows[0].cells[idx]
            cell.text = h
            _set_cell_bg(cell, "0F172A")
            for run in cell.paragraphs[0].runs:
                run.bold = True
                run.font.size = Pt(8.5)
                run.font.color.rgb = RGBColor(255, 255, 255)
        for r_idx, r in enumerate(rows, start=1):
            for c_idx, val in enumerate(r):
                cell = tbl.rows[r_idx].cells[c_idx]
                cell.text = str(val if val is not None else "—")
                if cell_bgs and (r_idx - 1, c_idx) in cell_bgs:
                    _set_cell_bg(cell, cell_bgs[(r_idx - 1, c_idx)])
                for run in cell.paragraphs[0].runs:
                    run.font.size = Pt(8.5)
        return tbl

    # Starting Table (High Frequency): Performance of Intra-State Thermal Generators (% of DC)
    min_dc = _compute_intra_state_thermal_min_dc(data) if event_type == "high" else {"dates": [], "rows": []}
    if event_type == "high" and min_dc["rows"]:
        doc.add_heading("Performance of Intra-state Thermal generators (Min Actual Gen % of DC)", level=2)
        headers = ["Thermal Plants", "State"] + min_dc["dates"]
        t_rows = []
        bgs: Dict[tuple, str] = {}
        for r_idx, r in enumerate(min_dc["rows"]):
            vals = []
            for d_idx, d in enumerate(min_dc["dates"]):
                v = r["day_mins"].get(d)
                vals.append(f"{v}%" if v is not None else "—")
                if v is not None and v > 60:
                    bgs[(r_idx, 2 + d_idx)] = "FADBD8"
            t_rows.append([r["plant"], r["state"]] + vals)
        tbl = add_table(headers, t_rows, bgs)
        # Merge vertical State cells
        i = 0
        rlist = min_dc["rows"]
        while i < len(rlist):
            span = 1
            while i + span < len(rlist) and rlist[i + span]["state"] == rlist[i]["state"]:
                span += 1
            if span > 1:
                tbl.cell(1 + i, 1).merge(tbl.cell(1 + i + span - 1, 1))
                tbl.cell(1 + i, 1).text = rlist[i]["state"]
            i += span

    # 1. State as a whole performance
    doc.add_heading("1. State Performance Summary (Deviation vs Frequency & CRMS Messages)", level=2)
    st_rows = []
    for st in data.get("states") or []:
        s = _compute_stats(freq, st.get("deviation") or [], timestamps, True, event_type)
        st_rows.append([
            st.get("name"),
            f"{s['helping_ev_pct']}%",
            f"{s['adverse_ev_pct']}%",
            f"{s['peak_val'] if s['peak_val'] is not None else 0} MW ({s['peak_ts']})",
            str(len(st.get("crms_messages") or [])),
        ])
    add_table(["State", "Helping Grid (% Event Time)", "Deteriorating Grid (% Event Time)", "Peak Adverse", "CRMS Messages"], st_rows)

    # 2. ISGS / IPP as a whole performance
    doc.add_heading("2. ISGS / IPP Performance Summary (Deviation vs Frequency)", level=2)
    isgs_ipp_rows = []
    for grp_lbl, glist in [("ISGS", data.get("isgs_generators") or []), ("IPP", data.get("ipp_generators") or [])]:
        for g in glist:
            s = _compute_stats(freq, g.get("deviation") or [], timestamps, False, event_type)
            isgs_ipp_rows.append([
                grp_lbl,
                g.get("name"),
                g.get("gen_type"),
                f"{s['helping_ev_pct']}%",
                f"{s['adverse_ev_pct']}%",
                f"{s['peak_val'] if s['peak_val'] is not None else 0} MW ({s['peak_ts']})",
                str(len(g.get("crms_messages") or [])),
            ])
    add_table(["Group", "Generator", "Type", "Helping Grid (% Event Time)", "Deteriorating Grid (% Event Time)", "Peak Adverse", "CRMS Msgs"], isgs_ipp_rows)

    # 3. State Generators Summary & Min Gen as % of DC
    doc.add_heading("3. State Generators Summary", level=2)
    sg_rows = []
    out_rows = []
    for st in data.get("states") or []:
        for g in st.get("generators") or []:
            s = _compute_stats(freq, g.get("deviation") or [], timestamps, False, event_type)
            act = g.get("actual") or []
            dc = g.get("dc") or []
            pcts = [
                (float(a) / float(d_val)) * 100.0
                for f, a, d_val in zip(freq, act, dc)
                if f is not None and (f > 50.05 if event_type == "high" else f < 49.90) and a is not None and d_val is not None and d_val > 0
            ]
            min_pct_str = f"{round(min(pcts))}%" if pcts else "—"
            sg_rows.append([st.get("name"), g.get("name"), g.get("gen_type"), min_pct_str, f"{s['helping_ev_pct']}%", f"{s['adverse_ev_pct']}%"])
    for g in _all_generators(data):
        for o in g.get("outages") or []:
            out_rows.append([g.get("name"), o.get("unit_name"), o.get("capacity_mw") or "", o.get("outage_type"), o.get("outage_time"), o.get("revival_time"), o.get("reason")])
    add_table(["State", "Generator", "Type", "Min Gen (% DC)", "Helping Grid %", "Deteriorating Grid %"], sg_rows)

    doc.add_heading("CRMS Unit Outages in Selected Period", level=2)
    if out_rows:
        add_table(["Generator", "Unit", "MW", "Type", "Outage Time", "Revival", "Reason"], out_rows)
    else:
        doc.add_paragraph("No unit outages recorded in the selected period.")

    buf = io.BytesIO()
    doc.save(buf)
    return buf.getvalue()


def build_long_period_pdf(data: Dict[str, Any], event_type: str = "low") -> bytes:
    buf = io.BytesIO()
    doc = SimpleDocTemplate(buf, pagesize=landscape(A4), leftMargin=24, rightMargin=24, topMargin=24, bottomMargin=24)
    styles = getSampleStyleSheet()
    h1 = ParagraphStyle("H1", parent=styles["Heading1"], fontSize=15, textColor=colors.HexColor("#03624C"), spaceAfter=4)
    h2 = ParagraphStyle("H2", parent=styles["Heading2"], fontSize=11.5, textColor=colors.HexColor("#0F172A"), spaceBefore=10, spaceAfter=4)
    small = ParagraphStyle("Small", parent=styles["Normal"], fontSize=8.5, textColor=colors.HexColor("#475569"), spaceAfter=6)

    timestamps = data.get("timestamps") or []
    freq = data.get("frequency") or []
    op_label = "High Frequency (> 50.05 Hz)" if event_type == "high" else "Low Frequency (< 49.90 Hz)"
    story = [
        Paragraph(f"Frequency Analysis Report — {html.escape(op_label)}", h1),
        Paragraph(f"Period: {_fmt_dt(data.get('start_time'))} to {_fmt_dt(data.get('end_time'))} | 1-min Interval ({len(timestamps)} pts). All interactive curves are in the attached HTML file.", small),
    ]

    def mk_table(rows_data: List[List[str]], extra_styles: Optional[List[Any]] = None):
        tbl = Table(rows_data, repeatRows=1)
        st = [
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#0F172A")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("FONTSIZE", (0, 0), (-1, -1), 7.5),
            ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#94A3B8")),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ("ALIGN", (1, 1), (-1, -1), "CENTER"),
        ]
        if extra_styles:
            st.extend(extra_styles)
        tbl.setStyle(TableStyle(st))
        return tbl

    min_dc = _compute_intra_state_thermal_min_dc(data) if event_type == "high" else {"dates": [], "rows": []}
    if event_type == "high" and min_dc["rows"]:
        story.append(Paragraph("Performance of Intra-state Thermal generators (Min Actual Gen % of DC)", h2))
        t_data = [["Thermal Plants", "State"] + min_dc["dates"]]
        ex = []
        for r_idx, r in enumerate(min_dc["rows"], start=1):
            row_vals = [r["plant"], r["state"]]
            for d_idx, d in enumerate(min_dc["dates"]):
                v = r["day_mins"].get(d)
                row_vals.append(f"{v}%" if v is not None else "—")
                if v is not None and v > 60:
                    ex.append(("BACKGROUND", (2 + d_idx, r_idx), (2 + d_idx, r_idx), colors.HexColor("#FADBD8")))
            t_data.append(row_vals)
        story.append(mk_table(t_data, ex))

    story.append(Paragraph("1. State Performance Summary (Deviation vs Frequency & CRMS Messages)", h2))
    st_data = [["State", "Helping Grid %", "Deteriorating Grid %", "Peak Adverse", "CRMS Messages"]]
    for st in data.get("states") or []:
        s = _compute_stats(freq, st.get("deviation") or [], timestamps, True, event_type)
        st_data.append([st.get("name"), f"{s['helping_ev_pct']}%", f"{s['adverse_ev_pct']}%", f"{s['peak_val'] if s['peak_val'] is not None else 0} MW ({s['peak_ts']})", str(len(st.get("crms_messages") or []))])
    story.append(mk_table(st_data))

    story.append(Paragraph("2. ISGS / IPP Performance Summary (Deviation vs Frequency)", h2))
    ii_data = [["Group", "Generator", "Type", "Helping Grid %", "Deteriorating Grid %", "Peak Adverse", "CRMS Msgs"]]
    for grp_lbl, glist in [("ISGS", data.get("isgs_generators") or []), ("IPP", data.get("ipp_generators") or [])]:
        for g in glist:
            s = _compute_stats(freq, g.get("deviation") or [], timestamps, False, event_type)
            ii_data.append([grp_lbl, g.get("name"), g.get("gen_type"), f"{s['helping_ev_pct']}%", f"{s['adverse_ev_pct']}%", f"{s['peak_val'] if s['peak_val'] is not None else 0} MW ({s['peak_ts']})", str(len(g.get("crms_messages") or []))])
    story.append(mk_table(ii_data))

    story.append(Paragraph("3. State Generators Summary", h2))
    sg_data = [["State", "Generator", "Type", "Min Gen (% DC)", "Helping Grid %", "Deteriorating Grid %"]]
    for st in data.get("states") or []:
        for g in st.get("generators") or []:
            s = _compute_stats(freq, g.get("deviation") or [], timestamps, False, event_type)
            act = g.get("actual") or []
            dc = g.get("dc") or []
            pcts = [
                (float(a) / float(d_val)) * 100.0
                for f, a, d_val in zip(freq, act, dc)
                if f is not None and (f > 50.05 if event_type == "high" else f < 49.90) and a is not None and d_val is not None and d_val > 0
            ]
            sg_data.append([st.get("name"), g.get("name"), g.get("gen_type"), f"{round(min(pcts))}%" if pcts else "—", f"{s['helping_ev_pct']}%", f"{s['adverse_ev_pct']}%"])
    story.append(mk_table(sg_data))

    doc.build(story)
    return buf.getvalue()
