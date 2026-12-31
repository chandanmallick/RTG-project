"""
Small Window Analysis PPTX Service (2 Slides):
- Slide 1: Low / High Frequency Event — Daily share of time by frequency band (Native Editable Stacked Column Chart)
- Slide 2: Average Daily Frequency Profile (24-Hour Diurnal P10–P90 gradient ribbon + All-India Solar overlay + callouts)
"""

from __future__ import annotations

import base64
import io
import json
import logging
from collections import defaultdict
from datetime import date, datetime, timedelta
from threading import Lock
from time import monotonic
from typing import Any, Dict, List, Optional, Tuple

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.colors as mcolors
from matplotlib.collections import LineCollection
from matplotlib.patches import Patch
import numpy as np

from pptx import Presentation
from pptx.chart.data import CategoryChartData
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE, XL_LABEL_POSITION, XL_LEGEND_POSITION, XL_TICK_LABEL_POSITION
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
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
    _fit_picture_in_box,
)

logger = logging.getLogger("ppt_service_small_window")

# In-memory cache: key -> (timestamp, raw_day_dict)
_cache_lock = Lock()
_raw_cache: Dict[str, Tuple[float, Dict[str, Any]]] = {}
CACHE_TTL_SEC = 1800

LOW_BANDS = [
    {"key": "b1", "label": "49.70 – <49.90 Hz", "color": "#F2BE42", "text_color": "#1E293B"},
    {"key": "b2", "label": "49.50 – <49.70 Hz", "color": "#E86F38", "text_color": "#FFFFFF"},
    {"key": "b3", "label": "<49.50 Hz", "color": "#B81D32", "text_color": "#FFFFFF"},
]

HIGH_BANDS = [
    {"key": "b1", "label": ">50.05 – 50.15 Hz", "color": "#38BDF8", "text_color": "#0F172A"},
    {"key": "b2", "label": ">50.15 – 50.25 Hz", "color": "#F59E0B", "text_color": "#0F172A"},
    {"key": "b3", "label": ">50.25 Hz", "color": "#DC2626", "text_color": "#FFFFFF"},
]


