import io
import logging
from datetime import datetime
from typing import Any, Dict, List, Optional

from fastapi import APIRouter, HTTPException, Query
from fastapi.responses import FileResponse, StreamingResponse
from pptx import Presentation
from pydantic import BaseModel

from services.ppt_service import (
    LOGO_PATH,
    _ensure_default_grid_map_png,
    fetch_decade_comparison_data,
    generate_decade_comparison_pptx,
)
from services.ppt_service_er import (
    _get_er_default_map_path,
    fetch_er_decade_comparison_data,
    generate_combined_deck_pptx,
    generate_er_decade_pptx,
)
from services.ppt_service_er_ic import (
    fetch_er_ic_slide_data,
    generate_er_ic_pptx,
    generate_three_slide_deck_pptx,
)
from services.ppt_service_cb import (
    _get_cb_default_map_path,
    fetch_cross_border_slide_data,
    generate_cb_pptx,
    generate_four_slide_deck_pptx,
)
from services.ppt_service_freq import (
    fetch_frequency_trend_slide_data,
    generate_five_slide_deck_pptx,
    generate_freq_pptx,
)
from services.ppt_service_er_states import (
    fetch_er_states_demand_slide_data,
    generate_er_states_pptx,
    generate_six_slide_deck_pptx,
)
from services.ppt_service_ai_re import (
    fetch_all_india_demand_only_slide_data,
    fetch_all_india_demand_re_slide_data,
    fetch_all_india_re_bess_slide_data,
    generate_ai_demand_only_pptx,
    generate_ai_re_bess_pptx,
    generate_ai_re_pptx,
    generate_eight_slide_deck_pptx,
    generate_seven_slide_deck_pptx,
)
from services.ppt_service_small_window import (
    fetch_small_window_data,
    generate_small_window_pptx,
)
from services.ppt_service_npp import (
    add_npp_overview_slide_to_presentation,
    fetch_npp_overview_data,
    generate_npp_overview_pptx,
)

logger = logging.getLogger("ppt_routes")
router = APIRouter(prefix="/api/ppt", tags=["PowerPoint Presentation Generator"])


class SlideRow(BaseModel):
    id: Optional[str] = None
    category: str
    label: str
    sublabel: Optional[str] = ""
    base_value: str
    current_value: str
    growth_ratio: Optional[float] = 1.0
    growth_label: str
    growth_pct_label: Optional[str] = ""
    is_negative: Optional[bool] = False
    is_region: Optional[bool] = False
    alt_bg: Optional[bool] = False
    bar_kind: Optional[str] = "ratio"
    bar_color: Optional[str] = "#1D70B8"
    highlight: Optional[bool] = False
    highlight_color: Optional[str] = None


class DecadePptRequest(BaseModel):
    title: Optional[str] = "Indian Grid - One decade apart"
    constituent_header: Optional[str] = "Constituent"
    base_fy_label: Optional[str] = "FY 2016-17"
    current_fy_label: Optional[str] = "Today"
    growth_label: Optional[str] = "Growth"
    caption_line_1: Optional[str] = "1.4 billion people · 3.2 million km²"
    caption_line_2: Optional[str] = "one synchronous grid"
    footer_label: Optional[str] = "Overview of Eastern Region"
    source_note: Optional[str] = None
    custom_map_base64: Optional[str] = None
    custom_logo_base64: Optional[str] = None
    demand_5y: Optional[List[Dict[str, Any]]] = None
    energy_pattern: Optional[List[Dict[str, Any]]] = None
    current_fy_short: Optional[str] = None
    last_fy_short: Optional[str] = None
    rows: List[SlideRow]


class PieSlice(BaseModel):
    name: str
    value: float
    color: Optional[str] = "#1D70B8"


