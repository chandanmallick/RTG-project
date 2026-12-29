"""
World-class editable PowerPoint (.pptx) generator for GRID-INDIA Analytics.
Builds native 16:9 (13.333" x 7.5") slides using python-pptx where every
shape, label, value, growth bar, vertical category rail, and divider is
100% editable inside PowerPoint / Google Slides / LibreOffice Impress.
"""

from __future__ import annotations

import base64
import io
import json
import logging
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

from PIL import Image
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.oxml.xmlchemy import OxmlElement
from pptx.util import Inches, Pt

from services.db_handler import MongoService

logger = logging.getLogger("ppt_service")

# Project paths
BACKEND_DIR = Path(__file__).resolve().parent.parent
PROJECT_ROOT = BACKEND_DIR.parent
LOGO_PATH = PROJECT_ROOT / "frontend" / "public" / "logo.png"
ER_BOUNDARIES_PATH = PROJECT_ROOT / "frontend" / "public" / "geodata" / "eastern_region_boundaries.json"
ER_GRID_GEOJSON_PATH = BACKEND_DIR / "data" / "power_map" / "eastern_region_power_grid.geojson"
GENERATED_ASSETS_DIR = BACKEND_DIR / "uploads" / "ppt_assets"
INDIA_MAP_PNG = GENERATED_ASSETS_DIR / "india_transmission_map.png"
DEFAULT_MAP_PNG = GENERATED_ASSETS_DIR / "er_grid_map_preview.png"

# Executive GRID-INDIA Palette (matches reference slide exactly)
NAVY = RGBColor(0x13, 0x3B, 0x5C)           # #133B5C — title / Today header
FOOTER_NAVY = RGBColor(0x0A, 0x25, 0x40)    # #0A2540 — bottom footer pill
SLATE_DARK = RGBColor(0x1F, 0x3A, 0x4D)     # #1F3A4D — caption line 1 / row labels
VALUE_DARK = RGBColor(0x1E, 0x29, 0x3B)     # #1E293B — growth multiplier text
MUTED_GRAY = RGBColor(0x64, 0x74, 0x8B)     # #64748B — headers / base values / caption line 2
DIVIDER_GRAY = RGBColor(0xE2, 0xE8, 0xF0)   # #E2E8F0 — subtle row dividers
BORDER_SOFT = RGBColor(0xCB, 0xD5, 0xE1)    # #CBD5E1 — header rule
WHITE = RGBColor(0xFF, 0xFF, 0xFF)

ACCENT_ORANGE = RGBColor(0xF2, 0x7A, 0x24)  # #F27A24 — header rule & footer text
ACCENT_GREEN = RGBColor(0x00, 0xA8, 0x59)   # #00A859 — header left anchor

BLUE_MAIN = RGBColor(0x1D, 0x70, 0xB8)      # #1D70B8 — DEMAND rail & values
BLUE_BAR = RGBColor(0x2B, 0x78, 0xC5)       # #2B78C5 — DEMAND growth bar
BLUE_TINT = RGBColor(0xE8, 0xF2, 0xFC)      # #E8F2FC — highlight row 4

ORANGE_MAIN = RGBColor(0xE8, 0x6A, 0x24)    # #E86A24 — GENERATION rail & values
ORANGE_TINT = RGBColor(0xFD, 0xEC, 0xE4)    # #FDECE4 — highlight renewables row

TEAL_MAIN = RGBColor(0x0E, 0x8A, 0x7D)      # #0E8A7D — NETWORK rail & values
TEAL_TINT = RGBColor(0xE6, 0xF5, 0xF2)      # #E6F5F2 — highlight STATCOMs row

FONT_NAME = "Calibri"


def _hex_to_rgb(hex_str: str, fallback: RGBColor) -> RGBColor:
    s = str(hex_str or "").strip().lstrip("#")
    if len(s) != 6:
        return fallback
    try:
        return RGBColor(int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16))
    except ValueError:
        return fallback


def _fy_bounds(fy_label: str) -> Tuple[str, str]:
    cleaned = str(fy_label or "").upper().replace("FY", "").strip()
    start_year = int(cleaned.split("-")[0])
    return f"{start_year}-04-01", f"{start_year + 1}-03-31"


def _is_solar_peak_time(t: Any) -> bool:
    if not t or ":" not in str(t):
        return False
    parts = str(t).strip().split(":")
    try:
        hh, mm = int(parts[0]), int(parts[1])
    except Exception:
        return False
    mins = hh * 60 + mm
    return 10 * 60 <= mins <= 18 * 60


