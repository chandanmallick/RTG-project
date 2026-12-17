from datetime import datetime, timedelta

from bson import ObjectId
from fastapi import APIRouter, Depends, File, Form, HTTPException, Query, UploadFile
from fastapi.responses import FileResponse
from pymongo import UpdateOne

from crew_legacy.admin_logic.auth_utils import get_authenticated_user
from crew_legacy.admin_logic.notification_service import notify_all
from crew_legacy.api.admin_api import resolve_employee_organization
from crew_legacy.database.database_mongo import (
    employee_collection,
    employee_daily_collection,

    compensatory_off_collection,

    organization_shift_group_collection,
    organization_unit_collection,
    roster_group_collection,
    holiday_master_collection,
    training_nomination_history_collection,
    training_nominations_collection,
    training_master_collection,
    page_access_collection,
    leave_request_collection,
)


router = APIRouter()
PENDING_STATUSES = {"Nominated", "Pending Approval"}
TRAINING_HR_POOL_ID = "TRAINING_HR_POOL"


def can_edit_nomination(user: dict, record: dict) -> bool:
    if record.get("status") == "Updating" and record.get("mutationFailed"):
        record = {**record, "status": record.get("mutationPreviousStatus")}
    if record.get("workflowKind") == "Adjacent OFF" or record.get("historicalImport"):
        return False
    if record.get("status") not in {"Nominated", "Pending Approval", "Approved"}:
        return False
    actor = clean_id(user.get("employeeId") or user.get("userId"))
    if user.get("role") == "admin" or is_training_hr(user):
        return True
    employee = employee_collection.find_one({"$or": [
        {"employeeId": record.get("employeeId")}, {"userId": record.get("employeeId")},
    ]}) or {}
    # Owners may change their own pending request; approved changes need authority.
    if actor == clean_id(record.get("employeeId")):
        return record.get("status") in PENDING_STATUSES
    return bool(employee and can_nominate_target(user, employee))


def release_nomination_effects(record: dict):

    compensatory_off_collection.delete_many({

        "reference.type": "Training",

        "reference.nominationId": str(record.get("_id") or ""),

        "status": "Available",

    })

    """Restore only daily fields still linked to this nomination; never delete a duty."""
    nomination_id = str(record["_id"])
    for marker, original, fields in [
        ("trainingFinal", "trainingOriginalAssignment", ["trainingName", "replacementRequired"]),
        ("trainingAdjacentOff", "trainingAdjacentOffOriginalAssignment", []),
        ("trainingReplacement", "trainingReplacementPreviousAssignment",
         ["replacementDuty", "replacementFor", "replacementMode", "replacementCreatedDaily"]),
    ]:
        for daily in employee_daily_collection.find({f"{marker}.nominationId": nomination_id}):
            previous = daily.get(original) or {}
            values = {key: previous.get(key) for key in ("assignedDuty", "actualStatus", "groupName")}
            if "actualStatus" not in previous:
                values["actualStatus"] = previous.get("assignedDuty")
            # Keep identity/group on rows created for a training-only assignment.
            if not previous.get("groupName"):
                values.pop("groupName")
            employee_daily_collection.update_one(
                {"_id": daily["_id"], f"{marker}.nominationId": nomination_id},
                {"$set": {**values, "updatedOn": datetime.utcnow()},
                 "$unset": {field: "" for field in [marker, original, *fields]}},
            )
    employee_daily_collection.update_many(
        {"trainingNomination.nominationId": nomination_id},
        {"$unset": {"trainingNomination": ""}},
    )
    employee_daily_collection.update_many(
        {"actingSICFor.nominationId": nomination_id},
        {"$unset": {"isActingSIC": "", "actingSICFor": "", "actingSICGroup": ""}},
    )


def validate_nomination_change(record: dict, employee_id: str, dates: list[str]):
    nomination_id = str(record["_id"])
    for date in dates:
        leave = leave_request_collection.find_one({
            "employeeId": employee_id, "date": date,
            "finalStatus": {"$nin": ["Cancelled", "Rejected", "Withdrawn"]},
        })
        if leave:
            raise HTTPException(409, f"Employee has leave on {date}; resolve it before changing training")
        daily = employee_daily_collection.find_one({"employeeId": employee_id, "date": date}) or {}
        for field in ("trainingFinal", "trainingNomination", "trainingReplacement", "trainingAdjacentOff"):
            linked = (daily.get(field) or {}).get("nominationId")
            own_child = linked and training_nomination_history_collection.find_one({
                "_id": ObjectId(linked), "parentNominationId": nomination_id,
                "workflowKind": "Adjacent OFF",
            }) if linked and ObjectId.is_valid(linked) else None
            if linked and linked != nomination_id and not own_child:
                raise HTTPException(409, f"Employee has another training or coverage assignment on {date}")
        if daily.get("sportsFinal") or daily.get("sportsNomination") or daily.get("sportsName") or daily.get("replacementDuty") and not daily.get("trainingReplacement"):
            raise HTTPException(409, f"Employee has a conflicting assignment on {date}")
    overlapping = training_nomination_history_collection.find_one({
        "_id": {"$ne": record["_id"]}, "employeeId": employee_id,
        "workflowKind": {"$ne": "Adjacent OFF"},
        "status": {"$nin": ["Rejected", "Cancelled"]},
        "startDate": {"$lte": dates[-1]}, "endDate": {"$gte": dates[0]},
    })
    if overlapping:
        raise HTTPException(409, "The employee already has training during these dates")


def training_record_dates(record: dict) -> list:
    if not record:
        return []
    if record.get("workflowKind") == "Adjacent OFF":
        if record.get("selectedDates"):
            return list(record.get("selectedDates"))
        adjacent = record.get("adjacentOff") or {}
        st = record.get("startDate") or record.get("trainingDate")
        en = record.get("endDate") or record.get("trainingDate")
        dates = []
        try:
            if adjacent.get("before") and st:
                dates.append((datetime.strptime(st, "%Y-%m-%d") - timedelta(days=1)).strftime("%Y-%m-%d"))
            if adjacent.get("after") and en:
                dates.append((datetime.strptime(en, "%Y-%m-%d") + timedelta(days=1)).strftime("%Y-%m-%d"))
        except Exception:
            pass
        return dates
    st = record.get("startDate") or record.get("trainingDate")
    en = record.get("endDate") or record.get("trainingDate")
    return list(date_range(st, en)) if (st and en) else ([st] if st else [])


def has_training_permission(user: dict, permission: str) -> bool:
    actor_id = clean_id(user.get("employeeId") or user.get("userId"))
    if actor_id == "50041":
        return True
    access = page_access_collection.find_one(
        {"userId": actor_id}, {f"pages.crew_training.{permission}": 1}
    ) or {}
    return bool((((access.get("pages") or {}).get("crew_training") or {}).get(permission)))


def is_admin(user: dict) -> bool:
    if not user:
        return False
    actor = clean_id(user.get("employeeId") or user.get("userId"))
    return str(user.get("role") or "").lower() == "admin" or bool(user.get("isAdmin")) or actor in ["50041", "admin"]


def is_training_hr(user: dict) -> bool:
    return has_training_permission(user, "approve")


def can_manage_training(user: dict) -> bool:
    return is_admin(user) or has_training_permission(user, "write") or has_training_permission(user, "approve") or is_training_hr(user)


def hr_final_step():
    return {
        "employeeId": TRAINING_HR_POOL_ID,
        "name": "HR Training Team",
        "designation": "Authorized HR approver",
        "level": "HR Final Approval",
        "status": "Pending",
        "actedAt": None,
    }


def hr_only_recipient_ids() -> list[str]:
    """Return only HR Training approvers (no department or HR department) + Admin 50041."""
    raw_ids = [
        clean_id(item.get("userId"))
        for item in page_access_collection.find(
            {"pages.crew_training.approve": True}, {"userId": 1}
        )
        if clean_id(item.get("userId"))
    ]
    if not raw_ids:
        return ["50041"]
    hr_ids = []
    for emp in employee_collection.find(
        {"$or": [{"userId": {"$in": raw_ids}}, {"employeeId": {"$in": raw_ids}}]},
        {"userId": 1, "employeeId": 1, "department": 1},
    ):
        eid = clean_id(emp.get("userId") or emp.get("employeeId"))
        dept = str(emp.get("department") or "").strip().lower()
        if eid == "50041" or not dept or "hr" in dept or "human resource" in dept:
            hr_ids.append(eid)
    return list(dict.fromkeys([*hr_ids, "50041"]))


def approval_recipient_ids(step: dict | None):
    step_id = clean_id((step or {}).get("employeeId"))
    if step_id != TRAINING_HR_POOL_ID:
        return [step_id] if step_id else []
    return hr_only_recipient_ids()

# MongoDB creates a collection on first write. Creating these indexes at module
# startup also guarantees that a fresh installation has the nomination
# collection before the first user submits a record.
training_nomination_history_collection.create_index(
    [("employeeId", 1), ("startDate", 1), ("endDate", 1)],
    name="training_employee_period",
)
training_nomination_history_collection.create_index(
    [("status", 1), ("currentApproverId", 1), ("createdOn", -1)],
    name="training_pending_approval",
)
training_nomination_history_collection.create_index(
    [("trainingName", 1), ("startDate", 1)],
    name="training_program_period",
)


def clean_id(value) -> str:
    return str(value or "").strip()


def employee_id(value: dict | None) -> str:
    value = value or {}
    return clean_id(value.get("userId") or value.get("employeeId"))


def date_range(start_date: str, end_date: str):
    try:
        current = datetime.strptime(start_date, "%Y-%m-%d")
        end = datetime.strptime(end_date, "%Y-%m-%d")
    except (TypeError, ValueError) as exc:
        raise HTTPException(400, "Valid training start and end dates are required") from exc
    if end < current:
        raise HTTPException(400, "Training end date cannot be before its start date")
    if (end - current).days > 90:
        raise HTTPException(400, "A training nomination cannot exceed 90 days")
    while current <= end:
        yield current.strftime("%Y-%m-%d")
        current += timedelta(days=1)


def employee_snapshot(employee: dict | None):
    employee = employee or {}
    return {
        "employeeId": employee_id(employee),
        "name": employee.get("name"),
        "designation": employee.get("designation"),
    }


def financial_year_bounds(value: str):
    moment = datetime.strptime(value, "%Y-%m-%d")
    start_year = moment.year if moment.month >= 4 else moment.year - 1
    return f"{start_year}-04-01", f"{start_year + 1}-03-31"


def training_financial_year_summary(employee_id_value: str, reference_date: str) -> dict:
    """Approved training days and drill-down history for the relevant FY."""
    try:
        fy_start, fy_end = financial_year_bounds(reference_date)
    except (TypeError, ValueError):
        return {"days": 0, "history": []}
    history, total_days = [], 0
    records = training_nomination_history_collection.find(
        {
            "employeeId": clean_id(employee_id_value),
            "status": "Approved",
            "workflowKind": {"$ne": "Adjacent OFF"},
            "startDate": {"$lte": fy_end},
            "$or": [
                {"endDate": {"$gte": fy_start}},
                {"endDate": {"$exists": False}, "trainingDate": {"$gte": fy_start}},
            ],
        },
        {"trainingName": 1, "trainingLocation": 1, "startDate": 1, "endDate": 1, "trainingDate": 1},
    ).sort("startDate", -1)
    for item in records:
        start_value = item.get("startDate") or item.get("trainingDate")
        end_value = item.get("endDate") or start_value
        try:
            period_start = max(datetime.strptime(start_value, "%Y-%m-%d"), datetime.strptime(fy_start, "%Y-%m-%d"))
            period_end = min(datetime.strptime(end_value, "%Y-%m-%d"), datetime.strptime(fy_end, "%Y-%m-%d"))
            days = max(0, (period_end - period_start).days + 1)
        except (TypeError, ValueError):
            days = 0
        total_days += days
        history.append({
            "trainingName": item.get("trainingName") or "Training",
            "trainingLocation": item.get("trainingLocation") or "",
            "startDate": start_value,
            "endDate": end_value,
            "days": days,
        })
    return {"days": total_days, "history": history, "financialYear": f"{fy_start} to {fy_end}"}


def recipient_emails(employee_ids):
    ids = [clean_id(value) for value in dict.fromkeys(employee_ids or []) if clean_id(value)]
    if not ids:
        return []
    output, seen = [], set()
    for item in employee_collection.find({"$or": [{"userId": {"$in": ids}}, {"employeeId": {"$in": ids}}]}):
        value = clean_id(item.get("gmail") or item.get("email") or item.get("mailId"))
        if value and "@" in value and value.lower() not in seen:
            seen.add(value.lower())
            output.append(value)
    return output


def shift_group_context(emp_id: str):
    emp_id = clean_id(emp_id)
    if not emp_id:
        return {}
    group = roster_group_collection.find_one({
        "isActive": {"$ne": False},
        "$or": [
            {"members.employeeId": emp_id},
            {"members.userId": emp_id},
            {"shiftInCharge.employeeId": emp_id},
            {"shiftInCharge.userId": emp_id},
        ],
    }) or {}
    if not group:
        return {}
    sic_id = employee_id(group.get("shiftInCharge"))
    return {
        "groupName": str(group.get("groupName") or "").strip(),
        "sicEmployeeId": sic_id,
        "isGroupSIC": bool(sic_id and sic_id == emp_id),
        "isShiftEmployee": True,
    }


def shift_group_approval_steps(employee: dict):
    """Resolve SIC and organization heads from the employee's attached shift group."""
    emp_id = employee_id(employee)
    if not emp_id:
        return []
    groups = roster_group_collection.find({
        "isActive": {"$ne": False},
        "$or": [
            {"members.employeeId": emp_id},
            {"members.userId": emp_id},
            {"shiftInCharge.employeeId": emp_id},
            {"shiftInCharge.userId": emp_id},
        ],
    }).sort("_id", -1)
    for group in groups:
        group_name = str(group.get("groupName") or "").strip()
        mapping = organization_shift_group_collection.find_one({"groupName": group_name})
        if not mapping:
            continue
        steps = []
        sic = group.get("shiftInCharge") or {}
        sic_id = employee_id(sic)
        if sic_id and sic_id != emp_id:
            steps.append((sic_id, "Shift In-Charge"))

        raw_unit_id = mapping.get("organizationUnitId")
        if isinstance(raw_unit_id, ObjectId):
            unit = organization_unit_collection.find_one({"_id": raw_unit_id})
        elif ObjectId.is_valid(str(raw_unit_id or "")):
            unit = organization_unit_collection.find_one({"_id": ObjectId(str(raw_unit_id))})
        else:
            unit = None
        visited = set()
        while unit and str(unit["_id"]) not in visited:
            visited.add(str(unit["_id"]))
            unit_type = str(unit.get("unitType") or "Organization Unit").title()
            for head_id in unit.get("headEmployeeIds") or []:
                head_id = clean_id(head_id)
                if head_id and head_id != emp_id:
                    steps.append((head_id, f"{unit_type} Head"))
            parent_id = unit.get("parentId")
            unit = (
                organization_unit_collection.find_one({"_id": parent_id})
                if isinstance(parent_id, ObjectId)
                else organization_unit_collection.find_one({"_id": ObjectId(str(parent_id))})
                if ObjectId.is_valid(str(parent_id or ""))
                else None
            )
        deduplicated = []
        seen = set()
        for approver_id, level in steps:
            if approver_id not in seen:
                seen.add(approver_id)
                deduplicated.append((approver_id, level))
        if deduplicated:
            return deduplicated
    return []


