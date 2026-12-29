"""
Slide 5 builder: 'Frequency Max/Min Historical Trend (01.01.2011 onwards)'
- Top: 4 crisp KPI summary cards (All-Time Max, All-Time Min, Overall Avg, FVI improvement)
- Main: Native editable PowerPoint Line Chart showing Max / Avg / Min Frequency (Hz) from 2011 to present
"""

from __future__ import annotations

import io
from collections import defaultdict
from datetime import datetime
from typing import Any, Dict, List

from pptx import Presentation
from pptx.chart.data import CategoryChartData, XyChartData
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE, XL_LEGEND_POSITION, XL_MARKER_STYLE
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
    LOGO_PATH,
    MUTED_GRAY,
    NAVY,
    ORANGE_MAIN,
    SLATE_DARK,
    TEAL_MAIN,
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

KPI_BG = RGBColor(0xF8, 0xFA, 0xFC)
RED_ACCENT = RGBColor(0xDC, 0x26, 0x26)


def _short_dt(iso: str) -> str:
    try:
        return datetime.strptime(iso[:10], "%Y-%m-%d").strftime("%d %b %Y")
    except Exception:
        return str(iso)


def fetch_frequency_trend_slide_data(
    start_date: str = "2011-01-01",
    granularity: str = "daily",
) -> Dict[str, Any]:
    """
    Pull historical daily Frequency Max/Min/Avg/FVI from rtg_db.psp_data.pspFrequencyProfileMaxMin
    starting 2011-01-01 onwards. Defaults to 'daily' for crisp scatter plot; also supports
    'monthly' and 'yearly' aggregation.
    """
    g_raw = str(granularity or "daily").lower()
    gran = "yearly" if g_raw.startswith("y") else ("monthly" if g_raw.startswith("m") else "daily")
    mongo = MongoService()
    col = mongo.db["psp_data"]

    docs = list(
        col.find(
            {
                "date": {"$gte": start_date},
                "pspFrequencyProfileMaxMin": {"$exists": True, "$ne": []},
            },
            {
                "_id": 0,
                "date": 1,
                "pspFrequencyProfileMaxMin.MAX_FREQ": 1,
                "pspFrequencyProfileMaxMin.MIN_FREQ": 1,
                "pspFrequencyProfileMaxMin.AVERAGE_FREQUENCY": 1,
                "pspFrequencyProfileMaxMin.FREQ_VARIATION_INDEX": 1,
            },
        ).sort("date", 1)
    )

    buckets_max: Dict[str, float] = {}
    buckets_min: Dict[str, float] = {}
    buckets_avg: Dict[str, List[float]] = defaultdict(list)
    year_avg: Dict[str, List[float]] = defaultdict(list)
    year_fvi: Dict[str, List[float]] = defaultdict(list)

    all_avgs: List[float] = []
    latest_date = ""
    daily_points: List[Dict[str, Any]] = []

    for d in docs:
        dt = str(d.get("date") or "")[:10]
        if len(dt) < 10:
            continue
        arr = d.get("pspFrequencyProfileMaxMin") or []
        if not arr:
            continue
        row = arr[0]
        try:
            mx = float(row["MAX_FREQ"]) if row.get("MAX_FREQ") is not None else None
            mn = float(row["MIN_FREQ"]) if row.get("MIN_FREQ") is not None else None
            av = float(row["AVERAGE_FREQUENCY"]) if row.get("AVERAGE_FREQUENCY") is not None else None
            fvi = float(row["FREQ_VARIATION_INDEX"]) if row.get("FREQ_VARIATION_INDEX") is not None else None
        except (TypeError, ValueError):
            continue

        # Filter impossible corrupt outliers (normal Indian grid range 48.0 - 52.5 Hz)
        if mx is not None and not (48.0 <= mx <= 52.5):
            mx = None
        if mn is not None and not (47.5 <= mn <= 52.0):
            mn = None
        if av is not None and not (48.0 <= av <= 52.0):
            av = None

        if not latest_date or dt > latest_date:
            latest_date = dt

        yr = dt[:4]
        try:
            dt_obj = datetime.strptime(dt, "%Y-%m-%d")
            x_yr = round(dt_obj.year + (dt_obj.timetuple().tm_yday - 1) / 365.25, 4)
        except Exception:
            x_yr = float(yr)

        if gran == "daily" and (mx is not None or mn is not None or av is not None):
            daily_points.append({
                "period": dt,
                "label": dt,
                "x": x_yr,
                "max_freq": round(mx, 2) if mx is not None else None,
                "avg_freq": round(av, 3) if av is not None else None,
                "min_freq": round(mn, 2) if mn is not None else None,
            })

        bkey = dt[:4] if gran == "yearly" else dt[:7]

        if mx is not None:
            if mx > buckets_max.get(bkey, 0.0):
                buckets_max[bkey] = mx
        if mn is not None:
            if mn < buckets_min.get(bkey, 999.0):
                buckets_min[bkey] = mn
        if av is not None:
            buckets_avg[bkey].append(av)
            year_avg[yr].append(av)
            all_avgs.append(av)
        if fvi is not None and 0 <= fvi <= 10:
            year_fvi[yr].append(fvi)

    if gran == "daily":
        series: List[Dict[str, Any]] = daily_points
    else:
        series = []
        all_keys = sorted(set(buckets_max.keys()) | set(buckets_min.keys()) | set(buckets_avg.keys()))
        for k in all_keys:
            av_list = buckets_avg.get(k) or []
            avg_val = round(sum(av_list) / len(av_list), 3) if av_list else None
            lbl = k if gran == "yearly" else datetime.strptime(k + "-01", "%Y-%m-%d").strftime("%b '%y")
            series.append({
                "period": k,
                "label": lbl,
                "max_freq": round(buckets_max[k], 2) if k in buckets_max else None,
                "avg_freq": avg_val,
                "min_freq": round(buckets_min[k], 2) if k in buckets_min else None,
            })

    years_fvi_sorted = sorted(year_fvi.keys())
    first_fvi_yr = years_fvi_sorted[0] if years_fvi_sorted else ""
    last_fvi_yr = years_fvi_sorted[-1] if years_fvi_sorted else ""
    first_fvi = round(sum(year_fvi[first_fvi_yr]) / len(year_fvi[first_fvi_yr]), 3) if first_fvi_yr and year_fvi[first_fvi_yr] else 0.0
    last_fvi = round(sum(year_fvi[last_fvi_yr]) / len(year_fvi[last_fvi_yr]), 3) if last_fvi_yr and year_fvi[last_fvi_yr] else 0.0

    # Yearly average frequency stats to highlight grid frequency improvement toward 50.00 Hz
    yr_means: Dict[str, float] = {
        y: (sum(vals) / len(vals)) for y, vals in year_avg.items() if vals
    }
    avg_years_sorted = sorted(yr_means.keys())
    init_yr = avg_years_sorted[0] if avg_years_sorted else ""
    latest_yr = avg_years_sorted[-1] if avg_years_sorted else ""
    init_avg = yr_means[init_yr] if init_yr else None
    latest_avg = yr_means[latest_yr] if latest_yr else None
    # Best year = year whose average frequency is closest to nominal 50.00 Hz
    best_yr = min(avg_years_sorted, key=lambda y: abs(yr_means[y] - 50.0)) if avg_years_sorted else ""
    best_avg = yr_means[best_yr] if best_yr else None

    def _dev_sub(yr_str: str, val: float | None, extra: str = "") -> str:
        if not yr_str or val is None:
            return "—"
        dev = val - 50.0
        base = f"{yr_str} · {dev:+.3f} Hz vs 50.00"
        return f"{base} ({extra})" if extra else base

    kpis = [
        {
            "label": f"INITIAL YEAR AVG ({init_yr})" if init_yr else "INITIAL YEAR AVG",
            "value": f"{init_avg:.3f} Hz" if init_avg is not None else "—",
            "sub": _dev_sub(init_yr, init_avg),
            "color": "#E86A24",
        },
        {
            "label": f"BEST YEAR AVG ({best_yr})" if best_yr else "BEST YEAR AVG",
            "value": f"{best_avg:.3f} Hz" if best_avg is not None else "—",
            "sub": _dev_sub(best_yr, best_avg, "closest to 50 Hz"),
            "color": "#059669",
        },
        {
            "label": f"LATEST YEAR AVG ({latest_yr})" if latest_yr else "LATEST YEAR AVG",
            "value": f"{latest_avg:.3f} Hz" if latest_avg is not None else "—",
            "sub": _dev_sub(latest_yr, latest_avg, f"up to {_short_dt(latest_date)}"),
            "color": "#0E8A7D",
        },
        {
            "label": "FVI IMPROVEMENT",
            "value": f"{first_fvi:.2f} → {last_fvi:.2f}" if (first_fvi_yr and last_fvi_yr) else "—",
            "sub": f"{first_fvi_yr} vs {last_fvi_yr} avg FVI",
            "color": "#1D70B8",
        },
    ]

    return {
        "title": "Frequency Max/Min Historical Scatter Plot",
        "subtitle": f"Daily grid frequency profile from {_short_dt(start_date)} to {_short_dt(latest_date)} ({gran.capitalize()} view)",
        "chart_title": f"DAILY FREQUENCY MAX / AVG / MIN SCATTER ({start_date[:4]}–{latest_date[:4]})" if gran == "daily" else f"HISTORICAL FREQUENCY MAX / AVG / MIN TREND ({start_date[:4]}–{latest_date[:4]})",
        "footer_label": "Overview of Eastern Region",
        "start_date": start_date,
        "granularity": gran,
        "kpis": kpis,
        "series": series,
        "meta": {
            "start_date": start_date,
            "latest_date": latest_date,
            "days": len(docs),
            "points": len(series),
            "source": "rtg_db.psp_data.pspFrequencyProfileMaxMin",
        },
    }


