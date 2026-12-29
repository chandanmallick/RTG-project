"""
Slide 2 builder: 'Eastern Region Grid - One decade apart'
Reuses shared drawing primitives from ppt_service.py so both slides share
exact header, accent bar, logo, typography, and footer styling.
"""

from __future__ import annotations

import io
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

from pptx import Presentation
from pptx.chart.data import CategoryChartData
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE, XL_LEGEND_POSITION
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Inches, Pt

from services.db_handler import MongoService
from services.psp_historical_service import load_psp_historical_overrides
from services.ppt_service import (
    ACCENT_GREEN,
    ACCENT_ORANGE,
    BLUE_BAR,
    BLUE_MAIN,
    BLUE_TINT,
    BORDER_SOFT,
    DIVIDER_GRAY,
    FONT_NAME,
    FOOTER_NAVY,
    GENERATED_ASSETS_DIR,
    LOGO_PATH,
    MUTED_GRAY,
    NAVY,
    ORANGE_MAIN,
    ORANGE_TINT,
    SLATE_DARK,
    VALUE_DARK,
    WHITE,
    _add_rect,
    _add_textbox,
    _decode_data_url,
    _fit_picture_in_box,
    _fy_bounds,
    _hex_to_rgb,
    _set_text_vertical_up,
    generate_decade_comparison_pptx,
)

ER_MAP_JPG = GENERATED_ASSETS_DIR / "er_generation_map.jpg"
ROW_ALT_GRAY = RGBColor(0xF8, 0xFA, 0xFC)   # #F8FAFC — subtle alternating row
NEG_RED = RGBColor(0xB9, 0x1C, 0x1C)        # #B91C1C — negative % delta


def _make_er_row(
    row_id: str,
    category: str,
    label: str,
    base_val: float,
    curr_val: float,
    unit: str,
    decimals: int = 0,
    is_region: bool = False,
    alt_bg: bool = False,
    bar_color: str = "#2B78C5",
    highlight_color: str = "#E8F2FC",
) -> Dict[str, Any]:
    ratio = (curr_val / base_val) if base_val > 0 else 1.0
    pct = ((curr_val - base_val) / base_val * 100.0) if base_val > 0 else 0.0
    sign = "+" if pct >= 0 else ""

    def _fmt(v: float) -> str:
        if decimals > 0:
            return f"{v:,.{decimals}f} {unit}"
        return f"{round(v):,} {unit}"

    return {
        "id": row_id,
        "category": category,
        "label": label,
        "base_value": _fmt(base_val),
        "current_value": _fmt(curr_val),
        "growth_ratio": round(ratio, 3),
        "growth_label": f"×{ratio:.1f}",
        "growth_pct_label": f"({sign}{pct:.1f}%)",
        "is_negative": pct < 0,
        "is_region": is_region,
        "alt_bg": alt_bg,
        "bar_kind": "ratio",
        "bar_color": bar_color,
        "highlight": is_region,
        "highlight_color": highlight_color,
    }


# Exact FY 2016-17 baseline (prior to psp_data 2020-01-01 coverage)
FY_2016_17_ER_BASELINE = {
    "peak": {
        "ER": 19773.0,
        "BIHAR": 3799.0,
        "DVC": 3454.0,
        "JHARKHAND": 2389.0,
        "ODISHA": 4981.0,
        "SIKKIM": 146.0,
        "WEST BENGAL": 8397.0,
    },
    "energy": {
        "ER": 409.04,
        "BIHAR": 77.03,
        "DVC": 92.18,
        "JHARKHAND": 25.54,
        "ODISHA": 90.92,
        "SIKKIM": 2.54,
        "WEST BENGAL": 171.56,
    },
}

_STATE_ALIAS = {
    "REGION": "ER",
    "ER": "ER",
    "EASTERN REGION": "ER",
    "BIHAR": "BIHAR",
    "DVC": "DVC",
    "JHARKHAND": "JHARKHAND",
    "ORISSA": "ODISHA",
    "ODISHA": "ODISHA",
    "SIKKIM": "SIKKIM",
    "WEST BENGAL": "WEST BENGAL",
}