class ErIcRow(BaseModel):
    id: Optional[str] = None
    category: Optional[str] = "ER CAPACITY"
    label: str
    base_value: str
    current_value: str
    growth_ratio: Optional[float] = 1.0
    growth_label: str
    growth_pct_label: Optional[str] = ""
    is_negative: Optional[bool] = False
    is_subtotal: Optional[bool] = False
    is_grand_total: Optional[bool] = False
    highlight: Optional[bool] = False
    highlight_color: Optional[str] = None
    alt_bg: Optional[bool] = False
    bar_color: Optional[str] = "#1D70B8"
    bar_kind: Optional[str] = "ratio"


class ErIcPptRequest(BaseModel):
    title: Optional[str] = "Eastern Region Installed Capacity - One decade apart"
    base_fy_label: Optional[str] = "FY 2016-17"
    current_fy_label: Optional[str] = "Today"
    growth_label: Optional[str] = "Growth (× / %)"
    footer_label: Optional[str] = "Overview of Eastern Region"
    category_pie_title: Optional[str] = "Category-Wise Mix"
    sector_pie_title: Optional[str] = "State / ISGS / IPP Mix"
    category_pie: List[PieSlice]
    sector_pie: List[PieSlice]
    custom_map_base64: Optional[str] = None
    custom_logo_base64: Optional[str] = None
    rows: List[ErIcRow]


class CrossBorderPptRequest(BaseModel):
    title: Optional[str] = "Eastern Region Cross-Border Power Exchange"
    subtitle: Optional[str] = ""
    map_card_title: Optional[str] = "Eastern Region and neighbouring countries"
    kpi_section_title: Optional[str] = "NET CROSS-BORDER EXCHANGE"
    chart_title: Optional[str] = "CROSS-BORDER SCHEDULE PROFILE WITH EASTERN REGION"
    agreement_title: Optional[str] = "Tripartite agreement"
    agreement_line_1: Optional[str] = ""
    agreement_line_2: Optional[str] = ""
    footer_label: Optional[str] = "Overview of Eastern Region"
    kpis: List[Dict[str, Any]]
    quarterly: List[Dict[str, Any]]
    custom_map_base64: Optional[str] = None
    custom_logo_base64: Optional[str] = None


class FrequencyPptRequest(BaseModel):
    title: Optional[str] = "Frequency Max/Min Historical Scatter Plot"
    subtitle: Optional[str] = ""
    chart_title: Optional[str] = "DAILY FREQUENCY MAX / AVG / MIN SCATTER"
    footer_label: Optional[str] = "Overview of Eastern Region"
    granularity: Optional[str] = "daily"
    visible_series: Optional[List[str]] = None
    kpis: List[Dict[str, Any]]
    series: List[Dict[str, Any]]
    custom_logo_base64: Optional[str] = None


class ErStatesPptRequest(BaseModel):
    title: Optional[str] = "ER States — Last 7 Years Max Demand & Growth"
    subtitle: Optional[str] = ""
    footer_label: Optional[str] = "Overview of Eastern Region"
    years: Optional[int] = 7
    current_fy: Optional[str] = "2026-27"
    states: List[Dict[str, Any]]
    custom_logo_base64: Optional[str] = None


class AllIndiaRePptRequest(BaseModel):
    title: Optional[str] = "All-India Peak Demand & Solar/Wind Capacity"
    subtitle: Optional[str] = ""
    demand_chart_title: Optional[str] = "ALL INDIA MAXIMUM DEMAND MET (GW) & YoY GROWTH (%)"
    capacity_chart_title: Optional[str] = "SOLAR & WIND INSTALLED CAPACITY (GW)"
    footer_label: Optional[str] = "Overview of Indian Grid"
    start_year: Optional[int] = 2017
    end_year: Optional[int] = 2026
    demand_series: List[Dict[str, Any]]
    capacity_series: List[Dict[str, Any]]
    custom_logo_base64: Optional[str] = None


