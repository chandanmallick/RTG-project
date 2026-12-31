"""
Slide 9: India Power Sector Evolution — Historical & Latest (NPP & CEA)
Follows the EXACT Slides 1–8 sacrosanct 16:9 (13.333" x 7.5") design system:
- Header: bold navy #133B5C title + GRID-INDIA logo right + green (#00A859) / orange (#F27A24) rule
- Compact top KPI tile row including latest-month All-India PLF (%) & Peak Demand Met (GW)
- 2x2 native editable chart grid:
    1. Top-Left:     Installed Capacity by Source (GW) — Stacked Area or Stacked Bar
    2. Top-Right:    Transmission Lines >=220 kV — Bar Chart (Cumulative Lakh ckm or Annual Addition ckm)
    3. Bottom-Left:  Conventional vs RE Generation (BU, latest month) — Pie Chart
    4. Bottom-Right: Sector-Wise Energy Consumption (BU, latest FY) — Pie Chart
- Footer pill: dark navy #0A2540 with #FDBA74 text
"""

from __future__ import annotations

import io
from typing import Any, Dict, List, Optional

from pptx import Presentation
from pptx.chart.data import CategoryChartData
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE, XL_LABEL_POSITION, XL_LEGEND_POSITION, XL_TICK_LABEL_POSITION
from pptx.enum.text import PP_ALIGN
from pptx.util import Inches, Pt

from services.db_handler import MongoService
from services.ppt_service import (
    ACCENT_GREEN,
    ACCENT_ORANGE,
    DIVIDER_GRAY,
    FONT_NAME,
    FOOTER_NAVY,
    LOGO_PATH,
    MUTED_GRAY,
    NAVY,
    SLATE_DARK,
    WHITE,
    _add_rect,
    _add_textbox,
    _decode_data_url,
)

CAP_SERIES_META = [
    ("thermal_gw", "Thermal", "#475569"),
    ("hydro_gw", "Hydro", "#0284C7"),
    ("nuclear_gw", "Nuclear", "#7C3AED"),
    ("res_gw", "RES", "#10B981"),
]

CONS_SERIES_META = [
    ("industrial_bu", "Industrial", "#1D4ED8"),
    ("domestic_bu", "Domestic", "#F59E0B"),
    ("agriculture_bu", "Agriculture", "#16A34A"),
    ("commercial_bu", "Commercial", "#EA580C"),
    ("misc_bu", "Misc", "#64748B"),
    ("traction_bu", "Traction", "#9333EA"),
]


