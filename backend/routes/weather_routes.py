from datetime import datetime, timezone
from fastapi import APIRouter, HTTPException, Query, Response
from pydantic import BaseModel
from pymongo import ASCENDING, UpdateOne
from typing import Any, Dict, List, Optional
import json
import logging
from services.weather_service import WeatherService
from services.db_handler import MongoService

SAVED_COLLECTION = "weather_saved_data"

logger = logging.getLogger("weather_routes")

router = APIRouter(prefix="/api/weather", tags=["NASA POWER Weather Analytics"])
weather_service = WeatherService()


class LocationItem(BaseModel):
    latitude: float
    longitude: float
    name: Optional[str] = None


class BatchWeatherRequest(BaseModel):
    locations: List[LocationItem]
    start: Optional[str] = "20240101"
    end: Optional[str] = "20241231"
    parameters: Optional[str] = "T2M,T2MDEW,T2MWET,TS,T2M_RANGE,T2M_MAX,T2M_MIN"


@router.get("/cities")
async def get_weather_cities():
    """Retrieve pre-configured list of Eastern Region cities with latitude and longitude coordinates."""
    try:
        cities = weather_service.get_cities()
        return {
            "success": True,
            "count": len(cities),
            "cities": cities,
        }
    except Exception as e:
        logger.error(f"Error fetching weather cities: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/nasa-power/point")
async def get_nasa_power_point(
    latitude: float = Query(..., description="Latitude of the location (e.g. 22.5726 for Kolkata)"),
    longitude: float = Query(..., description="Longitude of the location (e.g. 88.3639 for Kolkata)"),
    start: str = Query("20240101", description="Start date YYYYMMDD"),
    end: str = Query("20241231", description="End date YYYYMMDD"),
    parameters: str = Query("T2M,T2MDEW,T2MWET,TS,T2M_RANGE,T2M_MAX,T2M_MIN", description="NASA POWER parameters"),
    city_name: Optional[str] = Query(None, description="Optional city or substation name"),
    refresh: bool = Query(False, description="Force refresh from live NASA API bypassing cache"),
):
    """
    Query NASA POWER API for daily temperature and meteorological metrics at a specific latitude & longitude.
    Parameters include:
      - T2M: Temperature at 2m (°C)
      - T2M_MAX: Maximum Temperature at 2m (°C)
      - T2M_MIN: Minimum Temperature at 2m (°C)
      - T2MDEW: Dew Point Temperature at 2m (°C)
      - T2MWET: Wet Bulb Temperature at 2m (°C)
      - TS: Earth Skin Temperature (°C)
      - T2M_RANGE: Daily Temperature Range (°C)
    """
    try:
        data = weather_service.fetch_nasa_power_data(
            latitude=latitude,
            longitude=longitude,
            start=start,
            end=end,
            parameters=parameters,
            city_name=city_name,
            force_refresh=refresh,
        )
        return data
    except Exception as e:
        logger.error(f"Error fetching NASA POWER point data: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Failed to fetch weather data: {str(e)}")


@router.post("/nasa-power/batch")
async def get_nasa_power_batch(req: BatchWeatherRequest):
    """
    Batch query NASA POWER API for multiple geographic locations (e.g. [(32.929, -95.770), (5, 10)]).
    Returns temperature snapshots and series for each location.
    """
    try:
        results = []
        for loc in req.locations:
            try:
                res = weather_service.fetch_nasa_power_data(
                    latitude=loc.latitude,
                    longitude=loc.longitude,
                    start=req.start,
                    end=req.end,
                    parameters=req.parameters,
                    city_name=loc.name,
                )
                results.append(res)
            except Exception as item_err:
                logger.warning(f"Failed to fetch for loc ({loc.latitude}, {loc.longitude}): {item_err}")
                results.append({
                    "success": False,
                    "location": {"latitude": loc.latitude, "longitude": loc.longitude, "name": loc.name},
                    "error": str(item_err),
                })
        return {
            "success": True,
            "count": len(results),
            "results": results,
        }
    except Exception as e:
        logger.error(f"Error in batch weather request: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch query failed: {str(e)}")


@router.get("/nasa-power/export")
async def export_nasa_power_json(
    latitude: float = Query(...),
    longitude: float = Query(...),
    start: str = Query("20240101"),
    end: str = Query("20241231"),
    parameters: str = Query("T2M,T2MDEW,T2MWET,TS,T2M_RANGE,T2M_MAX,T2M_MIN"),
):
    """Export weather data in downloadable JSON format matching the NASA POWER payload."""
    try:
        data = weather_service.fetch_nasa_power_data(
            latitude=latitude,
            longitude=longitude,
            start=start,
            end=end,
            parameters=parameters,
        )
        content = json.dumps(data, indent=2)
        filename = f"POWER_Point_Daily_{start}_{end}_{latitude:.4f}_{longitude:.4f}_RE.json"
        return Response(
            content=content,
            media_type="application/json",
            headers={"Content-Disposition": f'attachment; filename="{filename}"'},
        )
    except Exception as e:
        logger.error(f"Error exporting weather data: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Export failed: {str(e)}")


class SaveWeatherDatasetRequest(BaseModel):
    city_name: str
    latitude: float
    longitude: float
    records: List[Dict[str, Any]]
    source: Optional[str] = "nasa_power_live"


def _saved_col():
    col = MongoService().db[SAVED_COLLECTION]
    col.create_index([("city_key", ASCENDING), ("date", ASCENDING)], unique=True)
    return col