def approval_chain(employee: dict):
    shift_steps = shift_group_approval_steps(employee)
    if shift_steps:
        approver_ids = [value for value, _level in shift_steps]
        level_by_id = {value: level for value, level in shift_steps}
    else:
        resolved = resolve_employee_organization(
            employee.get("manualFunctionIds", employee.get("functionIds")),
            employee_id(employee),
        )
        approver_ids = (
            list(resolved.get("reportingOfficerIds") or [])
            + [resolved.get("intermediaryReportingId"), resolved.get("hodId")]
        )
        approver_ids = [
            value for value in dict.fromkeys(clean_id(value) for value in approver_ids)
            if value and value != employee_id(employee)
        ]
        level_by_id = {}
    approvers = {
        employee_id(item): item
        for item in employee_collection.find(
            {
                "$or": [
                    {"userId": {"$in": approver_ids}},
                    {"employeeId": {"$in": approver_ids}},
                ]
            },
            {"userId": 1, "employeeId": 1, "name": 1, "designation": 1},
        )
    }
    chain = []
    for index, approver_id in enumerate(approver_ids):
        approver = approvers.get(approver_id, {})
        is_last = index == len(approver_ids) - 1
        chain.append({
            "employeeId": approver_id,
            "name": approver.get("name") or approver_id,
            "designation": approver.get("designation"),
            "level": level_by_id.get(approver_id)
            or ("HOD" if is_last else ("Reporting Officer" if index == 0 else "Intermediary Approver")),
            "status": "Pending",
            "actedAt": None,
        })
    return chain


def can_nominate_target(user: dict, candidate: dict) -> bool:
    """Limit delegated nomination power to the actor's reporting department."""
    actor_id = clean_id(user.get("employeeId") or user.get("userId"))
    candidate_id = employee_id(candidate)
    if not actor_id or not candidate_id:
        return False
    if actor_id == candidate_id:
        return True
    if user.get("role") == "admin" or is_training_hr(user):
        return True
    candidate_authorities = [
        clean_id(step.get("employeeId"))
        for step in approval_chain(candidate)
        if clean_id(step.get("employeeId"))
    ]
    if actor_id in candidate_authorities:
        return True
    if not has_training_permission(user, "write"):
        return False
    actor = employee_collection.find_one({
        "$or": [{"userId": actor_id}, {"employeeId": actor_id}],
    }) or {}
    actor_authorities = [
        clean_id(step.get("employeeId"))
        for step in approval_chain(actor)
        if clean_id(step.get("employeeId"))
    ]
    return bool(
        candidate_authorities
        and actor_authorities
        and candidate_authorities[-1] == actor_authorities[-1]
    )


def subordinate_employees(actor_id: str):
    actor_id = clean_id(actor_id)
    if not actor_id:
        return []
    employees = employee_collection.find({
        "$and": [
            {"$or": [{"isActive": {"$exists": False}}, {"isActive": True}]},
            {"$or": [
                {"userId": {"$exists": True, "$nin": [None, ""]}},
                {"employeeId": {"$exists": True, "$nin": [None, ""]}},
            ]},
        ]
    })
    output = []
    for candidate in employees:
        candidate_id = employee_id(candidate)
        if candidate_id == actor_id:
            continue
        authority_ids = [clean_id(step.get("employeeId")) for step in approval_chain(candidate)]
        if actor_id in authority_ids:
            output.append(candidate)
    return output


def serialize_nomination(
    record: dict,
    actor_id: str | None = None,
    is_admin: bool = False,
    is_hr: bool = False,
):
    chain = record.get("approvalChain") or []
    current_index = int(record.get("currentApprovalIndex") or 0)
    current = chain[current_index] if current_index < len(chain) else None
    group_context = {
        "groupName": record.get("groupName"),
        "isGroupSIC": bool(record.get("isGroupSIC")),
        "isShiftEmployee": bool(record.get("isShiftEmployee") or record.get("employeeType") == "Shift"),
    }
    if not group_context["groupName"]:
        group_context = {**group_context, **shift_group_context(record.get("employeeId"))}
    training_summary = training_financial_year_summary(
        record.get("employeeId"), record.get("startDate") or record.get("trainingDate")
    )
    from crew_legacy.api.replacement import OFF_DUTIES, normalized_duty
    date_duties = {}
    for d in training_record_dates(record):
        d_rec = employee_daily_collection.find_one({"employeeId": record.get("employeeId"), "date": d}) or {}
        orig = d_rec.get("trainingOriginalAssignment") or d_rec.get("trainingAdjacentOffOriginalAssignment") or {}
        duty_val = orig.get("assignedDuty") or d_rec.get("dutyAsPerLogbook") or d_rec.get("assignedDuty") or "General"
        date_duties[d] = duty_val
    return {
        "dateDuties": date_duties,
        "id": str(record["_id"]),
        "workflowKind": record.get("workflowKind") or "Training",
        "requestType": record.get("requestType") or "Assigned",
        "nominatedBy": record.get("nominatedBy"),
        "parentNominationId": clean_id(record.get("parentNominationId")),
        "trainingName": record.get("trainingName"),
        "trainingLocation": record.get("trainingLocation"),
        "trainingDate": record.get("trainingDate") or record.get("startDate"),
        "startDate": record.get("startDate") or record.get("trainingDate"),
        "endDate": record.get("endDate") or record.get("trainingDate"),
        "trainingDays": record.get("trainingDays"),
        "employeeId": record.get("employeeId"),
        "employeeName": record.get("employeeName"),
        "employeeDesignation": record.get("employeeDesignation"),
        "employeeType": record.get("employeeType"),
        "groupName": group_context.get("groupName"),
        "isShiftEmployee": bool(group_context.get("isShiftEmployee")),
        "isGroupSIC": bool(group_context.get("isGroupSIC")),
        "replacementRequired": bool(record.get("replacementRequired")),
        "replacementRequiredDates": record.get("replacementRequiredDates") or [],
        "dates": training_record_dates(record),
        "replacementEmployee": record.get("replacementEmployee"),
        "actingSICEmployee": record.get("actingSICEmployee"),
        "adjacentOff": record.get("adjacentOff") or {"before": False, "after": False},
        "replacementDecisionHistory": record.get("replacementDecisionHistory") or [],
        "status": record.get("status"),
        "approvalChain": chain,
        "financialYearTrainingDays": training_summary["days"],
        "financialYearTrainingHistory": training_summary["history"],
        "financialYear": record.get("financialYear") or training_summary.get("financialYear"),
        "historicalImport": bool(record.get("historicalImport")),
        "approvalProgress": f"{sum(1 for item in chain if item.get('status') == 'Approved')}/{len(chain)}",
        "currentApproverId": current.get("employeeId") if current else None,
        "currentApproverName": current.get("name") if current else None,
        "currentApproverLevel": current.get("level") if current else None,
        "isHRFinalApproval": bool(current and current.get("employeeId") == TRAINING_HR_POOL_ID),
        "canApprove": bool(
            record.get("status") in PENDING_STATUSES
            and (
                is_admin
                or (current and current.get("employeeId") == actor_id)
                or (is_hr and current and current.get("employeeId") == TRAINING_HR_POOL_ID)
            )
        ),
        "revision": record.get("revision", 0),
        "changeHistory": record.get("changeHistory") or [],
        "createdOn": record.get("createdOn"),
        "approvedOn": record.get("approvedOn"),
    }


