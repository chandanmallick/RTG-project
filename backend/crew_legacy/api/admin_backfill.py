"""Admin-only endpoints to preview and apply historical Excel shift/leave/replacement backfills."""

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile

from crew_legacy.admin_logic.auth_utils import get_authenticated_user
from crew_legacy.database.database_mongo import operational_db
from services.historical_roster_importer import (
    apply_historical_backfill,
    preview_historical_backfill,
)

router = APIRouter(prefix="/admin/historical-backfill", tags=["Historical Backfill"])


def _require_admin(user: dict):
    role = str((user or {}).get("role") or "").strip().lower()
    if role not in ("admin", "superadmin", "super admin"):
        raise HTTPException(status_code=403, detail="Admin access required for historical backfill.")
    return user


@router.post("/preview")
async def preview_backfill(
    file: UploadFile = File(...),
    group_cutoff: str = Form("2026-06-01"),
    record_cutoff: str = Form("2026-09-01"),
    current_user: dict = Depends(get_authenticated_user),
):
    _require_admin(current_user)
    content = await file.read()
    if not content:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")
    try:
        return preview_historical_backfill(
            operational_db,
            content,
            group_cutoff=group_cutoff.strip(),
            record_cutoff=record_cutoff.strip(),
        )
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Failed to parse workbook: {exc}")


@router.post("/apply")
async def apply_backfill(
    file: UploadFile = File(...),
    group_cutoff: str = Form("2026-06-01"),
    record_cutoff: str = Form("2026-09-01"),
    source_tag: str = Form("excel_backfill_admin_upload"),
    overwrite_groups: bool = Form(False),
    current_user: dict = Depends(get_authenticated_user),
):
    _require_admin(current_user)
    content = await file.read()
    if not content:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")
    try:
        return apply_historical_backfill(
            operational_db,
            content,
            group_cutoff=group_cutoff.strip(),
            record_cutoff=record_cutoff.strip(),
            source_tag=source_tag.strip() or "excel_backfill_admin_upload",
            overwrite_groups=overwrite_groups,
        )
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Failed to apply backfill: {exc}")