class AllIndiaDemandOnlyPptRequest(BaseModel):
    title: Optional[str] = "All-India Maximum Demand Met & Diurnal Profile"
    subtitle: Optional[str] = ""
    demand_chart_title: Optional[str] = "ALL INDIA MAXIMUM DEMAND MET (GW) & YoY GROWTH (%)"
    diurnal_chart_title: Optional[str] = "DIURNAL DEMAND CURVE (GW)"
    footer_label: Optional[str] = "Overview of Indian Grid"
    start_year: Optional[int] = 2017
    end_year: Optional[int] = 2026
    diurnal_mode: Optional[str] = "avg"
    diurnal_years: Optional[List[int]] = None
    diurnal_meta: Optional[List[Dict[str, Any]]] = None
    diurnal_rows: Optional[List[Dict[str, Any]]] = None
    demand_series: List[Dict[str, Any]]
    custom_logo_base64: Optional[str] = None


class AllIndiaReBessPptRequest(BaseModel):
    title: Optional[str] = "All-India RE: Capacity, Max Gen & BESS"
    subtitle: Optional[str] = ""
    capacity_chart_title: Optional[str] = "SOLAR & WIND INSTALLED CAPACITY (GW)"
    gen_chart_title: Optional[str] = "MAX SOLAR & WIND GENERATION (GW)"
    bess_chart_title: Optional[str] = "QUARTERLY MAX BESS DESPATCH (MW)"
    footer_label: Optional[str] = "Overview of Indian Grid"
    start_year: Optional[int] = 2017
    end_year: Optional[int] = 2026
    gen_start_year: Optional[int] = 2021
    capacity_series: List[Dict[str, Any]]
    re_gen_series: List[Dict[str, Any]]
    bess_quarterly: List[Dict[str, Any]]
    custom_logo_base64: Optional[str] = None


class NppOverviewPptRequest(BaseModel):
    start_year: Optional[int] = 1947
    end_year: Optional[int] = 2026
    cap_chart_type: Optional[str] = "area"
    cons_chart_type: Optional[str] = "area"
    trans_chart_type: Optional[str] = "cumulative"
    custom_logo_base64: Optional[str] = None
    data: Optional[Dict[str, Any]] = None


class CombinedDeckRequest(BaseModel):
    slide1: DecadePptRequest
    slide2: DecadePptRequest
    slide3: Optional[ErIcPptRequest] = None
    slide4: Optional[CrossBorderPptRequest] = None
    slide5: Optional[FrequencyPptRequest] = None
    slide6: Optional[ErStatesPptRequest] = None
    slide7: Optional[AllIndiaRePptRequest] = None
    slide_ai_demand: Optional[AllIndiaDemandOnlyPptRequest] = None
    slide_ai_re: Optional[AllIndiaReBessPptRequest] = None
    slide_npp: Optional[NppOverviewPptRequest] = None


@router.get("/logo")
async def get_ppt_logo():
    if not LOGO_PATH or not LOGO_PATH.exists():
        raise HTTPException(status_code=404, detail="Logo asset unavailable")
    return FileResponse(str(LOGO_PATH), media_type="image/png")


@router.get("/decade-comparison/data")
async def get_decade_comparison_data(
    base_fy: str = Query("2016-17", description="Base Financial Year, e.g. 2016-17"),
    current_fy: str = Query("2026-27", description="Comparison Financial Year, e.g. 2026-27"),
    use_all_time_peaks: bool = Query(True, description="Use all-time highest for Peak Demand and Max Daily Energy"),
):
    try:
        data = fetch_decade_comparison_data(
            base_fy=base_fy,
            current_fy=current_fy,
            use_all_time_peaks=use_all_time_peaks,
        )
        return {"success": True, **data}
    except Exception as e:
        logger.error(f"Error computing decade comparison data: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/decade-comparison/default-map")
async def get_default_map_png():
    path = _ensure_default_grid_map_png()
    if not path or not path.exists():
        raise HTTPException(status_code=404, detail="Default map image unavailable")
    return FileResponse(str(path), media_type="image/png")