def _fmt_ratio(base: Optional[float], curr: Optional[float]) -> Tuple[Optional[float], str]:
    if not base or not curr or base <= 0:
        return None, "—"
    ratio = curr / base
    return round(ratio, 2), f"×{ratio:.1f}"


def _short_date(iso: Optional[str]) -> str:
    if not iso:
        return ""
    try:
        return datetime.strptime(iso[:10], "%Y-%m-%d").strftime("%d %b %Y")
    except Exception:
        return str(iso)


def get_available_financial_years() -> List[str]:
    mongo = MongoService()
    col = mongo.db["all_india_15min_demand"]
    first = col.find_one({}, {"date": 1, "_id": 0}, sort=[("date", 1)])
    last = col.find_one({}, {"date": 1, "_id": 0}, sort=[("date", -1)])
    if not first or not last:
        return ["2016-17", "2026-27"]
    d0 = datetime.strptime(first["date"][:10], "%Y-%m-%d")
    d1 = datetime.strptime(last["date"][:10], "%Y-%m-%d")
    fy_start = d0.year if d0.month >= 4 else d0.year - 1
    fy_end = d1.year if d1.month >= 4 else d1.year - 1
    return [f"{y}-{str(y + 1)[-2:]}" for y in range(fy_start, fy_end + 1)]


