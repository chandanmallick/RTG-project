"""
Slide 4 builder: 'Eastern Region Cross-Border Power Exchange'
- Left: Vibrant colorful ER + Nepal + Bhutan + Bangladesh map card (er_cross_border_colorful.png)
- Right Top: Net Cross-Border Exchange KPI cards (Bangladesh, Bhutan, Nepal) live from rtg_db.psp_data
- Right Middle: Quarterly Cross-Border Schedule Profile (native editable clustered column chart)
- Right Bottom: Tripartite agreement card (Plot 2 avoided as requested)
"""

from __future__ import annotations

import io
from typing import Any, Dict, List, Optional

from pptx import Presentation
from pptx.chart.data import CategoryChartData
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE, XL_LEGEND_POSITION
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Inches, Pt

from services.db_handler import MongoService
from services.ppt_service import (
    ACCENT_GREEN,
    ACCENT_ORANGE,
    BLUE_MAIN,
    DIVIDER_GRAY,
    FONT_NAME,
    FOOTER_NAVY,
    GENERATED_ASSETS_DIR,
    LOGO_PATH,
    MUTED_GRAY,
    NAVY,
    SLATE_DARK,
    TEAL_MAIN,
    WHITE,
    _add_rect,
    _add_textbox,
    _decode_data_url,
    _fit_picture_in_box,
    _fy_bounds,
    _hex_to_rgb,
    generate_decade_comparison_pptx,
)
from services.ppt_service_er import add_er_slide_to_presentation
from services.ppt_service_er_ic import add_er_ic_slide_to_presentation

CB_MAP_PNG = GENERATED_ASSETS_DIR / "er_cross_border_colorful.png"
CARD_BG = RGBColor(0xF8, 0xFA, 0xFC)
KPI_BG = RGBColor(0xF1, 0xF5, 0xF9)

QUARTERS = [
    ("Apr–Jun", (4, 5, 6)),
    ("Jul–Sep", (7, 8, 9)),
    ("Oct–Dec", (10, 11, 12)),
    ("Jan–Mar", (1, 2, 3)),
]


def _get_cb_default_map_path():
    return CB_MAP_PNG if CB_MAP_PNG.exists() else None


