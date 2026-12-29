"""
Slide 6 builder: 'Eastern Region States — Max Demand & Growth (3×2 Grid)'
- Pulls live state-wise FY Maximum Demand (MW) & YoY Growth (%) from rtg_db.psp_data
- Renders 6 crisp native editable PowerPoint charts in a clean 3×2 grid:
    Bihar | DVC | Jharkhand
    Odisha | Sikkim | West Bengal
"""

from __future__ import annotations

import copy
import io
from typing import Any, Dict, List

from lxml import etree
from pptx import Presentation
from pptx.chart.data import CategoryChartData
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE, XL_LABEL_POSITION
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Inches, Pt

from services.db_handler import MongoService
from services.psp_historical_service import load_psp_historical_overrides
from services.ppt_service import (
    ACCENT_GREEN,
    ACCENT_ORANGE,
    BLUE_MAIN,
    DIVIDER_GRAY,
    FONT_NAME,
    FOOTER_NAVY,
    LOGO_PATH,
    MUTED_GRAY,
    NAVY,
    WHITE,
    _add_rect,
    _add_textbox,
    _decode_data_url,
    _fit_picture_in_box,
    _hex_to_rgb,
    generate_decade_comparison_pptx,
)
from services.ppt_service_er import add_er_slide_to_presentation
from services.ppt_service_er_ic import add_er_ic_slide_to_presentation
from services.ppt_service_cb import add_cross_border_slide_to_presentation
from services.ppt_service_freq import add_freq_slide_to_presentation

CARD_BG = RGBColor(0xF8, 0xFA, 0xFC)

STATE_SPECS = [
    ("BIHAR", "Bihar", "#1D70B8", 16000),
    ("DVC", "DVC", "#0E8A7D", 10000),
    ("JHARKHAND", "Jharkhand", "#E86A24", 6000),
    ("ODISHA", "Odisha", "#7C3AED", 16000),
    ("SIKKIM", "Sikkim", "#059669", 500),
    ("WEST BENGAL", "West Bengal", "#DC2626", 25000),
]

_ALIAS = {
    "BIHAR": "BIHAR",
    "DVC": "DVC",
    "JHARKHAND": "JHARKHAND",
    "ORISSA": "ODISHA",
    "ODISHA": "ODISHA",
    "SIKKIM": "SIKKIM",
    "WEST BENGAL": "WEST BENGAL",
}