def _query_er_fy_from_psp(fy_label: str) -> Dict[str, Any]:
    """Query live ER & constituent Peak Demand (MW) and Max Daily Energy (MU) from rtg_db.psp_data."""
    start, end = _fy_bounds(fy_label)
    cleaned_fy = str(fy_label or "").upper().replace("FY", "").strip()

    mongo = MongoService()
    col = mongo.db["psp_data"]
    docs = list(
        col.find(
            {
                "date": {"$gte": start, "$lte": end},
                "$or": [
                    {"pspstatedemandrequirement": {"$exists": True, "$ne": []}},
                    {"pspstateloaddetailsER": {"$exists": True, "$ne": []}},
                ],
            },
            {
                "_id": 0,
                "date": 1,
                "pspstatedemandrequirement.STATE_NAME": 1,
                "pspstatedemandrequirement.MAX_DEMAND": 1,
                "pspstateloaddetailsER.STATE_NAME": 1,
                "pspstateloaddetailsER.CONSUMPTION": 1,
            },
        )
    )

    demand_overrides, energy_overrides = load_psp_historical_overrides(start, end)
    if not docs and not demand_overrides and not energy_overrides:
        if cleaned_fy == "2016-17":
            return {
                "peak": dict(FY_2016_17_ER_BASELINE["peak"]),
                "energy": dict(FY_2016_17_ER_BASELINE["energy"]),
                "days": 365,
                "source": "verified_fy_2016_17_baseline",
                "latest_date": "2017-03-31",
            }
        return {"peak": {}, "energy": {}, "days": 0, "source": "no_data", "latest_date": None}

    # Build day-by-day maps from psp_data, then overwrite with psp_historical where present
    daily_peaks: Dict[str, Dict[str, float]] = {}
    daily_energies: Dict[str, Dict[str, float]] = {}
    all_dates = set()
    latest_date = None

    for d in docs:
        dt = str(d.get("date") or "")[:10]
        if not dt:
            continue
        all_dates.add(dt)
        if not latest_date or dt > latest_date:
            latest_date = dt

        dp = daily_peaks.setdefault(dt, {})
        for row in (d.get("pspstatedemandrequirement") or []):
            key = _STATE_ALIAS.get(str(row.get("STATE_NAME") or "").strip().upper())
            if not key:
                continue
            val = row.get("MAX_DEMAND")
            if val is None:
                continue
            try:
                fval = float(val)
            except (TypeError, ValueError):
                continue
            if fval > dp.get(key, 0.0):
                dp[key] = fval

        de = daily_energies.setdefault(dt, {})
        day_total_energy = 0.0
        for row in (d.get("pspstateloaddetailsER") or []):
            raw_name = str(row.get("STATE_NAME") or "").strip().upper()
            val = row.get("CONSUMPTION")
            if val is None:
                continue
            try:
                fval = float(val)
            except (TypeError, ValueError):
                continue
            day_total_energy += fval
            key = _STATE_ALIAS.get(raw_name)
            if key and key != "ER" and fval > de.get(key, 0.0):
                de[key] = fval
        if day_total_energy > de.get("ER", 0.0):
            de["ER"] = round(day_total_energy, 2)

    # Replace daily values with rtg_db.psp_historical wherever available
    hist_replaced_days = 0
    for dt in sorted(set(demand_overrides.keys()) | set(energy_overrides.keys())):
        all_dates.add(dt)
        hist_replaced_days += 1
        if not latest_date or dt > latest_date:
            latest_date = dt
        if dt in demand_overrides:
            daily_peaks.setdefault(dt, {}).update(demand_overrides[dt])
        if dt in energy_overrides:
            daily_energies.setdefault(dt, {}).update(energy_overrides[dt])

    peaks: Dict[str, float] = {}
    energies: Dict[str, float] = {}
    for dp in daily_peaks.values():
        for k, v in dp.items():
            if v > peaks.get(k, 0.0):
                peaks[k] = v
    for de in daily_energies.values():
        for k, v in de.items():
            if v > energies.get(k, 0.0):
                energies[k] = round(v, 2) if k == "ER" else v

    return {
        "peak": peaks,
        "energy": energies,
        "days": len(all_dates),
        "hist_override_days": hist_replaced_days,
        "source": "psp_data+psp_historical" if hist_replaced_days else "psp_data_live",
        "latest_date": latest_date,
    }


_FY_MONTHS = [
    (4, "Apr"), (5, "May"), (6, "Jun"), (7, "Jul"), (8, "Aug"), (9, "Sep"),
    (10, "Oct"), (11, "Nov"), (12, "Dec"), (1, "Jan"), (2, "Feb"), (3, "Mar"),
]


