"""
Slide 3 builder: 'Eastern Region Installed Capacity - One decade apart'
- Top section: Total ER Installed Capacity comparison table (live from rtg_db.installed_capacity_monthly, FY 2016-17..2026-27)
- Bottom section: Two NATIVE EDITABLE PowerPoint Pie/Doughnut charts:
    1. Current Day Category-Wise Breakup (Thermal / Hydro / RES & Others)
    2. Current Day Sector-Wise Breakup (State / ISGS / IPP)
"""

from __future__ import annotations

import io
from typing import Any, Dict, List, Optional, Tuple

from pptx import Presentation
from pptx.chart.data import CategoryChartData
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE, XL_LABEL_POSITION, XL_LEGEND_POSITION
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Inches, Pt

from services.db_handler import MongoService
from services.ppt_service import (
    ACCENT_GREEN,
    ACCENT_ORANGE,
    BLUE_MAIN,
    BLUE_TINT,
    BORDER_SOFT,
    DIVIDER_GRAY,
    FONT_NAME,
    FOOTER_NAVY,
    LOGO_PATH,
    MUTED_GRAY,
    NAVY,
    ORANGE_MAIN,
    ORANGE_TINT,
    SLATE_DARK,
    TEAL_MAIN,
    TEAL_TINT,
    VALUE_DARK,
    WHITE,
    _add_rect,
    _add_textbox,
    _decode_data_url,
    _fit_picture_in_box,
    _fy_bounds,
    _hex_to_rgb,
    generate_decade_comparison_pptx,
)
from services.ppt_service_er import ER_MAP_JPG, add_er_slide_to_presentation

NEG_RED = RGBColor(0xB9, 0x1C, 0x1C)
SLATE_BAR = RGBColor(0x47, 0x55, 0x69)
ROW_ALT_GRAY = RGBColor(0xF8, 0xFA, 0xFC)


def _make_ic_row(
    row_id: str,
    label: str,
    base_mw: float,
    curr_mw: float,
    bar_color: str,
    is_subtotal: bool = False,
    is_grand_total: bool = False,
    highlight_color: Optional[str] = None,
    alt_bg: bool = False,
) -> Dict[str, Any]:
    ratio = (curr_mw / base_mw) if base_mw > 0 else 1.0
    pct = ((curr_mw - base_mw) / base_mw * 100.0) if base_mw > 0 else 0.0
    sign = "+" if pct >= 0 else ""

    return {
        "id": row_id,
        "category": "ER CAPACITY",
        "label": label,
        "base_value": f"{round(base_mw):,} MW",
        "current_value": f"{round(curr_mw):,} MW",
        "base_mw": round(base_mw, 2),
        "curr_mw": round(curr_mw, 2),
        "growth_ratio": round(ratio, 3),
        "growth_label": f"×{ratio:.2f}" if abs(ratio - round(ratio, 1)) >= 0.04 else f"×{ratio:.1f}",
        "growth_pct_label": f"({sign}{pct:.1f}%)",
        "is_negative": pct < 0,
        "is_subtotal": is_subtotal,
        "is_grand_total": is_grand_total,
        "highlight": bool(is_subtotal or is_grand_total),
        "highlight_color": highlight_color,
        "alt_bg": alt_bg,
        "bar_color": bar_color,
        "bar_kind": "ratio",
    }