def fetch_er_states_demand_slide_data(
    current_fy: str = "2026-27",
    years: int = 7,
) -> Dict[str, Any]:
    """Pull live FY Max Demand (MW) & YoY Growth (%) for all 6 ER states from rtg_db.psp_data."""
    n_years = max(3, min(12, int(years or 7)))
    c_fy_clean = str(current_fy or "2026-27").upper().replace("FY", "").strip()
    end_start_yr = int(c_fy_clean.split("-")[0])

    # Need N+1 FYs to compute YoY growth for the earliest displayed FY
    overall_start = f"{end_start_yr - n_years}-04-01"
    overall_end = f"{end_start_yr + 1}-03-31"

    mongo = MongoService()
    col = mongo.db["psp_data"]
    docs = list(
        col.find(
            {
                "date": {"$gte": overall_start, "$lte": overall_end},
                "pspstatedemandrequirement": {"$exists": True, "$ne": []},
            },
            {
                "_id": 0,
                "date": 1,
                "pspstatedemandrequirement.STATE_NAME": 1,
                "pspstatedemandrequirement.MAX_DEMAND": 1,
            },
        )
    )

    demand_overrides, _ = load_psp_historical_overrides(overall_start, overall_end)

    # state_key -> date -> max_mw (psp_data overlaid by psp_historical)
    daily_by_state: Dict[str, Dict[str, float]] = {k: {} for k, _, _, _ in STATE_SPECS}
    max_guards = {k: g for k, _, _, g in STATE_SPECS}

    for d in docs:
        dt = str(d.get("date") or "")[:10]
        if len(dt) < 10:
            continue

        for row in (d.get("pspstatedemandrequirement") or []):
            key = _ALIAS.get(str(row.get("STATE_NAME") or "").strip().upper())
            if not key:
                continue
            val = row.get("MAX_DEMAND")
            if val is None:
                continue
            try:
                fval = float(val)
            except (TypeError, ValueError):
                continue
            if 0 < fval <= max_guards[key]:
                daily_by_state[key][dt] = fval

    # Replace daily values with corrected rtg_db.psp_historical values
    hist_override_days = 0
    for dt, dmap in demand_overrides.items():
        hist_override_days += 1
        for key, fval in dmap.items():
            if key in daily_by_state and 0 < fval <= max_guards[key]:
                daily_by_state[key][dt] = fval

    # Aggregate daily -> FY peak
    max_by_state_fy: Dict[str, Dict[int, float]] = {k: {} for k, _, _, _ in STATE_SPECS}
    for key, day_map in daily_by_state.items():
        for dt, fval in day_map.items():
            yr, mo = int(dt[0:4]), int(dt[5:7])
            fy_yr = yr if mo >= 4 else yr - 1
            if fval > max_by_state_fy[key].get(fy_yr, 0.0):
                max_by_state_fy[key][fy_yr] = fval

    states_out: List[Dict[str, Any]] = []
    for key, label, color, _ in STATE_SPECS:
        series: List[Dict[str, Any]] = []
        for y in range(end_start_yr - n_years + 1, end_start_yr + 1):
            curr_mw = round(max_by_state_fy[key].get(y, 0.0))
            if curr_mw <= 0:
                continue
            prev_mw = round(max_by_state_fy[key].get(y - 1, 0.0))
            has_valid_prev = prev_mw > 0 and (y - 1) >= 2020
            growth = round(((curr_mw - prev_mw) / prev_mw) * 100.0, 1) if has_valid_prev else 0.0
            series.append({
                "fy": f"{str(y)[-2:]}-{str(y + 1)[-2:]}",
                "fy_full": f"FY {y}-{str(y + 1)[-2:]}",
                "max_demand_mw": curr_mw,
                "growth_pct": growth,
                "has_yoy": has_valid_prev,
            })

        latest = series[-1] if series else {"max_demand_mw": 0, "growth_pct": 0.0, "fy_full": ""}
        states_out.append({
            "key": key,
            "name": label,
            "color": color,
            "latest_mw": latest["max_demand_mw"],
            "latest_growth_pct": latest["growth_pct"],
            "latest_fy": latest["fy_full"],
            "series": series,
        })

    return {
        "title": f"ER States — Last {n_years} Years Max Demand & Growth",
        "subtitle": f"State-wise Peak Demand (MW) & YoY Growth (%) ending FY {c_fy_clean} (3×2 Matrix)",
        "footer_label": "Overview of Eastern Region",
        "years": n_years,
        "current_fy": c_fy_clean,
        "states": states_out,
        "meta": {
            "years": n_years,
            "current_fy": c_fy_clean,
            "days": len(docs),
            "hist_override_days": hist_override_days,
            "source": "rtg_db.psp_data + rtg_db.psp_historical" if hist_override_days else "rtg_db.psp_data.pspstatedemandrequirement",
        },
    }