def finalize_daily_records(record: dict, target_dates: list[str] | None = None):
    employee = employee_collection.find_one({
        "$or": [
            {"userId": record.get("employeeId")},
            {"employeeId": record.get("employeeId")},
        ]
    }) or {}
    operations = []
    replacement = record.get("replacementEmployee") or {}
    acting_sic = record.get("actingSICEmployee") or {}
    replacement_id = clean_id(replacement.get("employeeId"))
    acting_sic_id = clean_id(acting_sic.get("employeeId"))
    training_dates = [] if record.get("workflowKind") == "Adjacent OFF" else date_range(
        record.get("startDate") or record.get("trainingDate"),
        record.get("endDate") or record.get("trainingDate"),
    )
    if target_dates:
        target_set = {str(d).strip() for d in target_dates if str(d).strip()}
        training_dates = [d for d in training_dates if d in target_set]
    for date in training_dates:
        date_replacement = (record.get("replacementByDate") or {}).get(date) or replacement
        date_replacement_id = clean_id(date_replacement.get("employeeId"))
        trainee_daily = employee_daily_collection.find_one({
            "employeeId": record.get("employeeId"),
            "date": date,
        }) or {}
        original_assignment = trainee_daily.get("trainingOriginalAssignment") or {
            "actualStatus": trainee_daily.get("actualStatus"),
            "assignedDuty": trainee_daily.get("assignedDuty"),
            "groupName": trainee_daily.get("groupName"),
        }
        original_duty = original_assignment.get("assignedDuty")
        group_name = original_assignment.get("groupName") or record.get("groupName")
        from crew_legacy.api.replacement import OFF_DUTIES, normalized_duty
        norm_orig = normalized_duty(original_duty)
        is_off_day = norm_orig in OFF_DUTIES or norm_orig in ["OFF", "REST", "WO", "W-OFF", "W_OFF", "WEEKLY OFF", "WEEKLY_OFF", "C-OFF", "COMP-OFF", "NONE", ""] or not original_duty
        if is_off_day:

            date_rep_required = False

            # Rule 8: Shift Group Person attending Training on rostered OFF day -> grant C-OFF

            emp_id_str = str(record.get("employeeId") or "").strip()

            if emp_id_str and norm_orig in OFF_DUTIES and shift_group_context(emp_id_str):

                from crew_legacy.api.replacement import calculate_expiry, employee_id_filter

                existing_co = compensatory_off_collection.find_one({

                    "employeeId": employee_id_filter(emp_id_str),

                    "earnedDate": date,

                    "status": {"$in": ["Available", "Reserved", "Used"]},

                })

                if not existing_co:

                    compensatory_off_collection.insert_one({

                        "employeeId": emp_id_str,

                        "employeeName": record.get("employeeName") or employee.get("name"),

                        "designation": record.get("employeeDesignation") or employee.get("designation"),

                        "earnedDate": date,

                        "expiryDate": calculate_expiry(date),

                        "status": "Available",

                        "reason": f"Training on rostered OFF day ({record.get('trainingName') or 'Training'})",

                        "dutyType": str(employee.get("dutyType") or "Shift"),

                        "reference": {

                            "type": "Training",

                            "nominationId": str(record["_id"]),

                            "trainingName": record.get("trainingName"),

                            "groupName": group_name,

                        },

                        "createdOn": datetime.utcnow(),

                    })

        else:
            rep_dates = set(record.get("replacementRequiredDates") or [])
            has_date_rep = bool(((record.get("replacementByDate") or {}).get(date) or {}).get("employeeId"))
            if rep_dates:
                date_rep_required = (date in rep_dates) or has_date_rep
            else:
                date_rep_required = bool(record.get("replacementRequired")) or has_date_rep
        operations.append(UpdateOne(
            {"employeeId": record.get("employeeId"), "date": date},
            {
                "$set": {
                    "assignedDuty": "Training",
                    "actualStatus": "Training",
                    "trainingName": record.get("trainingName"),
                    "replacementRequired": date_rep_required,
                    "trainingFinal": {
                        "trainingName": record.get("trainingName"),
                        "status": "Approved",
                        "nominationId": str(record["_id"]),
                        "replacementRequired": date_rep_required,
                    },
                    "trainingOriginalAssignment": original_assignment,
                    "updatedOn": datetime.utcnow(),
                },
                "$unset": {"trainingNomination": ""},
                "$setOnInsert": {
                    "employeeId": record.get("employeeId"),
                    "name": record.get("employeeName") or employee.get("name"),
                    "designation": record.get("employeeDesignation") or employee.get("designation"),
                    "date": date,
                    "year": int(date[:4]),
                    "month": int(date[5:7]),
                    "groupName": "Other Employees",
                    "flag": "Training",
                    "createdOn": datetime.utcnow(),
                },
            },
            upsert=True,
        ))
        if is_off_day and date_replacement_id:
            # Trainee is OFF on this date -> NEVER assign a replacement for an OFF day! Clean up if any exists
            employee_daily_collection.delete_one({
                "employeeId": date_replacement_id,
                "date": date,
                "replacementDuty": True,
                "assignedDuty": "OFF",
            })
        if date_rep_required and date_replacement_id and not is_off_day:
            replacement_daily = employee_daily_collection.find_one({
                "employeeId": date_replacement_id,
                "date": date,
            }) or {}
            previous_replacement_assignment = (
                replacement_daily.get("trainingReplacementPreviousAssignment")
                if (replacement_daily.get("trainingReplacement") or {}).get("nominationId") == str(record["_id"])
                else {
                    "assignedDuty": replacement_daily.get("assignedDuty"),
                    "groupName": replacement_daily.get("groupName"),
                }
            )
            duty_override = (record.get("replacementAssignedDutyByDate") or {}).get(date) or original_duty
            operations.append(UpdateOne(
                {"employeeId": date_replacement_id, "date": date},
                {
                    "$set": {
                        "assignedDuty": duty_override,
                        "actualStatus": duty_override,
                        "groupName": group_name,
                        "replacementDuty": True,
                        "replacementMode": record.get("replacementMode") or "normal",
                        "replacementFor": {
                            "employeeId": record.get("employeeId"),
                            "name": record.get("employeeName"),
                            "reason": "Training",
                        },
                        "trainingReplacement": {
                            "nominationId": str(record["_id"]),
                            "trainingName": record.get("trainingName"),
                            "traineeEmployeeId": record.get("employeeId"),
                        },
                        "replacementCreatedDaily": not bool(replacement_daily),
                        "trainingReplacementPreviousAssignment": previous_replacement_assignment,
                        "updatedOn": datetime.utcnow(),
                    },
                    "$setOnInsert": {
                        "employeeId": date_replacement_id,
                        "name": date_replacement.get("name"),
                        "designation": date_replacement.get("designation"),
                        "date": date,
                        "year": int(date[:4]),
                        "month": int(date[5:7]),
                        "flag": "Training Replacement",
                        "createdOn": datetime.utcnow(),
                    },
                },
                upsert=True,
            ))
        if record.get("isGroupSIC") and acting_sic_id:
            acting_employee = acting_sic
            operations.append(UpdateOne(
                {"employeeId": acting_sic_id, "date": date},
                {
                    "$set": {
                        "isActingSIC": True,
                        "actingSICFor": {
                            "employeeId": record.get("employeeId"),
                            "name": record.get("employeeName"),
                            "nominationId": str(record["_id"]),
                        },
                        "actingSICGroup": group_name,
                        "updatedOn": datetime.utcnow(),
                    },
                    "$setOnInsert": {
                        "employeeId": acting_sic_id,
                        "name": acting_employee.get("name"),
                        "designation": acting_employee.get("designation"),
                        "date": date,
                        "year": int(date[:4]),
                        "month": int(date[5:7]),
                        "groupName": group_name,
                        "flag": "Acting SIC",
                        "createdOn": datetime.utcnow(),
                    },
                },
                upsert=True,
            ))
    if operations:
        employee_daily_collection.bulk_write(operations)

    # USER REQUIREMENT: When replacement is assigned for training, insert duty notification so reporting officer can review/deny
    if replacement_id:
        from crew_legacy.api.replacement import controlling_officer_ids, duty_notification_collection
        from zoneinfo import ZoneInfo
        for d in training_dates:
            d_rec = employee_daily_collection.find_one({"employeeId": replacement_id, "date": d}) or {}
            if d_rec.get("replacementDuty") and d_rec.get("assignedDuty") not in ["OFF", "REST", "WO", "W-OFF", "W_OFF", "WEEKLY OFF", "WEEKLY_OFF", "C-OFF", "COMP-OFF", "NONE", ""]:
                ctrl_ids = controlling_officer_ids(replacement_id, d, group_name)
                existing_n = duty_notification_collection.find_one({
                    "employeeId": replacement_id,
                    "date": d,
                    "assignedDuty": d_rec.get("assignedDuty"),
                    "status": {"$in": ["Pending", "Accepted"]},
                })
                if not existing_n:
                    try:
                        cutoff = datetime.strptime(f"{d} 16:00:00", "%Y-%m-%d %H:%M:%S").replace(tzinfo=ZoneInfo("Asia/Kolkata")).astimezone(ZoneInfo("UTC")).replace(tzinfo=None)
                    except Exception:
                        cutoff = datetime.strptime(f"{d} 10:30:00", "%Y-%m-%d %H:%M:%S")
                    duty_notification_collection.insert_one({
                        "employeeId": replacement_id,
                        "employeeName": replacement.get("name"),
                        "assignedBy": clean_id(record.get("nominatedBy") or "ADMIN"),
                        "controllerIds": ctrl_ids,
                        "leaveId": str(record["_id"]),
                        "date": d,
                        "groupName": group_name,
                        "assignedDuty": d_rec.get("assignedDuty"),
                        "assignmentMode": record.get("replacementMode") or "normal",
                        "status": "Pending",
                        "decision": None,
                        "autoAccepted": False,
                        "reason": None,
                        "source": "Training",
                        "cutoffTime": cutoff,
                        "createdAt": datetime.utcnow(),
                        "decisionHistory": [],
                    })

    adjacent_off = record.get("adjacentOff") or {}
    boundary_dates = []
    if adjacent_off.get("before"):
        boundary_dates.append((datetime.strptime(record.get("startDate"), "%Y-%m-%d") - timedelta(days=1)).strftime("%Y-%m-%d"))
    if adjacent_off.get("after"):
        boundary_dates.append((datetime.strptime(record.get("endDate"), "%Y-%m-%d") + timedelta(days=1)).strftime("%Y-%m-%d"))
    
    rep_dates = set(record.get("replacementRequiredDates") or [])
    is_adj_workflow = record.get("workflowKind") == "Adjacent OFF"
    group_name = record.get("groupName") or shift_group_context(record.get("employeeId")).get("groupName") or "Other Employees"

    for off_date in boundary_dates:
        current = employee_daily_collection.find_one({"employeeId": record.get("employeeId"), "date": off_date}) or {}
        orig_assignment = current.get("trainingAdjacentOffOriginalAssignment") or {
            "assignedDuty": current.get("assignedDuty"),
            "actualStatus": current.get("actualStatus"),
            "groupName": current.get("groupName"),
        }
        date_replacement = (record.get("replacementByDate") or {}).get(off_date) or replacement
        date_replacement_id = clean_id(date_replacement.get("employeeId"))
        has_date_rep = bool(date_replacement_id)
        if rep_dates:
            date_rep_required = (off_date in rep_dates) or has_date_rep
        else:
            date_rep_required = bool(record.get("replacementRequired")) or has_date_rep
        employee_daily_collection.update_one(
            {"employeeId": record.get("employeeId"), "date": off_date},
            {
                "$set": {
                    "assignedDuty": "OFF",
                    "actualStatus": "OFF",
                    "trainingAdjacentOff": {
                        "nominationId": str(record["_id"]),
                        "trainingName": record.get("trainingName"),
                        "status": "Approved",
                    },
                    "trainingAdjacentOffOriginalAssignment": orig_assignment,
                    "replacementRequired": date_rep_required,
                    "updatedOn": datetime.utcnow(),
                },
                "$setOnInsert": {
                    "employeeId": record.get("employeeId"), "name": record.get("employeeName"),
                    "designation": record.get("employeeDesignation"), "date": off_date,
                    "year": int(off_date[:4]), "month": int(off_date[5:7]),
                    "groupName": group_name, "createdOn": datetime.utcnow(),
                },
            },
            upsert=True,
        )

        if is_adj_workflow and date_rep_required and date_replacement_id:
            rep_daily = employee_daily_collection.find_one({
                "employeeId": date_replacement_id,
                "date": off_date,
            }) or {}
            prev_rep_assignment = (
                rep_daily.get("trainingReplacementPreviousAssignment")
                if (rep_daily.get("trainingReplacement") or {}).get("nominationId") == str(record["_id"])
                else {
                    "assignedDuty": rep_daily.get("assignedDuty"),
                    "groupName": rep_daily.get("groupName"),
                }
            )
            duty_override = (record.get("replacementAssignedDutyByDate") or {}).get(off_date)
            orig_duty = duty_override or (
                (orig_assignment.get("assignedDuty") or "G")
                if orig_assignment.get("assignedDuty") not in ["OFF", "TR", "S"]
                else "G"
            )
            employee_daily_collection.update_one(
                {"employeeId": date_replacement_id, "date": off_date},
                {
                    "$set": {
                        "assignedDuty": orig_duty,
                        "actualStatus": orig_duty,
                        "groupName": group_name,
                        "replacementDuty": True,
                        "replacementMode": record.get("replacementMode") or "normal",
                        "replacementFor": {
                            "employeeId": record.get("employeeId"),
                            "name": record.get("employeeName"),
                            "reason": "Training Travel OFF",
                        },
                        "trainingReplacement": {
                            "nominationId": str(record["_id"]),
                            "trainingName": record.get("trainingName"),
                            "traineeEmployeeId": record.get("employeeId"),
                            "isAdjacentOff": True,
                        },
                        "replacementCreatedDaily": not bool(rep_daily),
                        "trainingReplacementPreviousAssignment": prev_rep_assignment,
                        "updatedOn": datetime.utcnow(),
                    },
                    "$setOnInsert": {
                        "employeeId": date_replacement_id,
                        "name": date_replacement.get("name"),
                        "designation": date_replacement.get("designation"),
                        "date": off_date,
                        "year": int(off_date[:4]),
                        "month": int(off_date[5:7]),
                        "flag": "Training Replacement",
                        "createdOn": datetime.utcnow(),
                    },
                },
                upsert=True,
            )


def release_training_replacement(
    record: dict,
    replacement: dict | None = None,
    target_dates: list[str] | None = None,
):
    """Restore a prior training replacement's roster entries before reassignment."""
    replacement = replacement or record.get("replacementEmployee") or {}
    replacement_id = clean_id(replacement.get("employeeId"))
    if not replacement_id:
        return
    nomination_id = str(record.get("_id") or "")
    dates_to_release = training_record_dates(record)
    if target_dates:
        target_set = {str(d).strip() for d in target_dates if str(d).strip()}
        dates_to_release = [d for d in dates_to_release if d in target_set]
    for date in dates_to_release:
        daily = employee_daily_collection.find_one({
            "employeeId": replacement_id,
            "date": date,
            "trainingReplacement.nominationId": nomination_id,
        })
        if not daily:
            continue
        previous = daily.get("trainingReplacementPreviousAssignment") or {}
        if daily.get("replacementCreatedDaily") and not previous.get("assignedDuty"):
            employee_daily_collection.delete_one({"_id": daily["_id"]})
            continue
        set_values = {
            "assignedDuty": previous.get("assignedDuty"),
            "actualStatus": previous.get("assignedDuty"),
            "groupName": previous.get("groupName"),
            "updatedOn": datetime.utcnow(),
        }
        employee_daily_collection.update_one(
            {"_id": daily["_id"]},
            {
                "$set": set_values,
                "$unset": {
                    "replacementDuty": "",
                    "replacementMode": "",
                    "replacementFor": "",
                    "trainingReplacement": "",
                    "trainingReplacementPreviousAssignment": "",
                    "replacementCreatedDaily": "",
                },
            },
        )

@router.get("/calendar/{startDate}/{endDate}")
def get_training_calendar(
    startDate: str,
    endDate: str,
    user=Depends(get_authenticated_user),
):
    dates = list(date_range(startDate, endDate))
    window_start = (
        datetime.strptime(dates[0], "%Y-%m-%d") - timedelta(days=1)
    ).strftime("%Y-%m-%d")
    window_end = (
        datetime.strptime(dates[-1], "%Y-%m-%d") + timedelta(days=1)
    ).strftime("%Y-%m-%d")
    holiday_map = {
        item.get("date"): item.get("holidayName") or "Holiday"
        for item in holiday_master_collection.find({
            "date": {"$gte": window_start, "$lte": window_end},
            "status": {"$not": {"$regex": "^(inactive|deleted)$", "$options": "i"}},
        }, {"date": 1, "holidayName": 1})
        if item.get("date")
    }

    records = list(employee_daily_collection.find({
        "date": {"$gte": window_start, "$lte": window_end},
        "employeeId": {"$exists": True, "$nin": [None, ""]},
    }))
    employees = list(employee_collection.find(
        {
            "$and": [
                {"$or": [{"isActive": {"$exists": False}}, {"isActive": True}]},
                {"$or": [
                    {"userId": {"$exists": True, "$nin": [None, ""]}},
                    {"employeeId": {"$exists": True, "$nin": [None, ""]}},
                ]},
            ]
        },
        {
            "userId": 1, "employeeId": 1, "name": 1, "designation": 1,
            "department": 1, "vertical": 1, "verticals": 1,
            "manualFunctionIds": 1, "functionIds": 1,
        },
    ))
    employees = [item for item in employees if can_nominate_target(user, item)]
    employee_map = {employee_id(item): item for item in employees if employee_id(item)}
    training_lines_by_employee = {}
    for nomination in training_nomination_history_collection.find(
        {
            "workflowKind": {"$ne": "Adjacent OFF"},
            "status": {"$nin": ["Rejected", "Cancelled"]},
            "startDate": {"$lte": window_end},
            "$or": [
                {"endDate": {"$gte": window_start}},
                {"endDate": {"$exists": False}, "trainingDate": {"$gte": window_start, "$lte": window_end}},
            ],
        },
        {"employeeId": 1, "trainingName": 1, "startDate": 1, "endDate": 1, "trainingDate": 1, "status": 1, "historicalImport": 1, "workflowKind": 1},
    ):
        emp_key = clean_id(nomination.get("employeeId"))
        period_start = nomination.get("startDate") or nomination.get("trainingDate")
        period_end = nomination.get("endDate") or period_start
        if not emp_key or not period_start or not period_end:
            continue
        line = {
            "id": str(nomination["_id"]),
            "trainingName": nomination.get("trainingName") or "Training",
            "startDate": period_start,
            "endDate": period_end,
            "status": nomination.get("status"),
            "canEdit": can_edit_nomination(user, nomination),
        }
        for duty_date in date_range(max(period_start, window_start), min(period_end, window_end)):
            training_lines_by_employee.setdefault(emp_key, {}).setdefault(duty_date, []).append(line)
    fy_start, fy_end = financial_year_bounds(startDate)
    training_days = {}
    for item in training_nomination_history_collection.find(
        {
            "status": "Approved",
            "startDate": {"$lte": fy_end},
            "workflowKind": {"$ne": "Adjacent OFF"},
            "$or": [
                {"endDate": {"$gte": fy_start}},
                {"endDate": {"$exists": False}, "trainingDate": {"$gte": fy_start}},
            ],
        },
        {"employeeId": 1, "startDate": 1, "endDate": 1},
    ):
        try:
            period_start = max(
                datetime.strptime(item.get("startDate"), "%Y-%m-%d"),
                datetime.strptime(fy_start, "%Y-%m-%d"),
            )
            period_end = min(
                datetime.strptime(item.get("endDate") or item.get("startDate"), "%Y-%m-%d"),
                datetime.strptime(fy_end, "%Y-%m-%d"),
            )
            days = (period_end - period_start).days + 1
        except (TypeError, ValueError):
            days = 0
        emp_key = clean_id(item.get("employeeId"))
        training_days[emp_key] = training_days.get(emp_key, 0) + max(0, days)

    active_shift_ids = set()
    for group in roster_group_collection.find(
        {"isActive": True},
        {"members": 1, "shiftInCharge": 1},
    ):
        for member in group.get("members") or []:
            if employee_id(member):
                active_shift_ids.add(employee_id(member))
        if employee_id(group.get("shiftInCharge")):
            active_shift_ids.add(employee_id(group.get("shiftInCharge")))

    grouped = {}
    non_shift_duties = {}
    seen = set()
    for record in records:
        emp_id = clean_id(record.get("employeeId"))
        if not emp_id or emp_id not in employee_map:
            continue
        if emp_id not in active_shift_ids:
            non_shift_duties.setdefault(emp_id, {})[record.get("date")] = {
                "shift": record.get("assignedDuty"),
                "isHoliday": bool(record.get("date") in holiday_map or str(record.get("isHoliday") or "").upper() == "Y"),
                "holidayName": holiday_map.get(record.get("date")) or record.get("holidayName"),
                "leaveStatus": record.get("leaveStatus"),
                "leaveType": record.get("leaveType"),
                "trainingName": record.get("trainingName"),
                "trainingStatus": (record.get("trainingFinal") or {}).get("status")
                or (record.get("trainingNomination") or {}).get("status"),
            }
            continue
        group_name = record.get("groupName") or "Shift Employees"
        employee = employee_map.get(emp_id, {})
        group_people = grouped.setdefault(group_name, {})
        person = group_people.setdefault(emp_id, {
            "employeeId": emp_id,
            "name": record.get("name") or employee.get("name") or emp_id,
            "designation": record.get("designation") or employee.get("designation"),
            "organization": employee.get("department") or employee.get("vertical"),
            "employeeType": "Shift",
            "financialYearTrainingDays": training_days.get(emp_id, 0),
            "duties": {},
        })
        person["duties"][record.get("date")] = {
            "shift": record.get("assignedDuty"),
            "isHoliday": bool(record.get("date") in holiday_map or str(record.get("isHoliday") or "").upper() == "Y"),
            "holidayName": holiday_map.get(record.get("date")) or record.get("holidayName"),
            "leaveStatus": record.get("leaveStatus"),
            "leaveType": record.get("leaveType"),
            "trainingName": record.get("trainingName"),
            "trainingStatus": (record.get("trainingFinal") or {}).get("status")
            or (record.get("trainingNomination") or {}).get("status"),
            "trainingLines": training_lines_by_employee.get(emp_id, {}).get(record.get("date"), []),
        }
        seen.add(emp_id)

    # Non-shift employees do not normally have employee_daily records. Include
    # them from Employee Master so they can still be nominated for training.
    for emp_id, employee in employee_map.items():
        if emp_id in active_shift_ids:
            continue
        verticals = employee.get("verticals") or []
        organization = (
            employee.get("department")
            or employee.get("vertical")
            or (verticals[0] if isinstance(verticals, list) and verticals else None)
            or "General"
        )
        group_name = f"Other Employees - {organization}"
        grouped.setdefault(group_name, {})[emp_id] = {
            "employeeId": emp_id,
            "name": employee.get("name") or emp_id,
            "designation": employee.get("designation"),
            "organization": organization,
            "employeeType": "Non-shift",
            "financialYearTrainingDays": training_days.get(emp_id, 0),
            "duties": non_shift_duties.get(emp_id, {}),
        }

    for people in grouped.values():
        for person in people.values():
            for holiday_date, holiday_name in holiday_map.items():
                duty = person["duties"].setdefault(holiday_date, {
                    "shift": "Holiday" if person.get("employeeType") == "Non-shift" else "-",
                })
                duty["isHoliday"] = True
                duty["holidayName"] = holiday_name
            for duty_date, lines in training_lines_by_employee.get(person["employeeId"], {}).items():
                duty = person["duties"].setdefault(duty_date, {"shift": "-"})
                duty["trainingLines"] = lines

    return {
        group_name: sorted(people.values(), key=lambda item: (item.get("name") or "").lower())
        for group_name, people in sorted(grouped.items())
    }