def fetch_cross_border_slide_data(current_fy: str = "2025-26") -> Dict[str, Any]:
    """
    Pull live cross-border (Bangladesh, Bhutan, Nepal) Scheduled_EX totals & quarterly
    Injection (+)/Drawl (-) profiles from rtg_db.psp_data.pspTransnationalExchangeState.
    """
    c_fy_clean = str(current_fy or "2025-26").upper().replace("FY", "").strip()
    start, end = _fy_bounds(c_fy_clean)

    mongo = MongoService()
    col = mongo.db["psp_data"]
    docs = list(
        col.find(
            {
                "date": {"$gte": start, "$lte": end},
                "pspTransnationalExchangeState": {"$exists": True, "$ne": []},
            },
            {
                "_id": 0,
                "date": 1,
                "pspTransnationalExchangeState.STATE_NAME": 1,
                "pspTransnationalExchangeState.Scheduled_EX": 1,
            },
        )
    )

    net_mu = {"BANGLADESH": 0.0, "BHUTAN": 0.0, "NEPAL": 0.0}
    q_data: Dict[str, Dict[str, float]] = {
        q_lbl: {
            "nepal_inj": 0.0, "nepal_drawl": 0.0,
            "bhutan_inj": 0.0, "bhutan_drawl": 0.0,
            "bd_inj": 0.0, "bd_drawl": 0.0,
        }
        for q_lbl, _ in QUARTERS
    }

    for d in docs:
        dt = str(d.get("date") or "")[:10]
        if len(dt) < 7:
            continue
        mo = int(dt[5:7])
        q_lbl = next((ql for ql, ms in QUARTERS if mo in ms), "Apr–Jun")
        for row in (d.get("pspTransnationalExchangeState") or []):
            name = str(row.get("STATE_NAME") or "").strip().upper()
            val = row.get("Scheduled_EX")
            if val is None:
                continue
            try:
                fval = float(val)
            except (TypeError, ValueError):
                continue

            if "BANGLADESH" in name:
                net_mu["BANGLADESH"] += fval
                if fval >= 0:
                    q_data[q_lbl]["bd_inj"] += fval
                else:
                    q_data[q_lbl]["bd_drawl"] += fval
            elif "BHUTAN" in name:
                net_mu["BHUTAN"] += fval
                if fval >= 0:
                    q_data[q_lbl]["bhutan_inj"] += fval
                else:
                    q_data[q_lbl]["bhutan_drawl"] += fval
            elif "NEPAL" in name:
                net_mu["NEPAL"] += fval
                if fval >= 0:
                    q_data[q_lbl]["nepal_inj"] += fval
                else:
                    q_data[q_lbl]["nepal_drawl"] += fval

    def _kpi(name: str, val: float, color: str) -> Dict[str, Any]:
        direction = "EXPORT" if val < 0 else "IMPORT"
        return {
            "country": name,
            "value_mu": round(abs(val)),
            "value_label": f"{round(abs(val)):,} MU",
            "direction": direction,
            "color": color,
        }

    kpis = [
        _kpi("BANGLADESH", net_mu["BANGLADESH"], "#1D4ED8"),
        _kpi("BHUTAN", net_mu["BHUTAN"], "#059669"),
        _kpi("NEPAL", net_mu["NEPAL"], "#D97706"),
    ]

    quarterly = []
    for q_lbl, _ in QUARTERS:
        qd = q_data[q_lbl]
        quarterly.append({
            "quarter": q_lbl,
            "nepal_inj": round(qd["nepal_inj"], 1),
            "nepal_drawl": round(qd["nepal_drawl"], 1),
            "bhutan_inj": round(qd["bhutan_inj"], 1),
            "bhutan_drawl": round(qd["bhutan_drawl"], 1),
            "bd_drawl": round(qd["bd_drawl"], 1),
        })

    return {
        "title": "Eastern Region Cross-Border Power Exchange",
        "subtitle": f"FY {c_fy_clean} cross-border schedules and Nepal–Bangladesh transaction",
        "map_card_title": "Eastern Region and neighbouring countries",
        "kpi_section_title": "NET CROSS-BORDER EXCHANGE",
        "chart_title": "CROSS-BORDER SCHEDULE PROFILE WITH EASTERN REGION",
        "agreement_title": "Tripartite agreement",
        "agreement_line_1": "Signed on 3 October 2024 for 40 MW of power exports from Nepal to Bangladesh through India.",
        "agreement_line_2": "ERLDC facilitated scheduling from 15 November 2024. The approval runs through 2 October 2029.",
        "footer_label": "Overview of Eastern Region",
        "kpis": kpis,
        "quarterly": quarterly,
        "meta": {
            "fy": c_fy_clean,
            "days": len(docs),
            "source": "rtg_db.psp_data.pspTransnationalExchangeState",
        },
    }