def _query_er_left_plots(current_fy: str, demand_years: int = 7) -> Dict[str, Any]:
    """
    Query rtg_db.psp_data for Slide 2's 2 wider left-side plots:
      1. Last N Financial Years ER Max Demand (MW) & YoY Growth (%) — default 7 years
      2. Daily ER Energy (MU/day) across the FY (Apr 01 -> Mar 31): Current FY vs Last FY
    """
    demand_years = max(3, min(12, int(demand_years or 7)))
    c_fy_clean = str(current_fy or "2026-27").upper().replace("FY", "").strip()
    end_start_yr = int(c_fy_clean.split("-")[0])

    # Need N+1 FYs to compute YoY % growth for the earliest displayed FY
    fy_years = list(range(end_start_yr - demand_years, end_start_yr + 1))
    overall_start = f"{fy_years[0]}-04-01"
    overall_end = f"{fy_years[-1] + 1}-03-31"

    mongo = MongoService()
    col = mongo.db["psp_data"]
    docs = list(
        col.find(
            {
                "date": {"$gte": overall_start, "$lte": overall_end},
                "$or": [
                    {"pspstatedemandrequirement": {"$exists": True, "$ne": []}},
                    {"pspstateloaddetailsER": {"$exists": True, "$ne": []}},
                ],
            },
            {
                "_id": 0,
                "date": 1,
                "pspstatedemandrequirement.STATE_NAME": 1,
                "pspstatedemandrequirement.MAX_DEMAND": 1,
                "pspstateloaddetailsER.CONSUMPTION": 1,
            },
        )
    )

    demand_overrides, energy_overrides = load_psp_historical_overrides(overall_start, overall_end)

    daily_er_mw: Dict[str, float] = {}
    daily_er_eng: Dict[str, float] = {}

    for d in docs:
        dt = str(d.get("date") or "")[:10]
        if len(dt) < 10:
            continue

        for row in (d.get("pspstatedemandrequirement") or []):
            sname = str(row.get("STATE_NAME") or "").strip().upper()
            if sname in ("REGION", "ER", "EASTERN REGION"):
                val = row.get("MAX_DEMAND")
                if val is not None:
                    fval = float(val)
                    # Guard against corrupt source outliers (e.g. 2020-02-15 = 61,105 MW typo)
                    if 0 < fval <= 45000:
                        daily_er_mw[dt] = fval

        day_eng = 0.0
        has_eng = False
        for row in (d.get("pspstateloaddetailsER") or []):
            val = row.get("CONSUMPTION")
            if val is not None:
                day_eng += float(val)
                has_eng = True
        if has_eng:
            daily_er_eng[dt] = day_eng

    # Overlay/replace with corrected rtg_db.psp_historical values
    for dt, dmap in demand_overrides.items():
        if "ER" in dmap and 0 < dmap["ER"] <= 45000:
            daily_er_mw[dt] = dmap["ER"]
    for dt, emap in energy_overrides.items():
        if "ER" in emap and emap["ER"] > 0:
            daily_er_eng[dt] = emap["ER"]

    fy_max_demand: Dict[int, float] = {}
    daily_energy: Dict[Tuple[int, str], float] = {}
    daily_demand_mw: Dict[Tuple[int, str], float] = {}

    for dt, fval in daily_er_mw.items():
        yr, mo = int(dt[0:4]), int(dt[5:7])
        fy_yr = yr if mo >= 4 else yr - 1
        if fval > fy_max_demand.get(fy_yr, 0.0):
            fy_max_demand[fy_yr] = fval
        if fy_yr == end_start_yr:
            daily_demand_mw[(fy_yr, dt[5:10])] = round(fval)

    for dt, day_eng in daily_er_eng.items():
        yr, mo = int(dt[0:4]), int(dt[5:7])
        fy_yr = yr if mo >= 4 else yr - 1
        if fy_yr in (end_start_yr, end_start_yr - 1):
            daily_energy[(fy_yr, dt[5:10])] = round(day_eng, 2)

    demand_series: List[Dict[str, Any]] = []
    for y in range(end_start_yr - demand_years + 1, end_start_yr + 1):
        curr_mw = round(fy_max_demand.get(y, 0.0))
        prev_mw = round(fy_max_demand.get(y - 1, 0.0))
        if curr_mw <= 0:
            continue
        # Only compute YoY % when previous FY has full/comparable coverage (skip partial FY 2019-20)
        has_valid_prev = prev_mw > 0 and (y - 1) >= 2020
        growth = round(((curr_mw - prev_mw) / prev_mw) * 100.0, 1) if has_valid_prev else 0.0
        demand_series.append({
            "fy": f"{str(y)[-2:]}-{str(y + 1)[-2:]}",
            "fy_full": f"FY {y}-{str(y + 1)[-2:]}",
            "max_demand_mw": curr_mw,
            "growth_pct": growth,
        })

    # Build ordered daily calendar across a Financial Year (Apr 01 -> Mar 31)
    from datetime import date, timedelta
    month_names = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    energy_pattern: List[Dict[str, Any]] = []
    cur_dt = date(2024, 4, 1)  # 2024-04-01..2025-03-31 covers all 365 days cleanly
    end_dt = date(2025, 3, 31)
    while cur_dt <= end_dt:
        mmdd = cur_dt.strftime("%m-%d")
        label = f"{cur_dt.day} {month_names[cur_dt.month]}"
        c_val = daily_energy.get((end_start_yr, mmdd))
        l_val = daily_energy.get((end_start_yr - 1, mmdd))
        c_dem = daily_demand_mw.get((end_start_yr, mmdd))
        if c_val is not None or c_dem is not None:
            energy_pattern.append({
                "month": label,
                "mmdd": mmdd,
                "current_fy_mu": c_val,
                "last_fy_mu": l_val,
                "current_fy_demand_mw": c_dem,
            })
        cur_dt += timedelta(days=1)

    return {
        "demand_5y": demand_series,
        "energy_pattern": energy_pattern,
        "demand_years": demand_years,
        "current_fy_short": f"FY {str(end_start_yr)[-2:]}-{str(end_start_yr + 1)[-2:]}",
        "last_fy_short": f"FY {str(end_start_yr - 1)[-2:]}-{str(end_start_yr)[-2:]}",
    }