def fetch_decade_comparison_data(
    base_fy: str = "2016-17",
    current_fy: str = "2026-27",
    use_all_time_peaks: bool = True,
) -> Dict[str, Any]:
    """
    Pull live All-India Demand (15-min blockwise) & Installed Capacity (CEA/MNRE monthly)
    from rtg_db using the exact wording, units (GW / TWh / %), and row order of the
    'Indian Grid - One decade apart' reference slide.
    """
    mongo = MongoService()
    db = mongo.db
    dem_col = db["all_india_15min_demand"]
    ic_col = db["installed_capacity_monthly"]

    b_start, b_end = _fy_bounds(base_fy)
    c_start, c_end = _fy_bounds(current_fy)

    def _summarize_demand(start: str, end: str) -> Dict[str, Any]:
        docs = list(
            dem_col.find(
                {"date": {"$gte": start, "$lte": end}},
                {"_id": 0, "date": 1, "max_demand": 1, "max_demand_time": 1, "energy_mu": 1},
            )
        )
        if not docs:
            return {"days": 0}
        max_d = max(docs, key=lambda x: x.get("max_demand") or 0)
        max_e = max(docs, key=lambda x: x.get("energy_mu") or 0)
        avg_e = sum((x.get("energy_mu") or 0) for x in docs) / len(docs)
        day_peaks = sum(1 for x in docs if _is_solar_peak_time(x.get("max_demand_time")))
        return {
            "days": len(docs),
            "peak_demand_mw": float(max_d.get("max_demand") or 0),
            "peak_demand_date": max_d.get("date"),
            "peak_demand_time": max_d.get("max_demand_time"),
            "max_energy_mu": float(max_e.get("energy_mu") or 0),
            "max_energy_date": max_e.get("date"),
            "avg_energy_mu": float(avg_e),
            "day_peak_count": day_peaks,
            "day_peak_pct": (day_peaks / len(docs)) * 100.0,
            "latest_date": max(x.get("date") for x in docs),
        }

    base_d = _summarize_demand(b_start, b_end)
    curr_d = _summarize_demand(c_start, c_end)

    if use_all_time_peaks:
        at_peak = dem_col.find_one(
            {},
            {"_id": 0, "date": 1, "max_demand": 1, "max_demand_time": 1},
            sort=[("max_demand", -1)],
        )
        at_energy = dem_col.find_one(
            {},
            {"_id": 0, "date": 1, "energy_mu": 1},
            sort=[("energy_mu", -1)],
        )
        if at_peak:
            curr_d["peak_demand_mw"] = float(at_peak.get("max_demand") or 0)
            curr_d["peak_demand_date"] = at_peak.get("date")
            curr_d["peak_demand_time"] = at_peak.get("max_demand_time")
        if at_energy:
            curr_d["max_energy_mu"] = float(at_energy.get("energy_mu") or 0)
            curr_d["max_energy_date"] = at_energy.get("date")

    base_ic = ic_col.find_one(
        {"region": "ALL_INDIA", "as_on_date": {"$lte": b_end}},
        {"_id": 0},
        sort=[("as_on_date", -1)],
    )
    curr_ic = ic_col.find_one(
        {"region": "ALL_INDIA", "as_on_date": {"$lte": c_end}},
        {"_id": 0},
        sort=[("as_on_date", -1)],
    )
    if not curr_ic:
        curr_ic = ic_col.find_one({"region": "ALL_INDIA"}, {"_id": 0}, sort=[("as_on_date", -1)])

    r_peak, t_peak = _fmt_ratio(base_d.get("peak_demand_mw"), curr_d.get("peak_demand_mw"))
    r_max_e, t_max_e = _fmt_ratio(base_d.get("max_energy_mu"), curr_d.get("max_energy_mu"))
    r_avg_e, t_avg_e = _fmt_ratio(base_d.get("avg_energy_mu"), curr_d.get("avg_energy_mu"))

    b_ic_total = (base_ic or {}).get("grand_total_mw")
    c_ic_total = (curr_ic or {}).get("grand_total_mw")
    r_ic, t_ic = _fmt_ratio(b_ic_total, c_ic_total)

    b_ic_res = (base_ic or {}).get("res_mnre_total_mw")
    c_ic_res = (curr_ic or {}).get("res_mnre_total_mw")
    r_res, t_res = _fmt_ratio(b_ic_res, c_ic_res)

    def _to_gw_int(mw: Optional[float], approx: bool = False) -> str:
        if mw is None:
            return "—"
        txt = f"{round(mw / 1000.0):,} GW"
        return f"~{txt}" if approx else txt

    def _to_twh(mu: Optional[float]) -> str:
        if mu is None:
            return "—"
        return f"{mu / 1000.0:,.2f} TWh"

    def _pct_int(pct: Optional[float]) -> str:
        if pct is None:
            return "—"
        return f"{round(pct)}%"

    rows: List[Dict[str, Any]] = [
        # DEMAND (4 rows)
        {
            "id": "peak_demand",
            "category": "DEMAND",
            "label": "Peak demand met",
            "sublabel": "",
            "base_value": _to_gw_int(base_d.get("peak_demand_mw")),
            "current_value": _to_gw_int(curr_d.get("peak_demand_mw")),
            "growth_ratio": r_peak,
            "growth_label": t_peak,
            "bar_kind": "ratio",
            "bar_color": "#2B78C5",
            "highlight": False,
        },
        {
            "id": "max_daily_energy",
            "category": "DEMAND",
            "label": "Max daily energy met",
            "sublabel": "",
            "base_value": _to_twh(base_d.get("max_energy_mu")),
            "current_value": _to_twh(curr_d.get("max_energy_mu")),
            "growth_ratio": r_max_e,
            "growth_label": t_max_e,
            "bar_kind": "ratio",
            "bar_color": "#2B78C5",
            "highlight": False,
        },
        {
            "id": "avg_daily_energy",
            "category": "DEMAND",
            "label": "Average daily energy met",
            "sublabel": "",
            "base_value": _to_twh(base_d.get("avg_energy_mu")),
            "current_value": _to_twh(curr_d.get("avg_energy_mu")),
            "growth_ratio": r_avg_e,
            "growth_label": t_avg_e,
            "bar_kind": "ratio",
            "bar_color": "#2B78C5",
            "highlight": False,
        },
        {
            "id": "day_peak_10_18",
            "category": "DEMAND",
            "label": "Day peak during 10–18 h",
            "sublabel": "",
            "base_value": _pct_int(base_d.get("day_peak_pct")),
            "current_value": _pct_int(curr_d.get("day_peak_pct")),
            "growth_ratio": 1.0,
            "growth_label": "evening → solar peak",
            "bar_kind": "text",
            "bar_color": "#1D70B8",
            "highlight": True,
            "highlight_color": "#E8F2FC",
        },
        # GENERATION (2 rows)
        {
            "id": "installed_capacity",
            "category": "GENERATION",
            "label": "Installed capacity",
            "sublabel": "",
            "base_value": _to_gw_int(b_ic_total),
            "current_value": _to_gw_int(c_ic_total),
            "growth_ratio": r_ic,
            "growth_label": t_ic,
            "bar_kind": "ratio",
            "bar_color": "#E86A24",
            "highlight": False,
        },
        {
            "id": "renewables_capacity",
            "category": "GENERATION",
            "label": "Renewables (excl. lg. hydro)",
            "sublabel": "",
            "base_value": _to_gw_int(b_ic_res),
            "current_value": _to_gw_int(c_ic_res, approx=True),
            "growth_ratio": r_res,
            "growth_label": t_res,
            "bar_kind": "ratio",
            "bar_color": "#E86A24",
            "highlight": True,
            "highlight_color": "#FDECE4",
        },
        # NETWORK (4 rows — exact reference figures, editable in UI)
        {
            "id": "transmission_lines",
            "category": "NETWORK",
            "label": "Transmission 220 kV+ (lakh ckm)",
            "sublabel": "",
            "base_value": "3.68",
            "current_value": "5.14",
            "growth_ratio": 1.4,
            "growth_label": "×1.4",
            "bar_kind": "ratio",
            "bar_color": "#0E8A7D",
            "highlight": False,
        },
        {
            "id": "inter_regional",
            "category": "NETWORK",
            "label": "Inter-regional capacity",
            "sublabel": "",
            "base_value": "75 GW",
            "current_value": "120 GW",
            "growth_ratio": 1.6,
            "growth_label": "×1.6",
            "bar_kind": "ratio",
            "bar_color": "#0E8A7D",
            "highlight": False,
        },
        {
            "id": "hvdc_links",
            "category": "NETWORK",
            "label": "HVDC links",
            "sublabel": "",
            "base_value": "10",
            "current_value": "15",
            "growth_ratio": 1.5,
            "growth_label": "×1.5",
            "bar_kind": "ratio",
            "bar_color": "#0E8A7D",
            "highlight": False,
        },
        {
            "id": "statcoms",
            "category": "NETWORK",
            "label": "STATCOMs",
            "sublabel": "",
            "base_value": "-",
            "current_value": "23",
            "growth_ratio": 1.0,
            "growth_label": "27 under implementation",
            "bar_kind": "text",
            "bar_color": "#0E8A7D",
            "highlight": True,
            "highlight_color": "#E6F5F2",
        },
    ]

    return {
        "title": "Indian Grid - One decade apart",
        "base_fy_label": f"FY {base_fy.upper().replace('FY', '').strip()}",
        "current_fy_label": "Today",
        "growth_label": "Growth",
        "caption_line_1": "1.4 billion people · 3.2 million km²",
        "caption_line_2": "one synchronous grid",
        "footer_label": "Overview of Eastern Region",
        "use_all_time_peaks": use_all_time_peaks,
        "available_fys": get_available_financial_years(),
        "meta": {
            "demand_base_days": base_d.get("days", 0),
            "demand_current_days": curr_d.get("days", 0),
            "demand_latest_date": curr_d.get("latest_date"),
            "peak_demand_date": curr_d.get("peak_demand_date"),
            "max_energy_date": curr_d.get("max_energy_date"),
            "ic_base_date": (base_ic or {}).get("as_on_date"),
            "ic_current_date": (curr_ic or {}).get("as_on_date"),
        },
        "source_note": (
            f"All-India 15-min Demand (through {_short_date(curr_d.get('latest_date'))}) · "
            f"CEA & MNRE Installed Capacity ({_short_date((curr_ic or {}).get('as_on_date'))})"
        ),
        "rows": rows,
    }