def _hex_rgb(hex_str: str) -> RGBColor:
    h = str(hex_str or "#000000").lstrip("#")
    return RGBColor(int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def fetch_npp_overview_data(start_year: int = 1947, end_year: int = 2026) -> Dict[str, Any]:
    s_yr = min(int(start_year or 1947), int(end_year or 2026))
    e_yr = max(int(start_year or 1947), int(end_year or 2026))

    mongo = MongoService()
    cap_docs = list(
        mongo.db["npp_historical_capacity"]
        .find({"year": {"$gte": s_yr, "$lte": e_yr}}, {"_id": 0, "updated_at": 0})
        .sort("date", 1)
    )
    cons_docs = list(
        mongo.db["npp_sector_consumption"]
        .find({"year": {"$gte": s_yr, "$lte": e_yr}}, {"_id": 0, "updated_at": 0})
        .sort("year", 1)
    )
    trans_docs = list(
        mongo.db["cea_transmission_lines"]
        .find({"year": {"$gte": s_yr, "$lte": e_yr}}, {"_id": 0, "updated_at": 0})
        .sort("as_on_date", 1)
    )
    perf_doc = (
        mongo.db["cea_power_sector_performance"]
        .find_one({}, {"_id": 0, "updated_at": 0}, sort=[("month_key", -1)])
    ) or {}

    cap_series = []
    for d in cap_docs:
        t_gw = round(float(d.get("thermal_mw", 0.0)) / 1000.0, 2)
        h_gw = round(float(d.get("hydro_mw", 0.0)) / 1000.0, 2)
        n_gw = round(float(d.get("nuclear_mw", 0.0)) / 1000.0, 2)
        r_gw = round(float(d.get("res_mw", 0.0)) / 1000.0, 2)
        tot_gw = round(t_gw + h_gw + n_gw + r_gw, 2)
        cap_series.append({
            "date": d.get("date"),
            "year": d.get("year"),
            "label": str(d.get("year")),
            "thermal_gw": t_gw,
            "hydro_gw": h_gw,
            "nuclear_gw": n_gw,
            "res_gw": r_gw,
            "total_gw": tot_gw,
        })

    cons_series = []
    for d in cons_docs:
        cons_series.append({
            "financial_year": d.get("financial_year"),
            "year": d.get("year"),
            "label": str(d.get("financial_year")),
            "industrial_bu": round(float(d.get("industrial_mu", 0.0)) / 1000.0, 2),
            "domestic_bu": round(float(d.get("domestic_mu", 0.0)) / 1000.0, 2),
            "agriculture_bu": round(float(d.get("agriculture_mu", 0.0)) / 1000.0, 2),
            "commercial_bu": round(float(d.get("commercial_mu", 0.0)) / 1000.0, 2),
            "misc_bu": round(float(d.get("misc_mu", 0.0)) / 1000.0, 2),
            "traction_bu": round(float(d.get("traction_mu", 0.0)) / 1000.0, 2),
            "total_bu": round(float(d.get("total_mu", 0.0)) / 1000.0, 2),
        })

    trans_series = []
    for d in trans_docs:
        cum_ckm = float(d.get("cumulative_ckm") or 0.0)
        add_ckm = float(d.get("addition_ckm") or 0.0)
        ists_add = d.get("ists_addition_ckm")
        intra_add = d.get("intra_addition_ckm")
        trans_series.append({
            "financial_year": d.get("financial_year"),
            "year": d.get("year"),
            "as_on_date": d.get("as_on_date"),
            "label": str(d.get("financial_year")).replace("2026-27 (Nov)", "Nov 26"),
            "cumulative_ckm": round(cum_ckm, 0),
            "cumulative_lakh_ckm": round(cum_ckm / 100000.0, 2),
            "addition_ckm": round(add_ckm, 0),
            "ists_addition_ckm": round(float(ists_add), 0) if ists_add is not None else 0,
            "intra_addition_ckm": round(float(intra_add), 0) if intra_add is not None else 0,
            "other_addition_ckm": round(add_ckm, 0) if (ists_add is None and intra_add is None) else 0,
        })

    cap_first = cap_series[0] if cap_series else None
    cap_last = cap_series[-1] if cap_series else None
    cons_first = cons_series[0] if cons_series else None
    cons_last = cons_series[-1] if cons_series else None
    trans_first = trans_series[0] if trans_series else None
    trans_last = trans_series[-1] if trans_series else None

    trans_growth_pct = 0.0
    trans_added_ckm = 0.0
    if trans_first and trans_last and trans_first["cumulative_ckm"] > 0:
        trans_added_ckm = trans_last["cumulative_ckm"] - trans_first["cumulative_ckm"]
        trans_growth_pct = round((trans_added_ckm / trans_first["cumulative_ckm"]) * 100.0, 1)

    # Latest Conventional vs RE Generation Pie (BU)
    conv_bu = round(float(perf_doc.get("conventional_gen_bu") or 0.0), 2)
    re_bu = round(float(perf_doc.get("renewable_gen_bu") or 0.0), 2)
    gen_pie = []
    if conv_bu > 0 or re_bu > 0:
        tot_gen = conv_bu + re_bu
        gen_pie = [
            {"name": "Conventional", "value": conv_bu, "pct": round((conv_bu / tot_gen) * 100.0, 1), "color": "#1D70B8"},
            {"name": "Renewable (RE)", "value": re_bu, "pct": round((re_bu / tot_gen) * 100.0, 1), "color": "#00A859"},
        ]

    # Latest Sector Consumption Pie (BU)
    sector_pie = []
    if cons_last and cons_last["total_bu"] > 0:
        tot_c = cons_last["total_bu"]
        for key, lbl, col in CONS_SERIES_META:
            val = float(cons_last.get(key) or 0.0)
            if val > 0:
                sector_pie.append({
                    "name": lbl,
                    "value": round(val, 2),
                    "pct": round((val / tot_c) * 100.0, 1),
                    "color": col,
                })

    kpis = {
        "cap_start_label": cap_first["label"] if cap_first else "—",
        "cap_start_gw": cap_first["total_gw"] if cap_first else 0.0,
        "cap_end_label": cap_last["label"] if cap_last else "—",
        "cap_end_gw": cap_last["total_gw"] if cap_last else 0.0,
        "cap_multiple": round(cap_last["total_gw"] / cap_first["total_gw"], 1) if (cap_first and cap_last and cap_first["total_gw"] > 0) else 0.0,
        "res_share_pct": round((cap_last["res_gw"] / cap_last["total_gw"]) * 100.0, 1) if (cap_last and cap_last["total_gw"] > 0) else 0.0,
        "cons_start_label": cons_first["label"] if cons_first else "—",
        "cons_start_bu": cons_first["total_bu"] if cons_first else 0.0,
        "cons_end_label": cons_last["label"] if cons_last else "—",
        "cons_end_bu": cons_last["total_bu"] if cons_last else 0.0,
        "cons_multiple": round(cons_last["total_bu"] / cons_first["total_bu"], 1) if (cons_first and cons_last and cons_first["total_bu"] > 0) else 0.0,
        "industrial_share_pct": round((cons_last["industrial_bu"] / cons_last["total_bu"]) * 100.0, 1) if (cons_last and cons_last["total_bu"] > 0) else 0.0,
        "trans_start_label": trans_first["financial_year"] if trans_first else "—",
        "trans_start_ckm": trans_first["cumulative_ckm"] if trans_first else 0.0,
        "trans_end_label": trans_last["financial_year"] if trans_last else "—",
        "trans_end_ckm": trans_last["cumulative_ckm"] if trans_last else 0.0,
        "trans_end_lakh_ckm": trans_last["cumulative_lakh_ckm"] if trans_last else 0.0,
        "trans_added_ckm": round(trans_added_ckm, 0),
        "trans_growth_pct": trans_growth_pct,
        "perf_period_label": perf_doc.get("period_label") or "—",
        "plf_pct": round(float(perf_doc.get("all_india_plf_pct") or 0.0), 2),
        "peak_demand_gw": round(float(perf_doc.get("peak_demand_met_gw") or 0.0), 2),
        "energy_supplied_bu": round(float(perf_doc.get("energy_supplied_bu") or 0.0), 2),
        "conv_gen_bu": conv_bu,
        "re_gen_bu": re_bu,
        "total_gen_bu": round(conv_bu + re_bu, 2),
    }

    return {
        "start_year": s_yr,
        "end_year": e_yr,
        "capacity_series": cap_series,
        "consumption_series": cons_series,
        "transmission_series": trans_series,
        "gen_pie": gen_pie,
        "sector_pie": sector_pie,
        "performance": perf_doc,
        "capacity_meta": [{"key": k, "label": lbl, "color": col} for k, lbl, col in CAP_SERIES_META],
        "consumption_meta": [{"key": k, "label": lbl, "color": col} for k, lbl, col in CONS_SERIES_META],
        "kpis": kpis,
    }


def _build_stacked_chart(
    slide,
    left_in: float,
    top_in: float,
    width_in: float,
    height_in: float,
    categories: List[str],
    series_list: List[tuple],
    chart_type: str,
    y_title: str,
):
    xl_type = XL_CHART_TYPE.COLUMN_STACKED if chart_type == "bar" else XL_CHART_TYPE.AREA_STACKED
    cdata = CategoryChartData()
    cdata.categories = categories
    for name, vals, _ in series_list:
        cdata.add_series(name, vals)

    shape = slide.shapes.add_chart(
        xl_type, Inches(left_in), Inches(top_in), Inches(width_in), Inches(height_in), cdata
    )
    chart = shape.chart
    chart.has_title = False
    chart.has_legend = len(series_list) > 1
    if chart.has_legend:
        chart.legend.position = XL_LEGEND_POSITION.TOP
        chart.legend.include_in_layout = False
        chart.legend.font.name = FONT_NAME
        chart.legend.font.size = Pt(7.5)
        chart.legend.font.bold = True

    plot = chart.plots[0]
    if chart_type == "bar":
        plot.gap_width = 45
        plot.overlap = 100

    for idx, (_, _, col_hex) in enumerate(series_list):
        ser = plot.series[idx]
        ser.format.fill.solid()
        ser.format.fill.fore_color.rgb = _hex_rgb(col_hex)
        ser.format.line.fill.background()

    val_ax = chart.value_axis
    val_ax.has_major_gridlines = True
    val_ax.major_gridlines.format.line.color.rgb = DIVIDER_GRAY
    val_ax.major_gridlines.format.line.width = Pt(0.5)
    val_ax.tick_labels.font.name = FONT_NAME
    val_ax.tick_labels.font.size = Pt(7.5)
    val_ax.tick_labels.number_format = "#,##0.##" if y_title == "Lakh ckm" else "#,##0"
    val_ax.has_title = True
    val_ax.axis_title.text_frame.text = y_title
    val_ax.axis_title.text_frame.paragraphs[0].font.name = FONT_NAME
    val_ax.axis_title.text_frame.paragraphs[0].font.size = Pt(8)
    val_ax.axis_title.text_frame.paragraphs[0].font.bold = True
    val_ax.minimum_scale = 0.0

    cat_ax = chart.category_axis
    cat_ax.tick_labels.font.name = FONT_NAME
    cat_ax.tick_labels.font.size = Pt(6.8 if len(categories) > 18 else 7.5)
    cat_ax.tick_label_position = XL_TICK_LABEL_POSITION.LOW


def _build_pie_chart(
    slide,
    left_in: float,
    top_in: float,
    width_in: float,
    height_in: float,
    slices: List[Dict[str, Any]],
    unit_suffix: str = "BU",
):
    cdata = CategoryChartData()
    cdata.categories = [f"{s['name']} ({s['value']:,.1f} {unit_suffix})" for s in slices]
    cdata.add_series("Value", [float(s["value"]) for s in slices])

    shape = slide.shapes.add_chart(
        XL_CHART_TYPE.DOUGHNUT, Inches(left_in), Inches(top_in), Inches(width_in), Inches(height_in), cdata
    )
    chart = shape.chart
    chart.has_title = False
    chart.has_legend = True
    chart.legend.position = XL_LEGEND_POSITION.RIGHT
    chart.legend.include_in_layout = False
    chart.legend.font.name = FONT_NAME
    chart.legend.font.size = Pt(7.8)
    chart.legend.font.bold = True

    plot = chart.plots[0]
    plot.has_data_labels = True
    plot.data_labels.show_percentage = True
    plot.data_labels.show_value = False
    plot.data_labels.position = XL_LABEL_POSITION.BEST_FIT
    plot.data_labels.font.name = FONT_NAME
    plot.data_labels.font.size = Pt(8)
    plot.data_labels.font.bold = True
    plot.data_labels.font.color.rgb = WHITE

    series = plot.series[0]
    for idx, s in enumerate(slices):
        pt = series.points[idx]
        pt.format.fill.solid()
        pt.format.fill.fore_color.rgb = _hex_rgb(s["color"])
        pt.format.line.color.rgb = WHITE
        pt.format.line.width = Pt(1.0)


def add_npp_overview_slide_to_presentation(
    prs: Presentation,
    data: Dict[str, Any],
    cap_chart_type: str = "area",
    cons_chart_type: str = "pie",
    trans_chart_type: str = "cumulative",
    custom_logo_base64: Optional[str] = None,
):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    slide.background.fill.solid()
    slide.background.fill.fore_color.rgb = WHITE

    k = data.get("kpis") or {}
    perf_lbl = k.get("perf_period_label") or "Latest"

    # Sacrosanct Slides 1–8 Header Band (exact coordinates)
    _add_textbox(
        slide, 0.28, 0.14, 10.2, 0.48,
        "India Power Sector Evolution — Snapshot & Growth",
        font_size=23.0, bold=True, color=NAVY, align=PP_ALIGN.LEFT, word_wrap=False, margin_lr=0.0,
    )
    logo_bytes = _decode_data_url(custom_logo_base64)
    if logo_bytes:
        slide.shapes.add_picture(io.BytesIO(logo_bytes), Inches(11.35), Inches(0.14), height=Inches(0.66))
    elif LOGO_PATH.exists():
        slide.shapes.add_picture(str(LOGO_PATH), Inches(11.35), Inches(0.14), height=Inches(0.66))

    _add_rect(slide, 0.16, 0.86, 12.66, 0.025, fill_color=ACCENT_ORANGE)
    _add_rect(slide, 0.16, 0.838, 1.18, 0.068, fill_color=ACCENT_GREEN)

    # 6 Compact KPI Tiles (incl. PLF)
    cards = [
        ("INSTALLED CAPACITY", f"{k.get('cap_end_gw', 0):,.1f} GW", f"{k.get('cap_start_label')}→{k.get('cap_end_label')} (×{k.get('cap_multiple', 0)})", "#1D70B8"),
        ("RES SHARE", f"{k.get('res_share_pct', 0):.1f}%", f"Latest ({k.get('cap_end_label')})", "#00A859"),
        ("CONSUMPTION", f"{k.get('cons_end_bu', 0):,.0f} BU", f"FY {k.get('cons_end_label')}", "#E86A24"),
        ("TRANS. ≥220 kV", f"{k.get('trans_end_lakh_ckm', 0):.2f}L ckm", f"+{k.get('trans_growth_pct', 0)}% since 2014", "#0E8A7D"),
        ("ALL-INDIA PLF", f"{k.get('plf_pct', 0):.2f}%", f"CEA · {perf_lbl}", "#7C3AED"),
        ("PEAK DEMAND MET", f"{k.get('peak_demand_gw', 0):.1f} GW", f"CEA · {perf_lbl}", "#133B5C"),
    ]
    cw = 1.96
    gap = 0.134
    for i, (lbl, val, sub, hex_c) in enumerate(cards):
        x = 0.45 + i * (cw + gap)
        _add_rect(slide, x, 0.98, cw, 0.68, fill_color=RGBColor(0xF8, 0xFA, 0xFC), line_color=DIVIDER_GRAY, line_width_pt=0.75)
        _add_rect(slide, x, 0.98, cw, 0.045, fill_color=_hex_rgb(hex_c))
        _add_textbox(slide, x + 0.09, 1.04, cw - 0.18, 0.16, lbl, font_size=6.8, bold=True, color=MUTED_GRAY)
        _add_textbox(slide, x + 0.09, 1.20, cw - 0.18, 0.28, val, font_size=13.5, bold=True, color=_hex_rgb(hex_c))
        _add_textbox(slide, x + 0.09, 1.47, cw - 0.18, 0.16, sub, font_size=6.8, color=MUTED_GRAY)

    # Row 1 (~63% height): Tall Side-by-Side Area/Bar Curves
    # Top-Left: Installed Capacity (GW)
    _add_textbox(
        slide, 0.45, 1.76, 6.05, 0.24,
        f"INSTALLED CAPACITY BY SOURCE (GW) — {'BAR' if cap_chart_type == 'bar' else 'AREA'}",
        font_size=9.2, bold=True, color=SLATE_DARK, align=PP_ALIGN.CENTER,
    )
    cap_rows = data.get("capacity_series") or []
    if cap_rows:
        _build_stacked_chart(
            slide, 0.40, 2.00, 6.15, 3.02,
            [r["label"] for r in cap_rows],
            [(lbl, [r[key] for r in cap_rows], col) for key, lbl, col in CAP_SERIES_META],
            chart_type=cap_chart_type,
            y_title="GW",
        )

    # Top-Right: Sector-Wise Energy Consumption (BU) — Area / Bar Curve Restored
    cons_mode = "bar" if cons_chart_type == "bar" else "area"
    _add_textbox(
        slide, 6.80, 1.76, 6.08, 0.24,
        f"SECTOR-WISE ENERGY CONSUMPTION (BU) — {'BAR' if cons_mode == 'bar' else 'AREA'}",
        font_size=9.2, bold=True, color=SLATE_DARK, align=PP_ALIGN.CENTER,
    )
    cons_rows = data.get("consumption_series") or []
    if cons_rows:
        _build_stacked_chart(
            slide, 6.75, 2.00, 6.18, 3.02,
            [r["label"] for r in cons_rows],
            [(lbl, [r[key] for r in cons_rows], col) for key, lbl, col in CONS_SERIES_META],
            chart_type=cons_mode,
            y_title="BU / TWh",
        )

    # Row 2 (~37% height): Compact Side-by-Side Pie Charts
    # Bottom-Left: Conventional vs RE Generation Pie (BU)
    gen_pie = data.get("gen_pie") or []
    _add_textbox(
        slide, 0.45, 5.12, 6.05, 0.22,
        f"CONVENTIONAL vs RE GENERATION ({perf_lbl} · {k.get('total_gen_bu', 0):,.2f} BU)",
        font_size=8.8, bold=True, color=SLATE_DARK, align=PP_ALIGN.CENTER,
    )
    if gen_pie:
        _build_pie_chart(slide, 0.55, 5.34, 5.85, 1.66, gen_pie, unit_suffix="BU")

    # Bottom-Right: Sector-Wise Energy Consumption Pie Breakup (Latest FY, BU)
    sector_pie = data.get("sector_pie") or []
    _add_textbox(
        slide, 6.80, 5.12, 6.08, 0.22,
        f"SECTOR CONSUMPTION BREAKUP ({k.get('cons_end_label')} · {k.get('cons_end_bu', 0):,.0f} BU)",
        font_size=8.8, bold=True, color=SLATE_DARK, align=PP_ALIGN.CENTER,
    )
    if sector_pie:
        _build_pie_chart(slide, 6.90, 5.34, 5.88, 1.66, sector_pie, unit_suffix="BU")

    # Sacrosanct Slides 1–8 Footer Pill (flush bottom-left, top-right rounded) + Bottom-right green bar
    _add_rect(slide, 0.0, 7.18, 4.92, 0.32, fill_color=FOOTER_NAVY, rounded=True, adj=0.22)
    _add_rect(slide, 0.0, 7.34, 4.92, 0.16, fill_color=FOOTER_NAVY)
    _add_textbox(
        slide, 0.08, 7.19, 4.76, 0.28,
        "Overview of Indian Grid",
        font_size=10.5, bold=True, color=ACCENT_ORANGE, align=PP_ALIGN.CENTER,
    )
    _add_rect(slide, 10.65, 7.455, 2.683, 0.045, fill_color=ACCENT_GREEN)
    return slide


def generate_npp_overview_pptx(
    data: Dict[str, Any],
    cap_chart_type: str = "area",
    cons_chart_type: str = "pie",
    trans_chart_type: str = "cumulative",
    custom_logo_base64: Optional[str] = None,
) -> bytes:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    add_npp_overview_slide_to_presentation(
        prs,
        data,
        cap_chart_type=cap_chart_type,
        cons_chart_type=cons_chart_type,
        trans_chart_type=trans_chart_type,
        custom_logo_base64=custom_logo_base64,
    )
    buf = io.BytesIO()
    prs.save(buf)
    return buf.getvalue()
