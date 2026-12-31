"""
All-India Presentation Slide Builders (placed consecutively right after Slide 1):
- Slide 2: All-India Maximum Demand Met (GW) & YoY Growth (%) — chart on left half, right half intentionally blank.
- Slide 3: All-India RE: Solar & Wind Installed Capacity (GW), Yearly Max Solar/Wind Generation (GW), & Quarterly Max BESS Despatch (MW).
"""

from __future__ import annotations

import copy
import io
from typing import Any, Dict, List, Tuple

from lxml import etree
from pptx import Presentation
from pptx.chart.data import CategoryChartData
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE, XL_LABEL_POSITION, XL_LEGEND_POSITION
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Inches, Pt

from services.db_handler import MongoService
from services.ppt_service import (
    ACCENT_GREEN,
    ACCENT_ORANGE,
    DIVIDER_GRAY,
    FONT_NAME,
    FOOTER_NAVY,
    LOGO_PATH,
    NAVY,
    WHITE,
    _add_rect,
    _add_textbox,
    _decode_data_url,
    _fit_picture_in_box,
    generate_decade_comparison_pptx,
)
from services.ppt_service_er import add_er_slide_to_presentation
from services.ppt_service_er_ic import add_er_ic_slide_to_presentation
from services.ppt_service_cb import add_cross_border_slide_to_presentation
from services.ppt_service_freq import add_freq_slide_to_presentation
from services.ppt_service_er_states import add_er_states_slide_to_presentation

CARD_BG = RGBColor(0xFF, 0xFF, 0xFF)
DEMAND_GREEN = RGBColor(0x00, 0xB0, 0x50)
DEMAND_GREEN_PARTIAL = RGBColor(0x92, 0xD0, 0x50)
SOLAR_YELLOW = RGBColor(0xFC, 0xD3, 0x4D)
SOLAR_AMBER = RGBColor(0xF5, 0x9E, 0x0B)
WIND_GREEN = RGBColor(0x6E, 0xE7, 0xB7)
WIND_EMERALD = RGBColor(0x10, 0xB9, 0x81)
BESS_TEAL = RGBColor(0x0E, 0x8A, 0x7D)
BESS_BLUE = RGBColor(0x02, 0x84, 0xC7)
DARK_TEXT = RGBColor(0x0F, 0x17, 0x2A)


def _extract_solar_wind_gw(doc: Dict[str, Any]) -> Tuple[float, float]:
    res = doc.get("res_breakup_mw") or {}
    solar_raw = res.get("solar")
    solar_mw = float(solar_raw.get("total") or 0.0) if isinstance(solar_raw, dict) else float(solar_raw or 0.0)
    wind_raw = res.get("wind")
    wind_mw = float(wind_raw.get("total") or 0.0) if isinstance(wind_raw, dict) else float(wind_raw or 0.0)
    return round(solar_mw / 1000.0, 2), round(wind_mw / 1000.0, 2)


def _add_card_top_accent(
    slide,
    x: float,
    y: float,
    w: float,
    h: float,
    fill_color: RGBColor,
    card_radius_in: float = 0.08,
) -> None:
    """Draws a flush top-rounded accent bar matching a rounded card's top corners (no sharp overhang)."""
    shp = slide.shapes.add_shape(
        MSO_SHAPE.ROUND_2_SAME_RECTANGLE,
        Inches(x), Inches(y), Inches(w), Inches(h),
    )
    shp.fill.solid()
    shp.fill.fore_color.rgb = fill_color
    shp.line.fill.background()
    shp.shadow.inherit = False
    try:
        min_dim = max(min(w, h), 0.001)
        shp.adjustments[0] = min(0.5, card_radius_in / min_dim)
        shp.adjustments[1] = 0.0
    except Exception:
        pass


def _add_shared_chrome(slide, payload: Dict[str, Any], default_title: str, default_footer: str = "Overview of Indian Grid"):
    slide.background.fill.solid()
    slide.background.fill.fore_color.rgb = WHITE

    _add_textbox(
        slide, 0.28, 0.14, 10.2, 0.48,
        str(payload.get("title") or default_title),
        font_size=23.0, color=NAVY, bold=True, align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.MIDDLE, word_wrap=False, margin_lr=0.0,
    )
    _add_textbox(
        slide, 0.28, 0.56, 10.2, 0.24,
        str(payload.get("subtitle") or ""),
        font_size=10.2, color=ACCENT_GREEN, bold=True, align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.MIDDLE, word_wrap=False, margin_lr=0.0,
    )
    custom_logo_bytes = _decode_data_url(payload.get("custom_logo_base64"))
    if custom_logo_bytes:
        _fit_picture_in_box(slide, custom_logo_bytes, left=10.85, top=0.14, max_w=2.12, max_h=0.68)
    elif LOGO_PATH.exists():
        _fit_picture_in_box(slide, LOGO_PATH, left=10.85, top=0.14, max_w=2.12, max_h=0.68)

    _add_rect(slide, 0.16, 0.86, 12.66, 0.025, fill_color=ACCENT_ORANGE)
    _add_rect(slide, 0.16, 0.838, 1.18, 0.068, fill_color=ACCENT_GREEN)

    _add_rect(slide, 0.0, 7.18, 4.92, 0.32, fill_color=FOOTER_NAVY, rounded=True, adj=0.22)
    _add_rect(slide, 0.0, 7.34, 4.92, 0.16, fill_color=FOOTER_NAVY)
    _add_textbox(
        slide, 0.35, 7.18, 4.22, 0.32,
        str(payload.get("footer_label") or default_footer),
        font_size=10.5, color=ACCENT_ORANGE, bold=True, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE, word_wrap=False,
    )
    _add_rect(slide, 10.65, 7.455, 2.683, 0.045, fill_color=ACCENT_GREEN)