def _compute_sector_split(as_on_date: str, ic_doc: Dict[str, Any]) -> Dict[str, float]:
    """
    Compute live State / ISGS / IPP MW split for the given ER snapshot date.
    Uses psp_data.pspregionalentitiesgeneration (ISGS vs REGIONAL_IPP) to split
    the regional ISGS+IPP total accurately so both pie charts share the exact same grand total.
    """
    isgs_ipp_total = float(ic_doc.get("isgs_ipp_thermal_mw") or 0) + float(ic_doc.get("isgs_ipp_hydro_mw") or 0)
    state_total = (
        float(ic_doc.get("state_thermal_mw") or 0)
        + float(ic_doc.get("state_hydro_mw") or 0)
        + float(ic_doc.get("res_others_total_mw") or 0)
    )

    isgs_share = 0.784  # fallback ratio matching typical ER mix
    try:
        mongo = MongoService()
        psp_doc = mongo.db["psp_data"].find_one(
            {"date": as_on_date, "pspregionalentitiesgeneration": {"$exists": True, "$ne": []}},
            {"_id": 0, "pspregionalentitiesgeneration.CLASSIFICATION_NAME": 1, "pspregionalentitiesgeneration.INSTALLED_CAPACITY": 1},
        )
        if not psp_doc:
            psp_doc = mongo.db["psp_data"].find_one(
                {"date": {"$lte": as_on_date}, "pspregionalentitiesgeneration": {"$exists": True, "$ne": []}},
                {"_id": 0, "pspregionalentitiesgeneration.CLASSIFICATION_NAME": 1, "pspregionalentitiesgeneration.INSTALLED_CAPACITY": 1},
                sort=[("date", -1)],
            )
        if psp_doc:
            rows = psp_doc.get("pspregionalentitiesgeneration") or []
            isgs_raw = sum(float(r.get("INSTALLED_CAPACITY") or 0) for r in rows if "ISGS" in str(r.get("CLASSIFICATION_NAME") or "").upper())
            ipp_raw = sum(float(r.get("INSTALLED_CAPACITY") or 0) for r in rows if "IPP" in str(r.get("CLASSIFICATION_NAME") or "").upper())
            if (isgs_raw + ipp_raw) > 0:
                isgs_share = isgs_raw / (isgs_raw + ipp_raw)
    except Exception:
        pass

    isgs_mw = round(isgs_ipp_total * isgs_share, 0)
    ipp_mw = round(isgs_ipp_total - isgs_mw, 0)
    return {
        "state_mw": round(state_total, 0),
        "isgs_mw": isgs_mw,
        "ipp_mw": ipp_mw,
    }


def fetch_er_ic_slide_data(
    base_fy: str = "2016-17",
    current_fy: str = "2026-27",
) -> Dict[str, Any]:
    """Fetch live ER Installed Capacity (Base FY closing vs Latest in Compare FY) + 2 Pie charts."""
    mongo = MongoService()
    col = mongo.db["installed_capacity_monthly"]

    _, b_end = _fy_bounds(base_fy)
    _, c_end = _fy_bounds(current_fy)

    base_doc = col.find_one({"region": "ER", "as_on_date": {"$lte": b_end}}, {"_id": 0}, sort=[("as_on_date", -1)])
    if not base_doc:
        base_doc = col.find_one({"region": "ER"}, {"_id": 0}, sort=[("as_on_date", 1)])

    curr_doc = col.find_one({"region": "ER", "as_on_date": {"$lte": c_end}}, {"_id": 0}, sort=[("as_on_date", -1)])
    if not curr_doc:
        curr_doc = col.find_one({"region": "ER"}, {"_id": 0}, sort=[("as_on_date", -1)])

    def _get(d: Optional[Dict[str, Any]], k: str) -> float:
        return float((d or {}).get(k) or 0.0)

    rows = [
        _make_ic_row("ic_th_reg", "Thermal — ISGS & IPP", _get(base_doc, "isgs_ipp_thermal_mw"), _get(curr_doc, "isgs_ipp_thermal_mw"), "#E86A24", alt_bg=False),
        _make_ic_row("ic_th_st", "Thermal — State (incl. CESC)", _get(base_doc, "state_thermal_mw"), _get(curr_doc, "state_thermal_mw"), "#E86A24", alt_bg=True),
        _make_ic_row("ic_th_tot", "Total Thermal", _get(base_doc, "thermal_total_mw"), _get(curr_doc, "thermal_total_mw"), "#D9480F", is_subtotal=True, highlight_color="#FDECE4"),
        _make_ic_row("ic_hy_reg", "Hydro — ISGS & IPP", _get(base_doc, "isgs_ipp_hydro_mw"), _get(curr_doc, "isgs_ipp_hydro_mw"), "#1D70B8", alt_bg=False),
        _make_ic_row("ic_hy_st", "Hydro — State", _get(base_doc, "state_hydro_mw"), _get(curr_doc, "state_hydro_mw"), "#1D70B8", alt_bg=True),
        _make_ic_row("ic_hy_tot", "Total Hydro", _get(base_doc, "hydro_total_mw"), _get(curr_doc, "hydro_total_mw"), "#135D9E", is_subtotal=True, highlight_color="#E8F2FC"),
        _make_ic_row("ic_res", "RES / Others", _get(base_doc, "res_others_total_mw"), _get(curr_doc, "res_others_total_mw"), "#0E8A7D", alt_bg=False),
        _make_ic_row("ic_grand", "Total Installed Capacity (ex-CPP)", _get(base_doc, "grand_total_mw"), _get(curr_doc, "grand_total_mw"), "#0E8A7D", is_grand_total=True, highlight_color="#E6F5F2"),
    ]

    # Pie 1: Category-wise (current day)
    th_curr = round(_get(curr_doc, "thermal_total_mw"))
    hy_curr = round(_get(curr_doc, "hydro_total_mw"))
    res_curr = round(_get(curr_doc, "res_others_total_mw"))
    cat_pie = [
        {"name": "Thermal", "value": th_curr, "color": "#E86A24"},
        {"name": "Hydro", "value": hy_curr, "color": "#1D70B8"},
        {"name": "RES / Others", "value": res_curr, "color": "#0E8A7D"},
    ]

    # Pie 2: Sector-wise (State / ISGS / IPP — current day)
    curr_date = (curr_doc or {}).get("as_on_date") or ""
    sec = _compute_sector_split(curr_date, curr_doc or {})
    sector_pie = [
        {"name": "State", "value": int(sec["state_mw"]), "color": "#1D70B8"},
        {"name": "ISGS", "value": int(sec["isgs_mw"]), "color": "#0E8A7D"},
        {"name": "IPP", "value": int(sec["ipp_mw"]), "color": "#F27A24"},
    ]

    c_fy_clean = current_fy.upper().replace("FY", "").strip()
    b_fy_clean = base_fy.upper().replace("FY", "").strip()

    return {
        "title": "Eastern Region Installed Capacity - One decade apart",
        "base_fy_label": f"FY {b_fy_clean} ({(base_doc or {}).get('as_on_date', '')})",
        "current_fy_label": f"Today ({(curr_doc or {}).get('as_on_date', '')})" if c_fy_clean == "2026-27" else f"FY {c_fy_clean} ({(curr_doc or {}).get('as_on_date', '')})",
        "growth_label": "Growth (× / %)",
        "footer_label": "Overview of Eastern Region",
        "category_pie_title": f"Category-Wise Mix ({(curr_doc or {}).get('as_on_date', '')})",
        "sector_pie_title": f"State / ISGS / IPP Mix ({(curr_doc or {}).get('as_on_date', '')})",
        "category_pie": cat_pie,
        "sector_pie": sector_pie,
        "meta": {
            "base_date": (base_doc or {}).get("as_on_date"),
            "current_date": curr_date,
            "grand_total_mw": round(_get(curr_doc, "grand_total_mw")),
            "cpp_exempt_mw": round(_get(curr_doc, "cpp_import_exempt_mw")),
            "source": "rtg_db.installed_capacity_monthly (ER)",
        },
        "rows": rows,
    }


