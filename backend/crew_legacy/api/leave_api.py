from fastapi import APIRouter, HTTPException, Query, Depends
from fastapi import File, UploadFile
from fastapi.responses import Response
from datetime import date, datetime, timedelta
from bson import ObjectId
from io import BytesIO
from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

from crew_legacy.database.database_mongo import (
    leave_request_collection,
    leave_approval_delegation_collection,
    employee_daily_collection,
    employee_collection,
    DutyLeave_collection,
    system_settings_collection,
    compensatory_off_collection,
    deleted_leave_collection,
    page_access_collection,
    organization_unit_collection,
    roster_group_collection,
    roster_master_collection,
    holiday_master_collection,
)

from crew_legacy.admin_logic.auth_utils import get_authenticated_user
from crew_legacy.admin_logic.notification_service import notify_all
from typing import Optional
import uuid
import re

router = APIRouter()

ACTIVE_LEAVE_STATUSES = ["Applied", "Forwarded", "Forwarded by SIC", "Approved"]


def clean_id(value) -> str:
    return str(value or "").replace("\xa0", " ").strip()


def leave_date_summary(leaves: list[dict]) -> str:
    """Return a compact, truthful summary for one multi-date leave action."""
    dates = sorted({clean_id(leave.get("date")) for leave in leaves if clean_id(leave.get("date"))})
    if not dates:
        return "-"
    if len(dates) == 1:
        return dates[0]

    try:
        parsed = [datetime.strptime(value, "%Y-%m-%d") for value in dates]
        is_contiguous = all(
            current - previous == timedelta(days=1)
            for previous, current in zip(parsed, parsed[1:])
        )
    except ValueError:
        is_contiguous = False

    if is_contiguous:
        return f"{dates[0]} to {dates[-1]}"
    return ", ".join(dates)


def leave_type_summary(leaves: list[dict]) -> str:
    leave_types = list(dict.fromkeys(
        clean_id(leave.get("leaveType")) or ("Station Leave" if leave.get("stationLeave") else "")
        for leave in leaves
        if clean_id(leave.get("leaveType")) or leave.get("stationLeave")
    ))
    return ", ".join(leave_types) or "-"


def add_grouped_leave_notification(groups: dict, leave: dict, recipient_ids) -> None:
    """Collect daily leave rows into one notification per affected employee."""
    employee_id = clean_id(leave.get("employeeId"))
    key = employee_id or str(leave.get("_id"))
    bucket = groups.setdefault(key, {"leaves": [], "recipient_ids": set()})
    bucket["leaves"].append(leave)
    bucket["recipient_ids"].update(
        clean_id(value) for value in (recipient_ids or []) if clean_id(value)
    )


def is_admin(user: dict) -> bool:
    return str(user.get("role") or "").lower() == "admin" or clean_id(user.get("employeeId")) == "50041"


def validate_block_dates(start_date, end_date):
    try:
        start = date.fromisoformat(str(start_date))
        end = date.fromisoformat(str(end_date))
        if start.isoformat() != start_date or end.isoformat() != end_date or end < start:
            raise ValueError()
    except (ValueError, TypeError):
        raise HTTPException(400, "Enter valid start and end dates; end must not precede start")


def ensure_leave_dates_open(dates, employee=None):
    dates = sorted(set(str(value or "").strip() for value in dates))
    for value in dates:
        validate_block_dates(value, value)
    if not dates:
        return
    blocks = system_settings_collection.find({
        "type": "leave_block", "active": True,
        "startDate": {"$lte": dates[-1]}, "endDate": {"$gte": dates[0]},
    })
    for block in blocks:
        if block.get("leaveBlocked", True) is False:
            continue
        scope = set(block.get("departmentIds") or [])
        if scope:
            if not employee:
                raise HTTPException(400, "Employee is required to check department leave restrictions")
            from crew_legacy.api.special_events import department_ids
            if not scope.intersection(department_ids(employee)):
                continue
        affected = [value for value in dates if block["startDate"] <= value <= block["endDate"]]
        if affected:
            raise HTTPException(409, f"Leave applications are blocked for {', '.join(affected)}: {block.get('reason', 'Administrative restriction')}")


@router.get("/blocked-periods")
def get_blocked_leave_periods(user=Depends(get_authenticated_user)):
    return [{"id": str(item["_id"]), "startDate": item["startDate"],
             "endDate": item["endDate"], "reason": item.get("reason", ""),
             "active": item.get("active", True)}
            for item in system_settings_collection.find(
                {"type": "leave_block", "leaveBlocked": {"$exists": False}, **({} if is_admin(user) else {"active": True})}
            ).sort("startDate", 1) if not item.get("departmentIds")]


@router.post("/blocked-periods")
def create_blocked_leave_period(data: dict, user=Depends(get_authenticated_user)):
    if not is_admin(user):
        raise HTTPException(403, "Only an administrator can block leave")
    start_date, end_date = data.get("startDate"), data.get("endDate")
    validate_block_dates(start_date, end_date)
    reason = str(data.get("reason") or "").strip()
    if not reason or len(reason) > 500:
        raise HTTPException(400, "Enter a reason of 1 to 500 characters")
    result = system_settings_collection.insert_one({
        "type": "leave_block", "active": True, "startDate": start_date,
        "endDate": end_date, "reason": reason,
        "createdBy": clean_id(user.get("employeeId")), "createdOn": datetime.utcnow(),
    })
    return {"id": str(result.inserted_id), "message": "Leave blocked for all employees"}


@router.delete("/blocked-periods/{block_id}")
def revoke_blocked_leave_period(block_id: str, user=Depends(get_authenticated_user)):
    if not is_admin(user):
        raise HTTPException(403, "Only an administrator can unblock leave")
    try:
        object_id = ObjectId(block_id)
    except Exception:
        raise HTTPException(400, "Invalid blocked period")
    result = system_settings_collection.update_one(
        {"_id": object_id, "type": "leave_block", "active": True},
        {"$set": {"active": False, "revokedBy": clean_id(user.get("employeeId")), "revokedOn": datetime.utcnow()}},
    )
    if not result.matched_count:
        raise HTTPException(404, "Blocked period not found")
    return {"message": "Leave period reopened"}


@router.put("/blocked-periods/{block_id}/status")
def set_blocked_leave_period_status(block_id: str, data: dict, user=Depends(get_authenticated_user)):
    if not is_admin(user):
        raise HTTPException(403, "Only an administrator can change a blocked period")
    try:
        object_id = ObjectId(block_id)
    except Exception as exc:
        raise HTTPException(400, "Invalid blocked period") from exc
    if not isinstance(data.get("active"), bool):
        raise HTTPException(400, "active must be true or false")
    active = data["active"]
    now = datetime.utcnow()
    actor = clean_id(user.get("employeeId"))
    result = system_settings_collection.update_one(
        {"_id": object_id, "type": "leave_block"},
        {"$set": {
            "active": active,
            "statusChangedBy": actor,
            "statusChangedOn": now,
            **({"reEnabledBy": actor, "reEnabledOn": now} if active else {"disabledBy": actor, "disabledOn": now}),
        }},
    )
    if not result.matched_count:
        raise HTTPException(404, "Blocked period not found")
    return {"message": "Leave block enabled" if active else "Leave block temporarily disabled", "active": active}


@router.delete("/blocked-periods/{block_id}/permanent")
def delete_blocked_leave_period(block_id: str, user=Depends(get_authenticated_user)):
    if not is_admin(user):
        raise HTTPException(403, "Only an administrator can permanently delete a blocked period")
    try:
        object_id = ObjectId(block_id)
    except Exception as exc:
        raise HTTPException(400, "Invalid blocked period") from exc
    result = system_settings_collection.delete_one({"_id": object_id, "type": "leave_block"})
    if not result.deleted_count:
        raise HTTPException(404, "Blocked period not found")
    return {"message": "Blocked period permanently deleted"}


def blocked_period_staffing(block: dict, additional_department: str = "") -> dict:
    start_date, end_date = block["startDate"], block["endDate"]
    dates = []
    current = datetime.strptime(start_date, "%Y-%m-%d")
    through = datetime.strptime(end_date, "%Y-%m-%d")
    while current <= through:
        dates.append(current.strftime("%Y-%m-%d"))
        current += timedelta(days=1)

    records = list(employee_daily_collection.find({
        "date": {"$gte": start_date, "$lte": end_date},
        "assignedDuty": {"$in": ["Morning", "Evening", "Night"]},
    }))
    employee_ids = list({clean_id(item.get("employeeId")) for item in records if clean_id(item.get("employeeId"))})
    employees = {
        clean_id(item.get("userId") or item.get("employeeId")): item
        for item in employee_collection.find({"$or": [{"userId": {"$in": employee_ids}}, {"employeeId": {"$in": employee_ids}}]})
    }
    all_dept_names = {
        clean_id(value)
        for employee in employees.values()
        for value in (employee.get("departments") or [employee.get("department")])
        if clean_id(value)
    }
    for unit in organization_unit_collection.find({"unitType": "department", "isActive": {"$ne": False}}):
        name = clean_id(unit.get("name"))
        if name:
            all_dept_names.add(name)
    for emp in employee_collection.find({"isActive": {"$ne": False}}, {"departments": 1, "department": 1}):
        for value in (emp.get("departments") or [emp.get("department")]):
            val = clean_id(value)
            if val:
                all_dept_names.add(val)
    departments = sorted(all_dept_names)

    shifts = {shift: {value: [] for value in dates} for shift in ["Morning", "Evening", "Night"]}
    leave_shifts = {shift: {value: [] for value in dates} for shift in ["Morning", "Evening", "Night"]}
    replacement_shifts = {shift: {value: [] for value in dates} for shift in ["Morning", "Evening", "Night"]}
    additional = {value: [] for value in dates}
    selected_department = clean_id(additional_department)

    for record in records:
        employee_id = clean_id(record.get("employeeId"))
        employee = employees.get(employee_id) or {}
        if block.get("departmentIds"):
            from crew_legacy.api.special_events import department_ids
            if not set(block["departmentIds"]).intersection(department_ids(employee)):
                continue
        employee_departments = [clean_id(value) for value in (employee.get("departments") or [employee.get("department")]) if clean_id(value)]
        entry = {
            "employeeId": employee_id,
            "name": record.get("name") or employee.get("name") or employee_id,
            "replacement": bool(record.get("replacementDuty")),
            "department": ", ".join(employee_departments),
        }
        group_name = clean_id(record.get("groupName")).lower()
        leave_status = clean_id(record.get("leaveStatus"))
        on_leave = leave_status in ACTIVE_LEAVE_STATUSES
        if on_leave:
            leave_shifts[record["assignedDuty"]][record["date"]].append(entry)
        elif group_name != "general":
            shifts[record["assignedDuty"]][record["date"]].append(entry)
        if entry["replacement"]:
            replacement_shifts[record["assignedDuty"]][record["date"]].append(entry)

    if selected_department:
        dept_emps = list(employee_collection.find({
            "isActive": {"$ne": False},
            "$or": [
                {"department": selected_department},
                {"departments": selected_department},
            ],
        }))
        dept_emp_ids = [clean_id(emp.get("userId") or emp.get("employeeId")) for emp in dept_emps if clean_id(emp.get("userId") or emp.get("employeeId"))]
        dept_daily_map = {
            (clean_id(item.get("employeeId")), item.get("date")): item
            for item in employee_daily_collection.find({
                "date": {"$gte": start_date, "$lte": end_date},
                "employeeId": {"$in": dept_emp_ids},
            })
        }
        dept_leaves_map = {
            (clean_id(item.get("employeeId")), item.get("date")): item
            for item in leave_request_collection.find({
                "date": {"$gte": start_date, "$lte": end_date},
                "employeeId": {"$in": dept_emp_ids},
                "finalStatus": {"$in": list(ACTIVE_LEAVE_STATUSES)},
            })
        }
        for d in dates:
            for emp in dept_emps:
                eid = clean_id(emp.get("userId") or emp.get("employeeId"))
                if not eid:
                    continue
                daily_rec = dept_daily_map.get((eid, d)) or {}
                has_leave = (
                    clean_id(daily_rec.get("leaveStatus")) in ACTIVE_LEAVE_STATUSES
                    or (eid, d) in dept_leaves_map
                )
                if not has_leave:
                    additional[d].append({
                        "employeeId": eid,
                        "name": emp.get("name") or daily_rec.get("name") or eid,
                        "replacement": bool(daily_rec.get("replacementDuty")),
                        "department": selected_department,
                        "assignedDuty": daily_rec.get("assignedDuty") or "Available / General",
                    })
        # If no employees found through employee master, fallback to checking records
        if not any(additional.values()):
            for record in records:
                employee_id = clean_id(record.get("employeeId"))
                employee = employees.get(employee_id) or {}
                employee_departments = [clean_id(value) for value in (employee.get("departments") or [employee.get("department")]) if clean_id(value)]
                leave_status = clean_id(record.get("leaveStatus"))
                on_leave = leave_status in ACTIVE_LEAVE_STATUSES
                if selected_department in employee_departments and not on_leave:
                    additional[record["date"]].append({
                        "employeeId": employee_id,
                        "name": record.get("name") or employee.get("name") or employee_id,
                        "replacement": bool(record.get("replacementDuty")),
                        "department": ", ".join(employee_departments),
                        "assignedDuty": record.get("assignedDuty") or "Shift",
                    })

    return {
        "id": str(block["_id"]), "startDate": start_date, "endDate": end_date,
        "reason": block.get("reason", ""), "dates": dates,
        "dayNames": {value: datetime.strptime(value, "%Y-%m-%d").strftime("%a") for value in dates},
        "departments": departments, "selectedDepartment": selected_department,
        "shifts": shifts, "leaveShifts": leave_shifts,
        "replacementShifts": replacement_shifts, "additionalStrength": additional,
    }


def get_leave_block(block_id: str) -> dict:
    try:
        object_id = ObjectId(block_id)
    except Exception as exc:
        raise HTTPException(400, "Invalid blocked period") from exc
    block = system_settings_collection.find_one({"_id": object_id, "type": "leave_block", "active": True})
    if not block:
        raise HTTPException(404, "Blocked period not found")
    return block


@router.get("/blocked-periods/{block_id}/staffing")
def get_blocked_period_staffing(block_id: str, additionalDepartment: str = Query(""), user=Depends(get_authenticated_user)):
    block = get_leave_block(block_id)
    if block.get("departmentIds"):
        from crew_legacy.api.special_events import require_scope
        require_scope(user, block["departmentIds"])
    return blocked_period_staffing(block, additionalDepartment)


