# main.py

import os
import time
from collections import deque
from datetime import datetime
from pathlib import Path

from fastapi import FastAPI
from fastapi import Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from config.settings import RUN_SCHEDULER

from routes.sync_routes import router

from routes.pipeline_routes import (router as pipeline_router)

from routes.log_routes import (router as log_router)

from scheduler.jobs import scheduler

from routes.rtg_dashboard_routes import router as rtg_dashboard_router

from routes.psp_routes import router as psp_router
from routes.frequency_routes import router as frequency_router
from routes.crms_compilation_routes import router as crms_compilation_router
from routes.old_logbook_routes import router as old_logbook_router
from routes.outage_ml_routes import router as outage_ml_router
from routes.crew_routes import router as crew_router
from routes.crew_legacy_routes import router as crew_legacy_router
from routes.dso_report_routes import router as dso_report_router
from routes.plant_deviation_routes import router as plant_deviation_router
from routes.data_validation_routes import router as data_validation_router
from routes.sri_routes import router as sri_router
from routes.mobile_briefing_routes import router as mobile_briefing_router
from routes.power_map_routes import router as power_map_router
from routes.weather_routes import router as weather_router
from routes.ppt_routes import router as ppt_router
from crew_legacy.admin_logic.audit_service import record_audit_event

import urllib3


urllib3.disable_warnings(
    urllib3.exceptions.InsecureRequestWarning
)

API_HIT_LOG = deque(maxlen=300)
SERVER_STARTED_AT = datetime.now()

app = FastAPI(
    title=os.getenv(
        "APP_BACKEND_TITLE",
        "COMPASS Backend"
    )
)

uploads_directory = Path(__file__).resolve().parent / "uploads"
uploads_directory.mkdir(parents=True, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=str(uploads_directory)), name="crew-uploads")

cors_origins_raw = os.getenv(
    "CORS_ALLOW_ORIGINS",
    "http://localhost:3001,http://127.0.0.1:3001,http://10.3.230.60:3001,http://localhost:5173,http://127.0.0.1:5173"
)

cors_origins = [
    origin.strip()
    for origin in cors_origins_raw.split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "X-Crew-Employee-ID", "Accept"],
)


@app.middleware("http")
async def log_requests(request: Request, call_next):

    start_time = time.perf_counter()

    request_body = None
    if request.method.upper() in {"POST", "PUT", "PATCH", "DELETE"}:
        try:
            request_body = await request.json()
        except Exception:
            request_body = None

    response = await call_next(request)
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("X-Frame-Options", "SAMEORIGIN")
    response.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
    response.headers.setdefault("Permissions-Policy", "geolocation=(), microphone=(), camera=()")
    response.headers.setdefault("X-XSS-Protection", "1; mode=block")

    if request.method.upper() in {"POST", "PUT", "PATCH", "DELETE"} and response.status_code < 400:
        try:
            from crew_legacy.admin_logic.auth_utils import get_authenticated_user
            actor = get_authenticated_user(request)
        except Exception:
            actor = {"employeeId": "System", "name": "System", "role": "system"}
        try:
            record_audit_event(
                actor=actor,
                method=request.method,
                path=request.url.path,
                status_code=response.status_code,
                payload=request_body,
                query=dict(request.query_params),
                ip=request.client.host if request.client else None,
            )
        except Exception as audit_error:
            print(f"AUDIT WRITE FAILED {request.method} {request.url.path}: {audit_error}", flush=True)

    duration_ms = (
        time.perf_counter() - start_time
    ) * 1000

    if not request.url.path.endswith("/audit-trail/api-hits"):
        emp_hdr = request.headers.get("x-crew-employee-id") or ""
        if not emp_hdr:
            auth_hdr = request.headers.get("authorization") or ""
            if auth_hdr.lower().startswith("bearer "):
                try:
                    from crew_legacy.admin_logic.auth_utils import decode_access_token
                    emp_hdr = str(decode_access_token(auth_hdr.split(" ", 1)[1].strip()).get("employeeId") or "")
                except Exception:
                    emp_hdr = ""
        API_HIT_LOG.append({
            "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "method": request.method,
            "path": request.url.path,
            "query": request.url.query or "",
            "status": response.status_code,
            "durationMs": round(duration_ms, 1),
            "clientIp": request.client.host if request.client else "",
            "employeeId": emp_hdr,
        })

    print(
        (
            f"API HIT {request.method} "
            f"{request.url.path}"
            f"{'?' + request.url.query if request.url.query else ''} "
            f"-> {response.status_code} "
            f"({duration_ms:.1f} ms)"
        ),
        flush=True
    )

    return response

app.include_router(
    router,
    prefix="/api"
)

app.include_router(
    pipeline_router
)

app.include_router(
    log_router,
    prefix="/api"
)

app.include_router(
    rtg_dashboard_router
)

app.include_router(
    psp_router
)

app.include_router(
    frequency_router
)
app.include_router(crms_compilation_router)

app.include_router(
    old_logbook_router
)

app.include_router(
    outage_ml_router
)

app.include_router(
    crew_router
)

app.include_router(
    crew_legacy_router
)

app.include_router(
    dso_report_router
)

app.include_router(
    plant_deviation_router
)

app.include_router(
    data_validation_router
)

app.include_router(
    sri_router
)

app.include_router(
    mobile_briefing_router
)

app.include_router(
    power_map_router
)

app.include_router(
    weather_router
)

app.include_router(
    ppt_router
)

@app.on_event("startup")
async def startup_event():

    if RUN_SCHEDULER:
        print("Scheduler enabled: starting background jobs", flush=True)
        try:
            from crew_legacy.services.google_sheet_sync_service import sync_active_months_job
            scheduler.add_job(sync_active_months_job, "interval", hours=1, id="google_sheet_hourly_sync", replace_existing=True)
            from crew_legacy.services.google_sheet_sync_service import pull_external_inputs_job
            scheduler.add_job(pull_external_inputs_job, "interval", minutes=2, id="google_sheet_input_poll", replace_existing=True)
        except Exception as exc:
            print(f"Failed to register Google Sheet hourly sync: {exc}", flush=True)
        scheduler.start()
    else:
        print("Scheduler disabled: RUN_SCHEDULER=false", flush=True)

@app.get("/")
def root():

    return {
        "status":
            "RTG Backend Running"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