@router.get("/eligible/{date}/{group}")
def get_eligible_employees(date: str, group: str):
    records = list(employee_daily_collection.find({"date": date, "groupName": group}))
    return [{
        "employeeId": record.get("employeeId"),
        "name": record.get("name"),
        "designation": record.get("designation"),
        "shift": record.get("assignedDuty"),
        "leaveStatus": record.get("leaveStatus"),
        "trainingNomination": record.get("trainingNomination"),
        "trainingFinal": record.get("trainingFinal"),
    } for record in records]


@router.get("/delegation")
def get_training_delegation_candidates(user=Depends(get_authenticated_user)):
    actor_id = clean_id(user.get("employeeId"))
    subordinate_rows = subordinate_employees(actor_id)
    if not subordinate_rows and user.get("role") != "admin":
        raise HTTPException(403, "Only a mapped reporting authority can delegate nomination power")
    rows = []
    for employee in subordinate_rows:
        target_id = employee_id(employee)
        access = page_access_collection.find_one(
            {"userId": target_id},
            {"pages.crew_training.write": 1, "trainingDelegation": 1},
        ) or {}
        delegation = access.get("trainingDelegation") or {}
        rows.append({
            "employeeId": target_id,
            "name": employee.get("name") or target_id,
            "designation": employee.get("designation"),
            "delegated": bool(delegation.get("active") and delegation.get("delegatedBy") == actor_id),
            "hasNominationWrite": bool((((access.get("pages") or {}).get("crew_training") or {}).get("write"))),
        })
    return sorted(rows, key=lambda item: (item.get("name") or "").lower())


@router.post("/delegation")
def update_training_delegation(data: dict, user=Depends(get_authenticated_user)):
    actor_id = clean_id(user.get("employeeId"))
    target_id = clean_id(data.get("employeeId"))
    enabled = bool(data.get("enabled"))
    subordinate_rows = subordinate_employees(actor_id)
    if not subordinate_rows and user.get("role") != "admin":
        raise HTTPException(403, "Only a mapped reporting authority can delegate nomination power")
    target = employee_collection.find_one({
        "$or": [{"userId": target_id}, {"employeeId": target_id}],
    }) or {}
    if not target_id or not target:
        raise HTTPException(404, "Delegated employee was not found")
    if user.get("role") != "admin" and target_id not in {
        employee_id(item) for item in subordinate_rows
    }:
        raise HTTPException(403, "Delegation is limited to your own subordinates")
    existing = page_access_collection.find_one({"userId": target_id}) or {}
    delegation = existing.get("trainingDelegation") or {}
    if not enabled and user.get("role") != "admin" and delegation.get("delegatedBy") != actor_id:
        raise HTTPException(403, "Only the delegating authority may withdraw this delegation")
    previous_write = bool(
        delegation.get("previousWrite")
        if delegation.get("active")
        else (((existing.get("pages") or {}).get("crew_training") or {}).get("write"))
    )
    now = datetime.utcnow()
    page_access_collection.update_one(
        {"userId": target_id},
        {"$set": {
            "pages.crew_training.view": True,
            "pages.crew_training.write": True if enabled else previous_write,
            "trainingDelegation": {
                "active": enabled,
                "delegatedBy": actor_id,
                "delegatedByName": user.get("name"),
                "previousWrite": previous_write,
                "updatedOn": now,
            },
            "updatedOn": now,
        }},
        upsert=True,
    )
    return {"message": "Training nomination power delegated" if enabled else "Training nomination delegation withdrawn"}


@router.get("/nomination-access")
def get_training_nomination_access(user=Depends(get_authenticated_user)):
    actor_id = clean_id(user.get("employeeId"))
    has_subordinates = bool(subordinate_employees(actor_id))
    return {
        "canAssign": bool(
            user.get("role") == "admin"
            or is_training_hr(user)
            or has_training_permission(user, "write")
            or has_subordinates
        ),
        "canDelegate": bool(user.get("role") == "admin" or has_subordinates),
    }


@router.get("/pending")
def get_pending(user=Depends(get_authenticated_user)):
    actor_id = clean_id(user.get("employeeId"))
    is_admin = user.get("role") == "admin"
    is_hr = is_training_hr(user)
    query = {"status": {"$in": list(PENDING_STATUSES)}}
    if not is_admin:
        if is_hr:
            query["$or"] = [
                {"workflowKind": {"$ne": "Adjacent OFF"}},
                {"approvalChain.employeeId": actor_id},
            ]
        else:
            # Keep a pending item visible to every approver in its route.  The
            # serializer still grants action only to the current stage, so a
            # DIC can see an item awaiting SIC review without bypassing SIC.
            query["approvalChain.employeeId"] = actor_id
    records = training_nomination_history_collection.find(query).sort([
        ("startDate", 1),
        ("createdOn", 1),
    ])
    return [serialize_nomination(item, actor_id, is_admin, is_hr) for item in records]


@router.get("/nomination/{nomination_id}")
def get_calendar_training(nomination_id: str, user=Depends(get_authenticated_user)):
    """Read one calendar request with permissions evaluated for this employee."""
    if not ObjectId.is_valid(nomination_id):
        raise HTTPException(400, "Invalid training nomination")
    record = training_nomination_history_collection.find_one({"_id": ObjectId(nomination_id)})
    if not record:
        raise HTTPException(404, "Training request not found")
    actor_id = clean_id(user.get("employeeId") or user.get("userId"))
    is_admin = user.get("role") == "admin"
    is_hr = is_training_hr(user)
    is_owner = actor_id == clean_id(record.get("employeeId"))
    in_chain = any(clean_id(step.get("employeeId")) == actor_id for step in record.get("approvalChain") or [])
    can_manage = is_admin or has_training_permission(user, "write") or is_hr
    if not (is_owner or in_chain or can_manage or has_training_permission(user, "view")):
        raise HTTPException(403, "This training request is outside your review scope")
    result = serialize_nomination(record, actor_id, is_admin, is_hr)
    result["canEdit"] = can_edit_nomination(user, record)
    result["canManageReplacement"] = bool(can_manage and record.get("status") == "Approved" and record.get("workflowKind") != "Adjacent OFF")
    linked = training_nomination_history_collection.find_one({
        "workflowKind": "Adjacent OFF", "parentNominationId": nomination_id,
        "status": {"$nin": ["Rejected", "Cancelled"]},
    })
    result["adjacentOffRequest"] = serialize_nomination(linked, actor_id, is_admin, is_hr) if linked else None
    result["canRequestAdjacentOff"] = bool((is_owner or is_admin) and record.get("status") == "Approved" and record.get("workflowKind") != "Adjacent OFF" and not linked)

    if record.get("workflowKind") != "Adjacent OFF":
        st_str = str(record.get("startDate") or record.get("trainingDate") or "").strip()
        en_str = str(record.get("endDate") or record.get("trainingDate") or st_str).strip()
        emp_id = clean_id(record.get("employeeId"))
        before_summary = None
        after_summary = None
        linked_adj = (linked or {}).get("adjacentOff") or {}
        linked_rep = (linked or {}).get("replacementEmployee") or {}
        linked_req_dates = set((linked or {}).get("replacementRequiredDates") or [])
        linked_rep_req = bool((linked or {}).get("replacementRequired"))
        try:
            if st_str:
                b_date = (datetime.strptime(st_str, "%Y-%m-%d") - timedelta(days=1)).strftime("%Y-%m-%d")
                b_rec = employee_daily_collection.find_one({"employeeId": emp_id, "date": b_date}) or {}
                b_orig = b_rec.get("trainingAdjacentOffOriginalAssignment") or b_rec.get("trainingOriginalAssignment") or {}
                b_rep = (b_rec.get("trainingReplacement") or {}).get("replacementEmployee") or (linked_rep if linked_adj.get("before") else None)
                before_summary = {
                    "date": b_date,
                    "duty": b_orig.get("assignedDuty") or b_rec.get("assignedDuty") or "Not set",
                    "offRequested": bool(linked_adj.get("before")),
                    "offStatus": (linked or {}).get("status") if linked_adj.get("before") else "Not requested",
                    "replacementRequired": bool(b_date in linked_req_dates or (linked_adj.get("before") and linked_rep_req)),
                    "replacementEmployee": b_rep,
                }
            if en_str:
                a_date = (datetime.strptime(en_str, "%Y-%m-%d") + timedelta(days=1)).strftime("%Y-%m-%d")
                a_rec = employee_daily_collection.find_one({"employeeId": emp_id, "date": a_date}) or {}
                a_orig = a_rec.get("trainingAdjacentOffOriginalAssignment") or a_rec.get("trainingOriginalAssignment") or {}
                a_rep = (a_rec.get("trainingReplacement") or {}).get("replacementEmployee") or (linked_rep if linked_adj.get("after") else None)
                after_summary = {
                    "date": a_date,
                    "duty": a_orig.get("assignedDuty") or a_rec.get("assignedDuty") or "Not set",
                    "offRequested": bool(linked_adj.get("after")),
                    "offStatus": (linked or {}).get("status") if linked_adj.get("after") else "Not requested",
                    "replacementRequired": bool(a_date in linked_req_dates or (linked_adj.get("after") and linked_rep_req)),
                    "replacementEmployee": a_rep,
                }
        except ValueError:
            pass
        result["beforeAfterSummary"] = {"before": before_summary, "after": after_summary}
    return result