@router.post("/decade-comparison/generate")
async def generate_decade_comparison_slide(req: DecadePptRequest):
    try:
        payload: Dict[str, Any] = req.model_dump()
        pptx_io = generate_decade_comparison_pptx(payload)
        stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"Indian_Grid_One_Decade_Apart_{stamp}.pptx"
        return StreamingResponse(
            pptx_io,
            media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
            headers={
                "Content-Disposition": f'attachment; filename="{filename}"',
                "Cache-Control": "no-store",
            },
        )
    except Exception as e:
        logger.error(f"Error generating Slide 1 PPTX: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/er-decade-comparison/data")
async def get_er_decade_comparison_data(
    base_fy: str = Query("2016-17"),
    current_fy: str = Query("2026-27"),
    demand_years: int = Query(7, ge=3, le=12),
):
    try:
        data = fetch_er_decade_comparison_data(
            base_fy=base_fy,
            current_fy=current_fy,
            demand_years=demand_years,
        )
        return {"success": True, **data}
    except Exception as e:
        logger.error(f"Error computing ER decade data: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/er-decade-comparison/default-map")
async def get_er_default_map_image():
    path = _get_er_default_map_path()
    if not path or not path.exists():
        raise HTTPException(status_code=404, detail="ER map image unavailable")
    return FileResponse(str(path), media_type="image/jpeg")


@router.post("/er-decade-comparison/generate")
async def generate_er_decade_slide(req: DecadePptRequest):
    try:
        payload: Dict[str, Any] = req.model_dump()
        pptx_io = generate_er_decade_pptx(payload)
        stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"ER_Grid_One_Decade_Apart_{stamp}.pptx"
        return StreamingResponse(
            pptx_io,
            media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
            headers={
                "Content-Disposition": f'attachment; filename="{filename}"',
                "Cache-Control": "no-store",
            },
        )
    except Exception as e:
        logger.error(f"Error generating Slide 2 PPTX: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/er-ic/data")
async def get_er_ic_data(
    base_fy: str = Query("2016-17"),
    current_fy: str = Query("2026-27"),
):
    try:
        data = fetch_er_ic_slide_data(base_fy=base_fy, current_fy=current_fy)
        return {"success": True, **data}
    except Exception as e:
        logger.error(f"Error computing ER IC slide data: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/er-ic/generate")
async def generate_er_ic_slide(req: ErIcPptRequest):
    try:
        pptx_io = generate_er_ic_pptx(req.model_dump())
        stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"ER_Installed_Capacity_{stamp}.pptx"
        return StreamingResponse(
            pptx_io,
            media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
            headers={
                "Content-Disposition": f'attachment; filename="{filename}"',
                "Cache-Control": "no-store",
            },
        )
    except Exception as e:
        logger.error(f"Error generating Slide 3 PPTX: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/cross-border/data")
async def get_cross_border_data(current_fy: str = Query("2025-26")):
    try:
        data = fetch_cross_border_slide_data(current_fy=current_fy)
        return {"success": True, **data}
    except Exception as e:
        logger.error(f"Error computing cross-border slide data: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/cross-border/default-map")
async def get_cross_border_default_map():
    path = _get_cb_default_map_path()
    if not path or not path.exists():
        raise HTTPException(status_code=404, detail="Cross-border map image unavailable")
    return FileResponse(str(path), media_type="image/png")


@router.post("/cross-border/generate")
async def generate_cross_border_slide(req: CrossBorderPptRequest):
    try:
        pptx_io = generate_cb_pptx(req.model_dump())
        stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"ER_Cross_Border_Exchange_{stamp}.pptx"
        return StreamingResponse(
            pptx_io,
            media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
            headers={
                "Content-Disposition": f'attachment; filename="{filename}"',
                "Cache-Control": "no-store",
            },
        )
    except Exception as e:
        logger.error(f"Error generating Slide 4 PPTX: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/frequency-trend/data")
async def get_frequency_trend_data(
    start_date: str = Query("2011-01-01"),
    granularity: str = Query("daily"),
):
    try:
        data = fetch_frequency_trend_slide_data(start_date=start_date, granularity=granularity)
        return {"success": True, **data}
    except Exception as e:
        logger.error(f"Error computing frequency trend slide data: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/frequency-trend/generate")