def _hex_rgb(hex_str: str) -> RGBColor:
    h = str(hex_str or "#000000").lstrip("#")
    return RGBColor(int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def _load_window_frequency_and_solar(
    start_date: str,
    end_date: str,
    refresh: bool = False,
) -> Dict[str, Any]:
    """
    Loads curve frequency points day-by-day (up to 90 days) via PSP curve reader
    plus All-India 1-min Solar average profile from rtg_db['India 1 min Data'].
    """
    from routes.psp_routes import get_psp_config_with_curve_defaults, read_curve_file_series

    start = date.fromisoformat(start_date[:10])
    end = date.fromisoformat(end_date[:10])
    if end < start:
        start, end = end, start
    if (end - start).days > 92:
        raise ValueError("Please select up to 92 days (approx. 3 months) for Small Window Analysis.")

    s_iso, e_iso = start.isoformat(), end.isoformat()
    cache_key = f"{s_iso}|{e_iso}"
    with _cache_lock:
        hit = _raw_cache.get(cache_key)
        if hit and not refresh and (monotonic() - hit[0]) < CACHE_TTL_SEC:
            return hit[1]

    config = get_psp_config_with_curve_defaults()
    day_freqs: Dict[str, List[Tuple[int, float]]] = {}
    missing_days: List[str] = []

    curr = start
    while curr <= end:
        d_str = curr.isoformat()
        try:
            series, meta = read_curve_file_series(d_str, [], config, frequency_only=True)
            pts = (series.get("frequency") or []) if meta.get("available") else []
            if pts:
                day_list: List[Tuple[int, float]] = []
                for p in pts:
                    ts = str(p.get("timestamp") or "")
                    fv = p.get("frequency")
                    if fv is None:
                        continue
                    try:
                        f = float(fv)
                    except (TypeError, ValueError):
                        continue
                    if not (45.0 <= f <= 52.0):
                        continue
                    # Extract minute-of-day
                    mod = 0
                    if "T" in ts:
                        tpart = ts.split("T", 1)[1]
                        hh, mm = int(tpart[0:2]), int(tpart[3:5])
                        mod = hh * 60 + mm
                    elif " " in ts:
                        tpart = ts.split(" ", 1)[1]
                        hh, mm = int(tpart[0:2]), int(tpart[3:5])
                        mod = hh * 60 + mm
                    day_list.append((mod, f))
                if day_list:
                    day_freqs[d_str] = day_list
                else:
                    missing_days.append(d_str)
            else:
                missing_days.append(d_str)
        except Exception as exc:
            logger.warning("Curve frequency read failed for %s: %s", d_str, exc)
            missing_days.append(d_str)
        curr += timedelta(days=1)

    # Load All-India 1-min Solar average profile from India 1 min Data
    solar_by_min = np.zeros(1440, dtype=float)
    solar_counts = np.zeros(1440, dtype=int)
    try:
        mongo = MongoService()
        col = mongo.db["India 1 min Data"]
        for doc in col.find(
            {"date": {"$gte": s_iso, "$lte": e_iso}},
            {"_id": 0, "date": 1, "samples.time": 1, "samples.solar": 1},
        ):
            for smp in doc.get("samples") or []:
                sv = smp.get("solar")
                tstr = str(smp.get("time") or "")
                if sv is None or len(tstr) < 5:
                    continue
                try:
                    hh, mm = int(tstr[0:2]), int(tstr[3:5])
                    mod = hh * 60 + mm
                    val = float(sv)
                    if 0 <= mod < 1440 and np.isfinite(val) and val >= 0:
                        solar_by_min[mod] += val
                        solar_counts[mod] += 1
                except Exception:
                    continue
    except Exception as exc:
        logger.warning("India 1 min solar overlay load failed: %s", exc)

    solar_avg = np.where(solar_counts > 0, solar_by_min / np.maximum(solar_counts, 1), np.nan)
    has_solar = bool(np.any(solar_counts > 0) and np.nanmax(solar_avg) > 0)

    payload = {
        "start_date": s_iso,
        "end_date": e_iso,
        "day_freqs": day_freqs,
        "missing_days": missing_days,
        "solar_avg": solar_avg.tolist() if has_solar else None,
        "has_solar": has_solar,
    }
    with _cache_lock:
        _raw_cache[cache_key] = (monotonic(), payload)
    return payload


def _fmt_dmy(iso: str) -> str:
    return datetime.strptime(iso[:10], "%Y-%m-%d").strftime("%d.%m.%Y")


def _fmt_dmony(iso: str) -> str:
    return datetime.strptime(iso[:10], "%Y-%m-%d").strftime("%d %b %Y")


def _fmt_mod(mod: int) -> str:
    mod = max(0, min(1439, int(mod)))
    return f"{mod // 60:02d}:{mod % 60:02d}"


def _render_diurnal_png(
    diurnal_stats: Dict[str, Any],
    mode: str,
    start_date: str,
    end_date: str,
    solar_avg: Optional[List[float]] = None,
) -> bytes:
    """
    Renders publication-grade 24-hour diurnal frequency profile matching reference Image 2:
    - Vertical color-gradient P10–P90 band (Blue > 50.05, Mint 49.90–50.05, Yellow/Orange 49.50–49.90, Red < 49.50)
    - IEGC 50.05 Hz / 49.90 Hz & UFR 49.50 Hz dashed lines
    - All-India Solar normalized curve overlay (if available)
    - Morning & Evening callout boxes, Statistical Observation box, and Min/Max F annotation
    """
    mins = np.array(diurnal_stats["minutes"], dtype=float)
    hours = mins / 60.0
    p10 = np.array(diurnal_stats["p10"], dtype=float)
    p90 = np.array(diurnal_stats["p90"], dtype=float)
    mean_arr = np.array(diurnal_stats["mean"], dtype=float)

    y_min_data = float(np.nanmin(p10))
    y_max_data = float(np.nanmax(p90))
    y_lo = min(49.37, y_min_data - 0.06)
    y_hi = max(50.30, y_max_data + 0.05)

    fig, ax = plt.subplots(figsize=(11.8, 5.55), dpi=220)
    fig.patch.set_facecolor("#FFFFFF")
    ax.set_facecolor("#FFFFFF")

    # Build vertical color gradient image masked strictly to the P10–P90 envelope
    cmap = mcolors.LinearSegmentedColormap.from_list(
        "freq_band_grad",
        [
            (0.00, "#E11D48"),  # deep red (< 49.50)
            (0.28, "#FB7185"),  # coral red
            (0.50, "#FBBF24"),  # warm amber/yellow (49.70–49.90)
            (0.68, "#6EE7B7"),  # mint green (49.90–50.05)
            (0.84, "#60A5FA"),  # sky blue (> 50.05)
            (1.00, "#3B82F6"),  # blue peak
        ],
    )
    # Normalize color scale smoothly over [49.45, 50.20]
    norm_min, norm_max = 49.45, 50.20
    ny = 240
    nx = len(hours)
    yy = np.linspace(y_lo, y_hi, ny)
    grad = np.tile(np.linspace(y_lo, y_hi, ny)[:, None], (1, nx))
    grad_norm = np.clip((grad - norm_min) / (norm_max - norm_min), 0.0, 1.0)
    rgba = cmap(grad_norm)

    # Alpha mask: visible only between p10 and p90
    p10_2d = p10[None, :]
    p90_2d = p90[None, :]
    inside = (yy[:, None] >= p10_2d) & (yy[:, None] <= p90_2d)
    rgba[:, :, 3] = np.where(inside, 0.78, 0.0)

    ax.imshow(
        rgba,
        origin="lower",
        aspect="auto",
        extent=[hours[0], hours[-1], y_lo, y_hi],
        zorder=2,
        interpolation="bilinear",
    )

    # Reference threshold lines
    ax.axhline(50.05, color="#0D9488", linestyle="--", linewidth=1.25, zorder=4)
    ax.axhline(49.90, color="#1E293B", linestyle="--", linewidth=1.25, zorder=4)
    ax.axhline(49.50, color="#DC2626", linestyle="--", linewidth=1.15, zorder=4)

    # Subtle grid
    ax.grid(True, linestyle="-", linewidth=0.45, color="#E2E8F0", zorder=1)

    # All-India Solar overlay (black smooth line, scaled cleanly to bottom -> 49.88 Hz)
    if solar_avg and len(solar_avg) == 1440:
        s_arr = np.array(solar_avg, dtype=float)
        valid_s = np.isfinite(s_arr)
        if np.any(valid_s) and np.nanmax(s_arr) > 0:
            s_max = float(np.nanmax(s_arr))
            s_min_plot = y_lo + 0.008
            s_top_plot = 49.88
            s_y = s_min_plot + (np.nan_to_num(s_arr, nan=0.0) / s_max) * (s_top_plot - s_min_plot)
            s_hours = np.arange(1440) / 60.0
            ax.plot(s_hours, s_y, color="#0F172A", linewidth=2.1, zorder=5, label="All India solar")
            ax.text(11.9, 49.99, "All India solar", fontsize=10, color="#475569", ha="center", va="center", zorder=6)
            ax.annotate(
                "All India solar",
                xy=(14.0, float(s_y[14 * 60])),
                xytext=(12.2, 49.64),
                ha="center",
                va="center",
                fontsize=11,
                fontweight="bold",
                color="#475569",
                arrowprops=dict(arrowstyle="->", color="#65A30D", lw=2.0),
                zorder=6,
            )

    # Callout annotations: morning & evening dips (low mode) or midday & night peaks (high mode)
    bbox_props = dict(boxstyle="round,pad=0.32", facecolor="#EEF2FF", edgecolor="#60A5FA", linewidth=0.9)
    if mode == "low":
        morn_idx = np.where((hours >= 4.0) & (hours <= 9.0))[0]
        if len(morn_idx):
            mi = morn_idx[int(np.nanargmin(mean_arr[morn_idx]))]
            ax.annotate(
                f"Average {mean_arr[mi]:.3f} Hz at {_fmt_mod(mins[mi])}",
                xy=(hours[mi], mean_arr[mi]),
                xytext=(max(1.5, hours[mi] - 0.1), max(y_lo + 0.18, mean_arr[mi] - 0.25)),
                fontsize=8.2,
                fontweight="bold",
                color="#1D4ED8",
                bbox=bbox_props,
                arrowprops=dict(arrowstyle="->", color="#1D4ED8", lw=1.2),
                zorder=7,
            )
        eve_idx = np.where((hours >= 16.0) & (hours <= 22.0))[0]
        if len(eve_idx):
            ei = eve_idx[int(np.nanargmin(mean_arr[eve_idx]))]
            ax.annotate(
                f"Average {mean_arr[ei]:.3f} Hz at {_fmt_mod(mins[ei])}",
                xy=(hours[ei], mean_arr[ei]),
                xytext=(min(21.5, hours[ei] - 2.2), max(y_lo + 0.16, mean_arr[ei] - 0.08)),
                fontsize=8.2,
                fontweight="bold",
                color="#1D4ED8",
                bbox=bbox_props,
                arrowprops=dict(arrowstyle="->", color="#1D4ED8", lw=1.2),
                zorder=7,
            )
    else:
        noon_idx = np.where((hours >= 7.0) & (hours <= 16.0))[0]
        if len(noon_idx):
            ni = noon_idx[int(np.nanargmax(mean_arr[noon_idx]))]
            ax.annotate(
                f"Average {mean_arr[ni]:.3f} Hz at {_fmt_mod(mins[ni])}",
                xy=(hours[ni], mean_arr[ni]),
                xytext=(hours[ni], min(y_hi - 0.08, mean_arr[ni] + 0.14)),
                ha="center",
                fontsize=8.2,
                fontweight="bold",
                color="#1D4ED8",
                bbox=bbox_props,
                arrowprops=dict(arrowstyle="->", color="#1D4ED8", lw=1.2),
                zorder=7,
            )

    # Bottom-left Statistical Observation box
    stat_text = (
        f"Statistical Observation:\n"
        f"• 1 day in 10 below {diurnal_stats['p10_extreme']:.3f} Hz at {diurnal_stats['p10_extreme_time']}\n"
        f"• Days analyzed: {diurnal_stats['days_analyzed']}"
    )
    if mode == "high":
        stat_text = (
            f"Statistical Observation:\n"
            f"• 1 day in 10 above {diurnal_stats['p90_extreme']:.3f} Hz at {diurnal_stats['p90_extreme_time']}\n"
            f"• Days analyzed: {diurnal_stats['days_analyzed']}"
        )
    ax.text(
        0.015,
        0.04,
        stat_text,
        transform=ax.transAxes,
        fontsize=8.0,
        color="#334155",
        va="bottom",
        ha="left",
        bbox=dict(boxstyle="round,pad=0.45", facecolor="#F1F5F9", edgecolor="#CBD5E1", linewidth=0.9),
        zorder=8,
    )

    # Bottom-right Min F / Max F callout
    extreme_txt = (
        f"Min F = {diurnal_stats['abs_min']:.3f} Hz"
        if mode == "low"
        else f"Max F = {diurnal_stats['abs_max']:.3f} Hz"
    )
    ax.text(
        0.96,
        0.04,
        extreme_txt,
        transform=ax.transAxes,
        fontsize=14,
        fontweight="bold",
        color="#0F172A",
        va="bottom",
        ha="right",
        zorder=8,
    )

    # Legend (top-right)
    legend_handles = [
        Patch(facecolor="#FDE68A", edgecolor="#60A5FA", linewidth=0.7, label="Middle 80% of days (10th–90th percentile)"),
        plt.Line2D([0], [0], color="#0D9488", linestyle="--", lw=1.3, label="50.05 Hz - IEGC upper band"),
        plt.Line2D([0], [0], color="#1E293B", linestyle="--", lw=1.3, label="49.90 Hz - IEGC lower band"),
        plt.Line2D([0], [0], color="#DC2626", linestyle="--", lw=1.3, label="49.50 Hz - UFR stage"),
    ]
    ax.legend(
        handles=legend_handles,
        loc="upper right",
        fontsize=7.8,
        frameon=True,
        facecolor="#FFFFFF",
        edgecolor="#CBD5E1",
        framealpha=0.95,
    )

    # Axes styling
    ax.set_xlim(0.0, 24.0)
    ax.set_ylim(y_lo, y_hi)
    ax.set_xticks(np.arange(0, 25, 2))
    ax.set_xticklabels([f"{h:02d}:00" for h in range(0, 25, 2)], fontsize=9, fontweight="bold", color="#0F172A")
    ax.yaxis.set_major_formatter(plt.FormatStrFormatter("%.2f"))
    ax.tick_params(axis="y", labelsize=9, colors="#0F172A")
    ax.set_xlabel("Time of Day (Hours IST)", fontsize=10.5, fontweight="bold", color="#0F172A", labelpad=6)
    ax.set_ylabel("Frequency (Hz)", fontsize=10.5, fontweight="bold", color="#0F172A", labelpad=6)
    ax.set_title(
        f"Average Daily Frequency Profile (24-Hour Diurnal) — {_fmt_dmony(start_date)} – {_fmt_dmony(end_date)}",
        fontsize=12.5,
        fontweight="bold",
        color="#0F172A",
        pad=10,
    )

    for spine in ax.spines.values():
        spine.set_edgecolor("#475569")
        spine.set_linewidth(0.85)

    plt.tight_layout(pad=0.8)
    buf = io.BytesIO()
    fig.savefig(buf, format="png", dpi=220, facecolor="#FFFFFF")
    plt.close(fig)
    return buf.getvalue()


def fetch_small_window_data(
    start_date: str,
    end_date: str,
    mode: str = "low",
    refresh: bool = False,
) -> Dict[str, Any]:
    """
    Computes both Small Window Analysis slides:
      - Slide 1: Daily stacked frequency-band share (%)
      - Slide 2: 24-hour diurnal P10/P90/Mean curve + rendered preview PNG (base64)
    """
    norm_mode = "high" if str(mode or "low").lower().startswith("h") else "low"
    raw = _load_window_frequency_and_solar(start_date, end_date, refresh=refresh)
    day_freqs: Dict[str, List[Tuple[int, float]]] = raw["day_freqs"]
    if not day_freqs:
        raise ValueError(f"No Curve frequency files found between {raw['start_date']} and {raw['end_date']}.")

    bands_meta = HIGH_BANDS if norm_mode == "high" else LOW_BANDS
    daily_rows: List[Dict[str, Any]] = []
    month_transitions: List[Dict[str, Any]] = []
    prev_ym: Optional[Tuple[int, int]] = None

    # Matrix for diurnal percentiles (minute-of-day -> list of daily frequencies)
    by_minute: Dict[int, List[float]] = defaultdict(list)
    abs_min = 999.0
    abs_max = -999.0
    abs_min_info = ("", "00:00")
    abs_max_info = ("", "00:00")

    sorted_days = sorted(day_freqs.keys())
    for idx, d_str in enumerate(sorted_days):
        pts = day_freqs[d_str]
        arr = np.array([f for _, f in pts], dtype=float)
        n = len(arr)
        if n == 0:
            continue

        if norm_mode == "low":
            c1 = int(np.sum((arr >= 49.70) & (arr < 49.90)))
            c2 = int(np.sum((arr >= 49.50) & (arr < 49.70)))
            c3 = int(np.sum(arr < 49.50))
        else:
            c1 = int(np.sum((arr > 50.05) & (arr <= 50.15)))
            c2 = int(np.sum((arr > 50.15) & (arr <= 50.25)))
            c3 = int(np.sum(arr > 50.25))

        p1 = round((c1 / n) * 100.0, 1)
        p2 = round((c2 / n) * 100.0, 1)
        p3 = round((c3 / n) * 100.0, 1)
        tot = round(((c1 + c2 + c3) / n) * 100.0, 1)

        dt_obj = datetime.strptime(d_str, "%Y-%m-%d")
        ym = (dt_obj.year, dt_obj.month)
        if prev_ym is not None and ym != prev_ym:
            month_transitions.append({
                "index": idx,
                "date": d_str,
                "label": dt_obj.strftime("%B %Y") + " →",
            })
        prev_ym = ym

        daily_rows.append({
            "date": d_str,
            "label": dt_obj.strftime("%d-%b"),
            "b1": p1,
            "b2": p2,
            "b3": p3,
            "total": tot,
            "min_f": round(float(np.min(arr)), 3),
            "max_f": round(float(np.max(arr)), 3),
            "avg_f": round(float(np.mean(arr)), 3),
            "samples": n,
        })

        # Track extremes and minute-of-day distribution (use 1 value per minute per day)
        day_min_idx = int(np.argmin(arr))
        day_max_idx = int(np.argmax(arr))
        if float(arr[day_min_idx]) < abs_min:
            abs_min = float(arr[day_min_idx])
            abs_min_info = (d_str, _fmt_mod(pts[day_min_idx][0]))
        if float(arr[day_max_idx]) > abs_max:
            abs_max = float(arr[day_max_idx])
            abs_max_info = (d_str, _fmt_mod(pts[day_max_idx][0]))

        per_day_mod: Dict[int, List[float]] = defaultdict(list)
        for mod, f in pts:
            per_day_mod[mod].append(f)
        for mod, vals in per_day_mod.items():
            by_minute[mod].append(float(np.mean(vals)))

    minutes_sorted = sorted(by_minute.keys())
    p10_list, p90_list, mean_list = [], [], []
    for mod in minutes_sorted:
        vals = np.array(by_minute[mod], dtype=float)
        p10_list.append(round(float(np.percentile(vals, 10)), 4))
        p90_list.append(round(float(np.percentile(vals, 90)), 4))
        mean_list.append(round(float(np.mean(vals)), 4))

    p10_arr = np.array(p10_list, dtype=float)
    p90_arr = np.array(p90_list, dtype=float)
    p10_ext_i = int(np.argmin(p10_arr))
    p90_ext_i = int(np.argmax(p90_arr))

    diurnal_stats = {
        "minutes": minutes_sorted,
        "p10": p10_list,
        "p90": p90_list,
        "mean": mean_list,
        "p10_extreme": round(float(p10_arr[p10_ext_i]), 3),
        "p10_extreme_time": _fmt_mod(minutes_sorted[p10_ext_i]),
        "p90_extreme": round(float(p90_arr[p90_ext_i]), 3),
        "p90_extreme_time": _fmt_mod(minutes_sorted[p90_ext_i]),
        "abs_min": round(abs_min, 3),
        "abs_min_date": abs_min_info[0],
        "abs_min_time": abs_min_info[1],
        "abs_max": round(abs_max, 3),
        "abs_max_date": abs_max_info[0],
        "abs_max_time": abs_max_info[1],
        "days_analyzed": len(daily_rows),
    }

    diurnal_png = _render_diurnal_png(
        diurnal_stats,
        norm_mode,
        raw["start_date"],
        raw["end_date"],
        solar_avg=raw["solar_avg"],
    )
    diurnal_b64 = "data:image/png;base64," + base64.b64encode(diurnal_png).decode("ascii")

    # Downsampled 5-min points for lightweight JSON/React if ever needed
    title_s1 = "Low Frequency Event" if norm_mode == "low" else "High Frequency Event"
    chart_title_s1 = (
        f"Daily share of time below 49.90 Hz by frequency band, {_fmt_dmy(raw['start_date'])} – {_fmt_dmy(raw['end_date'])}"
        if norm_mode == "low"
        else f"Daily share of time above 50.05 Hz by frequency band, {_fmt_dmy(raw['start_date'])} – {_fmt_dmy(raw['end_date'])}"
    )

    avg_violation_pct = round(float(np.mean([r["total"] for r in daily_rows])), 2) if daily_rows else 0.0
    max_row = max(daily_rows, key=lambda r: r["total"]) if daily_rows else None

    return {
        "mode": norm_mode,
        "start_date": raw["start_date"],
        "end_date": raw["end_date"],
        "days_analyzed": len(daily_rows),
        "missing_days": raw["missing_days"],
        "has_solar": raw["has_solar"],
        "title_slide1": title_s1,
        "subtitle_slide1": "Frequency Profile",
        "chart_title_slide1": chart_title_s1,
        "bands": bands_meta,
        "daily_rows": daily_rows,
        "month_transitions": month_transitions,
        "kpis": {
            "avg_violation_pct": avg_violation_pct,
            "peak_day_pct": max_row["total"] if max_row else 0.0,
            "peak_day_label": max_row["label"] if max_row else "—",
            "abs_min": diurnal_stats["abs_min"],
            "abs_min_time": diurnal_stats["abs_min_time"],
            "abs_max": diurnal_stats["abs_max"],
            "abs_max_time": diurnal_stats["abs_max_time"],
        },
        "diurnal_stats": {
            "p10_extreme": diurnal_stats["p10_extreme"],
            "p10_extreme_time": diurnal_stats["p10_extreme_time"],
            "p90_extreme": diurnal_stats["p90_extreme"],
            "p90_extreme_time": diurnal_stats["p90_extreme_time"],
            "abs_min": diurnal_stats["abs_min"],
            "abs_max": diurnal_stats["abs_max"],
            "days_analyzed": diurnal_stats["days_analyzed"],
        },
        "diurnal_image_base64": diurnal_b64,
    }


def _add_shared_header(slide, title: str, subtitle: str, custom_logo_base64: Optional[str] = None):
    _add_textbox(
        slide, Inches(0.45), Inches(0.20), Inches(10.6), Inches(0.46),
        title, font_size=24, bold=True, color=NAVY,
    )
    _add_textbox(
        slide, Inches(0.45), Inches(0.62), Inches(10.6), Inches(0.28),
        subtitle, font_size=12, bold=True, color=ACCENT_GREEN,
    )
    logo_bytes = _decode_data_url(custom_logo_base64)
    if logo_bytes:
        slide.shapes.add_picture(io.BytesIO(logo_bytes), Inches(11.45), Inches(0.14), height=Inches(0.70))
    elif LOGO_PATH.exists():
        slide.shapes.add_picture(str(LOGO_PATH), Inches(11.45), Inches(0.14), height=Inches(0.70))

    # Divider line: thin orange rule with thick green left segment
    _add_rect(slide, Inches(0.45), Inches(0.95), Inches(12.43), Inches(0.025), ACCENT_ORANGE)
    _add_rect(slide, Inches(0.45), Inches(0.925), Inches(1.30), Inches(0.075), ACCENT_GREEN)


def _add_footer(slide, text: str = "Small Window Frequency Analysis"):
    _add_rect(slide, Inches(0.45), Inches(7.10), Inches(4.2), Inches(0.32), FOOTER_NAVY)
    _add_textbox(
        slide, Inches(0.55), Inches(7.12), Inches(4.0), Inches(0.28),
        text, font_size=9.5, bold=True, color=RGBColor(0xFD, 0xBA, 0x74),
        align=PP_ALIGN.CENTER,
    )


def add_small_window_band_slide(prs: Presentation, data: Dict[str, Any], custom_logo_base64: Optional[str] = None):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    slide.background.fill.solid()
    slide.background.fill.fore_color.rgb = WHITE

    _add_shared_header(
        slide,
        data.get("title_slide1") or "Low Frequency Event",
        data.get("subtitle_slide1") or "Frequency Profile",
        custom_logo_base64=custom_logo_base64,
    )

    _add_textbox(
        slide, Inches(0.45), Inches(1.10), Inches(12.43), Inches(0.36),
        data.get("chart_title_slide1") or "Daily share of time by frequency band",
        font_size=14, bold=True, color=SLATE_DARK, align=PP_ALIGN.CENTER,
    )

    rows = data.get("daily_rows") or []
    bands = data.get("bands") or LOW_BANDS
    if rows:
        cdata = CategoryChartData()
        cdata.categories = [r["label"] for r in rows]
        for b in bands:
            cdata.add_series(b["label"], [round(float(r.get(b["key"], 0.0)), 1) for r in rows])

        chart_shape = slide.shapes.add_chart(
            XL_CHART_TYPE.COLUMN_STACKED,
            Inches(0.38), Inches(1.52), Inches(12.55), Inches(5.42),
            cdata,
        )
        chart = chart_shape.chart
        chart.has_title = False
        chart.has_legend = True
        chart.legend.position = XL_LEGEND_POSITION.TOP
        chart.legend.include_in_layout = False
        chart.legend.font.name = FONT_NAME
        chart.legend.font.size = Pt(10.5)
        chart.legend.font.bold = True

        plot = chart.plots[0]
        plot.gap_width = 38
        plot.overlap = 100

        for idx, b in enumerate(bands):
            ser = plot.series[idx]
            ser.format.fill.solid()
            ser.format.fill.fore_color.rgb = _hex_rgb(b["color"])
            ser.format.line.fill.background()
            ser.has_data_labels = True
            dl = ser.data_labels
            dl.show_value = True
            dl.number_format = '0.0'
            dl.position = XL_LABEL_POSITION.CENTER
            dl.font.name = FONT_NAME
            dl.font.size = Pt(7 if len(rows) > 25 else 8.5)
            dl.font.bold = True
            dl.font.color.rgb = _hex_rgb(b.get("text_color", "#1E293B"))

        val_ax = chart.value_axis
        val_ax.has_major_gridlines = True
        val_ax.major_gridlines.format.line.color.rgb = DIVIDER_GRAY
        val_ax.major_gridlines.format.line.width = Pt(0.5)
        val_ax.tick_labels.font.name = FONT_NAME
        val_ax.tick_labels.font.size = Pt(9.5)
        val_ax.tick_labels.number_format = '0'
        val_ax.has_title = True
        val_ax.axis_title.text_frame.text = "Share of the day (%)"
        val_ax.axis_title.text_frame.paragraphs[0].font.name = FONT_NAME
        val_ax.axis_title.text_frame.paragraphs[0].font.size = Pt(10.5)
        val_ax.axis_title.text_frame.paragraphs[0].font.bold = True
        val_ax.minimum_scale = 0.0

        cat_ax = chart.category_axis
        cat_ax.tick_labels.font.name = FONT_NAME
        cat_ax.tick_labels.font.size = Pt(7.5 if len(rows) > 25 else 8.5)
        cat_ax.tick_label_position = XL_TICK_LABEL_POSITION.LOW
        cat_ax.has_title = True
        cat_ax.axis_title.text_frame.text = "Date"
        cat_ax.axis_title.text_frame.paragraphs[0].font.name = FONT_NAME
        cat_ax.axis_title.text_frame.paragraphs[0].font.size = Pt(10.5)
        cat_ax.axis_title.text_frame.paragraphs[0].font.bold = True

    _add_footer(slide, f"Small Window Analysis · {data.get('days_analyzed', 0)} day(s)")


def add_small_window_diurnal_slide(prs: Presentation, data: Dict[str, Any], custom_logo_base64: Optional[str] = None):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    slide.background.fill.solid()
    slide.background.fill.fore_color.rgb = WHITE

    _add_shared_header(
        slide,
        "Average Daily Frequency Profile",
        f"24-Hour Diurnal Distribution · {_fmt_dmony(data['start_date'])} – {_fmt_dmony(data['end_date'])}",
        custom_logo_base64=custom_logo_base64,
    )

    img_bytes = _decode_data_url(data.get("diurnal_image_base64"))
    if img_bytes:
        slide.shapes.add_picture(io.BytesIO(img_bytes), Inches(0.42), Inches(1.08), width=Inches(12.49))

    _add_footer(slide, f"Small Window Analysis · {data.get('days_analyzed', 0)} day(s)")


def generate_small_window_pptx(
    data: Dict[str, Any],
    slide_choice: str = "both",
    custom_logo_base64: Optional[str] = None,
) -> bytes:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    choice = str(slide_choice or "both").lower()
    if choice in ("both", "band", "1"):
        add_small_window_band_slide(prs, data, custom_logo_base64=custom_logo_base64)
    if choice in ("both", "diurnal", "2"):
        add_small_window_diurnal_slide(prs, data, custom_logo_base64=custom_logo_base64)

    buf = io.BytesIO()
    prs.save(buf)
    return buf.getvalue()