def _city_key(city_name: str, latitude: float, longitude: float) -> str:
    clean = str(city_name or "").strip().upper() or "CUSTOM"
    return f"{clean}:{round(float(latitude), 4)}:{round(float(longitude), 4)}"


@router.post("/saved")
async def save_weather_dataset(req: SaveWeatherDatasetRequest):
    """Persist fetched NASA POWER daily weather records for a city & period in MongoDB."""
    try:
        if not req.records:
            return {"success": False, "message": "No weather records provided to save."}
        col = _saved_col()
        ck = _city_key(req.city_name, req.latitude, req.longitude)
        now_iso = datetime.now(timezone.utc).isoformat()
        ops = []
        valid_dates = []
        for rec in req.records:
            d_str = str(rec.get("date") or "").strip()
            if not d_str:
                continue
            valid_dates.append(d_str)
            doc = {
                "city_key": ck,
                "city_name": str(req.city_name or "").strip() or "Custom Location",
                "latitude": round(float(req.latitude), 4),
                "longitude": round(float(req.longitude), 4),
                "date": d_str,
                "date_raw": rec.get("date_raw") or d_str.replace("-", ""),
                "t2m": rec.get("t2m"),
                "t2m_max": rec.get("t2m_max"),
                "t2m_min": rec.get("t2m_min"),
                "t2m_range": rec.get("t2m_range"),
                "t2mdew": rec.get("t2mdew"),
                "t2mwet": rec.get("t2mwet"),
                "ts": rec.get("ts"),
                "source": req.source or "nasa_power_live",
                "saved_at": now_iso,
            }
            ops.append(UpdateOne({"city_key": ck, "date": d_str}, {"$set": doc}, upsert=True))
        if not ops:
            return {"success": False, "message": "No valid dated records found to save."}
        col.bulk_write(ops, ordered=False)
        valid_dates.sort()
        return {
            "success": True,
            "city_key": ck,
            "city_name": req.city_name,
            "saved_count": len(ops),
            "start_date": valid_dates[0],
            "end_date": valid_dates[-1],
            "saved_at": now_iso,
        }
    except Exception as e:
        logger.error(f"Error saving weather dataset: {e}", exc_info=True)
        return {"success": False, "message": f"Failed to save weather data: {str(e)}"}


@router.get("/saved/summary")
async def get_saved_weather_summary():
    """Return summary of all saved weather datasets in MongoDB."""
    try:
        col = _saved_col()
        pipeline = [
            {
                "$group": {
                    "_id": "$city_key",
                    "city_name": {"$first": "$city_name"},
                    "latitude": {"$first": "$latitude"},
                    "longitude": {"$first": "$longitude"},
                    "min_date": {"$min": "$date"},
                    "max_date": {"$max": "$date"},
                    "day_count": {"$sum": 1},
                    "last_saved_at": {"$max": "$saved_at"},
                    "source": {"$first": "$source"},
                }
            },
            {"$sort": {"city_name": 1}},
        ]
        rows = list(col.aggregate(pipeline))
        for r in rows:
            r["city_key"] = r.pop("_id")
        return {"success": True, "datasets": rows}
    except Exception as e:
        logger.error(f"Error loading saved weather summary: {e}", exc_info=True)
        return {"success": False, "message": str(e), "datasets": []}


@router.get("/saved/records")
async def get_saved_weather_records(
    city_key: Optional[str] = Query(None),
    city_name: Optional[str] = Query(None),
    latitude: Optional[float] = Query(None),
    longitude: Optional[float] = Query(None),
    start: Optional[str] = Query(None, description="Start date YYYY-MM-DD or YYYYMMDD"),
    end: Optional[str] = Query(None, description="End date YYYY-MM-DD or YYYYMMDD"),
):
    """Fetch saved weather records from MongoDB for a location and optional date range."""
    try:
        col = _saved_col()
        q: Dict[str, Any] = {}
        if city_key:
            q["city_key"] = city_key
        elif city_name and latitude is not None and longitude is not None:
            q["city_key"] = _city_key(city_name, latitude, longitude)
        elif city_name:
            q["city_name"] = city_name

        def norm_d(d: Optional[str]) -> Optional[str]:
            if not d:
                return None
            s = d.strip()
            if len(s) == 8 and s.isdigit():
                return f"{s[:4]}-{s[4:6]}-{s[6:8]}"
            return s

        s_dt = norm_d(start)
        e_dt = norm_d(end)
        if s_dt or e_dt:
            q["date"] = {}
            if s_dt:
                q["date"]["$gte"] = s_dt
            if e_dt:
                q["date"]["$lte"] = e_dt

        records = list(col.find(q, {"_id": 0}).sort("date", 1))
        return {
            "success": True,
            "count": len(records),
            "daily_records": records,
            "source": "mongodb_saved",
        }
    except Exception as e:
        logger.error(f"Error loading saved weather records: {e}", exc_info=True)
        return {"success": False, "message": str(e), "daily_records": []}


@router.delete("/saved")
async def delete_saved_weather_records(
    city_key: str = Query(...),
    start: Optional[str] = Query(None),
    end: Optional[str] = Query(None),
):
    """Delete saved weather records for a city_key (and optional date range)."""
    try:
        col = _saved_col()
        q: Dict[str, Any] = {"city_key": city_key}
        if start or end:
            q["date"] = {}
            if start:
                q["date"]["$gte"] = start
            if end:
                q["date"]["$lte"] = end
        res = col.delete_many(q)
        return {"success": True, "deleted_count": res.deleted_count}
    except Exception as e:
        logger.error(f"Error deleting saved weather records: {e}", exc_info=True)
        return {"success": False, "message": str(e)}