# ─────────────────────────────────────────────────────────────────────────────
# DATA FETCHERS
# ─────────────────────────────────────────────────────────────────────────────

DIURNAL_PALETTE = ["#00B050", "#1D70B8", "#E86A24", "#7C3AED", "#DC2626", "#0E8A7D"]


def _parse_diurnal_years(raw: Any, end_year: int) -> List[int]:
    if raw is None or str(raw).strip() == "":
        cands = [y for y in (end_year - 10, end_year - 5, end_year) if 2011 <= y <= 2026]
        return sorted(set(cands))
    if isinstance(raw, (list, tuple)):
        items = raw
    else:
        items = [x.strip() for x in str(raw).split(",") if x.strip()]
    out = []
    for x in items:
        try:
            yi = int(x)
            if 2011 <= yi <= 2026:
                out.append(yi)
        except (TypeError, ValueError):
            pass
    return sorted(set(out)) or [end_year]


def _block_hhmm(block_idx_0: int) -> str:
    mins = block_idx_0 * 15
    return f"{mins // 60:02d}:{mins % 60:02d}"


def _compute_diurnal_curves(mongo: MongoService, years: List[int], mode: str = "avg") -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]]]:
    """Return (diurnal_rows_96, diurnal_meta_per_year) from rtg_db.all_india_15min_demand."""
    col = mongo.db["all_india_15min_demand"]
    use_peak = str(mode or "avg").lower().startswith("p")
    year_blocks: Dict[int, List[float]] = {}
    year_meta: List[Dict[str, Any]] = []

    for idx, yr in enumerate(years):
        color = DIURNAL_PALETTE[idx % len(DIURNAL_PALETTE)]
        if use_peak:
            doc = col.find_one(
                {"year": yr, "block_count": {"$gte": 90}},
                {"_id": 0, "date": 1, "max_demand": 1, "blocks": 1},
                sort=[("max_demand", -1)],
            )
            if not doc or not doc.get("blocks"):
                continue
            bl = doc["blocks"]
            arr = [round(float(bl[b]) / 1000.0, 2) if b < len(bl) and bl[b] is not None else None for b in range(96)]
            year_blocks[yr] = arr
            year_meta.append({
                "year": yr,
                "label": f"{yr} ({doc.get('date')})",
                "color": color,
                "peak_date": doc.get("date"),
                "peak_gw": round(float(doc.get("max_demand") or 0) / 1000.0, 1),
            })
        else:
            docs = list(col.find({"year": yr, "block_count": {"$gte": 90}}, {"_id": 0, "blocks": 1}))
            if not docs:
                continue
            sums = [0.0] * 96
            cnts = [0] * 96
            for d in docs:
                bl = d.get("blocks") or []
                for b in range(min(96, len(bl))):
                    v = bl[b]
                    if v is not None:
                        try:
                            fv = float(v)
                            if fv > 10000:
                                sums[b] += fv
                                cnts[b] += 1
                        except (TypeError, ValueError):
                            pass
            arr = [round((sums[b] / cnts[b]) / 1000.0, 2) if cnts[b] > 0 else None for b in range(96)]
            valid_vals = [x for x in arr if x is not None]
            year_blocks[yr] = arr
            year_meta.append({
                "year": yr,
                "label": str(yr),
                "color": color,
                "days": len(docs),
                "peak_gw": round(max(valid_vals), 1) if valid_vals else 0.0,
            })

    rows: List[Dict[str, Any]] = []
    for b in range(96):
        row: Dict[str, Any] = {"block": b + 1, "time": _block_hhmm(b)}
        for m in year_meta:
            y = m["year"]
            row[f"y_{y}"] = year_blocks[y][b]
        rows.append(row)
    return rows, year_meta


def fetch_all_india_demand_only_slide_data(
    start_year: int = 2017,
    end_year: int = 2026,
    diurnal_years: Any = None,
    diurnal_mode: str = "avg",
) -> Dict[str, Any]:
    s_yr = max(2011, min(2026, int(start_year or 2017)))
    e_yr = max(s_yr, min(2026, int(end_year or 2026)))
    d_years = _parse_diurnal_years(diurnal_years, e_yr)
    d_mode = "peak" if str(diurnal_mode or "avg").lower().startswith("p") else "avg"

    mongo = MongoService()
    dem_docs = list(
        mongo.db["all_india_15min_demand"].find(
            {"year": {"$gte": s_yr - 1, "$lte": e_yr}},
            {"_id": 0, "year": 1, "date": 1, "max_demand": 1},
        )
    )
    max_mw_by_yr: Dict[int, float] = {}
    latest_dem_date = ""
    for d in dem_docs:
        yr = d.get("year")
        val = d.get("max_demand")
        dt = str(d.get("date") or "")[:10]
        if dt and dt > latest_dem_date:
            latest_dem_date = dt
        if yr is None or val is None:
            continue
        try:
            fval = float(val)
        except (TypeError, ValueError):
            continue
        if fval > max_mw_by_yr.get(int(yr), 0.0):
            max_mw_by_yr[int(yr)] = fval

    latest_dem_yr = int(latest_dem_date[:4]) if len(latest_dem_date) >= 4 else e_yr
    is_latest_dem_partial = len(latest_dem_date) >= 10 and latest_dem_date[5:10] < "12-28"

    demand_series: List[Dict[str, Any]] = []
    for y in range(s_yr, e_yr + 1):
        curr_mw = max_mw_by_yr.get(y, 0.0)
        if curr_mw <= 0:
            continue
        prev_mw = max_mw_by_yr.get(y - 1, 0.0)
        has_yoy = prev_mw > 0
        growth_pct = round(((curr_mw - prev_mw) / prev_mw) * 100.0, 1) if has_yoy else 0.0
        is_partial = (y == latest_dem_yr and is_latest_dem_partial)
        demand_series.append({
            "year": y,
            "label": f"{y}*" if is_partial else str(y),
            "max_demand_mw": round(curr_mw),
            "max_demand_gw": round(curr_mw / 1000.0, 1),
            "growth_pct": growth_pct,
            "has_yoy": has_yoy,
            "is_partial": is_partial,
        })

    diurnal_rows, diurnal_meta = _compute_diurnal_curves(mongo, d_years, d_mode)
    mode_lbl = "Peak Day" if d_mode == "peak" else "Average Day"
    yrs_lbl = " vs ".join(str(m["year"]) for m in diurnal_meta) if diurnal_meta else str(e_yr)

    return {
        "title": f"All-India Maximum Demand Met & Diurnal Profile ({s_yr}–{e_yr})",
        "subtitle": f"Yearly Peak Demand Met (GW & YoY %) and 24-Hr Diurnal Curve — {mode_lbl} ({yrs_lbl})",
        "demand_chart_title": "ALL INDIA MAXIMUM DEMAND MET (GW) & YoY GROWTH (%)",
        "diurnal_chart_title": f"DIURNAL DEMAND CURVE (GW) — {mode_lbl.upper()} ({yrs_lbl})",
        "footer_label": "Overview of Indian Grid",
        "start_year": s_yr,
        "end_year": e_yr,
        "diurnal_mode": d_mode,
        "diurnal_years": [m["year"] for m in diurnal_meta],
        "diurnal_meta": diurnal_meta,
        "diurnal_rows": diurnal_rows,
        "demand_series": demand_series,
        "available_years": list(range(2011, 2027)),
        "meta": {
            "start_year": s_yr,
            "end_year": e_yr,
            "demand_latest_date": latest_dem_date,
            "source": "rtg_db.all_india_15min_demand",
        },
    }


