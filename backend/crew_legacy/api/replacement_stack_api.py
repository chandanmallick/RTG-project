import csv
import io
from typing import Any, Dict, List, Optional

from bson import ObjectId
from fastapi import APIRouter, Depends, File, HTTPException, Query, UploadFile

from crew_legacy.admin_logic.auth_utils import get_authenticated_user, require_admin
from crew_legacy.database.database_mongo import employee_collection
from crew_legacy.services.replacement_stack_service import (
    delete_stack_entry,
    get_logic_config,
    list_department_stack,
    save_logic_config,
    send_three_rejection_exclusion_email,
    stack_collection,
    upsert_stack_entry,
)

router = APIRouter(prefix="/replacement", tags=["Replacement Department Stack & Logic"])


def _is_admin(user: dict) -> bool:
    if not isinstance(user, dict):
        return False
    role = str(user.get("role") or "").strip().lower()
    return bool(user.get("isAdmin") or role in ("admin", "administrator", "superadmin", "super_admin") or "admin" in role)


def _is_hod_or_admin(user: dict) -> bool:
    if _is_admin(user):
        return True
    role = str(user.get("role") or "").strip().lower()
    if any(k in role for k in ("hod", "head", "ic", "incharge", "in-charge", "department_ic")):
        return True
    if user.get("isHOD") or user.get("isDepartmentIC"):
        return True
    eid = str(user.get("employeeId") or user.get("userId") or "").strip()
    if eid:
        emp = employee_collection.find_one({"$or": [{"userId": eid}, {"employeeId": eid}]}, {"isHOD": 1, "isDepartmentIC": 1, "role": 1}) or {}
        erole = str(emp.get("role") or "").strip().lower()
        if emp.get("isHOD") or emp.get("isDepartmentIC") or any(k in erole for k in ("hod", "head", "ic")):
            return True
    return False


def _require_admin_or_hod(user: dict):
    if not _is_hod_or_admin(user):
        raise HTTPException(status_code=403, detail="Only Administrators or HODs can manage department stack entries.")


@router.get("/logic-config")
def api_get_logic_config(user=Depends(get_authenticated_user)):
    return {"success": True, **get_logic_config()}


@router.put("/logic-config")
def api_save_logic_config(payload: Dict[str, Any], user=Depends(require_admin)):
    actor_id = str(user.get("employeeId") or user.get("userId") or "ADMIN").strip()
    actor_name = str(user.get("name") or actor_id).strip()
    try:
        saved = save_logic_config(payload, actor_id=actor_id, actor_name=actor_name)
        return {"success": True, "message": "Replacement logic configuration saved.", **saved}
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))


@router.get("/department-stack")
def api_list_department_stack(
    asOfDate: Optional[str] = Query(None),
    includeAll: bool = Query(True),
    user=Depends(get_authenticated_user),
):
    data = list_department_stack(as_of_date=asOfDate, include_all=includeAll)
    return {
        "success": True,
        "canManageStack": _is_hod_or_admin(user),
        "isAdmin": _is_admin(user),
        "userDepartment": str(user.get("department") or "").strip(),
        **data,
    }


@router.post("/department-stack")
def api_create_stack_entry(payload: Dict[str, Any], user=Depends(get_authenticated_user)):
    _require_admin_or_hod(user)
    actor_id = str(user.get("employeeId") or user.get("userId") or "ADMIN").strip()
    try:
        entry = upsert_stack_entry(payload, entry_id=None, actor_id=actor_id)
        return {"success": True, "entry": entry}
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))


@router.put("/department-stack/{entry_id}")
def api_update_stack_entry(entry_id: str, payload: Dict[str, Any], user=Depends(get_authenticated_user)):
    _require_admin_or_hod(user)
    actor_id = str(user.get("employeeId") or user.get("userId") or "ADMIN").strip()
    try:
        entry = upsert_stack_entry(payload, entry_id=entry_id, actor_id=actor_id)
        return {"success": True, "entry": entry}
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))


@router.delete("/department-stack/{entry_id}")
def api_delete_stack_entry(entry_id: str, user=Depends(get_authenticated_user)):
    _require_admin_or_hod(user)
    if not delete_stack_entry(entry_id):
        raise HTTPException(status_code=404, detail="Stack entry not found")
    return {"success": True, "message": "Stack entry deleted."}