def fetch_er_decade_comparison_data(
    base_fy: str = "2016-17",
    current_fy: str = "2026-27",
    demand_years: int = 7,
) -> Dict[str, Any]:
    """
    Live Eastern Region & State-wise Peak Demand (MW) and Max Daily Energy (MU)
    comparison + 2 live left-panel analytical plots powered by rtg_db.psp_data.
    """
    base_data = _query_er_fy_from_psp(base_fy)
    curr_data = _query_er_fy_from_psp(current_fy)
    plots = _query_er_left_plots(current_fy, demand_years=demand_years)

    b_peak = base_data["peak"]
    c_peak = curr_data["peak"]
    b_eng = base_data["energy"]
    c_eng = curr_data["energy"]

    peak_specs = [
        ("er_peak_region", "ER (Region)", "ER", True, False),
        ("er_peak_bihar", "Bihar", "BIHAR", False, False),
        ("er_peak_dvc", "DVC", "DVC", False, True),
        ("er_peak_jharkhand", "Jharkhand*", "JHARKHAND", False, False),
        ("er_peak_odisha", "Odisha", "ODISHA", False, True),
        ("er_peak_sikkim", "Sikkim", "SIKKIM", False, False),
        ("er_peak_wb", "West Bengal", "WEST BENGAL", False, True),
    ]
    eng_specs = [
        ("er_eng_region", "ER (Region)", "ER", True, False),
        ("er_eng_bihar", "Bihar", "BIHAR", False, False),
        ("er_eng_dvc", "DVC†", "DVC", False, True),
        ("er_eng_jharkhand", "Jharkhand", "JHARKHAND", False, False),
        ("er_eng_odisha", "Odisha", "ODISHA", False, True),
        ("er_eng_sikkim", "Sikkim", "SIKKIM", False, False),
        ("er_eng_wb", "West Bengal", "WEST BENGAL", False, True),
    ]

    rows: List[Dict[str, Any]] = []
    for rid, lbl, key, is_reg, alt in peak_specs:
        rows.append(
            _make_er_row(
                rid, "PEAK DEMAND (MW)", lbl,
                b_peak.get(key, 0.0), c_peak.get(key, 0.0),
                "MW", 0, is_region=is_reg, alt_bg=alt,
                bar_color="#2B78C5", highlight_color="#E8F2FC",
            )
        )
    for rid, lbl, key, is_reg, alt in eng_specs:
        rows.append(
            _make_er_row(
                rid, "MAX DAILY ENERGY", lbl,
                b_eng.get(key, 0.0), c_eng.get(key, 0.0),
                "MU", 2, is_region=is_reg, alt_bg=alt,
                bar_color="#E86A24", highlight_color="#FDECE4",
            )
        )

    c_fy_short = current_fy.upper().replace("FY", "").strip()
    is_latest = c_fy_short == "2026-27"
    curr_header = f"Today (FY {c_fy_short})" if is_latest else f"FY {c_fy_short}"

    return {
        "title": "Eastern Region Grid - One decade apart",
        "constituent_header": "Constituent",
        "base_fy_label": f"FY {base_fy.upper().replace('FY', '').strip()}",
        "current_fy_label": curr_header,
        "growth_label": "Growth (× / %)",
        "footer_label": "Overview of Eastern Region",
        "meta": {
            "base_days": base_data["days"],
            "base_source": base_data["source"],
            "base_latest_date": base_data["latest_date"],
            "current_days": curr_data["days"],
            "current_source": curr_data["source"],
            "current_latest_date": curr_data["latest_date"],
        },
        "demand_5y": plots["demand_5y"],
        "energy_pattern": plots["energy_pattern"],
        "demand_years": plots["demand_years"],
        "current_fy_short": plots["current_fy_short"],
        "last_fy_short": plots["last_fy_short"],
        "rows": rows,
    }


def _get_er_default_map_path() -> Optional[Path]:
    return ER_MAP_JPG if ER_MAP_JPG.exists() else None