def add_er_states_slide_to_presentation(prs: Presentation, payload: Dict[str, Any]) -> None:
    """Append Slide 6 (3×2 grid of native editable ER state Max Demand & Growth charts)."""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    slide.background.fill.solid()
    slide.background.fill.fore_color.rgb = WHITE

    # ── 1. HEADER BAND ───────────────────────────────────────────────────────
    _add_textbox(
        slide, 0.28, 0.14, 9.8, 0.48,
        str(payload.get("title") or "ER States — Max Demand & Growth"),
        font_size=25, color=NAVY, bold=True, align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.MIDDLE, word_wrap=False, margin_lr=0.0,
    )
    _add_textbox(
        slide, 0.28, 0.56, 9.8, 0.24,
        str(payload.get("subtitle") or ""),
        font_size=10.5, color=ACCENT_GREEN, bold=True, align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.MIDDLE, word_wrap=False, margin_lr=0.0,
    )

    custom_logo_bytes = _decode_data_url(payload.get("custom_logo_base64"))
    if custom_logo_bytes:
        _fit_picture_in_box(slide, custom_logo_bytes, left=10.85, top=0.14, max_w=2.12, max_h=0.68)
    elif LOGO_PATH.exists():
        _fit_picture_in_box(slide, LOGO_PATH, left=10.85, top=0.14, max_w=2.12, max_h=0.68)

    _add_rect(slide, 0.16, 0.86, 12.66, 0.025, fill_color=ACCENT_ORANGE)
    _add_rect(slide, 0.16, 0.838, 1.18, 0.068, fill_color=ACCENT_GREEN)

    # ── 2. 3×2 STATE CHART GRID ──────────────────────────────────────────────
    states = (payload.get("states") or [])[:6]
    cols, rows = 3, 2
    g_left, g_top = 0.24, 1.02
    g_right, g_bottom = 13.09, 6.96
    gap_x, gap_y = 0.22, 0.20

    cell_w = (g_right - g_left - gap_x * (cols - 1)) / cols
    cell_h = (g_bottom - g_top - gap_y * (rows - 1)) / rows

    for idx, st in enumerate(states):
        r = idx // cols
        c = idx % cols
        x = g_left + c * (cell_w + gap_x)
        y = g_top + r * (cell_h + gap_y)
        accent = _hex_to_rgb(st.get("color") or "#1D70B8", BLUE_MAIN)

        series = st.get("series") or []
        vals = [float(pt.get("max_demand_mw") or 0) for pt in series]
        max_val = max(vals) if vals else 1.0
        # Show in GW ONLY when peak crosses 10,000 MW; otherwise keep MW
        use_gw = max_val > 10000.0
        unit_lbl = "GW" if use_gw else "MW"

        _add_rect(slide, x, y, cell_w, cell_h, fill_color=CARD_BG, line_color=DIVIDER_GRAY, line_width_pt=0.8, rounded=True, adj=0.04)
        _add_rect(slide, x, y, cell_w, 0.06, fill_color=accent, rounded=False)

        _add_textbox(
            slide, x + 0.14, y + 0.10, cell_w * 0.50, 0.28,
            f"{st.get('name') or ''} ({unit_lbl})",
            font_size=11.0, color=NAVY, bold=True, align=PP_ALIGN.LEFT, word_wrap=False, margin_lr=0.0,
        )
        latest_mw = float(st.get("latest_mw") or 0)
        latest_lbl = f"{latest_mw / 1000.0:.2f} GW" if use_gw else f"{round(latest_mw):,} MW"
        badge_txt = f"{latest_lbl} ({float(st.get('latest_growth_pct') or 0):+.1f}%)"
        _add_textbox(
            slide, x + cell_w * 0.46, y + 0.10, cell_w * 0.50, 0.28,
            badge_txt,
            font_size=8.8, color=accent, bold=True, align=PP_ALIGN.RIGHT, word_wrap=False, margin_lr=0.0,
        )

        if series:
            def _cat_label(pt: Dict[str, Any]) -> str:
                fy_txt = str(pt.get("fy") or "")
                has_yoy = pt.get("has_yoy")
                if has_yoy is False:
                    return f"{fy_txt}\n—"
                g_val = float(pt.get("growth_pct") or 0)
                if has_yoy is None and g_val == 0.0:
                    return f"{fy_txt}\n—"
                return f"{fy_txt}\n{g_val:+.1f}%"

            g_vals = [float(pt.get("growth_pct") or 0) for pt in series]
            min_g = min(g_vals) if g_vals else 0.0
            max_g = max(g_vals) if g_vals else 10.0
            span_g = max(12.0, max_g - min_g)
            # Keep the YoY curve floating cleanly below the inside-top white bar labels
            sec_min = float(int((min_g - span_g * 0.45) // 5) * 5)
            sec_max = float(int(((max_g + span_g * 0.95) // 5) + 1) * 5)

            cd = CategoryChartData()
            cd.categories = [_cat_label(pt) for pt in series]
            cd.add_series(f"Max Demand ({unit_lbl})", vals)
            cd.add_series("YoY Growth (%)", g_vals)
            gf = slide.shapes.add_chart(
                XL_CHART_TYPE.COLUMN_CLUSTERED,
                Inches(x + 0.06), Inches(y + 0.39), Inches(cell_w - 0.12), Inches(cell_h - 0.46), cd,
            )
            ch = gf.chart
            ch.has_title = False
            ch.has_legend = False
            ch.plots[0].gap_width = 52
            ch.plots[0].vary_by_categories = False

            # Primary Bar Series: crisp MW (or GW when >10,000 MW) values inside top of each bar
            ser = ch.series[0]
            ser.format.fill.solid()
            ser.format.fill.fore_color.rgb = accent
            ser.has_data_labels = True
            dl = ser.data_labels
            dl.show_value = True
            dl.position = XL_LABEL_POSITION.INSIDE_END
            dl.number_format = "0.0," if use_gw else "#,##0"
            dl.number_format_is_linked = False
            dl.font.name = FONT_NAME
            dl.font.size = Pt(6.6 if not use_gw else 7.2)
            dl.font.bold = True
            dl.font.color.rgb = WHITE

            # Primary Left Value Axis (VISIBLE, MW or GW)
            va = ch.value_axis
            va.visible = True
            va.minimum_scale = 0.0
            va.maximum_scale = max_val * 1.18
            va.has_major_gridlines = True
            va.major_gridlines.format.line.color.rgb = DIVIDER_GRAY
            va.major_gridlines.format.line.width = Pt(0.5)
            va.format.line.color.rgb = DIVIDER_GRAY
            va.format.line.width = Pt(0.6)
            va.tick_labels.number_format = "0," if use_gw else "#,##0"
            va.tick_labels.number_format_is_linked = False
            va.tick_labels.font.name = FONT_NAME
            va.tick_labels.font.size = Pt(6.5)
            va.tick_labels.font.color.rgb = accent
            va.tick_labels.font.bold = True

            ca = ch.category_axis
            ca.format.line.color.rgb = DIVIDER_GRAY
            ca.tick_labels.font.name = FONT_NAME
            ca.tick_labels.font.size = Pt(6.5)
            ca.tick_labels.font.bold = True
            ca.tick_labels.font.color.rgb = NAVY

            # Convert Series[1] (YoY Growth %) into a genuine VISIBLE secondary-axis smooth LINE_MARKERS overlay
            try:
                plot_area = ch._chartSpace.chart.plotArea
                bar_chart = plot_area.find(qn("c:barChart"))
                if bar_chart is not None:
                    bar_sers = bar_chart.findall(qn("c:ser"))
                    if len(bar_sers) >= 2:
                        growth_ser = bar_sers[1]
                        bar_chart.remove(growth_ser)

                        ax_ids = bar_chart.findall(qn("c:axId"))
                        cat_ax_id = ax_ids[0].get("val")
                        sec_val_ax_id = str(int(ax_ids[1].get("val")) + 1000 + idx)

                        # Strip bar-specific fill/invert/dLbls from the line series
                        for tag in ("c:invertIfNegative", "c:dLbls", "c:spPr"):
                            old_el = growth_ser.find(qn(tag))
                            if old_el is not None:
                                growth_ser.remove(old_el)

                        # Visible % data labels directly above each Growth dot (skip base year where has_yoy=False)
                        d_lbls = etree.SubElement(growth_ser, qn("c:dLbls"))
                        for p_idx, pt in enumerate(series):
                            if pt.get("has_yoy") is False:
                                d_lbl = etree.SubElement(d_lbls, qn("c:dLbl"))
                                etree.SubElement(d_lbl, qn("c:idx"), val=str(p_idx))
                                etree.SubElement(d_lbl, qn("c:delete"), val="1")
                        etree.SubElement(d_lbls, qn("c:numFmt"), formatCode='+0.0"%";-0.0"%";0.0"%"', sourceLinked="0")
                        l_txpr = etree.SubElement(d_lbls, qn("c:txPr"))
                        etree.SubElement(l_txpr, qn("a:bodyPr"))
                        etree.SubElement(l_txpr, qn("a:lstStyle"))
                        l_p = etree.SubElement(l_txpr, qn("a:p"))
                        l_ppr = etree.SubElement(l_p, qn("a:pPr"))
                        l_def = etree.SubElement(l_ppr, qn("a:defRPr"), sz="620", b="1")
                        l_sf = etree.SubElement(l_def, qn("a:solidFill"))
                        etree.SubElement(l_sf, qn("a:srgbClr"), val="0F172A")
                        etree.SubElement(l_def, qn("a:latin"), typeface=FONT_NAME)
                        etree.SubElement(d_lbls, qn("c:dLblPos"), val="t")
                        etree.SubElement(d_lbls, qn("c:showLegendKey"), val="0")
                        etree.SubElement(d_lbls, qn("c:showVal"), val="1")
                        etree.SubElement(d_lbls, qn("c:showCatName"), val="0")
                        etree.SubElement(d_lbls, qn("c:showSerName"), val="0")
                        etree.SubElement(d_lbls, qn("c:showPercent"), val="0")
                        etree.SubElement(d_lbls, qn("c:showBubbleSize"), val="0")
                        etree.SubElement(d_lbls, qn("c:showLeaderLines"), val="0")

                        # Dark navy smooth line stroke (1.75 pt)
                        sp_pr = etree.SubElement(growth_ser, qn("c:spPr"))
                        ln = etree.SubElement(sp_pr, qn("a:ln"), w="22225")
                        sf = etree.SubElement(ln, qn("a:solidFill"))
                        etree.SubElement(sf, qn("a:srgbClr"), val="0F172A")

                        # Clean circular dot marker
                        marker = etree.SubElement(growth_ser, qn("c:marker"))
                        etree.SubElement(marker, qn("c:symbol"), val="circle")
                        etree.SubElement(marker, qn("c:size"), val="5")
                        msp = etree.SubElement(marker, qn("c:spPr"))
                        msf = etree.SubElement(msp, qn("a:solidFill"))
                        etree.SubElement(msf, qn("a:srgbClr"), val="0F172A")
                        mln = etree.SubElement(msp, qn("a:ln"), w="0")
                        etree.SubElement(mln, qn("a:noFill"))

                        etree.SubElement(growth_ser, qn("c:smooth"), val="1")

                        # Build <c:lineChart> right after <c:barChart>
                        line_chart = etree.Element(qn("c:lineChart"))
                        etree.SubElement(line_chart, qn("c:grouping"), val="standard")
                        etree.SubElement(line_chart, qn("c:varyColors"), val="0")
                        line_chart.append(growth_ser)
                        etree.SubElement(line_chart, qn("c:marker"), val="1")
                        etree.SubElement(line_chart, qn("c:smooth"), val="1")
                        etree.SubElement(line_chart, qn("c:axId"), val=cat_ax_id)
                        etree.SubElement(line_chart, qn("c:axId"), val=sec_val_ax_id)
                        bar_idx = list(plot_area).index(bar_chart)
                        plot_area.insert(bar_idx + 1, line_chart)

                        # Clone primary value axis as VISIBLE secondary right-side axis formatted as %
                        val_axes = plot_area.findall(qn("c:valAx"))
                        if val_axes:
                            sec_ax = copy.deepcopy(val_axes[0])
                            sec_ax.find(qn("c:axId")).set("val", sec_val_ax_id)
                            sec_ax.find(qn("c:crossAx")).set("val", cat_ax_id)

                            del_el = sec_ax.find(qn("c:delete"))
                            if del_el is not None:
                                del_el.set("val", "0")
                            else:
                                etree.SubElement(sec_ax, qn("c:delete"), val="0")

                            pos_el = sec_ax.find(qn("c:axPos"))
                            if pos_el is not None:
                                pos_el.set("val", "r")
                            else:
                                etree.SubElement(sec_ax, qn("c:axPos"), val="r")

                            tlp_el = sec_ax.find(qn("c:tickLblPos"))
                            if tlp_el is not None:
                                tlp_el.set("val", "nextTo")

                            cr_el = sec_ax.find(qn("c:crosses"))
                            if cr_el is not None:
                                cr_el.set("val", "max")

                            # Remove duplicate gridlines on secondary axis
                            mg_el = sec_ax.find(qn("c:majorGridlines"))
                            if mg_el is not None:
                                sec_ax.remove(mg_el)

                            # Format secondary axis labels as 0"%" in crisp dark slate
                            nf_el = sec_ax.find(qn("c:numFmt"))
                            if nf_el is None:
                                nf_el = etree.SubElement(sec_ax, qn("c:numFmt"))
                            nf_el.set("formatCode", '0"%"')
                            nf_el.set("sourceLinked", "0")

                            tx_pr = sec_ax.find(qn("c:txPr"))
                            if tx_pr is not None:
                                for clr in tx_pr.findall(".//" + qn("a:srgbClr")):
                                    clr.set("val", "334155")

                            sc_el = sec_ax.find(qn("c:scaling"))
                            if sc_el is not None:
                                for child_tag in ("c:min", "c:max"):
                                    c_old = sc_el.find(qn(child_tag))
                                    if c_old is not None:
                                        sc_el.remove(c_old)
                                etree.SubElement(sc_el, qn("c:max"), val=f"{sec_max:.0f}")
                                etree.SubElement(sc_el, qn("c:min"), val=f"{sec_min:.0f}")

                            # Ensure clean majorUnit on secondary axis
                            mu_el = sec_ax.find(qn("c:majorUnit"))
                            if mu_el is not None:
                                sec_ax.remove(mu_el)
                            etree.SubElement(sec_ax, qn("c:majorUnit"), val="10")

                            plot_area.append(sec_ax)
            except Exception:
                pass

    # ── 3. SHARED FOOTER BAR ─────────────────────────────────────────────────
    _add_rect(slide, 0.0, 7.18, 4.92, 0.32, fill_color=FOOTER_NAVY, rounded=True, adj=0.22)
    _add_rect(slide, 0.0, 7.34, 4.92, 0.16, fill_color=FOOTER_NAVY)
    _add_textbox(slide, 0.35, 7.18, 4.22, 0.32, str(payload.get("footer_label") or "Overview of Eastern Region"), font_size=10.5, color=ACCENT_ORANGE, bold=True, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE, word_wrap=False)
    _add_rect(slide, 10.65, 7.455, 2.683, 0.045, fill_color=ACCENT_GREEN)


def generate_er_states_pptx(payload: Dict[str, Any]) -> io.BytesIO:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    add_er_states_slide_to_presentation(prs, payload)
    out = io.BytesIO()
    prs.save(out)
    out.seek(0)
    return out


def generate_six_slide_deck_pptx(s1, s2, s3, s4, s5, s6) -> io.BytesIO:
    buf1 = generate_decade_comparison_pptx(s1)
    prs = Presentation(buf1)
    add_er_slide_to_presentation(prs, s2)
    add_er_ic_slide_to_presentation(prs, s3)
    add_cross_border_slide_to_presentation(prs, s4)
    add_freq_slide_to_presentation(prs, s5)
    add_er_states_slide_to_presentation(prs, s6)
    out = io.BytesIO()
    prs.save(out)
    out.seek(0)
    return out