async def generate_frequency_trend_slide(req: FrequencyPptRequest):
    try:
        pptx_io = generate_freq_pptx(req.model_dump())
        stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"Frequency_MaxMin_Trend_{stamp}.pptx"
        return StreamingResponse(
            pptx_io,
            media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
            headers={
                "Content-Disposition": f'attachment; filename="{filename}"',
                "Cache-Control": "no-store",
            },
        )
    except Exception as e:
        logger.error(f"Error generating Slide 5 PPTX: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/er-states-demand/data")
async def get_er_states_demand_data(
    current_fy: str = Query("2026-27"),
    years: int = Query(7, ge=3, le=12),
):
    try:
        data = fetch_er_states_demand_slide_data(current_fy=current_fy, years=years)
        return {"success": True, **data}
    except Exception as e:
        logger.error(f"Error computing ER states demand slide data: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/er-states-demand/generate")
async def generate_er_states_demand_slide(req: ErStatesPptRequest):
    try:
        pptx_io = generate_er_states_pptx(req.model_dump())
        stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"ER_States_Max_Demand_Growth_{stamp}.pptx"
        return StreamingResponse(
            pptx_io,
            media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
            headers={
                "Content-Disposition": f'attachment; filename="{filename}"',
                "Cache-Control": "no-store",
            },
        )
    except Exception as e:
        logger.error(f"Error generating Slide 6 PPTX: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/all-india-demand-re/data")
async def get_all_india_demand_re_data(
    start_year: int = Query(2017, ge=2011, le=2026),
    end_year: int = Query(2026, ge=2011, le=2026),
):
    try:
        data = fetch_all_india_demand_re_slide_data(start_year=start_year, end_year=end_year)
        return {"success": True, **data}
    except Exception as e:
        logger.error(f"Error computing All-India Demand/RE slide data: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/all-india-demand-re/generate")
async def generate_all_india_demand_re_slide(req: AllIndiaRePptRequest):
    try:
        pptx_io = generate_ai_re_pptx(req.model_dump())
        stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"All_India_Demand_Solar_Wind_{stamp}.pptx"
        return StreamingResponse(
            pptx_io,
            media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
            headers={
                "Content-Disposition": f'attachment; filename="{filename}"',
                "Cache-Control": "no-store",
            },
        )
    except Exception as e:
        logger.error(f"Error generating Slide 7 PPTX: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/all-india-demand/data")
async def get_all_india_demand_only_data(
    start_year: int = Query(2017, ge=2011, le=2026),
    end_year: int = Query(2026, ge=2011, le=2026),
    diurnal_years: Optional[str] = Query(None, description="Comma-separated years, e.g. 2016,2021,2026"),
    diurnal_mode: str = Query("avg", description="'avg' or 'peak'"),
):
    try:
        return {
            "success": True,
            **fetch_all_india_demand_only_slide_data(
                start_year=start_year,
                end_year=end_year,
                diurnal_years=diurnal_years,
                diurnal_mode=diurnal_mode,
            ),
        }
    except Exception as e:
        logger.error(f"Error computing All-India Demand slide data: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/all-india-demand/generate")
async def generate_all_india_demand_only_slide(req: AllIndiaDemandOnlyPptRequest):
    try:
        pptx_io = generate_ai_demand_only_pptx(req.model_dump())
        stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        return StreamingResponse(
            pptx_io,
            media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
            headers={
                "Content-Disposition": f'attachment; filename="All_India_Max_Demand_{stamp}.pptx"',
                "Cache-Control": "no-store",
            },
        )
    except Exception as e:
        logger.error(f"Error generating All-India Demand PPTX: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/all-india-re-bess/data")