@router.put("/nomination/{nomination_id}")
def change_nomination(nomination_id: str, data: dict, user=Depends(get_authenticated_user)):
    """Edit or remove with an optimistic revision and retryable calendar cleanup."""
    if not ObjectId.is_valid(nomination_id):
        raise HTTPException(400, "Invalid training nomination")
    record = training_nomination_history_collection.find_one({"_id": ObjectId(nomination_id)})
    if not record:
        raise HTTPException(404, "Training nomination not found")
    if not can_edit_nomination(user, record):
        raise HTTPException(403, "Only the authorised nomination manager or owner of a pending request may change it")
    if data.get("revision") != record.get("revision", 0):
        raise HTTPException(409, "This nomination changed. Close and reopen it before saving")
    reason = str(data.get("reason") or "").strip()
    if not reason or len(reason) > 1000:
        raise HTTPException(400, "Enter a reason of 1 to 1000 characters")
    removing = data.get("action") == "cancel"
    actor = clean_id(user.get("employeeId") or user.get("userId"))
    if record.get("mutationFailed"):
        # A failed cleanup can be safely retried, but never replaced mid-operation.
        desired = record["pendingMutation"]
        removing = desired["status"] == "Cancelled"
        reason = record.get("mutationReason") or reason
    elif removing:
        desired = {"status": "Cancelled", "cancelledBy": actor, "cancelledOn": datetime.utcnow()}
    else:
        emp_id = clean_id(data.get("employeeId") or record.get("employeeId"))
        training_name = str(data.get("trainingName") or record.get("trainingName") or "").strip()
        training_location = str(data.get("trainingLocation") if data.get("trainingLocation") is not None else record.get("trainingLocation") or "").strip()
        if not training_name or len(training_name) > 200:
            raise HTTPException(400, "Training name is required and must not exceed 200 characters")
        if len(training_location) > 300:
            raise HTTPException(400, "Training location must not exceed 300 characters")
        employee = employee_collection.find_one({"$or": [{"userId": emp_id}, {"employeeId": emp_id}]})
        if not employee:
            raise HTTPException(404, "Employee not found")
        if not can_nominate_target(user, employee):
            raise HTTPException(403, "The new employee is outside your nomination scope")
        start = data.get("startDate") or record.get("startDate") or record.get("trainingDate")
        end = data.get("endDate") or start
        try:
            dates = list(date_range(start, end))
        except (ValueError, TypeError) as exc:
            raise HTTPException(400, "Select valid start and end dates") from exc
        start, end = dates[0], dates[-1]
        validate_nomination_change(record, emp_id, dates)
        snapshot = employee_snapshot(employee)
        group = shift_group_context(emp_id)
        chain = [*approval_chain(employee), hr_final_step()] if emp_id == actor else [hr_final_step()]
        desired = {
            "trainingName": training_name, "trainingLocation": training_location,
            "employeeId": emp_id, "employeeName": snapshot["name"],
            "employeeDesignation": snapshot["designation"],
            "employeeType": "Shift" if group else "Non-shift", "groupName": group.get("groupName"),
            "isShiftEmployee": bool(group), "isGroupSIC": bool(group.get("isGroupSIC")),
            "startDate": start, "endDate": end, "trainingDate": start,
            "trainingDays": len(dates), "status": "Pending Approval", "approvalChain": chain,
            "currentApprovalIndex": 0, "currentApproverId": chain[0]["employeeId"],
            "replacementRequired": False, "replacementEmployee": None, "actingSICEmployee": None,
            "adjacentOff": {"before": False, "after": False},
        }
    query = {"_id": record["_id"], "status": record["status"], "updatedOn": record.get("updatedOn")}
    if record.get("mutationFailed"):
        query["mutationFailed"] = True
    claimed = training_nomination_history_collection.update_one(query, {"$set": {
        "status": "Updating", "mutationFailed": False, "pendingMutation": desired,
        "mutationPreviousStatus": record.get("mutationPreviousStatus") or record["status"],
        "mutationReason": reason,
    }})
    if not claimed.modified_count:
        raise HTTPException(409, "Another officer changed this nomination. Refresh and try again")
    now = datetime.utcnow()
    try:
        children = list(training_nomination_history_collection.find({
            "parentNominationId": nomination_id, "workflowKind": "Adjacent OFF",
            "status": {"$nin": ["Cancelled", "Rejected"]},
        }))
        for child in children:
            release_nomination_effects(child)
            training_nomination_history_collection.update_one({"_id": child["_id"]}, {"$set": {
                "status": "Cancelled", "cancelledBy": actor, "cancelledOn": now,
                "cancellationReason": "Parent training nomination changed: " + reason,
            }})
        release_nomination_effects(record)
        if not removing:
            for date in date_range(desired["startDate"], desired["endDate"]):
                employee_daily_collection.update_one({"employeeId": desired["employeeId"], "date": date}, {
                    "$set": {"trainingNomination": {"trainingName": desired.get("trainingName"),
                        "status": "Pending Approval", "nominationId": nomination_id}, "updatedOn": now},
                    "$setOnInsert": {"name": desired["employeeName"], "designation": desired["employeeDesignation"],
                        "year": int(date[:4]), "month": int(date[5:7]),
                        "groupName": desired.get("groupName") or "Other Employees", "createdOn": now},
                }, upsert=True)
        event = {"action": "Removed" if removing else "Changed", "by": actor, "on": now, "reason": reason,
                 "previousTrainingName": record.get("trainingName"), "previousTrainingLocation": record.get("trainingLocation"),
                 "previousEmployeeId": record.get("employeeId"), "previousStartDate": record.get("startDate"),
                 "previousEndDate": record.get("endDate"), "previousStatus": record.get("mutationPreviousStatus") or record["status"],
                 "previousApprovalChain": record.get("approvalChain") or [],
                 "employeeId": desired.get("employeeId", record.get("employeeId")),
                 "trainingName": desired.get("trainingName", record.get("trainingName")),
                 "trainingLocation": desired.get("trainingLocation", record.get("trainingLocation")),
                 "startDate": desired.get("startDate", record.get("startDate")), "endDate": desired.get("endDate", record.get("endDate"))}
        training_nomination_history_collection.update_one({"_id": record["_id"]}, {
            "$set": {**desired, "updatedOn": now}, "$inc": {"revision": 1}, "$push": {"changeHistory": event},
            "$unset": {"pendingMutation": "", "mutationFailed": "", "mutationReason": "", "mutationPreviousStatus": "", "approvedOn": ""},
        })
    except Exception as exc:
        training_nomination_history_collection.update_one({"_id": record["_id"]}, {"$set": {"mutationFailed": True}})
        raise HTTPException(503, "Calendar update interrupted. Retry Save to complete the same change safely") from exc
    return {"message": "Nomination removed. Calendars updated." if removing else "Nomination changed and returned for approval. Calendars updated."}


@router.get("/nomination/{nomination_id}/candidates")
def nomination_edit_candidates(nomination_id: str, user=Depends(get_authenticated_user)):
    if not ObjectId.is_valid(nomination_id):
        raise HTTPException(400, "Invalid training nomination")
    record = training_nomination_history_collection.find_one({"_id": ObjectId(nomination_id)})
    if not record or not can_edit_nomination(user, record):
        raise HTTPException(403, "Nomination edit access is required")
    return [employee_snapshot(employee) for employee in employee_collection.find({"status": {"$ne": "Inactive"}, "isActive": {"$ne": False}})
            if can_nominate_target(user, employee)]


@router.get("/my-approved")
def get_my_approved_training(user=Depends(get_authenticated_user)):
    """Return the logged-in employee's approved training and linked OFF request."""
    actor_id = clean_id(user.get("employeeId"))
    if not actor_id:
        raise HTTPException(401, "Employee identity is required")
    records = list(training_nomination_history_collection.find({
        "employeeId": actor_id,
        "status": "Approved",
        "workflowKind": {"$ne": "Adjacent OFF"},
    }).sort("startDate", -1).limit(100))
    parent_ids = [str(item["_id"]) for item in records]
    requests = list(training_nomination_history_collection.find({
        "workflowKind": "Adjacent OFF",
        "parentNominationId": {"$in": parent_ids},
    }).sort("createdOn", -1)) if parent_ids else []
    request_by_parent = {}
    for item in requests:
        request_by_parent.setdefault(clean_id(item.get("parentNominationId")), item)
    output = []
    for item in records:
        serialized = serialize_nomination(item, actor_id, False)
        linked = request_by_parent.get(str(item["_id"]))
        serialized["adjacentOffRequest"] = (
            serialize_nomination(linked, actor_id, False) if linked else None
        )
        output.append(serialized)
    return output


@router.post("/request-adjacent-off/{nomination_id}")
def request_training_adjacent_off(
    nomination_id: str,
    data: dict,
    user=Depends(get_authenticated_user),
):
    """Start a new hierarchy approval after the employee's training is approved."""
    if not ObjectId.is_valid(nomination_id):
        raise HTTPException(400, "Invalid training nomination")
    actor_id = clean_id(user.get("employeeId"))
    is_admin = str(user.get("role") or "").lower() == "admin"
    can_manage = is_admin or has_training_permission(user, "write") or is_hr_training_officer(user)
    parent = training_nomination_history_collection.find_one({
        "_id": ObjectId(nomination_id),
        "status": "Approved",
        "workflowKind": {"$ne": "Adjacent OFF"},
    })
    if not parent or (not is_admin and clean_id(parent.get("employeeId")) != actor_id):
        raise HTTPException(404, "Approved training was not found for this employee")
    target_emp_id = clean_id(parent.get("employeeId"))
    adjacent_off = {
        "before": bool(data.get("before")),
        "after": bool(data.get("after")),
    }
    if not any(adjacent_off.values()):
        raise HTTPException(400, "Select the day before, the day after, or both")
    existing = training_nomination_history_collection.find_one({
        "workflowKind": "Adjacent OFF",
        "parentNominationId": nomination_id,
        "status": {"$nin": ["Rejected", "Cancelled"]},
    })
    if existing:
        raise HTTPException(409, "An adjacent OFF request already exists for this training")
    employee = employee_collection.find_one({
        "$or": [{"userId": target_emp_id}, {"employeeId": target_emp_id}],
    }) or {}
    chain = approval_chain(employee)
    if not chain:
        raise HTTPException(409, "Organization reporting hierarchy is not mapped")
    now = datetime.utcnow()
    target_dates = []
    try:
        if adjacent_off["before"]:
            target_dates.append((datetime.strptime(parent["startDate"], "%Y-%m-%d") - timedelta(days=1)).strftime("%Y-%m-%d"))
        if adjacent_off["after"]:
            target_dates.append((datetime.strptime(parent["endDate"], "%Y-%m-%d") + timedelta(days=1)).strftime("%Y-%m-%d"))
    except Exception:
        pass
    linked = {
        **{key: parent.get(key) for key in (
            "trainingName", "trainingLocation", "trainingDate", "startDate", "endDate",
            "employeeId", "employeeName", "employeeDesignation", "employeeType",
            "groupName", "isShiftEmployee", "isGroupSIC",
        )},
        "workflowKind": "Adjacent OFF",
        "parentNominationId": nomination_id,
        "selectedDates": target_dates,
        "adjacentOff": adjacent_off,
        "replacementRequired": False,
        "replacementEmployee": None,
        "actingSICEmployee": None,
        "replacementDecisionHistory": [],
        "status": "Pending Approval",
        "approvalChain": chain,
        "currentApprovalIndex": 0,
        "currentApproverId": chain[0]["employeeId"],
        "nominatedBy": employee_snapshot(employee),
        "createdOn": now,
        "updatedOn": now,
    }
    result = training_nomination_history_collection.insert_one(linked)
    first_recipients = approval_recipient_ids(chain[0])
    target_days = ", ".join(
        label
        for label, enabled in (
            ("day before training", adjacent_off["before"]),
            ("day after training", adjacent_off["after"]),
        )
        if enabled
    )
    notify_all(
        email_list=recipient_emails(first_recipients),
        employee_ids=first_recipients,
        subject="Training adjacent OFF approval required",
        message=(
            f"{parent.get('employeeName') or actor_id} requested {target_days} as OFF "
            f"for {parent.get('trainingName')} ({parent.get('startDate')} to {parent.get('endDate')})."
        ),
        ref_id=str(result.inserted_id),
        action=f"/crew/training?section=pending&requestId={result.inserted_id}",
        type="TRAINING",
    )
    return {
        "id": str(result.inserted_id),
        "message": "Adjacent OFF request sent through the reporting hierarchy",
    }


@router.get("/replacement-candidates/{nomination_id}")
def get_training_replacement_candidates(
    nomination_id: str,
    user=Depends(get_authenticated_user),
):
    if not ObjectId.is_valid(nomination_id):
        raise HTTPException(400, "Invalid nomination")
    record = training_nomination_history_collection.find_one({"_id": ObjectId(nomination_id)})
    if not record:
        raise HTTPException(404, "Training nomination not found")
    actor_id = clean_id(user.get("employeeId"))
    is_admin = str(user.get("role") or "").lower() == "admin"
    current_index = int(record.get("currentApprovalIndex") or 0)
    chain = record.get("approvalChain") or []
    current = chain[current_index] if current_index < len(chain) else {}
    can_manage_after_approval = bool(
        record.get("status") == "Approved"
        and (has_training_permission(user, "write") or has_training_permission(user, "approve"))
    )
    can_review_hr = is_training_hr(user) and current.get("employeeId") == TRAINING_HR_POOL_ID
    if not is_admin and clean_id(current.get("employeeId")) != actor_id and not can_manage_after_approval and not can_review_hr:
        raise HTTPException(403, "Only the current training approver can select a replacement")

    trainee_id = clean_id(record.get("employeeId"))
    trainee_context = shift_group_context(trainee_id)
    target_dates = training_record_dates(record)
    start_date = target_dates[0] if target_dates else (record.get("startDate") or record.get("trainingDate"))
    end_date = target_dates[-1] if target_dates else (record.get("endDate") or start_date)
    employees = list(employee_collection.find(
        {
            "$and": [
                {"$or": [{"isActive": {"$exists": False}}, {"isActive": True}]},
                {"$or": [
                    {"userId": {"$exists": True, "$nin": [None, ""]}},
                    {"employeeId": {"$exists": True, "$nin": [None, ""]}},
                ]},
            ]
        },
        {
            "userId": 1,
            "employeeId": 1,
            "name": 1,
            "designation": 1,
            "typeOfDuty": 1,
            "category": 1,
        },
    ))
    candidate_ids = [employee_id(item) for item in employees if employee_id(item) and employee_id(item) != trainee_id]
    duties = list(employee_daily_collection.find(
        {
            "employeeId": {"$in": candidate_ids},
            "date": {"$in": target_dates} if target_dates else {"$gte": start_date, "$lte": end_date},
        },
        {
            "employeeId": 1,
            "date": 1,
            "assignedDuty": 1,
            "groupName": 1,
            "leaveStatus": 1,
            "trainingName": 1,
            "sportsName": 1,
            "replacementDuty": 1,
        },
    ))
    duties_by_employee = {}
    for duty in duties:
        duties_by_employee.setdefault(clean_id(duty.get("employeeId")), []).append(duty)

    output = []
    for employee in employees:
        candidate_id = employee_id(employee)
        if not candidate_id or candidate_id == trainee_id:
            continue
        context = shift_group_context(candidate_id)
        candidate_duties = sorted(duties_by_employee.get(candidate_id, []), key=lambda item: item.get("date") or "")
        conflicts = [
            item for item in candidate_duties
            if str(item.get("leaveStatus") or "").lower() in {"applied", "forwarded by sic", "approved"}
            or item.get("trainingName")
            or item.get("sportsName")
            or item.get("replacementDuty")
        ]
        if context.get("groupName") == trainee_context.get("groupName"):
            source = "Same shift group"
        elif context.get("isShiftEmployee"):
            source = "Other shift group"
        else:
            source = "Outside shift groups"
        duty_summary = ", ".join(
            f"{item.get('date')}: {item.get('assignedDuty') or '-'}"
            for item in candidate_duties[:4]
        ) or "No roster duty"
        if len(candidate_duties) > 4:
            duty_summary += f" +{len(candidate_duties) - 4} days"
        output.append({
            "employeeId": candidate_id,
            "name": employee.get("name") or candidate_id,
            "designation": employee.get("designation"),
            "groupName": context.get("groupName"),
            "source": source,
            "isGroupSIC": bool(context.get("isGroupSIC")),
            "dutySummary": duty_summary,
            "hasConflict": bool(conflicts),
        })
    source_order = {"Same shift group": 0, "Other shift group": 1, "Outside shift groups": 2}
    output.sort(key=lambda item: (
        source_order.get(item["source"], 9),
        str(item.get("name") or "").lower(),
    ))
    return {
        "groupName": trainee_context.get("groupName") or record.get("groupName"),
        "isGroupSIC": bool(trainee_context.get("isGroupSIC") or record.get("isGroupSIC")),
        "candidates": output,
    }


