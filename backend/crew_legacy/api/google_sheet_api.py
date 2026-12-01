import logging
from datetime import datetime, timedelta
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from crew_legacy.admin_logic.auth_utils import get_authenticated_user, require_admin
from crew_legacy.database.database_mongo import system_settings_collection
from crew_legacy.services.google_sheet_sync_service import (
    get_google_sheet_config,
    get_webhook_url,
    pull_and_process_external_inputs,
    sync_month_to_sheet,
)
import requests

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/google-sheet", tags=["Google Sheet Sync"])


class SyncMonthRequest(BaseModel):
    year: int
    month: int
    forceRecreate: bool = False


class WebhookConfigRequest(BaseModel):
    webhookUrl: str
    secret: Optional[str] = None
    enableInboundPolling: Optional[bool] = None
    leaveFormUrl: Optional[str] = None


@router.get("/status")
def check_google_sheet_status(user=Depends(get_authenticated_user)):
    """Check connectivity to the Google Sheet Webhook."""
    cfg = get_google_sheet_config()
    url = cfg["webhookUrl"]
    try:
        params = {"secret": cfg["secret"]} if cfg.get("secret") else None
        res = requests.get(url, params=params, timeout=10, allow_redirects=True)
        res.raise_for_status()
        data = res.json()
        return {
            "success": True,
            "webhookUrl": url,
            "secretConfigured": bool(cfg.get("secret")),
            "enableInboundPolling": bool(cfg.get("enableInboundPolling")),
            "lastSyncAt": cfg.get("lastSyncAt").isoformat() if cfg.get("lastSyncAt") else None,
            "lastPullAt": cfg.get("lastPullAt").isoformat() if cfg.get("lastPullAt") else None,
            "spreadsheet": data.get("spreadsheet"),
            "sheets": data.get("sheets", []),
        }
    except Exception as exc:
        return {
            "success": False,
            "webhookUrl": url,
            "secretConfigured": bool(cfg.get("secret")),
            "enableInboundPolling": bool(cfg.get("enableInboundPolling")),
            "error": str(exc),
        }


@router.post("/sync-month")
def sync_month_roster(payload: SyncMonthRequest, user=Depends(get_authenticated_user)):
    """Sync all duties and leaves for a specific month to Google Sheets."""
    result = sync_month_to_sheet(payload.year, payload.month, force_recreate=payload.forceRecreate)
    if result.get("status") == "error":
        raise HTTPException(500, result.get("message") or "Google Sheet sync failed")
    return {
        "success": True,
        "message": f"Successfully synced {result.get('cellsUpdated', 0)} entries to sheet '{result.get('sheetUpdated')}'.",
        "details": result,
    }


@router.post("/sync-active-months")
def sync_active_months(user=Depends(get_authenticated_user)):
    """Pull any pending Google Form inputs, then sync current and next month to Google Sheets."""
    pull_res = pull_and_process_external_inputs()
    now = datetime.utcnow()
    next_m = (now.replace(day=1) + timedelta(days=32)).replace(day=1)
    cur_res = sync_month_to_sheet(now.year, now.month, force_recreate=True)
    nxt_res = sync_month_to_sheet(next_m.year, next_m.month, force_recreate=True)
    return {
        "success": cur_res.get("status") != "error" and nxt_res.get("status") != "error",
        "externalInputs": pull_res,
        "currentMonth": cur_res,
        "nextMonth": nxt_res,
    }


@router.post("/pull-inputs")
def pull_google_inputs(user=Depends(require_admin)):
    """Pull pending external inputs from Google Sheet Pending_Inputs tab and apply them."""
    return pull_and_process_external_inputs()


@router.put("/config")
def update_webhook_config(payload: WebhookConfigRequest, user=Depends(require_admin)):
    """Update Google Sheet Web App Webhook URL and polling settings."""
    url = payload.webhookUrl.strip()
    if not url.startswith("https://script.google.com/"):
        raise HTTPException(400, "Invalid Google Apps Script Web App URL")

    updates = {"webhookUrl": url}
    if payload.secret is not None:
        updates["secret"] = payload.secret.strip()
    if payload.enableInboundPolling is not None:
        updates["enableInboundPolling"] = bool(payload.enableInboundPolling)
    if payload.leaveFormUrl is not None:
        updates["leaveFormUrl"] = payload.leaveFormUrl.strip()

    system_settings_collection.update_one(
        {"type": "google_sheet_config"},
        {"$set": updates},
        upsert=True,
    )
    return {"success": True, "message": "Google Sheet configuration updated successfully."}