@router.get("/blocked-periods/{block_id}/staffing.xlsx")
def export_blocked_period_staffing(block_id: str, additionalDepartment: str = Query(""), user=Depends(get_authenticated_user)):
    block = get_leave_block(block_id)
    if block.get("departmentIds"):
        from crew_legacy.api.special_events import require_scope
        require_scope(user, block["departmentIds"])
    report = blocked_period_staffing(block, additionalDepartment)
    workbook = Workbook()
    sheet = workbook.active
    sheet.title = "Blocked period staffing"
    last_column = get_column_letter(len(report["dates"]) + 1)
    sheet.append([f"Special Event roster · {report['startDate']} to {report['endDate']}"])
    sheet.merge_cells(f"A1:{last_column}1")
    sheet.append([f"Event / block reason: {report['reason']}"])
    sheet.merge_cells(f"A2:{last_column}2")
    sheet.append(["Date", *report["dates"]])
    sheet.append(["Day", *[report["dayNames"][value] for value in report["dates"]]])

    def append_section(title, source, empty="NR"):
        sheet.append([title])
        section_row = sheet.max_row
        sheet.merge_cells(f"A{section_row}:{last_column}{section_row}")
        for shift in ["Morning", "Evening", "Night"]:
            sheet.append([shift, *[
                "\n".join(item["name"] for item in source[shift][value]) or empty
                for value in report["dates"]
            ]])
        return section_row

    duty_header = append_section("1. Main duty strength · employees on leave excluded", report["shifts"])
    if report["selectedDepartment"]:
        sheet.append([f"Additional strength — {report['selectedDepartment']}", *[
            "\n".join(item["name"] for item in report["additionalStrength"][value]) or "-"
            for value in report["dates"]
        ]])
    leave_header = append_section("2. Employees on leave · shift-wise", report["leaveShifts"], "-")
    replacement_header = append_section("3. Replacement employees · shift-wise", report["replacementShifts"], "-")
    sheet.freeze_panes = "B2"
    for column_index in range(1, len(report["dates"]) + 2):
        sheet.column_dimensions[get_column_letter(column_index)].width = 22 if column_index > 1 else 28
        for cell in sheet[get_column_letter(column_index)]:
            cell.alignment = Alignment(wrap_text=True, vertical="top")
    for row_number, color in [(1, "1F4E78"), (2, "D9EAF7"), (duty_header, "DDEBF7"), (leave_header, "FCE4D6"), (replacement_header, "E2F0D9")]:
        for cell in sheet[row_number]:
            cell.font = Font(bold=True, color="FFFFFF" if row_number == 1 else "000000")
            cell.fill = PatternFill("solid", fgColor=color)
    for row_number, color in [(3, "FFF200"), (4, "92D050")]:
        for cell in sheet[row_number]:
            cell.font = Font(bold=True)
            cell.fill = PatternFill("solid", fgColor=color)
    output = BytesIO()
    workbook.save(output)
    filename = f"blocked_leave_staffing_{report['startDate']}_{report['endDate']}.xlsx"
    return Response(output.getvalue(), media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", headers={"Content-Disposition": f'attachment; filename="{filename}"'})


def can_view_all_leaves(user: dict) -> bool:
    """Global leave visibility is intentionally separate from page access."""
    # 50041 is the portal's configured leave-calendar administrator.  Other
    # people, including users with an "admin" title, retain organisation-only
    # visibility unless their account is explicitly made the configured admin.
    employee_id = clean_id(user.get("employeeId") or user.get("userId"))
    if employee_id == "50041":
        return True
    access = page_access_collection.find_one(
        {"userId": employee_id},
        {"pages.leave_calendar_all.view": 1},
    ) or {}
    return bool(((access.get("pages") or {}).get("leave_calendar_all") or {}).get("view"))


def employee_id_filter(employee_id: str) -> dict:
    return {"$regex": rf"^\s*{re.escape(clean_id(employee_id))}\s*$"}


def organization_leave_observer_ids(employee: dict) -> list[str]:
    """Reporting officers and HOD resolved from the Organization Master."""
    employee_id = clean_id(employee.get("userId") or employee.get("employeeId"))
    stored = employee.get("reportingOfficerIds") or employee.get("reportingOfficerId") or []
    values = []
    try:
        from crew_legacy.api.admin_api import resolve_employee_organization
        resolved = resolve_employee_organization(
            employee.get("manualFunctionIds", employee.get("functionIds")),
            employee_id,
        )
        values.extend(resolved.get("reportingOfficerIds") or [])
        values.extend([
            resolved.get("intermediaryReportingId"),
            resolved.get("hodId"),
        ])
    except Exception:
        pass
    values.extend(stored if isinstance(stored, list) else [stored])
    values.extend([employee.get("intermediaryReportingId"), employee.get("hodId")])
    return [
        value for value in dict.fromkeys(clean_id(item) for item in values)
        if value and value != employee_id
    ]


def direct_reporting_officer_ids(employee: dict) -> list[str]:
    """Resolve only the employee's direct reporting officer(s)."""
    employee_id = clean_id(employee.get("userId") or employee.get("employeeId"))
    values = []
    try:
        from crew_legacy.api.admin_api import resolve_employee_organization
        resolved = resolve_employee_organization(
            employee.get("manualFunctionIds", employee.get("functionIds")),
            employee_id,
        )
        values.extend(resolved.get("reportingOfficerIds") or [])
    except Exception:
        stored = employee.get("reportingOfficerIds") or employee.get("reportingOfficerId") or []
        values.extend(stored if isinstance(stored, list) else [stored])
    return [
        value for value in dict.fromkeys(clean_id(item) for item in values)
        if value and value != employee_id
    ]


def organization_leave_approval_chain(employee: dict) -> tuple[list[dict], int]:
    """Snapshot a non-shift employee's configured reporting hierarchy."""
    from crew_legacy.api.admin_api import resolve_employee_organization

    employee_id = clean_id(employee.get("userId") or employee.get("employeeId"))
    resolved = resolve_employee_organization(
        employee.get("manualFunctionIds", employee.get("functionIds")), employee_id
    )
    override = employee.get("leaveApprovalLevelsOverride")
    override_value = str(override or "")
    reporting_to_intermediary = override_value == "2_intermediary"
    configured_levels = 2 if reporting_to_intermediary else (
        int(override) if override_value in {"1", "2", "3"}
        else int(resolved.get("organizationLeaveApprovalLevels") or 2)
    )
    level_values = [("Reporting Officer / HOD", resolved.get("reportingOfficerIds") or [resolved.get("hodId")])] if configured_levels == 1 else [
        ("Reporting Officer", resolved.get("reportingOfficerIds") or []),
    ]
    if reporting_to_intermediary or configured_levels == 3:
        level_values.append(("Intermediary Reporting Officer", [resolved.get("intermediaryReportingId")]))
    if configured_levels > 1 and not reporting_to_intermediary:
        level_values.append(("HOD", [resolved.get("hodId")]))

    used = set()
    chain = []
    for level, raw_ids in level_values:
        approver_ids = [
            value for value in dict.fromkeys(clean_id(item) for item in raw_ids)
            if value and value != employee_id and value not in used
        ]
        if not approver_ids:
            continue
        used.update(approver_ids)
        people = {value: employee_by_id(value) for value in approver_ids}
        chain.append({
            "level": level,
            "employeeIds": approver_ids,
            "employeeId": approver_ids[0],
            "names": [people[value].get("name") or value for value in approver_ids],
            "name": people[approver_ids[0]].get("name") or approver_ids[0],
            "status": "Pending", "actedBy": None, "actedOn": None,
        })
    if len(chain) != configured_levels:
        missing = " → ".join(level for level, _values in level_values)
        raise HTTPException(
            409,
            f"The employee's {configured_levels}-level leave hierarchy is incomplete. Configure {missing} in Employee/Organization Master.",
        )
    return chain, configured_levels


def is_organization_leave(leave: dict) -> bool:
    return leave.get("approvalMode") == "Organization"


def current_organization_approval(leave: dict):
    chain = leave.get("approvalChain") or []
    index = int(leave.get("currentApprovalIndex") or 0)
    return (index, chain[index]) if 0 <= index < len(chain) else (index, None)


def step_approver_ids(step: dict) -> list[str]:
    return [
        value for value in dict.fromkeys(
            clean_id(item) for item in (step.get("employeeIds") or [step.get("employeeId")])
        ) if value
    ]


def active_leave_delegation(delegator_id: str, delegate_id: str, on_date: str = None) -> dict:
    """Return a currently effective, non-revoked delegation for this approval actor."""
    date_value = on_date or datetime.utcnow().strftime("%Y-%m-%d")
    return leave_approval_delegation_collection.find_one({
        "delegatorEmployeeId": clean_id(delegator_id),
        "delegateEmployeeId": clean_id(delegate_id),
        "status": "Active",
        "startDate": {"$lte": date_value},
        "endDate": {"$gte": date_value},
    }) or {}


def organization_step_actor(user: dict, step: dict) -> tuple[bool, str]:
    """Whether user is the configured approver or is formally delegated by one."""
    actor = clean_id(user.get("employeeId") or user.get("userId"))
    if is_admin(user):
        return True, ""
    for approver_id in step_approver_ids(step):
        if actor == approver_id:
            return True, ""
        if active_leave_delegation(approver_id, actor):
            return True, approver_id
    return False, ""


def delegation_actor_metadata(user: dict, step: dict) -> dict:
    allowed, delegator_id = organization_step_actor(user, step)
    if not allowed or not delegator_id:
        return {}
    person = employee_by_id(delegator_id)
    return {"delegatedBy": delegator_id, "delegatedByName": person.get("name") or delegator_id}


def migrate_pending_nonshift_leave_workflows() -> int:
    """Lazily convert legacy General-duty requests that were incorrectly waiting for SIC."""
    migrated = 0
    records = leave_request_collection.find({
        "finalStatus": "Applied",
        "$or": [{"approvalMode": {"$exists": False}}, {"approvalMode": None}],
    })
    for leave in records:
        if shift_group_for_date(leave.get("employeeId"), leave.get("date")):
            continue
        employee = employee_by_id(leave.get("employeeId"))
        if not employee:
            continue
        try:
            chain, configured_levels = organization_leave_approval_chain(employee)
        except HTTPException:
            continue
        result = leave_request_collection.update_one(
            {"_id": leave["_id"], "$or": [{"approvalMode": {"$exists": False}}, {"approvalMode": None}]},
            {"$set": {
                "approvalMode": "Organization", "approvalChain": chain,
                "configuredApprovalLevels": configured_levels, "currentApprovalIndex": 0,
                "organizationApprovalStatus": "Pending", "sicApprovalStatus": "Not Applicable",
                "updatedOn": datetime.utcnow(),
            }},
        )
        migrated += result.modified_count
    return migrated


def refresh_unacted_organization_leave_workflows() -> int:
    """Redirect every unacted approval stage to the employee's live hierarchy.

    Completed steps remain immutable audit evidence. The current and future
    pending stages are rebuilt whenever Organization Master changes.
    """
    refreshed = 0
    records = leave_request_collection.find({
        "finalStatus": "Applied",
        "approvalMode": "Organization",
        "organizationApprovalStatus": {"$in": ["Pending", "In Progress"]},
    })
    for leave in records:
        old_chain = leave.get("approvalChain") or []
        current_index = int(leave.get("currentApprovalIndex") or 0)
        completed_steps = old_chain[:current_index]
        employee = employee_by_id(leave.get("employeeId"))
        if not employee:
            continue
        try:
            new_chain, configured_levels = organization_leave_approval_chain(employee)
        except HTTPException:
            continue

        def signature(chain):
            return [
                (step.get("level"), tuple(step_approver_ids(step)))
                for step in chain
            ]

        completed_levels = {step.get("level") for step in completed_steps}
        completed_actors = {actor for step in completed_steps for actor in step_approver_ids(step)}
        pending_steps = [
            step for step in new_chain
            if step.get("level") not in completed_levels
            and not completed_actors.intersection(step_approver_ids(step))
        ]
        refreshed_chain = completed_steps + pending_steps
        if signature(old_chain) == signature(refreshed_chain):
            continue
        result = leave_request_collection.update_one(
            {"_id": leave["_id"], "finalStatus": "Applied"},
            {"$set": {
                "approvalChain": refreshed_chain,
                "configuredApprovalLevels": configured_levels,
                "currentApprovalIndex": len(completed_steps),
                "organizationApprovalStatus": "In Progress" if completed_steps else "Pending",
                "approvalHierarchyRefreshedOn": datetime.utcnow(),
                "updatedOn": datetime.utcnow(),
            }},
        )
        refreshed += result.modified_count
    return refreshed


def visible_leave_employee_ids(user: dict, employees: Optional[list[dict]] = None) -> set[str]:
    """Actor plus every recursively reporting subordinate from Organization Master."""
    active_employees = employees if employees is not None else list(
        employee_collection.find({"isActive": {"$ne": False}})
    )
    all_ids = {
        clean_id(employee.get("userId") or employee.get("employeeId"))
        for employee in active_employees
        if clean_id(employee.get("userId") or employee.get("employeeId"))
    }
    if can_view_all_leaves(user):
        return all_ids

    actor = clean_id(user.get("employeeId") or user.get("userId"))
    visible = {actor} if actor else set()
    changed = True
    while changed:
        changed = False
        for employee in active_employees:
            employee_id = clean_id(employee.get("userId") or employee.get("employeeId"))
            if not employee_id or employee_id in visible:
                continue
            if visible.intersection(direct_reporting_officer_ids(employee)):
                visible.add(employee_id)
                changed = True
    return visible


_emp_cache = {}
_emp_cache_time = 0

def employee_by_id(employee_id: str) -> dict:
    global _emp_cache, _emp_cache_time
    employee_id = clean_id(employee_id)
    if not employee_id:
        return {}
    import time
    now_ts = time.time()
    if now_ts - _emp_cache_time > 60:
        _emp_cache = {}
        _emp_cache_time = now_ts
    if employee_id in _emp_cache:
        return _emp_cache[employee_id]
    emp = employee_collection.find_one({
        "$or": [
            {"userId": employee_id_filter(employee_id)},
            {"employeeId": employee_id_filter(employee_id)},
        ]
    }) or {}
    _emp_cache[employee_id] = emp
    return emp


def recipient_emails(employee_ids) -> list[str]:
    emails = []
    seen = set()
    for employee_id in employee_ids or []:
        employee = employee_by_id(employee_id)
        email = clean_id(employee.get("gmail") or employee.get("email") or employee.get("mailId"))
        key = email.lower()
        if email and "@" in email and key not in seen:
            seen.add(key)
            emails.append(email)
    return emails


def group_sic_ids(date_str: str, group_name: str) -> list[str]:
    records = employee_daily_collection.find({
        "date": date_str,
        "$or": [
            {"groupName": group_name, "isSIC": True},
            {
                "isActingSIC": True,
                "$or": [
                    {"groupName": group_name},
                    {"actingSICGroup": group_name},
                ],
            },
        ],
    }, {"employeeId": 1})
    return list(dict.fromkeys(
        clean_id(record.get("employeeId"))
        for record in records
        if clean_id(record.get("employeeId"))
    ))


def administrator_ids() -> list[str]:
    records = employee_collection.find({
        "$or": [
            {"userId": "50041"},
            {"employeeId": "50041"},
            {"role": {"$regex": "^admin$", "$options": "i"}},
            {"isAdmin": True},
        ]
    }, {"userId": 1, "employeeId": 1})
    values = [clean_id(item.get("userId") or item.get("employeeId")) for item in records]
    if "50041" not in values:
        values.append("50041")
    return [value for value in dict.fromkeys(values) if value]


def daily_record(employee_id: str, date_str: str):
    return employee_daily_collection.find_one({
        "employeeId": employee_id_filter(employee_id),
        "date": date_str,
    })


def shift_group_for_date(employee_id: str, date_str: str) -> dict:
    """Find an employee's roster group for the requested day, including historical groups."""
    employee_id = clean_id(employee_id)
    published_rosters = roster_master_collection.find({
        "calendarPushed": True,
        "startDate": {"$lte": date_str},
        "endDate": {"$gte": date_str},
    }, {"groupDetails": 1}).sort("startDate", -1)
    for roster in published_rosters:
        for group in roster.get("groupDetails") or []:
            if group_contains_employee(group, employee_id):
                return group
    return roster_group_collection.find_one({
        "isActive": {"$ne": False},
        "$or": [
            {"shiftInCharge.employeeId": employee_id},
            {"members.employeeId": employee_id},
        ],
    }) or {}


def group_contains_employee(group: dict, employee_id: str) -> bool:
    """Match legacy group snapshots that may use employeeId, userId, or id."""
    employee_id = clean_id(employee_id)
    people = [group.get("shiftInCharge") or {}] + list(group.get("members") or [])
    return any(
        clean_id(person.get("employeeId") or person.get("userId") or person.get("id")) == employee_id
        for person in people
    )


def is_control_room_employee(employee_id: str) -> bool:
    """An active roster-group member is governed by the published shift roster."""
    employee_id = clean_id(employee_id)
    groups = roster_group_collection.find({"isActive": {"$ne": False}}, {"shiftInCharge": 1, "members": 1})
    return any(group_contains_employee(group, employee_id) for group in groups)


def published_roster_for_employee_date(employee_id: str, date_str: str) -> Optional[dict]:
    """Return a roster actually published to the active duty calendar.

    A published draft is intentionally a valid active roster: the duty-roster
    screen supports publishing a draft before it is saved as final. Leave
    eligibility must therefore follow ``calendarPushed`` rather than the
    document's final/draft label.
    """
    rosters = roster_master_collection.find(
        {
            "calendarPushed": True,
            "startDate": {"$lte": date_str},
            "endDate": {"$gte": date_str},
        },
        {"startDate": 1, "endDate": 1, "groupDetails": 1},
    )
    return next(
        (roster for roster in rosters if any(group_contains_employee(group, employee_id) for group in roster.get("groupDetails") or [])),
        None,
    )


def ensure_leave_roster_is_published(employee_id: str, date_str: str) -> None:
    """Prevent control-room leave beyond the currently published roster coverage."""
    if not is_control_room_employee(employee_id):
        return
    if published_roster_for_employee_date(employee_id, date_str):
        return
    raise HTTPException(
        400,
        f"Leave for shift/control-room employees can be applied only within a published roster period. No published roster covers {date_str}.",
    )


def general_duty_record(employee_id: str, date_str: str, *, persist: bool = False) -> Optional[dict]:
    """Build the default duty row only for employees outside a shift group on that date."""
    employee = employee_by_id(employee_id)
    if not employee or employee.get("isActive", True) is False:
        return None
    if shift_group_for_date(employee_id, date_str):
        return None

    holiday = holiday_master_collection.find_one({
        "date": date_str,
        "status": {"$not": {"$regex": "^(inactive|deleted)$", "$options": "i"}},
    })
    is_weekend = datetime.strptime(date_str, "%Y-%m-%d").weekday() >= 5
    assigned_duty = "Holiday" if holiday else ("OFF" if is_weekend else "General")
    record = {
        "employeeId": clean_id(employee.get("userId") or employee.get("employeeId") or employee_id),
        "name": employee.get("name"),
        "designation": employee.get("designation"),
        "date": date_str,
        "assignedDuty": assigned_duty,
        "groupName": "General",
        "isHoliday": "Y" if holiday else "N",
        "isWeekend": is_weekend,
        "holidayName": holiday.get("holidayName") if holiday else None,
        "isSIC": False,
        "flag": "Duty",
        "dataSource": "General",
        "isEditable": False,
    }
    if persist:
        employee_daily_collection.update_one(
            {"employeeId": employee_id_filter(employee_id), "date": date_str},
            {"$setOnInsert": record},
            upsert=True,
        )
        return daily_record(employee_id, date_str) or record
    return record


def map_duty_type(assigned_duty: str) -> str:
    duty = clean_id(assigned_duty).upper()
    if duty in {"M1", "M2", "MORNING"}:
        return "Morning"
    if duty in {"E1", "E2", "EVENING"}:
        return "Evening"
    if duty in {"N1", "N2", "NIGHT"}:
        return "Night"
    if duty in {"O1", "O2", "OFF"}:
        return "OFF"
    return clean_id(assigned_duty)


def sic_record_for(employee_id: str, date_str: str, group_name: str = None):
    query = {
        "employeeId": employee_id_filter(employee_id),
        "date": date_str,
        "isSIC": True,
    }
    if group_name:
        query["groupName"] = group_name
    return employee_daily_collection.find_one(query)


def leave_authority_ids(leave: dict) -> list[str]:
    """Current organization authority plus the roster's legacy DIC snapshot."""
    if is_organization_leave(leave):
        return list(dict.fromkeys(
            value for step in (leave.get("approvalChain") or []) for value in step_approver_ids(step)
        ))
    duty = daily_record(leave.get("employeeId"), leave.get("date")) or {}
    legacy_id = clean_id((duty.get("departmentIC") or {}).get("employeeId"))
    employee = employee_by_id(leave.get("employeeId"))
    organization_ids = direct_reporting_officer_ids(employee) if employee else []
    return [
        value for value in dict.fromkeys([*organization_ids, legacy_id])
        if value and value != clean_id(leave.get("employeeId"))
    ]


def leave_authority_id(leave: dict) -> str:
    return next(iter(leave_authority_ids(leave)), "")


def compute_urgency_tag(application_date, leave_date) -> str:
    """
    Computes urgency tag based on advance notice:
    > 7 days prior -> "Planned"
    2 to 7 days prior -> "Urgent"
    < 2 days prior (or same-day/back-dated) -> "Emergency"
    """
    try:
        if isinstance(application_date, datetime):
            app_date = application_date.date()
        elif isinstance(application_date, date):
            app_date = application_date
        elif isinstance(application_date, str):
            app_date = datetime.strptime(str(application_date)[:10], "%Y-%m-%d").date()
        else:
            app_date = datetime.now().date()
    except Exception:
        app_date = datetime.now().date()

    try:
        if isinstance(leave_date, datetime):
            lv_date = leave_date.date()
        elif isinstance(leave_date, date):
            lv_date = leave_date
        elif isinstance(leave_date, str):
            lv_date = datetime.strptime(str(leave_date)[:10], "%Y-%m-%d").date()
        else:
            return "Urgent"
    except Exception:
        return "Urgent"

    diff_days = (lv_date - app_date).days
    if diff_days > 7:
        return "Planned"
    elif diff_days >= 2:
        return "Urgent"
    else:
        return "Emergency"


def can_apply_for(user: dict, employee_id: str, date_str: str = None) -> bool:
    actor = clean_id(user.get("employeeId"))
    target = clean_id(employee_id)
    if is_admin(user) or actor == target:
        return True
    actor_duty = daily_record(actor, date_str or datetime.now().strftime("%Y-%m-%d"))
    target_duty = daily_record(target, date_str or datetime.now().strftime("%Y-%m-%d"))
    return bool(
        actor_duty
        and target_duty
        and actor_duty.get("isSIC")
        and actor_duty.get("groupName") == target_duty.get("groupName")
    )


def can_sic_act(user: dict, leave: dict) -> bool:
    if is_organization_leave(leave):
        index, step = current_organization_approval(leave)
        allowed, _delegator = organization_step_actor(user, step) if step else (False, "")
        return bool(index == 0 and allowed)
    return is_admin(user) or bool(sic_record_for(user.get("employeeId"), leave.get("date"), leave.get("groupName")))


def can_authority_act(user: dict, leave: dict) -> bool:
    if is_organization_leave(leave):
        index, step = current_organization_approval(leave)
        allowed, _delegator = organization_step_actor(user, step) if step else (False, "")
        return bool(index > 0 and allowed)
    return is_admin(user) or clean_id(user.get("employeeId")) in leave_authority_ids(leave)


def can_delete_leave_master(user: dict) -> bool:
    actor = clean_id(user.get("employeeId"))
    if is_admin(user):
        return True
    access = page_access_collection.find_one({"userId": actor}) or {}
    return bool(((access.get("pages") or {}).get("leave_master_delete") or {}).get("write"))


def cancellation_role(user: dict, leave: dict) -> Optional[str]:
    actor = clean_id(user.get("employeeId"))
    if actor == clean_id(leave.get("employeeId")):
        return "Employee"
    if is_organization_leave(leave):
        if any(organization_step_actor(user, step)[0] for step in leave.get("approvalChain") or []):
            return "Reporting Authority"
    if actor in leave_authority_ids(leave):
        return "DIC"
    if sic_record_for(actor, leave.get("date"), leave.get("groupName")):
        return "SIC"
    if is_admin(user):
        return "Administrator"
    return None


def clear_leave_operational_effects(leave: dict):
    leave_id = str(leave.get("_id"))
    leave_date = leave.get("date")
    employee_id = clean_id(leave.get("employeeId"))
    group_name = leave.get("groupName")
    replacement = leave.get("replacement") or {}

    consumed_replacement_credit = compensatory_off_collection.find_one({
        "reference.type": "Replacement",
        "reference.leaveRequestId": leave_id,
        "status": {"$in": ["Reserved", "Used"]},
    })
    if consumed_replacement_credit:
        raise HTTPException(409, "Cancellation is blocked because the replacement C-OFF credit is already reserved or used")

    # Restore applicant's original duty if assignedDuty was overwritten with a leave status/code
    applicant_daily = employee_daily_collection.find_one(
        {"employeeId": employee_id_filter(employee_id), "date": leave_date}
    ) or {}
    restored_duty = applicant_daily.get("dutyAsPerLogbook") or applicant_daily.get("assignedDuty") or "OFF"
    if str(restored_duty).strip().lower() in ["leave", "cl", "el", "hpl", "c-off", "station leave", "station leave only"]:
        restored_duty = applicant_daily.get("dutyAsPerLogbook") or "OFF"

    employee_daily_collection.update_many(
        {"employeeId": employee_id_filter(employee_id), "date": leave_date},
        {
            "$unset": {
                "leaveStatus": "", "leaveType": "", "leaveRequestId": "",
                "replacementRequired": "", "replacementAssigned": "",
                "replacement": "", "replacementEmployee": "",
                "stationLeave": "", "stationLeaveOnly": "",
            },
            "$set": {
                "assignedDuty": restored_duty,
            }
        },
    )

    replacement_id = clean_id(replacement.get("employeeId") or leave.get("replacementEmployeeId"))
    if replacement_id:
        rep_daily = employee_daily_collection.find_one(
            {"employeeId": employee_id_filter(replacement_id), "date": leave_date}
        ) or {}
        rep_orig = (rep_daily.get("replacementOriginal") or {}).get("assignedDuty")
        rep_restored = rep_orig or rep_daily.get("dutyAsPerLogbook") or "OFF"
        employee_daily_collection.update_many(
            {"employeeId": employee_id_filter(replacement_id), "date": leave_date},
            {
                "$unset": {
                    "replacementDuty": "", "replacementFor": "", "replacementMode": "", "halfDuty": "",
                    "replacementOriginal": "",
                },
                "$set": {
                    "assignedDuty": rep_restored,
                }
            },
        )
        try:
            from crew_legacy.database.database_mongo import duty_notification_collection
            duty_notification_collection.update_many(
                {"leaveRequestId": leave_id},
                {"$set": {"status": "CANCELLED", "cancelledOn": datetime.utcnow()}}
            )
        except Exception:
            pass

    # Clean acting SIC flags if assigned for this leave
    acting_sic_id = clean_id((leave.get("actingSIC") or {}).get("employeeId"))
    if acting_sic_id:
        employee_daily_collection.update_many(
            {"employeeId": employee_id_filter(acting_sic_id), "date": leave_date},
            {"$unset": {"isActingSIC": "", "actingSICFor": "", "actingSICGroup": ""}}
        )

    compensatory_off_collection.delete_many({
        "reference.type": "Replacement",
        "reference.leaveRequestId": leave_id,
        "$or": [{"status": "Available"}, {"status": {"$exists": False}}],
    })

    if leave.get("compOffId"):
        try:
            compensatory_off_collection.update_one(
                {"_id": ObjectId(leave["compOffId"])},
                {"$set": {"status": "Available"}, "$unset": {"linkedLeaveId": "", "usedDate": ""}},
            )
        except Exception:
            pass

    if is_organization_leave(leave) or not group_name or group_name == "Other Employees":
        return
    employee_daily_collection.update_many(
        {"date": leave_date, "groupName": group_name},
        {"$unset": {"sic": "", "isActingSIC": ""}},
    )
    original_sic = employee_daily_collection.find_one({
        "date": leave_date, "groupName": group_name, "isSIC": True,
    })
    if original_sic:
        employee_daily_collection.update_many(
            {"date": leave_date, "groupName": group_name},
            {"$set": {"sic": {
                "employeeId": original_sic.get("employeeId"),
                "name": original_sic.get("name"),
                "designation": original_sic.get("designation"),
                "type": "permanent",
            }}},
        )


def restore_comp_off(leave: dict):
    comp_off_id = leave.get("compOffId")
    if not comp_off_id:
        return
    try:
        object_id = ObjectId(comp_off_id)
    except Exception:
        return
    compensatory_off_collection.update_one(
        {"_id": object_id, "status": "Reserved"},
        {"$set": {"status": "Available"}, "$unset": {"linkedLeaveId": "", "usedDate": ""}},
    )


def mark_comp_off_used(leave: dict):
    comp_off_id = leave.get("compOffId")
    if not comp_off_id:
        return
    try:
        object_id = ObjectId(comp_off_id)
    except Exception:
        return
    compensatory_off_collection.update_one(
        {"_id": object_id, "status": "Reserved", "linkedLeaveId": str(leave["_id"])},
        {"$set": {"status": "Used", "usedDate": leave.get("date")}},
    )

def is_replacement_required(date, group_name):
    """
    Returns True if more than 1 person is on leave for same group/date
    """

    count = employee_daily_collection.count_documents({
        "date": date,
        "groupName": group_name,
        "leaveStatus": {
            "$in": ["Applied", "Forwarded by SIC", "Approved"]
        }
    })

    return count > 1


def calculate_expiry_check(expiry_date: str, leave_date: str) -> bool:
    """
    Returns True if comp-off is still valid for given leave date
    """

    try:
        expiry = datetime.strptime(expiry_date, "%Y-%m-%d")
        leave = datetime.strptime(leave_date, "%Y-%m-%d")
    except Exception:
        return False

    return expiry >= leave


def is_group_leave_rule_enabled():

    setting = system_settings_collection.find_one(
        {"settingName": "singleLeavePerGroupPerDay"}
    )

    if not setting:
        return False

    return setting.get("enabled", False)

def calculate_expiry(earned_date_str):
    from datetime import datetime

    earned = datetime.strptime(earned_date_str, "%Y-%m-%d")

    next_year = earned.year + 1

    return f"{next_year}-03-31"

###################################################
# Get my Role
###################################################

@router.get("/my-role")
@router.get("/current-role")
def get_my_role(user=Depends(get_authenticated_user)):

    emp_id = str(user.get("employeeId") or user.get("userId") or "").strip()
    today = datetime.now().strftime("%Y-%m-%d")

    # Check if user is SIC
    sic_record = employee_daily_collection.find_one({
        "date": today,
        "employeeId": {"$regex": f"^{emp_id}\\s*$"},
        "isSIC": True
    })

    is_sic = sic_record is not None

    dept_ic_record = employee_daily_collection.find_one({
        "date": today,
        "departmentIC.employeeId": employee_id_filter(emp_id),
    })

    is_dept_ic = dept_ic_record is not None
    is_reporting_officer = any(
        emp_id in organization_leave_observer_ids(employee)
        for employee in employee_collection.find(
            {"isActive": {"$ne": False}, "userId": {"$ne": emp_id}},
            {"userId": 1, "employeeId": 1, "functionIds": 1, "manualFunctionIds": 1,
             "reportingOfficerIds": 1, "reportingOfficerId": 1, "intermediaryReportingId": 1, "hodId": 1},
        )
    )

    return {
        "employeeId": emp_id,
        "isSIC": is_sic,
        "isDeptIC": is_dept_ic,
        "isLeaveAuthority": is_dept_ic or is_reporting_officer,
        "isAdmin": is_admin(user),
        "isReportingOfficer": is_reporting_officer,
        "canViewAll": can_view_all_leaves(user),
        "groupName": sic_record.get("groupName") if sic_record else None,
    }


# =========================================================
# EMPLOYEE LIST
# =========================================================

@router.get("/employees")
def get_leave_employees(user=Depends(get_authenticated_user)):

    role = user.get("role")
    emp_id = user.get("employeeId")

    if is_admin(user):

        employees = list(employee_collection.find({"isActive": {"$ne": False}}, {"_id": 0}))

    else:

        emp = employee_collection.find_one(
            {"userId": emp_id, "isActive": {"$ne": False}},
            {"_id": 0}
        )

        if not emp:
            raise HTTPException(404, "Employee not found")

        today = datetime.now().strftime("%Y-%m-%d")
        actor_duty = daily_record(emp_id, today)
        if actor_duty and actor_duty.get("isSIC") and actor_duty.get("groupName"):
            daily_members = list(employee_daily_collection.find({
                "date": today,
                "groupName": actor_duty.get("groupName"),
            }, {"employeeId": 1}))
            member_ids = [clean_id(item.get("employeeId")) for item in daily_members]
            employees = list(employee_collection.find({"userId": {"$in": member_ids}, "isActive": {"$ne": False}}, {"_id": 0}))
        else:
            employees = [emp]

    for e in employees:
        e["employeeId"] = e.get("userId")

    return employees


# =========================================================
# TEMPORARY LEAVE-APPROVAL DELEGATION
# =========================================================

@router.get("/delegations")
def get_leave_delegations(user=Depends(get_authenticated_user)):
    actor = clean_id(user.get("employeeId") or user.get("userId"))
    records = list(leave_approval_delegation_collection.find({
        "$or": [{"delegatorEmployeeId": actor}, {"delegateEmployeeId": actor}]
    }).sort("createdOn", -1))
    result = []
    for record in records:
        delegator = employee_by_id(record.get("delegatorEmployeeId"))
        delegate = employee_by_id(record.get("delegateEmployeeId"))
        result.append({
            "id": str(record["_id"]), "delegatorEmployeeId": clean_id(record.get("delegatorEmployeeId")),
            "delegatorName": delegator.get("name") or record.get("delegatorEmployeeId"),
            "delegateEmployeeId": clean_id(record.get("delegateEmployeeId")),
            "delegateName": delegate.get("name") or record.get("delegateEmployeeId"),
            "startDate": record.get("startDate"), "endDate": record.get("endDate"),
            "reason": record.get("reason") or "", "status": record.get("status") or "Active",
        })
    return result


@router.get("/delegation-employees")
def get_leave_delegation_employees(user=Depends(get_authenticated_user)):
    """All active employees who may receive temporary approval authority."""
    actor = clean_id(user.get("employeeId") or user.get("userId"))
    employees = list(employee_collection.find(
        {"isActive": {"$ne": False}, "$or": [
            {"userId": {"$exists": True, "$nin": [None, ""]}},
            {"employeeId": {"$exists": True, "$nin": [None, ""]}},
        ]},
        {"_id": 0, "userId": 1, "employeeId": 1, "name": 1, "designation": 1},
    ).sort("name", 1))
    return [
        {**employee, "employeeId": clean_id(employee.get("userId") or employee.get("employeeId"))}
        for employee in employees
        if clean_id(employee.get("userId") or employee.get("employeeId")) != actor
    ]


@router.post("/delegations")
def create_leave_delegation(data: dict, user=Depends(get_authenticated_user)):
    delegator_id = clean_id(user.get("employeeId") or user.get("userId"))
    delegate_id = clean_id(data.get("delegateEmployeeId"))
    start_date, end_date = clean_id(data.get("startDate")), clean_id(data.get("endDate"))
    if not delegate_id or delegate_id == delegator_id:
        raise HTTPException(400, "Choose another active employee as the delegated approver")
    try:
        datetime.strptime(start_date, "%Y-%m-%d")
        datetime.strptime(end_date, "%Y-%m-%d")
    except ValueError as exc:
        raise HTTPException(400, "Delegation dates must use YYYY-MM-DD format") from exc
    if end_date < start_date:
        raise HTTPException(400, "Delegation end date cannot be before the start date")
    if not employee_by_id(delegate_id) or employee_by_id(delegate_id).get("isActive") is False:
        raise HTTPException(404, "Delegated employee is not active")
    overlap = leave_approval_delegation_collection.find_one({
        "delegatorEmployeeId": delegator_id, "status": "Active",
        "startDate": {"$lte": end_date}, "endDate": {"$gte": start_date},
    })
    if overlap:
        raise HTTPException(409, "An active leave-approval delegation already overlaps these dates. Revoke it first.")
    now = datetime.utcnow()
    item = {"delegatorEmployeeId": delegator_id, "delegateEmployeeId": delegate_id,
            "startDate": start_date, "endDate": end_date, "reason": clean_id(data.get("reason"))[:500],
            "status": "Active", "createdOn": now, "createdBy": delegator_id}
    result = leave_approval_delegation_collection.insert_one(item)
    return {"id": str(result.inserted_id), "message": "Leave-approval delegation saved"}


@router.put("/delegations/{delegation_id}/revoke")
def revoke_leave_delegation(delegation_id: str, user=Depends(get_authenticated_user)):
    actor = clean_id(user.get("employeeId") or user.get("userId"))
    try:
        record_id = ObjectId(delegation_id)
    except Exception as exc:
        raise HTTPException(400, "Invalid delegation") from exc
    result = leave_approval_delegation_collection.update_one(
        {"_id": record_id, "delegatorEmployeeId": actor, "status": "Active"},
        {"$set": {"status": "Revoked", "revokedOn": datetime.utcnow(), "revokedBy": actor}},
    )
    if not result.modified_count:
        raise HTTPException(404, "Active delegation not found")
    return {"message": "Leave-approval delegation revoked"}


@router.get("/approval-calendar")
def get_organization_approval_calendar(
    startDate: str = Query(...),
    endDate: str = Query(...),
    employeeId: Optional[str] = Query(None),
    user=Depends(get_authenticated_user),
):
    try:
        start = datetime.strptime(startDate, "%Y-%m-%d")
        end = datetime.strptime(endDate, "%Y-%m-%d")
    except ValueError as exc:
        raise HTTPException(400, "Calendar dates must use YYYY-MM-DD format") from exc
    if end < start or (end - start).days > 92:
        raise HTTPException(400, "Select a calendar range of 93 days or less")

    active_employees = list(employee_collection.find({"isActive": {"$ne": False}}))
    visible_ids = visible_leave_employee_ids(user, active_employees)
    employees = [
        employee for employee in active_employees
        if clean_id(employee.get("userId") or employee.get("employeeId")) in visible_ids
    ]
    if employeeId:
        target_employee_id = clean_id(employeeId)
        employees = [
            employee for employee in employees
            if clean_id(employee.get("userId") or employee.get("employeeId")) == target_employee_id
        ]

    employee_ids = [clean_id(item.get("userId") or item.get("employeeId")) for item in employees]
    daily = list(employee_daily_collection.find({
        "employeeId": {"$in": employee_ids},
        "date": {"$gte": startDate, "$lte": endDate},
    })) if employee_ids else []
    duty_map = {(clean_id(item.get("employeeId")), item.get("date")): item for item in daily}
    # Leave requests are the workflow source of truth. employee_daily is a
    # roster projection and may be rebuilt when a roster is republished, so it
    # must never be the only source used to render leave in this calendar.
    leave_map = {}
    if employee_ids:
        active_requests = leave_request_collection.find({
            "employeeId": {"$in": employee_ids},
            "date": {"$gte": startDate, "$lte": endDate},
            "finalStatus": {"$nin": ["Cancelled", "Canceled", "Rejected", "Withdrawn"]},
        }).sort([("updatedOn", 1), ("createdOn", 1)])
        for leave in active_requests:
            leave_map[(clean_id(leave.get("employeeId")), leave.get("date"))] = leave
    permanent_shift_groups = {}
    for group in roster_group_collection.find(
        {"isActive": {"$ne": False}},
        {"groupName": 1, "shiftInCharge": 1, "members": 1},
    ):
        group_name = clean_id(group.get("groupName"))
        if not group_name:
            continue
        for person in [group.get("shiftInCharge") or {}, *(group.get("members") or [])]:
            member_id = clean_id(
                person.get("employeeId") or person.get("userId") or person.get("id")
            )
            if member_id:
                permanent_shift_groups[member_id] = group_name
    dates = []
    cursor = start
    while cursor <= end:
        dates.append(cursor.strftime("%Y-%m-%d"))
        cursor += timedelta(days=1)
    holiday_map = {
        item.get("date"): item.get("holidayName") or "Holiday"
        for item in holiday_master_collection.find({
            "date": {"$gte": startDate, "$lte": endDate},
            "status": {"$not": {"$regex": "^(inactive|deleted)$", "$options": "i"}},
        }, {"date": 1, "holidayName": 1})
        if item.get("date")
    }

    groups = {}
    for employee in employees:
        target_id = clean_id(employee.get("userId") or employee.get("employeeId"))
        department_values = employee.get("departments") or employee.get("department") or []
        if not isinstance(department_values, list):
            department_values = [department_values]
        departments = [clean_id(value) for value in department_values if clean_id(value)] or ["Unmapped department"]
        employee_records = [duty_map.get((target_id, date), {}) for date in dates]
        # Daily replacement assignments carry the covered shift's groupName,
        # but they do not make the replacement employee a permanent member of
        # that group. Group calendar rows only by Organization Master or the
        # active roster-group master; keep replacement duty in the date cell.
        group_name = permanent_shift_groups.get(target_id) or f"General · {departments[0]}"
        duties = {}
        for date in dates:
            record = duty_map.get((target_id, date), {})
            if not record:
                record = general_duty_record(target_id, date) or {}
            leave = leave_map.get((target_id, date)) or {}
            holiday_name = holiday_map.get(date) or record.get("holidayName")
            duties[date] = {
                "shift": record.get("assignedDuty") or "General",
                "isHoliday": bool(holiday_name or str(record.get("isHoliday") or "").upper() == "Y"),
                "holidayName": holiday_name,
                "leaveType": leave.get("leaveType") or record.get("leaveType"),
                "leaveStatus": leave.get("finalStatus") or record.get("leaveStatus"),
                "leaveRequestId": str(leave["_id"]) if leave.get("_id") else record.get("leaveRequestId"),
                "trainingName": record.get("trainingName"),
                "replacementEmployee": leave.get("replacement") or record.get("replacementEmployee"),
                "replacementRequired": bool(
                    leave.get("replacementRequired")
                    or leave.get("sicReplacementRequired")
                    or leave.get("dicReplacementRequired")
                    or record.get("replacementRequired")
                    or (record.get("trainingFinal") or {}).get("replacementRequired")
                ),
            }
        group = groups.setdefault(group_name, {"departments": set(), "employees": []})
        group["departments"].update(departments)
        group["employees"].append({
            "employeeId": target_id,
            "name": employee.get("name") or target_id,
            "designation": employee.get("designation"),
            "IsSIC": any(bool(record.get("isSIC")) for record in employee_records),
            "employeeType": "Shift" if target_id in permanent_shift_groups else "Non-shift",
            "departments": departments,
            "duties": duties,
        })
    return [
        {
            "groupName": name,
            "departments": sorted(group["departments"]),
            "employees": sorted(
                group["employees"],
                key=lambda item: (not item.get("IsSIC"), clean_id(item.get("name")).lower()),
            ),
        }
        for name, group in sorted(groups.items())
    ]


# =========================================================
# LEAVE TYPES
# =========================================================

@router.get("/leave-types")
@router.get("/types")
def get_leave_types(user=Depends(get_authenticated_user)):

    data = DutyLeave_collection.find({
        "dutyLeaveType_cat": "leaveType",
        "status": "Active"
    })

    result = []

    for d in data:
        # ðŸ”¥ TRY ALL POSSIBLE FIELD NAMES
        name = (
            d.get("value")
        )

        if not name:
            continue  # skip bad records
        if "".join(str(name).split()).upper() == "STATIONLEAVE":
            continue

        result.append({
            "label": name,
            "value": name
        })

    return result


# =========================================================
# CHECK DUTY BEFORE APPLY
# =========================================================

@router.get("/duty")
def get_employee_duty(employeeId: str, date: str, user=Depends(get_authenticated_user)):

    if not can_apply_for(user, employeeId, date):
        raise HTTPException(403, "You cannot view this employee's duty")

    record = employee_daily_collection.find_one({
        "employeeId": employeeId,
        "date": date
    })

    if not record:
        raise HTTPException(404, "Duty not found")

    return {
        "assignedDuty": record.get("assignedDuty"),
        "groupName": record.get("groupName"),
        "isHoliday": record.get("isHoliday"),
        "isSIC": record.get("isSIC", False)
    }


# =========================================================
# APPLY LEAVE
# =========================================================

def apply_leave(data: dict, user=Depends(get_authenticated_user)):

    leave_group_id = str(uuid.uuid4())

    role = user["role"]
    logged_employee = user["employeeId"].strip()

    employee_id_request = data.get("employeeId")

    # =========================
    # ROLE HANDLING
    # =========================
    if role == "user":
        employee_id = logged_employee

    elif role == "admin":

        if not employee_id_request:
            raise HTTPException(400, "employeeId required for admin")

        employee_id = employee_id_request.strip()

    else:
        raise HTTPException(403, "Invalid role")

    emp = employee_collection.find_one({"userId": employee_id})

    if not emp:
        raise HTTPException(404, "Employee not found")

    is_sic = emp.get("isSIC", False)

    leave_type = data.get("leaveType")
    reason = data.get("reason")

    leave_date = data.get("date")
    start_date = data.get("startDate")
    end_date = data.get("endDate")

    
    if leave_date and (start_date or end_date):
        raise HTTPException(400, "Provide either date OR range, not both")

    comp_off_id = data.get("compOffId")  # ðŸ”¥ NEW

    if not leave_type:
        raise HTTPException(400, "Leave type required")

    # =========================
    # DATE HANDLING
    # =========================
    dates = []



    # ðŸ”¥ NEW SUPPORT (PUT THIS FIRST)
    if data.get("dates"):
        dates = data.get("dates")

    elif leave_date:
        dates = [leave_date]

    elif start_date and end_date:

        start = datetime.strptime(start_date, "%Y-%m-%d")
        end = datetime.strptime(end_date, "%Y-%m-%d")

        current = start

        while current <= end:
            dates.append(current.strftime("%Y-%m-%d"))
            current += timedelta(days=1)

    else:
        raise HTTPException(400, "Provide date OR startDate/endDate")

    inserted_ids = []
    errors = []
    success = []

    for date_str in dates:
        try:
            # validation + insert
            success.append(date_str)
        except Exception as e:
            errors.append({"date": date_str, "error": str(e)})

    # =========================
    # LOOP EACH DATE
    # =========================
    for date_str in dates:

        duty = employee_daily_collection.find_one({
            "employeeId": employee_id,
            "date": date_str
        })

        if not duty:
            raise HTTPException(404, f"Duty not found for {date_str}")

        group_name = duty["groupName"]

        # =========================
        # DUPLICATE CHECK
        # =========================
        duplicate = leave_request_collection.find_one({
            "employeeId": employee_id,
            "date": date_str,
            "finalStatus": {"$nin": ["Rejected", "Withdrawn", "Cancelled", "Canceled"]},
        })

        if duplicate:
            raise HTTPException(400, f"Leave already applied for {date_str}")

        # =========================
        # GROUP RULE
        # =========================
        if is_group_leave_rule_enabled():

            existing_leave = leave_request_collection.find_one({
                "groupName": group_name,
                "date": date_str,
                "employeeId": {"$ne": employee_id},
                "finalStatus": {
                    "$in": ["Applied", "Forwarded by SIC", "Approved"]
                }
            })

        if existing_leave:
            raise HTTPException(
                400,
                f"Another member from group already has leave on {date_str}"
            )

        # =========================
        # ðŸ”¥ COMP-OFF VALIDATION
        # =========================
        if leave_type == "C-OFF":

            if not comp_off_id:
                raise HTTPException(400, "Comp-off selection required")

            comp = compensatory_off_collection.find_one({
                "_id": ObjectId(comp_off_id),
                "employeeId": employee_id
            })

            if not comp:
                raise HTTPException(404, "Invalid comp-off")

            if comp.get("status") != "Available":
                raise HTTPException(400, "Comp-off already used")

            if not calculate_expiry_check(comp.get("expiryDate"), date_str):
                raise HTTPException(400, "Comp-off expired")

        # =========================
        # INSERT LEAVE
        # =========================
        leave_id = leave_request_collection.insert_one({

            "employeeId": employee_id,
            "name": duty["name"],
            "designation": duty["designation"],
            "groupName": group_name,
            "isSIC": is_sic,
            "date": date_str,
            "leaveType": leave_type,
            "reason": reason,
            "leaveGroupId": leave_group_id,

            "sicApprovalStatus": "Pending",
            "deptApprovalStatus": "Pending",
            "finalStatus": "Applied",

            "replacementRequired": False,
            "sicReplacementRequired": False,
            "dicReplacementRequired": None,
            "replacementDecisionHistory": [],
            "replacement": None,

            "compOffId": comp_off_id if leave_type == "C-OFF" else None,
            "urgencyTag": compute_urgency_tag(datetime.utcnow().date(), date_str),

            "createdOn": datetime.utcnow()
        }).inserted_id

        inserted_ids.append(str(leave_id))

        # =========================
        # UPDATE DAILY
        # =========================
        employee_daily_collection.update_one(
            {
                "employeeId": employee_id,
                "date": date_str
            },
            {
                "$set": {
                    "leaveRequestId": str(leave_id),
                    "leaveType": leave_type,
                    "leaveStatus": "Applied"
                }
            }
        )

        # =========================
        # ðŸ”¥ MARK COMP-OFF USED
        # =========================
        if leave_type == "C-OFF":

            compensatory_off_collection.update_one(
                {"_id": ObjectId(comp_off_id)},
                {
                    "$set": {
                        "status": "Reserved",
                        "linkedLeaveId": str(leave_id),
                        "usedDate": date_str,
                        "linkedLeaveId": str(leave_id)
                    }
                }
            )

    # ðŸ”¥ SEND SINGLE MAIL AFTER LOOP

    # get SIC
    sic_record = employee_daily_collection.find_one({
        "date": dates[0],
        "groupName": group_name,
        "isSIC": True
    })

    sic_emp = employee_collection.find_one({
        "userId": sic_record["employeeId"]
    }) if sic_record else None

    sic_email = sic_emp.get("gmail") if sic_emp else None

    notify_all(
        email_list=[sic_email] if sic_email else [],
        employee_ids=[sic_record["employeeId"]] if sic_record else [],
        subject="Leave Application (Multiple Days)",
        message=f"""
        {emp.get("name")} applied leave

        From: {dates[0]}
        To: {dates[-1]}
        Total Days: {len(dates)}

        Group: {group_name}
        """,

        ref_id=leave_group_id,
        action="VIEW_LEAVE",
        type="LEAVE",
        template_key="leave_applied",
        template_values={
            "employee_name": emp.get("name"),
            "employee_id": employee_id,
            "leave_count": len(dates),
            "leave_dates": dates[0] if len(dates) == 1 else f"{dates[0]} to {dates[-1]}",
            "group_name": group_name,
            "reason": reason or "Not specified",
        },
    )
    return {
        "message": "Leave applied successfully",
        "leaveRecords": inserted_ids
    }


def leave_application_records(reference):
    group_id = clean_id(reference.get("leaveGroupId"))
    if group_id:
        query = {"leaveGroupId": group_id}
    else:
        # Legacy single/multi date rows created before leaveGroupId existed:
        # scope by the owning employee and the exact date set the client sees.
        query = {"employeeId": reference.get("employeeId")}
    records = list(leave_request_collection.find(query))
    if not group_id:
        same_kind = [
            record for record in records
            if (
                clean_id(record.get("leaveType") or "") == clean_id(reference.get("leaveType") or "")
                and bool(record.get("stationLeaveOnly")) == bool(reference.get("stationLeaveOnly"))
            )
        ]
        # Restrict to the contiguous run of dates around the clicked row.
        same_kind.sort(key=lambda item: clean_id(item.get("date")))
        target_index = next(
            (index for index, item in enumerate(same_kind) if item["_id"] == reference["_id"]),
            0,
        )
        start = end = target_index
        while start > 0 and (
            datetime.strptime(same_kind[start].get("date"), "%Y-%m-%d")
            - datetime.strptime(same_kind[start - 1].get("date"), "%Y-%m-%d")
        ) == timedelta(days=1):
            start -= 1
        while end < len(same_kind) - 1 and (
            datetime.strptime(same_kind[end + 1].get("date"), "%Y-%m-%d")
            - datetime.strptime(same_kind[end].get("date"), "%Y-%m-%d")
        ) == timedelta(days=1):
            end += 1
        records = same_kind[start:end + 1]

    return records


def update_reviewed_leave(leave, update):
    result = leave_request_collection.update_one({**leave, "editToken": {"$exists": False}}, update)
    if result.matched_count == 0:
        raise HTTPException(409, "This leave changed during review. Reload before acting")
    return result


def leave_period_is_editable(record):
    """Editing never resets an approval, rejection or replacement decision."""
    return (
        record.get("finalStatus") == "Applied"
        and record.get("sicApprovalStatus") in {None, "Pending", "Not Applicable"}
        and record.get("deptApprovalStatus") in {None, "Pending", "Not Applicable"}
        and not record.get("currentApprovalIndex", 0)
        and all(step.get("status") == "Pending" and not step.get("actedOn") and not step.get("actedBy") for step in record.get("approvalChain") or [])
        and not any(record.get(key) for key in ("rejectionHistory", "replacementDecisionHistory", "sicApprovedOn", "approvedOn", "editToken"))
    )


@router.put("/period/{leave_id}")
def edit_leave_period(leave_id: str, data: dict, user=Depends(get_authenticated_user)):
    try:
        reference = leave_request_collection.find_one({"_id": ObjectId(leave_id)})
    except Exception as exc:
        raise HTTPException(400, "Invalid leave ID") from exc
    if not reference:
        raise HTTPException(404, "Leave not found")
    if clean_id(reference.get("employeeId")) != clean_id(user.get("employeeId")):
        raise HTTPException(403, "Only the applicant can edit the leave period")
    records = leave_application_records(reference)
    if not all(leave_period_is_editable(record) for record in records):
        raise HTTPException(409, "The period can only be edited before any approver has acted")
    ids = [record["_id"] for record in records]
    reusable = {str(record["compOffId"]): str(record["_id"]) for record in records if record.get("compOffId")}
    employee_id, employee, reason, prepared = prepare_leave_applications(
        {**data, "employeeId": reference["employeeId"]}, user, ids, reusable,
    )
    if len(prepared) > 93:
        raise HTTPException(400, "Select a period of at most 93 dates")
    token = str(uuid.uuid4())
    now = datetime.utcnow()
    group_id = reference.get("leaveGroupId") or str(uuid.uuid4())
    old_by_date = {record["date"]: record for record in records}
    touched_dates = sorted(set(old_by_date) | {item["date"] for item in prepared})
    daily_fields = ("leaveRequestId", "leaveType", "leaveStatus", "stationLeave", "stationLeaveOnly")
    daily_before = {day: daily_record(employee_id, day) or {} for day in touched_dates}
    credit_ids = set(reusable) | {item["compOffId"] for item in prepared if item.get("compOffId")}
    credits_before = {credit_id: compensatory_off_collection.find_one({"_id": ObjectId(credit_id)}) for credit_id in credit_ids}
    new_ids = []
    claimed_ids = []
    changed_credit_ids = []
    daily_changed = False
    try:
        # Compare the complete original document so an approval racing validation wins safely.
        for record in records:
            result = leave_request_collection.update_one(record, {"$set": {"finalStatus": "Editing", "editToken": token}})
            if result.modified_count != 1:
                raise HTTPException(409, "This application changed during editing. Reload tracking and try again")
            claimed_ids.append(record["_id"])
        next_records = []
        for item in prepared:
            original = old_by_date.get(item["date"])
            document = {**reference, **{key: item[key] for key in ("date", "leaveType", "stationLeave", "stationLeaveOnly", "groupName")},
                        "reason": reason, "leaveGroupId": group_id, "compOffId": item.get("compOffId"),
                        "finalStatus": "Editing", "editToken": token, "updatedOn": now}
            document.pop("_id", None)
            duty = item.get("duty") or {}
            document.update(name=duty.get("name") or employee.get("name") or reference.get("name"),
                            designation=duty.get("designation") or employee.get("designation") or reference.get("designation"),
                            isSIC=bool(duty.get("isSIC")))
            chain, levels = organization_leave_approval_chain(employee) if not item["isShiftEmployee"] else ([], None)
            document.update(approvalMode="Shift" if item["isShiftEmployee"] else "Organization", approvalChain=chain,
                            configuredApprovalLevels=levels, currentApprovalIndex=0,
                            organizationApprovalStatus="Pending" if chain else None,
                            sicApprovalStatus="Pending", deptApprovalStatus="Pending")
            document["periodEditHistory"] = [*(reference.get("periodEditHistory") or []), {
                "editedBy": employee_id, "editedOn": now, "previousDates": sorted(old_by_date),
                "newDates": sorted(entry["date"] for entry in prepared), "previousReason": reference.get("reason"),
            }]
            document["urgencyTag"] = compute_urgency_tag(now, item["date"])
            if original:
                row_id = original["_id"]
                leave_request_collection.update_one({"_id": row_id, "editToken": token}, {"$set": document})
            else:
                row_id = leave_request_collection.insert_one(document).inserted_id
                new_ids.append(row_id)
            next_records.append((row_id, item))
        # Reserve all required credits before changing the duty board.
        for row_id, item in next_records:
            credit_id = item.get("compOffId")
            if not credit_id:
                continue
            before = credits_before[credit_id]
            query = {"_id": ObjectId(credit_id), "status": before.get("status", {"$exists": False}), "periodEditToken": {"$exists": False}}
            if before.get("linkedLeaveId"):
                query["linkedLeaveId"] = before["linkedLeaveId"]
            result = compensatory_off_collection.update_one(query, {"$set": {
                "status": "Reserved", "linkedLeaveId": str(row_id), "usedDate": item["date"], "periodEditToken": token,
            }})
            if result.matched_count != 1:
                raise HTTPException(409, "A selected C-OFF credit is no longer available")
            changed_credit_ids.append(credit_id)
        used_credits = {item.get("compOffId") for _, item in next_records}
        for credit_id in set(reusable) - used_credits:
            result = compensatory_off_collection.update_one({"_id": ObjectId(credit_id), "linkedLeaveId": reusable[credit_id], "status": "Reserved"},
                {"$set": {"status": "Available", "periodEditToken": token}, "$unset": {"linkedLeaveId": "", "usedDate": ""}})
            if result.matched_count != 1:
                raise HTTPException(409, "An existing C-OFF reservation changed. Reload tracking")
            changed_credit_ids.append(credit_id)
        daily_changed = True
        new_dates = {item["date"] for _, item in next_records}
        for day, original in old_by_date.items():
            if day in new_dates:
                continue
            leave_request_collection.update_one({"_id": original["_id"], "editToken": token}, {"$set": {
                "finalStatus": "Withdrawn", "leaveGroupId": f"{group_id}:before:{token}",
                "withdrawalReason": "Leave period edited by applicant", "updatedOn": now,
            }})
            employee_daily_collection.update_one({"employeeId": employee_id_filter(employee_id), "date": day, "leaveRequestId": str(original["_id"])},
                {"$unset": {key: "" for key in daily_fields}})
        for row_id, item in next_records:
            employee_daily_collection.update_one({"employeeId": employee_id_filter(employee_id), "date": item["date"]}, {"$set": {
                "leaveRequestId": str(row_id), "leaveType": item["leaveType"], "leaveStatus": "Applied",
                "stationLeave": item["stationLeave"], "stationLeaveOnly": item["stationLeaveOnly"],
            }})
        leave_request_collection.update_many({"editToken": token, "finalStatus": "Editing"}, {"$set": {"finalStatus": "Applied"}})
        leave_request_collection.update_many({"editToken": token}, {"$unset": {"editToken": ""}})
        compensatory_off_collection.update_many({"periodEditToken": token}, {"$unset": {"periodEditToken": ""}})
    except Exception:
        # Compensating writes also work on standalone MongoDB without transactions.
        if daily_changed:
            for day, before in daily_before.items():
                update = {"$set": {key: before[key] for key in daily_fields if key in before},
                          "$unset": {key: "" for key in daily_fields if key not in before}}
                employee_daily_collection.update_one({"employeeId": employee_id_filter(employee_id), "date": day}, {key: value for key, value in update.items() if value})
        for credit_id in changed_credit_ids:
            compensatory_off_collection.replace_one({"_id": ObjectId(credit_id), "periodEditToken": token}, credits_before[credit_id])
        leave_request_collection.delete_many({"_id": {"$in": new_ids}, "editToken": token})
        for record in records:
            if record["_id"] in claimed_ids:
                leave_request_collection.replace_one({"_id": record["_id"], "editToken": token}, record)
        raise
    return {"message": "Leave period updated", "leaveGroupId": group_id}


def prepare_leave_applications(data, user, excluded_ids=None, reusable_credits=None):
    """Shared apply/edit validation, before any leave or credit changes."""
    excluded_ids = excluded_ids or []
    reusable_credits = reusable_credits or {}
    employee_id = clean_id(data.get("employeeId") or user.get("employeeId"))
    if not employee_id:
        raise HTTPException(400, "Employee is required")

    employee = employee_collection.find_one({"userId": employee_id})
    if not employee:
        raise HTTPException(404, "Employee not found")

    applications = data.get("applications") or []
    if not applications:
        dates = data.get("dates") or ([data.get("date")] if data.get("date") else [])
        if not dates and data.get("startDate") and data.get("endDate"):
            start = datetime.strptime(data["startDate"], "%Y-%m-%d")
            end = datetime.strptime(data["endDate"], "%Y-%m-%d")
            if end < start:
                raise HTTPException(400, "End date cannot be before start date")
            while start <= end:
                dates.append(start.strftime("%Y-%m-%d"))
                start += timedelta(days=1)
        applications = [{
            "date": date_str,
            "leaveType": data.get("leaveType"),
            "compOffId": data.get("compOffId"),
            "stationLeave": data.get("stationLeave"),
        } for date_str in dates]

    if not applications:
        raise HTTPException(400, "Select at least one leave date")

    ensure_leave_dates_open([item.get("date") for item in applications], employee=employee)

    reason = str(data.get("reason") or "").strip()
    if not reason:
        raise HTTPException(400, "Reason is required")

    seen_dates = set()
    seen_comp_off = set()
    prepared = []
    group_rule = is_group_leave_rule_enabled()

    for item in applications:
        date_str = str(item.get("date") or "").strip()
        leave_type = str(item.get("leaveType") or "").strip()
        comp_off_id = str(item.get("compOffId") or "").strip() or None
        station_leave = item.get("stationLeave") is True or str(item.get("stationLeave") or "").strip().lower() in {"1", "true", "yes", "y"}
        try:
            parsed_date = datetime.strptime(date_str, "%Y-%m-%d")
        except Exception as exc:
            raise HTTPException(400, f"Invalid leave date: {date_str}") from exc
        if not is_admin(user) and parsed_date.date() < datetime.now().date():
            raise HTTPException(400, "Back-dated leave can be applied only by an administrator")
        if date_str in seen_dates:
            raise HTTPException(400, f"Duplicate leave date: {date_str}")
        seen_dates.add(date_str)
        if not can_apply_for(user, employee_id, date_str):
            raise HTTPException(403, f"You cannot apply leave for this employee on {date_str}")

        ensure_leave_roster_is_published(employee_id, date_str)

        duty = daily_record(employee_id, date_str) or general_duty_record(employee_id, date_str, persist=True)
        if not duty:
            raise HTTPException(404, f"Duty not found for {date_str}")
        group_name = duty.get("groupName")
        is_shift_employee = bool(
            shift_group_for_date(employee_id, date_str)
            or (clean_id(group_name) and clean_id(group_name).lower() != "general")
        )
        duty_name = map_duty_type(duty.get("assignedDuty"))
        is_holiday = bool(str(duty.get("isHoliday") or "").upper() == "Y" or duty.get("holidayName"))
        is_weekend = parsed_date.weekday() >= 5
        station_leave_only = bool(
            (is_shift_employee and duty_name == "OFF")
            or (not is_shift_employee and (is_holiday or is_weekend or duty_name in {"OFF", "Holiday"}))
        )
        if station_leave_only:
            if not station_leave:
                raise HTTPException(400, f"Tick Station Leave for the non-working day {date_str}")
            if leave_type:
                raise HTTPException(400, f"No leave type is permitted on OFF/holiday/weekend {date_str}; use Station Leave only")
            if comp_off_id:
                raise HTTPException(400, f"C-OFF cannot be used with Station Leave on {date_str}")
        elif not leave_type:
            raise HTTPException(400, f"Leave type is required for working day {date_str}")

        duplicate = leave_request_collection.find_one({
            "employeeId": employee_id,
            "date": date_str,
            "finalStatus": {"$nin": ["Rejected", "Withdrawn", "Cancelled", "Canceled"]},
            "_id": {"$nin": excluded_ids},
        })
        if duplicate:
            raise HTTPException(400, f"Leave already applied for {date_str}")

        if group_rule and group_name != "General" and not station_leave_only:
            existing_leave = leave_request_collection.find_one({
                "groupName": group_name,
                "date": date_str,
                "employeeId": {"$ne": employee_id},
                "finalStatus": {"$in": ACTIVE_LEAVE_STATUSES},
            })
            if existing_leave:
                raise HTTPException(400, f"Another member from the group already has leave on {date_str}")

        if leave_type.upper() == "C-OFF":
            if not comp_off_id:
                raise HTTPException(400, f"C-OFF selection is required for {date_str}")
            if comp_off_id in seen_comp_off:
                raise HTTPException(400, "Each C-OFF credit can be used for only one date")
            seen_comp_off.add(comp_off_id)
            try:
                comp_object_id = ObjectId(comp_off_id)
            except Exception as exc:
                raise HTTPException(400, "Invalid C-OFF selection") from exc
            comp = compensatory_off_collection.find_one({
                "_id": comp_object_id,
                "employeeId": employee_id_filter(employee_id),
            })
            if not comp or comp.get("periodEditToken") or ((comp.get("status") or "Available") != "Available" and not (comp.get("status") == "Reserved" and str(comp.get("linkedLeaveId")) == reusable_credits.get(comp_off_id))):
                raise HTTPException(400, f"Selected C-OFF is not available for {date_str}")
            earned_date = comp.get("earnedDate") or comp.get("date")
            expiry_date = comp.get("expiryDate") or (calculate_expiry(earned_date) if earned_date else None)
            if not expiry_date or not calculate_expiry_check(expiry_date, date_str):
                raise HTTPException(400, f"Selected C-OFF is expired for {date_str}")

        prepared.append({
            "date": date_str,
            "leaveType": leave_type or "Station Leave",
            "stationLeave": station_leave,
            "stationLeaveOnly": station_leave_only,
            "compOffId": comp_off_id,
            "duty": duty,
            "groupName": group_name,
            "isShiftEmployee": is_shift_employee,
        })

    return employee_id, employee, reason, prepared


@router.post("/apply")
def apply_leave_v2(data: dict, user=Depends(get_authenticated_user)):
    """Create date-level leave rows after validating the authenticated employee scope."""
    employee_id, employee, reason, prepared = prepare_leave_applications(data, user)
    leave_group_id = str(uuid.uuid4())
    inserted_ids = []
    notified_sics = set()
    notified_reporting_officers = set()
    organization_chain_template = None
    organization_level_count = None
    if any(not item["isShiftEmployee"] for item in prepared):
        organization_chain_template, organization_level_count = organization_leave_approval_chain(employee)
    for item in prepared:
        duty = item["duty"]
        approval_chain = []
        configured_approval_levels = None
        if not item["isShiftEmployee"]:
            approval_chain = [
                {**step, "employeeIds": list(step.get("employeeIds") or []), "names": list(step.get("names") or [])}
                for step in (organization_chain_template or [])
            ]
            configured_approval_levels = organization_level_count
        document = {
            "employeeId": employee_id,
            "name": duty.get("name") or employee.get("name"),
            "designation": duty.get("designation") or employee.get("designation"),
            "groupName": item["groupName"],
            "isSIC": bool(duty.get("isSIC")),
            "date": item["date"],
            "leaveType": item["leaveType"],
            "stationLeave": item["stationLeave"],
            "stationLeaveOnly": item["stationLeaveOnly"],
            "reason": reason,
            "leaveGroupId": leave_group_id,
            "sicApprovalStatus": "Pending",
            "deptApprovalStatus": "Pending",
            "finalStatus": "Applied",
            "approvalMode": "Shift" if item["isShiftEmployee"] else "Organization",
            "approvalChain": approval_chain,
            "configuredApprovalLevels": configured_approval_levels,
            "currentApprovalIndex": 0,
            "organizationApprovalStatus": "Pending" if approval_chain else None,
            "replacementRequired": False,
            "sicReplacementRequired": False,
            "dicReplacementRequired": None,
            "replacementDecisionHistory": [],
            "replacement": None,
            "compOffId": item["compOffId"] if item["leaveType"].upper() == "C-OFF" else None,
            "createdBy": clean_id(user.get("employeeId")),
            "urgencyTag": compute_urgency_tag(datetime.utcnow().date(), item["date"]),
            "createdOn": datetime.utcnow(),
        }
        leave_id = leave_request_collection.insert_one(document).inserted_id
        inserted_ids.append(str(leave_id))
        employee_daily_collection.update_one(
            {"employeeId": employee_id_filter(employee_id), "date": item["date"]},
            {"$set": {
                "leaveRequestId": str(leave_id), "leaveType": item["leaveType"], "leaveStatus": "Applied",
                "stationLeave": item["stationLeave"], "stationLeaveOnly": item["stationLeaveOnly"],
            }},
        )
        if item["compOffId"]:
            reservation = compensatory_off_collection.update_one(
                {
                    "_id": ObjectId(item["compOffId"]),
                    "periodEditToken": {"$exists": False},
                    "$or": [{"status": "Available"}, {"status": {"$exists": False}}],
                },
                {"$set": {"status": "Reserved", "linkedLeaveId": str(leave_id), "usedDate": item["date"]}},
            )
            if reservation.modified_count != 1:
                leave_request_collection.delete_one({"_id": leave_id})
                employee_daily_collection.update_one(
                    {"employeeId": employee_id_filter(employee_id), "date": item["date"]},
                    {"$unset": {
                        "leaveRequestId": "", "leaveType": "", "leaveStatus": "",
                        "stationLeave": "", "stationLeaveOnly": "",
                    }},
                )
                raise HTTPException(409, f"The selected C-OFF credit was just used for another request on {item['date']}")

        group_supervisors = employee_daily_collection.find({
            "date": item["date"],
            "$or": [
                {"groupName": item["groupName"], "isSIC": True},
                {
                    "isActingSIC": True,
                    "$or": [
                        {"groupName": item["groupName"]},
                        {"actingSICGroup": item["groupName"]},
                    ],
                },
            ],
        }, {"employeeId": 1})
        notified_sics.update(
            clean_id(record.get("employeeId"))
            for record in group_supervisors
            if clean_id(record.get("employeeId"))
        )
        if approval_chain:
            notified_reporting_officers.update(step_approver_ids(approval_chain[0]))

    tags = [compute_urgency_tag(datetime.utcnow().date(), item["date"]) for item in prepared]
    highest_tag = "Emergency" if "Emergency" in tags else ("Urgent" if "Urgent" in tags else "Planned")

    # Application-stage notification is intentionally limited to the SIC(s)
    # responsible for the affected shift group.
    notified_sics.discard(employee_id)
    if notified_sics:
        groups = ", ".join(sorted({item["groupName"] for item in prepared if item.get("groupName")})) or "Not mapped"
        date_text = leave_date_summary(prepared)
        subject_prefix = f"[{highest_tag.upper()}] " if highest_tag != "Planned" else ""
        notify_all(
            email_list=recipient_emails(sorted(notified_sics)),
            employee_ids=sorted(notified_sics),
            subject=f"{subject_prefix}Leave application for SIC review - {employee.get('name')}",
            message=(
                f"{employee.get('name')} ({employee_id}) applied for "
                f"{len(inserted_ids)} leave day(s): {date_text}. Urgency: {highest_tag}. Group: {groups}."
            ),
            ref_id=leave_group_id,
            action="VIEW_LEAVE",
            type="LEAVE",
            template_key="leave_applied",
            template_values={
                "employee_name": employee.get("name"),
                "employee_id": employee_id,
                "leave_count": len(inserted_ids),
                "leave_dates": date_text,
                "group_name": groups,
                "reason": reason or "Not specified",
            },
        )

    notified_reporting_officers.discard(employee_id)
    if notified_reporting_officers:
        date_text = leave_date_summary(prepared)
        subject_prefix = f"[{highest_tag.upper()}] " if highest_tag != "Planned" else ""
        notify_all(
            email_list=recipient_emails(sorted(notified_reporting_officers)),
            employee_ids=sorted(notified_reporting_officers),
            subject=f"{subject_prefix}Leave application for Reporting Officer approval - {employee.get('name')}",
            message=f"{employee.get('name')} ({employee_id}) applied for {len(inserted_ids)} leave day(s): {date_text}. Urgency: {highest_tag}.",
            ref_id=leave_group_id, action="VIEW_LEAVE", type="LEAVE",
            template_key="leave_reporting_applied",
            template_values={
                "employee_name": employee.get("name"), "employee_id": employee_id,
                "leave_count": len(inserted_ids), "leave_dates": date_text,
                "group_name": "Organization hierarchy",
                "reason": reason or "Not specified",
            },
        )

    route_label = "Shift-in-Charge" if notified_sics else "Reporting Officer"
    return {
        "message": f"{highest_tag} leave application submitted to the {route_label}",
        "urgencyTag": highest_tag,
        "leaveRecords": inserted_ids,
    }

# =========================================================
# GET ALL LEAVES
# =========================================================

@router.get("/all")
def get_all_leave(fromDate: str = Query(...), toDate: str = Query(...), user=Depends(get_authenticated_user)):

    if not is_admin(user):
        raise HTTPException(403, "Administrator access required")

    records = list(leave_request_collection.find({

        "date": {
            "$gte": fromDate,
            "$lte": toDate
        }

    }).sort("createdOn", -1))

    result = []

    for r in records:
        result.append({
            "id": str(r["_id"]),
            "name": r.get("name"),
            "date": r.get("date"),
            "leaveType": r.get("leaveType"),
            "stationLeave": bool(r.get("stationLeave")),
            "stationLeaveOnly": bool(r.get("stationLeaveOnly")),
            "finalStatus": r.get("finalStatus"),
            "urgencyTag": r.get("urgencyTag") or compute_urgency_tag(r.get("createdOn"), r.get("date")),
        })

    return result


# =========================================================
# SIC FORWARD
# =========================================================

@router.put("/sic-forward-bulk")
def sic_forward_bulk(data: dict, user=Depends(get_authenticated_user)):

    leaves = data.get("leaves", [])
    comment = clean_id(data.get("comment"))[:1000]
    updated_count = 0
    notification_groups = {}

    for item in leaves:

        leave_id = item.get("id")
        leave = leave_request_collection.find_one({"_id": ObjectId(leave_id)})

        if not leave:
            continue

        if is_organization_leave(leave):
            if not can_sic_act(user, leave):
                raise HTTPException(403, "This leave is awaiting its configured Reporting Officer")
            index, step = current_organization_approval(leave)
            if leave.get("finalStatus") != "Applied" or not step or step.get("status") != "Pending":
                raise HTTPException(409, f"Leave for {leave.get('date')} is no longer pending Reporting Officer review")
            now = datetime.utcnow()
            next_index = index + 1
            chain = leave.get("approvalChain") or []
            update_reviewed_leave(leave,
                {"$set": {
                    f"approvalChain.{index}.status": "Approved",
                    f"approvalChain.{index}.actedBy": clean_id(user.get("employeeId")),
                    f"approvalChain.{index}.actedOn": now,
                    f"approvalChain.{index}.comment": comment,
                    f"approvalChain.{index}.delegation": delegation_actor_metadata(user, step),
                    "currentApprovalIndex": next_index,
                    "organizationApprovalStatus": "In Progress",
                    "sicApprovalStatus": "Not Applicable",
                    "updatedOn": now,
                }},
            )
            employee_daily_collection.update_one(
                {"employeeId": leave["employeeId"], "date": leave["date"]},
                {"$set": {"leaveStatus": "Forwarded by Reporting Officer"}},
            )
            next_step = chain[next_index] if next_index < len(chain) else None
            recipient_ids = step_approver_ids(next_step) if next_step else []
            if recipient_ids:
                add_grouped_leave_notification(notification_groups, leave, recipient_ids)
            updated_count += 1
            continue

        if not can_sic_act(user, leave):
            raise HTTPException(403, f"You are not the Shift-in-Charge for {leave.get('groupName')} on {leave.get('date')}")

        if leave.get("finalStatus") != "Applied" or leave.get("sicApprovalStatus") != "Pending":
            raise HTTPException(409, f"Leave for {leave.get('date')} is no longer pending SIC review")

        sic_replacement_required = bool(item.get("replacementRequired", False))
        user_emp_id = clean_id(user.get("employeeId"))
        user_name = user.get("name") or user_emp_id
        decision = {
            "stage": "SIC",
            "required": sic_replacement_required,
            "decidedBy": user_emp_id,
            "decidedByName": user_name,
            "decidedByName": user.get("name") or clean_id(user.get("employeeId")),
            "decidedOn": datetime.utcnow(),
            "comment": comment,
        }

        update_reviewed_leave(leave,
            {
                "$set": {
                    "sicApprovalStatus": "Forwarded",
                    "sicReplacementRequired": sic_replacement_required,
                    # Only the final DIC decision may put a leave into Replacement Management.
                    "replacementRequired": False,
                    "updatedOn": datetime.utcnow()
                },
                "$push": {"replacementDecisionHistory": decision},
            }
        )

        employee_daily_collection.update_one(
            {
                "employeeId": leave["employeeId"],
                "date": leave["date"]
            },
            {
                "$set": {"leaveStatus": "Forwarded by SIC"}
            }
        )

        # After SIC approval, notify all current authorities resolved from the
        # shift-group/Organization Master as well as the legacy roster DIC.
        authority_ids = leave_authority_ids(leave)
        forward_recipient_ids = [clean_id(leave.get("employeeId"))]
        forward_recipient_ids.extend(authority_ids)
        for authority_id in authority_ids:
            authority_employee = employee_by_id(authority_id)
            if authority_employee:
                forward_recipient_ids.extend(direct_reporting_officer_ids(authority_employee))
        forward_recipient_ids = [
            value for value in dict.fromkeys(forward_recipient_ids) if value
        ]

        add_grouped_leave_notification(notification_groups, leave, forward_recipient_ids)

        updated_count += 1

    for group in notification_groups.values():
        grouped_leaves = group["leaves"]
        first_leave = grouped_leaves[0]
        recipient_ids = sorted(group["recipient_ids"])
        date_text = leave_date_summary(grouped_leaves)
        leave_type_text = leave_type_summary(grouped_leaves)
        organization_route = is_organization_leave(first_leave)
        notify_all(
            email_list=recipient_emails(recipient_ids),
            employee_ids=recipient_ids,
            subject="Leave approved by Reporting Officer" if organization_route else "Leave Approved and Forwarded by SIC",
            message=(
                ("Leave approved by Reporting Officer and forwarded to the next organization approver\n\n" if organization_route else "Leave approved by SIC and forwarded for final approval\n\n") +
                f"Name: {first_leave.get('name')}\n"
                f"Employee ID: {first_leave.get('employeeId')}\n"
                f"Dates: {date_text}\n"
                f"Total Days: {len(grouped_leaves)}\n"
                f"Type: {leave_type_text}"
            ),
            ref_id=first_leave.get("leaveGroupId") or str(first_leave["_id"]),
            action="VIEW_LEAVE",
            type="LEAVE",
            template_key="leave_reporting_forwarded" if organization_route else "leave_sic_forwarded",
            template_values={
                "employee_name": first_leave.get("name"),
                "employee_id": first_leave.get("employeeId"),
                "leave_date": date_text,
                "leave_dates": date_text,
                "leave_count": len(grouped_leaves),
                "leave_type": leave_type_text,
                "reason": first_leave.get("reason") or "Not specified",
            },
        )

    return {"message": f"{updated_count} leave(s) forwarded"}



@router.put("/sic-reject-bulk")
def sic_reject_bulk(data: dict, user=Depends(get_authenticated_user)):

    leave_ids = data.get("leaveIds", [])
    comment = clean_id(data.get("comment"))[:1000]

    if not leave_ids:
        raise HTTPException(400, "No leave selected")

    emp_id = str(user.get("employeeId") or user.get("userId") or "").strip()

    updated = 0

    for lid in leave_ids:

        leave = leave_request_collection.find_one({"_id": ObjectId(lid)})

        if not leave:
            continue

        if is_organization_leave(leave):
            if not can_sic_act(user, leave):
                raise HTTPException(403, "This leave is awaiting its configured Reporting Officer")
            index, step = current_organization_approval(leave)
            if leave.get("finalStatus") != "Applied" or not step or step.get("status") != "Pending":
                raise HTTPException(409, f"Leave for {leave.get('date')} is no longer pending Reporting Officer review")
            rejected_on = datetime.utcnow()
            actor = clean_id(user.get("employeeId"))
            rejection = {"stage": step.get("level") or "Reporting Officer", "comment": comment, "rejectedBy": actor, "rejectedByRole": step.get("level") or "Reporting Officer", "rejectedOn": rejected_on}
            update_reviewed_leave(leave,
                {"$set": {
                    f"approvalChain.{index}.status": "Rejected", f"approvalChain.{index}.actedBy": actor,
                    f"approvalChain.{index}.actedOn": rejected_on, "organizationApprovalStatus": "Rejected",
                    f"approvalChain.{index}.delegation": delegation_actor_metadata(user, step),
                    "finalStatus": "Rejected", "rejectionComment": comment, "rejectedBy": actor,
                    "rejectedByRole": rejection["rejectedByRole"], "rejectedOn": rejected_on, "updatedOn": rejected_on,
                }, "$push": {"rejectionHistory": rejection}},
            )
            employee_daily_collection.update_one(
                {"employeeId": leave["employeeId"], "date": leave["date"]}, {"$set": {"leaveStatus": "Rejected"}},
            )
            restore_comp_off(leave)
            notify_all(
                email_list=recipient_emails([leave["employeeId"]]), employee_ids=[leave["employeeId"]],
                subject="Leave rejected by Reporting Officer",
                message=f"Your leave for {leave.get('date')} has been rejected by the Reporting Officer.\nComment: {comment or 'No comment provided'}",
                ref_id=str(leave["_id"]), action="VIEW_LEAVE", type="LEAVE", template_key="leave_reporting_rejected",
                template_values={"employee_name": leave.get("name"), "employee_id": leave.get("employeeId"), "leave_date": leave.get("date"), "leave_type": leave.get("leaveType"), "reason": leave.get("reason") or "Not specified", "comment": comment or "No comment provided"},
            )
            updated += 1
            continue

        if not can_sic_act(user, leave):
            raise HTTPException(403, f"You are not the Shift-in-Charge for {leave.get('groupName')} on {leave.get('date')}")

        if leave.get("finalStatus") != "Applied" or leave.get("sicApprovalStatus") != "Pending":
            raise HTTPException(409, f"Leave for {leave.get('date')} is no longer pending SIC review")

        # Validate SIC
        duty = employee_daily_collection.find_one({
            "employeeId": {"$regex": f"^{emp_id}\\s*$"},
            "date": leave["date"]
        })

        if not is_admin(user) and (not duty or not duty.get("isSIC")):
            continue

        # Skip already rejected
        if leave.get("finalStatus") == "Rejected":
            continue

        # ðŸ”¥ UPDATE
        rejected_on = datetime.utcnow()
        rejection = {
            "stage": "SIC",
            "comment": comment,
            "rejectedBy": clean_id(user.get("employeeId")),
            "rejectedByRole": "Administrator" if is_admin(user) else "SIC",
            "rejectedOn": rejected_on,
        }
        update_reviewed_leave(leave,
            {
                "$set": {
                    "sicApprovalStatus": "Rejected",
                    "finalStatus": "Rejected",
                    "rejectionComment": comment,
                    "rejectedBy": rejection["rejectedBy"],
                    "rejectedByRole": rejection["rejectedByRole"],
                    "rejectedOn": rejected_on,
                    "updatedOn": rejected_on,
                },
                "$push": {"rejectionHistory": rejection},
            }
        )

        employee_daily_collection.update_one(
            {
                "employeeId": leave["employeeId"],
                "date": leave["date"]
            },
            {
                "$set": {"leaveStatus": "Rejected"}
            }
        )

        restore_comp_off(leave)

        # ðŸ”¥ EMPLOYEE EMAIL
        emp = employee_collection.find_one({
            "userId": leave["employeeId"]
        })

        emp_email = emp.get("gmail") if emp else None

        # ðŸ”¥ NOTIFY (same pattern)
        notify_all(
            email_list=[emp_email] if emp_email else [],
            employee_ids=[leave["employeeId"]],
            subject="Leave Rejected by SIC",
            message=f"""
            Your leave has been rejected by SIC

            Date: {leave.get('date')}
            Type: {leave.get('leaveType')}
            Comment: {comment or 'No comment provided'}
            """,
            ref_id=str(leave["_id"]),
            action="VIEW_LEAVE",
            type="LEAVE",
            template_key="leave_sic_rejected",
            template_values={
                "employee_name": leave.get("name"),
                "employee_id": leave.get("employeeId"),
                "leave_date": leave.get("date"),
                "leave_type": leave.get("leaveType"),
                "reason": leave.get("reason") or "Not specified",
                "comment": comment or "No comment provided",
            },
        )

        updated += 1

    return {"message": f"{updated} leave(s) rejected by SIC"}

# =========================================================
# APPROVE LEAVE
# =========================================================

@router.put("/approve-bulk")
def approve_leave_bulk(data: dict, user=Depends(get_authenticated_user)):

    decision_items = data.get("leaves") or [
        {"id": leave_id} for leave_id in data.get("leaveIds", [])
    ]
    if not decision_items:
        raise HTTPException(400, "No leave selected")
    comment = clean_id(data.get("comment"))[:1000]

    updated_count = 0
    advanced_count = 0
    notification_groups = {}

    for item in decision_items:

        lid = item.get("id")

        leave = leave_request_collection.find_one({"_id": ObjectId(lid)})

        if not leave:
            continue

        if is_organization_leave(leave):
            if not can_authority_act(user, leave):
                raise HTTPException(403, "This leave is awaiting another configured organization approver")
            index, step = current_organization_approval(leave)
            chain = leave.get("approvalChain") or []
            if leave.get("finalStatus") != "Applied" or not step or step.get("status") != "Pending":
                raise HTTPException(409, f"Leave for {leave.get('date')} is no longer pending this approval")
            now = datetime.utcnow()
            next_index = index + 1
            if next_index < len(chain):
                update_reviewed_leave(leave,
                    {"$set": {
                        f"approvalChain.{index}.status": "Approved", f"approvalChain.{index}.actedBy": clean_id(user.get("employeeId")),
                        f"approvalChain.{index}.actedOn": now, "currentApprovalIndex": next_index,
                        f"approvalChain.{index}.comment": comment,
                        f"approvalChain.{index}.delegation": delegation_actor_metadata(user, step),
                        "organizationApprovalStatus": "In Progress", "updatedOn": now,
                    }},
                )
                employee_daily_collection.update_one(
                    {"employeeId": leave["employeeId"], "date": leave["date"]},
                    {"$set": {"leaveStatus": f"Forwarded to {chain[next_index].get('level') or 'next approver'}"}},
                )
                next_ids = step_approver_ids(chain[next_index])
                notify_all(
                    email_list=recipient_emails(next_ids), employee_ids=next_ids,
                    subject=f"Leave awaiting {chain[next_index].get('level') or 'organization'} approval",
                    message=f"{leave.get('name')} ({leave.get('employeeId')}) leave for {leave.get('date')} awaits your approval.",
                    ref_id=leave.get("leaveGroupId") or str(leave["_id"]), action="VIEW_LEAVE", type="LEAVE",
                    template_key="leave_reporting_forwarded",
                    template_values={"employee_name": leave.get("name"), "employee_id": leave.get("employeeId"), "leave_date": leave.get("date"), "leave_dates": leave.get("date"), "leave_count": 1, "leave_type": leave.get("leaveType"), "reason": leave.get("reason") or "Not specified",},
                )
                advanced_count += 1
                continue

            # Last configured organization level reaches the existing finalization block.
            item["replacementRequired"] = False

        if not can_authority_act(user, leave):
            raise HTTPException(403, "Only the configured Leave Approving Authority can make the final decision")

        if not is_organization_leave(leave) and leave.get("sicApprovalStatus") != "Forwarded":
            raise HTTPException(400, f"Leave for {leave.get('date')} has not been forwarded by the SIC")

        if leave.get("finalStatus") != "Applied" or leave.get("deptApprovalStatus") != "Pending":
            raise HTTPException(409, f"Leave for {leave.get('date')} already has a final decision")

        if leave.get("deptApprovalStatus") == "Approved":
            continue

        dic_replacement_required = bool(
            item.get(
                "replacementRequired",
                leave.get("sicReplacementRequired", leave.get("replacementRequired", False)),
            )
        )
        organization_route = is_organization_leave(leave)
        current_index, current_step = current_organization_approval(leave) if organization_route else (None, None)
        user_emp_id = clean_id(user.get("employeeId"))
        user_name = user.get("name") or user_emp_id
        decision = {
            "stage": current_step.get("level") if current_step else "DIC",
            "required": dic_replacement_required,
            "sicRequired": bool(leave.get("sicReplacementRequired", leave.get("replacementRequired", False))),
            "changedFromSIC": dic_replacement_required != bool(leave.get("sicReplacementRequired", leave.get("replacementRequired", False))),
            "decidedBy": user_emp_id,
            "decidedByName": user_name,
            "decidedByName": user.get("name") or clean_id(user.get("employeeId")),
            "decidedOn": datetime.utcnow(),
            "comment": comment,
        }

        # ðŸ”¥ APPROVE
        final_set = {
            "deptApprovalStatus": "Approved", "finalStatus": "Approved",
            "dicReplacementRequired": dic_replacement_required, "replacementRequired": dic_replacement_required,
            "updatedOn": datetime.utcnow(),
        }
        if organization_route:
            final_set.update({
                f"approvalChain.{current_index}.status": "Approved",
                f"approvalChain.{current_index}.actedBy": clean_id(user.get("employeeId")),
                f"approvalChain.{current_index}.actedOn": datetime.utcnow(),
                f"approvalChain.{current_index}.comment": comment,
                f"approvalChain.{current_index}.delegation": delegation_actor_metadata(user, current_step),
                "currentApprovalIndex": len(leave.get("approvalChain") or []),
                "organizationApprovalStatus": "Approved",
            })
        update_reviewed_leave(leave,
            {
                "$set": final_set,
                "$push": {"replacementDecisionHistory": decision},
            }
        )

        employee_daily_collection.update_one(
            {
                "employeeId": leave["employeeId"],
                "date": leave["date"]
            },
            {
                "$set": {
                    "leaveStatus": "Approved",
                    "replacementRequired": dic_replacement_required,
                }
            }
        )

        mark_comp_off_used(leave)
        try:
            from crew_legacy.services.google_sheet_sync_service import sync_leave_or_replacement_update
            sync_leave_or_replacement_update(
                date_str=leave["date"],
                employee_id=leave["employeeId"],
                duty_or_leave=leave.get("leaveType", "CL"),
                is_leave=True,
                is_replacement=False,
                employee_name=leave.get("name"),
                note=leave.get("reason", ""),
            )
        except Exception:
            pass

        # After DIC final approval: notify the employee, group SIC/acting SIC,
        # the DIC's direct reporting officer(s), and administrator(s).
        authority_ids = leave_authority_ids(leave)
        final_recipient_ids = [clean_id(leave.get("employeeId"))]
        final_recipient_ids.extend(group_sic_ids(leave.get("date"), leave.get("groupName")))
        for authority_id in authority_ids:
            authority_employee = employee_by_id(authority_id)
            if authority_employee:
                final_recipient_ids.extend(direct_reporting_officer_ids(authority_employee))
        final_recipient_ids.extend(administrator_ids())
        final_recipient_ids = [
            value for value in dict.fromkeys(final_recipient_ids) if value
        ]

        add_grouped_leave_notification(notification_groups, leave, final_recipient_ids)

        updated_count += 1

    if updated_count == 0 and advanced_count == 0:
        raise HTTPException(400, "No valid leaves approved")

    for group in notification_groups.values():
        grouped_leaves = group["leaves"]
        first_leave = grouped_leaves[0]
        recipient_ids = sorted(group["recipient_ids"])
        date_text = leave_date_summary(grouped_leaves)
        leave_type_text = leave_type_summary(grouped_leaves)
        organization_route = is_organization_leave(first_leave)
        notify_all(
            email_list=recipient_emails(recipient_ids),
            employee_ids=recipient_ids,
            subject="Leave finally approved by Reporting Hierarchy" if organization_route else "Leave Finally Approved by DIC",
            message=(
                ("Leave has received final approval from the configured reporting hierarchy\n\n" if organization_route else "Leave has received final approval from the DIC\n\n") +
                f"Name: {first_leave.get('name')}\n"
                f"Employee ID: {first_leave.get('employeeId')}\n"
                f"Dates: {date_text}\n"
                f"Total Days: {len(grouped_leaves)}\n"
                f"Type: {leave_type_text}"
            ),
            ref_id=first_leave.get("leaveGroupId") or str(first_leave["_id"]),
            action="VIEW_LEAVE",
            type="LEAVE",
            template_key="leave_hierarchy_approved" if organization_route else "leave_dic_approved",
            template_values={
                "employee_name": first_leave.get("name"),
                "employee_id": first_leave.get("employeeId"),
                "leave_date": date_text,
                "leave_dates": date_text,
                "leave_count": len(grouped_leaves),
                "leave_type": leave_type_text,
                "reason": first_leave.get("reason") or "Not specified",
            },
        )

    return {"message": f"{updated_count} leave(s) finally approved; {advanced_count} forwarded to the next approver"}



@router.put("/reject-bulk")
def reject_bulk(data: dict, user=Depends(get_authenticated_user)):

    leave_ids = data.get("leaveIds", [])
    comment = clean_id(data.get("comment"))[:1000]

    if not leave_ids:
        raise HTTPException(400, "No leave selected")

    updated = 0

    for lid in leave_ids:

        leave = leave_request_collection.find_one({"_id": ObjectId(lid)})

        if not leave:
            continue

        if not can_authority_act(user, leave):
            raise HTTPException(403, "Only the configured Leave Approving Authority can make the final decision")

        if not is_organization_leave(leave) and leave.get("sicApprovalStatus") != "Forwarded":
            raise HTTPException(400, f"Leave for {leave.get('date')} has not been forwarded by the SIC")

        if leave.get("finalStatus") != "Applied" or leave.get("deptApprovalStatus") != "Pending":
            raise HTTPException(409, f"Leave for {leave.get('date')} already has a final decision")

        if leave.get("finalStatus") == "Rejected":
            continue

        # ðŸ”¥ UPDATE DB
        rejected_on = datetime.utcnow()
        organization_route = is_organization_leave(leave)
        approval_index, approval_step = current_organization_approval(leave) if organization_route else (None, None)
        rejection = {
            "stage": approval_step.get("level") if approval_step else "DIC",
            "comment": comment,
            "rejectedBy": clean_id(user.get("employeeId")),
            "rejectedByRole": "Administrator" if is_admin(user) else (approval_step.get("level") if approval_step else "DIC"),
            "rejectedOn": rejected_on,
        }
        rejection_set = {
            "deptApprovalStatus": "Rejected", "finalStatus": "Rejected", "rejectionComment": comment,
            "rejectedBy": rejection["rejectedBy"], "rejectedByRole": rejection["rejectedByRole"],
            "rejectedOn": rejected_on, "updatedOn": rejected_on,
        }
        if organization_route:
            rejection_set.update({
                f"approvalChain.{approval_index}.status": "Rejected",
                f"approvalChain.{approval_index}.actedBy": clean_id(user.get("employeeId")),
                f"approvalChain.{approval_index}.actedOn": rejected_on,
                f"approvalChain.{approval_index}.delegation": delegation_actor_metadata(user, approval_step),
                "organizationApprovalStatus": "Rejected",
            })
        update_reviewed_leave(leave,
            {
                "$set": rejection_set,
                "$push": {"rejectionHistory": rejection},
            }
        )

        employee_daily_collection.update_one(
            {
                "employeeId": leave["employeeId"],
                "date": leave["date"]
            },
            {
                "$set": {"leaveStatus": "Rejected"}
            }
        )

        restore_comp_off(leave)

        # ðŸ”¥ GET EMP EMAIL
        emp = employee_collection.find_one({
            "userId": leave["employeeId"]
        })

        emp_email = emp.get("gmail") if emp else None

        # ðŸ”¥ NOTIFY
        notify_all(
            email_list=[emp_email] if emp_email else [],
            employee_ids=[leave["employeeId"]],
            subject="Leave Rejected by Reporting Hierarchy" if organization_route else "Leave Rejected",
            message=f"""
            Your leave has been rejected

            Date: {leave.get('date')}
            Type: {leave.get('leaveType')}
            Comment: {comment or 'No comment provided'}
            """,
            ref_id=str(leave["_id"]),
            action="VIEW_LEAVE",
            type="LEAVE",
            template_key="leave_hierarchy_rejected" if organization_route else "leave_dic_rejected",
            template_values={
                "employee_name": leave.get("name"),
                "employee_id": leave.get("employeeId"),
                "leave_date": leave.get("date"),
                "leave_type": leave.get("leaveType"),
                "reason": leave.get("reason") or "Not specified",
                "comment": comment or "No comment provided",
            },
        )

        updated += 1

    return {"message": f"{updated} leave(s) rejected"}


#######################################
# Get all list
#######################################

@router.post("/review-replacement-requirement")
@router.put("/review-replacement-requirement")
def review_replacement_requirement(data: dict, user=Depends(get_authenticated_user)):
    """
    Allows authorized officers (DIC, SIC, Admin, Leave Authority, or reporting officers)
    to review and update whether replacement is required for specific leave dates or an entire leave.
    Appends full audit tracking to replacementDecisionHistory and updates employee_daily_collection.
    """
    leave_ids = data.get("leaveIds") or []
    dates = data.get("dates") or []
    leave_group_id = data.get("leaveGroupId")
    employee_id = clean_id(data.get("employeeId"))
    leave_id = data.get("leaveId")

    new_required = bool(data.get("replacementRequired"))
    comment = clean_id(data.get("comment") or "")[:1000]
    user_emp_id = clean_id(user.get("employeeId"))
    user_name = user.get("name") or user_emp_id

    query = None
    if leave_ids:
        query = {"_id": {"$in": [ObjectId(lid) for lid in leave_ids if ObjectId.is_valid(lid)]}}
    elif leave_id and ObjectId.is_valid(leave_id):
        query = {"_id": ObjectId(leave_id)}
    elif leave_group_id and dates:
        query = {"leaveGroupId": leave_group_id, "date": {"$in": dates}}
    elif leave_group_id:
        query = {"leaveGroupId": leave_group_id}
    elif employee_id and dates:
        query = {"employeeId": employee_id, "date": {"$in": dates}}

    if not query:
        raise HTTPException(400, "No leave records or dates specified")

    targets = list(leave_request_collection.find(query))
    if not targets:
        raise HTTPException(404, "No matching leave records found")

    user_role = str(user.get("role") or "").lower()
    is_administrator = is_admin(user) or user_emp_id in ["50041", "admin"]

    for leave in targets:
        can_act = (
            is_administrator or
            user_role in ["dic", "dept_ic", "hod"] or
            bool(user.get("isDeptIC")) or
            bool(user.get("isLeaveAuthority")) or
            can_authority_act(user, leave) or
            can_dic_act(user, leave) or
            can_sic_act(user, leave) or
            user_emp_id in leave_authority_ids(leave)
        )
        if not can_act:
            raise HTTPException(403, f"Not authorized to review replacement requirement for {leave.get('date')}")

    updated_count = 0
    now = datetime.utcnow()

    for leave in targets:
        prev_required = bool(leave.get("replacementRequired", leave.get("dicReplacementRequired", False)))
        decision = {
            "stage": "Review",
            "required": new_required,
            "previousRequired": prev_required,
            "decidedBy": user_emp_id,
            "decidedByName": user_name,
            "decidedOn": now,
            "comment": comment,
            "isReview": True,
        }

        update_set = {
            "replacementRequired": new_required,
            "dicReplacementRequired": new_required,
            "sicReplacementRequired": new_required,
            "replacementMarked": new_required,
            "updatedOn": now,
        }

        # If changed to Not Required, safely release existing replacement assignment if any
        if not new_required and (leave.get("replacement") or leave.get("replacementEmployee")):
            try:
                from crew_legacy.api.replacement import release_replacement_assignment
                release_replacement_assignment(
                    leave,
                    reason=comment or "Replacement marked not required during review",
                    acted_by=user_emp_id,
                    actor_role="Reviewer",
                )
                update_set["replacement"] = None
                update_set["replacementEmployee"] = None
                update_set["replacementAssigned"] = False
                update_set["replacementAssignedName"] = None
            except Exception as exc:
                logger.warning(f"Could not release replacement assignment on review: {exc}")

        leave_request_collection.update_one(
            {"_id": leave["_id"]},
            {
                "$set": update_set,
                "$push": {"replacementDecisionHistory": decision},
            }
        )

        daily_update_doc = {
            "$set": {
                "replacementRequired": new_required,
                "replacementMarked": new_required,
                "updatedOn": now,
            }
        }
        if not new_required:
            daily_update_doc["$unset"] = {
                "replacement": "",
                "replacementEmployee": "",
                "replacementAssigned": "",
                "replacementAssignedName": "",
            }
        employee_daily_collection.update_one(
            {"employeeId": leave["employeeId"], "date": leave["date"]},
            daily_update_doc,
        )

        try:
            from crew_legacy.services.google_sheet_sync_service import sync_leave_or_replacement_update
            sync_leave_or_replacement_update(leave)
        except Exception:
            pass

        updated_count += 1

    return {
        "success": True,
        "updatedCount": updated_count,
        "replacementRequired": new_required,
        "message": f"Updated replacement requirement to {'Required' if new_required else 'Not Required'} for {updated_count} leave date(s).",
    }


@router.get("/list")
def get_leave_list(
    completedFrom: Optional[str] = Query(None),
    completedTo: Optional[str] = Query(None),
    focusLeaveId: Optional[str] = Query(None),
    focusEmployeeId: Optional[str] = Query(None),
    focusDate: Optional[str] = Query(None),
    user=Depends(get_authenticated_user),
):
    migrate_pending_nonshift_leave_workflows()
    refresh_unacted_organization_leave_workflows()
    actor = clean_id(user.get("employeeId"))
    visible_employee_ids = visible_leave_employee_ids(user)
    delete_allowed = can_delete_leave_master(user)
    completed_statuses = ["Approved", "Rejected", "Withdrawn", "Cancelled"]
    completed_from = completedFrom or (datetime.utcnow() - timedelta(days=1)).strftime("%Y-%m-%d")
    try:
        datetime.strptime(completed_from, "%Y-%m-%d")
        if completedTo:
            datetime.strptime(completedTo, "%Y-%m-%d")
    except ValueError as exc:
        raise HTTPException(400, "Completed Leave dates must use YYYY-MM-DD format") from exc
    if completedTo and completedTo < completed_from:
        raise HTTPException(400, "Completed Leave end date cannot be before the start date")
    completed_date_filter = {"$gte": completed_from}
    if completedTo:
        completed_date_filter["$lte"] = completedTo
    status_query = {
        "$or": [
            {"finalStatus": {"$nin": completed_statuses}},
            {
                "finalStatus": {"$in": completed_statuses},
                **({"date": completed_date_filter} if completed_date_filter else {}),
            },
        ]
    }
    focus_record = None
    if focusLeaveId:
        try:
            focus_record = leave_request_collection.find_one({"_id": ObjectId(focusLeaveId)})
        except Exception:
            focus_record = None

    # Calendar popups request only the clicked continuous application. Newer
    # applications share leaveGroupId across leave and Station Leave dates.
    # Legacy records fall back to the employee so the client can derive the
    # adjacent stretch without loading every employee's workflow.
    focus_filter = None
    if focus_record and clean_id(focus_record.get("leaveGroupId")):
        focus_filter = {"leaveGroupId": focus_record.get("leaveGroupId")}
    else:
        target_employee_id = clean_id(
            (focus_record or {}).get("employeeId") or focusEmployeeId
        )
        if target_employee_id:
            focus_filter = {"employeeId": employee_id_filter(target_employee_id)}

    query = focus_filter or status_query
    records = list(leave_request_collection.find(query).sort([("date", -1), ("createdOn", -1)]).limit(2000))

    result = []

    for r in records:

        owner = clean_id(r.get("employeeId")) == actor
        sic_allowed = can_sic_act(user, r)
        authority_allowed = can_authority_act(user, r)
        employee = employee_by_id(r.get("employeeId"))
        department_values = employee.get("departments") or employee.get("department") or []
        if not isinstance(department_values, list):
            department_values = [department_values]
        departments = [clean_id(value) for value in department_values if clean_id(value)]
        organization_observer = clean_id(r.get("employeeId")) in visible_employee_ids and not owner
        if not (can_view_all_leaves(user) or delete_allowed or owner or sic_allowed or authority_allowed or organization_observer):
            continue

        others = list(employee_daily_collection.find({
            "date": r.get("date"),
            "groupName": r.get("groupName"),
            "leaveStatus": {
                "$in": ["Applied", "Forwarded by SIC", "Forwarded by Reporting Officer", "Forwarded to Intermediary Reporting Officer", "Forwarded to HOD", "Approved"]
            },
            "employeeId": {"$ne": r.get("employeeId")}
        }))
        duty = daily_record(r.get("employeeId"), r.get("date")) or {}
        assigned_duty = clean_id(duty.get("assignedDuty"))
        replacement = r.get("replacement") or employee_daily_collection.find_one({
            "date": r.get("date"),
            "replacementDuty": True,
            "replacementFor.employeeId": employee_id_filter(r.get("employeeId")),
        }) or {}
        organization_route = is_organization_leave(r)
        approval_index, approval_step = current_organization_approval(r) if organization_route else (None, None)
        first_approver_ids = (
            step_approver_ids((r.get("approvalChain") or [{}])[0])
            if organization_route and (r.get("approvalChain") or [])
            else group_sic_ids(r.get("date"), r.get("groupName"))
        )
        final_approver_ids = (
            [
                value
                for step in (r.get("approvalChain") or [])[1:]
                for value in step_approver_ids(step)
            ]
            if organization_route
            else leave_authority_ids(r)
        )
        first_approver_names = [
            employee_by_id(value).get("name") or value
            for value in dict.fromkeys(first_approver_ids)
            if value
        ]
        final_approver_names = [
            employee_by_id(value).get("name") or value
            for value in dict.fromkeys(final_approver_ids)
            if value
        ]

        resolved_replacement_decisions = []
        for d in r.get("replacementDecisionHistory") or []:
            dec = dict(d)
            if not dec.get("decidedByName"):
                by_id = dec.get("decidedBy")
                if by_id:
                    emp = employee_by_id(by_id)
                    dec["decidedByName"] = emp.get("name") or by_id
            if isinstance(dec.get("decidedOn"), datetime):
                dec["decidedOn"] = dec["decidedOn"].isoformat()
            resolved_replacement_decisions.append(dec)

        if not resolved_replacement_decisions:
            if r.get("sicApprovalStatus") == "Forwarded" and r.get("sicReplacementRequired") is not None:
                sic_actor = r.get("sicApprovedBy")
                emp = employee_by_id(sic_actor) if sic_actor else {}
                sic_name = emp.get("name") or (first_approver_names[0] if first_approver_names else "Shift-in-Charge")
                resolved_replacement_decisions.append({
                    "stage": "SIC",
                    "required": bool(r.get("sicReplacementRequired")),
                    "decidedBy": sic_actor or "",
                    "decidedByName": sic_name,
                    "comment": r.get("sicComment") or "",
                })
            if r.get("deptApprovalStatus") == "Approved" and r.get("replacementRequired") is not None:
                dic_actor = r.get("approvedBy")
                emp = employee_by_id(dic_actor) if dic_actor else {}
                dic_name = emp.get("name") or (final_approver_names[0] if final_approver_names else "Department In-Charge")
                resolved_replacement_decisions.append({
                    "stage": "DIC",
                    "required": bool(r.get("dicReplacementRequired", r.get("replacementRequired"))),
                    "decidedBy": dic_actor or "",
                    "decidedByName": dic_name,
                    "comment": r.get("approvalComment") or "",
                })

        result.append({
            "id": str(r["_id"]),
            "leaveGroupId": r.get("leaveGroupId"),
            "employeeId": clean_id(r.get("employeeId")),
            "name": r.get("name"),
            "departments": departments,
            "groupName": r.get("groupName"),
            "isSIC": r.get("isSIC"),
            "date": r.get("date"),
            "leaveType": r.get("leaveType"),
            "stationLeave": bool(r.get("stationLeave")),
            "stationLeaveOnly": bool(r.get("stationLeaveOnly")),
            "assignedDuty": assigned_duty,
            "dutyType": map_duty_type(assigned_duty),
            "sicApprovalStatus": r.get("sicApprovalStatus"),
            "deptApprovalStatus": r.get("deptApprovalStatus"),
            "approvalMode": r.get("approvalMode") or "Shift",
            "approvalChain": r.get("approvalChain") or [],
            "configuredApprovalLevels": r.get("configuredApprovalLevels"),
            "organizationApprovalStatus": r.get("organizationApprovalStatus"),
            "currentApprovalIndex": approval_index,
            "currentApproverLevel": approval_step.get("level") if approval_step else None,
            "currentApproverNames": approval_step.get("names") if approval_step else [],
            "firstApproverNames": first_approver_names,
            "finalApproverNames": final_approver_names,
            "approvalProgress": f"{sum(1 for step in (r.get('approvalChain') or []) if step.get('status') == 'Approved')}/{len(r.get('approvalChain') or [])}" if organization_route else None,
            "finalStatus": r.get("finalStatus"),
            "replacementRequired": r.get("replacementRequired", False),
            "replacementAssigned": bool(replacement),
            "replacementEmployee": ({"employeeId": clean_id(replacement.get("employeeId")), "name": replacement.get("name")} if replacement else None),
            "sicReplacementRequired": r.get("sicReplacementRequired", r.get("replacementRequired", False)),
            "dicReplacementRequired": r.get("dicReplacementRequired"),
            "replacementDecisionHistory": resolved_replacement_decisions,
            "rejectionHistory": r.get("rejectionHistory", []),
            "rejectionComment": r.get("rejectionComment"),
            "rejectedBy": r.get("rejectedBy"),
            "rejectedByRole": r.get("rejectedByRole"),
            "rejectedOn": r.get("rejectedOn"),
            "reason": r.get("reason"),
            "compOffId": r.get("compOffId"),
            "urgencyTag": r.get("urgencyTag") or compute_urgency_tag(r.get("createdOn") or (r.get("_id").generation_time if r.get("_id") else None), r.get("date")),
            "createdOn": r.get("createdOn"),
            "cancellationHistory": r.get("cancellationHistory") or [],
            "cancelledBy": r.get("cancelledBy"),
            "cancelledByRole": r.get("cancelledByRole"),
            "cancelledOn": r.get("cancelledOn"),
            "isOwner": owner,
            "isOrganizationObserver": organization_observer,
            "canCancel": bool(cancellation_role(user, r)) and r.get("finalStatus") in ["Applied", "Forwarded", "Forwarded by SIC", "Approved"],
            "canDeleteMaster": delete_allowed,
            "canSICAct": sic_allowed and r.get("finalStatus") == "Applied" and (organization_route or r.get("sicApprovalStatus") == "Pending"),
            "canFinalAct": authority_allowed and r.get("finalStatus") == "Applied" and r.get("deptApprovalStatus") == "Pending" and (organization_route or r.get("sicApprovalStatus") == "Forwarded"),
            # ðŸ”¥ NEW FIELD
            "othersOnLeave": [
                {
                    "employeeId": o.get("employeeId"),
                    "name": o.get("name")
                }
                for o in others
            ]
        })

    return result

########################################
#Get duty details
########################################

@router.get("/duty-detailed")
def get_duty_detailed(
    employeeId: str,
    startDate: str,
    endDate: str,
    user=Depends(get_authenticated_user),
):

    employeeId = employeeId.strip()

    start = datetime.strptime(startDate, "%Y-%m-%d")
    end = datetime.strptime(endDate, "%Y-%m-%d")
    if end < start:
        raise HTTPException(400, "End date cannot be before start date")
    if (end - start).days > 92:
        raise HTTPException(400, "Select a range of 93 days or less")
    if not is_admin(user) and start.date() < datetime.now().date():
        raise HTTPException(400, "Back-dated leave can be applied only by an administrator")

    result = []

    current = start

    while current <= end:

        date_str = current.strftime("%Y-%m-%d")

        if not can_apply_for(user, employeeId, date_str):
            raise HTTPException(403, f"You cannot view this employee's duty on {date_str}")

        # Do not generate a General-duty fallback for control-room staff outside
        # a final roster that has been published to the calendar.
        if is_control_room_employee(employeeId) and not published_roster_for_employee_date(employeeId, date_str):
            current += timedelta(days=1)
            continue

        rec = daily_record(employeeId, date_str) or general_duty_record(employeeId, date_str)

        if rec:

            others = list(employee_daily_collection.find({
                "date": date_str,
                "groupName": rec.get("groupName"),
                "leaveStatus": {
                    "$in": ["Applied", "Forwarded by SIC", "Approved"]
                },
                "employeeId": {"$ne": employeeId}
            }))

            shift_group = shift_group_for_date(employeeId, date_str)
            group_name = clean_id(rec.get("groupName"))
            is_shift_employee = bool(
                shift_group or (group_name and group_name.lower() != "general")
            )
            mapped_duty = map_duty_type(rec.get("assignedDuty"))
            station_leave_only_allowed = bool(
                (is_shift_employee and mapped_duty == "OFF")
                or (not is_shift_employee and (
                    current.weekday() >= 5
                    or str(rec.get("isHoliday") or "").upper() == "Y"
                    or mapped_duty in {"OFF", "Holiday"}
                ))
            )

            result.append({
                "date": date_str,
                "assignedDuty": rec.get("assignedDuty"),
                "groupName": rec.get("groupName"),
                "isHoliday": bool(
                    str(rec.get("isHoliday") or "").upper() == "Y"
                    or rec.get("holidayName")
                ),
                "isWeekend": current.weekday() >= 5,
                "isShiftEmployee": is_shift_employee,
                "stationLeaveOnlyAllowed": station_leave_only_allowed,
                "holidayName": rec.get("holidayName"),
                "dataSource": rec.get("dataSource"),
                "othersOnLeave": [
                    {
                        "employeeId": o.get("employeeId", ""),
                        "name": o.get("name"),
                        "leaveType": o.get("leaveType"),
                        "leaveStatus": o.get("leaveStatus")
                    }
                    for o in others
                ]
            })

        current += timedelta(days=1)

    return result

################# C-OFF History 

def comp_off_display_status(record: dict) -> str:
    status = record.get("status") or "Available"
    expiry_date = clean_id(record.get("expiryDate"))
    if status == "Available" and expiry_date and expiry_date < datetime.now().date().isoformat():
        return "Expired"
    return status

@router.get("/comp-off/manual")
def manual_comp_off_history(
    scope: str = Query("manual", pattern="^(manual|all)$"),
    user=Depends(get_authenticated_user),
):
    """Return administrator C-OFF history, optionally including every source."""
    if not is_admin(user):
        raise HTTPException(403, "Only an administrator can manage manual C-OFF credits")

    query = {"reference.type": "ManualAdmin"} if scope == "manual" else {}
    limit = 200 if scope == "manual" else 10000
    records = list(compensatory_off_collection.find(query).sort([("earnedDate", -1), ("createdOn", -1)]).limit(limit))
    group_by_employee = manual_comp_off_shift_members() if scope == "all" else {}
    employee_ids = list({clean_id(record.get("employeeId")) for record in records if clean_id(record.get("employeeId"))})
    employee_details = {
        clean_id(employee.get("userId") or employee.get("employeeId")): employee
        for employee in employee_collection.find(
            {"$or": [{"userId": {"$in": employee_ids}}, {"employeeId": {"$in": employee_ids}}]},
            {"userId": 1, "employeeId": 1, "name": 1, "designation": 1},
        )
    }
    return [{
        "id": str(record["_id"]),
        "employeeId": clean_id(record.get("employeeId")),
        "employeeName": record.get("employeeName") or employee_details.get(clean_id(record.get("employeeId")), {}).get("name") or clean_id(record.get("employeeId")),
        "designation": record.get("designation") or employee_details.get(clean_id(record.get("employeeId")), {}).get("designation"),
        "groupName": (record.get("reference") or {}).get("groupName") or group_by_employee.get(clean_id(record.get("employeeId"))),
        "earnedDate": record.get("earnedDate") or record.get("date"),
        "expiryDate": record.get("expiryDate"),
        "status": comp_off_display_status(record),
        "usedDate": record.get("usedDate"),
        "reason": record.get("reason"),
        "createdByName": record.get("createdByName"),
        "source": (record.get("reference") or {}).get("type") or ("Roster" if record.get("rosterId") else "System"),
        "createdOn": record.get("createdOn"),
    } for record in records]


@router.post("/comp-off/manual")
def add_manual_comp_off(data: dict, user=Depends(get_authenticated_user)):
    """Backfill C-OFF for shift-group staff when an old roster was unavailable."""
    if not is_admin(user):
        raise HTTPException(403, "Only an administrator can add manual C-OFF credits")

    employee_ids = list(dict.fromkeys(
        clean_id(value) for value in (data.get("employeeIds") or []) if clean_id(value)
    ))
    earned_date = clean_id(data.get("earnedDate"))
    reason = clean_id(data.get("reason"))
    if not employee_ids:
        raise HTTPException(400, "Select at least one shift-group employee")
    if len(employee_ids) > 100:
        raise HTTPException(400, "A maximum of 100 employees can be credited at one time")
    try:
        parsed_date = datetime.strptime(earned_date, "%Y-%m-%d")
    except ValueError as exc:
        raise HTTPException(400, "Earned date must use YYYY-MM-DD format") from exc
    if parsed_date.date() >= datetime.now().date():
        raise HTTPException(400, "Manual C-OFF can be credited only for a past date")
    if len(reason) < 3:
        raise HTTPException(400, "Enter the holiday or manual credit reason")

    shift_members = {}
    for group in roster_group_collection.find(
        {"isActive": {"$ne": False}},
        {"groupName": 1, "shiftInCharge": 1, "members": 1},
    ):
        for person in [group.get("shiftInCharge") or {}, *(group.get("members") or [])]:
            member_id = clean_id(person.get("employeeId") or person.get("userId") or person.get("id"))
            if member_id:
                shift_members[member_id] = clean_id(group.get("groupName")) or "Shift group"

    invalid_ids = [employee_id for employee_id in employee_ids if employee_id not in shift_members and not employee_by_id(employee_id)]
    if invalid_ids:
        raise HTTPException(400, f"Employee(s) not found: {', '.join(invalid_ids)}")

    actor_id = clean_id(user.get("employeeId") or user.get("userId"))
    actor = employee_by_id(actor_id)
    created = []
    skipped = []
    now = datetime.utcnow()
    for employee_id in employee_ids:
        existing = compensatory_off_collection.find_one({
            "employeeId": employee_id_filter(employee_id),
            "$or": [{"earnedDate": earned_date}, {"date": earned_date}],
        })
        if existing:
            skipped.append({
                "employeeId": employee_id,
                "reason": f"Credit already exists with status {existing.get('status') or 'Available'}",
            })
            continue

        employee = employee_by_id(employee_id)
        group_name = shift_members.get(employee_id) or clean_id(employee.get("groupName")) or clean_id(employee.get("department")) or "Replacement / Other"
        duty_type = clean_id(employee.get("dutyType")) or ("Shift" if employee_id in shift_members else "Replacement")
        credit = {
            "employeeId": employee_id,
            "employeeName": employee.get("name") or employee_id,
            "designation": employee.get("designation"),
            "earnedDate": earned_date,
            "expiryDate": calculate_expiry(earned_date),
            "status": "Available",
            "reason": reason,
            "dutyType": duty_type,
            "reference": {
                "type": "ManualAdmin",
                "source": "Roster Setup",
                "groupName": group_name,
                "reason": reason,
            },
            "createdBy": actor_id,
            "createdByName": actor.get("name") or user.get("name") or actor_id,
            "createdOn": now,
        }
        inserted = compensatory_off_collection.insert_one(credit)
        created.append({
            "id": str(inserted.inserted_id),
            "employeeId": employee_id,
            "employeeName": credit["employeeName"],
            "groupName": group_name,
            "earnedDate": earned_date,
            "expiryDate": credit["expiryDate"],
        })

    return {
        "message": f"{len(created)} C-OFF credit(s) added; {len(skipped)} duplicate(s) skipped",
        "created": created,
        "skipped": skipped,
    }


def manual_comp_off_shift_members() -> dict[str, str]:
    """Return active shift employee IDs mapped to their current group."""
    members = {}
    for group in roster_group_collection.find(
        {"isActive": {"$ne": False}},
        {"groupName": 1, "shiftInCharge": 1, "members": 1},
    ):
        for person in [group.get("shiftInCharge") or {}, *(group.get("members") or [])]:
            employee_id = clean_id(person.get("employeeId") or person.get("userId") or person.get("id"))
            if employee_id:
                members[employee_id] = clean_id(group.get("groupName")) or "Shift group"
    return members


def resolve_manual_employee_id(raw_value, shift_members: dict[str, str]) -> str:
    """Resolve numeric Excel IDs without losing stored leading zeroes."""
    supplied = str(int(raw_value)) if isinstance(raw_value, float) and raw_value.is_integer() else clean_id(raw_value)
    if supplied in shift_members:
        return supplied
    normalized = supplied.lstrip("0") or "0"
    matches = [value for value in shift_members if (value.lstrip("0") or "0") == normalized]
    if len(matches) == 1:
        return matches[0]
    emp = employee_by_id(supplied)
    if emp:
        return clean_id(emp.get("userId") or emp.get("employeeId")) or supplied
    return supplied


def parse_manual_credit_date(value) -> str:
    if isinstance(value, datetime):
        return value.date().isoformat()
    if isinstance(value, date):
        return value.isoformat()
    text = clean_id(value)
    for pattern in ("%Y-%m-%d", "%d-%m-%Y", "%d/%m/%Y", "%d.%m.%Y"):
        try:
            return datetime.strptime(text, pattern).date().isoformat()
        except ValueError:
            continue
    raise ValueError("use YYYY-MM-DD or DD-MM-YYYY")


@router.get("/comp-off/manual/template")
def download_manual_comp_off_template(user=Depends(get_authenticated_user)):
    """Download the administrator template for importing old C-OFF credits."""
    if not is_admin(user):
        raise HTTPException(403, "Only an administrator can manage manual C-OFF credits")

    workbook = Workbook()
    sheet = workbook.active
    sheet.title = "Past C-OFF"
    sheet.append(["Employee No", "Earned Date", "Reason / Holiday"])
    for cell in sheet[1]:
        cell.font = Font(bold=True, color="FFFFFF")
        cell.fill = PatternFill("solid", fgColor="B45309")
        cell.alignment = Alignment(horizontal="center")
    sheet.column_dimensions["A"].width = 18
    sheet.column_dimensions["B"].width = 18
    sheet.column_dimensions["C"].width = 55
    for row_number in range(2, 1002):
        sheet.cell(row_number, 1).number_format = "@"
        sheet.cell(row_number, 2).number_format = "yyyy-mm-dd"
    sheet.freeze_panes = "A2"
    sheet.auto_filter.ref = "A1:C1"

    instructions = workbook.create_sheet("Instructions")
    instructions.append(["Past C-OFF bulk upload instructions"])
    instructions["A1"].font = Font(bold=True, size=14, color="B45309")
    for line in (
        "Enter one employee and one earned date per row in the Past C-OFF sheet.",
        "Only dates before today are accepted.",
        "Employee must belong to an active shift group.",
        "Employee No is formatted as text so leading zeroes are preserved.",
        "Existing credits for the same employee and date are skipped.",
    ):
        instructions.append([line])
    instructions.column_dimensions["A"].width = 95

    output = BytesIO()
    workbook.save(output)
    return Response(
        content=output.getvalue(),
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": 'attachment; filename="Past_C-OFF_Import_Template.xlsx"'},
    )


@router.post("/comp-off/manual/import")
def import_manual_comp_off_excel(file: UploadFile = File(...), user=Depends(get_authenticated_user)):
    """Import old C-OFF credits and report every rejected or skipped row."""
    if not is_admin(user):
        raise HTTPException(403, "Only an administrator can add manual C-OFF credits")
    filename = clean_id(file.filename)
    extension = filename.rsplit(".", 1)[-1].lower() if "." in filename else ""
    if extension not in {"xlsx", "xlsm"}:
        raise HTTPException(400, "Upload an .xlsx or .xlsm file")
    contents = file.file.read(5 * 1024 * 1024 + 1)
    if len(contents) > 5 * 1024 * 1024:
        raise HTTPException(413, "Uploaded file is too large (maximum 5 MB)")
    try:
        workbook = load_workbook(BytesIO(contents), data_only=True, read_only=True)
    except Exception as exc:
        raise HTTPException(400, "The uploaded Excel workbook could not be read") from exc

    sheet = workbook["Past C-OFF"] if "Past C-OFF" in workbook.sheetnames else workbook.active
    rows = sheet.iter_rows(values_only=True)
    try:
        raw_headers = next(rows)
    except StopIteration as exc:
        raise HTTPException(400, "The uploaded sheet is empty") from exc
    normalize_header = lambda value: re.sub(r"[^a-z0-9]", "", clean_id(value).lower())
    header_indexes = {normalize_header(value): index for index, value in enumerate(raw_headers) if clean_id(value)}
    employee_column = next((header_indexes[key] for key in ("employeeno", "employeeid", "userid") if key in header_indexes), None)
    date_column = next((header_indexes[key] for key in ("earneddate", "date", "holidaydate") if key in header_indexes), None)
    reason_column = next((header_indexes[key] for key in ("reasonholiday", "reason", "holiday", "remarks") if key in header_indexes), None)
    if employee_column is None or date_column is None:
        raise HTTPException(400, "Required columns are Employee No and Earned Date")

    shift_members = manual_comp_off_shift_members()
    actor_id = clean_id(user.get("employeeId") or user.get("userId"))
    actor = employee_by_id(actor_id)
    created, skipped, errors, seen = [], [], [], set()
    now = datetime.utcnow()
    row_count = 0
    for row_number, row in enumerate(rows, start=2):
        if not any(value is not None and clean_id(value) for value in row):
            continue
        row_count += 1
        if row_count > 1000:
            errors.append({"row": row_number, "reason": "Maximum 1000 data rows per upload"})
            break
        raw_employee = row[employee_column] if employee_column < len(row) else None
        raw_date = row[date_column] if date_column < len(row) else None
        raw_reason = row[reason_column] if reason_column is not None and reason_column < len(row) else None
        employee_id = resolve_manual_employee_id(raw_employee, shift_members)
        reason = clean_id(raw_reason)
        if not employee_id:
            errors.append({"row": row_number, "reason": "Employee No is required"})
            continue
        try:
            earned_date = parse_manual_credit_date(raw_date)
        except ValueError as exc:
            errors.append({"row": row_number, "employeeId": employee_id, "reason": f"Invalid Earned Date; {exc}"})
            continue
        if datetime.strptime(earned_date, "%Y-%m-%d").date() >= datetime.now().date():
            errors.append({"row": row_number, "employeeId": employee_id, "reason": "Earned Date must be before today"})
            continue
        employee = employee_by_id(employee_id)
        if employee_id not in shift_members and not employee:
            errors.append({"row": row_number, "employeeId": employee_id, "reason": "Employee not found"})
            continue
        if len(reason) < 3:
            errors.append({"row": row_number, "employeeId": employee_id, "reason": "Reason / Holiday is required"})
            continue
        key = (employee_id, earned_date)
        if key in seen:
            skipped.append({"row": row_number, "employeeId": employee_id, "earnedDate": earned_date, "reason": "Duplicate row in upload"})
            continue
        seen.add(key)
        existing = compensatory_off_collection.find_one({"employeeId": employee_id_filter(employee_id), "$or": [{"earnedDate": earned_date}, {"date": earned_date}]})
        if existing:
            skipped.append({"row": row_number, "employeeId": employee_id, "earnedDate": earned_date, "reason": f"Credit already exists with status {existing.get('status') or 'Available'}"})
            continue
        employee = employee or employee_by_id(employee_id)
        group_name = shift_members.get(employee_id) or clean_id(employee.get("groupName")) or clean_id(employee.get("department")) or "Replacement / Other"
        duty_type = clean_id(employee.get("dutyType")) or ("Shift" if employee_id in shift_members else "Replacement")
        credit = {
            "employeeId": employee_id,
            "employeeName": employee.get("name") or employee_id,
            "designation": employee.get("designation"),
            "earnedDate": earned_date,
            "expiryDate": calculate_expiry(earned_date),
            "status": "Available",
            "reason": reason,
            "dutyType": duty_type,
            "reference": {"type": "ManualAdmin", "source": "Admin Excel import", "groupName": group_name, "reason": reason},
            "createdBy": actor_id,
            "createdByName": actor.get("name") or user.get("name") or actor_id,
            "createdOn": now,
        }
        inserted = compensatory_off_collection.insert_one(credit)
        created.append({"row": row_number, "id": str(inserted.inserted_id), "employeeId": employee_id, "employeeName": credit["employeeName"], "earnedDate": earned_date})

    return {
        "message": f"{len(created)} C-OFF credit(s) added; {len(skipped)} skipped; {len(errors)} error(s)",
        "totalRows": row_count,
        "created": created,
        "skipped": skipped,
        "errors": errors,
    }

@router.get("/comp-off/history")
def comp_off_history(
    employeeId: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    user=Depends(get_authenticated_user),
):

    query = {}

    target_id = clean_id(employeeId or user.get("employeeId"))
    if not is_admin(user) and target_id != clean_id(user.get("employeeId")):
        raise HTTPException(403, "You cannot view this employee's C-OFF history")
    if target_id:
        query["employeeId"] = employee_id_filter(target_id)

    if status:
        query["status"] = status  # Available / Used

    records = compensatory_off_collection.find(query).sort("earnedDate", -1)

    result = []

    for r in records:

        result.append({
            "id": str(r["_id"]),
            "employeeId": r.get("employeeId"),
            "earnedDate": r.get("earnedDate") or r.get("date"),
            "expiryDate": r.get("expiryDate") or (calculate_expiry(r.get("earnedDate") or r.get("date")) if (r.get("earnedDate") or r.get("date")) else None),
            "status": r.get("status") or "Available",
            "usedDate": r.get("usedDate"),
            "source": r.get("reference", {}).get("type"),
            "linkedLeaveId": r.get("linkedLeaveId")
        })

    return result

###############################################
################## Delete the leave trace #######################
##############################################################
CANCELLABLE_LEAVE_STATUSES = {"Applied", "Forwarded", "Forwarded by SIC", "Approved"}


def cancel_single_leave(leave: dict, user: dict) -> str:
    """Cancel one stored leave row and return the acting role label."""
    actor_role = cancellation_role(user, leave)
    if not actor_role:
        raise HTTPException(403, "Only the employee, administrator, assigned SIC, or authorised reporting authority can cancel this leave")
    if leave.get("finalStatus") not in CANCELLABLE_LEAVE_STATUSES:
        raise HTTPException(409, "Only an active or approved leave can be cancelled")

    cancelled_on = datetime.utcnow()
    cancellation = {
        "cancelledBy": clean_id(user.get("employeeId")),
        "cancelledByRole": actor_role,
        "cancelledOn": cancelled_on,
        "previousFinalStatus": leave.get("finalStatus"),
    }
    update_reviewed_leave(leave,
        {
            "$set": {
                "finalStatus": "Cancelled",
                "replacementRequired": False,
                "cancelledBy": cancellation["cancelledBy"],
                "cancelledByRole": actor_role,
                "cancelledOn": cancelled_on,
                "updatedOn": cancelled_on,
            },
            "$push": {"cancellationHistory": cancellation},
        },
    )
    clear_leave_operational_effects(leave)
    try:
        from crew_legacy.services.google_sheet_sync_service import sync_leave_or_replacement_update
        restored = employee_daily_collection.find_one({
            "employeeId": leave["employeeId"],
            "date": leave["date"]
        }) or {}
        sync_leave_or_replacement_update(
            date_str=leave["date"],
            employee_id=leave["employeeId"],
            duty_or_leave=restored.get("assignedDuty") or "OFF",
            is_leave=False,
            is_replacement=False,
            employee_name=leave.get("name"),
            note="Leave cancelled",
        )
    except Exception:
        pass
    return actor_role


@router.put("/cancel/{leave_id}")
def cancel_leave(leave_id: str, user=Depends(get_authenticated_user)):
    try:
        object_id = ObjectId(leave_id)
    except Exception as exc:
        raise HTTPException(400, "Invalid leave ID") from exc

    leave = leave_request_collection.find_one({"_id": object_id})
    if not leave:
        raise HTTPException(404, "Leave not found")

    actor_role = cancel_single_leave(leave, user)
    return {"message": f"Leave cancelled by {actor_role}"}


@router.put("/cancel-group")
def cancel_leave_group(data: dict, user=Depends(get_authenticated_user)):
    """Cancel a whole continuous application, or only the selected dates within it.

    The client sends either ``leaveId`` (any row of the application) or
    ``leaveGroupId`` plus an optional ``dates`` list. When ``dates`` is omitted
    every active row in the group is cancelled; when supplied, only those dates
    are cancelled so a multi-day application can be trimmed date-wise.
    """
    leave_group_id = clean_id(data.get("leaveGroupId"))
    leave_id = clean_id(data.get("leaveId"))
    requested_dates = [clean_id(value) for value in (data.get("dates") or []) if clean_id(value)]

    reference = None
    if leave_id:
        try:
            reference = leave_request_collection.find_one({"_id": ObjectId(leave_id)})
        except Exception as exc:
            raise HTTPException(400, "Invalid leave ID") from exc
    if not reference and leave_group_id:
        reference = leave_request_collection.find_one({"leaveGroupId": leave_group_id})
    if not reference:
        raise HTTPException(404, "Leave not found")

    records = leave_application_records(reference)
    active_records = [record for record in records if record.get("finalStatus") in CANCELLABLE_LEAVE_STATUSES]
    if not active_records:
        raise HTTPException(409, "There is no active leave in this application to cancel")

    if requested_dates:
        requested_set = set(requested_dates)
        targets = [record for record in active_records if clean_id(record.get("date")) in requested_set]
        if not targets:
            raise HTTPException(409, "None of the selected dates can be cancelled")
    else:
        targets = active_records

    actor_role = ""
    cancelled_dates = []
    for record in targets:
        actor_role = cancel_single_leave(record, user)
        cancelled_dates.append(clean_id(record.get("date")))

    scope = "application" if not requested_dates or len(targets) == len(active_records) else "selected dates"
    return {
        "message": f"Leave {scope} cancelled by {actor_role} ({len(cancelled_dates)} day(s))",
        "cancelledDates": sorted(cancelled_dates),
        "cancelledCount": len(cancelled_dates),
    }


@router.delete("/master/{leave_id}")
def delete_leave_master_record(leave_id: str, user=Depends(get_authenticated_user)):
    if not can_delete_leave_master(user):
        raise HTTPException(403, "Leave Master Permanent Delete permission is required")
    try:
        object_id = ObjectId(leave_id)
    except Exception as exc:
        raise HTTPException(400, "Invalid leave ID") from exc

    leave = leave_request_collection.find_one({"_id": object_id})
    if not leave:
        raise HTTPException(404, "Leave not found")

    # Closed records have already released their duty effects. Repeating cleanup
    # could erase a newer application or release a subsequently reused credit.
    if leave.get("finalStatus") not in {"Cancelled", "Canceled", "Rejected", "Withdrawn"}:
        clear_leave_operational_effects(leave)
    archive_doc = {
        **leave,
        "sourceLeaveId": str(leave["_id"]),
        "deletedOn": datetime.utcnow(),
        "deletedBy": clean_id(user.get("employeeId")),
        "action": "MASTER_DELETE",
    }
    archive_doc.pop("_id", None)
    deleted_leave_collection.insert_one(archive_doc)
    leave_request_collection.delete_one({"_id": object_id})
    return {"message": "Leave permanently deleted from the master record"}


@router.delete("/super-revert/{leave_id}")
def super_revert_leave(leave_id: str, user=Depends(get_authenticated_user)):

    if not is_admin(user):
        raise HTTPException(403, "Administrator access required")

    leave = leave_request_collection.find_one({
        "_id": ObjectId(leave_id)
    })

    if not leave:
        raise HTTPException(404, "Leave not found")

    leave_date = leave.get("date")
    emp_id = leave.get("employeeId")
    group_name = leave.get("groupName")

    # =========================================
    # 1ï¸âƒ£ ARCHIVE (HIDDEN LOG)
    # =========================================
    archive_doc = {
        **leave,
        "deletedOn": datetime.utcnow(),
        "deletedBy": user.get("employeeId"),
        "action": "SUPER_REVERT"
    }

    deleted_leave_collection.insert_one(archive_doc)

    # =========================================
    # 2ï¸âƒ£ RESTORE LEAVE EMPLOYEE
    # =========================================
    employee_daily_collection.update_one(
        {
            "employeeId": emp_id,
            "date": leave_date
        },
        {
            "$unset": {
                "leaveStatus": "",
                "leaveType": "",
                "leaveRequestId": "",
                "stationLeave": "",
                "stationLeaveOnly": "",
                "replacementAssigned": ""
            }
        }
    )

    # =========================================
    # 3ï¸âƒ£ REMOVE REPLACEMENT
    # =========================================
    replacement = leave.get("replacement")

    if replacement:
        replacement_id = replacement.get("employeeId")

        employee_daily_collection.update_one(
            {
                "employeeId": replacement_id,
                "date": leave_date
            },
            {
                "$unset": {
                    "replacementDuty": "",
                    "replacementFor": "",
                    "replacementMode": "",
                    "halfDuty": ""
                }
            }
        )

    # =========================================
    # 4ï¸âƒ£ REMOVE TEMP SIC
    # =========================================
    employee_daily_collection.update_many(
        {
            "date": leave_date,
            "groupName": group_name
        },
        {
            "$unset": {
                "sic": "",
                "isActingSIC": ""
            }
        }
    )

    # =========================================
    # 5ï¸âƒ£ RESTORE PERMANENT SIC
    # =========================================
    original_sic = employee_daily_collection.find_one({
        "date": leave_date,
        "groupName": group_name,
        "isSIC": True
    })

    if original_sic:
        employee_daily_collection.update_many(
            {
                "date": leave_date,
                "groupName": group_name
            },
            {
                "$set": {
                    "sic": {
                        "employeeId": original_sic["employeeId"],
                        "name": original_sic["name"],
                        "designation": original_sic["designation"],
                        "type": "permanent"
                    }
                }
            }
        )

    # ðŸ”¥ RESTORE COMP-OFF
    if leave.get("compOffId"):

        compensatory_off_collection.update_one(
            {"_id": ObjectId(leave["compOffId"])},
            {
                "$set": {"status": "Available"},
                "$unset": {
                    "linkedLeaveId": "",
                    "usedDate": ""
                }
            }
        )


    # =========================================
    # 7ï¸âƒ£ HARD DELETE LEAVE
    # =========================================
    leave_request_collection.delete_one({
        "_id": ObjectId(leave_id)
    })

    return {"message": "Super revert completed successfully"}

###################### Fetch C OFF Data ##################

@router.get("/comp-off/available")
def get_available_comp_off(employeeId: Optional[str] = Query(None), user=Depends(get_authenticated_user)):

    emp_id = clean_id(employeeId or user["employeeId"])
    today = datetime.now().strftime("%Y-%m-%d")
    if not can_apply_for(user, emp_id, today):
        raise HTTPException(403, "You cannot view this employee's C-OFF credits")

    records = compensatory_off_collection.find({
        "employeeId": employee_id_filter(emp_id),
        "periodEditToken": {"$exists": False},
        "$or": [{"status": "Available"}, {"status": {"$exists": False}}],
    }).sort("earnedDate", 1)

    result = []

    for r in records:
        earned_date = r.get("earnedDate") or r.get("date")
        expiry_date = r.get("expiryDate") or (calculate_expiry(earned_date) if earned_date else None)
        if expiry_date and expiry_date < today:
            continue
        result.append({
            "id": str(r["_id"]),
            "earnedDate": earned_date,
            "expiryDate": expiry_date,
            "reason": r.get("reason") or r.get("type") or "Roster / replacement duty",
        })

    return result


@router.put("/withdraw/{leave_id}")
def withdraw_leave(leave_id: str, user=Depends(get_authenticated_user)):

    leave = leave_request_collection.find_one({
        "_id": ObjectId(leave_id)
    })

    if not leave:
        raise HTTPException(404, "Leave not found")

    emp_id = clean_id(user.get("employeeId"))

    # Only owner, admin or authorised authority can withdraw/cancel
    if clean_id(leave.get("employeeId")) != emp_id and not cancellation_role(user, leave):
        raise HTTPException(403, "Not allowed to withdraw this leave")

    # USER REQUIREMENT: When leave is withdrawn, it must be completely cleared from database
    # and calendar frontend, and must not stay available for replacement assignment.
    # We call cancel_single_leave which clears operational effects, resets daily records,
    # and synchronizes with Google Sheets.
    actor_role = cancel_single_leave(leave, user)
    # Also mark finalStatus as Withdrawn in leave_request_collection if requested by owner
    leave_request_collection.update_one(
        {"_id": leave["_id"]},
        {"$set": {"finalStatus": "Withdrawn", "replacementRequired": False, "updatedOn": datetime.utcnow()}}
    )
    return {"message": f"Leave withdrawn successfully ({actor_role})"}

    return {"message": "Leave withdrawn successfully"}


# =========================================================
# LEAVE APPROVAL REMINDERS
# =========================================================

@router.get("/reminders/pending")
def get_pending_reminders(user=Depends(get_authenticated_user)):
    """Inspect leave requests pending approval for 6+ days along with target approvers."""
    from crew_legacy.services.leave_reminder_service import PENDING_STATUSES, get_pending_approver_details, resolve_employee_emails
    from zoneinfo import ZoneInfo
    kolkata_tz = ZoneInfo("Asia/Kolkata")
    today_date = datetime.now(kolkata_tz).date()

    records = list(leave_request_collection.find({"finalStatus": {"$in": PENDING_STATUSES}}))
    items = []
    for leave in records:
        created_on = leave.get("createdOn")
        if isinstance(created_on, datetime):
            app_date = created_on.date()
        elif isinstance(created_on, str):
            try:
                app_date = datetime.fromisoformat(created_on.replace("Z", "+00:00")).date()
            except Exception:
                app_date = datetime.strptime(created_on[:10], "%Y-%m-%d").date()
        elif leave.get("_id"):
            app_date = leave["_id"].generation_time.date()
        else:
            app_date = today_date

        days_pending = (today_date - app_date).days
        approver_ids, stage_label = get_pending_approver_details(leave)
        recipient_mails = resolve_employee_emails(approver_ids)
        items.append({
            "id": str(leave["_id"]),
            "leaveGroupId": leave.get("leaveGroupId"),
            "employeeId": leave.get("employeeId"),
            "name": leave.get("name"),
            "date": leave.get("date"),
            "leaveType": leave.get("leaveType"),
            "urgencyTag": leave.get("urgencyTag") or compute_urgency_tag(app_date, leave.get("date")),
            "finalStatus": leave.get("finalStatus"),
            "appliedDate": app_date.strftime("%Y-%m-%d"),
            "daysPending": days_pending,
            "isEligibleForReminder": days_pending >= 6,
            "stage": stage_label,
            "approverIds": approver_ids,
            "approverEmails": recipient_mails,
            "lastReminderSentAt": leave.get("lastReminderSentAt"),
            "reminderCount": leave.get("reminderCount", 0),
        })
    items.sort(key=lambda x: x["daysPending"], reverse=True)
    return {
        "totalPending": len(items),
        "eligible6DaysOrMore": sum(1 for item in items if item["isEligibleForReminder"]),
        "records": items,
    }


@router.post("/reminders/trigger")
def trigger_leave_reminders(force: bool = False, user=Depends(get_authenticated_user)):
    """Manually trigger the twice-daily reminder scan (admin only)."""
    if not is_admin(user):
        raise HTTPException(403, "Administrator access required to trigger reminders")
    from crew_legacy.services.leave_reminder_service import scan_and_send_leave_approval_reminders
    return scan_and_send_leave_approval_reminders(force=force)


@router.post("/comp-off/sync-holidays")
def sync_holiday_comp_offs_endpoint(user=Depends(get_authenticated_user)):
    """Synchronize C-OFF credits for all past/current holidays up to today (admin only)."""
    if not is_admin(user):
        raise HTTPException(403, "Only an administrator can run holiday C-OFF synchronization")
    from crew_legacy.api.roster_api import sync_all_holiday_comp_offs
    result = sync_all_holiday_comp_offs()
    return {
        "message": f"Holiday C-OFF sync completed: {result.get('created', 0)} new credit(s) added across {result.get('holidaysChecked', 0)} holiday(s).",
        **result,
    }


def _format_pdf_dt(val) -> str:
    if not val:
        return "-"
    if isinstance(val, datetime):
        return val.strftime("%d-%b-%Y %H:%M")
    text = str(val).strip()
    for fmt in ("%Y-%m-%dT%H:%M:%S.%f", "%Y-%m-%dT%H:%M:%S", "%Y-%m-%d %H:%M:%S.%f", "%Y-%m-%d %H:%M:%S", "%Y-%m-%d"):
        try:
            dt = datetime.strptime(text[:26], fmt)
            return dt.strftime("%d-%b-%Y %H:%M") if fmt != "%Y-%m-%d" else dt.strftime("%d-%b-%Y")
        except Exception:
            continue
    return text


def _can_download_leave_copy(user: dict, leave: dict) -> bool:
    actor = clean_id(user.get("employeeId") or user.get("userId"))
    if not actor:
        return False
    if is_admin(user) or actor == clean_id(leave.get("employeeId")):
        return True
    if actor in set(leave_authority_ids(leave)):
        return True
    if can_sic_act(user, leave) or can_authority_act(user, leave):
        return True
    for item in (leave.get("replacementDecisionHistory") or []):
        if clean_id(item.get("decidedBy")) == actor:
            return True
    for step in (leave.get("approvalChain") or []):
        if actor in set(step_approver_ids(step)) or clean_id(step.get("actedBy")) == actor:
            return True
    return False


def _resolve_approving_authority_lines(rows: list[dict]) -> list[str]:
    """Resolve the approving authority block for the 'To' section."""
    primary = rows[0]
    # 1. Check final decision from replacementDecisionHistory (DIC / final step)
    for row in rows:
        for dec in reversed(row.get("replacementDecisionHistory") or []):
            stage = str(dec.get("stage") or "").strip()
            if stage.upper() in {"DIC", "HEAD OF DEPARTMENT (HOD)", "HOD"} or (is_organization_leave(row) and stage):
                auth_id = clean_id(dec.get("decidedBy"))
                emp = employee_by_id(auth_id) if auth_id else {}
                name = dec.get("decidedByName") or emp.get("name") or auth_id
                desig = emp.get("designation") or ""
                dept = emp.get("department") or ""
                line = f"{name}" + (f", {desig}" if desig else "") + (f" ({dept})" if dept else "")
                if line.strip():
                    return [line]

    # 2. Check approvalChain last step for Organization leaves
    chain = primary.get("approvalChain") or []
    if chain:
        last_step = chain[-1]
        acted_id = clean_id(last_step.get("actedBy"))
        if acted_id:
            emp = employee_by_id(acted_id) or {}
            name = emp.get("name") or acted_id
            desig = emp.get("designation") or last_step.get("level") or ""
            dept = emp.get("department") or ""
            return [f"{name}" + (f", {desig}" if desig else "") + (f" ({dept})" if dept else "")]
        step_ids = step_approver_ids(last_step)
        lines = []
        for aid in step_ids:
            emp = employee_by_id(aid) or {}
            name = emp.get("name") or aid
            desig = emp.get("designation") or last_step.get("level") or ""
            lines.append(f"{name}" + (f", {desig}" if desig else ""))
        if lines:
            return lines

    # 3. Fallback to configured leave_authority_ids
    auth_ids = leave_authority_ids(primary)
    lines = []
    for aid in auth_ids:
        emp = employee_by_id(aid) or {}
        name = emp.get("name") or aid
        desig = emp.get("designation") or "Approving Authority"
        dept = emp.get("department") or ""
        lines.append(f"{name}, {desig}" + (f" ({dept})" if dept else ""))
    return lines or ["The Approving Authority (DIC / HOD), ERLDC"]


def _build_forwarding_and_approval_trail(rows: list[dict], applicant_name: str, applicant_id: str) -> list[dict]:
    """Collect chronological forwarding and approval stages with comments."""
    primary = rows[0]
    trail = [{
        "stage": "Application Submitted",
        "officer": f"{applicant_name} ({applicant_id})",
        "status": "Submitted",
        "dateTime": _format_pdf_dt(primary.get("createdOn")),
        "comment": primary.get("reason") or "-",
    }]

    seen_keys = set()

    # Organization approval chain steps
    for step in (primary.get("approvalChain") or []):
        status = str(step.get("status") or "Pending").strip()
        if status == "Pending":
            continue
        acted_id = clean_id(step.get("actedBy"))
        emp = employee_by_id(acted_id) if acted_id else {}
        officer_name = emp.get("name") or acted_id or ", ".join(
            (employee_by_id(aid).get("name") or aid) for aid in step_approver_ids(step)
        ) or "Reporting Authority"
        if acted_id:
            officer_label = f"{officer_name} ({acted_id})"
        else:
            officer_label = officer_name
        level = step.get("level") or "Reporting Authority"
        comment = clean_id(step.get("comment")) or status
        dt_str = _format_pdf_dt(step.get("actedOn"))
        key = (level, officer_label, status, comment)
        if key not in seen_keys:
            seen_keys.add(key)
            trail.append({
                "stage": level,
                "officer": officer_label,
                "status": "Forwarded" if "forward" in status.lower() else status,
                "dateTime": dt_str,
                "comment": comment,
            })

    # Shift / replacementDecisionHistory stages (SIC Forwarded, DIC Approved, Review)
    for row in rows:
        for dec in (row.get("replacementDecisionHistory") or []):
            stage_raw = str(dec.get("stage") or "").strip()
            officer_id = clean_id(dec.get("decidedBy"))
            emp = employee_by_id(officer_id) if officer_id else {}
            officer_name = dec.get("decidedByName") or emp.get("name") or officer_id or "Authority"
            officer_label = f"{officer_name} ({officer_id})" if officer_id else officer_name
            dt_str = _format_pdf_dt(dec.get("decidedOn"))
            comment = clean_id(dec.get("comment")) or "-"

            if stage_raw.upper() == "SIC":
                stage_label = "Forwarded by SIC"
                st_label = "Forwarded"
                rep_note = f" [Repl. Req: {'Yes' if dec.get('required') else 'No'}]"
                comment_text = f"{comment}{rep_note}" if comment != "-" else f"Forwarded{rep_note}"
            elif stage_raw.upper() == "DIC":
                stage_label = "Approving Authority (DIC)"
                st_label = row.get("deptApprovalStatus") or row.get("finalStatus") or "Approved"
                rep_note = f" [Repl. Req: {'Yes' if dec.get('required') else 'No'}]"
                comment_text = f"{comment}{rep_note}" if comment != "-" else f"{st_label}{rep_note}"
            elif stage_raw.upper() == "REVIEW":
                stage_label = "Replacement Review"
                st_label = "Reviewed"
                rep_note = f" [Repl. Req: {'Yes' if dec.get('required') else 'No'}]"
                comment_text = f"{comment}{rep_note}" if comment != "-" else f"Reviewed{rep_note}"
            else:
                stage_label = stage_raw or "Approval"
                st_label = row.get("finalStatus") or "Approved"
                comment_text = comment

            key = (stage_label, officer_label, st_label, comment_text)
            if key not in seen_keys:
                seen_keys.add(key)
                trail.append({
                    "stage": stage_label,
                    "officer": officer_label,
                    "status": st_label,
                    "dateTime": dt_str,
                    "comment": comment_text,
                })

    # Fallback if SIC Forwarded / DIC Approved status exists without replacementDecisionHistory
    if not is_organization_leave(primary) and not any(t["stage"] == "Forwarded by SIC" for t in trail):
        if primary.get("sicApprovalStatus") == "Forwarded":
            trail.append({
                "stage": "Forwarded by SIC",
                "officer": clean_id(primary.get("sicApprovedByName") or primary.get("sicApprovedBy")) or "Shift-in-Charge",
                "status": "Forwarded",
                "dateTime": _format_pdf_dt(primary.get("sicApprovedOn") or primary.get("updatedOn")),
                "comment": clean_id(primary.get("sicComment")) or "Forwarded",
            })

    if not is_organization_leave(primary) and not any("Approving Authority" in t["stage"] for t in trail):
        if primary.get("deptApprovalStatus") in {"Approved", "Rejected"}:
            st = primary.get("deptApprovalStatus")
            trail.append({
                "stage": "Approving Authority (DIC)",
                "officer": clean_id(primary.get("deptApprovedByName") or primary.get("approvedBy")) or "Approving Authority",
                "status": st,
                "dateTime": _format_pdf_dt(primary.get("deptApprovedOn") or primary.get("updatedOn")),
                "comment": clean_id(primary.get("deptComment")) or st,
            })

    # Rejections & Cancellations
    for row in rows:
        for rej in (row.get("rejectionHistory") or []):
            officer = rej.get("rejectedByName") or rej.get("rejectedBy") or rej.get("employeeId") or "Authority"
            comment = rej.get("comment") or rej.get("reason") or "Rejected"
            dt_str = _format_pdf_dt(rej.get("rejectedOn") or rej.get("date"))
            key = ("Rejection", str(officer), "Rejected", str(comment))
            if key not in seen_keys:
                seen_keys.add(key)
                trail.append({
                    "stage": "Rejection",
                    "officer": str(officer),
                    "status": "Rejected",
                    "dateTime": dt_str,
                    "comment": str(comment),
                })

        for can in (row.get("cancellationHistory") or []):
            officer = can.get("cancelledBy") or "User"
            role = can.get("cancelledByRole") or ""
            dt_str = _format_pdf_dt(can.get("cancelledOn"))
            key = ("Cancellation", str(officer), "Cancelled", row.get("date"))
            if key not in seen_keys:
                seen_keys.add(key)
                trail.append({
                    "stage": f"Cancelled ({role})" if role else "Cancelled",
                    "officer": str(officer),
                    "status": "Cancelled",
                    "dateTime": dt_str,
                    "comment": f"Cancelled for {row.get('date')}",
                })

    return trail


@router.get("/download-copy/{leave_id}")
def download_leave_application_copy(leave_id: str, user=Depends(get_authenticated_user)):
    """Generate and download an official PDF copy of the leave application with To authority & approval comments."""
    if not ObjectId.is_valid(leave_id):
        raise HTTPException(400, "Invalid leave ID")
    leave = leave_request_collection.find_one({"_id": ObjectId(leave_id)})
    if not leave:
        raise HTTPException(404, "Leave application not found")
    if not _can_download_leave_copy(user, leave):
        raise HTTPException(403, "You are not authorized to download this leave application")

    group_id = leave.get("leaveGroupId")
    if group_id:
        rows = list(leave_request_collection.find({"leaveGroupId": group_id}).sort("date", 1))
    else:
        rows = [leave]
    if not rows:
        rows = [leave]

    emp_id = clean_id(leave.get("employeeId"))
    emp_doc = employee_by_id(emp_id) or {}
    emp_name = clean_id(leave.get("name") or emp_doc.get("name") or emp_id)
    emp_desig = clean_id(leave.get("designation") or emp_doc.get("designation") or "Staff")
    emp_dept = clean_id(leave.get("department") or emp_doc.get("department") or "System Operation")
    emp_group = clean_id(leave.get("groupName") or (emp_doc.get("shiftGroupNames") or [""])[0] or "-")

    start_date = rows[0].get("date") or ""
    end_date = rows[-1].get("date") or start_date
    total_days = len(rows)

    statuses = [str(r.get("finalStatus") or "Applied") for r in rows]
    unique_statuses = list(dict.fromkeys(statuses))
    overall_status = unique_statuses[0] if len(unique_statuses) == 1 else " / ".join(unique_statuses)

    to_lines = _resolve_approving_authority_lines(rows)
    trail = _build_forwarding_and_approval_trail(rows, emp_name, emp_id)

    from io import BytesIO
    from xml.sax.saxutils import escape
    from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
    from reportlab.lib import colors
    from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
    from reportlab.lib.pagesizes import A4
    from reportlab.lib.units import mm

    buf = BytesIO()
    doc = SimpleDocTemplate(
        buf,
        pagesize=A4,
        leftMargin=16 * mm,
        rightMargin=16 * mm,
        topMargin=14 * mm,
        bottomMargin=14 * mm,
        title=f"Leave Application - {emp_name}",
    )

    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        "OrgTitle", parent=styles["Heading1"], fontSize=13, leading=16,
        textColor=colors.HexColor("#0F172A"), fontName="Helvetica-Bold", alignment=1, spaceAfter=2,
    )
    subtitle_style = ParagraphStyle(
        "OrgSub", parent=styles["Normal"], fontSize=9.5, leading=12,
        textColor=colors.HexColor("#334155"), fontName="Helvetica-Bold", alignment=1, spaceAfter=6,
    )
    section_style = ParagraphStyle(
        "SecHead", parent=styles["Heading3"], fontSize=10, leading=13,
        textColor=colors.HexColor("#03624C"), fontName="Helvetica-Bold", spaceBefore=8, spaceAfter=4,
    )
    body_style = ParagraphStyle(
        "BodyTextCustom", parent=styles["Normal"], fontSize=9, leading=13,
        textColor=colors.HexColor("#1E293B"),
    )
    small_style = ParagraphStyle(
        "SmallTextCustom", parent=styles["Normal"], fontSize=8, leading=11,
        textColor=colors.HexColor("#475569"),
    )
    cell_style = ParagraphStyle(
        "CellText", parent=styles["Normal"], fontSize=8.2, leading=10.5,
        textColor=colors.HexColor("#0F172A"),
    )
    cell_bold = ParagraphStyle(
        "CellBold", parent=cell_style, fontName="Helvetica-Bold",
    )

    story = []
    story.append(Paragraph("GRID CONTROLLER OF INDIA LIMITED (GRID-INDIA)", title_style))
    story.append(Paragraph("Eastern Regional Load Despatch Centre (ERLDC) &middot; Leave Application Record", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=1.2, color=colors.HexColor("#03624C"), spaceAfter=8))

    # Reference & Status Bar
    ref_id = str(group_id or leave_id)
    meta_table = Table(
        [[
            Paragraph(f"<b>Application Ref:</b> {escape(ref_id[:24])}", cell_style),
            Paragraph(f"<b>Applied On:</b> {escape(_format_pdf_dt(leave.get('createdOn')))}", cell_style),
            Paragraph(f"<b>Final Status:</b> {escape(overall_status.upper())}", cell_bold),
        ]],
        colWidths=[65 * mm, 60 * mm, 53 * mm],
    )
    meta_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#F1F5F9")),
        ("BOX", (0, 0), (-1, -1), 0.6, colors.HexColor("#CBD5E1")),
        ("TOPPADDING", (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
        ("LEFTPADDING", (0, 0), (-1, -1), 6),
    ]))
    story.append(meta_table)
    story.append(Spacer(1, 8))

    # To (Approving Authority) & From (Applicant)
    to_html = "<b>To,</b><br/>" + "<br/>".join(escape(line) for line in to_lines)
    from_html = (
        f"<b>From (Applicant),</b><br/>"
        f"{escape(emp_name)} (ID: {escape(emp_id)})<br/>"
        f"{escape(emp_desig)} &middot; {escape(emp_dept)}<br/>"
        f"Group / Mode: {escape(emp_group)} ({escape(leave.get('approvalMode') or 'Shift')})"
    )
    addr_table = Table(
        [[Paragraph(to_html, body_style), Paragraph(from_html, body_style)]],
        colWidths=[89 * mm, 89 * mm],
    )
    addr_table.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("BOX", (0, 0), (-1, -1), 0.5, colors.HexColor("#CBD5E1")),
        ("INNERGRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#E2E8F0")),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
        ("LEFTPADDING", (0, 0), (-1, -1), 7),
        ("RIGHTPADDING", (0, 0), (-1, -1), 7),
    ]))
    story.append(addr_table)
    story.append(Spacer(1, 8))

    # Formal Application Subject & Body
    leave_types_summary = ", ".join(dict.fromkeys(str(r.get("leaveType") or "Leave") for r in rows))
    period_str = f"{_format_pdf_dt(start_date)} to {_format_pdf_dt(end_date)}" if start_date != end_date else _format_pdf_dt(start_date)
    reason_text = clean_id(leave.get("reason")) or "Personal / Official reason"
    story.append(Paragraph(f"<b>Subject:</b> Application for {escape(leave_types_summary)} ({escape(period_str)}, {total_days} day(s))", body_style))
    story.append(Spacer(1, 4))
    story.append(Paragraph(
        f"Sir/Madam,<br/>I hereby request grant of <b>{escape(leave_types_summary)}</b> for <b>{total_days} day(s)</b> "
        f"({escape(period_str)}).<br/><b>Reason:</b> {escape(reason_text)}",
        body_style,
    ))

    # Leave Dates Breakdown Table
    story.append(Paragraph("1. Leave Schedule &amp; Replacement Details", section_style))
    date_rows = [[
        Paragraph("<b>Date</b>", cell_bold),
        Paragraph("<b>Leave Type</b>", cell_bold),
        Paragraph("<b>Duty / Shift</b>", cell_bold),
        Paragraph("<b>Station Leave</b>", cell_bold),
        Paragraph("<b>Status</b>", cell_bold),
        Paragraph("<b>Replacement</b>", cell_bold),
    ]]
    for r in rows:
        d_rec = daily_record(emp_id, r.get("date")) or {}
        duty_val = r.get("assignedDuty") or d_rec.get("dutyAsPerLogbook") or d_rec.get("assignedDuty") or "-"
        st_leave = "Only" if r.get("stationLeaveOnly") else ("Yes" if r.get("stationLeave") else "No")
        rep = r.get("replacement") or {}
        if rep.get("name"):
            rep_txt = f"{rep.get('name')} ({rep.get('employeeId') or ''})"
        elif r.get("replacementRequired"):
            rep_txt = "Required (Pending)"
        else:
            rep_txt = "Not Required"
        date_rows.append([
            Paragraph(escape(_format_pdf_dt(r.get("date"))), cell_style),
            Paragraph(escape(str(r.get("leaveType") or "-")), cell_style),
            Paragraph(escape(str(duty_val)), cell_style),
            Paragraph(escape(st_leave), cell_style),
            Paragraph(escape(str(r.get("finalStatus") or "Applied")), cell_style),
            Paragraph(escape(rep_txt), cell_style),
        ])

    sched_table = Table(date_rows, colWidths=[26 * mm, 26 * mm, 26 * mm, 24 * mm, 26 * mm, 50 * mm])
    sched_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#E2E8F0")),
        ("BOX", (0, 0), (-1, -1), 0.6, colors.HexColor("#94A3B8")),
        ("INNERGRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#CBD5E1")),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
        ("LEFTPADDING", (0, 0), (-1, -1), 5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5),
    ]))
    story.append(sched_table)

    # Forwarding & Approval Comments Table
    story.append(Paragraph("2. Forwarding &amp; Approval Comments", section_style))
    trail_rows = [[
        Paragraph("<b>Stage</b>", cell_bold),
        Paragraph("<b>Officer / Authority</b>", cell_bold),
        Paragraph("<b>Decision</b>", cell_bold),
        Paragraph("<b>Date &amp; Time</b>", cell_bold),
        Paragraph("<b>Comments / Remarks</b>", cell_bold),
    ]]
    for item in trail:
        trail_rows.append([
            Paragraph(escape(str(item["stage"])), cell_style),
            Paragraph(escape(str(item["officer"])), cell_style),
            Paragraph(escape(str(item["status"])), cell_bold),
            Paragraph(escape(str(item["dateTime"])), cell_style),
            Paragraph(escape(str(item["comment"])), cell_style),
        ])

    trail_table = Table(trail_rows, colWidths=[34 * mm, 40 * mm, 22 * mm, 28 * mm, 54 * mm])
    trail_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#DCFCE7")),
        ("BOX", (0, 0), (-1, -1), 0.6, colors.HexColor("#94A3B8")),
        ("INNERGRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#CBD5E1")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
        ("LEFTPADDING", (0, 0), (-1, -1), 5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5),
    ]))
    story.append(trail_table)
    story.append(Spacer(1, 14))
    story.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor("#CBD5E1"), spaceAfter=4))
    story.append(Paragraph(
        f"Generated on {datetime.now().strftime('%d-%b-%Y %H:%M IST')} from COMPASS / RTG Portal. "
        "This is a system-generated record of the leave application, forwarding, and approval decisions.",
        small_style,
    ))

    doc.build(story)
    pdf_bytes = buf.getvalue()
    filename = f"Leave_Application_{emp_id}_{start_date}.pdf"
    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )


@router.get("/admin-chronology/{leave_id}")
def get_admin_leave_chronology(leave_id: str, user=Depends(get_authenticated_user)):
    """Extended chronological audit timeline for a leave & all its replacement/mail events (Admin only)."""
    if not is_admin(user):
        raise HTTPException(403, "Only an administrator can view the extended chronology")
    if not ObjectId.is_valid(leave_id):
        raise HTTPException(400, "Invalid leave ID")
    leave = leave_request_collection.find_one({"_id": ObjectId(leave_id)})
    if not leave:
        raise HTTPException(404, "Leave application not found")

    group_id = leave.get("leaveGroupId")
    rows = list(leave_request_collection.find({"leaveGroupId": group_id}).sort("date", 1)) if group_id else [leave]
    if not rows:
        rows = [leave]

    row_ids = [str(r["_id"]) for r in rows]
    emp_id = clean_id(leave.get("employeeId"))
    dates = sorted({str(r.get("date") or "").strip() for r in rows if r.get("date")})

    events = []

    def add_event(ts, category, title, actor="", role="", detail="", status="", mail_info=None, date_ref=""):
        if isinstance(ts, datetime):
            ts_iso = ts.isoformat()
            ts_disp = ts.strftime("%d-%b-%Y %H:%M")
        else:
            ts_str = str(ts or "").strip()
            ts_iso = ts_str
            ts_disp = _format_pdf_dt(ts_str)
        events.append({
            "timestamp": ts_iso,
            "displayTime": ts_disp,
            "category": category,
            "title": title,
            "actor": actor,
            "role": role,
            "detail": detail,
            "status": status,
            "mail": mail_info,
            "date": date_ref,
        })

    # 1. Leave submission
    add_event(
        leave.get("createdOn"),
        "Application",
        "Leave Application Submitted",
        actor=f"{leave.get('name') or emp_id} ({emp_id})",
        role="Applicant",
        detail=f"{leave.get('leaveType') or 'Leave'} · {len(rows)} day(s): {', '.join(dates)} · Reason: {leave.get('reason') or '-'}",
        status="Submitted",
        date_ref=", ".join(dates),
    )

    # 2. Organization approval chain
    for step in (leave.get("approvalChain") or []):
        if step.get("status") != "Pending" or step.get("actedOn"):
            acted_id = clean_id(step.get("actedBy"))
            acted_emp = employee_by_id(acted_id) if acted_id else {}
            add_event(
                step.get("actedOn"),
                "Approval",
                f"{step.get('level') or 'Organization'} {step.get('status')}",
                actor=f"{acted_emp.get('name') or acted_id} ({acted_id})" if acted_id else "Authority",
                role=step.get("level") or "Approver",
                detail=step.get("comment") or step.get("status") or "",
                status=step.get("status") or "",
            )

    for row in rows:
        r_date = str(row.get("date") or "")
        # 3. Replacement / SIC / DIC / Review decisions
        for dec in (row.get("replacementDecisionHistory") or []):
            stage = str(dec.get("stage") or "Decision")
            d_by = clean_id(dec.get("decidedBy"))
            d_name = dec.get("decidedByName") or d_by
            add_event(
                dec.get("decidedOn"),
                "Approval",
                f"{stage} Decision (Repl. Req: {'Yes' if dec.get('required') else 'No'})",
                actor=f"{d_name} ({d_by})" if d_by else d_name,
                role=stage,
                detail=dec.get("comment") or "-",
                status="Required" if dec.get("required") else "Not Required",
                date_ref=r_date,
            )

        # 4. Replacement assignment history on leave doc
        for hist in (row.get("replacementAssignmentHistory") or []):
            rep_id = clean_id(hist.get("employeeId"))
            rep_name = hist.get("name") or rep_id
            assigned_ts = hist.get("assignedOn") or hist.get("allocatedAt")
            if assigned_ts:
                add_event(
                    assigned_ts,
                    "Replacement",
                    f"Replacement Assigned: {rep_name} ({rep_id})",
                    actor=hist.get("mode") or "System",
                    role="Replacement",
                    detail=f"Shift: {hist.get('assignedDuty') or '-'} · Mode: {hist.get('mode') or '-'}",
                    status=hist.get("status") or "Assigned",
                    date_ref=r_date,
                )
            if hist.get("releasedOn"):
                add_event(
                    hist.get("releasedOn"),
                    "Cancellation",
                    f"Replacement Released / Cancelled: {rep_name} ({rep_id})",
                    actor=clean_id(hist.get("releasedBy")),
                    role=hist.get("releasedByRole") or "Admin",
                    detail=hist.get("releaseReason") or "Released",
                    status="Released",
                    date_ref=r_date,
                )

        # 5. Rejection & Cancellation history
        for rej in (row.get("rejectionHistory") or []):
            add_event(
                rej.get("rejectedOn") or rej.get("date"),
                "Rejection",
                "Leave Rejected",
                actor=str(rej.get("rejectedByName") or rej.get("rejectedBy") or ""),
                role=str(rej.get("stage") or "Authority"),
                detail=str(rej.get("comment") or rej.get("reason") or "Rejected"),
                status="Rejected",
                date_ref=r_date,
            )
        for can in (row.get("cancellationHistory") or []):
            add_event(
                can.get("cancelledOn"),
                "Cancellation",
                "Leave Cancelled",
                actor=str(can.get("cancelledBy") or ""),
                role=str(can.get("cancelledByRole") or ""),
                detail=f"Previous status: {can.get('previousFinalStatus') or '-'}",
                status="Cancelled",
                date_ref=r_date,
            )

    # 6. Duty Notification records & mail deliveries
    from crew_legacy.database.database_mongo import duty_notification_collection, duty_switch_collection, duty_denial_collection
    notifs = list(duty_notification_collection.find({"leaveId": {"$in": row_ids}}).sort("createdAt", 1))
    for n in notifs:
        n_emp = f"{n.get('employeeName') or n.get('employeeId')} ({n.get('employeeId')})"
        n_date = str(n.get("date") or "")
        for dh in (n.get("decisionHistory") or []):
            act = str(dh.get("action") or "Action")
            add_event(
                dh.get("actedAt"),
                "Notification",
                f"Duty {act}: {n_emp}",
                actor=clean_id(dh.get("actedBy")),
                role=str(dh.get("actorRole") or ""),
                detail=dh.get("reason") or f"{n.get('assignedDuty') or ''} ({n.get('groupName') or ''})",
                status=act,
                date_ref=n_date,
            )
        md = n.get("mailDelivery")
        if isinstance(md, dict) and md.get("attemptedAt"):
            add_event(
                md.get("attemptedAt"),
                "Mail",
                f"Mail ({md.get('status')}): {md.get('subject') or 'Duty Mail'}",
                actor=str(md.get("triggeredBy") or "SYSTEM"),
                role="Mailer",
                detail=md.get("error") or f"Recipients: {md.get('recipientCount', 0)}",
                status=str(md.get("status") or ""),
                mail_info={"subject": md.get("subject"), "recipients": md.get("recipients"), "status": md.get("status")},
                date_ref=n_date,
            )
        cmd = n.get("cancellationMailDelivery")
        if isinstance(cmd, dict) and cmd.get("attemptedAt"):
            add_event(
                cmd.get("attemptedAt"),
                "Mail",
                f"Cancellation Mail ({cmd.get('status')}): {cmd.get('subject') or 'Re: Duty Cancelled'}",
                actor=str(cmd.get("triggeredBy") or "SYSTEM"),
                role="Mailer",
                detail=cmd.get("error") or f"Recipients: {cmd.get('recipientCount', 0)} · Reason: {cmd.get('reason') or '-'}",
                status=str(cmd.get("status") or ""),
                mail_info={"subject": cmd.get("subject"), "recipients": cmd.get("recipients"), "status": cmd.get("status"), "threadedReply": cmd.get("threadedReply")},
                date_ref=n_date,
            )

    # 7. Duty switch / deletion audits
    switches = list(duty_switch_collection.find({
        "$or": [
            {"leaveId": {"$in": row_ids}},
            {"replacedEmployeeId": emp_id, "date": {"$in": dates}},
        ]
    }).sort("changedOn", 1))
    for sw in switches:
        add_event(
            sw.get("changedOn"),
            "Audit",
            sw.get("source") or sw.get("switchType") or "Duty Switch",
            actor=clean_id(sw.get("changedBy")),
            role="Admin / System",
            detail=f"{sw.get('employeeName') or sw.get('employeeId') or ''} · {sw.get('reason') or ''}",
            status=sw.get("direction") or "Updated",
            date_ref=str(sw.get("date") or ""),
        )

    # 8. Duty denials / exclusions
    denials = list(duty_denial_collection.find({"leaveId": {"$in": row_ids}}).sort("createdAt", 1))
    for dn in denials:
        add_event(
            dn.get("createdAt"),
            "Exclusion",
            f"Excluded / Denied: {dn.get('employeeName') or dn.get('employeeId')} ({dn.get('employeeId')})",
            actor=clean_id(dn.get("deniedBy")),
            role=str(dn.get("deniedByRole") or ""),
            detail=dn.get("reason") or "-",
            status=dn.get("status") or "Denied",
            date_ref=str(dn.get("date") or ""),
        )

    events.sort(key=lambda e: str(e.get("timestamp") or ""))
    return {
        "leaveId": leave_id,
        "employeeId": emp_id,
        "employeeName": leave.get("name") or emp_id,
        "dates": dates,
        "events": events,
    }