def add_er_slide_to_presentation(prs: Presentation, payload: Dict[str, Any]) -> None:
    """Append Slide 2 ('Eastern Region Grid - One decade apart') to an existing Presentation."""
    blank_layout = prs.slide_layouts[6]
    slide = prs.slides.add_slide(blank_layout)

    bg = slide.background
    bg.fill.solid()
    bg.fill.fore_color.rgb = WHITE

    # ── 1. SHARED HEADER BAND ────────────────────────────────────────────────
    title = str(payload.get("title") or "Eastern Region Grid - One decade apart")
    _add_textbox(
        slide,
        left=0.28,
        top=0.18,
        width=9.8,
        height=0.62,
        text=title,
        font_size=27,
        color=NAVY,
        bold=True,
        align=PP_ALIGN.LEFT,
        valign=MSO_ANCHOR.MIDDLE,
        word_wrap=False,
        margin_lr=0.0,
    )

    custom_logo_bytes = _decode_data_url(payload.get("custom_logo_base64"))
    if custom_logo_bytes:
        _fit_picture_in_box(slide, custom_logo_bytes, left=10.85, top=0.14, max_w=2.12, max_h=0.68)
    elif LOGO_PATH.exists():
        _fit_picture_in_box(slide, LOGO_PATH, left=10.85, top=0.14, max_w=2.12, max_h=0.68)

    # Accent divider: orange full-width rule + green left anchor
    _add_rect(slide, left=0.16, top=0.84, width=12.66, height=0.025, fill_color=ACCENT_ORANGE)
    _add_rect(slide, left=0.16, top=0.818, width=1.18, height=0.068, fill_color=ACCENT_GREEN)

    # ── 2. LEFT PANEL (~41% width, WIDER): 2 NATIVE EDITABLE CHARTS ──────────
    p_left, p_w = 0.22, 5.10
    # Plot 1: Last N Years ER Max Demand (MW) with YoY Growth % labels
    p1_top, p1_h = 1.00, 2.86
    d5 = payload.get("demand_5y") or []
    n_yrs = len(d5) or int(payload.get("demand_years") or 7)
    _add_rect(slide, p_left, p1_top, p_w, p1_h, fill_color=ROW_ALT_GRAY, line_color=DIVIDER_GRAY, line_width_pt=0.75, rounded=True, adj=0.04)
    _add_textbox(slide, p_left + 0.12, p1_top + 0.06, p_w - 0.24, 0.26, f"Last {n_yrs} Yr ER Max Demand (MW & YoY %)", font_size=10.0, color=NAVY, bold=True, align=PP_ALIGN.CENTER, word_wrap=False)

    if d5:
        cd1 = CategoryChartData()
        cd1.categories = [f"{r.get('fy', '')}\n({r.get('growth_pct', 0):+.1f}%)" for r in d5]
        cd1.add_series("Max Demand (MW)", [float(r.get("max_demand_mw") or 0) for r in d5])
        gf1 = slide.shapes.add_chart(XL_CHART_TYPE.COLUMN_CLUSTERED, Inches(p_left + 0.08), Inches(p1_top + 0.32), Inches(p_w - 0.16), Inches(p1_h - 0.40), cd1)
        ch1 = gf1.chart
        ch1.has_title = False
        ch1.has_legend = False
        ch1.plots[0].gap_width = 65
        ch1.series[0].format.fill.solid()
        ch1.series[0].format.fill.fore_color.rgb = BLUE_MAIN
        ch1.series[0].has_data_labels = True
        ch1.series[0].data_labels.font.name = FONT_NAME
        ch1.series[0].data_labels.font.size = Pt(7.5)
        ch1.series[0].data_labels.font.bold = True
        ch1.series[0].data_labels.font.color.rgb = NAVY
        ch1.value_axis.has_major_gridlines = True
        ch1.value_axis.major_gridlines.format.line.color.rgb = DIVIDER_GRAY
        ch1.value_axis.tick_labels.font.size = Pt(7.5)
        ch1.category_axis.tick_labels.font.size = Pt(7.2)
        ch1.category_axis.tick_labels.font.bold = True

    # Plot 2: ER Daily Energy Consumption (MU) vs Daily Maximum Demand met (MW) — 2 Axes
    p2_top, p2_h = 4.00, 2.94
    _add_rect(slide, p_left, p2_top, p_w, p2_h, fill_color=ROW_ALT_GRAY, line_color=DIVIDER_GRAY, line_width_pt=0.75, rounded=True, adj=0.04)
    c_lbl = str(payload.get("current_fy_short") or "This FY")
    _add_textbox(slide, p_left + 0.12, p2_top + 0.06, p_w - 0.24, 0.26, f"ER Daily Energy Consumption Vs Daily Maximum Demand met ({c_lbl})", font_size=8.8, color=NAVY, bold=True, align=PP_ALIGN.CENTER, word_wrap=False)

    ep = payload.get("energy_pattern") or []
    if ep:
        cd2 = CategoryChartData()
        cd2.categories = [str(r.get("month") or "") for r in ep]
        cd2.add_series("Daily Energy (MU)", [r.get("current_fy_mu") for r in ep])
        cd2.add_series("Max Demand (MW)", [r.get("current_fy_demand_mw") for r in ep])
        gf2 = slide.shapes.add_chart(XL_CHART_TYPE.LINE, Inches(p_left + 0.08), Inches(p2_top + 0.32), Inches(p_w - 0.16), Inches(p2_h - 0.40), cd2)
        ch2 = gf2.chart
        ch2.has_title = False
        ch2.has_legend = True
        ch2.legend.position = XL_LEGEND_POSITION.BOTTOM
        ch2.legend.include_in_layout = False
        ch2.legend.font.name = FONT_NAME
        ch2.legend.font.size = Pt(7.5)
        ch2.legend.font.bold = True
        ch2.series[0].format.line.color.rgb = ORANGE_MAIN
        ch2.series[0].format.line.width = Pt(1.8)
        ch2.series[1].format.line.color.rgb = BLUE_MAIN
        ch2.series[1].format.line.width = Pt(1.6)
        ch2.value_axis.has_major_gridlines = True
        ch2.value_axis.major_gridlines.format.line.color.rgb = DIVIDER_GRAY
        ch2.value_axis.tick_labels.font.size = Pt(7.0)
        ch2.value_axis.tick_labels.number_format = "#,##0"
        ch2.value_axis.has_title = True
        ch2.value_axis.axis_title.text_frame.text = "(MU)"
        ch2.value_axis.axis_title.text_frame.paragraphs[0].font.size = Pt(7.5)
        ch2.value_axis.axis_title.text_frame.paragraphs[0].font.bold = True
        ch2.value_axis.axis_title.text_frame.paragraphs[0].font.color.rgb = ORANGE_MAIN
        ch2.category_axis.tick_labels.font.size = Pt(6.8)
        try:
            ch2.category_axis.tick_label_spacing = 28
        except Exception:
            pass
        # Move series[1] (Max Demand MW) onto a genuine secondary right Y-axis in PPTX XML
        try:
            from copy import deepcopy
            from pptx.oxml.ns import qn
            from pptx.oxml.xmlchemy import OxmlElement

            plot_area = ch2._chartSpace.chart.plotArea
            line_charts = plot_area.findall(qn("c:lineChart"))
            if line_charts:
                lc1 = line_charts[0]
                sers = lc1.findall(qn("c:ser"))
                if len(sers) >= 2:
                    ser2 = sers[1]
                    lc1.remove(ser2)
                    lc2 = deepcopy(lc1)
                    for old_s in lc2.findall(qn("c:ser")):
                        lc2.remove(old_s)
                    lc2.append(ser2)
                    ax_ids = lc1.findall(qn("c:axId"))
                    if len(ax_ids) >= 2:
                        cat_ax_id = ax_ids[0].get("val")
                        sec_val_ax_id = "2099999999"
                        # Update lc2 axis references to share category axis + new secondary value axis
                        lc2_ax_ids = lc2.findall(qn("c:axId"))
                        lc2_ax_ids[0].set("val", cat_ax_id)
                        lc2_ax_ids[1].set("val", sec_val_ax_id)
                        # Clone value axis as secondary right-side axis
                        val_axes = plot_area.findall(qn("c:valAx"))
                        if val_axes:
                            sec_ax = deepcopy(val_axes[0])
                            sec_ax.find(qn("c:axId")).set("val", sec_val_ax_id)
                            sec_ax.find(qn("c:crossAx")).set("val", cat_ax_id)
                            pos_el = sec_ax.find(qn("c:axPos"))
                            if pos_el is not None:
                                pos_el.set("val", "r")
                            cross_el = sec_ax.find(qn("c:crosses"))
                            if cross_el is not None:
                                cross_el.set("val", "max")
                            # Hide duplicate gridlines on secondary axis and label as (MW)
                            mg = sec_ax.find(qn("c:majorGridlines"))
                            if mg is not None:
                                sec_ax.remove(mg)
                            tx_el = sec_ax.find(qn("c:title"))
                            if tx_el is not None:
                                for t_node in tx_el.iter(qn("a:t")):
                                    t_node.text = "(MW)"
                                for rpr in tx_el.iter(qn("a:rPr")):
                                    sf = rpr.find(qn("a:solidFill"))
                                    if sf is not None:
                                        srgb = sf.find(qn("a:srgbClr"))
                                        if srgb is not None:
                                            srgb.set("val", "1D70B8")
                            plot_area.insert(list(plot_area).index(lc1) + 1, lc2)
                            plot_area.append(sec_ax)
        except Exception:
            pass

    # ── 3. RIGHT PANEL (~56% width): ER & STATES COMPARISON MATRIX ───────────
    panel_left = 5.52
    rail_w = 0.30
    rail_gap = 0.08
    row_x = panel_left + rail_w + rail_gap
    label_left = row_x + 0.08
    label_w = 1.62
    base_left = label_left + label_w
    base_w = 1.24
    curr_left = base_left + base_w
    curr_w = 1.38
    growth_left = curr_left + curr_w + 0.18
    growth_w = 2.66
    table_right = growth_left + growth_w

    header_top = 1.00
    header_h = 0.34

    _add_textbox(slide, label_left, header_top, label_w, header_h, str(payload.get("constituent_header") or "Constituent"), font_size=10.5, color=MUTED_GRAY, bold=True, align=PP_ALIGN.LEFT, word_wrap=False, margin_lr=0.0)
    _add_textbox(slide, base_left, header_top, base_w, header_h, str(payload.get("base_fy_label") or "FY 2016-17"), font_size=10.5, color=MUTED_GRAY, bold=True, align=PP_ALIGN.CENTER, word_wrap=False)
    _add_textbox(slide, curr_left, header_top, curr_w, header_h, str(payload.get("current_fy_label") or "Today (FY 26-27)"), font_size=10.5, color=NAVY, bold=True, align=PP_ALIGN.CENTER, word_wrap=False)
    _add_textbox(slide, growth_left, header_top, growth_w, header_h, str(payload.get("growth_label") or "Growth (× / %)"), font_size=10.5, color=MUTED_GRAY, bold=True, align=PP_ALIGN.LEFT, word_wrap=False, margin_lr=0.0)

    _add_rect(slide, row_x, header_top + header_h + 0.02, table_right - row_x, 0.014, fill_color=BORDER_SOFT)

    rows: List[Dict[str, Any]] = payload.get("rows") or []
    n_rows = max(len(rows), 1)
    body_top = header_top + header_h + 0.12
    body_avail_h = 5.10
    row_gap = 0.025
    block_extra = 0.22

    transitions = sum(
        1 for i in range(1, len(rows))
        if str(rows[i - 1].get("category") or "").upper() != str(rows[i].get("category") or "").upper()
    )
    row_h = min(0.35, (body_avail_h - row_gap * (n_rows - 1) - block_extra * transitions) / n_rows)

    row_tops: List[float] = []
    cur_y = body_top
    for i, r in enumerate(rows):
        if i > 0 and str(rows[i - 1].get("category") or "").upper() != str(r.get("category") or "").upper():
            cur_y += block_extra
        row_tops.append(cur_y)
        cur_y += row_h + row_gap

    cat_colors = {
        "PEAK DEMAND (MW)": (BLUE_MAIN, BLUE_BAR, BLUE_TINT),
        "MAX DAILY ENERGY": (ORANGE_MAIN, ORANGE_MAIN, ORANGE_TINT),
    }

    # Seamless vertical rails per category
    cat_spans: List[Tuple[str, int, int]] = []
    idx = 0
    while idx < len(rows):
        cat = str(rows[idx].get("category") or "PEAK DEMAND (MW)").upper()
        end = idx
        while end + 1 < len(rows) and str(rows[end + 1].get("category") or "").upper() == cat:
            end += 1
        cat_spans.append((cat, idx, end))
        idx = end + 1

    for cat, start_i, end_i in cat_spans:
        rail_color, _, _ = cat_colors.get(cat, (BLUE_MAIN, BLUE_BAR, BLUE_TINT))
        r_top = row_tops[start_i]
        r_bot = row_tops[end_i] + row_h
        rail = _add_rect(slide, panel_left, r_top, rail_w, r_bot - r_top, fill_color=rail_color, rounded=False)
        tf = rail.text_frame
        tf.word_wrap = False
        tf.vertical_anchor = MSO_ANCHOR.MIDDLE
        tf.margin_left = Inches(0.01)
        tf.margin_right = Inches(0.01)
        tf.margin_top = Inches(0.02)
        tf.margin_bottom = Inches(0.02)
        _set_text_vertical_up(tf)
        p = tf.paragraphs[0]
        p.alignment = PP_ALIGN.CENTER
        run = p.add_run()
        run.text = cat
        run.font.name = FONT_NAME
        run.font.size = Pt(8.5)
        run.font.bold = True
        run.font.color.rgb = WHITE

    max_ratio = max([float(r.get("growth_ratio") or 0) for r in rows] + [2.6])
    bar_max_w = 1.38

    for i, r in enumerate(rows):
        cat = str(r.get("category") or "PEAK DEMAND (MW)").upper()
        cat_main, cat_bar, cat_tint = cat_colors.get(cat, (BLUE_MAIN, BLUE_BAR, BLUE_TINT))
        y = row_tops[i]
        is_region = bool(r.get("is_region") or r.get("highlight"))

        if is_region:
            tint = _hex_to_rgb(r.get("highlight_color") or "", cat_tint)
            _add_rect(slide, row_x, y, table_right - row_x, row_h, fill_color=tint)
        elif r.get("alt_bg"):
            _add_rect(slide, row_x, y, table_right - row_x, row_h, fill_color=ROW_ALT_GRAY)

        # Constituent name
        _add_textbox(
            slide, label_left, y, label_w, row_h,
            str(r.get("label") or ""),
            font_size=10.5,
            color=NAVY if is_region else SLATE_DARK,
            bold=is_region,
            align=PP_ALIGN.LEFT,
            word_wrap=False,
            margin_lr=0.0,
        )

        # Base FY
        _add_textbox(
            slide, base_left, y, base_w, row_h,
            str(r.get("base_value") or "—"),
            font_size=10.5,
            color=MUTED_GRAY,
            bold=is_region,
            align=PP_ALIGN.CENTER,
            word_wrap=False,
        )

        # Today
        _add_textbox(
            slide, curr_left, y, curr_w, row_h,
            str(r.get("current_value") or "—"),
            font_size=10.5,
            color=cat_main,
            bold=True,
            align=PP_ALIGN.CENTER,
            word_wrap=False,
        )

        # Proportional solid bar + "×ratio (+pct%)"
        ratio_val = max(0.0, float(r.get("growth_ratio") or 0))
        bar_h = min(0.19, row_h * 0.56)
        bar_y = y + (row_h - bar_h) / 2.0
        bw = max(0.32, min(bar_max_w, bar_max_w * (ratio_val / max_ratio)))
        bar_color = _hex_to_rgb(r.get("bar_color") or "", cat_bar)
        _add_rect(slide, growth_left, bar_y, bw, bar_h, fill_color=bar_color, rounded=True, adj=0.18)

        # Ratio bold label
        ratio_lbl = str(r.get("growth_label") or "")
        pct_lbl = str(r.get("growth_pct_label") or "")
        _add_textbox(
            slide, growth_left + bw + 0.08, y, 0.42, row_h,
            ratio_lbl,
            font_size=9.8,
            color=VALUE_DARK,
            bold=True,
            align=PP_ALIGN.LEFT,
            word_wrap=False,
            margin_lr=0.0,
        )
        if pct_lbl:
            _add_textbox(
                slide, growth_left + bw + 0.48, y, 0.90, row_h,
                pct_lbl,
                font_size=8.8,
                color=NEG_RED if r.get("is_negative") else MUTED_GRAY,
                bold=False,
                align=PP_ALIGN.LEFT,
                word_wrap=False,
                margin_lr=0.0,
            )

        if i + 1 < len(rows) and str(rows[i + 1].get("category") or "").upper() == cat:
            _add_rect(slide, row_x, y + row_h + (row_gap / 2.0) - 0.004, table_right - row_x, 0.008, fill_color=DIVIDER_GRAY)

    # ── 4. BOTTOM FOOTER BAR ─────────────────────────────────────────────────
    footer_label = str(payload.get("footer_label") or "Overview of Eastern Region")
    _add_rect(slide, 0.0, 7.18, 4.92, 0.32, fill_color=FOOTER_NAVY, rounded=True, adj=0.22)
    _add_rect(slide, 0.0, 7.34, 4.92, 0.16, fill_color=FOOTER_NAVY)
    _add_textbox(
        slide,
        left=0.35,
        top=7.18,
        width=4.22,
        height=0.32,
        text=footer_label,
        font_size=10.5,
        color=ACCENT_ORANGE,
        bold=True,
        align=PP_ALIGN.CENTER,
        valign=MSO_ANCHOR.MIDDLE,
        word_wrap=False,
    )
    # Thin green vertical right-edge accent like Slide 2 reference + bottom right bar
    _add_rect(slide, 10.65, 7.455, 2.683, 0.045, fill_color=ACCENT_GREEN)


def generate_er_decade_pptx(payload: Dict[str, Any]) -> io.BytesIO:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    add_er_slide_to_presentation(prs, payload)
    out = io.BytesIO()
    prs.save(out)
    out.seek(0)
    return out


def generate_combined_deck_pptx(slide1_payload: Dict[str, Any], slide2_payload: Dict[str, Any]) -> io.BytesIO:
    """Generate a single 2-slide 16:9 PPTX deck containing Slide 1 + Slide 2."""
    # Build Slide 1 via existing generator, open it cleanly, then append Slide 2
    s1_buf = generate_decade_comparison_pptx(slide1_payload)
    prs = Presentation(s1_buf)
    add_er_slide_to_presentation(prs, slide2_payload)
    out = io.BytesIO()
    prs.save(out)
    out.seek(0)
    return out