def add_cross_border_slide_to_presentation(prs: Presentation, payload: Dict[str, Any]) -> None:
    """Append Slide 4 (Cross-Border Power Exchange — no Plot 2) to an existing Presentation."""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    slide.background.fill.solid()
    slide.background.fill.fore_color.rgb = WHITE

    # ── 1. HEADER BAND ───────────────────────────────────────────────────────
    _add_textbox(
        slide, 0.28, 0.14, 9.8, 0.48,
        str(payload.get("title") or "Eastern Region Cross-Border Power Exchange"),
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

    # ── 2. LEFT PANEL (~34% width): COLORFUL NEIGHBOURING COUNTRIES MAP CARD ─
    l_left, l_top, l_w, l_h = 0.22, 1.04, 4.42, 5.88
    _add_rect(slide, l_left, l_top, l_w, l_h, fill_color=WHITE, line_color=DIVIDER_GRAY, line_width_pt=1.0, rounded=True, adj=0.03)
    _add_rect(slide, l_left, l_top, l_w, 0.44, fill_color=FOOTER_NAVY, rounded=False)
    _add_textbox(
        slide, l_left + 0.14, l_top + 0.02, l_w - 0.28, 0.40,
        str(payload.get("map_card_title") or "Eastern Region and neighbouring countries"),
        font_size=12.0, color=WHITE, bold=True, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE, word_wrap=False,
    )

    custom_map_bytes = _decode_data_url(payload.get("custom_map_base64"))
    if custom_map_bytes:
        _fit_picture_in_box(slide, custom_map_bytes, left=l_left + 0.16, top=l_top + 0.56, max_w=l_w - 0.32, max_h=l_h - 0.72)
    elif CB_MAP_PNG.exists():
        _fit_picture_in_box(slide, CB_MAP_PNG, left=l_left + 0.16, top=l_top + 0.56, max_w=l_w - 0.32, max_h=l_h - 0.72)

    # ── 3. RIGHT PANEL: KPI CARDS + MAIN CHART + TRIPARTITE CARD ─────────────
    r_left, r_w = 4.90, 8.16

    # 3a. Top KPI Strip
    _add_rect(slide, r_left, 1.04, r_w, 1.24, fill_color=WHITE, line_color=DIVIDER_GRAY, line_width_pt=0.9, rounded=True, adj=0.05)
    _add_textbox(
        slide, r_left + 0.18, 1.10, r_w - 0.36, 0.24,
        str(payload.get("kpi_section_title") or "NET CROSS-BORDER EXCHANGE"),
        font_size=10.0, color=NAVY, bold=True, align=PP_ALIGN.LEFT, word_wrap=False, margin_lr=0.0,
    )

    kpis = payload.get("kpis") or []
    n_k = max(len(kpis), 1)
    k_gap = 0.18
    k_w = (r_w - 0.36 - k_gap * (n_k - 1)) / n_k
    for i, k in enumerate(kpis):
        kx = r_left + 0.18 + i * (k_w + k_gap)
        ky, kh = 1.40, 0.72
        accent = _hex_to_rgb(k.get("color") or "#1D70B8", BLUE_MAIN)
        _add_rect(slide, kx, ky, k_w, kh, fill_color=KPI_BG, line_color=DIVIDER_GRAY, line_width_pt=0.6, rounded=True, adj=0.10)
        _add_rect(slide, kx, ky, 0.08, kh, fill_color=accent, rounded=False)
        _add_textbox(slide, kx + 0.18, ky + 0.08, k_w - 0.28, 0.22, str(k.get("country") or ""), font_size=9.0, color=MUTED_GRAY, bold=True, word_wrap=False, margin_lr=0.0)
        _add_textbox(slide, kx + 0.18, ky + 0.30, k_w * 0.62, 0.34, str(k.get("value_label") or "0 MU"), font_size=16.5, color=NAVY, bold=True, word_wrap=False, margin_lr=0.0)
        _add_textbox(slide, kx + k_w * 0.66, ky + 0.34, k_w * 0.28, 0.26, str(k.get("direction") or ""), font_size=8.8, color=accent, bold=True, align=PP_ALIGN.RIGHT, word_wrap=False, margin_lr=0.0)

    # 3b. Middle Expanded Main Chart (Cross-Border Schedule Profile)
    c_top, c_h = 2.46, 2.94
    _add_rect(slide, r_left, c_top, r_w, c_h, fill_color=WHITE, line_color=DIVIDER_GRAY, line_width_pt=0.9, rounded=True, adj=0.03)
    _add_textbox(
        slide, r_left + 0.18, c_top + 0.08, r_w - 0.36, 0.28,
        str(payload.get("chart_title") or "CROSS-BORDER SCHEDULE PROFILE WITH EASTERN REGION"),
        font_size=10.5, color=NAVY, bold=True, align=PP_ALIGN.CENTER, word_wrap=False,
    )

    quarterly = payload.get("quarterly") or []
    if quarterly:
        cd = CategoryChartData()
        cd.categories = [str(q.get("quarter") or "") for q in quarterly]
        cd.add_series("Nepal Inj (+)", [float(q.get("nepal_inj") or 0) for q in quarterly])
        cd.add_series("Nepal Drawl (-)", [float(q.get("nepal_drawl") or 0) for q in quarterly])
        cd.add_series("Bhutan Inj (+)", [float(q.get("bhutan_inj") or 0) for q in quarterly])
        cd.add_series("Bhutan Drawl (-)", [float(q.get("bhutan_drawl") or 0) for q in quarterly])
        cd.add_series("Bangladesh Export (-)", [float(q.get("bd_drawl") or 0) for q in quarterly])

        gf = slide.shapes.add_chart(
            XL_CHART_TYPE.COLUMN_CLUSTERED,
            Inches(r_left + 0.16), Inches(c_top + 0.36), Inches(r_w - 0.32), Inches(c_h - 0.46), cd,
        )
        ch = gf.chart
        ch.has_title = False
        ch.has_legend = True
        ch.legend.position = XL_LEGEND_POSITION.RIGHT
        ch.legend.include_in_layout = False
        ch.legend.font.name = FONT_NAME
        ch.legend.font.size = Pt(8.5)
        ch.legend.font.bold = True

        series_colors = [
            RGBColor(0xF5, 0x9E, 0x0B),  # Nepal Inj (Amber)
            RGBColor(0xB4, 0x53, 0x09),  # Nepal Drawl (Dark Amber)
            RGBColor(0x10, 0xB9, 0x81),  # Bhutan Inj (Emerald)
            RGBColor(0x04, 0x78, 0x57),  # Bhutan Drawl (Dark Emerald)
            RGBColor(0x25, 0x63, 0xEB),  # Bangladesh Export (Royal Blue)
        ]
        for s_idx, col in enumerate(series_colors):
            ch.series[s_idx].format.fill.solid()
            ch.series[s_idx].format.fill.fore_color.rgb = col

        ch.value_axis.has_major_gridlines = True
        ch.value_axis.major_gridlines.format.line.color.rgb = DIVIDER_GRAY
        ch.value_axis.tick_labels.font.size = Pt(8.0)
        ch.category_axis.tick_labels.font.size = Pt(9.0)
        ch.category_axis.tick_labels.font.bold = True

    # 3c. Bottom Full-Width Tripartite Agreement Card (no Plot 2)
    a_top, a_h = 5.56, 1.36
    _add_rect(slide, r_left, a_top, r_w, a_h, fill_color=CARD_BG, line_color=DIVIDER_GRAY, line_width_pt=0.9, rounded=True, adj=0.04)
    _add_rect(slide, r_left, a_top, r_w, 0.40, fill_color=TEAL_MAIN, rounded=False)
    _add_textbox(
        slide, r_left + 0.22, a_top + 0.02, r_w - 0.44, 0.36,
        str(payload.get("agreement_title") or "Tripartite agreement"),
        font_size=12.5, color=WHITE, bold=True, align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.MIDDLE, word_wrap=False, margin_lr=0.0,
    )
    _add_rect(slide, r_left + 0.22, a_top + 0.56, 0.06, 0.56, fill_color=TEAL_MAIN)
    _add_textbox(
        slide, r_left + 0.40, a_top + 0.52, r_w * 0.44, 0.64,
        str(payload.get("agreement_line_1") or ""),
        font_size=10.5, color=SLATE_DARK, bold=False, align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.MIDDLE, word_wrap=True,
    )
    _add_rect(slide, r_left + r_w * 0.50, a_top + 0.56, 0.06, 0.56, fill_color=BLUE_MAIN)
    _add_textbox(
        slide, r_left + r_w * 0.50 + 0.18, a_top + 0.52, r_w * 0.44, 0.64,
        str(payload.get("agreement_line_2") or ""),
        font_size=10.5, color=SLATE_DARK, bold=False, align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.MIDDLE, word_wrap=True,
    )

    # ── 4. SHARED FOOTER BAR ─────────────────────────────────────────────────
    _add_rect(slide, 0.0, 7.18, 4.92, 0.32, fill_color=FOOTER_NAVY, rounded=True, adj=0.22)
    _add_rect(slide, 0.0, 7.34, 4.92, 0.16, fill_color=FOOTER_NAVY)
    _add_textbox(slide, 0.35, 7.18, 4.22, 0.32, str(payload.get("footer_label") or "Overview of Eastern Region"), font_size=10.5, color=ACCENT_ORANGE, bold=True, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE, word_wrap=False)
    _add_rect(slide, 10.65, 7.455, 2.683, 0.045, fill_color=ACCENT_GREEN)


def generate_cb_pptx(payload: Dict[str, Any]) -> io.BytesIO:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    add_cross_border_slide_to_presentation(prs, payload)
    out = io.BytesIO()
    prs.save(out)
    out.seek(0)
    return out


def generate_four_slide_deck_pptx(s1, s2, s3, s4) -> io.BytesIO:
    buf1 = generate_decade_comparison_pptx(s1)
    prs = Presentation(buf1)
    add_er_slide_to_presentation(prs, s2)
    add_er_ic_slide_to_presentation(prs, s3)
    add_cross_border_slide_to_presentation(prs, s4)
    out = io.BytesIO()
    prs.save(out)
    out.seek(0)
    return out