async def get_all_india_re_bess_data(
    start_year: int = Query(2017, ge=2017, le=2026),
    end_year: int = Query(2026, ge=2017, le=2026),
    gen_start_year: int = Query(2021, ge=2021, le=2026),
):
    try:
        return {
            "success": True,
            **fetch_all_india_re_bess_slide_data(start_year=start_year, end_year=end_year, gen_start_year=gen_start_year),
        }
    except Exception as e:
        logger.error(f"Error computing All-India RE & BESS slide data: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/all-india-re-bess/generate")
async def generate_all_india_re_bess_slide(req: AllIndiaReBessPptRequest):
    try:
        pptx_io = generate_ai_re_bess_pptx(req.model_dump())
        stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        return StreamingResponse(
            pptx_io,
            media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
            headers={
                "Content-Disposition": f'attachment; filename="All_India_RE_BESS_{stamp}.pptx"',
                "Cache-Control": "no-store",
            },
        )
    except Exception as e:
        logger.error(f"Error generating All-India RE & BESS PPTX: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/deck/generate")
async def generate_full_deck(req: CombinedDeckRequest):
    try:
        if req.slide_ai_demand is not None or req.slide_ai_re is not None:
            pptx_io = generate_eight_slide_deck_pptx(
                req.slide1.model_dump(),
                req.slide_ai_demand.model_dump() if req.slide_ai_demand else None,
                req.slide_ai_re.model_dump() if req.slide_ai_re else None,
                req.slide2.model_dump(),
                req.slide3.model_dump() if req.slide3 else None,
                req.slide4.model_dump() if req.slide4 else None,
                req.slide5.model_dump() if req.slide5 else None,
                req.slide6.model_dump() if req.slide6 else None,
            )
        elif (
            req.slide3 is not None
            and req.slide4 is not None
            and req.slide5 is not None
            and req.slide6 is not None
            and req.slide7 is not None
        ):
            pptx_io = generate_seven_slide_deck_pptx(
                req.slide1.model_dump(),
                req.slide2.model_dump(),
                req.slide3.model_dump(),
                req.slide4.model_dump(),
                req.slide5.model_dump(),
                req.slide6.model_dump(),
                req.slide7.model_dump(),
            )
        elif (
            req.slide3 is not None
            and req.slide4 is not None
            and req.slide5 is not None
            and req.slide6 is not None
        ):
            pptx_io = generate_six_slide_deck_pptx(
                req.slide1.model_dump(),
                req.slide2.model_dump(),
                req.slide3.model_dump(),
                req.slide4.model_dump(),
                req.slide5.model_dump(),
                req.slide6.model_dump(),
            )
        elif req.slide3 is not None and req.slide4 is not None and req.slide5 is not None:
            pptx_io = generate_five_slide_deck_pptx(
                req.slide1.model_dump(),
                req.slide2.model_dump(),
                req.slide3.model_dump(),
                req.slide4.model_dump(),
                req.slide5.model_dump(),
            )
        elif req.slide3 is not None and req.slide4 is not None:
            pptx_io = generate_four_slide_deck_pptx(
                req.slide1.model_dump(),
                req.slide2.model_dump(),
                req.slide3.model_dump(),
                req.slide4.model_dump(),
            )
        elif req.slide3 is not None:
            pptx_io = generate_three_slide_deck_pptx(
                req.slide1.model_dump(),
                req.slide2.model_dump(),
                req.slide3.model_dump(),
            )
        else:
            pptx_io = generate_combined_deck_pptx(
                req.slide1.model_dump(),
                req.slide2.model_dump(),
            )
        if req.slide_npp is not None:
            npp_req = req.slide_npp
            npp_payload = (
                npp_req.data
                if (npp_req.data and npp_req.data.get("capacity_series"))
                else fetch_npp_overview_data(
                    start_year=npp_req.start_year or 1947,
                    end_year=npp_req.end_year or 2026,
                )
            )
            prs = Presentation(pptx_io)
            add_npp_overview_slide_to_presentation(
                prs,
                npp_payload,
                cap_chart_type="bar" if str(npp_req.cap_chart_type).lower() == "bar" else "area",
                cons_chart_type="bar" if str(npp_req.cons_chart_type).lower() == "bar" else "area",
                trans_chart_type="addition" if str(npp_req.trans_chart_type).lower() == "addition" else "cumulative",
                custom_logo_base64=npp_req.custom_logo_base64,
            )
            merged_io = io.BytesIO()
            prs.save(merged_io)
            merged_io.seek(0)
            pptx_io = merged_io
        stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"GRID_INDIA_One_Decade_Apart_Deck_{stamp}.pptx"
        return StreamingResponse(
            pptx_io,
            media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
            headers={
                "Content-Disposition": f'attachment; filename="{filename}"',
                "Cache-Control": "no-store",
            },
        )
    except Exception as e:
        logger.error(f"Error generating combined PPTX deck: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


class SmallWindowPptRequest(BaseModel):
    start_date: str
    end_date: str
    mode: Optional[str] = "low"
    slide_choice: Optional[str] = "both"
    custom_logo_base64: Optional[str] = None
    data: Optional[Dict[str, Any]] = None


@router.get("/small-window/data")
async def get_small_window_data(
    start_date: str = Query(..., description="Start date YYYY-MM-DD"),
    end_date: str = Query(..., description="End date YYYY-MM-DD"),
    mode: str = Query("low", description="low (<49.90 Hz) or high (>50.05 Hz)"),
    refresh: bool = Query(False),
):
    try:
        payload = fetch_small_window_data(start_date=start_date, end_date=end_date, mode=mode, refresh=refresh)
        return {"success": True, **payload}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"Error computing small window analysis: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/small-window/generate")