def _add_native_pie_chart(
    slide,
    left: float,
    top: float,
    width: float,
    height: float,
    title_text: str,
    slices: List[Dict[str, Any]],
) -> None:
    """Insert a crisp native editable PowerPoint doughnut chart with styled slice colors & data labels."""
    # Container card
    _add_rect(slide, left, top, width, height, fill_color=ROW_ALT_GRAY, line_color=DIVIDER_GRAY, line_width_pt=0.75, rounded=True, adj=0.04)
    _add_textbox(
        slide, left + 0.14, top + 0.06, width - 0.28, 0.28,
        title_text,
        font_size=10.5,
        color=NAVY,
        bold=True,
        align=PP_ALIGN.CENTER,
        word_wrap=False,
    )

    chart_data = CategoryChartData()
    chart_data.categories = [str(s.get("name") or "") for s in slices]
    chart_data.add_series("MW", [float(s.get("value") or 0) for s in slices])

    graphic_frame = slide.shapes.add_chart(
        XL_CHART_TYPE.DOUGHNUT,
        Inches(left + 0.10),
        Inches(top + 0.34),
        Inches(width - 0.20),
        Inches(height - 0.42),
        chart_data,
    )
    chart = graphic_frame.chart
    chart.has_title = False
    chart.has_legend = True
    chart.legend.position = XL_LEGEND_POSITION.RIGHT
    chart.legend.include_in_layout = False
    chart.legend.font.name = FONT_NAME
    chart.legend.font.size = Pt(9.5)
    chart.legend.font.bold = True

    plot = chart.plots[0]
    plot.vary_by_categories = True
    plot.has_data_labels = True
    dl = plot.data_labels
    dl.show_percentage = True
    dl.show_value = False
    dl.show_category_name = False
    dl.font.name = FONT_NAME
    dl.font.size = Pt(9.0)
    dl.font.bold = True
    dl.font.color.rgb = WHITE

    series = chart.series[0]
    for idx, s in enumerate(slices):
        pt = series.points[idx]
        pt.format.fill.solid()
        pt.format.fill.fore_color.rgb = _hex_to_rgb(s.get("color") or "#1D70B8", BLUE_MAIN)
        pt.format.line.color.rgb = WHITE
        pt.format.line.width = Pt(1.5)