@router.put("/assign-replacement/{nomination_id}")
def assign_training_replacement(
    nomination_id: str,
    data: dict,
    user=Depends(get_authenticated_user),
):
    """Allow authorized managers to add or change coverage after final approval."""
    if not ObjectId.is_valid(nomination_id):
        raise HTTPException(400, "Invalid nomination")
    record = training_nomination_history_collection.find_one({"_id": ObjectId(nomination_id)})
    if not record:
        raise HTTPException(404, "Training nomination not found")
    if record.get("status") != "Approved":
        raise HTTPException(409, "Replacement can only be assigned to an approved training nomination or travel OFF request")

    actor_id = clean_id(user.get("employeeId") or user.get("userId"))
    is_admin = str(user.get("role") or "").lower() == "admin" or actor_id == "50041"
    if not is_admin and not (
        has_training_permission(user, "write") or has_training_permission(user, "approve")
    ):
        raise HTTPException(403, "Training replacement assignment requires administrator or training-management access")

    replacement_id = clean_id(data.get("replacementEmployeeId"))
    if not replacement_id:
        raise HTTPException(400, "Select a replacement employee")
    if replacement_id == clean_id(record.get("employeeId")):
        raise HTTPException(400, "The trainee cannot replace themselves")
    replacement_employee = employee_collection.find_one({
        "$or": [{"userId": replacement_id}, {"employeeId": replacement_id}],
        "$and": [{"$or": [{"isActive": {"$exists": False}}, {"isActive": True}]}],
    })
    if not replacement_employee:
        raise HTTPException(404, "Selected replacement employee was not found")

    mode = clean_id(data.get("mode")) or "normal"
    if mode not in {"normal", "double"}:
        raise HTTPException(400, "Invalid replacement mode")

    target_date = str(data.get("date") or "").strip()
    assigned_duty_override = str(data.get("assignedDuty") or "").strip()
    all_nom_dates = training_record_dates(record)
    is_single_date_override = bool(target_date and len(all_nom_dates) > 1)

    previous_replacement = (
        (record.get("replacementByDate") or {}).get(target_date)
        if target_date
        else None
    ) or (record.get("replacementEmployee") or {})
    if clean_id(previous_replacement.get("employeeId")) and clean_id(previous_replacement.get("employeeId")) != replacement_id:
        release_training_replacement(
            record,
            previous_replacement,
            target_dates=[target_date] if target_date else None,
        )

    now = datetime.utcnow()
    replacement_snapshot = employee_snapshot(replacement_employee)
    audit = {
        "groupName": record.get("groupName") or shift_group_context(record.get("employeeId")).get("groupName"),
        "isShiftEmployee": True,
        "isGroupSIC": bool(record.get("isGroupSIC")),
        "replacementRequired": True,
        "replacementEmployee": replacement_snapshot,
        "actingSICEmployee": record.get("actingSICEmployee"),
        "replacementMode": mode,
        "targetDate": target_date or None,
        "actedBy": actor_id,
        "actedByName": user.get("name"),
        "approvalLevel": "Post-approval administrator assignment",
        "actedAt": now,
    }
    existing_req_dates = [str(d).strip() for d in (record.get("replacementRequiredDates") or []) if str(d).strip()]
    dates_to_add = [target_date] if target_date else [
        str(d).strip() for d in (all_nom_dates or record.get("selectedDates") or []) if str(d).strip()
    ]
    for d in dates_to_add:
        if d not in existing_req_dates:
            existing_req_dates.append(d)

    update = {
        "replacementRequired": True,
        "replacementRequiredDates": existing_req_dates,
        "replacementMode": mode,
        "updatedOn": now,
    }
    if target_date:
        update[f"replacementByDate.{target_date}"] = replacement_snapshot
        if assigned_duty_override:
            update[f"replacementAssignedDutyByDate.{target_date}"] = assigned_duty_override
        if not is_single_date_override:
            update["replacementEmployee"] = replacement_snapshot
    else:
        update["replacementEmployee"] = replacement_snapshot

    training_nomination_history_collection.update_one(
        {"_id": record["_id"]},
        {"$set": update, "$push": {"replacementDecisionHistory": audit}},
    )
    merged_by_date = dict(record.get("replacementByDate") or {})
    merged_duty_by_date = dict(record.get("replacementAssignedDutyByDate") or {})
    if target_date:
        merged_by_date[target_date] = replacement_snapshot
        if assigned_duty_override:
            merged_duty_by_date[target_date] = assigned_duty_override
    approved_record = {
        **record,
        **update,
        "replacementByDate": merged_by_date,
        "replacementAssignedDutyByDate": merged_duty_by_date,
    }
    finalize_daily_records(
        approved_record,
        target_dates=[target_date] if target_date else None,
    )

    group_context = shift_group_context(record.get("employeeId"))
    chain_ids = [
        approver_id
        for step in (record.get("approvalChain") or [])
        for approver_id in approval_recipient_ids(step)
    ]
    recipient_ids = list(dict.fromkeys([
        clean_id(record.get("employeeId")),
        replacement_id,
        clean_id(group_context.get("sicEmployeeId")),
        *chain_ids,
    ]))
    recipient_ids = [value for value in recipient_ids if value]
    replacement_person = (
        f"{replacement_snapshot.get('name') or replacement_id} "
        f"({replacement_snapshot.get('designation') or 'Designation not available'}, "
        f"Employee ID {replacement_id})"
    )
    training_period = (
        record.get("startDate")
        if record.get("startDate") == record.get("endDate")
        else f"{record.get('startDate')} to {record.get('endDate')}"
    )

    # Build exact duty dates and shifts string
    if target_date:
        rep_dates = [target_date]
    else:
        rep_dates = record.get("replacementRequiredDates") or []
        if not rep_dates:
            rep_dates = date_range(record.get("startDate") or record.get("trainingDate"), record.get("endDate") or record.get("trainingDate"))
    duty_labels = []
    for d in sorted(rep_dates):
        try:
            dt_obj = datetime.strptime(d, "%Y-%m-%d")
            dt_str = dt_obj.strftime("%d-%b-%Y")
        except Exception:
            dt_str = d
        d_rec = employee_daily_collection.find_one({"employeeId": record.get("employeeId"), "date": d}) or {}
        orig = d_rec.get("trainingOriginalAssignment") or {}
        shift_name = orig.get("assignedDuty") or d_rec.get("assignedDuty") or ""
        if shift_name.lower() in ["off", "rest", "w-off", "c-off", ""]:
            shift_name = "Shift"
        duty_labels.append(f"{dt_str} ({shift_name} Shift)")
    duty_dates_str = ", ".join(duty_labels) if duty_labels else training_period

    rep_context = shift_group_context(replacement_id)
    is_target_sic = bool(
        group_context.get("isGroupSIC")
        or record.get("isGroupSIC")
        or clean_id(record.get("employeeId")) in ["50040", "50037", "60024", "00243", "60011"]
    )
    is_same_group = bool(
        group_context.get("groupName")
        and rep_context.get("groupName") == group_context.get("groupName")
    )
    is_acting_elevation = is_target_sic and is_same_group
    group_name = group_context.get("groupName") or record.get("groupName") or "Shift Group"

    if is_acting_elevation:
        subject = f"Acting Shift-in-Charge Designated - {group_name} - {duty_dates_str}"
        msg = (
            f"{replacement_snapshot.get('name') or replacement_id} has been designated as Acting Shift-in-Charge for {group_name} "
            f"in place of {record.get('employeeName')} on: {duty_dates_str}."
        )
        template_key = "acting_sic_assigned"
        template_values = {
            "replacement_person": replacement_person,
            "replacement_name": replacement_snapshot.get("name"),
            "replacement_designation": replacement_snapshot.get("designation"),
            "replacement_employee_id": replacement_id,
            "shift_name": f"{record.get('trainingName') or 'Training'} - {group_name}",
            "date": duty_dates_str,
            "duty_dates": duty_dates_str,
            "event_period": training_period,
            "leave_person": f"{record.get('employeeName')} (SIC)",
            "leave_name": record.get("employeeName"),
            "leave_designation": record.get("employeeDesignation"),
            "leave_employee_id": record.get("employeeId"),
            "group_name": group_name,
            "event_name": record.get("trainingName"),
        }
    else:
        subject = f"Replacement Duty Assigned - {record.get('trainingName') or 'Training'} - {duty_dates_str}"
        msg = (
            f"{replacement_snapshot.get('name') or replacement_id} has been assigned to cover "
            f"{record.get('employeeName') or record.get('employeeId')} during {record.get('trainingName')} "
            f"on: {duty_dates_str}."
        )
        template_key = "replacement_assigned"
        template_values = {
            "replacement_person": replacement_person,
            "replacement_name": replacement_snapshot.get("name"),
            "replacement_designation": replacement_snapshot.get("designation"),
            "replacement_employee_id": replacement_id,
            "shift_name": f"Training replacement - {record.get('trainingName') or 'Training'}",
            "date": duty_dates_str,
            "duty_dates": duty_dates_str,
            "event_period": training_period,
            "leave_person": record.get("employeeName") or record.get("employeeId"),
            "leave_name": record.get("employeeName"),
            "leave_designation": record.get("employeeDesignation"),
            "leave_employee_id": record.get("employeeId"),
            "group_name": group_name,
            "event_name": record.get("trainingName"),
        }

    mail_result = notify_all(
        email_list=recipient_emails(recipient_ids),
        employee_ids=recipient_ids,
        subject=subject,
        message=msg,
        ref_id=str(record["_id"]),
        action="/crew/calendar",
        type="TRAINING_REPLACEMENT",
        template_key=template_key,
        template_values=template_values,
    )
    training_nomination_history_collection.update_one(
        {"_id": record["_id"]},
        {"$set": {"replacementMailDelivery": {**mail_result, "attemptedAt": datetime.utcnow()}}},
    )
    return {"message": "Training replacement assigned successfully", "mailDelivery": mail_result}


@router.post("/nominate")
def nominate_training(data: dict, user=Depends(get_authenticated_user)):
    training_name = str(data.get("trainingName") or "").strip()
    training_location = str(data.get("trainingLocation") or "").strip()
    start_date = data.get("startDate") or data.get("date")
    end_date = data.get("endDate") or start_date
    list(date_range(start_date, end_date))
    raw_employees = data.get("employees") or []
    selected_ids = list(dict.fromkeys(
        clean_id(item.get("employeeId") if isinstance(item, dict) else item)
        for item in raw_employees
        if clean_id(item.get("employeeId") if isinstance(item, dict) else item)
    ))
    if not training_name or not selected_ids:
        raise HTTPException(400, "Training and at least one employee are required")
    actor_id = clean_id(user.get("employeeId") or user.get("userId"))
    can_assign_others = bool(
        user.get("role") == "admin"
        or is_training_hr(user)
        or has_training_permission(user, "write")
        or subordinate_employees(actor_id)
    )
    if not can_assign_others and selected_ids != [actor_id]:
        raise HTTPException(403, "Employees may request training only for themselves")
    import re as _re
    name_rx = {"$regex": f"^\\s*{_re.escape(training_name)}\\s*$", "$options": "i"}
    programme = training_master_collection.find_one({
        "trainingName": name_rx,
        "startDate": {"$lte": start_date},
        "endDate": {"$gte": end_date},
        "status": {"$not": {"$regex": "^(inactive|cancelled|deleted)$", "$options": "i"}},
    })
    if programme and programme.get("trainingName"):
        training_name = str(programme.get("trainingName")).strip()
    if not programme:
        raise HTTPException(404, "Select an available programme from Training Master")

    selected = {
        employee_id(item): item
        for item in employee_collection.find({
            "$or": [
                {"userId": {"$in": selected_ids}},
                {"employeeId": {"$in": selected_ids}},
            ]
        })
    }
    missing = [value for value in selected_ids if value not in selected]
    if missing:
        raise HTTPException(404, f"Employee not found: {', '.join(missing)}")

    unauthorized = [
        employee.get("name") or emp_id
        for emp_id, employee in selected.items()
        if emp_id != actor_id and not can_nominate_target(user, employee)
    ]
    if unauthorized:
        raise HTTPException(
            403,
            "Nomination is limited to your reporting department: " + ", ".join(unauthorized),
        )

    admin_assigning = is_admin(user)
    prepared = []
    for emp_id in selected_ids:
        employee = selected[emp_id]
        request_type = (
            "Self Request"
            if clean_id(data.get("requestType")) == "Self Request" or (selected_ids == [actor_id] and not admin_assigning)
            else "Assigned"
        )
        auto_approved_by_admin = admin_assigning and request_type == "Assigned"
        # Self-applications traverse the employee's configured hierarchy before HR.
        # Admin assignments require no approval (auto-approved with intimation to RO, DIC, and HR).
        chain = ([*approval_chain(employee), hr_final_step()]
                 if request_type == "Self Request" else [hr_final_step()])
        duplicate = training_nomination_history_collection.find_one({
            "trainingName": training_name,
            "startDate": start_date,
            "endDate": end_date,
            "employeeId": emp_id,
            "status": {"$nin": ["Rejected", "Cancelled"]},
        })
        if duplicate:
            raise HTTPException(409, f"{employee.get('name') or emp_id} is already nominated for this training")
        prepared.append((employee, chain, request_type, auto_approved_by_admin))

    now = datetime.utcnow()
    admin_approved_count = 0
    for employee, chain, request_type, auto_approved_by_admin in prepared:
        snapshot = employee_snapshot(employee)
        group_context = shift_group_context(snapshot["employeeId"])
        if auto_approved_by_admin:
            admin_approved_count += 1
            approved_chain = [
                {**step, "status": "Approved", "actedAt": now, "actedBy": actor_id, "comment": "Assigned by Admin (no approval required)"}
                for step in chain
            ]
            doc = {
                "trainingName": training_name,
                "trainingLocation": training_location,
                "trainingDate": start_date,
                "startDate": start_date,
                "endDate": end_date,
                "employeeId": snapshot["employeeId"],
                "employeeName": snapshot["name"],
                "employeeDesignation": snapshot["designation"],
                "employeeType": "Shift" if group_context else "Non-shift",
                "groupName": group_context.get("groupName"),
                "isShiftEmployee": bool(group_context),
                "isGroupSIC": bool(group_context.get("isGroupSIC")),
                "replacementRequired": False,
                "replacementEmployee": None,
                "actingSICEmployee": None,
                "workflowKind": "Training",
                "requestType": request_type,
                "adjacentOff": {"before": False, "after": False},
                "replacementDecisionHistory": [],
                "status": "Approved",
                "approvalChain": approved_chain,
                "currentApprovalIndex": len(approved_chain),
                "currentApproverId": None,
                "approvedOn": now,
                "approvedBy": actor_id,
                "nominatedBy": employee_snapshot(user),
                "createdOn": now,
                "updatedOn": now,
            }
            result = training_nomination_history_collection.insert_one(doc)
            doc["_id"] = result.inserted_id
            finalize_daily_records(doc)
            ro_and_dic_ids = [clean_id(step.get("employeeId")) for step in approval_chain(employee) if clean_id(step.get("employeeId"))]
            intimation_ids = list(dict.fromkeys([
                *ro_and_dic_ids,
                *hr_only_recipient_ids(),
                snapshot["employeeId"],
            ]))
            notify_all(
                email_list=recipient_emails(intimation_ids),
                employee_ids=intimation_ids,
                subject="Training assigned by Admin (Intimation)",
                message=(
                    f"{snapshot['name'] or snapshot['employeeId']} has been assigned to "
                    f"{training_name} ({start_date} to {end_date}) by Admin. No approval is required."
                ),
                ref_id=str(result.inserted_id),
                action="/crew/training?section=mytraining",
                type="TRAINING",
            )
            continue

        current_index = 0
        result = training_nomination_history_collection.insert_one({
            "trainingName": training_name,
            "trainingLocation": training_location,
            "trainingDate": start_date,
            "startDate": start_date,
            "endDate": end_date,
            "employeeId": snapshot["employeeId"],
            "employeeName": snapshot["name"],
            "employeeDesignation": snapshot["designation"],
            "employeeType": "Shift" if group_context else "Non-shift",
            "groupName": group_context.get("groupName"),
            "isShiftEmployee": bool(group_context),
            "isGroupSIC": bool(group_context.get("isGroupSIC")),
            "replacementRequired": False,
            "replacementEmployee": None,
            "actingSICEmployee": None,
            "workflowKind": "Training",
            "requestType": request_type,
            "adjacentOff": {"before": False, "after": False},
            "replacementDecisionHistory": [],
            "status": "Pending Approval",
            "approvalChain": chain,
            "currentApprovalIndex": current_index,
            "currentApproverId": chain[current_index]["employeeId"],
            "nominatedBy": employee_snapshot(user),
            "createdOn": now,
            "updatedOn": now,
        })
        for date in date_range(start_date, end_date):
            employee_daily_collection.update_one(
                {"employeeId": snapshot["employeeId"], "date": date},
                {
                    "$set": {
                        "trainingNomination": {
                            "trainingName": training_name,
                            "status": "Pending Approval",
                            "nominationId": str(result.inserted_id),
                        },
                        "updatedOn": now,
                    },
                    "$setOnInsert": {
                        "employeeId": snapshot["employeeId"],
                        "name": snapshot["name"],
                        "designation": snapshot["designation"],
                        "date": date,
                        "year": int(date[:4]),
                        "month": int(date[5:7]),
                        "groupName": "Other Employees",
                        "flag": "Training Nomination",
                        "createdOn": now,
                    },
                },
                upsert=True,
            )
        next_recipients = approval_recipient_ids(chain[current_index])
        notify_all(
            email_list=recipient_emails(next_recipients),
            employee_ids=next_recipients,
            subject="Training approval required",
            message=(
                f"{snapshot['name'] or snapshot['employeeId']} requested/was assigned to "
                f"{training_name} ({start_date} to {end_date})."
            ),
            ref_id=str(result.inserted_id),
            action="/crew/training?section=pending",
            type="TRAINING",
        )
    if admin_approved_count == len(prepared):
        return {"message": f"{admin_approved_count} training assignment(s) approved immediately; intimation sent to Reporting Officer, DIC & HR."}
    return {"message": f"{len(prepared)} training nomination(s) submitted for approval"}