def fetch_all_india_re_bess_slide_data(
    start_year: int = 2017,
    end_year: int = 2026,
    gen_start_year: int = 2021,
) -> Dict[str, Any]:
    s_yr = max(2017, min(2026, int(start_year or 2017)))
    e_yr = max(s_yr, min(2026, int(end_year or 2026)))
    g_start = max(2021, min(e_yr, int(gen_start_year or 2021)))

    mongo = MongoService()

    # 1. Solar & Wind Installed Capacity (GW) from installed_capacity_monthly
    ic_docs = list(
        mongo.db["installed_capacity_monthly"].find(
            {"region": "ALL_INDIA", "as_on_date": {"$gte": f"{s_yr}-01-01", "$lte": f"{e_yr}-12-31"}},
            {"_id": 0, "as_on_date": 1, "res_breakup_mw": 1},
        ).sort("as_on_date", 1)
    )
    latest_ic_by_yr: Dict[int, Dict[str, Any]] = {}
    latest_ic_date = ""
    for doc in ic_docs:
        dt = str(doc.get("as_on_date") or "")[:10]
        if len(dt) < 7:
            continue
        latest_ic_by_yr[int(dt[:4])] = doc
        if dt > latest_ic_date:
            latest_ic_date = dt

    capacity_series: List[Dict[str, Any]] = []
    for y in range(s_yr, e_yr + 1):
        doc = latest_ic_by_yr.get(y)
        if not doc:
            continue
        dt = str(doc.get("as_on_date") or "")[:10]
        solar_gw, wind_gw = _extract_solar_wind_gw(doc)
        if solar_gw <= 0 and wind_gw <= 0:
            continue
        is_partial = len(dt) >= 7 and dt[5:7] != "12"
        capacity_series.append({
            "year": y,
            "label": f"{y}*" if is_partial else str(y),
            "as_on_date": dt,
            "solar_gw": round(solar_gw, 1),
            "wind_gw": round(wind_gw, 1),
            "total_gw": round(solar_gw + wind_gw, 1),
            "is_partial": is_partial,
        })

    # 2. Max Solar/Wind Generation (GW) & Quarterly Max BESS Despatch (MW) from NLDC PSP 15-min DB
    nldc_col = mongo.db["India_15_Min_Demand"]
    nldc_docs = list(
        nldc_col.find(
            {"date": {"$gte": f"{g_start}-01-01", "$lte": f"{e_yr}-12-31"}},
            {"_id": 0, "date": 1, "raw_rows.AI_BESS": 1, "raw_rows.AI_SOLAR": 1, "raw_rows.AI_WIND": 1},
        ).sort("date", 1)
    )
    q_bess: Dict[str, float] = {}
    q_bess_date: Dict[str, str] = {}
    y_solar: Dict[int, float] = {}
    y_solar_date: Dict[int, str] = {}
    y_wind: Dict[int, float] = {}
    y_wind_date: Dict[int, str] = {}
    latest_nldc_date = ""
    earliest_nldc_date = ""

    for doc in nldc_docs:
        dt = str(doc.get("date") or "")[:10]
        if len(dt) < 7:
            continue
        if not earliest_nldc_date or dt < earliest_nldc_date:
            earliest_nldc_date = dt
        if dt > latest_nldc_date:
            latest_nldc_date = dt
        yr = int(dt[:4])
        mo = int(dt[5:7])
        q_key = f"{yr} Q{(mo - 1) // 3 + 1}"

        for r in (doc.get("raw_rows") or []):
            b = r.get("AI_BESS")
            if b is not None:
                try:
                    fb = float(b)
                    if 0 < fb < 50000 and fb > q_bess.get(q_key, 0.0):
                        q_bess[q_key] = fb
                        q_bess_date[q_key] = dt
                except (TypeError, ValueError):
                    pass
            s = r.get("AI_SOLAR")
            if s is not None:
                try:
                    fs = float(s)
                    if 0 < fs < 250000 and fs > y_solar.get(yr, 0.0):
                        y_solar[yr] = fs
                        y_solar_date[yr] = dt
                except (TypeError, ValueError):
                    pass
            w = r.get("AI_WIND")
            if w is not None:
                try:
                    fw = float(w)
                    if 0 < fw < 100000 and fw > y_wind.get(yr, 0.0):
                        y_wind[yr] = fw
                        y_wind_date[yr] = dt
                except (TypeError, ValueError):
                    pass

    re_gen_series: List[Dict[str, Any]] = []
    for y in sorted(set(y_solar.keys()) | set(y_wind.keys())):
        re_gen_series.append({
            "year": y,
            "label": str(y),
            "max_solar_mw": round(y_solar.get(y, 0.0)),
            "max_wind_mw": round(y_wind.get(y, 0.0)),
            "max_solar_gw": round(y_solar.get(y, 0.0) / 1000.0, 1),
            "max_wind_gw": round(y_wind.get(y, 0.0) / 1000.0, 1),
            "max_solar_date": y_solar_date.get(y, ""),
            "max_wind_date": y_wind_date.get(y, ""),
        })

    bess_quarterly: List[Dict[str, Any]] = []
    prev_mw = 0.0
    for q_key in sorted(q_bess.keys()):
        mw = round(q_bess[q_key])
        has_qoq = prev_mw > 0
        qoq_pct = round(((mw - prev_mw) / prev_mw) * 100.0, 1) if has_qoq else 0.0
        bess_quarterly.append({
            "quarter": q_key,
            "max_bess_mw": mw,
            "max_bess_date": q_bess_date.get(q_key, ""),
            "qoq_pct": qoq_pct,
            "has_qoq": has_qoq,
        })
        prev_mw = float(mw)

    return {
        "title": f"All-India RE: Capacity, Max Gen & BESS ({s_yr}–{e_yr})",
        "subtitle": "Solar/Wind Installed Capacity (GW), Max Generation (GW) & Quarterly Max BESS Despatch (MW)",
        "capacity_chart_title": "SOLAR & WIND INSTALLED CAPACITY (GW)",
        "gen_chart_title": f"MAX SOLAR & WIND GENERATION (GW, {g_start}–{e_yr})",
        "bess_chart_title": "QUARTERLY MAX BESS DESPATCH (MW)",
        "footer_label": "Overview of Indian Grid",
        "start_year": s_yr,
        "end_year": e_yr,
        "gen_start_year": g_start,
        "capacity_series": capacity_series,
        "re_gen_series": re_gen_series,
        "bess_quarterly": bess_quarterly,
        "available_years": list(range(2017, 2027)),
        "available_gen_years": list(range(2021, 2027)),
        "meta": {
            "ic_latest_date": latest_ic_date,
            "nldc_earliest_date": earliest_nldc_date,
            "nldc_latest_date": latest_nldc_date,
            "source": "installed_capacity_monthly + India_15_Min_Demand",
        },
    }