def _ensure_default_grid_map_png() -> Optional[Path]:
    """Return the exact user-provided All-India transmission network map PNG."""
    if INDIA_MAP_PNG.exists():
        return INDIA_MAP_PNG
    if DEFAULT_MAP_PNG.exists():
        return DEFAULT_MAP_PNG
    return None


def _set_text_vertical_up(text_frame) -> None:
    """Set vertical text rotated -90° (reads bottom-to-top, native PowerPoint XML)."""
    body_pr = text_frame._txBody.find(qn("a:bodyPr"))
    if body_pr is None:
        body_pr = OxmlElement("a:bodyPr")
        text_frame._txBody.insert(0, body_pr)
    body_pr.set("vert", "vert270")


def _fit_picture_in_box(slide, image_source, left: float, top: float, max_w: float, max_h: float) -> None:
    """Place an image inside (left, top, max_w, max_h) centered, preserving aspect ratio."""
    if isinstance(image_source, (bytes, bytearray)):
        buf = io.BytesIO(image_source)
        with Image.open(buf) as im:
            iw, ih = im.size
        buf.seek(0)
        pic_stream = buf
    else:
        with Image.open(image_source) as im:
            iw, ih = im.size
        pic_stream = str(image_source)

    if iw <= 0 or ih <= 0:
        return
    scale = min(max_w / iw, max_h / ih)
    w = iw * scale
    h = ih * scale
    x = left + (max_w - w) / 2.0
    y = top + (max_h - h) / 2.0
    slide.shapes.add_picture(pic_stream, Inches(x), Inches(y), width=Inches(w), height=Inches(h))