@router.post("/approve")
def approve_training(data: dict, user=Depends(get_authenticated_user)):
    ids = list(dict.fromkeys(clean_id(value) for value in (data.get("ids") or []) if clean_id(value)))
    if not ids:
        raise HTTPException(400, "Select at least one nomination")
    if any(not ObjectId.is_valid(value) for value in ids):
        raise HTTPException(400, "Invalid nomination")

    actor_id = clean_id(user.get("employeeId"))
    is_admin = user.get("role") == "admin"
    is_hr = is_training_hr(user)
    records = list(training_nomination_history_collection.find({
        "_id": {"$in": [ObjectId(value) for value in ids]},
        "status": {"$in": list(PENDING_STATUSES)},
    }))
    if len(records) != len(ids):
        raise HTTPException(409, "One or more nominations are no longer pending")

    raw_decisions = data.get("replacementDecisions") or {}
    if isinstance(raw_decisions, list):
        decisions_by_id = {
            clean_id(item.get("id")): item
            for item in raw_decisions
            if isinstance(item, dict) and clean_id(item.get("id"))
        }
    elif isinstance(raw_decisions, dict):
        decisions_by_id = raw_decisions
    else:
        decisions_by_id = {}

    for record in records:
        chain = record.get("approvalChain") or []
        index = int(record.get("currentApprovalIndex") or 0)
        current = chain[index] if index < len(chain) else None
        if not current:
            raise HTTPException(409, f"Approval hierarchy is missing for {record.get('employeeName')}")
        can_approve_hr_stage = is_hr and current.get("employeeId") == TRAINING_HR_POOL_ID
        if not is_admin and current.get("employeeId") != actor_id and not can_approve_hr_stage:
            raise HTTPException(403, f"{record.get('employeeName')}'s nomination is awaiting {current.get('name')}")
        record_id = str(record["_id"])
        decision = decisions_by_id.get(record_id) or {}
        group_context = shift_group_context(record.get("employeeId"))
        is_shift_employee = bool(
            record.get("isShiftEmployee")
            or record.get("employeeType") == "Shift"
            or group_context
        )
        is_group_sic = bool(record.get("isGroupSIC") or group_context.get("isGroupSIC"))
        replacement_required = bool(
            decision.get("replacementRequired")
            if "replacementRequired" in decision
            else record.get("replacementRequired")
        )
        replacement_id = clean_id(
            decision.get("replacementEmployeeId")
            if "replacementEmployeeId" in decision
            else (record.get("replacementEmployee") or {}).get("employeeId")
        )
        acting_sic_id = clean_id(
            decision.get("actingSICEmployeeId")
            if "actingSICEmployeeId" in decision
            else (record.get("actingSICEmployee") or {}).get("employeeId")
        )
        if not is_shift_employee and (replacement_required or acting_sic_id):
            raise HTTPException(409, f"{record.get('employeeName')} is not attached to an active shift group")
#         if replacement_required and not replacement_id:
#             raise HTTPException(400, f"Select a replacement for {record.get('employeeName')}")
        if acting_sic_id and not is_group_sic:
            raise HTTPException(400, f"Acting SIC can only be assigned when the trainee is the group SIC")
        selected_ids = [value for value in dict.fromkeys([replacement_id, acting_sic_id]) if value]
        if clean_id(record.get("employeeId")) in selected_ids:
            raise HTTPException(400, "The trainee cannot replace themselves or act as their own SIC")
        selected_employees = {
            employee_id(item): item
            for item in employee_collection.find({
                "$or": [
                    {"userId": {"$in": selected_ids}},
                    {"employeeId": {"$in": selected_ids}},
                ],
                "$and": [{"$or": [{"isActive": {"$exists": False}}, {"isActive": True}]}],
            })
        } if selected_ids else {}
        missing = [value for value in selected_ids if value not in selected_employees]
        if missing:
            raise HTTPException(404, f"Selected replacement employee not found: {', '.join(missing)}")
        decision_rep_dates = decision.get("replacementRequiredDates")
        if decision_rep_dates is not None:
            final_rep_dates = list(dict.fromkeys(clean_id(d) for d in decision_rep_dates if clean_id(d)))
            replacement_required = bool(final_rep_dates)
        else:
            if record.get("workflowKind") == "Adjacent OFF":
                final_rep_dates = list(record.get("replacementRequiredDates") or record.get("selectedDates") or [])
            else:
                final_rep_dates = list(date_range(
                    record.get("startDate") or record.get("trainingDate"),
                    record.get("endDate") or record.get("trainingDate"),
                )) if replacement_required else []
        record["_replacement_update"] = {
            "groupName": record.get("groupName") or group_context.get("groupName"),
            "isShiftEmployee": is_shift_employee,
            "isGroupSIC": is_group_sic,
            "replacementRequired": replacement_required,
            "replacementRequiredDates": final_rep_dates,
            "replacementEmployee": (
                employee_snapshot(selected_employees.get(replacement_id))
                if replacement_required and replacement_id
                else None
            ),
            "actingSICEmployee": (
                employee_snapshot(selected_employees.get(acting_sic_id))
                if acting_sic_id
                else None
            ),
        }

    now = datetime.utcnow()
    for record in records:
        chain = record.get("approvalChain") or []
        index = int(record.get("currentApprovalIndex") or 0)
        replacement_update = record.pop("_replacement_update")
        decision_audit = {
            **replacement_update,
            "actedBy": actor_id,
            "actedByName": user.get("name"),
            "approvalLevel": chain[index].get("level"),
            "actedAt": now,
        }
        chain[index] = {
            **chain[index],
            "status": "Approved",
            "actedBy": actor_id,
            "actedByName": user.get("name"),
            "actedAt": now,
            "replacementDecision": {
                "replacementRequired": replacement_update["replacementRequired"],
                "replacementEmployee": replacement_update["replacementEmployee"],
                "actingSICEmployee": replacement_update["actingSICEmployee"],
            },
        }
        next_index = index + 1
        if next_index < len(chain):
            update = {
                "approvalChain": chain,
                "currentApprovalIndex": next_index,
                "currentApproverId": chain[next_index]["employeeId"],
                "status": "Pending Approval",
                "updatedOn": now,
                **replacement_update,
            }
        else:
            update = {
                "approvalChain": chain,
                "currentApprovalIndex": next_index,
                "currentApproverId": None,
                "status": "Approved",
                "approvedOn": now,
                "approvedBy": actor_id,
                "updatedOn": now,
                **replacement_update,
            }
        training_nomination_history_collection.update_one(
            {"_id": record["_id"]},
            {
                "$set": update,
                "$push": {"replacementDecisionHistory": decision_audit},
            },
        )
        if update["status"] == "Pending Approval":
            next_recipients = approval_recipient_ids(chain[next_index])
            is_adjacent_off = record.get("workflowKind") == "Adjacent OFF"
            adjacent = record.get("adjacentOff") or {}
            requested_off = ", ".join(
                label
                for label, enabled in (
                    ("day before training", adjacent.get("before")),
                    ("day after training", adjacent.get("after")),
                )
                if enabled
            )
            notify_all(
                email_list=recipient_emails(next_recipients),
                employee_ids=next_recipients,
                subject=(
                    "Training adjacent OFF approval required"
                    if is_adjacent_off else
                    "Training approval required"
                ),
                message=(
                    f"{record.get('employeeName')} requested {requested_off or 'an adjacent OFF'} "
                    f"for {record.get('trainingName')} ({record.get('startDate')} to {record.get('endDate')})."
                    if is_adjacent_off else
                    f"{record.get('employeeName')} · {record.get('trainingName')} "
                    f"({record.get('startDate')} to {record.get('endDate')}) awaits your approval."
                ),
                ref_id=str(record["_id"]),
                action=f"/crew/training?section=pending&requestId={record['_id']}",
                type="TRAINING",
            )
        if update["status"] == "Approved":
            approved_record = {**record, **update}
            finalize_daily_records(approved_record)
            chain_ids = [
                approver_id
                for step in chain
                for approver_id in approval_recipient_ids(step)
            ]
            recipient_ids = list(dict.fromkeys([clean_id(record.get("employeeId")), *chain_ids]))
            adjacent = record.get("adjacentOff") or {}
            off_text = ", ".join(label for label, enabled in (("day before", adjacent.get("before")), ("day after", adjacent.get("after"))) if enabled) or "Not requested"
            is_adjacent_off = record.get("workflowKind") == "Adjacent OFF"
            notify_all(
                email_list=recipient_emails(recipient_ids), employee_ids=recipient_ids,
                subject="Training adjacent OFF approved" if is_adjacent_off else "Training nomination approved",
                message=(
                    f"Adjacent OFF has been approved for {record.get('employeeName')} against {record.get('trainingName')}."
                    if is_adjacent_off else
                    f"{record.get('employeeName')} has been approved for {record.get('trainingName')} ({record.get('startDate')} to {record.get('endDate')})."
                ),
                ref_id=str(record["_id"]), action="/crew/training", type="TRAINING",
                template_key="training_adjacent_off_approved" if is_adjacent_off else "training_approved",
                template_values={
                    "employee_name": record.get("employeeName"), "employee_id": record.get("employeeId"),
                    "training_name": record.get("trainingName"),
                    "training_period": f"{record.get('startDate')} to {record.get('endDate')}",
                    "training_location": record.get("trainingLocation") or "Not specified",
                    "adjacent_off": off_text,
                },
            )
    return {"message": f"{len(records)} nomination(s) approved and forwarded"}


@router.post("/reject")
def reject_training(data: dict, user=Depends(get_authenticated_user)):
    ids = list(dict.fromkeys(clean_id(value) for value in (data.get("ids") or []) if clean_id(value)))
    if not ids or any(not ObjectId.is_valid(value) for value in ids):
        raise HTTPException(400, "Select valid training nominations")
    actor_id = clean_id(user.get("employeeId"))
    is_admin = user.get("role") == "admin"
    is_hr = is_training_hr(user)
    records = list(training_nomination_history_collection.find({
        "_id": {"$in": [ObjectId(value) for value in ids]},
        "status": {"$in": list(PENDING_STATUSES)},
    }))
    if len(records) != len(ids):
        raise HTTPException(409, "One or more nominations are no longer pending")
    now = datetime.utcnow()
    reason = str(data.get("reason") or "Not approved").strip()
    for record in records:
        chain = record.get("approvalChain") or []
        index = int(record.get("currentApprovalIndex") or 0)
        current = chain[index] if index < len(chain) else None
        can_reject_hr_stage = is_hr and current and current.get("employeeId") == TRAINING_HR_POOL_ID
        if not current or (not is_admin and current.get("employeeId") != actor_id and not can_reject_hr_stage):
            raise HTTPException(403, f"{record.get('employeeName')}'s nomination is awaiting another approver")
        chain[index] = {
            **current,
            "status": "Rejected",
            "actedBy": actor_id,
            "actedByName": user.get("name"),
            "actedAt": now,
            "remarks": reason,
        }
        training_nomination_history_collection.update_one(
            {"_id": record["_id"]},
            {"$set": {
                "approvalChain": chain,
                "status": "Rejected",
                "rejectedOn": now,
                "rejectedBy": actor_id,
                "rejectionReason": reason,
                "currentApproverId": None,
                "updatedOn": now,
            }},
        )
        employee_daily_collection.update_many(
            {
                "employeeId": record.get("employeeId"),
                "trainingNomination.nominationId": str(record["_id"]),
            },
            {"$unset": {"trainingNomination": ""}, "$set": {"updatedOn": now}},
        )
        recipient_ids = [clean_id(record.get("employeeId"))]
        notify_all(
            email_list=recipient_emails(recipient_ids),
            employee_ids=recipient_ids,
            subject="Training request not approved",
            message=f"{record.get('trainingName')} was not approved. Remarks: {reason}",
            ref_id=str(record["_id"]),
            action="/crew/training",
            type="TRAINING",
        )
    return {"message": f"{len(records)} nomination(s) rejected"}