def fetch_all_india_demand_re_slide_data(start_year: int = 2017, end_year: int = 2026) -> Dict[str, Any]:
    """Backward-compat helper returning merged data."""
    d = fetch_all_india_demand_only_slide_data(start_year, end_year)
    r = fetch_all_india_re_bess_slide_data(start_year, end_year, 2021)
    return {**d, **r, "demand_series": d["demand_series"]}


# ─────────────────────────────────────────────────────────────────────────────
# SLIDE 2: ALL-INDIA DEMAND ONLY (LEFT HALF CHART, RIGHT HALF BLANK)
# ─────────────────────────────────────────────────────────────────────────────

def add_ai_demand_only_slide_to_presentation(prs: Presentation, payload: Dict[str, Any]) -> None:
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    _add_shared_chrome(slide, payload, "All-India Maximum Demand Met & Growth")

    left_x, top_y, card_w, card_h = 0.28, 1.06, 6.26, 5.88
    _add_rect(slide, left_x, top_y, card_w, card_h, fill_color=CARD_BG, line_color=DIVIDER_GRAY, line_width_pt=0.9, rounded=True, adj=0.02)
    _add_card_top_accent(slide, left_x, top_y, card_w, 0.06, DEMAND_GREEN, card_radius_in=0.08)
    _add_textbox(
        slide, left_x + 0.16, top_y + 0.12, card_w - 0.32, 0.34,
        str(payload.get("demand_chart_title") or "ALL INDIA MAXIMUM DEMAND MET (GW) & YoY GROWTH (%)"),
        font_size=11.0, color=NAVY, bold=True, align=PP_ALIGN.CENTER, word_wrap=False, margin_lr=0.0,
    )

    dem_series = payload.get("demand_series") or []
    if dem_series:
        d_vals = [float(p.get("max_demand_gw") or 0) for p in dem_series]
        g_vals = [float(p.get("growth_pct") or 0) for p in dem_series]
        max_d = max(d_vals) if d_vals else 100.0
        min_g = min(g_vals) if g_vals else 0.0
        max_g = max(g_vals) if g_vals else 10.0
        span_g = max(10.0, max_g - min_g)
        sec_min = float(int((min_g - span_g * 0.45) // 5) * 5)
        sec_max = float(int(((max_g + span_g * 0.90) // 5) + 1) * 5)

        cd = CategoryChartData()
        cd.categories = [str(p.get("label") or p.get("year")) for p in dem_series]
        cd.add_series("Max Demand (GW)", d_vals)
        cd.add_series("YoY Growth (%)", g_vals)
        gf = slide.shapes.add_chart(
            XL_CHART_TYPE.COLUMN_CLUSTERED,
            Inches(left_x + 0.12), Inches(top_y + 0.50), Inches(card_w - 0.24), Inches(card_h - 0.68), cd,
        )
        ch = gf.chart
        ch.has_title = False
        ch.has_legend = False
        ch.plots[0].gap_width = 75
        ch.plots[0].vary_by_categories = False

        ser = ch.series[0]
        ser.format.fill.solid()
        ser.format.fill.fore_color.rgb = DEMAND_GREEN
        for idx, pt in enumerate(dem_series):
            if pt.get("is_partial"):
                ser.points[idx].format.fill.solid()
                ser.points[idx].format.fill.fore_color.rgb = DEMAND_GREEN_PARTIAL
        ser.has_data_labels = True
        dl = ser.data_labels
        dl.show_value = True
        dl.position = XL_LABEL_POSITION.INSIDE_END
        dl.number_format = "0.0"
        dl.number_format_is_linked = False
        dl.font.name = FONT_NAME
        dl.font.size = Pt(7.8)
        dl.font.bold = True
        dl.font.color.rgb = WHITE

        va = ch.value_axis
        va.visible = True
        va.minimum_scale = 0.0
        va.maximum_scale = max_d * 1.18
        va.has_major_gridlines = True
        va.major_gridlines.format.line.color.rgb = DIVIDER_GRAY
        va.major_gridlines.format.line.width = Pt(0.5)
        va.tick_labels.number_format = "0"
        va.tick_labels.number_format_is_linked = False
        va.tick_labels.font.name = FONT_NAME
        va.tick_labels.font.size = Pt(8.0)
        va.tick_labels.font.bold = True
        va.tick_labels.font.color.rgb = DEMAND_GREEN

        ca = ch.category_axis
        ca.format.line.color.rgb = DIVIDER_GRAY
        ca.tick_labels.font.name = FONT_NAME
        ca.tick_labels.font.size = Pt(8.0)
        ca.tick_labels.font.bold = True
        ca.tick_labels.font.color.rgb = NAVY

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
                    sec_val_ax_id = str(int(ax_ids[1].get("val")) + 2000)

                    for tag in ("c:invertIfNegative", "c:dLbls", "c:spPr"):
                        old_el = growth_ser.find(qn(tag))
                        if old_el is not None:
                            growth_ser.remove(old_el)

                    d_lbls = etree.SubElement(growth_ser, qn("c:dLbls"))
                    for p_idx, pt in enumerate(dem_series):
                        if pt.get("has_yoy") is False:
                            d_lbl = etree.SubElement(d_lbls, qn("c:dLbl"))
                            etree.SubElement(d_lbl, qn("c:idx"), val=str(p_idx))
                            etree.SubElement(d_lbl, qn("c:delete"), val="1")
                    etree.SubElement(d_lbls, qn("c:numFmt"), formatCode='+0.0"%";-0.0"%";0.0"%"', sourceLinked="0")
                    l_txpr = etree.SubElement(d_lbls, qn("c:txPr"))
                    etree.SubElement(l_txpr, qn("a:bodyPr"))
                    etree.SubElement(l_txpr, qn("a:lstStyle"))
                    l_def = etree.SubElement(etree.SubElement(etree.SubElement(l_txpr, qn("a:p")), qn("a:pPr")), qn("a:defRPr"), sz="700", b="1")
                    etree.SubElement(etree.SubElement(l_def, qn("a:solidFill")), qn("a:srgbClr"), val="0F172A")
                    etree.SubElement(l_def, qn("a:latin"), typeface=FONT_NAME)
                    etree.SubElement(d_lbls, qn("c:dLblPos"), val="t")
                    for flag in ("c:showLegendKey", "c:showCatName", "c:showSerName", "c:showPercent", "c:showBubbleSize", "c:showLeaderLines"):
                        etree.SubElement(d_lbls, qn(flag), val="0")
                    etree.SubElement(d_lbls, qn("c:showVal"), val="1")

                    sp_pr = etree.SubElement(growth_ser, qn("c:spPr"))
                    ln = etree.SubElement(sp_pr, qn("a:ln"), w="22225")
                    etree.SubElement(etree.SubElement(ln, qn("a:solidFill")), qn("a:srgbClr"), val="0F172A")
                    marker = etree.SubElement(growth_ser, qn("c:marker"))
                    etree.SubElement(marker, qn("c:symbol"), val="circle")
                    etree.SubElement(marker, qn("c:size"), val="5")
                    msp = etree.SubElement(marker, qn("c:spPr"))
                    etree.SubElement(etree.SubElement(msp, qn("a:solidFill")), qn("a:srgbClr"), val="0F172A")
                    etree.SubElement(etree.SubElement(msp, qn("a:ln"), w="0"), qn("a:noFill"))
                    etree.SubElement(growth_ser, qn("c:smooth"), val="1")

                    line_chart = etree.Element(qn("c:lineChart"))
                    etree.SubElement(line_chart, qn("c:grouping"), val="standard")
                    etree.SubElement(line_chart, qn("c:varyColors"), val="0")
                    line_chart.append(growth_ser)
                    etree.SubElement(line_chart, qn("c:marker"), val="1")
                    etree.SubElement(line_chart, qn("c:smooth"), val="1")
                    etree.SubElement(line_chart, qn("c:axId"), val=cat_ax_id)
                    etree.SubElement(line_chart, qn("c:axId"), val=sec_val_ax_id)
                    plot_area.insert(list(plot_area).index(bar_chart) + 1, line_chart)

                    val_axes = plot_area.findall(qn("c:valAx"))
                    if val_axes:
                        sec_ax = copy.deepcopy(val_axes[0])
                        sec_ax.find(qn("c:axId")).set("val", sec_val_ax_id)
                        sec_ax.find(qn("c:crossAx")).set("val", cat_ax_id)
                        if sec_ax.find(qn("c:delete")) is not None:
                            sec_ax.find(qn("c:delete")).set("val", "0")
                        if sec_ax.find(qn("c:axPos")) is not None:
                            sec_ax.find(qn("c:axPos")).set("val", "r")
                        if sec_ax.find(qn("c:crosses")) is not None:
                            sec_ax.find(qn("c:crosses")).set("val", "max")
                        mg_el = sec_ax.find(qn("c:majorGridlines"))
                        if mg_el is not None:
                            sec_ax.remove(mg_el)
                        nf_el = sec_ax.find(qn("c:numFmt"))
                        if nf_el is None:
                            nf_el = etree.SubElement(sec_ax, qn("c:numFmt"))
                        nf_el.set("formatCode", '0"%"')
                        nf_el.set("sourceLinked", "0")
                        sc_el = sec_ax.find(qn("c:scaling"))
                        if sc_el is not None:
                            for ct in ("c:min", "c:max"):
                                co = sc_el.find(qn(ct))
                                if co is not None:
                                    sc_el.remove(co)
                            etree.SubElement(sc_el, qn("c:max"), val=f"{sec_max:.0f}")
                            etree.SubElement(sc_el, qn("c:min"), val=f"{sec_min:.0f}")
                        plot_area.append(sec_ax)
        except Exception:
            pass

    # Right half: All-India 24-Hr Diurnal Demand Curve (GW) — native editable Line Chart
    diurnal_rows = payload.get("diurnal_rows") or []
    diurnal_meta = payload.get("diurnal_meta") or []
    if diurnal_rows and diurnal_meta:
        rx, ry, rw, rh = left_x + card_w + 0.25, top_y, card_w, card_h
        _add_rect(slide, rx, ry, rw, rh, fill_color=CARD_BG, line_color=DIVIDER_GRAY, line_width_pt=0.9, rounded=True, adj=0.02)
        _add_card_top_accent(slide, rx, ry, rw, 0.06, RGBColor(0x1D, 0x70, 0xB8), card_radius_in=0.08)
        _add_textbox(
            slide, rx + 0.16, ry + 0.12, rw - 0.32, 0.34,
            str(payload.get("diurnal_chart_title") or "DIURNAL DEMAND CURVE (GW)"),
            font_size=10.5, color=NAVY, bold=True, align=PP_ALIGN.CENTER, word_wrap=False, margin_lr=0.0,
        )

        cd_d = CategoryChartData()
        # Show clean hourly ticks every 2 hours (every 8 blocks) to stay uncluttered
        cd_d.categories = [str(r.get("time") or "") if i % 8 == 0 else "" for i, r in enumerate(diurnal_rows)]
        for m in diurnal_meta:
            yk = f"y_{m['year']}"
            vals_y = [float(r[yk]) if r.get(yk) is not None else 0.0 for r in diurnal_rows]
            cd_d.add_series(str(m.get("label") or m["year"]), vals_y)

        gfd = slide.shapes.add_chart(
            XL_CHART_TYPE.LINE,
            Inches(rx + 0.12), Inches(ry + 0.50), Inches(rw - 0.24), Inches(rh - 0.68), cd_d,
        )
        chd = gfd.chart
        chd.has_title = False
        chd.has_legend = True
        chd.legend.position = XL_LEGEND_POSITION.TOP
        chd.legend.include_in_layout = False
        chd.legend.font.name = FONT_NAME
        chd.legend.font.size = Pt(8.5)
        chd.legend.font.bold = True

        for idx, m in enumerate(diurnal_meta):
            ser_d = chd.series[idx]
            ser_d.smooth = True
            hx = str(m.get("color") or "#1D70B8").lstrip("#")
            ser_d.format.line.color.rgb = RGBColor(int(hx[0:2], 16), int(hx[2:4], 16), int(hx[4:6], 16))
            ser_d.format.line.width = Pt(2.4 if idx == len(diurnal_meta) - 1 else 1.8)

        chd.value_axis.visible = True
        chd.value_axis.has_major_gridlines = True
        chd.value_axis.major_gridlines.format.line.color.rgb = DIVIDER_GRAY
        chd.value_axis.major_gridlines.format.line.width = Pt(0.5)
        chd.value_axis.tick_labels.number_format = "0"
        chd.value_axis.tick_labels.font.name = FONT_NAME
        chd.value_axis.tick_labels.font.size = Pt(8.0)
        chd.value_axis.tick_labels.font.bold = True
        chd.value_axis.tick_labels.font.color.rgb = NAVY

        chd.category_axis.format.line.color.rgb = DIVIDER_GRAY
        chd.category_axis.tick_labels.font.name = FONT_NAME
        chd.category_axis.tick_labels.font.size = Pt(7.5)
        chd.category_axis.tick_labels.font.bold = True
        chd.category_axis.tick_labels.font.color.rgb = NAVY


# ─────────────────────────────────────────────────────────────────────────────
# SLIDE 3: ALL-INDIA RE (IC STACKED + MAX SOLAR/WIND GEN + QUARTERLY BESS)
# ─────────────────────────────────────────────────────────────────────────────

def add_ai_re_bess_slide_to_presentation(prs: Presentation, payload: Dict[str, Any]) -> None:
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    _add_shared_chrome(slide, payload, "All-India RE: Capacity, Max Gen & BESS")

    # Left Card: Solar & Wind Installed Capacity (GW) — Stacked
    lx, ty, lw, lh = 0.26, 1.06, 6.26, 5.88
    _add_rect(slide, lx, ty, lw, lh, fill_color=CARD_BG, line_color=DIVIDER_GRAY, line_width_pt=0.9, rounded=True, adj=0.02)
    _add_card_top_accent(slide, lx, ty, lw, 0.06, SOLAR_YELLOW, card_radius_in=0.08)
    _add_textbox(
        slide, lx + 0.16, ty + 0.12, lw - 0.32, 0.32,
        str(payload.get("capacity_chart_title") or "SOLAR & WIND INSTALLED CAPACITY (GW)"),
        font_size=11.0, color=NAVY, bold=True, align=PP_ALIGN.CENTER, word_wrap=False, margin_lr=0.0,
    )

    cap_series = payload.get("capacity_series") or []
    if cap_series:
        cd = CategoryChartData()
        cd.categories = [str(p.get("label") or p.get("year")) for p in cap_series]
        cd.add_series("Solar (GW)", [float(p.get("solar_gw") or 0) for p in cap_series])
        cd.add_series("Wind (GW)", [float(p.get("wind_gw") or 0) for p in cap_series])
        gf = slide.shapes.add_chart(
            XL_CHART_TYPE.COLUMN_STACKED,
            Inches(lx + 0.12), Inches(ty + 0.48), Inches(lw - 0.24), Inches(lh - 0.64), cd,
        )
        ch = gf.chart
        ch.has_title = False
        ch.has_legend = True
        ch.legend.position = XL_LEGEND_POSITION.TOP
        ch.legend.include_in_layout = False
        ch.legend.font.name = FONT_NAME
        ch.legend.font.size = Pt(9.0)
        ch.legend.font.bold = True
        ch.plots[0].gap_width = 70

        for ser, clr in ((ch.series[0], SOLAR_YELLOW), (ch.series[1], WIND_GREEN)):
            ser.format.fill.solid()
            ser.format.fill.fore_color.rgb = clr
            ser.has_data_labels = True
            ser.data_labels.position = XL_LABEL_POSITION.CENTER
            ser.data_labels.number_format = "0"
            ser.data_labels.font.name = FONT_NAME
            ser.data_labels.font.size = Pt(8.5)
            ser.data_labels.font.bold = True
            ser.data_labels.font.color.rgb = DARK_TEXT

        ch.value_axis.visible = True
        ch.value_axis.minimum_scale = 0.0
        ch.value_axis.has_major_gridlines = True
        ch.value_axis.major_gridlines.format.line.color.rgb = DIVIDER_GRAY
        ch.value_axis.major_gridlines.format.line.width = Pt(0.5)
        ch.value_axis.tick_labels.number_format = "0"
        ch.value_axis.tick_labels.font.size = Pt(8.0)
        ch.value_axis.tick_labels.font.bold = True
        ch.value_axis.tick_labels.font.color.rgb = NAVY
        ch.category_axis.tick_labels.font.size = Pt(7.8)
        ch.category_axis.tick_labels.font.bold = True
        ch.category_axis.tick_labels.font.color.rgb = NAVY

    # Right Top Card: Max Solar & Wind Generation (GW)
    rx, rw, rh = lx + lw + 0.28, 6.26, 2.82
    _add_rect(slide, rx, ty, rw, rh, fill_color=CARD_BG, line_color=DIVIDER_GRAY, line_width_pt=0.9, rounded=True, adj=0.025)
    _add_card_top_accent(slide, rx, ty, rw, 0.06, SOLAR_AMBER, card_radius_in=0.08)
    _add_textbox(
        slide, rx + 0.14, ty + 0.10, rw - 0.28, 0.28,
        str(payload.get("gen_chart_title") or "MAX SOLAR & WIND GENERATION (GW)"),
        font_size=10.5, color=NAVY, bold=True, align=PP_ALIGN.CENTER, word_wrap=False, margin_lr=0.0,
    )

    gen_series = payload.get("re_gen_series") or []
    if gen_series:
        cd_g = CategoryChartData()
        cd_g.categories = [str(p.get("label") or p.get("year")) for p in gen_series]
        cd_g.add_series("Max Solar (GW)", [float(p.get("max_solar_gw") or 0) for p in gen_series])
        cd_g.add_series("Max Wind (GW)", [float(p.get("max_wind_gw") or 0) for p in gen_series])
        gfg = slide.shapes.add_chart(
            XL_CHART_TYPE.LINE_MARKERS,
            Inches(rx + 0.12), Inches(ty + 0.40), Inches(rw - 0.24), Inches(rh - 0.68), cd_g,
        )
        chg = gfg.chart
        chg.has_title = False
        chg.has_legend = True
        chg.legend.position = XL_LEGEND_POSITION.TOP
        chg.legend.include_in_layout = False
        chg.legend.font.size = Pt(8.5)
        chg.legend.font.bold = True

        for ser, clr in ((chg.series[0], SOLAR_AMBER), (chg.series[1], WIND_EMERALD)):
            ser.smooth = True
            ser.format.line.color.rgb = clr
            ser.format.line.width = Pt(2.5)
            ser.marker.size = 7
            ser.marker.format.fill.solid()
            ser.marker.format.fill.fore_color.rgb = clr
            ser.marker.format.line.color.rgb = WHITE
            ser.has_data_labels = True
            ser.data_labels.position = XL_LABEL_POSITION.ABOVE
            ser.data_labels.number_format = "0.0"
            ser.data_labels.font.name = FONT_NAME
            ser.data_labels.font.size = Pt(8.5)
            ser.data_labels.font.bold = True
            ser.data_labels.font.color.rgb = NAVY

        chg.value_axis.minimum_scale = 0.0
        max_g = max([float(p.get("max_solar_gw") or 0) for p in gen_series] + [float(p.get("max_wind_gw") or 0) for p in gen_series] + [10.0])
        chg.value_axis.maximum_scale = max_g * 1.25
        chg.value_axis.has_major_gridlines = True
        chg.value_axis.major_gridlines.format.line.color.rgb = DIVIDER_GRAY
        chg.value_axis.tick_labels.font.size = Pt(7.5)
        chg.category_axis.tick_labels.font.size = Pt(8.5)
        chg.category_axis.tick_labels.font.bold = True

        # Crisp caption showing exact peak dates for highest Solar & Wind generation
        sol_peak = max(gen_series, key=lambda p: float(p.get("max_solar_gw") or 0))
        wnd_peak = max(gen_series, key=lambda p: float(p.get("max_wind_gw") or 0))
        peak_note = f"Solar Peak: {float(sol_peak.get('max_solar_gw') or 0):.1f} GW ({sol_peak.get('max_solar_date') or '—'})   ·   Wind Peak: {float(wnd_peak.get('max_wind_gw') or 0):.1f} GW ({wnd_peak.get('max_wind_date') or '—'})"
        _add_textbox(
            slide, rx + 0.14, ty + rh - 0.25, rw - 0.28, 0.20,
            peak_note,
            font_size=7.4, color=DARK_TEXT, bold=True, align=PP_ALIGN.CENTER, word_wrap=False, margin_lr=0.0,
        )

    # Right Bottom Card: Quarterly Max BESS Despatch (MW)
    by = ty + rh + 0.24
    _add_rect(slide, rx, by, rw, rh, fill_color=CARD_BG, line_color=DIVIDER_GRAY, line_width_pt=0.9, rounded=True, adj=0.025)
    _add_card_top_accent(slide, rx, by, rw, 0.06, BESS_TEAL, card_radius_in=0.08)
    _add_textbox(
        slide, rx + 0.14, by + 0.10, rw - 0.28, 0.28,
        str(payload.get("bess_chart_title") or "QUARTERLY MAX BESS DESPATCH (MW)"),
        font_size=10.5, color=NAVY, bold=True, align=PP_ALIGN.CENTER, word_wrap=False, margin_lr=0.0,
    )

    bess = payload.get("bess_quarterly") or []
    if bess:
        cd_b = CategoryChartData()
        cd_b.categories = [
            f"{p.get('quarter', '')}\n({p.get('qoq_pct', 0):+.1f}%)" if p.get("has_qoq") else str(p.get("quarter", ""))
            for p in bess
        ]
        cd_b.add_series("Max BESS Despatch (MW)", [float(p.get("max_bess_mw") or 0) for p in bess])
        gfb = slide.shapes.add_chart(
            XL_CHART_TYPE.COLUMN_CLUSTERED,
            Inches(rx + 0.12), Inches(by + 0.42), Inches(rw - 0.24), Inches(rh - 0.52), cd_b,
        )
        chb = gfb.chart
        chb.has_title = False
        chb.has_legend = False
        chb.plots[0].gap_width = 75
        serb = chb.series[0]
        serb.format.fill.solid()
        serb.format.fill.fore_color.rgb = BESS_TEAL
        if len(bess) > 0:
            serb.points[len(bess) - 1].format.fill.solid()
            serb.points[len(bess) - 1].format.fill.fore_color.rgb = BESS_BLUE
        serb.has_data_labels = True
        serb.data_labels.position = XL_LABEL_POSITION.OUTSIDE_END
        serb.data_labels.number_format = '#,##0" MW"'
        serb.data_labels.font.name = FONT_NAME
        serb.data_labels.font.size = Pt(8.5)
        serb.data_labels.font.bold = True
        serb.data_labels.font.color.rgb = NAVY

        chb.value_axis.minimum_scale = 0.0
        max_b = max(float(p.get("max_bess_mw") or 0) for p in bess) or 1000.0
        chb.value_axis.maximum_scale = max_b * 1.25
        chb.value_axis.has_major_gridlines = True
        chb.value_axis.major_gridlines.format.line.color.rgb = DIVIDER_GRAY
        chb.value_axis.tick_labels.number_format = "#,##0"
        chb.value_axis.tick_labels.font.size = Pt(7.5)
        chb.category_axis.tick_labels.font.size = Pt(8.0)
        chb.category_axis.tick_labels.font.bold = True


# ─────────────────────────────────────────────────────────────────────────────
# STANDALONE + FULL 8-SLIDE CONSECUTIVE DECK EXPORTERS
# ─────────────────────────────────────────────────────────────────────────────

def add_ai_re_slide_to_presentation(prs: Presentation, payload: Dict[str, Any]) -> None:
    add_ai_re_bess_slide_to_presentation(prs, payload)


def generate_ai_demand_only_pptx(payload: Dict[str, Any]) -> io.BytesIO:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    add_ai_demand_only_slide_to_presentation(prs, payload)
    out = io.BytesIO()
    prs.save(out)
    out.seek(0)
    return out


def generate_ai_re_bess_pptx(payload: Dict[str, Any]) -> io.BytesIO:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    add_ai_re_bess_slide_to_presentation(prs, payload)
    out = io.BytesIO()
    prs.save(out)
    out.seek(0)
    return out


def generate_ai_re_pptx(payload: Dict[str, Any]) -> io.BytesIO:
    return generate_ai_re_bess_pptx(payload)


def generate_eight_slide_deck_pptx(s1, s2_dem, s3_re, s4_er, s5_ic, s6_cb, s7_freq, s8_states) -> io.BytesIO:
    """Consecutive deck order: All-India (1, 2, 3) -> ER (4, 5, 6) -> Frequency (7) -> ER States (8)."""
    buf1 = generate_decade_comparison_pptx(s1)
    prs = Presentation(buf1)
    if s2_dem:
        add_ai_demand_only_slide_to_presentation(prs, s2_dem)
    if s3_re:
        add_ai_re_bess_slide_to_presentation(prs, s3_re)
    if s4_er:
        add_er_slide_to_presentation(prs, s4_er)
    if s5_ic:
        add_er_ic_slide_to_presentation(prs, s5_ic)
    if s6_cb:
        add_cross_border_slide_to_presentation(prs, s6_cb)
    if s7_freq:
        add_freq_slide_to_presentation(prs, s7_freq)
    if s8_states:
        add_er_states_slide_to_presentation(prs, s8_states)
    out = io.BytesIO()
    prs.save(out)
    out.seek(0)
    return out


def generate_seven_slide_deck_pptx(s1, s2, s3, s4, s5, s6, s7) -> io.BytesIO:
    return generate_eight_slide_deck_pptx(s1, None, s7, s2, s3, s4, s5, s6)