def _add_rect(
    slide,
    left: float,
    top: float,
    width: float,
    height: float,
    fill_color: Optional[RGBColor] = None,
    line_color: Optional[RGBColor] = None,
    line_width_pt: float = 0.75,
    rounded: bool = False,
    adj: float = 0.22,
):
    shape_type = MSO_SHAPE.ROUNDED_RECTANGLE if rounded else MSO_SHAPE.RECTANGLE
    shp = slide.shapes.add_shape(shape_type, Inches(left), Inches(top), Inches(width), Inches(height))
    shp.shadow.inherit = False
    if rounded and shp.adjustments:
        try:
            shp.adjustments[0] = adj
        except Exception:
            pass
    if fill_color is not None:
        shp.fill.solid()
        shp.fill.fore_color.rgb = fill_color
    else:
        shp.fill.background()
    if line_color is not None:
        shp.line.color.rgb = line_color
        shp.line.width = Pt(line_width_pt)
    else:
        shp.line.fill.background()
    return shp


def _add_textbox(
    slide,
    left: float,
    top: float,
    width: float,
    height: float,
    text: str,
    font_size: float = 11,
    color: RGBColor = SLATE_DARK,
    bold: bool = False,
    italic: bool = False,
    align=PP_ALIGN.LEFT,
    valign=MSO_ANCHOR.MIDDLE,
    word_wrap: bool = False,
    margin_lr: float = 0.04,
    margin_tb: float = 0.01,
):
    tb = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(height))
    tf = tb.text_frame
    tf.word_wrap = word_wrap
    tf.vertical_anchor = valign
    tf.margin_left = Inches(margin_lr)
    tf.margin_right = Inches(margin_lr)
    tf.margin_top = Inches(margin_tb)
    tf.margin_bottom = Inches(margin_tb)
    p = tf.paragraphs[0]
    p.alignment = align
    run = p.add_run()
    run.text = str(text if text is not None else "")
    run.font.name = FONT_NAME
    run.font.size = Pt(font_size)
    run.font.bold = bold
    run.font.italic = italic
    run.font.color.rgb = color
    return tb


def _decode_data_url(data_url: Optional[str]) -> Optional[bytes]:
    if not data_url:
        return None
    s = data_url.strip()
    if "," in s and s.lower().startswith("data:"):
        s = s.split(",", 1)[1]
    try:
        return base64.b64decode(s)
    except Exception:
        return None