def add_freq_slide_to_presentation(prs: Presentation, payload: Dict[str, Any]) -> None:
    """Append Slide 5 (Frequency Max/Min Historical Trend) to an existing Presentation."""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    slide.background.fill.solid()
    slide.background.fill.fore_color.rgb = WHITE

    # ── 1. HEADER BAND ───────────────────────────────────────────────────────
    _add_textbox(
        slide, 0.28, 0.14, 9.8, 0.48,
        str(payload.get("title") or "Frequency Max/Min Historical Trend"),
        font_size=26, color=NAVY, bold=True, align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.MIDDLE, word_wrap=False, margin_lr=0.0,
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

    # ── 2. TOP KPI STRIP (4 CARDS) ───────────────────────────────────────────
    kpis = payload.get("kpis") or []
    k_left, k_top, k_gap = 0.28, 1.04, 0.22
    n_k = max(len(kpis), 1)
    k_w = (12.77 - k_gap * (n_k - 1)) / n_k
    k_h = 0.92
    for i, k in enumerate(kpis):
        kx = k_left + i * (k_w + k_gap)
        accent = _hex_to_rgb(k.get("color") or "#1D70B8", BLUE_MAIN)
        _add_rect(slide, kx, k_top, k_w, k_h, fill_color=KPI_BG, line_color=DIVIDER_GRAY, line_width_pt=0.8, rounded=True, adj=0.08)
        _add_rect(slide, kx, k_top, 0.08, k_h, fill_color=accent, rounded=False)
        _add_textbox(slide, kx + 0.20, k_top + 0.10, k_w - 0.30, 0.22, str(k.get("label") or ""), font_size=8.8, color=MUTED_GRAY, bold=True, word_wrap=False, margin_lr=0.0)
        _add_textbox(slide, kx + 0.20, k_top + 0.32, k_w - 0.30, 0.32, str(k.get("value") or "—"), font_size=17.5, color=NAVY, bold=True, word_wrap=False, margin_lr=0.0)
        _add_textbox(slide, kx + 0.20, k_top + 0.64, k_w - 0.30, 0.20, str(k.get("sub") or ""), font_size=8.6, color=accent, bold=True, word_wrap=False, margin_lr=0.0)

    # ── 3. MAIN FULL-WIDTH NATIVE EDITABLE LINE CHART ────────────────────────
    c_left, c_top, c_w, c_h = 0.28, 2.16, 12.77, 4.78
    _add_rect(slide, c_left, c_top, c_w, c_h, fill_color=WHITE, line_color=DIVIDER_GRAY, line_width_pt=0.9, rounded=True, adj=0.025)
    _add_textbox(
        slide, c_left + 0.20, c_top + 0.10, c_w - 0.40, 0.30,
        str(payload.get("chart_title") or "HISTORICAL FREQUENCY MAX / AVG / MIN TREND"),
        font_size=11.5, color=NAVY, bold=True, align=PP_ALIGN.CENTER, word_wrap=False,
    )

    series_data = payload.get("series") or []
    gran = str(payload.get("granularity") or "daily").lower()
    vis_raw = payload.get("visible_series")
    visible = set(vis_raw) if vis_raw else {"max_freq", "avg_freq", "min_freq"}

    series_meta = [
        ("max_freq", "Max Freq (Hz)", ORANGE_MAIN, 1.8),
        ("avg_freq", "Avg Freq (Hz)", TEAL_MAIN, 2.0),
        ("min_freq", "Min Freq (Hz)", BLUE_MAIN, 1.8),
    ]
    active_meta = [m for m in series_meta if m[0] in visible] or series_meta

    if series_data:
        if gran == "daily":
            xy_data = XyChartData()
            for key, label_name, _, _ in active_meta:
                s = xy_data.add_series(label_name)
                for pt in series_data:
                    yv = pt.get(key)
                    xv = pt.get("x")
                    if yv is not None and xv is not None:
                        s.add_data_point(float(xv), float(yv))

            gf = slide.shapes.add_chart(
                XL_CHART_TYPE.XY_SCATTER,
                Inches(c_left + 0.18), Inches(c_top + 0.42), Inches(c_w - 0.36), Inches(c_h - 0.54), xy_data,
            )
            ch = gf.chart
            ch.has_title = False
            ch.has_legend = True
            ch.legend.position = XL_LEGEND_POSITION.TOP
            ch.legend.include_in_layout = False
            ch.legend.font.name = FONT_NAME
            ch.legend.font.size = Pt(9.5)
            ch.legend.font.bold = True

            for idx, (_, _, col, _) in enumerate(active_meta):
                ser = ch.series[idx]
                ser.format.line.fill.background()
                ser.marker.style = XL_MARKER_STYLE.CIRCLE
                ser.marker.size = 3
                ser.marker.format.fill.solid()
                ser.marker.format.fill.fore_color.rgb = col
                ser.marker.format.line.fill.background()

            ch.category_axis.minimum_scale = float(int(series_data[0].get("x") or 2011))
            ch.category_axis.maximum_scale = float(int(series_data[-1].get("x") or 2026) + 1)
            ch.category_axis.major_unit = 1.0
            ch.category_axis.tick_labels.number_format = "0"
            ch.category_axis.tick_labels.font.size = Pt(8.5)
            ch.category_axis.tick_labels.font.bold = True
            ch.category_axis.has_major_gridlines = True
            ch.category_axis.major_gridlines.format.line.color.rgb = DIVIDER_GRAY
        else:
            cd = CategoryChartData()
            cd.categories = [str(s.get("label") or "") for s in series_data]
            for key, label_name, _, _ in active_meta:
                cd.add_series(label_name, [s.get(key) for s in series_data])

            gf = slide.shapes.add_chart(
                XL_CHART_TYPE.LINE,
                Inches(c_left + 0.18), Inches(c_top + 0.42), Inches(c_w - 0.36), Inches(c_h - 0.54), cd,
            )
            ch = gf.chart
            ch.has_title = False
            ch.has_legend = True
            ch.legend.position = XL_LEGEND_POSITION.TOP
            ch.legend.include_in_layout = False
            ch.legend.font.name = FONT_NAME
            ch.legend.font.size = Pt(9.5)
            ch.legend.font.bold = True

            for idx, (_, _, col, width_pt) in enumerate(active_meta):
                ch.series[idx].format.line.color.rgb = col
                ch.series[idx].format.line.width = Pt(width_pt)

            ch.category_axis.tick_labels.font.size = Pt(8.0)
            try:
                if len(series_data) > 24:
                    ch.category_axis.tick_label_spacing = max(6, len(series_data) // 16)
            except Exception:
                pass

        ch.value_axis.has_major_gridlines = True
        ch.value_axis.major_gridlines.format.line.color.rgb = DIVIDER_GRAY
        ch.value_axis.tick_labels.font.size = Pt(8.5)
        ch.value_axis.tick_labels.number_format = "0.00"
        ch.value_axis.has_title = True
        ch.value_axis.axis_title.text_frame.text = "Frequency (Hz)"
        ch.value_axis.axis_title.text_frame.paragraphs[0].font.size = Pt(9.0)
        ch.value_axis.axis_title.text_frame.paragraphs[0].font.bold = True
        ch.value_axis.axis_title.text_frame.paragraphs[0].font.color.rgb = NAVY

    # ── 4. SHARED FOOTER BAR ─────────────────────────────────────────────────
    _add_rect(slide, 0.0, 7.18, 4.92, 0.32, fill_color=FOOTER_NAVY, rounded=True, adj=0.22)
    _add_rect(slide, 0.0, 7.34, 4.92, 0.16, fill_color=FOOTER_NAVY)
    _add_textbox(slide, 0.35, 7.18, 4.22, 0.32, str(payload.get("footer_label") or "Overview of Eastern Region"), font_size=10.5, color=ACCENT_ORANGE, bold=True, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE, word_wrap=False)
    _add_rect(slide, 10.65, 7.455, 2.683, 0.045, fill_color=ACCENT_GREEN)


def generate_freq_pptx(payload: Dict[str, Any]) -> io.BytesIO:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    add_freq_slide_to_presentation(prs, payload)
    out = io.BytesIO()
    prs.save(out)
    out.seek(0)
    return out


def generate_five_slide_deck_pptx(s1, s2, s3, s4, s5) -> io.BytesIO:
    buf1 = generate_decade_comparison_pptx(s1)
    prs = Presentation(buf1)
    add_er_slide_to_presentation(prs, s2)
    add_er_ic_slide_to_presentation(prs, s3)
    add_cross_border_slide_to_presentation(prs, s4)
    add_freq_slide_to_presentation(prs, s5)
    out = io.BytesIO()
    prs.save(out)
    out.seek(0)
    return out