@router.post("/finalize")
def finalize_training(data: dict, user=Depends(get_authenticated_user)):
    if user.get("role") != "admin":
        raise HTTPException(403, "Administrator access is required")
    ids = [clean_id(value) for value in (data.get("ids") or []) if ObjectId.is_valid(clean_id(value))]
    records = list(training_nomination_history_collection.find({
        "_id": {"$in": [ObjectId(value) for value in ids]},
        "status": "Approved",
    }))
    for record in records:
        finalize_daily_records(record)
    return {"message": f"{len(records)} approved nomination(s) synchronized to duty records"}


@router.get("/history")
def get_training_nomination_history(
    financialYear: str | None = Query(default=None),
    employeeId: str | None = Query(default=None),
    user=Depends(get_authenticated_user),
):
    query = {}
    if employeeId:
        query["employeeId"] = employeeId
    if financialYear and "-" in financialYear:
        try:
            start_year = int(financialYear.split("-", 1)[0])
            query["$or"] = [
                {"financialYear": financialYear},
                {"startDate": {
                    "$gte": f"{start_year}-04-01",
                    "$lte": f"{start_year + 1}-03-31",
                }},
            ]
        except ValueError:
            pass
    data = training_nomination_history_collection.find(query).sort("createdOn", -1).limit(2000)
    actor_id = clean_id(user.get("employeeId"))
    return [
        serialize_nomination(item, actor_id, user.get("role") == "admin")
        for item in data
    ]



@router.put("/set-replacement-required/{nomination_id}")
def set_training_replacement_required(nomination_id: str, data: dict, user=Depends(get_authenticated_user)):
    if not ObjectId.is_valid(nomination_id):
        raise HTTPException(400, "Invalid nomination")
    record = training_nomination_history_collection.find_one({"_id": ObjectId(nomination_id)})
    if not record:
        record = training_nominations_collection.find_one({"_id": ObjectId(nomination_id)})
    if not record:
        raise HTTPException(404, "Training nomination not found")

    user_role = str(user.get("role") or "").lower()
    actor = clean_id(user.get("employeeId") or user.get("userId"))
    is_administrator = is_admin(user) or actor in ["50041", "admin"]
    chain_approvers = [clean_id(step.get("employeeId")) for step in (record.get("approvalChain") or []) if clean_id(step.get("employeeId"))]
    is_approver = actor in chain_approvers
    from crew_legacy.api.leave_api import get_my_role
    my_role = get_my_role(user=user)
    has_authority = is_administrator or can_manage_training(user) or is_approver or bool(my_role.get("isLeaveAuthority") or my_role.get("isSIC") or my_role.get("isDeptIC"))
    if not has_authority:
        raise HTTPException(403, "Administrator, reporting officer, or training management permission is required")

    rep_dates_input = data.get("replacementRequiredDates")
    single_date = clean_id(data.get("date"))
    start_d = record.get("startDate") or record.get("trainingDate") or record.get("proposedStartDate")
    end_d = record.get("endDate") or record.get("trainingDate") or record.get("proposedEndDate") or start_d
    all_tr_dates = date_range(start_d, end_d) if (start_d and end_d) else ([start_d] if start_d else [])
    if single_date and rep_dates_input is None:
        current_dates = set(record.get("replacementRequiredDates") if "replacementRequiredDates" in record else (all_tr_dates if record.get("replacementRequired") else []))
        if bool(data.get("replacementRequired")):
            current_dates.add(single_date)
        else:
            current_dates.discard(single_date)
        rep_dates_list = sorted(current_dates)
        replacement_required = bool(rep_dates_list)
    elif rep_dates_input is not None:
        from crew_legacy.api.replacement import OFF_DUTIES, normalized_duty
        raw_list = list(dict.fromkeys(clean_id(d) for d in rep_dates_input if clean_id(d)))
        valid_dates = []
        for d in raw_list:
            t_daily = employee_daily_collection.find_one({"employeeId": record.get("employeeId"), "date": d}) or {}
            t_orig = t_daily.get("trainingOriginalAssignment") or t_daily.get("trainingAdjacentOffOriginalAssignment") or {}
            t_duty = t_orig.get("assignedDuty") or t_daily.get("dutyAsPerLogbook") or t_daily.get("assignedDuty")
            if normalized_duty(t_duty) not in OFF_DUTIES and t_duty not in ["OFF", "REST", "WO", "W-OFF", "W_OFF", "WEEKLY OFF", "WEEKLY_OFF", "C-OFF", "COMP-OFF", "NONE", ""]:
                valid_dates.append(d)
        rep_dates_list = valid_dates
        replacement_required = bool(rep_dates_list)
    else:
        rep_dates_list = None
        replacement_required = bool(data.get("replacementRequired"))
    replacement_id = clean_id(data.get("replacementEmployeeId"))

    update_fields = {
        "replacementRequired": replacement_required,
        "updatedOn": datetime.utcnow(),
    }
    if rep_dates_list is not None:
        update_fields["replacementRequiredDates"] = rep_dates_list

    previous_replacement = record.get("replacementEmployee") or {}
    if not replacement_required and clean_id(previous_replacement.get("employeeId")):
        release_training_replacement(record, previous_replacement)
        update_fields["replacementEmployee"] = None
        update_fields["replacementMode"] = None
    elif replacement_required and replacement_id:
        replacement = employee_by_id(replacement_id)
        if not replacement:
            raise HTTPException(404, "Selected replacement employee was not found")
        if clean_id(previous_replacement.get("employeeId")) and clean_id(previous_replacement.get("employeeId")) != replacement_id:
            release_training_replacement(record, previous_replacement)
        update_fields["replacementEmployee"] = employee_snapshot(replacement)
        update_fields["replacementMode"] = clean_id(data.get("mode")) or "normal"

    training_nomination_history_collection.update_one({"_id": record["_id"]}, {"$set": update_fields})
    try:
        training_nominations_collection.update_one({"_id": record["_id"]}, {"$set": update_fields})
    except Exception:
        pass
    dates_list = training_record_dates(record)
    for d in dates_list:
        d_req = (d in rep_dates_list) if rep_dates_list is not None else replacement_required
        update_doc = {
            "replacementRequired": d_req,
            "updatedOn": datetime.utcnow(),
        }
        if record.get("workflowKind") != "Adjacent OFF":
            update_doc["trainingFinal.replacementRequired"] = d_req
        employee_daily_collection.update_one(
            {"employeeId": record.get("employeeId"), "date": d},
            {"$set": update_doc}
        )
    if record.get("status") == "Approved":
        finalize_daily_records({**record, **update_fields})

    return {
        "message": f"Training replacement requirement set to {'Required' if replacement_required else 'Not Required'}",
        "replacementRequired": replacement_required,
        "replacementEmployee": update_fields.get("replacementEmployee")
    }


# =========================================================
# TRAINING DENIAL & SUPPORTING PROOF (IMAGE / PDF)
# =========================================================

import os
import re
import uuid
from pathlib import Path

_TRAINING_DENIAL_UPLOAD_DIR = (Path(__file__).resolve().parents[2] / "uploads" / "training_denials").resolve()
_ALLOWED_DENIAL_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".pdf"}
_MAX_DENIAL_BYTES = 10 * 1024 * 1024  # 10 MB


def _training_denial_collection():
    return employee_collection.database["training_denial_records"]


@router.get("/denials")
def list_training_denials(
    trainingName: str = Query(""),
    financialYear: str = Query(""),
    employeeId: str = Query(""),
    user=Depends(get_authenticated_user),
):
    query = {}
    if trainingName.strip():
        query["trainingName"] = trainingName.strip()
    if financialYear.strip():
        query["financialYear"] = financialYear.strip()
    if employeeId.strip():
        query["employeeId"] = clean_id(employeeId)

    rows = []
    for doc in _training_denial_collection().find(query).sort("recordedAt", -1):
        proof = doc.get("proofFile")
        rows.append({
            "id": str(doc["_id"]),
            "employeeId": doc.get("employeeId"),
            "employeeName": doc.get("employeeName"),
            "designation": doc.get("designation"),
            "groupName": doc.get("groupName"),
            "trainingName": doc.get("trainingName"),
            "trainingId": doc.get("trainingId"),
            "startDate": doc.get("startDate"),
            "endDate": doc.get("endDate"),
            "financialYear": doc.get("financialYear"),
            "reason": doc.get("reason"),
            "proofFile": {
                "name": proof.get("name"),
                "contentType": proof.get("contentType"),
                "size": proof.get("size"),
                "isImage": bool(proof.get("isImage")),
                "extension": proof.get("extension"),
                "downloadUrl": f"/api/crew/training-assign/denials/proof/{doc['_id']}",
            } if proof else None,
            "recordedBy": doc.get("recordedBy"),
            "recordedByName": doc.get("recordedByName"),
            "recordedAt": doc.get("recordedAt").isoformat() if doc.get("recordedAt") else None,
        })
    return rows


@router.post("/denial")
async def register_training_denial(
    employeeId: str = Form(...),
    trainingName: str = Form(...),
    reason: str = Form(...),
    trainingId: str = Form(""),
    startDate: str = Form(""),
    endDate: str = Form(""),
    financialYear: str = Form(""),
    file: UploadFile = File(None),
    user=Depends(get_authenticated_user),
):
    emp_id = clean_id(employeeId)
    tr_name = str(trainingName or "").strip()
    reason_clean = str(reason or "").strip()
    if not emp_id or not tr_name or not reason_clean:
        raise HTTPException(400, "Employee, training name, and denial reason are required.")

    emp = employee_collection.find_one({"$or": [{"userId": emp_id}, {"employeeId": emp_id}]}) or {}
    emp_name = str(emp.get("name") or emp_id)
    emp_desig = str(emp.get("designation") or "Staff")
    emp_group = str(emp.get("groupName") or shift_group_context(emp_id).get("groupName") or "")

    proof_meta = None
    if file and file.filename:
        orig_name = Path(file.filename).name
        ext = os.path.splitext(orig_name)[1].lower()
        if ext not in _ALLOWED_DENIAL_EXTS:
            raise HTTPException(400, "Only Image (.png, .jpg, .jpeg, .webp) or PDF (.pdf) supporting documents are allowed.")
        content = await file.read()
        if len(content) > _MAX_DENIAL_BYTES:
            raise HTTPException(400, "Supporting document exceeds 10 MB limit.")
        _TRAINING_DENIAL_UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
        safe_stem = re.sub(r"[^A-Za-z0-9._ -]+", "_", Path(orig_name).stem).strip(" .") or "proof"
        stored_name = f"{uuid.uuid4().hex}_{safe_stem}{ext}"
        dest = (_TRAINING_DENIAL_UPLOAD_DIR / stored_name).resolve()
        if dest.parent != _TRAINING_DENIAL_UPLOAD_DIR:
            raise HTTPException(400, "Invalid filename.")
        dest.write_bytes(content)
        proof_meta = {
            "name": orig_name,
            "storedName": stored_name,
            "contentType": file.content_type or ("application/pdf" if ext == ".pdf" else "image/png"),
            "extension": ext,
            "size": len(content),
            "isImage": ext in {".png", ".jpg", ".jpeg", ".webp"},
        }

    actor_id = clean_id(user.get("employeeId") or user.get("userId"))
    actor_name = str(user.get("name") or actor_id or "System")
    now = datetime.utcnow()
    doc = {
        "employeeId": emp_id,
        "employeeName": emp_name,
        "designation": emp_desig,
        "groupName": emp_group,
        "trainingName": tr_name,
        "trainingId": str(trainingId or "").strip(),
        "startDate": str(startDate or "").strip(),
        "endDate": str(endDate or startDate or "").strip(),
        "financialYear": str(financialYear or "").strip(),
        "reason": reason_clean,
        "proofFile": proof_meta,
        "recordedBy": actor_id,
        "recordedByName": actor_name,
        "recordedAt": now,
    }
    res = _training_denial_collection().insert_one(doc)
    return {
        "id": str(res.inserted_id),
        "message": f"Training denial registered for {emp_name}.",
        "proofAttached": bool(proof_meta),
    }


@router.get("/denials/proof/{denial_id}")
def get_training_denial_proof(denial_id: str, user=Depends(get_authenticated_user)):
    if not ObjectId.is_valid(denial_id):
        raise HTTPException(400, "Invalid denial ID")
    doc = _training_denial_collection().find_one({"_id": ObjectId(denial_id)})
    if not doc or not doc.get("proofFile"):
        raise HTTPException(404, "Supporting document not found")
    proof = doc["proofFile"]
    stored = str(proof.get("storedName") or "")
    candidate = (_TRAINING_DENIAL_UPLOAD_DIR / stored).resolve()
    if candidate.parent != _TRAINING_DENIAL_UPLOAD_DIR or not candidate.is_file():
        raise HTTPException(404, "Supporting file is unavailable on disk")
    safe_name = re.sub(r"[^A-Za-z0-9._ -]+", "_", str(proof.get("name") or "proof")).strip() or "proof"
    return FileResponse(
        path=str(candidate),
        media_type=proof.get("contentType") or "application/octet-stream",
        headers={"Content-Disposition": f'inline; filename="{safe_name}"'},
    )


@router.delete("/denials/{denial_id}")
def delete_training_denial(denial_id: str, user=Depends(get_authenticated_user)):
    if not ObjectId.is_valid(denial_id):
        raise HTTPException(400, "Invalid denial ID")
    doc = _training_denial_collection().find_one({"_id": ObjectId(denial_id)})
    if not doc:
        raise HTTPException(404, "Denial record not found")
    proof = doc.get("proofFile")
    if proof and proof.get("storedName"):
        candidate = (_TRAINING_DENIAL_UPLOAD_DIR / str(proof["storedName"])).resolve()
        if candidate.parent == _TRAINING_DENIAL_UPLOAD_DIR and candidate.is_file():
            try:
                candidate.unlink()
            except OSError:
                pass
    _training_denial_collection().delete_one({"_id": ObjectId(denial_id)})
    return {"message": "Denial record removed"}