async def generate_small_window_ppt_route(req: SmallWindowPptRequest):
    try:
        import io
        payload = req.data if (req.data and req.data.get("daily_rows")) else fetch_small_window_data(
            start_date=req.start_date,
            end_date=req.end_date,
            mode=req.mode or "low",
        )
        pptx_bytes = generate_small_window_pptx(
            payload,
            slide_choice=req.slide_choice or "both",
            custom_logo_base64=req.custom_logo_base64,
        )
        stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        mode_lbl = "High_Freq" if str(req.mode).lower().startswith("h") else "Low_Freq"
        filename = f"Small_Window_{mode_lbl}_{req.start_date}_to_{req.end_date}_{stamp}.pptx"
        return StreamingResponse(
            io.BytesIO(pptx_bytes),
            media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
            headers={
                "Content-Disposition": f'attachment; filename="{filename}"',
                "Cache-Control": "no-store",
            },
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"Error generating small window PPTX: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/npp-overview/data")
async def get_npp_overview_data(
    start_year: int = Query(1947),
    end_year: int = Query(2026),
):
    try:
        payload = fetch_npp_overview_data(start_year=start_year, end_year=end_year)
        return {"success": True, **payload}
    except Exception as e:
        logger.error(f"Error loading NPP overview data: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/npp-overview/generate")
async def generate_npp_overview_ppt_route(req: NppOverviewPptRequest):
    try:
        import io
        payload = req.data if (req.data and req.data.get("capacity_series")) else fetch_npp_overview_data(
            start_year=req.start_year or 1947,
            end_year=req.end_year or 2026,
        )
        pptx_bytes = generate_npp_overview_pptx(
            payload,
            cap_chart_type="bar" if str(req.cap_chart_type).lower() == "bar" else "area",
            cons_chart_type="bar" if str(req.cons_chart_type).lower() == "bar" else "area",
            trans_chart_type="addition" if str(req.trans_chart_type).lower() == "addition" else "cumulative",
            custom_logo_base64=req.custom_logo_base64,
        )
        stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"NPP_Historical_Growth_{payload['start_year']}_{payload['end_year']}_{stamp}.pptx"
        return StreamingResponse(
            io.BytesIO(pptx_bytes),
            media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
            headers={
                "Content-Disposition": f'attachment; filename="{filename}"',
                "Cache-Control": "no-store",
            },
        )
    except Exception as e:
        logger.error(f"Error generating NPP overview PPTX: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))