def generate_decade_comparison_pptx(payload: Dict[str, Any]) -> io.BytesIO:
    """
    Build a native, fully editable 16:9 PPTX presentation faithfully matching the
    'Indian Grid - One decade apart' reference slide.
    """
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]
    slide = prs.slides.add_slide(blank_layout)

    bg = slide.background
    bg.fill.solid()
    bg.fill.fore_color.rgb = WHITE

    # ── 1. HEADER BAND ───────────────────────────────────────────────────────
    title = str(payload.get("title") or "Indian Grid - One decade apart")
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

    # Full-width thin orange rule (#F27A24) with thick green left anchor (#00A859)
    _add_rect(slide, left=0.16, top=0.84, width=12.66, height=0.025, fill_color=ACCENT_ORANGE)
    _add_rect(slide, left=0.16, top=0.818, width=1.18, height=0.068, fill_color=ACCENT_GREEN)

    # ── 2. LEFT PANEL (~36% width): ALL-INDIA TRANSMISSION MAP + CAPTION ─────
    map_left, map_top, map_w, map_h = 0.16, 1.06, 4.65, 5.20
    custom_map_bytes = _decode_data_url(payload.get("custom_map_base64"))
    if custom_map_bytes:
        _fit_picture_in_box(slide, custom_map_bytes, left=map_left, top=map_top, max_w=map_w, max_h=map_h)
    else:
        fallback_map = _ensure_default_grid_map_png()
        if fallback_map and fallback_map.exists():
            _fit_picture_in_box(slide, fallback_map, left=map_left, top=map_top, max_w=map_w, max_h=map_h)

    caption_1 = str(payload.get("caption_line_1") or "1.4 billion people · 3.2 million km²")
    caption_2 = str(payload.get("caption_line_2") or "one synchronous grid")
    _add_textbox(
        slide,
        left=0.16,
        top=6.32,
        width=4.65,
        height=0.34,
        text=caption_1,
        font_size=15.5,
        color=SLATE_DARK,
        bold=True,
        align=PP_ALIGN.CENTER,
        word_wrap=False,
    )
    _add_textbox(
        slide,
        left=0.16,
        top=6.63,
        width=4.65,
        height=0.28,
        text=caption_2,
        font_size=13.5,
        color=MUTED_GRAY,
        bold=False,
        align=PP_ALIGN.CENTER,
        word_wrap=False,
    )

    # ── 3. RIGHT PANEL (~60% width): COMPARISON TABLE ────────────────────────
    panel_left = 4.95
    rail_w = 0.30
    rail_gap = 0.10
    row_x = panel_left + rail_w + rail_gap
    label_left = row_x + 0.10
    label_w = 3.00
    base_left = label_left + label_w
    base_w = 1.24
    curr_left = base_left + base_w
    curr_w = 1.32
    growth_left = curr_left + curr_w + 0.22
    growth_w = 2.02
    table_right = growth_left + growth_w

    header_top = 1.06
    header_h = 0.38

    base_fy_label = str(payload.get("base_fy_label") or "FY 2016-17")
    curr_fy_label = str(payload.get("current_fy_label") or "Today")
    growth_hdr = str(payload.get("growth_label") or "Growth")

    _add_textbox(slide, base_left, header_top, base_w, header_h, base_fy_label, font_size=11.5, color=MUTED_GRAY, bold=True, align=PP_ALIGN.CENTER, word_wrap=False)
    _add_textbox(slide, curr_left, header_top, curr_w, header_h, curr_fy_label, font_size=12.0, color=NAVY, bold=True, align=PP_ALIGN.CENTER, word_wrap=False)
    _add_textbox(slide, growth_left, header_top, growth_w, header_h, growth_hdr, font_size=11.5, color=MUTED_GRAY, bold=True, align=PP_ALIGN.LEFT, word_wrap=False, margin_lr=0.0)

    # Thin baseline under header
    _add_rect(slide, row_x, header_top + header_h + 0.04, table_right - row_x, 0.015, fill_color=BORDER_SOFT)

    rows: List[Dict[str, Any]] = payload.get("rows") or []
    n_rows = max(len(rows), 1)
    body_top = header_top + header_h + 0.14
    body_avail_h = 4.92
    row_gap = 0.04
    block_extra = 0.08

    # Count category transitions for spacing
    transitions = sum(
        1 for i in range(1, len(rows))
        if str(rows[i - 1].get("category") or "").upper() != str(rows[i].get("category") or "").upper()
    )
    row_h = min(0.46, (body_avail_h - row_gap * (n_rows - 1) - block_extra * transitions) / n_rows)

    row_tops: List[float] = []
    cur_y = body_top
    for i, r in enumerate(rows):
        if i > 0 and str(rows[i - 1].get("category") or "").upper() != str(r.get("category") or "").upper():
            cur_y += block_extra
        row_tops.append(cur_y)
        cur_y += row_h + row_gap

    cat_colors = {
        "DEMAND": (BLUE_MAIN, BLUE_TINT),
        "GENERATION": (ORANGE_MAIN, ORANGE_TINT),
        "NETWORK": (TEAL_MAIN, TEAL_TINT),
    }

    # Group contiguous rows for seamless vertical rails
    cat_spans: List[Tuple[str, int, int]] = []
    idx = 0
    while idx < len(rows):
        cat = str(rows[idx].get("category") or "DEMAND").upper()
        end = idx
        while end + 1 < len(rows) and str(rows[end + 1].get("category") or "").upper() == cat:
            end += 1
        cat_spans.append((cat, idx, end))
        idx = end + 1

    # Draw vertical category rails (-90° rotated native rectangles)
    for cat, start_i, end_i in cat_spans:
        rail_color, _ = cat_colors.get(cat, (BLUE_MAIN, BLUE_TINT))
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
        run.font.size = Pt(8.5 if len(cat) >= 9 else 9.0)
        run.font.bold = True
        run.font.color.rgb = WHITE

    # Scale numeric bars so ×4.5 fills ~1.22" leaving crisp space for the "×4.5" label on the right
    numeric_ratios = [
        float(r.get("growth_ratio") or 0)
        for r in rows
        if r.get("bar_kind", "ratio") == "ratio" and float(r.get("growth_ratio") or 0) > 0
    ]
    max_ratio = max(numeric_ratios + [4.4])
    bar_area_max_w = 1.40

    # Draw each data row (single crisp line — matches reference slide!)
    for i, r in enumerate(rows):
        cat = str(r.get("category") or "DEMAND").upper()
        cat_main, cat_tint = cat_colors.get(cat, (BLUE_MAIN, BLUE_TINT))
        y = row_tops[i]

        # Highlight tint band
        if r.get("highlight"):
            tint_color = _hex_to_rgb(r.get("highlight_color") or "", cat_tint)
            _add_rect(slide, row_x, y, table_right - row_x, row_h, fill_color=tint_color)

        # Row metric label
        _add_textbox(
            slide,
            label_left,
            y,
            label_w,
            row_h,
            str(r.get("label") or ""),
            font_size=12.0,
            color=SLATE_DARK,
            bold=False,
            align=PP_ALIGN.LEFT,
            word_wrap=False,
            margin_lr=0.02,
        )

        # Base FY value
        _add_textbox(
            slide,
            base_left,
            y,
            base_w,
            row_h,
            str(r.get("base_value") or "—"),
            font_size=12.0,
            color=MUTED_GRAY,
            bold=False,
            align=PP_ALIGN.CENTER,
            word_wrap=False,
        )

        # Today value (bold, category color)
        _add_textbox(
            slide,
            curr_left,
            y,
            curr_w,
            row_h,
            str(r.get("current_value") or "—"),
            font_size=12.5,
            color=cat_main,
            bold=True,
            align=PP_ALIGN.CENTER,
            word_wrap=False,
        )

        # Growth column: either crisp solid bar + dark label on right, OR colored text statement
        bar_kind = str(r.get("bar_kind") or "ratio")
        bar_color = _hex_to_rgb(r.get("bar_color") or "", cat_main)
        g_label = str(r.get("growth_label") or "")

        if bar_kind == "text":
            _add_textbox(
                slide,
                growth_left - 0.06,
                y,
                growth_w + 0.14,
                row_h,
                g_label,
                font_size=11.0,
                color=bar_color,
                bold=True,
                align=PP_ALIGN.CENTER,
                word_wrap=False,
                margin_lr=0.0,
            )
        else:
            ratio_val = float(r.get("growth_ratio") or 0)
            bar_h = min(0.22, row_h * 0.50)
            bar_y = y + (row_h - bar_h) / 2.0
            bw = max(0.36, min(bar_area_max_w, bar_area_max_w * (ratio_val / max_ratio)))
            _add_rect(slide, growth_left, bar_y, bw, bar_h, fill_color=bar_color, rounded=True, adj=0.16)
            _add_textbox(
                slide,
                growth_left + bw + 0.08,
                y,
                0.68,
                row_h,
                g_label,
                font_size=11.5,
                color=VALUE_DARK,
                bold=True,
                align=PP_ALIGN.LEFT,
                word_wrap=False,
                margin_lr=0.0,
            )

        # Subtle bottom divider between rows
        if i + 1 < len(rows):
            div_y = y + row_h + (row_gap / 2.0) - 0.005
            _add_rect(slide, row_x, div_y, table_right - row_x, 0.01, fill_color=DIVIDER_GRAY)

    # ── 4. BOTTOM FOOTER BAR (matches reference slide) ───────────────────────
    footer_label = str(payload.get("footer_label") or "Overview of Eastern Region")
    footer_pill = _add_rect(slide, 0.0, 7.18, 4.92, 0.32, fill_color=FOOTER_NAVY, rounded=True, adj=0.22)
    # Square off bottom edge cleanly so it sits flush with slide bottom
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
    # Subtle green accent strip on bottom right edge
    _add_rect(slide, 10.65, 7.455, 2.683, 0.045, fill_color=ACCENT_GREEN)

    out = io.BytesIO()
    prs.save(out)
    out.seek(0)
    return out