def add_er_ic_slide_to_presentation(prs: Presentation, payload: Dict[str, Any]) -> None:
    """Append Slide 3 (Total ER Installed Capacity Table + 2 Native Editable Pie Charts)."""
    blank_layout = prs.slide_layouts[6]
    slide = prs.slides.add_slide(blank_layout)

    bg = slide.background
    bg.fill.solid()
    bg.fill.fore_color.rgb = WHITE

    # ── 1. SHARED HEADER BAND ────────────────────────────────────────────────
    title = str(payload.get("title") or "Eastern Region Installed Capacity - One decade apart")
    _add_textbox(
        slide, 0.28, 0.18, 9.8, 0.62, title,
        font_size=24.5, color=NAVY, bold=True, align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.MIDDLE, word_wrap=False, margin_lr=0.0,
    )
    custom_logo_bytes = _decode_data_url(payload.get("custom_logo_base64"))
    if custom_logo_bytes:
        _fit_picture_in_box(slide, custom_logo_bytes, left=10.85, top=0.14, max_w=2.12, max_h=0.68)
    elif LOGO_PATH.exists():
        _fit_picture_in_box(slide, LOGO_PATH, left=10.85, top=0.14, max_w=2.12, max_h=0.68)

    _add_rect(slide, 0.16, 0.84, 12.66, 0.025, fill_color=ACCENT_ORANGE)
    _add_rect(slide, 0.16, 0.818, 1.18, 0.068, fill_color=ACCENT_GREEN)

    # ── 2. LEFT PANEL (~28% width): ER GENERATION MAP (shifted from Slide 2) ──
    map_left, map_top, map_w, map_h = 0.14, 1.56, 3.68, 4.10
    custom_map_bytes = _decode_data_url(payload.get("custom_map_base64"))
    if custom_map_bytes:
        _fit_picture_in_box(slide, custom_map_bytes, left=map_left, top=map_top, max_w=map_w, max_h=map_h)
    elif ER_MAP_JPG.exists():
        _fit_picture_in_box(slide, ER_MAP_JPG, left=map_left, top=map_top, max_w=map_w, max_h=map_h)

    # ── 3. RIGHT TOP TABLE: TOTAL ER INSTALLED CAPACITY ──────────────────────
    t_left = 4.02
    label_w = 2.75
    base_left = t_left + label_w
    base_w = 1.48
    curr_left = base_left + base_w
    curr_w = 1.56
    growth_left = curr_left + curr_w + 0.22
    growth_w = 2.88
    t_right = growth_left + growth_w

    header_top = 1.00
    header_h = 0.34
    _add_textbox(slide, t_left + 0.08, header_top, label_w, header_h, "Category / Sector", font_size=9.5, color=MUTED_GRAY, bold=True, align=PP_ALIGN.LEFT, word_wrap=False, margin_lr=0.0)
    _add_textbox(slide, base_left, header_top, base_w, header_h, str(payload.get("base_fy_label") or "FY 2016-17"), font_size=8.6, color=MUTED_GRAY, bold=True, align=PP_ALIGN.CENTER, word_wrap=False)
    _add_textbox(slide, curr_left, header_top, curr_w, header_h, str(payload.get("current_fy_label") or "Today"), font_size=8.6, color=NAVY, bold=True, align=PP_ALIGN.CENTER, word_wrap=False)
    _add_textbox(slide, growth_left, header_top, growth_w, header_h, str(payload.get("growth_label") or "Growth (× / %)"), font_size=9.5, color=MUTED_GRAY, bold=True, align=PP_ALIGN.LEFT, word_wrap=False, margin_lr=0.0)
    _add_rect(slide, t_left, header_top + header_h + 0.02, t_right - t_left, 0.015, fill_color=BORDER_SOFT)

    rows: List[Dict[str, Any]] = payload.get("rows") or []
    body_top = header_top + header_h + 0.08
    row_h = 0.34
    row_gap = 0.025
    max_ratio = max([float(r.get("growth_ratio") or 0) for r in rows] + [2.0])
    bar_max_w = 1.52

    for i, r in enumerate(rows):
        y = body_top + i * (row_h + row_gap)
        is_sub = bool(r.get("is_subtotal"))
        is_grand = bool(r.get("is_grand_total"))
        if is_sub or is_grand:
            tint = _hex_to_rgb(r.get("highlight_color") or "", TEAL_TINT if is_grand else ORANGE_TINT)
            _add_rect(slide, t_left, y, t_right - t_left, row_h, fill_color=tint)
        elif r.get("alt_bg"):
            _add_rect(slide, t_left, y, t_right - t_left, row_h, fill_color=ROW_ALT_GRAY)

        _add_textbox(
            slide, t_left + 0.12, y, label_w - 0.12, row_h,
            str(r.get("label") or ""),
            font_size=10.5 if (is_sub or is_grand) else 10.0,
            color=NAVY if (is_sub or is_grand) else SLATE_DARK,
            bold=(is_sub or is_grand),
            align=PP_ALIGN.LEFT, word_wrap=False, margin_lr=0.0,
        )
        _add_textbox(
            slide, base_left, y, base_w, row_h,
            str(r.get("base_value") or "—"),
            font_size=10.0, color=MUTED_GRAY, bold=(is_sub or is_grand), align=PP_ALIGN.CENTER, word_wrap=False,
        )
        val_color = _hex_to_rgb(r.get("bar_color") or "", NAVY)
        _add_textbox(
            slide, curr_left, y, curr_w, row_h,
            str(r.get("current_value") or "—"),
            font_size=10.5, color=val_color, bold=True, align=PP_ALIGN.CENTER, word_wrap=False,
        )

        ratio_val = max(0.0, float(r.get("growth_ratio") or 0))
        bw = max(0.32, min(bar_max_w, bar_max_w * (ratio_val / max_ratio)))
        bar_h = 0.18
        bar_y = y + (row_h - bar_h) / 2.0
        _add_rect(slide, growth_left, bar_y, bw, bar_h, fill_color=val_color, rounded=True, adj=0.18)
        _add_textbox(
            slide, growth_left + bw + 0.10, y, 0.56, row_h,
            str(r.get("growth_label") or ""),
            font_size=9.8, color=VALUE_DARK, bold=True, align=PP_ALIGN.LEFT, word_wrap=False, margin_lr=0.0,
        )
        pct_lbl = str(r.get("growth_pct_label") or "")
        if pct_lbl:
            _add_textbox(
                slide, growth_left + bw + 0.64, y, 1.05, row_h,
                pct_lbl,
                font_size=8.8, color=NEG_RED if r.get("is_negative") else MUTED_GRAY, bold=False, align=PP_ALIGN.LEFT, word_wrap=False, margin_lr=0.0,
            )

        if i + 1 < len(rows):
            _add_rect(slide, t_left, y + row_h + (row_gap / 2.0) - 0.004, t_right - t_left, 0.008, fill_color=DIVIDER_GRAY)

    # ── 4. RIGHT BOTTOM: TWO NATIVE EDITABLE PIE/DOUGHNUT CHARTS ─────────────
    charts_top = body_top + len(rows) * (row_h + row_gap) + 0.16
    chart_h = 2.50
    chart_w = 4.34
    _add_native_pie_chart(
        slide, t_left, charts_top, chart_w, chart_h,
        str(payload.get("category_pie_title") or "Category-Wise Installed Capacity (MW)"),
        payload.get("category_pie") or [],
    )
    _add_native_pie_chart(
        slide, t_left + chart_w + 0.21, charts_top, chart_w, chart_h,
        str(payload.get("sector_pie_title") or "State / ISGS / IPP Mix (MW)"),
        payload.get("sector_pie") or [],
    )

    # ── 4. SHARED FOOTER BAR ─────────────────────────────────────────────────
    footer_label = str(payload.get("footer_label") or "Overview of Eastern Region")
    _add_rect(slide, 0.0, 7.18, 4.92, 0.32, fill_color=FOOTER_NAVY, rounded=True, adj=0.22)
    _add_rect(slide, 0.0, 7.34, 4.92, 0.16, fill_color=FOOTER_NAVY)
    _add_textbox(slide, 0.35, 7.18, 4.22, 0.32, footer_label, font_size=10.5, color=ACCENT_ORANGE, bold=True, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE, word_wrap=False)
    _add_rect(slide, 10.65, 7.455, 2.683, 0.045, fill_color=ACCENT_GREEN)


def generate_er_ic_pptx(payload: Dict[str, Any]) -> io.BytesIO:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    add_er_ic_slide_to_presentation(prs, payload)
    out = io.BytesIO()
    prs.save(out)
    out.seek(0)
    return out


def generate_three_slide_deck_pptx(s1: Dict[str, Any], s2: Dict[str, Any], s3: Dict[str, Any]) -> io.BytesIO:
    """Export Slide 1 + Slide 2 + Slide 3 in one native editable 16:9 PPTX deck."""
    buf1 = generate_decade_comparison_pptx(s1)
    prs = Presentation(buf1)
    add_er_slide_to_presentation(prs, s2)
    add_er_ic_slide_to_presentation(prs, s3)
    out = io.BytesIO()
    prs.save(out)
    out.seek(0)
    return out