@router.post("/department-stack/upload")
async def api_upload_stack_file(
    file: UploadFile = File(...),
    user=Depends(get_authenticated_user),
):
    """Bulk upload department stack entries via CSV or Excel (.xlsx). Allowed for Admin & HOD."""
    _require_admin_or_hod(user)
    actor_id = str(user.get("employeeId") or user.get("userId") or "ADMIN").strip()
    fname = str(file.filename or "").lower()
    raw = await file.read()
    rows: List[Dict[str, Any]] = []

    try:
        if fname.endswith(".xlsx") or fname.endswith(".xls"):
            import openpyxl
            wb = openpyxl.load_workbook(io.BytesIO(raw), data_only=True)
            ws = wb.active
            data_rows = list(ws.iter_rows(values_only=True))
            if len(data_rows) < 2:
                raise HTTPException(status_code=400, detail="File has no data rows.")
            headers = [str(h or "").strip().lower().replace(" ", "_") for h in data_rows[0]]
            for r in data_rows[1:]:
                if not any(v is not None and str(v).strip() != "" for v in r):
                    continue
                rows.append({headers[i]: (r[i] if i < len(r) else "") for i in range(len(headers))})
        else:
            text = raw.decode("utf-8-sig", errors="replace")
            reader = csv.DictReader(io.StringIO(text))
            for r in reader:
                rows.append({str(k or "").strip().lower().replace(" ", "_"): v for k, v in r.items()})
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Could not parse file: {exc}")

    def _pick(d: Dict[str, Any], *keys: str) -> str:
        for k in keys:
            val = d.get(k)
            if val is not None and str(val).strip() != "":
                return str(val).strip()
        return ""

    inserted = 0
    errors: List[str] = []
    for idx, r in enumerate(rows, start=2):
        eid = _pick(r, "employeeid", "employee_id", "emp_id", "empid", "userid", "user_id")
        start_d = _pick(r, "startdate", "start_date", "from_date", "from")[:10]
        end_d = _pick(r, "enddate", "end_date", "to_date", "to")[:10]
        if not eid or not start_d or not end_d:
            errors.append(f"Row {idx}: missing employeeId / startDate / endDate")
            continue
        payload = {
            "employeeId": eid,
            "name": _pick(r, "name", "employee_name", "employeename"),
            "department": _pick(r, "department", "dept"),
            "designation": _pick(r, "designation", "desig"),
            "poolType": _pick(r, "pooltype", "pool_type", "pool") or "Both",
            "startDate": start_d,
            "endDate": end_d,
            "stackOrder": int(float(_pick(r, "stackorder", "stack_order", "order", "seq") or idx - 1)),
            "notes": _pick(r, "notes", "remarks"),
            "isActive": True,
        }
        try:
            upsert_stack_entry(payload, entry_id=None, actor_id=actor_id)
            inserted += 1
        except Exception as exc:
            errors.append(f"Row {idx} ({eid}): {exc}")

    return {
        "success": True,
        "inserted": inserted,
        "failed": len(errors),
        "errors": errors[:20],
        "message": f"Uploaded {inserted} stack entries ({len(errors)} skipped).",
    }


@router.post("/department-stack/{entry_id}/send-exclusion-mail")
def api_send_exclusion_mail(entry_id: str, user=Depends(require_admin)):
    if not ObjectId.is_valid(entry_id):
        raise HTTPException(status_code=400, detail="Invalid entry ID")
    doc = stack_collection.find_one({"_id": ObjectId(entry_id)})
    if not doc:
        raise HTTPException(status_code=404, detail="Stack entry not found")
    eid = str(doc.get("employeeId") or "").strip()
    pool_type = str(doc.get("poolType") or "SIC").strip()
    rej_pool = "Shift Engineer" if pool_type.lower() == "shift engineer" else "SIC"
    res = send_three_rejection_exclusion_email(eid, pool_type=rej_pool, force=True)
    if not res.get("sent"):
        raise HTTPException(status_code=400, detail=res.get("reason") or "Failed to send alert mail")
    return {"success": True, **res}
