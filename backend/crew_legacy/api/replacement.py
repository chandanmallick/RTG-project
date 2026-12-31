from fastapi import APIRouter, HTTPException, Depends, File, Form, Query, UploadFile
from pathlib import Path
import os
from bson import ObjectId
from crew_legacy.admin_logic.auth_utils import check_replacement_access, get_authenticated_user, get_current_user
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo
from typing import Optional
from crew_legacy.admin_logic.notification_service import notify_all, send_replacement_duty_email
import re
import uuid

import pytz

import logging
logger = logging.getLogger("replacement")
IST = pytz.timezone("Asia/Kolkata")


from crew_legacy.database.database_mongo import (
    leave_request_collection,
    employee_daily_collection,
    employee_collection,
    compensatory_off_collection,
    duty_denial_collection,
    duty_notification_collection,
    duty_switch_collection,
    duty_balance_ledger_collection,
    duty_exchange_request_collection,
    organization_shift_group_collection,
    organization_unit_collection,
    roster_group_collection,
    system_settings_collection,

    holiday_master_collection,

    page_access_collection,
    training_nomination_history_collection,
    sports_application_collection,
)

router = APIRouter()

def clean_id(val):
    return str(val or "").strip()

ACTIVE_LEAVE_STATUSES = {"Applied", "Forwarded", "Forwarded by SIC", "Approved"}


def organization_units():
    units = list(organization_unit_collection.find({"isActive": {"$ne": False}}))
    return units, {str(item["_id"]): item for item in units}


def organization_lineage(unit_id: str, unit_map: dict):
    result = []
    current_id = str(unit_id or "")
    visited = set()
    while current_id and current_id in unit_map and current_id not in visited:
        visited.add(current_id)
        unit = unit_map[current_id]
        result.append(unit)
        current_id = str(unit.get("parentId") or "")
    return result


def group_organization_context(group_name: str):
    """Return the group's direct reporting unit and every authority above it."""
    mapping = organization_shift_group_collection.find_one({"groupName": group_name}) or {}
    unit_id = str(mapping.get("organizationUnitId") or "")
    _, unit_map = organization_units()
    lineage = organization_lineage(unit_id, unit_map)
    authority_ids = []
    authority_levels = []
    for unit in lineage:
        heads = normalized_categories(unit.get("headEmployeeIds"))
        authority_ids.extend(heads)
        authority_levels.append({
            "unitId": str(unit["_id"]),
            "unitName": unit.get("name"),
            "unitType": unit.get("unitType"),
            "headEmployeeIds": heads,
        })
    unique_authority_ids = list(dict.fromkeys(value for value in authority_ids if value))
    authority_names = {
        str(person.get("userId") or person.get("employeeId") or ""): person.get("name")
        for person in employee_collection.find(
            {"$or": [
                {"userId": {"$in": unique_authority_ids}},
                {"employeeId": {"$in": unique_authority_ids}},
            ]},
            {"userId": 1, "employeeId": 1, "name": 1},
        )
    } if unique_authority_ids else {}
    for level in authority_levels:
        level["headEmployeeNames"] = [
            authority_names.get(value, value) for value in level["headEmployeeIds"]
        ]
    department = next((item for item in lineage if item.get("unitType") == "department"), None)
    section = next((item for item in lineage if item.get("unitType") == "section"), None)
    vertical = next((item for item in lineage if item.get("unitType") == "vertical"), None)
    return {
        "groupName": group_name,
        "directUnitId": unit_id,
        "directUnitName": (lineage[0].get("name") if lineage else mapping.get("organizationUnitName")),
        "directUnitType": (lineage[0].get("unitType") if lineage else mapping.get("organizationUnitType")),
        "departmentId": str(department["_id"]) if department else "",
        "departmentName": department.get("name") if department else "",
        "sectionId": str(section["_id"]) if section else "",
        "sectionName": section.get("name") if section else "",
        "verticalId": str(vertical["_id"]) if vertical else "",
        "verticalName": vertical.get("name") if vertical else "",
        "authorityIds": unique_authority_ids,
        "authorityNames": [authority_names.get(value, value) for value in unique_authority_ids],
        "authorityLevels": authority_levels,
    }


def employee_current_organization(employee: dict):
    """Resolve current master assignment; never infer it from roster history."""
    employee_id = str(employee.get("userId") or employee.get("employeeId") or "")
    try:
        from crew_legacy.api.admin_api import resolve_employee_organization
        resolved = resolve_employee_organization(
            employee.get("manualFunctionIds", employee.get("functionIds")),
            employee_id,
        )
    except Exception:
        resolved = {}
    result = {
        "departmentIds": normalized_categories(resolved.get("departmentIds") or employee.get("departmentIds")),
        "departments": normalized_categories(resolved.get("departments") or employee.get("departments") or employee.get("department")),
        "sectionIds": normalized_categories(resolved.get("sectionIds") or employee.get("sectionIds")),
        "sections": normalized_categories(resolved.get("sections") or employee.get("sections")),
        "verticalIds": normalized_categories(resolved.get("verticalIds") or employee.get("verticalIds")),
        "verticals": normalized_categories(resolved.get("verticals") or employee.get("verticals") or employee.get("vertical")),
        "functionIds": normalized_categories(resolved.get("functionIds") or employee.get("functionIds")),
        "reportingOfficerIds": normalized_categories(
            resolved.get("reportingOfficerIds") or employee.get("reportingOfficerIds") or employee.get("reportingOfficerId")
        ),
        "intermediaryReportingId": resolved.get("intermediaryReportingId") or employee.get("intermediaryReportingId"),
        "hodId": resolved.get("hodId") or employee.get("hodId"),
    }
    authority_ids = list(dict.fromkeys(
        value for value in (
            result["reportingOfficerIds"]
            + [result.get("intermediaryReportingId"), result.get("hodId")]
        ) if value
    ))
    people = {
        str(person.get("userId") or person.get("employeeId") or ""): person.get("name")
        for person in employee_collection.find(
            {"$or": [{"userId": {"$in": authority_ids}}, {"employeeId": {"$in": authority_ids}}]},
            {"userId": 1, "employeeId": 1, "name": 1},
        )
    } if authority_ids else {}
    result["authorityIds"] = authority_ids
    result["authorityNames"] = [people.get(value, value) for value in authority_ids]
    return result


def historical_shift_roles():
    """Past roster membership proves shift experience, but never current reporting."""
    roles = {}
    for group in roster_group_collection.find({}, {"shiftInCharge": 1, "members": 1}):
        sic = group.get("shiftInCharge") or {}
        sic_id = str(sic.get("employeeId") or "").strip()
        if sic_id:
            roles.setdefault(sic_id, set()).add("sic")
        for member in group.get("members") or []:
            employee_id = str(member.get("employeeId") or "").strip()
            if employee_id:
                roles.setdefault(employee_id, set()).add("shift_engineer")
    return roles


def active_shift_memberships():
    """Return current active roster roles and groups, separate from history."""
    memberships = {}
    for group in roster_group_collection.find(
        {"isActive": True},
        {"groupName": 1, "shiftInCharge": 1, "members": 1},
    ):
        group_name = str(group.get("groupName") or "").strip()
        sic = group.get("shiftInCharge") or {}
        sic_id = str(sic.get("employeeId") or "").strip()
        if sic_id:
            entry = memberships.setdefault(sic_id, {"roles": set(), "groups": set()})
            entry["roles"].add("sic")
            if group_name:
                entry["groups"].add(group_name)
        for member in group.get("members") or []:
            employee_id = str(member.get("employeeId") or "").strip()
            if not employee_id:
                continue
            entry = memberships.setdefault(employee_id, {"roles": set(), "groups": set()})
            entry["roles"].add("shift_engineer")
            if group_name:
                entry["groups"].add(group_name)
    return memberships


def replacement_authority_ids(leave: dict):
    group_context = group_organization_context(leave.get("groupName"))
    values = list(group_context.get("authorityIds") or [])
    values.extend(controlling_officer_ids(str(leave.get("employeeId") or "")))
    values.extend(group_shift_in_charge_ids(leave.get("date"), leave.get("groupName")))
    return list(dict.fromkeys(str(value).strip() for value in values if str(value).strip()))


def has_replacement_authority(user: dict, leave: dict):
    actor_id = str(user.get("employeeId") or user.get("userId") or "").strip()
    if not actor_id:
        return False
    user_role = str(user.get("role") or "").lower()
    # USER REQUIREMENT: Replacement approval will be like leave approval. DIC can approve or admin can.
    if actor_id in ["50041", "admin"] or user_role in ["admin", "dic", "dept_ic", "hod"] or bool(user.get("isDeptIC")) or bool(user.get("isLeaveAuthority")):
        return True
    return actor_id in replacement_authority_ids(leave)



def require_replacement_authority(user: dict, leave: dict):
    if not has_replacement_authority(user, leave):
        raise HTTPException(
            403,
            "Replacement access is limited to the reporting officer, Shift-in-Charge, Section/Vertical head, Department head or administrator",
        )


def normalized_categories(value):
    if isinstance(value, list):
        return [str(item).strip() for item in value if str(item).strip()]
    if value in [None, ""]:
        return []
    return [str(value).strip()]


def category_matches(category_value, keyword: str) -> bool:
    target = str(keyword or "").strip().lower()
    for item in normalized_categories(category_value):
        item_str = str(item or "").strip().lower()
        if not item_str:
            continue
        if target == "sic":
            tokens = [t.strip() for t in item_str.replace("&", " ").replace("/", " ").split()]
            if "sic" in tokens or item_str == "sic":
                return True
        elif target in ("shift engineer", "shift_engineer", "se"):
            if "shift engineer" in item_str or "shift_engineer" in item_str or item_str == "se":
                return True
        else:
            if target in item_str:
                return True
    return False


def employee_id_sort_key(value):
    text = str(value or "").strip()
    return (0, int(text)) if text.isdigit() else (1, text.lower())


def date_difference_days(later_date: str, earlier_date: str):
    if not later_date or not earlier_date:
        return None
    try:
        return (datetime.strptime(later_date, "%Y-%m-%d") - datetime.strptime(earlier_date, "%Y-%m-%d")).days
    except (TypeError, ValueError):
        return None


def utc_naive(value):
    if not isinstance(value, datetime):
        return value
    if value.tzinfo is not None:
        return value.astimezone(pytz.UTC).replace(tzinfo=None)
    return value


def api_datetime(value):
    """Return stored UTC datetimes with an explicit zone for browser clients."""
    if not isinstance(value, datetime):
        return value
    aware = value if value.tzinfo is not None else value.replace(tzinfo=timezone.utc)
    return aware.astimezone(timezone.utc).isoformat().replace("+00:00", "Z")


def api_decision_history(history):
    return [
        {**item, "actedAt": api_datetime(item.get("actedAt"))}
        for item in (history or [])
        if isinstance(item, dict)
    ]


def controlling_officer_ids(employee_id: str, duty_date: str = "", group_name: str = ""):
    employee_id = str(employee_id or "").strip()
    if not employee_id:
        return []
    employee = employee_collection.find_one(
        {"$or": [{"userId": employee_id}, {"employeeId": employee_id}]},
        {
            "reportingOfficerIds": 1,
            "reportingOfficerId": 1,
            "intermediaryReportingId": 1,
            "hodId": 1,
            "functionIds": 1,
            "manualFunctionIds": 1,
        },
    ) or {}
    values = []
    try:
        from crew_legacy.api.admin_api import resolve_employee_organization
        resolved = resolve_employee_organization(
            employee.get("manualFunctionIds", employee.get("functionIds")),
            employee_id,
        )
        values.extend(resolved.get("reportingOfficerIds") or [])
        if resolved.get("intermediaryReportingId"):
            values.append(resolved.get("intermediaryReportingId"))
        if resolved.get("hodId"):
            values.append(resolved.get("hodId"))
    except Exception:
        pass
    values.extend(normalized_categories(
        employee.get("reportingOfficerIds") or employee.get("reportingOfficerId")
    ))
    if employee.get("intermediaryReportingId"):
        values.append(employee.get("intermediaryReportingId"))
    if employee.get("hodId"):
        values.append(employee.get("hodId"))

    values = [str(value).strip() for value in values if value]
    if duty_date and group_name:
        shift_controllers = employee_daily_collection.find({
            "date": duty_date,
            "$or": [
                {"groupName": group_name, "isSIC": True},
                {
                    "isActingSIC": True,
                    "$or": [{"groupName": group_name}, {"actingSICGroup": group_name}],
                },
            ],
        }, {"employeeId": 1, "userId": 1})
        for record in shift_controllers:
            s_id = str(record.get("userId") or record.get("employeeId") or "").strip()
            if s_id:
                values.append(s_id)
    return [value for value in dict.fromkeys(values) if value and value != employee_id]


def employee_by_id(employee_id: str):
    employee_id = str(employee_id or "").strip()
    if not employee_id:
        return {}
    return employee_collection.find_one({
        "$or": [{"userId": employee_id}, {"employeeId": employee_id}],
    }) or {}


def employee_id_filter(employee_id: str):
    return {"$regex": rf"^\s*{re.escape(str(employee_id or '').strip())}\s*$"}


def has_duty_switch_authority(user: dict, duty_date: str):
    actor = str(user.get("employeeId") or user.get("userId") or "").strip()
    if str(user.get("role") or "").lower() == "admin" or actor == "50041":
        return True
    return bool(employee_daily_collection.find_one({
        "date": duty_date,
        "departmentIC.employeeId": employee_id_filter(actor),
    }))


def require_duty_switch_authority(user: dict, duty_date: str):
    actor = str(user.get("employeeId") or user.get("userId") or "").strip()
    if not has_duty_switch_authority(user, duty_date):
        raise HTTPException(403, "Only the Leave Approving Authority or an administrator can change duty")
    return actor


def group_shift_in_charge_ids(duty_date: str, group_name: str):
    if not duty_date or not group_name:
        return []
    records = employee_daily_collection.find(
        {
            "date": duty_date,
            "$or": [
                {"groupName": group_name, "isSIC": True},
                {
                    "isActingSIC": True,
                    "$or": [{"groupName": group_name}, {"actingSICGroup": group_name}],
                },
            ],
        },
        {"employeeId": 1},
    )
    return list(dict.fromkeys(
        str(item.get("employeeId") or "").strip()
        for item in records
        if str(item.get("employeeId") or "").strip()
    ))


def leave_requires_sic(leave, daily):
    """Identify the absent SIC independently of replacement decisions."""
    employee_id = str(leave.get("employeeId") or "")
    if (daily or {}).get("isSIC") or leave.get("isSIC"):
        return True
    if employee_id in group_shift_in_charge_ids(leave.get("date"), leave.get("groupName")):
        return True
    return bool(roster_group_collection.find_one({
        "groupName": leave.get("groupName"), "isActive": True,
        "shiftInCharge.employeeId": employee_id,
    }))


def daily_department_ic_ids(*daily_records):
    return list(dict.fromkeys(
        str((record.get("departmentIC") or {}).get("employeeId") or "").strip()
        for record in daily_records
        if str((record.get("departmentIC") or {}).get("employeeId") or "").strip()
    ))


def is_actor_dic_or_reporting_officer(actor_id: str, item: dict):
    if not actor_id:
        return False
    if actor_id in ["50041", "admin"]:
        return True
    first_id = str((item.get("firstEmployee") or {}).get("employeeId") or "")
    second_id = str((item.get("secondEmployee") or {}).get("employeeId") or "")
    controllers = controlling_officer_ids(first_id) + controlling_officer_ids(second_id)
    if actor_id in controllers:
        return True
    emp = employee_by_id(actor_id) or {}
    role = str(emp.get("role") or "").lower()
    if role in ["admin", "dic", "dept_ic", "hod"] or emp.get("isDeptIC") or emp.get("isLeaveAuthority"):
        return True
    return False


def exchange_request_summary(item: dict, actor_id: str = ""):
    stage = item.get("stage") or "other_employee"
    actor_id = str(actor_id or "").strip()
    can_act = False
    actor_role = ""
    is_dic = is_actor_dic_or_reporting_officer(actor_id, item)
    if item.get("status") == "Pending":
        if stage == "other_employee":
            if actor_id == str((item.get("secondEmployee") or {}).get("employeeId") or ""):
                can_act, actor_role = True, "Exchange employee"
            elif is_dic:
                can_act, actor_role = True, "DIC / Reporting Officer (Admin Override)"
        elif stage == "sic":
            pending = [entry for entry in item.get("sicApprovals") or [] if entry.get("status") == "Pending"]
            if any(actor_id in normalized_categories(entry.get("employeeIds")) for entry in pending):
                can_act, actor_role = True, "Shift-in-Charge"
            elif is_dic:
                can_act, actor_role = True, "DIC / Reporting Officer"
        elif stage == "dic":
            pending = [entry for entry in item.get("dicApprovals") or [] if entry.get("status") == "Pending"]
            if any(actor_id in normalized_categories(entry.get("employeeIds")) for entry in pending) or is_dic:
                can_act, actor_role = True, "Leave Approving Authority / Reporting Officer"
        elif is_dic:
            can_act, actor_role = True, "DIC / Reporting Officer"
    return {
        "id": str(item.get("_id")),
        "requestId": item.get("requestId"),
        "date": item.get("date"),
        "firstEmployee": item.get("firstEmployee") or {},
        "secondEmployee": item.get("secondEmployee") or {},
        "reason": item.get("reason"),
        "status": item.get("status"),
        "stage": stage,
        "requestedBy": item.get("requestedBy"),
        "requestedAt": api_datetime(item.get("requestedAt")),
        "updatedAt": api_datetime(item.get("updatedAt")),
        "sicApprovals": item.get("sicApprovals") or [],
        "dicApprovals": item.get("dicApprovals") or [],
        "decisionHistory": api_decision_history(item.get("decisionHistory")),
        "canAct": can_act,
        "actorRole": actor_role,
        "isDIC": is_dic,
    }


def mail_address(employee):
    return str((employee or {}).get("gmail") or (employee or {}).get("email") or "").strip()


def display_shift_name(value):
    duty = str(value or "").strip()
    normalized = duty.lower().replace(" ", "")
    if normalized in {"m", "m1", "m2", "morning", "morningshift"}:
        return "Morning"
    if normalized in {"e", "e1", "e2", "evening", "eveningshift"}:
        return "Evening"
    if normalized in {"n", "n1", "n2", "night", "nightshift"}:
        return "Night"
    return duty or "Shift"


def replacement_mail_recipients(replacement_employee, leave, duty_date, group_name):
    """Replacement, affected employee, reporting chain, SIC and DIC/heads."""
    replacement_id = str(replacement_employee.get("userId") or replacement_employee.get("employeeId") or "")
    leave_id = str(leave.get("employeeId") or "")
    reporting_ids = list(dict.fromkeys([
        *controlling_officer_ids(replacement_id),
        *replacement_authority_ids(leave),
    ]))
    sic_ids = group_shift_in_charge_ids(duty_date, group_name)

    people = [replacement_employee, employee_by_id(leave_id)]
    people.extend(employee_by_id(value) for value in reporting_ids)
    people.extend(employee_by_id(value) for value in sic_ids)

    recipients = []
    seen = set()
    for person in people:
        email = mail_address(person)
        key = email.lower()
        if email and key not in seen:
            seen.add(key)
            recipients.append(email)
    return recipients, reporting_ids, sic_ids


def auto_accept_pending_duty_notifications():
    now = datetime.utcnow()
    result = duty_notification_collection.update_many(
        {
            "status": "Pending",
            "cutoffTime": {"$lte": now},
        },
        {
            "$set": {
                "status": "Accepted",
                "decision": "Auto accepted at 16:00 cutoff",
                "autoAccepted": True,
                "updatedAt": now,
            },
            "$push": {
                "decisionHistory": {
                    "action": "AutoAccepted",
                    "actedBy": "SYSTEM",
                    "actorRole": "System",
                    "actedAt": now,
                }
            },
        },
    )
    return result.modified_count


def release_replacement_assignment(leave, reason: str, acted_by: str, actor_role: str):
    replacement = leave.get("replacement") or {}
    replacement_id = replacement.get("employeeId")
    leave_date = leave.get("date")
    if not replacement_id or not leave_date:
        return

    consumed_credit = compensatory_off_collection.find_one({
        "employeeId": replacement_id,
        "reference.leaveRequestId": str(leave["_id"]),
        "status": {"$in": ["Reserved", "Used"]},
    })
    if consumed_credit:
        raise HTTPException(409, "Assignment cannot be changed because its C-OFF credit is reserved or used")

    compensatory_off_collection.delete_many({
        "employeeId": replacement_id,
        "reference.leaveRequestId": str(leave["_id"]),
        "status": "Available",
    })

    daily = employee_daily_collection.find_one({
        "employeeId": replacement_id,
        "date": leave_date,
    }) or {}
    original = daily.get("replacementOriginal") or {}
    created_by_replacement = bool(
        daily.get("replacementCreatedDaily")
        or (
            daily.get("replacementDuty")
            and not original
            and not daily.get("attachedRosterId")
            and not daily.get("isFinalRoster")
            and not daily.get("rosterVersion")
        )
    )
    if created_by_replacement:
        employee_daily_collection.delete_one({"_id": daily["_id"]})
    else:
        restore = {}
        unset = {
            "replacementDuty": "",
            "replacementMode": "",
            "halfDuty": "",
            "replacementFor": "",
            "replacementOriginal": "",
            "replacementCreatedDaily": "",
        }
        for field in ("assignedDuty", "groupName", "rosterId"):
            if field in original:
                restore[field] = original[field]
            elif field == "rosterId":
                unset[field] = ""
        update = {"$unset": unset}
        if restore:
            update["$set"] = restore
        employee_daily_collection.update_one({"_id": daily.get("_id")}, update)

    now = datetime.utcnow()
    audit = {
        **replacement,
        "releasedOn": now,
        "releaseReason": reason,
        "releasedBy": acted_by,
        "releasedByRole": actor_role,
    }
    leave_request_collection.update_one(
        {"_id": leave["_id"]},
        {
            "$set": {"replacement": None, "replacementAssigned": False},
            "$push": {"replacementAssignmentHistory": audit},
        },
    )
    employee_daily_collection.update_one(
        {"employeeId": leave.get("employeeId"), "date": leave_date},
        {"$set": {"replacementAssigned": False}},
    )


def calculate_expiry(earned_date_str):
    from datetime import datetime

    earned = datetime.strptime(earned_date_str, "%Y-%m-%d")

    next_year = earned.year + 1

    return f"{next_year}-03-31"


OFF_DUTIES = {"OFF", "O1", "O2"}
SHIFT_DUTIES = {"MORNING", "EVENING", "NIGHT", "M1", "M2", "E1", "E2", "N1", "N2"}


def normalized_duty(value):

    return str(value or "").strip().upper()





MORNING_EVENING_DUTIES = {"MORNING", "EVENING", "M1", "M2", "E1", "E2"}

NIGHT_DUTIES = {"NIGHT", "N1", "N2"}

EXEMPT_NEXT_DAY_DUTIES = {"OFF", "O1", "O2", "REST", "EXEMPT", "EXEMPTED", "REVOKED"}





def is_holiday_date(date_str: str) -> bool:

    if not date_str:

        return False

    if holiday_master_collection.find_one({"date": date_str}):

        return True

    return bool(employee_daily_collection.find_one({"date": date_str, "isHoliday": "Y"}))





def is_day_before_holiday(date_str: str) -> bool:

    try:

        dt = datetime.strptime(date_str, "%Y-%m-%d")

    except ValueError:

        return False

    next_day = (dt + timedelta(days=1)).strftime("%Y-%m-%d")

    return is_holiday_date(next_day)





def is_next_day_duty_exempted(employee_id: str, duty_date: str) -> bool:

    """Rule 5: Check if the employee's next-day duty after a Night allocation is exempted/revoked."""

    try:

        next_date = (datetime.strptime(duty_date, "%Y-%m-%d") + timedelta(days=1)).strftime("%Y-%m-%d")

    except ValueError:

        return False

    next_rec = employee_daily_collection.find_one({

        "employeeId": employee_id_filter(employee_id),

        "date": next_date,

    })

    if not next_rec:

        return False

    if next_rec.get("nextDayDutyExempted") or next_rec.get("dutyRevoked") or next_rec.get("isExempted"):

        return True

    last_switch = next_rec.get("lastDutySwitch") or {}

    prev_duty = normalized_duty((last_switch.get("previous") or {}).get("assignedDuty"))

    curr_duty = normalized_duty(next_rec.get("assignedDuty"))

    if prev_duty in SHIFT_DUTIES and curr_duty in EXEMPT_NEXT_DAY_DUTIES:

        return True

    return False





def revoke_previous_night_additional_comp_off(employee_id: str, duty_date: str, reason: str = "") -> int:

    """Rule 5: If next-day duty is revoked/exempted, remove any Available Night Additional-duty C-OFF from the previous day."""

    try:

        prev_date = (datetime.strptime(duty_date, "%Y-%m-%d") - timedelta(days=1)).strftime("%Y-%m-%d")

    except ValueError:

        return 0

    existing = list(compensatory_off_collection.find({

        "employeeId": employee_id_filter(employee_id),

        "earnedDate": prev_date,

        "reference.type": "AdditionalManpower",

        "status": "Available",

    }))

    removed = 0

    for credit in existing:

        assigned = normalized_duty((credit.get("reference") or {}).get("assignedDuty"))

        if assigned in NIGHT_DUTIES:

            compensatory_off_collection.delete_one({"_id": credit["_id"]})

            removed += 1

            credit_id = str(credit["_id"])

            duty_switch_collection.update_many(

                {"compOffId": credit_id},

                {"$set": {"compOffAwarded": False, "compOffRevoked": True, "compOffRevokedReason": reason or "Next day duty exempted/revoked"}},

            )

            employee_daily_collection.update_one(

                {"employeeId": employee_id_filter(employee_id), "date": prev_date, "lastDutySwitch.compOffId": credit_id},

                {"$set": {"lastDutySwitch.compOffAwarded": False, "lastDutySwitch.compOffRevoked": True}},

            )

    return removed





def evaluate_replacement_comp_off(

    *,

    employee_id: str,

    duty_date: str,

    assigned_duty: str,

    previous_duty: str = None,

    half_duty: bool = False,

    mode: str = "normal",

) -> tuple[bool, Optional[str]]:

    """Evaluate Rules 1, 2, 3, 4, 7 for Replacement employees."""

    if mode == "double":

        return True, "Double Duty"



    norm_assigned = normalized_duty(assigned_duty)

    norm_prev = normalized_duty(previous_duty)

    try:

        dt = datetime.strptime(duty_date, "%Y-%m-%d")

        weekday = dt.strftime("%A")

    except ValueError:

        return False, None



    is_holiday = is_holiday_date(duty_date)

    is_weekend = weekday in {"Saturday", "Sunday"}

    is_off_orig = norm_prev in OFF_DUTIES



    # Rules 1 & 7: Morning or Evening

    if norm_assigned in MORNING_EVENING_DUTIES:

        if is_holiday:

            return True, "Holiday Replacement Duty"

        if is_weekend or is_off_orig:

            return True, "OFF / Weekend Replacement Duty"

        # Rule 7: Weekdays (non-holiday) -> No C-OFF

        return False, None



    # Rules 2, 3, 4: Night

    if norm_assigned in NIGHT_DUTIES:

        if weekday == "Saturday":

            return True, "Saturday OFF Night Replacement"

        if weekday == "Friday":

            if half_duty:

                return True, "Friday Night + Half Duty Declaration"

            return False, None

        if is_day_before_holiday(duty_date):

            if half_duty:

                return True, "Day Before Holiday Night + Half Duty Declaration"

            return False, None

        if is_holiday:

            return True, "Holiday Night Replacement"

        return False, None



    return False, None



def award_off_day_comp_off(
    *,
    employee_id: str,
    duty_date: str,
    previous_duty,
    assigned_duty,
    group_name: str,
    switch_id: str,
    source: str,
    reference_type: str = "DutySwitch",
    reference_extra: Optional[dict] = None,
):
    """Create one compatible C-OFF credit when a shift member works a rostered OFF day."""
    if (
        normalized_duty(previous_duty) not in OFF_DUTIES
        or normalized_duty(assigned_duty) not in SHIFT_DUTIES
        or not str(group_name or "").strip()
    ):
        return None

    employee = employee_by_id(employee_id) or {}
    existing = compensatory_off_collection.find_one({
        "employeeId": employee_id_filter(employee_id),
        "earnedDate": duty_date,
        "status": {"$in": ["Available", "Reserved", "Used"]},
    })
    if existing:
        return str(existing["_id"])

    credit = {
        "employeeId": str(employee_id),
        "employeeName": employee.get("name"),
        "designation": employee.get("designation"),
        "earnedDate": duty_date,
        "expiryDate": calculate_expiry(duty_date),
        "status": "Available",
        "reason": "Duty assigned on rostered OFF day",
        "dutyType": str(employee.get("dutyType") or "Shift"),
        "reference": {
            "type": reference_type,
            "source": source,
            "previousDuty": previous_duty,
            "assignedDuty": assigned_duty,
            **({"dutySwitchId": switch_id} if switch_id else {}),
            **(reference_extra or {}),
        },
        "createdOn": datetime.utcnow(),
    }
    inserted = compensatory_off_collection.insert_one(credit)
    return str(inserted.inserted_id)


def ensure_duty_switch_comp_off_releasable(employee_id: str, duty_date: str):
    query = {
        "employeeId": employee_id_filter(employee_id),
        "earnedDate": duty_date,
        "reference.type": "DutySwitch",
    }
    consumed = compensatory_off_collection.find_one({
        **query,
        "status": {"$in": ["Reserved", "Used"]},
    })
    if consumed:
        raise HTTPException(
            409,
            "This duty cannot be moved because its C-OFF credit is already reserved or used",
        )


def clear_available_duty_switch_comp_off(employee_id: str, duty_date: str):
    """Remove a switch-created credit if its qualifying duty is moved away again."""
    ensure_duty_switch_comp_off_releasable(employee_id, duty_date)
    query = {
        "employeeId": employee_id_filter(employee_id),
        "earnedDate": duty_date,
        "reference.type": "DutySwitch",
    }
    return compensatory_off_collection.delete_many({
        **query,
        "status": "Available",
    }).deleted_count



# =========================================================
# GET LEAVES REQUIRING REPLACEMENT
# =========================================================
@router.get("/duty-switch/options")
def duty_switch_options(
    date: str = Query(...),
    user=Depends(get_authenticated_user),
):
    try:
        datetime.strptime(date, "%Y-%m-%d")
    except ValueError as exc:
        raise HTTPException(400, "Date must use YYYY-MM-DD format") from exc

    records = list(employee_daily_collection.find(
        {"date": date},
        {
            "_id": 0,
            "employeeId": 1,
            "name": 1,
            "designation": 1,
            "groupName": 1,
            "assignedDuty": 1,
            "leaveStatus": 1,
            "replacementDuty": 1,
            "replacementRequired": 1,
            "vacatedDuty": 1,
            "vacancyReason": 1,
            "vacancyReplacement": 1,
            "isSIC": 1,
            "isActingSIC": 1,
        },
    ).sort([("groupName", 1), ("name", 1)]))
    memberships = active_shift_memberships()
    return [
        {
            **record,
            "employeeId": str(record.get("employeeId") or "").strip(),
            "onLeave": record.get("leaveStatus") in ACTIVE_LEAVE_STATUSES,
            "isSIC": bool(
                record.get("isSIC")
                or "sic" in memberships.get(
                    str(record.get("employeeId") or "").strip(), {}
                ).get("roles", set())
            ),
        }
        for record in records
        if str(record.get("employeeId") or "").strip()
    ]


@router.put("/duty-switch/acting-sic")
def assign_acting_sic_for_duty_move(
    payload: dict,
    user=Depends(get_authenticated_user),
):
    duty_date = str(payload.get("date") or "").strip()
    group_name = str(payload.get("groupName") or "").strip()
    moved_sic_id = str(payload.get("movedSICEmployeeId") or "").strip()
    acting_sic_id = str(payload.get("actingSICEmployeeId") or "").strip()
    target_shift = str(payload.get("shift") or "").strip()
    reason = str(payload.get("reason") or "").strip()
    clear = bool(payload.get("clear"))

    try:
        datetime.strptime(duty_date, "%Y-%m-%d")
    except ValueError as exc:
        raise HTTPException(400, "Date must use YYYY-MM-DD format") from exc

    actor = require_duty_switch_authority(user, duty_date)

    if clear:
        emp_filter = {"date": duty_date}
        if acting_sic_id:
            emp_filter["employeeId"] = employee_id_filter(acting_sic_id)
        elif group_name:
            emp_filter["groupName"] = group_name
            emp_filter["isActingSIC"] = True

        matching_dailies = list(employee_daily_collection.find(emp_filter))
        for d in matching_dailies:
            eid = clean_id(d.get("employeeId"))
            if not eid:
                continue

            # 1. Sports application release
            sports_application_collection.update_many(
                {
                    "$or": [
                        {"actingSICEmployee.employeeId": eid},
                        {"replacementEmployee.employeeId": eid},
                    ],
                    "$and": [
                        {"$or": [
                            {"startDate": {"$lte": duty_date}, "endDate": {"$gte": duty_date}},
                            {"replacementRequiredDates": duty_date},
                            {"selectedDates": duty_date},
                        ]}
                    ],
                },
                {"$set": {
                    "actingSICEmployee": None,
                    "replacementEmployee": None,
                    "replacementMode": None,
                    "updatedOn": datetime.utcnow(),
                }},
            )

            # 2. Training nomination release
            training_nomination_history_collection.update_many(
                {
                    "$or": [
                        {"actingSICEmployee.employeeId": eid},
                        {"replacementEmployee.employeeId": eid},
                    ],
                    "$and": [
                        {"$or": [
                            {"startDate": {"$lte": duty_date}, "endDate": {"$gte": duty_date}},
                            {"trainingDate": duty_date},
                            {"replacementRequiredDates": duty_date},
                            {"selectedDates": duty_date},
                        ]}
                    ],
                },
                {"$set": {
                    "actingSICEmployee": None,
                    "replacementEmployee": None,
                    "replacementMode": None,
                    "updatedOn": datetime.utcnow(),
                }},
            )

            # 3. Leave request release
            leave_request_collection.update_many(
                {
                    "date": duty_date,
                    "$or": [
                        {"actingSIC.employeeId": eid},
                        {"replacement.employeeId": eid},
                        {"replacementEmployee.employeeId": eid},
                    ],
                },
                {"$set": {
                    "actingSIC": None,
                    "replacement": None,
                    "replacementEmployee": None,
                    "replacementAssigned": False,
                    "updatedOn": datetime.utcnow(),
                }},
            )

            # 4. Absent person's daily doc
            employee_daily_collection.update_many(
                {
                    "date": duty_date,
                    "$or": [
                        {"actingSICEmployee.employeeId": eid},
                        {"replacementEmployee.employeeId": eid},
                    ],
                },
                {"$set": {
                    "replacementAssigned": False,
                    "replacementEmployee": None,
                    "actingSICEmployee": None,
                    "updatedOn": datetime.utcnow(),
                }},
            )

            # 5. Handle candidate's daily doc
            if d.get("replacementCreatedDaily"):
                employee_daily_collection.delete_one({"_id": d["_id"]})
            else:
                prev = (
                    d.get("sportsReplacementPreviousAssignment")
                    or d.get("trainingReplacementPreviousAssignment")
                    or d.get("previousAssignment")
                    or {}
                )
                restore_duty = prev.get("assignedDuty") or "General"
                restore_grp = prev.get("groupName") or "Other Employees"
                employee_daily_collection.update_one(
                    {"_id": d["_id"]},
                    {
                        "$set": {
                            "assignedDuty": restore_duty,
                            "actualStatus": restore_duty,
                            "groupName": restore_grp,
                            "isActingSIC": False,
                            "actingSICGroup": "",
                            "actingSICFor": None,
                            "actingSICAssignedBy": "",
                            "actingSICAssignedOn": None,
                            "replacementDuty": False,
                            "updatedOn": datetime.utcnow(),
                        },
                        "$unset": {
                            "replacementFor": "",
                            "sportsReplacement": "",
                            "trainingReplacement": "",
                            "replacementMode": "",
                        },
                    },
                )

            # 6. Cancel notification & dispatch revocation email
            try:
                dispatch_replacement_cancellation_mail(
                    employee_id=eid,
                    duty_date=duty_date,
                    assigned_duty=d.get("assignedDuty") or "Shift",
                    reason="Acting SIC designation removed by Administrator",
                    actor_id=actor,
                )
            except Exception:
                pass

        # Recalculate sequential pointers
        try:
            from crew_legacy.services.replacement_roster_service import recalculate_sequential_pointers
            recalculate_sequential_pointers(duty_date[:7])
        except Exception:
            pass

        return {"message": "Acting SIC designation removed successfully"}

    if not acting_sic_id:
        raise HTTPException(400, "Acting SIC employee ID is required")

    candidate_daily = employee_daily_collection.find_one({
        "employeeId": employee_id_filter(acting_sic_id), "date": duty_date,
    })
    if not candidate_daily:
        raise HTTPException(404, "Acting SIC must have a duty record on the selected date")
    if candidate_daily.get("leaveStatus") in ACTIVE_LEAVE_STATUSES:
        raise HTTPException(409, "An employee on leave cannot be assigned as Acting SIC")

    if not group_name:
        group_name = str(candidate_daily.get("groupName") or "").strip()

    candidate = employee_by_id(acting_sic_id) or candidate_daily
    moved_employee = (employee_by_id(moved_sic_id) or {}) if moved_sic_id else {}
    now = datetime.utcnow()
    acting_sic = {
        "employeeId": acting_sic_id,
        "name": candidate.get("name") or candidate_daily.get("name"),
        "designation": candidate.get("designation") or candidate_daily.get("designation"),
        "type": "temporary",
    }

    # Reset any previous acting SIC on this date and shift
    shift_val = target_shift or candidate_daily.get("assignedDuty")
    employee_daily_collection.update_many(
        {
            "date": duty_date,
            "employeeId": {"$ne": employee_id_filter(acting_sic_id)},
            "assignedDuty": shift_val,
            "isActingSIC": True,
        },
        {"$set": {
            "isActingSIC": False,
            "actingSICGroup": "",
            "actingSICFor": None,
        }}
    )

    if group_name:
        employee_daily_collection.update_many(
            {"date": duty_date, "groupName": group_name},
            {"$set": {"sic": acting_sic}},
        )

    for_info = {
        "employeeId": moved_sic_id or "",
        "name": (moved_employee.get("name") if moved_employee else moved_sic_id) or "Shift Vacancy",
        "reason": reason or "Designated Acting SIC for shift",
    }

    employee_daily_collection.update_one(
        {"_id": candidate_daily["_id"]},
        {"$set": {
            "isActingSIC": True,
            "actingSICGroup": group_name,
            "actingSICShift": shift_val,
            "actingSICFor": for_info,
            "actingSICAssignedBy": actor,
            "actingSICAssignedOn": now,
        }},
    )

    # Synchronize acting SIC onto active leave record if present
    sic_leave_query = {
        "date": duty_date,
        "isSIC": True,
        "finalStatus": {"$in": list(ACTIVE_LEAVE_STATUSES)},
    }
    if moved_sic_id:
        sic_leave_query["employeeId"] = employee_id_filter(moved_sic_id)
    elif group_name:
        sic_leave_query["groupName"] = group_name

    leave_doc = leave_request_collection.find_one(sic_leave_query)
    if leave_doc:
        leave_acting_sic = {
            "employeeId": acting_sic_id,
            "name": acting_sic["name"],
            "designation": acting_sic["designation"],
            "groupName": group_name,
            "date": duty_date,
            "assignedBy": actor,
            "assignedOn": now,
            "source": reason or "Acting SIC assignment",
            "scope": "shift",
        }
        leave_request_collection.update_one(
            {"_id": leave_doc["_id"]},
            {
                "$set": {"actingSIC": leave_acting_sic},
                "$push": {"actingSICHistory": leave_acting_sic},
            }
        )

    duty_switch_collection.insert_one({
        "date": duty_date,
        "employeeId": acting_sic_id,
        "employeeName": acting_sic["name"],
        "designation": acting_sic["designation"],
        "previous": {
            "assignedDuty": candidate_daily.get("assignedDuty"),
            "groupName": candidate_daily.get("groupName"),
            "isActingSIC": bool(candidate_daily.get("isActingSIC")),
        },
        "updated": {
            "assignedDuty": candidate_daily.get("assignedDuty"),
            "groupName": group_name,
            "isActingSIC": True,
        },
        "reason": reason or f"Acting SIC assigned for {shift_val or group_name}",
        "changedBy": actor,
        "changedOn": now,
        "source": "Acting SIC assignment",
        "movedSICEmployeeId": moved_sic_id,
    })

    try:
        authority_ids = list(dict.fromkeys(filter(None, [
            moved_sic_id,
            acting_sic_id,
            *replacement_authority_ids({"employeeId": moved_sic_id or acting_sic_id, "date": duty_date, "groupName": group_name}),
        ])))
        people = [employee_by_id(value) for value in authority_ids if value]
        notify_all(
            email_list=[mail_address(person) for person in people if mail_address(person)],
            employee_ids=authority_ids,
            subject=f"Acting Shift-in-Charge Designated - {group_name} - {duty_date}",
            message=(
                f"{acting_sic['name'] or acting_sic_id} has been designated as Acting Shift-in-Charge for {group_name or shift_val} "
                f"on {duty_date} in place of {for_info['name']}."
            ),
            ref_id=f"{duty_date}:{group_name}:{acting_sic_id}",
            action="/crew/calendar",
            type="ACTING_SIC",
            template_key="acting_sic_assigned",
            template_values={
                "replacement_person": f"{acting_sic['name']} ({acting_sic.get('designation') or 'Staff'}, Employee ID {acting_sic_id})",
                "replacement_name": acting_sic['name'],
                "replacement_designation": acting_sic.get("designation"),
                "replacement_employee_id": acting_sic_id,
                "shift_name": f"{shift_val} Shift",
                "date": duty_date,
                "duty_dates": duty_date,
                "leave_person": for_info["name"],
                "group_name": group_name,
            },
        )
    except Exception as notify_err:
        pass

    try:
        from crew_legacy.services.google_sheet_sync_service import sync_leave_or_replacement_update
        sync_leave_or_replacement_update(
            date_str=duty_date,
            employee_id=acting_sic_id,
            duty_or_leave=shift_val or "Morning",
            is_leave=False,
            is_replacement=True,
            employee_name=acting_sic.get("name"),
            note=f"Acting SIC for {group_name or shift_val}",
        )
    except Exception:
        pass

    return {"message": "Acting SIC assigned successfully", "actingSIC": acting_sic}


@router.get("/duty-switch/vacancy/candidates")
def vacated_duty_candidates(
    date: str = Query(...),
    user=Depends(get_authenticated_user),
):
    """Return every active employee, enriched with their duty on the vacancy date."""
    try:
        datetime.strptime(date, "%Y-%m-%d")
    except ValueError as exc:
        raise HTTPException(400, "Date must use YYYY-MM-DD format") from exc
    require_duty_switch_authority(user, date)
    daily_records = {
        str(item.get("employeeId") or "").strip(): item
        for item in employee_daily_collection.find({"date": date})
        if str(item.get("employeeId") or "").strip()
    }
    active_leave_ids = {
        str(item.get("employeeId") or "").strip()
        for item in leave_request_collection.find({
            "date": date,
            "finalStatus": {"$in": list(ACTIVE_LEAVE_STATUSES)},
        }, {"employeeId": 1})
    }
    result = []
    seen = set()
    from crew_legacy.services.replacement_roster_service import get_active_shift_group_member_ids
    excluded_group_ids = get_active_shift_group_member_ids()
    for employee in employee_collection.find({"isActive": {"$ne": False}}).sort("name", 1):
        employee_id = str(employee.get("userId") or employee.get("employeeId") or "").strip()
        if not employee_id or employee_id in seen or employee_id in excluded_group_ids:
            continue
        seen.add(employee_id)
        daily = daily_records.get(employee_id) or {}
        result.append({
            "employeeId": employee_id,
            "name": employee.get("name") or daily.get("name") or employee_id,
            "designation": employee.get("designation") or daily.get("designation") or "",
            "assignedDuty": daily.get("assignedDuty") or "No duty",
            "groupName": daily.get("groupName") or employee.get("groupName") or "Other Employees",
            "onLeave": daily.get("leaveStatus") in ACTIVE_LEAVE_STATUSES or employee_id in active_leave_ids,
            "replacementDuty": bool(daily.get("replacementDuty")),
            "category": employee.get("category") or [],
            "dutyType": employee.get("dutyType") or "",
        })
    # Preserve operational daily-only employees that may not yet exist in the
    # current employee master, consistent with the leave replacement workflow.
    for employee_id, daily in daily_records.items():
        if employee_id in seen:
            continue
        result.append({
            "employeeId": employee_id,
            "name": daily.get("name") or employee_id,
            "designation": daily.get("designation") or "",
            "assignedDuty": daily.get("assignedDuty") or "No duty",
            "groupName": daily.get("groupName") or "Other Employees",
            "onLeave": daily.get("leaveStatus") in ACTIVE_LEAVE_STATUSES or employee_id in active_leave_ids,
            "replacementDuty": bool(daily.get("replacementDuty")),
            "category": [], "dutyType": "",
        })
    return sorted(result, key=lambda item: (str(item.get("name") or "").lower(), item["employeeId"]))


@router.put("/duty-switch/vacancy/assign")
def assign_vacated_duty(
    payload: dict,
    user=Depends(get_authenticated_user),
):
    """Assign additional manpower against a vacancy created by moving duty."""
    duty_date = str(payload.get("date") or "").strip()
    vacant_employee_id = str(payload.get("vacantEmployeeId") or "").strip()
    replacement_id = str(payload.get("replacementEmployeeId") or "").strip()
    reason = str(payload.get("reason") or "").strip()
    try:
        datetime.strptime(duty_date, "%Y-%m-%d")
    except ValueError as exc:
        raise HTTPException(400, "Date must use YYYY-MM-DD format") from exc
    actor = require_duty_switch_authority(user, duty_date)
    if not vacant_employee_id or not replacement_id or not reason:
        raise HTTPException(400, "Vacant duty, replacement employee and reason are required")
    if vacant_employee_id == replacement_id:
        raise HTTPException(409, "The employee whose duty is vacant cannot fill the same vacancy")

    vacancy = employee_daily_collection.find_one({
        "employeeId": employee_id_filter(vacant_employee_id),
        "date": duty_date,
        "replacementRequired": True,
        "vacatedDuty": {"$exists": True, "$nin": [None, ""]},
    })
    if not vacancy:
        raise HTTPException(404, "No open moved-duty vacancy was found for this employee and date")
    vacant_duty = vacancy.get("vacatedDuty")
    if normalized_duty(vacant_duty) not in SHIFT_DUTIES:
        raise HTTPException(409, "The vacancy does not contain a valid shift duty")

    candidate_daily = employee_daily_collection.find_one({
        "employeeId": employee_id_filter(replacement_id), "date": duty_date,
    })
    employee = employee_by_id(replacement_id) or {}
    if not employee and not candidate_daily:
        raise HTTPException(404, "The selected replacement employee was not found")
    candidate = candidate_daily or {
        "employeeId": replacement_id,
        "date": duty_date,
        "name": employee.get("name") or replacement_id,
        "designation": employee.get("designation") or "",
        "assignedDuty": None,
        "groupName": employee.get("groupName") or "Other Employees",
    }
    active_candidate_leave = leave_request_collection.find_one({
        "employeeId": employee_id_filter(replacement_id), "date": duty_date,
        "finalStatus": {"$in": list(ACTIVE_LEAVE_STATUSES)},
    })
    if candidate.get("leaveStatus") in ACTIVE_LEAVE_STATUSES or active_candidate_leave:
        raise HTTPException(409, "The selected replacement employee is on leave")
    if candidate.get("replacementDuty"):
        replacement_for = candidate.get("replacementFor") or {}
        if str(replacement_for.get("employeeId") or "") != vacant_employee_id:
            raise HTTPException(409, "The selected employee already has another replacement duty on this date")

    existing_assignment = vacancy.get("vacancyReplacement") or {}
    existing_id = str(existing_assignment.get("employeeId") or "").strip()
    if existing_id and existing_id != replacement_id:
        old_daily = employee_daily_collection.find_one({
            "employeeId": employee_id_filter(existing_id), "date": duty_date,
            "replacementMode": "duty-date-move-vacancy",
            "replacementFor.employeeId": vacant_employee_id,
        })
        if old_daily:
            original = old_daily.get("replacementOriginal") or {}
            if old_daily.get("replacementCreatedDaily"):
                employee_daily_collection.delete_one({"_id": old_daily["_id"]})
            else:
                employee_daily_collection.update_one(
                    {"_id": old_daily["_id"]},
                    {"$set": {
                        "assignedDuty": original.get("assignedDuty") or "OFF",
                        "groupName": original.get("groupName") or old_daily.get("groupName"),
                    }, "$unset": {
                        "replacementDuty": "", "replacementMode": "", "replacementFor": "",
                        "replacementOriginal": "", "replacementCreatedDaily": "",
                    }},
                )

    now = datetime.utcnow()
    previous = {
        "assignedDuty": candidate.get("assignedDuty"),
        "groupName": candidate.get("groupName"),
        "replacementDuty": bool(candidate.get("replacementDuty")),
    }
    replacement_name = candidate.get("name") or employee.get("name") or replacement_id
    vacant_name = vacancy.get("name") or (employee_by_id(vacant_employee_id) or {}).get("name") or vacant_employee_id
    switch_id = str(uuid.uuid4())
    audit = {
        "switchId": switch_id, "date": duty_date, "direction": "vacancy-replacement",
        "employeeId": replacement_id, "employeeName": replacement_name,
        "designation": candidate.get("designation") or employee.get("designation"),
        "previous": previous,
        "updated": {"assignedDuty": vacant_duty, "groupName": vacancy.get("groupName"), "replacementDuty": True},
        "reason": reason, "changedBy": actor, "changedOn": now,
        "source": "Vacated source duty replacement",
        "replacedEmployeeId": vacant_employee_id, "replacedEmployeeName": vacant_name,
    }
    inserted_audit = duty_switch_collection.insert_one(audit)
    employee_daily_collection.update_one(
        ({"_id": candidate_daily["_id"]} if candidate_daily else {"employeeId": replacement_id, "date": duty_date}),
        {"$set": {
            "employeeId": replacement_id,
            "date": duty_date,
            "name": replacement_name,
            "designation": candidate.get("designation") or employee.get("designation"),
            "assignedDuty": vacant_duty,
            "groupName": vacancy.get("groupName"),
            "replacementDuty": True,
            "replacementMode": "duty-date-move-vacancy",
            "replacementFor": {"employeeId": vacant_employee_id, "name": vacant_name},
            "replacementCreatedDaily": candidate_daily is None,
            "replacementOriginal": {
                field: candidate.get(field)
                for field in ("assignedDuty", "groupName", "rosterId") if candidate_daily and field in candidate
            },
            "lastDutySwitch": {"auditId": str(inserted_audit.inserted_id), "changedBy": actor,
                               "changedOn": now, "reason": reason, "previous": previous},
        }},
        upsert=candidate_daily is None,
    )
    vacancy_replacement = {"employeeId": replacement_id, "name": replacement_name, "assignedOn": now}
    employee_daily_collection.update_one(
        {"_id": vacancy["_id"]},
        {"$set": {"vacancyReplacement": vacancy_replacement}},
    )
    comp_off_id = None

    active_members = active_shift_memberships()

    if replacement_id in active_members:

        # Rule 5: Shift Group Person doing additional duty on OFF (Night requires next day not exempted)

        if not (normalized_duty(vacant_duty) in NIGHT_DUTIES and is_next_day_duty_exempted(replacement_id, duty_date)):

            comp_off_id = award_off_day_comp_off(

                employee_id=replacement_id, duty_date=duty_date,

                previous_duty=candidate.get("assignedDuty"), assigned_duty=vacant_duty,

                group_name=vacancy.get("groupName"), switch_id=switch_id,

                source="Vacated source duty replacement", reference_type="AdditionalManpower",

                reference_extra={"vacantEmployeeId": vacant_employee_id},

            )

    else:

        eligible_rep, rep_reason = evaluate_replacement_comp_off(

            employee_id=replacement_id,

            duty_date=duty_date,

            assigned_duty=vacant_duty,

            previous_duty=candidate.get("assignedDuty"),

            half_duty=bool((candidate_daily or {}).get("halfDuty", False)),

        )

        if eligible_rep:

            comp_off_id = award_off_day_comp_off(

                employee_id=replacement_id, duty_date=duty_date,

                previous_duty=candidate.get("assignedDuty"), assigned_duty=vacant_duty,

                group_name=vacancy.get("groupName"), switch_id=switch_id,

                source=rep_reason or "Vacated source duty replacement", reference_type="Replacement",

                reference_extra={"vacantEmployeeId": vacant_employee_id},

            )
    notify_all(
        employee_ids=[replacement_id], subject="Additional replacement duty assigned",
        message=(f"You were assigned {vacant_duty} duty on {duty_date} in place of "
                 f"{vacant_name}. Reason: {reason}"),
        ref_id=switch_id, action="VIEW_CALENDAR", type="DUTY",
    )
    try:
        from crew_legacy.services.google_sheet_sync_service import sync_leave_or_replacement_update
        sync_leave_or_replacement_update(
            date_str=duty_date,
            employee_id=replacement_id,
            duty_or_leave=vacant_duty,
            is_leave=False,
            is_replacement=True,
            employee_name=replacement_name,
            note=f"Vacancy cover for {vacant_name}",
        )
    except Exception:
        pass

    return {
        "message": "Vacant duty assigned successfully", "switchId": switch_id,
        "vacantEmployeeId": vacant_employee_id, "vacatedDuty": vacant_duty,
        "replacement": vacancy_replacement, "compOffAwarded": bool(comp_off_id), "compOffId": comp_off_id,
    }


@router.put("/duty-switch/additional-manpower")
def deploy_additional_manpower(
    payload: dict,
    user=Depends(get_authenticated_user),
):
    """Deploy additional manpower directly to a shift on a given date (for special events, surge staffing, or extra coverage)."""
    duty_date = str(payload.get("date") or "").strip()
    employee_id = str(payload.get("employeeId") or "").strip()
    assigned_duty = str(payload.get("assignedDuty") or "").strip()
    mode = str(payload.get("mode") or "double").strip()
    reason = str(payload.get("reason") or "").strip()
    group_name = str(payload.get("groupName") or "").strip()
    event_id = str(payload.get("eventId") or "").strip()
    leave_id = str(payload.get("leaveId") or "").strip()

    try:
        datetime.strptime(duty_date, "%Y-%m-%d")
    except ValueError as exc:
        raise HTTPException(400, "Date must use YYYY-MM-DD format") from exc

    actor = require_duty_switch_authority(user, duty_date)
    if not employee_id:
        raise HTTPException(400, "Employee ID is required")
    if not assigned_duty:
        raise HTTPException(400, "Assigned duty/shift is required")
    if not reason:
        raise HTTPException(400, "Operational reason is required")

    norm_duty = normalized_duty(assigned_duty)
    if norm_duty not in SHIFT_DUTIES and assigned_duty not in ALL_DUTIES:
        raise HTTPException(400, f"Invalid duty shift '{assigned_duty}'. Expected a valid shift like Morning, Evening, Night.")

    # Check for active leave conflict
    active_leave = leave_request_collection.find_one({
        "employeeId": employee_id_filter(employee_id),
        "date": duty_date,
        "finalStatus": {"$in": list(ACTIVE_LEAVE_STATUSES)},
    })
    daily_conflict = employee_daily_collection.find_one({
        "employeeId": employee_id_filter(employee_id),
        "date": duty_date,
        "leaveStatus": {"$in": list(ACTIVE_LEAVE_STATUSES)},
    })
    if active_leave or daily_conflict:
        conflict_type = (active_leave or daily_conflict).get("leaveType") or "leave"
        raise HTTPException(409, f"Employee {employee_id} is on {conflict_type} on {duty_date} and cannot be deployed.")

    # If linked to a leave, delegate to assign_replacement
    if leave_id and ObjectId.is_valid(leave_id):
        return assign_replacement(leave_id, {
            "replacementEmployeeId": employee_id,
            "mode": mode if mode in {"normal", "double"} else "double",
            "halfDuty": False,
            "reason": reason,
        }, user=user)

    emp = employee_by_id(employee_id) or {}
    emp_name = emp.get("name") or employee_id
    emp_desig = emp.get("designation") or ""
    emp_group = group_name or emp.get("groupName") or "Other Employees"

    existing_daily = employee_daily_collection.find_one({
        "employeeId": employee_id_filter(employee_id),
        "date": duty_date,
    })

    previous_duty = (existing_daily or {}).get("assignedDuty") or "OFF"
    previous_group = (existing_daily or {}).get("groupName") or emp_group
    previous = {
        "assignedDuty": previous_duty,
        "groupName": previous_group,
        "replacementDuty": bool((existing_daily or {}).get("replacementDuty")),
    }

    now = datetime.utcnow()
    switch_id = str(uuid.uuid4())

    update_fields = {
        "employeeId": employee_id,
        "date": duty_date,
        "name": emp_name,
        "designation": emp_desig,
        "groupName": emp_group,
        "additionalManpower": True,
        "eventReason": reason,
        "replacementDuty": True,
        "replacementMode": mode if mode in {"normal", "double"} else "double",
    }
    if event_id:
        update_fields["specialEventId"] = event_id

    # If already has a working shift on that date and mode is double:
    norm_prev = normalized_duty(previous_duty)
    if norm_prev in SHIFT_DUTIES and mode == "double":
        update_fields["assignedDuty"] = previous_duty
        update_fields["hasAdditionalDuty"] = True
        update_fields["additionalDuties"] = [{
            "shift": assigned_duty,
            "groupName": emp_group,
            "type": "AdditionalManpower",
            "reason": reason,
            "assignedOn": now,
        }]
    else:
        update_fields["assignedDuty"] = assigned_duty

    audit = {
        "switchId": switch_id,
        "date": duty_date,
        "direction": "additional",
        "employeeId": employee_id,
        "employeeName": emp_name,
        "designation": emp_desig,
        "previous": previous,
        "updated": {"assignedDuty": assigned_duty, "groupName": emp_group, "additionalManpower": True},
        "reason": reason,
        "changedBy": actor,
        "changedOn": now,
        "source": "Additional manpower deployment",
        "eventId": event_id or None,
    }
    inserted_audit = duty_switch_collection.insert_one(audit)

    update_fields["lastDutySwitch"] = {
        "auditId": str(inserted_audit.inserted_id),
        "changedBy": actor,
        "changedOn": now,
        "reason": reason,
        "previous": previous,
        "direction": "additional",
    }

    employee_daily_collection.update_one(
        {"employeeId": employee_id_filter(employee_id), "date": duty_date},
        {"$set": update_fields},
        upsert=True,
    )

    # Rule 5: Award C-OFF if deployed on an OFF day, or if deployed as Double Duty (additional shift on a working day)
    comp_off_id = None
    night_next_day_exempted = (
        normalized_duty(assigned_duty) in NIGHT_DUTIES
        and is_next_day_duty_exempted(employee_id, duty_date)
    )
    is_double_duty = (mode == "double" and norm_prev in SHIFT_DUTIES)
    if is_double_duty:
        existing_co = compensatory_off_collection.find_one({
            "employeeId": employee_id,
            "earnedDate": duty_date,
            "status": {"$in": ["Available", "Reserved", "Used"]},
        })
        if existing_co:
            comp_off_id = str(existing_co["_id"])
        else:
            inserted_co = compensatory_off_collection.insert_one({
                "employeeId": employee_id,
                "employeeName": emp_name,
                "designation": emp_desig,
                "earnedDate": duty_date,
                "expiryDate": calculate_expiry(duty_date),
                "status": "Available",
                "reason": "Double Duty",
                "dutyType": emp.get("dutyType") or "Shift",
                "reference": {
                    "type": "AdditionalManpower",
                    "switchId": switch_id,
                    "previousDuty": previous_duty,
                    "assignedDuty": assigned_duty,
                    "groupName": emp_group,
                    **({"eventId": event_id} if event_id else {}),
                },
                "createdOn": datetime.utcnow(),
            })
            comp_off_id = str(inserted_co.inserted_id)
    elif norm_prev in OFF_DUTIES and not night_next_day_exempted:
        comp_off_id = award_off_day_comp_off(
            employee_id=employee_id,
            duty_date=duty_date,
            previous_duty=previous_duty,
            assigned_duty=assigned_duty,
            group_name=emp_group,
            switch_id=switch_id,
            source="Additional manpower deployment",
            reference_type="AdditionalManpower",
            reference_extra={"eventId": event_id} if event_id else {},
        )

    if comp_off_id:
        duty_switch_collection.update_one(
            {"_id": inserted_audit.inserted_id},
            {"$set": {"compOffAwarded": True, "compOffId": comp_off_id}},
        )
        employee_daily_collection.update_one(
            {"employeeId": employee_id_filter(employee_id), "date": duty_date},
            {"$set": {"lastDutySwitch.compOffAwarded": True, "lastDutySwitch.compOffId": comp_off_id}},
        )

    notify_all(
        employee_ids=[employee_id],
        subject="Additional manpower duty deployed",
        message=f"You have been deployed for additional manpower duty ({assigned_duty}) on {duty_date}. Reason: {reason}",
        ref_id=switch_id,
        action="VIEW_CALENDAR",
        type="DUTY",
    )

    try:
        from crew_legacy.services.google_sheet_sync_service import sync_leave_or_replacement_update
        sync_leave_or_replacement_update(
            date_str=duty_date,
            employee_id=employee_id,
            duty_or_leave=assigned_duty,
            is_leave=False,
            is_replacement=True,
            employee_name=emp_name,
            note=f"Additional manpower: {reason}",
        )
    except Exception:
        pass

    return {
        "message": f"Additional manpower {emp_name} deployed to {assigned_duty} on {duty_date}.",
        "deployed": True,
        "compOffAwarded": bool(comp_off_id),
        "compOffId": comp_off_id,
        "switchId": switch_id,
    }



@router.put("/duty-switch")
def switch_employee_duty(
    payload: dict,
    user=Depends(get_authenticated_user),
):
    duty_date = str(payload.get("date") or "").strip()
    employee_id = str(payload.get("employeeId") or "").strip()
    assigned_duty = str(payload.get("assignedDuty") or "").strip()
    group_name = str(payload.get("groupName") or "").strip()
    reason = str(payload.get("reason") or "").strip()

    try:
        datetime.strptime(duty_date, "%Y-%m-%d")
    except ValueError as exc:
        raise HTTPException(400, "Date must use YYYY-MM-DD format") from exc
    actor = require_duty_switch_authority(user, duty_date)
    if not employee_id or not assigned_duty or not reason:
        raise HTTPException(400, "Employee, new duty and reason are required")

    current = employee_daily_collection.find_one({
        "employeeId": employee_id_filter(employee_id),
        "date": duty_date,
    })
    if not current:
        raise HTTPException(404, "Employee duty record not found for the selected date")
    if current.get("leaveStatus") in ACTIVE_LEAVE_STATUSES:
        raise HTTPException(409, "An employee on leave cannot be directly reassigned; assign a replacement against the leave")
    removes_shift_duty = (
        normalized_duty(current.get("assignedDuty")) in SHIFT_DUTIES
        and normalized_duty(assigned_duty) in OFF_DUTIES
    )
    if removes_shift_duty:
        ensure_duty_switch_comp_off_releasable(employee_id, duty_date)

    previous = {
        "assignedDuty": current.get("assignedDuty"),
        "groupName": current.get("groupName"),
        "replacementDuty": bool(current.get("replacementDuty")),
    }
    switch_id = str(uuid.uuid4())
    updated = {
        "assignedDuty": assigned_duty,
        "groupName": group_name or current.get("groupName"),
        "lastDutySwitch": {
            "switchId": switch_id,
            "changedBy": actor,
            "changedOn": datetime.utcnow(),
            "reason": reason,
            "previous": previous,
        },
    }
    result = employee_daily_collection.update_one(
        {"_id": current["_id"]},
        {"$set": updated},
    )
    if result.modified_count != 1:
        raise HTTPException(409, "Duty was not changed")
    if removes_shift_duty:
        clear_available_duty_switch_comp_off(employee_id, duty_date)
        # Eradicate ghost Acting SIC badges when an Acting SIC is set OFF / removed from the shift
        if current.get("isActingSIC"):
            employee_daily_collection.update_one(
                {"_id": current["_id"]},
                {
                    "$set": {"isActingSIC": False},
                    "$unset": {
                        "actingSICFor": "",
                        "actingSICGroup": "",
                        "actingSICAssignedBy": "",
                        "actingSICAssignedOn": "",
                    },
                },
            )
        leave_request_collection.update_many(
            {
                "date": duty_date,
                "$or": [
                    {"actingSIC.employeeId": employee_id_filter(employee_id)},
                    {"actingSICEmployee.employeeId": employee_id_filter(employee_id)},
                ],
            },
            {"$set": {"actingSIC": None, "actingSICEmployee": None, "updatedOn": datetime.utcnow()}},
        )
        try:
            from crew_legacy.database.database_mongo import sports_application_collection, training_nomination_history_collection
            sports_application_collection.update_many(
                {
                    "actingSICEmployee.employeeId": employee_id_filter(employee_id),
                    "$or": [
                        {"startDate": {"$lte": duty_date}, "endDate": {"$gte": duty_date}},
                        {"selectedDates": duty_date},
                    ],
                },
                {"$set": {"actingSICEmployee": None, "updatedOn": datetime.utcnow()}},
            )
            training_nomination_history_collection.update_many(
                {
                    "actingSICEmployee.employeeId": employee_id_filter(employee_id),
                    "$or": [
                        {"startDate": {"$lte": duty_date}, "endDate": {"$gte": duty_date}},
                        {"selectedDates": duty_date},
                    ],
                },
                {"$set": {"actingSICEmployee": None, "updatedOn": datetime.utcnow()}},
            )
        except Exception:
            pass

    employee = employee_by_id(employee_id)
    audit = {
        "date": duty_date,
        "employeeId": employee_id,
        "employeeName": current.get("name") or employee.get("name"),
        "designation": current.get("designation") or employee.get("designation"),
        "previous": previous,
        "updated": {
            "assignedDuty": updated["assignedDuty"],
            "groupName": updated["groupName"],
        },
        "reason": reason,
        "changedBy": actor,
        "changedOn": datetime.utcnow(),
        "source": "Manual duty switch",
        "switchId": switch_id,
    }
    inserted = duty_switch_collection.insert_one(audit)
    # Rule 6: Swapping or switching of duty does NOT grant C-OFF

    comp_off_id = None

    if normalized_duty(assigned_duty) in EXEMPT_NEXT_DAY_DUTIES:

        revoke_previous_night_additional_comp_off(employee_id, duty_date, reason)
    if comp_off_id:
        duty_switch_collection.update_one(
            {"_id": inserted.inserted_id},
            {"$set": {"compOffAwarded": True, "compOffId": comp_off_id}},
        )
        employee_daily_collection.update_one(
            {"_id": current["_id"]},
            {"$set": {"lastDutySwitch.compOffAwarded": True, "lastDutySwitch.compOffId": comp_off_id}},
        )

    notify_all(
        employee_ids=[employee_id],
        subject="Duty assignment changed",
        message=(
            f"Your duty on {duty_date} was changed from "
            f"{previous.get('assignedDuty') or '-'} to {assigned_duty}. Reason: {reason}"
        ),
        ref_id=str(inserted.inserted_id),
        action="VIEW_CALENDAR",
        type="DUTY",
    )
    try:
        from crew_legacy.services.google_sheet_sync_service import sync_leave_or_replacement_update
        sync_leave_or_replacement_update(
            date_str=duty_date,
            employee_id=employee_id,
            duty_or_leave=assigned_duty,
            is_leave=False,
            is_replacement=False,
            employee_name=current.get("name") or employee.get("name"),
            note=reason,
        )
    except Exception:
        pass
    return {
        "message": "Duty changed successfully",
        "auditId": str(inserted.inserted_id),
        "previous": previous,
        "updated": audit["updated"],
        "compOffAwarded": bool(comp_off_id),
        "compOffId": comp_off_id,
    }


@router.put("/duty-switch/exchange")
def exchange_employee_duties(
    payload: dict,
    user=Depends(get_authenticated_user),
):
    duty_date = str(payload.get("date") or "").strip()
    second_date = str(payload.get("secondDate") or duty_date).strip()
    first_id = str(payload.get("firstEmployeeId") or "").strip()
    second_id = str(payload.get("secondEmployeeId") or "").strip()
    reason = str(payload.get("reason") or "").strip()
    actor = str(user.get("employeeId") or user.get("userId") or "").strip()

    try:
        datetime.strptime(duty_date, "%Y-%m-%d")
        datetime.strptime(second_date, "%Y-%m-%d")
    except ValueError as exc:
        raise HTTPException(400, "Date must use YYYY-MM-DD format") from exc
    is_cross_day = second_date != duty_date
    if not first_id or not second_id or first_id == second_id or not reason:
        raise HTTPException(400, "Two different employees and the exchange reason are required")
    manager_authorized = has_duty_switch_authority(user, duty_date) and (
        not is_cross_day or has_duty_switch_authority(user, second_date)
    )
    if not manager_authorized and actor != first_id:
        raise HTTPException(403, "Employees may exchange only their own duty")

    first = employee_daily_collection.find_one({
        "employeeId": employee_id_filter(first_id),
        "date": duty_date,
    })
    second = employee_daily_collection.find_one({
        "employeeId": employee_id_filter(second_id),
        "date": second_date,
    })
    if not first or not second:
        raise HTTPException(404, "Both employees must have a duty record on their selected date(s)")
    if first.get("leaveStatus") in ACTIVE_LEAVE_STATUSES or second.get("leaveStatus") in ACTIVE_LEAVE_STATUSES:
        raise HTTPException(409, "Duty cannot be exchanged with an employee who is on leave")

    # USER REQUIREMENT: Duty exchange is only available for Shift persons!
    from crew_legacy.api.special_events import is_shift_or_control_room_employee
    emp_map = {first_id: str(first.get("groupName") or ""), second_id: str(second.get("groupName") or "")}
    is_first_shift = is_shift_or_control_room_employee(first_id, str(first.get("groupName") or ""), str(first.get("assignedDuty") or ""), emp_map)
    is_second_shift = is_shift_or_control_room_employee(second_id, str(second.get("groupName") or ""), str(second.get("assignedDuty") or ""), emp_map)
    if not (is_first_shift and is_second_shift):
        raise HTTPException(400, "Duty exchange is only available for shift personnel (Morning, Evening, Night).")

    # An employee request is never applied immediately. The other employee,
    # the SIC of every affected group, and the mapped DIC(s) must approve it.
    # DIC/admin initiated operational changes retain the existing immediate path.
    if not manager_authorized:
        existing = duty_exchange_request_collection.find_one({
            "date": duty_date,
            "status": "Pending",
            "$or": [
                {"firstEmployee.employeeId": {"$in": [first_id, second_id]}},
                {"secondEmployee.employeeId": {"$in": [first_id, second_id]}},
            ],
        })
        if existing:
            raise HTTPException(409, "A pending duty-exchange request already exists for one of these employees on this date")

        affected_groups = list(dict.fromkeys(
            str(value or "").strip()
            for value in (first.get("groupName"), second.get("groupName"))
            if str(value or "").strip()
        ))
        sic_approvals = []
        for group_name in affected_groups:
            sic_ids = group_shift_in_charge_ids(duty_date, group_name)
            if not sic_ids:
                grp_doc = roster_group_collection.find_one({"groupName": group_name}) or {}
                sic_obj = grp_doc.get("shiftInCharge") or {}
                s_id = str(sic_obj.get("employeeId") or "").strip()
                if s_id:
                    sic_ids = [s_id]
                else:
                    s_emps = list(employee_collection.find({"groupName": group_name, "$or": [{"isSIC": True}, {"IsSIC": True}]}))
                    sic_ids = [str(e.get("userId") or e.get("employeeId")) for e in s_emps if str(e.get("userId") or e.get("employeeId"))]
            if not sic_ids:
                sic_ids = controlling_officer_ids(first_id, duty_date, group_name) or [actor]
            sic_approvals.append({
                "groupName": group_name,
                "employeeIds": sic_ids,
                "status": "Pending",
            })
        dic_ids = daily_department_ic_ids(first, second)
        if not dic_ids:
            dic_ids = list(dict.fromkeys(
                controlling_officer_ids(first_id, duty_date) +
                controlling_officer_ids(second_id, duty_date)
            ))
        if not dic_ids:
            admin_users = list(employee_collection.find({"$or": [{"role": "admin"}, {"role": "dic"}, {"isDeptIC": True}, {"isLeaveAuthority": True}]}))
            dic_ids = [str(u.get("userId") or u.get("employeeId")) for u in admin_users if str(u.get("userId") or u.get("employeeId"))]
        if not dic_ids:
            dic_ids = ["50041"]
        dic_approvals = [{
            "scope": "Final approval",
            "employeeIds": dic_ids,
            "status": "Pending",
        }]
        request_id = str(uuid.uuid4())
        now = datetime.utcnow()
        request = {
            "requestId": request_id,
            "date": duty_date,
            "secondDate": second_date,
            "isCrossDay": is_cross_day,
            "firstEmployee": {
                "employeeId": first_id,
                "name": first.get("name") or (employee_by_id(first_id) or {}).get("name"),
                "date": duty_date,
                "assignedDuty": first.get("assignedDuty"),
                "groupName": first.get("groupName"),
            },
            "secondEmployee": {
                "employeeId": second_id,
                "name": second.get("name") or (employee_by_id(second_id) or {}).get("name"),
                "date": second_date,
                "assignedDuty": second.get("assignedDuty"),
                "groupName": second.get("groupName"),
            },
            "reason": reason,
            "status": "Pending",
            "stage": "other_employee",
            "requestedBy": actor,
            "requestedAt": now,
            "updatedAt": now,
            "sicApprovals": sic_approvals,
            "dicApprovals": dic_approvals,
            "decisionHistory": [{
                "action": "Requested",
                "actedBy": actor,
                "actorRole": "Requesting employee",
                "actedAt": now,
            }],
        }
        inserted = duty_exchange_request_collection.insert_one(request)
        employee_daily_collection.update_many(
            {"_id": {"$in": [first["_id"], second["_id"]]}},
            {"$set": {"exchangeRequestId": request_id, "exchangeStatus": "Pending"}},
        )
        notify_all(
            employee_ids=[second_id],
            subject="Duty exchange approval required",
            message=(
                f"{request['firstEmployee']['name'] or first_id} requested a duty exchange with you "
                f"({duty_date}" + (f" ↔ {second_date}" if is_cross_day else "") + "). Review and approve or reject the request."
            ),
            ref_id=str(inserted.inserted_id),
            action="VIEW_CALENDAR",
            type="DUTY",
        )
        return {
            "message": "Duty exchange request submitted for approval",
            "requestId": request_id,
            "pendingApproval": True,
            "stage": "other_employee",
        }

    exchange_id = str(uuid.uuid4())
    changed_on = datetime.utcnow()
    first_previous = {
        "assignedDuty": first.get("assignedDuty"),
        "groupName": first.get("groupName"),
        "replacementDuty": bool(first.get("replacementDuty")),
        "replacementMode": first.get("replacementMode"),
        "replacementFor": first.get("replacementFor"),
    }
    second_previous = {
        "assignedDuty": second.get("assignedDuty"),
        "groupName": second.get("groupName"),
        "replacementDuty": bool(second.get("replacementDuty")),
        "replacementMode": second.get("replacementMode"),
        "replacementFor": second.get("replacementFor"),
    }
    # Preserve/swap replacement links if either employee was covering a leave, while never awarding C-OFF
    first_updated = {
        "assignedDuty": second.get("assignedDuty"),
        "groupName": second.get("groupName"),
        "replacementDuty": bool(second.get("replacementDuty")),
        "replacementMode": second.get("replacementMode"),
        "replacementFor": second.get("replacementFor"),
    }
    second_updated = {
        "assignedDuty": first.get("assignedDuty"),
        "groupName": first.get("groupName"),
        "replacementDuty": bool(first.get("replacementDuty")),
        "replacementMode": first.get("replacementMode"),
        "replacementFor": first.get("replacementFor"),
    }
    duties_losing_credit = [
        employee_id
        for employee_id, previous, updated_record in (
            (first_id, first_previous, first_updated),
            (second_id, second_previous, second_updated),
        )
        if (
            normalized_duty(previous.get("assignedDuty")) in SHIFT_DUTIES
            and normalized_duty(updated_record.get("assignedDuty")) in OFF_DUTIES
        )
    ]
    for employee_id in duties_losing_credit:
        ensure_duty_switch_comp_off_releasable(employee_id, duty_date)
    common_switch = {
        "exchangeId": exchange_id,
        "changedBy": actor,
        "changedOn": changed_on,
        "reason": reason,
        "source": "Manpower exchange",
    }

    first_result = employee_daily_collection.update_one(
        {"_id": first["_id"]},
        {"$set": {**first_updated, "lastDutySwitch": {**common_switch, "previous": first_previous}}},
    )
    second_result = employee_daily_collection.update_one(
        {"_id": second["_id"]},
        {"$set": {**second_updated, "lastDutySwitch": {**common_switch, "previous": second_previous}}},
    )
    if first_result.matched_count != 1 or second_result.matched_count != 1:
        employee_daily_collection.update_one({"_id": first["_id"]}, {"$set": first_previous})
        employee_daily_collection.update_one({"_id": second["_id"]}, {"$set": second_previous})
        raise HTTPException(409, "The duty exchange could not be completed")
    for employee_id in duties_losing_credit:
        clear_available_duty_switch_comp_off(employee_id, duty_date)

    # Sync leave_request_collection.replacement when replacement duties are exchanged
    first_name = first.get("name") or (employee_by_id(first_id) or {}).get("name") or first_id
    second_name = second.get("name") or (employee_by_id(second_id) or {}).get("name") or second_id
    linked_leaves = list(leave_request_collection.find({
        "date": duty_date,
        "finalStatus": "Approved",
        "replacement.employeeId": {"$in": [first_id, second_id]},
    }))
    for lv in linked_leaves:
        cur_rep_id = str((lv.get("replacement") or {}).get("employeeId") or "").strip()
        if cur_rep_id == first_id:
            new_rep_id, new_rep_name = second_id, second_name
        elif cur_rep_id == second_id:
            new_rep_id, new_rep_name = first_id, first_name
        else:
            continue
        leave_request_collection.update_one(
            {"_id": lv["_id"]},
            {"$set": {
                "replacement.employeeId": new_rep_id,
                "replacement.name": new_rep_name,
                "replacement.exchangedOn": changed_on,
                "replacement.exchangedBy": actor,
            }},
        )

    audit_records = [
        {
            **common_switch,
            "date": duty_date,
            "employeeId": first_id,
            "employeeName": first.get("name"),
            "designation": first.get("designation"),
            "otherEmployeeId": second_id,
            "otherEmployeeName": second.get("name"),
            "previous": first_previous,
            "updated": first_updated,
        },
        {
            **common_switch,
            "date": second_date,
            "pairedDate": duty_date,
            "isCrossDay": is_cross_day,
            "employeeId": second_id,
            "employeeName": second.get("name"),
            "designation": second.get("designation"),
            "otherEmployeeId": first_id,
            "otherEmployeeName": first.get("name"),
            "previous": second_previous,
            "updated": second_updated,
        },
    ]
    duty_switch_collection.insert_many(audit_records)
    # USER REQUIREMENT: Duty exchange is a mutual swap, NOT an extra duty (no C-OFF awarded)
    comp_off_ids = {}
    notify_all(
        employee_ids=[first_id, second_id],
        subject="Shift manpower exchanged",
        message=(
            f"Duties for {first.get('name') or first_id} ({duty_date}) and {second.get('name') or second_id} "
            f"({second_date}) were exchanged. Reason: {reason}"
        ),
        ref_id=exchange_id,
        action="VIEW_CALENDAR",
        type="DUTY",
    )
    try:
        from crew_legacy.services.google_sheet_sync_service import sync_leave_or_replacement_update
        sync_leave_or_replacement_update(
            date_str=duty_date,
            employee_id=first_id,
            duty_or_leave=first_updated.get("assignedDuty") or "OFF",
            is_leave=False,
            is_replacement=False,
            employee_name=first.get("name"),
            note="Exchanged duty",
        )
        sync_leave_or_replacement_update(
            date_str=second_date,
            employee_id=second_id,
            duty_or_leave=second_updated.get("assignedDuty") or "OFF",
            is_leave=False,
            is_replacement=False,
            employee_name=second.get("name"),
            note="Exchanged duty",
        )
    except Exception:
        pass

    return {
        "message": "Manpower exchanged successfully",
        "exchangeId": exchange_id,
        "date": duty_date,
        "secondDate": second_date,
        "isCrossDay": is_cross_day,
        "first": {"employeeId": first_id, "date": duty_date, **first_updated},
        "second": {"employeeId": second_id, "date": second_date, **second_updated},
        "compOffAwarded": comp_off_ids,
    }


@router.get("/duty-switch/exchange-requests")
def list_duty_exchange_requests(
    status: str = Query("Pending"),
    user=Depends(get_authenticated_user),
):
    actor_id = str(user.get("employeeId") or user.get("userId") or "").strip()
    query = {} if status.lower() == "all" else {"status": status}
    is_admin_or_dic = (
        str(user.get("role") or "").lower() in ["admin", "dic", "dept_ic", "hod"]
        or actor_id in ["50041", "admin"]
        or bool(user.get("isDeptIC") or user.get("isLeaveAuthority") or (user.get("permissions") or {}).get("crew_replacement", {}).get("write"))
    )
    if not is_admin_or_dic:
        reporting_emp_ids = [
            str(e.get("userId") or e.get("employeeId"))
            for e in employee_collection.find({"$or": [{"reportingOfficerId": actor_id}, {"reportingOfficerIds": actor_id}]}, {"userId": 1, "employeeId": 1})
        ]
        query["$or"] = [
            {"firstEmployee.employeeId": actor_id},
            {"secondEmployee.employeeId": actor_id},
            {"sicApprovals.employeeIds": actor_id},
            {"dicApprovals.employeeIds": actor_id},
            *([{"firstEmployee.employeeId": {"$in": reporting_emp_ids}}] if reporting_emp_ids else []),
            *([{"secondEmployee.employeeId": {"$in": reporting_emp_ids}}] if reporting_emp_ids else []),
        ]
    rows = duty_exchange_request_collection.find(query).sort([("requestedAt", -1)]).limit(250)
    return [exchange_request_summary(item, actor_id) for item in rows]


@router.put("/duty-switch/exchange-requests/{request_id}/decision")
def decide_duty_exchange_request(
    request_id: str,
    payload: dict,
    user=Depends(get_authenticated_user),
):
    try:
        object_id = ObjectId(request_id)
    except Exception as exc:
        raise HTTPException(400, "Invalid duty-exchange request") from exc
    decision = str(payload.get("decision") or "").strip().lower()
    comment = str(payload.get("comment") or "").strip()
    if decision not in {"approve", "reject"}:
        raise HTTPException(400, "Decision must be approve or reject")
    if decision == "reject" and not comment:
        raise HTTPException(400, "A rejection comment is required")

    request = duty_exchange_request_collection.find_one({"_id": object_id})
    if not request:
        raise HTTPException(404, "Duty-exchange request not found")
    if request.get("status") != "Pending":
        raise HTTPException(409, f"This request is already {request.get('status') or 'closed'}")
    stale_reason = ""
    for key_name in ("firstEmployee", "secondEmployee"):
        snapshot = request.get(key_name) or {}
        check_date = (
            (request.get("secondDate") or request.get("date"))
            if key_name == "secondEmployee"
            else request.get("date")
        )
        current = employee_daily_collection.find_one({
            "employeeId": employee_id_filter(snapshot.get("employeeId")),
            "date": check_date,
        })
        if not current:
            stale_reason = "A duty record no longer exists"
            break
        if current.get("leaveStatus") in ACTIVE_LEAVE_STATUSES:
            stale_reason = f"{current.get('name') or snapshot.get('employeeId')} is now on leave"
            break
        if (
            current.get("assignedDuty") != snapshot.get("assignedDuty")
            or current.get("groupName") != snapshot.get("groupName")
        ):
            stale_reason = f"The duty of {current.get('name') or snapshot.get('employeeId')} has changed since this request"
            break
    if stale_reason:
        cancelled_at = datetime.utcnow()
        duty_exchange_request_collection.update_one(
            {"_id": object_id, "status": "Pending"},
            {
                "$set": {
                    "status": "Cancelled", "stage": "complete",
                    "updatedAt": cancelled_at, "cancellationReason": stale_reason,
                },
                "$push": {"decisionHistory": {
                    "action": "Cancelled", "actedBy": "SYSTEM", "actorRole": "System",
                    "actedAt": cancelled_at, "reason": stale_reason,
                }},
            },
        )
        employee_daily_collection.update_many(
            {"exchangeRequestId": request.get("requestId")},
            {"$unset": {"exchangeRequestId": "", "exchangeStatus": ""}},
        )
        raise HTTPException(409, f"Duty-exchange request cancelled: {stale_reason}")
    actor_id = str(user.get("employeeId") or user.get("userId") or "").strip()
    stage = request.get("stage") or "other_employee"
    is_dic = is_actor_dic_or_reporting_officer(actor_id, request)
    summary = exchange_request_summary(request, actor_id)
    if not summary["canAct"] and not is_dic:
        raise HTTPException(403, "This approval is not pending with the logged-in employee")

    now = datetime.utcnow()
    history_entry = {
        "action": "Approved" if decision == "approve" else "Rejected",
        "actedBy": actor_id,
        "actorRole": summary["actorRole"] or ("DIC / Reporting Officer" if is_dic else "Approver"),
        "actedAt": now,
        "reason": comment or None,
    }
    participant_ids = [value for value in dict.fromkeys([
        str((request.get("firstEmployee") or {}).get("employeeId") or ""),
        str((request.get("secondEmployee") or {}).get("employeeId") or ""),
    ]) if value]

    if decision == "reject":
        duty_exchange_request_collection.update_one(
            {"_id": object_id, "status": "Pending"},
            {"$set": {
                "status": "Rejected", "stage": "complete", "updatedAt": now,
                "rejectionComment": comment,
            }, "$push": {"decisionHistory": history_entry}},
        )
        employee_daily_collection.update_many(
            {"exchangeRequestId": request.get("requestId")},
            {"$unset": {"exchangeRequestId": "", "exchangeStatus": ""}},
        )
        notify_all(
            employee_ids=participant_ids,
            subject="Duty exchange request rejected",
            message=f"Duty exchange for {request.get('date')} was rejected by {summary['actorRole']}. Comment: {comment}",
            ref_id=request_id,
            action="VIEW_CALENDAR",
            type="DUTY",
        )
        return {"message": "Duty exchange request rejected", "status": "Rejected"}

    # DIC/Reporting Officer can directly approve and finalize from any stage
    if stage == "dic" or (is_dic and decision == "approve" and stage in ["sic", "dic"]):
        claimed = duty_exchange_request_collection.update_one(
            {"_id": object_id, "status": "Pending"},
            {"$set": {"status": "Applying", "updatedAt": now}, "$push": {"decisionHistory": history_entry}},
        )
        if claimed.modified_count != 1:
            raise HTTPException(409, "The duty-exchange request is already being processed")
        try:
            exchange_result = exchange_employee_duties(
                {
                    "date": request.get("date"),
                    "secondDate": request.get("secondDate") or request.get("date"),
                    "firstEmployeeId": (request.get("firstEmployee") or {}).get("employeeId"),
                    "secondEmployeeId": (request.get("secondEmployee") or {}).get("employeeId"),
                    "reason": f"Approved employee exchange: {request.get('reason')}",
                },
                user,
            )
        except Exception as apply_err:
            duty_exchange_request_collection.update_one(
                {"_id": object_id, "status": "Applying"},
                {"$set": {"status": "Pending", "updatedAt": now}},
            )
            raise HTTPException(409, f"The duty exchange could not be applied: {apply_err}")

        duty_exchange_request_collection.update_one(
            {"_id": object_id, "status": "Applying"},
            {
                "$set": {
                    "status": "Approved", "stage": "complete", "updatedAt": now,
                    "appliedExchangeId": exchange_result.get("exchangeId"),
                    "finalApproval": {"status": "Approved", "actedBy": actor_id, "actedAt": now},
                },
                "$push": {"decisionHistory": {
                    "action": "Applied", "actedBy": actor_id, "actorRole": summary["actorRole"] or "DIC / Reporting Officer",
                    "actedAt": now, "reason": "Manpower exchange applied to daily duties",
                }},
            },
        )
        employee_daily_collection.update_many(
            {"exchangeRequestId": request.get("requestId")},
            {"$unset": {"exchangeRequestId": "", "exchangeStatus": ""}},
        )
        notify_all(
            employee_ids=participant_ids,
            subject="Duty exchange approved",
            message=f"The duty exchange on {request.get('date')} has been approved and applied.",
            ref_id=request_id,
            action="VIEW_CALENDAR",
            type="DUTY",
        )
        return {"message": "Duty exchange finally approved and applied", "status": "Approved", **exchange_result}

    if stage == "other_employee":
        next_stage = "sic"
        duty_exchange_request_collection.update_one(
            {"_id": object_id, "status": "Pending", "stage": stage},
            {"$set": {
                "otherEmployeeApproval": {
                    "status": "Approved", "actedBy": actor_id, "actedAt": now,
                },
                "stage": next_stage, "updatedAt": now,
            }, "$push": {"decisionHistory": history_entry}},
        )
        sic_ids = list(dict.fromkeys(
            employee_id
            for entry in request.get("sicApprovals") or []
            for employee_id in normalized_categories(entry.get("employeeIds"))
        ))
        notify_all(
            employee_ids=sic_ids,
            subject="Duty exchange requires SIC approval",
            message=f"Employee duty exchange on {request.get('date')} is accepted by both employees and awaits SIC approval.",
            ref_id=request_id,
            action="VIEW_CALENDAR",
            type="DUTY",
        )
        return {"message": "Employee approval recorded; sent to both Shift-in-Charges", "status": "Pending", "stage": next_stage}

    if stage == "sic":
        approvals = request.get("sicApprovals") or []
        actor_matched = False
        for entry in approvals:
            if entry.get("status") == "Pending" and actor_id in normalized_categories(entry.get("employeeIds")):
                entry.update({"status": "Approved", "actedBy": actor_id, "actedAt": now})
                actor_matched = True
        if not actor_matched and not is_dic:
            raise HTTPException(403, "No pending SIC approval is assigned to the logged-in employee")
        all_sic_approved = all(entry.get("status") == "Approved" for entry in approvals)
        next_stage = "dic" if (all_sic_approved or is_dic) else "sic"
        duty_exchange_request_collection.update_one(
            {"_id": object_id, "status": "Pending", "stage": stage},
            {"$set": {"sicApprovals": approvals, "stage": next_stage, "updatedAt": now},
             "$push": {"decisionHistory": history_entry}},
        )
        if all_sic_approved:
            dic_ids = list(dict.fromkeys(
                employee_id
                for entry in request.get("dicApprovals") or []
                for employee_id in normalized_categories(entry.get("employeeIds"))
            ))
            notify_all(
                employee_ids=dic_ids,
                subject="Duty exchange requires final approval",
                message=f"Both SIC approvals are complete for the duty exchange on {request.get('date')}. Final DIC approval is required.",
                ref_id=request_id,
                action="VIEW_CALENDAR",
                type="DUTY",
            )
        return {
            "message": "SIC approval recorded" + ("; sent for final DIC approval" if all_sic_approved else "; awaiting the other SIC"),
            "status": "Pending", "stage": next_stage,
        }

    # Final DIC approval claims the request before applying the exchange so a
    # repeated click cannot swap the two duties a second time.
    claimed = duty_exchange_request_collection.update_one(
        {"_id": object_id, "status": "Pending", "stage": "dic"},
        {"$set": {"status": "Applying", "updatedAt": now}, "$push": {"decisionHistory": history_entry}},
    )
    if claimed.modified_count != 1:
        raise HTTPException(409, "The duty-exchange request is already being processed")
    try:
        exchange_result = exchange_employee_duties(
            {
                "date": request.get("date"),
                "firstEmployeeId": (request.get("firstEmployee") or {}).get("employeeId"),
                "secondEmployeeId": (request.get("secondEmployee") or {}).get("employeeId"),
                "reason": f"Approved employee exchange: {request.get('reason')}",
            },
            user,
        )
    except Exception:
        duty_exchange_request_collection.update_one(
            {"_id": object_id, "status": "Applying"},
            {"$set": {"status": "Pending", "updatedAt": datetime.utcnow()}},
        )
        raise
    completed_at = datetime.utcnow()
    duty_exchange_request_collection.update_one(
        {"_id": object_id, "status": "Applying"},
        {"$set": {
            "status": "Approved", "stage": "complete", "updatedAt": completed_at,
            "completedAt": completed_at, "exchangeId": exchange_result.get("exchangeId"),
            "finalApprovedBy": actor_id,
        }},
    )
    employee_daily_collection.update_many(
        {"exchangeRequestId": request.get("requestId")},
        {"$unset": {"exchangeRequestId": "", "exchangeStatus": ""}},
    )
    notify_all(
        employee_ids=participant_ids,
        subject="Duty exchange finally approved",
        message=f"The duty exchange on {request.get('date')} has been approved and applied.",
        ref_id=request_id,
        action="VIEW_CALENDAR",
        type="DUTY",
    )
    return {"message": "Duty exchange finally approved and applied", "status": "Approved", **exchange_result}


@router.get("/duty-switch/debits")
def get_outstanding_duty_debits(
    employeeId: Optional[str] = Query(None),
    authorityDate: Optional[str] = Query(None),
    user=Depends(get_authenticated_user),
):
    authority_date = authorityDate or datetime.now().strftime("%Y-%m-%d")
    try:
        datetime.strptime(authority_date, "%Y-%m-%d")
    except ValueError as exc:
        raise HTTPException(400, "Authority date must use YYYY-MM-DD format") from exc
    require_duty_switch_authority(user, authority_date)
    query = {"status": "Outstanding", "type": "DutyDebit"}
    if employeeId:
        query["employeeId"] = employee_id_filter(employeeId)
    records = list(duty_balance_ledger_collection.find(query).sort([("createdOn", 1)]).limit(500))
    return [{
        "id": str(item["_id"]),
        "employeeId": str(item.get("employeeId") or ""),
        "employeeName": item.get("employeeName"),
        "sourceDate": item.get("sourceDate"),
        "owedDuty": item.get("owedDuty"),
        "groupName": item.get("groupName"),
        "reason": item.get("reason"),
        "status": item.get("status"),
        "createdOn": api_datetime(item.get("createdOn")),
        "createdBy": item.get("createdBy"),
    } for item in records]


@router.put("/duty-switch/defer")
def defer_employee_duty(
    payload: dict,
    user=Depends(get_authenticated_user),
):
    employee_id = str(payload.get("employeeId") or "").strip()
    duty_date = str(payload.get("date") or "").strip()
    reason = str(payload.get("reason") or "").strip()
    try:
        datetime.strptime(duty_date, "%Y-%m-%d")
    except ValueError as exc:
        raise HTTPException(400, "Duty date must use YYYY-MM-DD format") from exc
    if not employee_id or not reason:
        raise HTTPException(400, "Employee and reason are required")
    actor = require_duty_switch_authority(user, duty_date)
    current = employee_daily_collection.find_one({
        "employeeId": employee_id_filter(employee_id),
        "date": duty_date,
    })
    if not current:
        raise HTTPException(404, "Employee duty record not found for the selected date")
    if current.get("leaveStatus") in ACTIVE_LEAVE_STATUSES:
        raise HTTPException(409, "A duty cannot be deferred while the employee is on leave")
    previous_duty = current.get("assignedDuty")
    if normalized_duty(previous_duty) not in SHIFT_DUTIES:
        raise HTTPException(409, "Only an existing Morning, Evening or Night duty can be deferred")
    existing = duty_balance_ledger_collection.find_one({
        "employeeId": employee_id_filter(employee_id),
        "sourceDate": duty_date,
        "type": "DutyDebit",
        "status": {"$in": ["Creating", "Outstanding", "Applying"]},
    })
    if existing:
        raise HTTPException(409, "An outstanding duty debit already exists for this duty")
    ensure_duty_switch_comp_off_releasable(employee_id, duty_date)

    switch_id = str(uuid.uuid4())
    changed_on = datetime.utcnow()
    employee = employee_by_id(employee_id) or {}
    ledger = {
        "type": "DutyDebit",
        "units": 1,
        "status": "Creating",
        "employeeId": employee_id,
        "employeeName": current.get("name") or employee.get("name"),
        "designation": current.get("designation") or employee.get("designation"),
        "sourceDate": duty_date,
        "owedDuty": previous_duty,
        "groupName": current.get("groupName"),
        "reason": reason,
        "sourceSwitchId": switch_id,
        "createdBy": actor,
        "createdOn": changed_on,
    }
    inserted = duty_balance_ledger_collection.insert_one(ledger)
    previous = {
        "assignedDuty": previous_duty,
        "groupName": current.get("groupName"),
        "replacementDuty": bool(current.get("replacementDuty")),
    }
    updated = {"assignedDuty": "OFF", "groupName": current.get("groupName")}
    common_switch = {
        "switchId": switch_id,
        "changedBy": actor,
        "changedOn": changed_on,
        "reason": reason,
        "source": "Deferred duty debit",
        "sourceDate": duty_date,
        "destinationDate": None,
        "dutyDebitId": str(inserted.inserted_id),
    }
    result = employee_daily_collection.update_one(
        {"_id": current["_id"], "assignedDuty": previous_duty},
        {"$set": {
            **updated,
            "lastDutySwitch": {**common_switch, "previous": previous, "direction": "debit"},
        }},
    )
    if result.modified_count != 1:
        duty_balance_ledger_collection.delete_one({"_id": inserted.inserted_id, "status": "Creating"})
        raise HTTPException(409, "The duty changed before the OFF/debit entry could be saved")
    try:
        ledger_result = duty_balance_ledger_collection.update_one(
            {"_id": inserted.inserted_id, "status": "Creating"},
            {"$set": {"status": "Outstanding"}},
        )
        if ledger_result.modified_count != 1:
            raise RuntimeError("Duty debit ledger could not be finalized")
        duty_switch_collection.insert_one({
            **common_switch,
            "date": duty_date,
            "direction": "debit",
            "employeeId": employee_id,
            "employeeName": ledger["employeeName"],
            "designation": ledger["designation"],
            "previous": previous,
            "updated": updated,
            "dutyDebitCreated": True,
        })
        clear_available_duty_switch_comp_off(employee_id, duty_date)
    except Exception:
        employee_daily_collection.update_one(
            {"_id": current["_id"], "lastDutySwitch.switchId": switch_id},
            {"$set": {"assignedDuty": previous_duty, "groupName": previous["groupName"]}, "$unset": {"lastDutySwitch": ""}},
        )
        duty_balance_ledger_collection.delete_one({"_id": inserted.inserted_id, "status": {"$in": ["Creating", "Outstanding"]}})
        raise
    notify_all(
        employee_ids=[employee_id],
        subject="Duty deferred with outstanding balance",
        message=(
            f"Your {previous_duty} duty on {duty_date} was changed to OFF. "
            "One duty debit is outstanding and must be settled by a later duty assignment. "
            f"Reason: {reason}"
        ),
        ref_id=switch_id,
        action="VIEW_CALENDAR",
        type="DUTY",
    )
    return {
        "message": "Duty changed to OFF and one outstanding duty debit was created",
        "switchId": switch_id,
        "dutyDebitId": str(inserted.inserted_id),
        "employeeId": employee_id,
        "date": duty_date,
        "previousDuty": previous_duty,
        "updatedDuty": "OFF",
        "balanceChange": 1,
    }


@router.put("/duty-switch/debits/{debit_id}/settle")
def settle_employee_duty_debit(
    debit_id: str,
    payload: dict,
    user=Depends(get_authenticated_user),
):
    try:
        object_id = ObjectId(debit_id)
    except Exception as exc:
        raise HTTPException(400, "Invalid duty debit selection") from exc
    destination_date = str(payload.get("destinationDate") or "").strip()
    requested_duty = str(payload.get("assignedDuty") or "").strip()
    reason = str(payload.get("reason") or "").strip()
    try:
        datetime.strptime(destination_date, "%Y-%m-%d")
    except ValueError as exc:
        raise HTTPException(400, "Destination date must use YYYY-MM-DD format") from exc
    if not reason:
        raise HTTPException(400, "Settlement reason is required")
    actor = require_duty_switch_authority(user, destination_date)
    debit = duty_balance_ledger_collection.find_one({"_id": object_id, "type": "DutyDebit", "status": "Outstanding"})
    if not debit:
        raise HTTPException(409, "The selected duty debit is no longer outstanding")
    employee_id = str(debit.get("employeeId") or "").strip()
    destination = employee_daily_collection.find_one({
        "employeeId": employee_id_filter(employee_id),
        "date": destination_date,
    })
    if not destination:
        raise HTTPException(404, "Employee duty record not found for the settlement date")
    if destination.get("leaveStatus") in ACTIVE_LEAVE_STATUSES:
        raise HTTPException(409, "A deferred duty cannot be settled while the employee is on leave")
    previous_duty = destination.get("assignedDuty")
    if normalized_duty(previous_duty) not in OFF_DUTIES:
        raise HTTPException(409, "The settlement date must currently be a rostered OFF day")
    assigned_duty = requested_duty or str(debit.get("owedDuty") or "")
    if normalized_duty(assigned_duty) not in SHIFT_DUTIES:
        raise HTTPException(400, "Settlement duty must be Morning, Evening or Night")

    switch_id = str(uuid.uuid4())
    changed_on = datetime.utcnow()
    claimed = duty_balance_ledger_collection.update_one(
        {"_id": object_id, "status": "Outstanding"},
        {"$set": {"status": "Applying", "settlementSwitchId": switch_id, "updatedOn": changed_on}},
    )
    if claimed.modified_count != 1:
        raise HTTPException(409, "The selected duty debit is already being settled")
    previous = {
        "assignedDuty": previous_duty,
        "groupName": destination.get("groupName"),
        "replacementDuty": bool(destination.get("replacementDuty")),
    }
    updated = {"assignedDuty": assigned_duty, "groupName": destination.get("groupName") or debit.get("groupName")}
    common_switch = {
        "switchId": switch_id,
        "changedBy": actor,
        "changedOn": changed_on,
        "reason": reason,
        "source": "Deferred duty settlement",
        "sourceDate": debit.get("sourceDate"),
        "destinationDate": destination_date,
        "dutyDebitId": debit_id,
    }
    destination_result = employee_daily_collection.update_one(
        {"_id": destination["_id"], "assignedDuty": previous_duty},
        {"$set": {
            **updated,
            "lastDutySwitch": {**common_switch, "previous": previous, "direction": "credit"},
        }},
    )
    if destination_result.modified_count != 1:
        duty_balance_ledger_collection.update_one(
            {"_id": object_id, "status": "Applying", "settlementSwitchId": switch_id},
            {"$set": {"status": "Outstanding"}, "$unset": {"settlementSwitchId": "", "updatedOn": ""}},
        )
        raise HTTPException(409, "The destination duty changed before the debit could be settled")
    try:
        ledger_result = duty_balance_ledger_collection.update_one(
            {"_id": object_id, "status": "Applying", "settlementSwitchId": switch_id},
            {"$set": {
                "status": "Settled",
                "settlementDate": destination_date,
                "settledDuty": assigned_duty,
                "settledBy": actor,
                "settledOn": changed_on,
                "settlementReason": reason,
            }},
        )
        if ledger_result.modified_count != 1:
            raise RuntimeError("Duty debit settlement could not be finalized")
        duty_switch_collection.insert_one({
            **common_switch,
            "date": destination_date,
            "direction": "credit",
            "employeeId": employee_id,
            "employeeName": destination.get("name") or debit.get("employeeName"),
            "designation": destination.get("designation") or debit.get("designation"),
            "previous": previous,
            "updated": updated,
            "dutyDebitSettled": True,
            "compOffAwarded": False,
        })
    except Exception:
        employee_daily_collection.update_one(
            {"_id": destination["_id"], "lastDutySwitch.switchId": switch_id},
            {"$set": {"assignedDuty": previous_duty, "groupName": previous["groupName"]}, "$unset": {"lastDutySwitch": ""}},
        )
        duty_balance_ledger_collection.update_one(
            {"_id": object_id, "settlementSwitchId": switch_id},
            {"$set": {"status": "Outstanding"}, "$unset": {
                "settlementSwitchId": "", "settlementDate": "", "settledDuty": "",
                "settledBy": "", "settledOn": "", "settlementReason": "", "updatedOn": "",
            }},
        )
        raise
    notify_all(
        employee_ids=[employee_id],
        subject="Outstanding duty balance settled",
        message=(
            f"Your outstanding {debit.get('owedDuty') or 'shift'} duty from {debit.get('sourceDate')} "
            f"was settled by {assigned_duty} duty on {destination_date}. No C-OFF was created. "
            f"Reason: {reason}"
        ),
        ref_id=switch_id,
        action="VIEW_CALENDAR",
        type="DUTY",
    )
    remaining = duty_balance_ledger_collection.count_documents({
        "employeeId": employee_id_filter(employee_id), "type": "DutyDebit", "status": "Outstanding",
    })
    return {
        "message": "Outstanding duty debit settled; no C-OFF was created",
        "switchId": switch_id,
        "dutyDebitId": debit_id,
        "employeeId": employee_id,
        "sourceDate": debit.get("sourceDate"),
        "destinationDate": destination_date,
        "assignedDuty": assigned_duty,
        "balanceChange": -1,
        "outstandingBalance": remaining,
        "compOffAwarded": False,
    }


@router.put("/duty-switch/cross-date")
def move_employee_duty_to_another_date(
    payload: dict,
    user=Depends(get_authenticated_user),
):
    employee_id = str(payload.get("employeeId") or "").strip()
    source_date = str(payload.get("sourceDate") or "").strip()
    destination_date = str(payload.get("destinationDate") or "").strip()
    requested_destination_duty = str(payload.get("destinationDuty") or "").strip()
    leave_id = str(payload.get("leaveId") or "").strip()
    reason = str(payload.get("reason") or "").strip()
    vacancy_replacement_id = str(payload.get("vacancyReplacementEmployeeId") or "").strip()

    for value, label in ((source_date, "Source date"), (destination_date, "Destination date")):
        try:
            datetime.strptime(value, "%Y-%m-%d")
        except ValueError as exc:
            raise HTTPException(400, f"{label} must use YYYY-MM-DD format") from exc
    if not employee_id or not reason:
        raise HTTPException(400, "Employee and reason are required")
    actor = require_duty_switch_authority(user, source_date)
    if destination_date != source_date:
        require_duty_switch_authority(user, destination_date)
    linked_leave = None
    linked_leave_duty = None
    if leave_id:
        try:
            linked_leave = leave_request_collection.find_one({"_id": ObjectId(leave_id)})
        except Exception as exc:
            raise HTTPException(400, "Invalid leave selection") from exc
        if not linked_leave:
            raise HTTPException(404, "Selected leave record was not found")
        if linked_leave.get("date") != destination_date:
            raise HTTPException(409, "The selected leave must be on the destination date")
        if (
            linked_leave.get("finalStatus") != "Approved"
            or not linked_leave.get("replacementRequired")
            or linked_leave.get("replacement")
        ):
            raise HTTPException(409, "The selected leave is no longer pending replacement")
        if str(linked_leave.get("employeeId") or "") == employee_id:
            raise HTTPException(409, "An employee cannot replace their own leave")
        require_replacement_authority(user, linked_leave)
        linked_leave_daily = employee_daily_collection.find_one({
            "employeeId": employee_id_filter(linked_leave.get("employeeId")),
            "date": destination_date,
        }) or {}
        linked_leave_duty = linked_leave_daily.get("assignedDuty") or linked_leave.get("assignedDuty")
    source_record = employee_daily_collection.find_one({
        "employeeId": employee_id_filter(employee_id),
        "date": source_date,
    })
    destination_record = employee_daily_collection.find_one({
        "employeeId": employee_id_filter(employee_id),
        "date": destination_date,
    })
    if not source_record or not destination_record:
        raise HTTPException(404, "The employee must have duty records on both selected dates")
    if (
        source_record.get("leaveStatus") in ACTIVE_LEAVE_STATUSES
        or destination_record.get("leaveStatus") in ACTIVE_LEAVE_STATUSES
    ):
        raise HTTPException(409, "A duty cannot be moved to or from a date on which the employee is on leave")

    source_duty = source_record.get("assignedDuty")
    destination_duty = destination_record.get("assignedDuty")
    source_duty_normalized = normalized_duty(source_duty)
    destination_duty_normalized = normalized_duty(destination_duty)
    if source_duty_normalized not in SHIFT_DUTIES | OFF_DUTIES:
        raise HTTPException(409, "The source date must contain a shift duty or rostered OFF")
    if source_duty_normalized in OFF_DUTIES and destination_duty_normalized not in OFF_DUTIES:
        raise HTTPException(
            409,
            "An OFF source date can be used only when the destination date is also OFF",
        )
    moved_duty = linked_leave_duty or requested_destination_duty or source_duty
    if normalized_duty(moved_duty) not in SHIFT_DUTIES:
        raise HTTPException(400, "Destination shift must be Morning, Evening or Night duty")

    # A same-date operation is a single reassignment, not a swap. This is
    # useful when an authority needs to change or add one duty without moving
    # a second assignment in the opposite direction.
    if source_date == destination_date:
        if linked_leave:
            replacement_result = assign_replacement(
                leave_id,
                {
                    "replacementEmployeeId": employee_id,
                    "mode": "normal",
                    "halfDuty": False,
                    "reason": reason,
                },
                user=user,
            )
            refreshed_leave = leave_request_collection.find_one({"_id": linked_leave["_id"]}) or linked_leave
            replacement = refreshed_leave.get("replacement") or {}
            refreshed_daily = employee_daily_collection.find_one({
                "employeeId": employee_id_filter(employee_id),
                "date": source_date,
            }) or {}
            updated = {
                "assignedDuty": refreshed_daily.get("assignedDuty") or linked_leave_duty,
                "groupName": refreshed_daily.get("groupName") or linked_leave.get("groupName"),
                "replacementDuty": True,
            }
            previous = {
                "assignedDuty": source_duty,
                "groupName": source_record.get("groupName"),
                "replacementDuty": bool(source_record.get("replacementDuty")),
            }
            return {
                "message": "Single leave-replacement duty assigned successfully",
                "singleAssignment": True,
                "source": {"date": source_date, "previous": previous, "updated": updated},
                "destination": {"date": destination_date, "previous": previous, "updated": updated},
                "compOffAwarded": bool(replacement.get("compOffAwarded")),
                "compOffId": replacement.get("compOffId"),
                "linkedLeave": {
                    "id": leave_id,
                    "employeeId": linked_leave.get("employeeId"),
                    "name": linked_leave.get("name"),
                    "assignedDuty": linked_leave.get("assignedDuty"),
                    "groupName": linked_leave.get("groupName"),
                },
                "replacementResult": replacement_result,
            }

        switch_id = str(uuid.uuid4())
        changed_on = datetime.utcnow()
        updated_group = (
            linked_leave.get("groupName")
            if linked_leave
            else source_record.get("groupName")
        )
        previous = {
            "assignedDuty": source_duty,
            "groupName": source_record.get("groupName"),
            "replacementDuty": bool(source_record.get("replacementDuty")),
        }
        updated = {
            "assignedDuty": moved_duty,
            "groupName": updated_group,
            "replacementDuty": bool(source_record.get("replacementDuty")),
        }
        common_switch = {
            "switchId": switch_id,
            "changedBy": actor,
            "changedOn": changed_on,
            "reason": reason,
            "source": "Single-date duty assignment",
            "sourceDate": source_date,
            "destinationDate": destination_date,
            "leaveId": leave_id or None,
        }
        result = employee_daily_collection.update_one(
            {"_id": source_record["_id"], "assignedDuty": source_duty},
            {"$set": {
                "assignedDuty": moved_duty,
                "groupName": updated_group,
                "lastDutySwitch": {
                    **common_switch,
                    "previous": previous,
                    "direction": "single",
                },
            }},
        )
        if result.modified_count != 1:
            raise HTTPException(409, "The duty changed before this assignment could be saved")

        employee = employee_by_id(employee_id) or {}
        audit = {
            **common_switch,
            "date": source_date,
            "direction": "single",
            "employeeId": employee_id,
            "employeeName": source_record.get("name") or employee.get("name"),
            "designation": source_record.get("designation") or employee.get("designation"),
            "previous": previous,
            "updated": updated,
        }
        duty_switch_collection.insert_one(audit)
        # Rule 6: Switching/moving duty does NOT grant C-OFF

        comp_off_id = None

        if normalized_duty(moved_duty) in EXEMPT_NEXT_DAY_DUTIES:

            revoke_previous_night_additional_comp_off(employee_id, source_date, reason)
        if comp_off_id:
            duty_switch_collection.update_many(
                {"switchId": switch_id, "direction": "single"},
                {"$set": {"compOffAwarded": True, "compOffId": comp_off_id}},
            )
            employee_daily_collection.update_one(
                {"_id": source_record["_id"]},
                {"$set": {"lastDutySwitch.compOffAwarded": True, "lastDutySwitch.compOffId": comp_off_id}},
            )

        replacement_result = None
        if linked_leave:
            replacement_result = assign_replacement(
                leave_id,
                {
                    "replacementEmployeeId": employee_id,
                    "mode": "normal",
                    "halfDuty": False,
                    "reason": reason,
                },
                user=user,
            )
        notify_all(
            employee_ids=[employee_id],
            subject="Duty assignment changed",
            message=(
                f"Your duty on {source_date} was changed from {source_duty or '-'} "
                f"to {moved_duty or '-'}."
                + (
                    f" You were linked as replacement for {linked_leave.get('name') or linked_leave.get('employeeId')}."
                    if linked_leave else ""
                )
                + f" Reason: {reason}"
            ),
            ref_id=switch_id,
            action="VIEW_CALENDAR",
            type="DUTY",
        )
        return {
            "message": "Single duty assigned successfully",
            "switchId": switch_id,
            "singleAssignment": True,
            "source": {"date": source_date, "previous": previous, "updated": updated},
            "destination": {"date": destination_date, "previous": previous, "updated": updated},
            "compOffAwarded": bool(comp_off_id),
            "compOffId": comp_off_id,
            "linkedLeave": {
                "id": leave_id,
                "employeeId": linked_leave.get("employeeId"),
                "name": linked_leave.get("name"),
                "assignedDuty": linked_leave.get("assignedDuty"),
                "groupName": linked_leave.get("groupName"),
            } if linked_leave else None,
            "replacementResult": replacement_result,
        }

    transfer_from_working_day = source_duty_normalized in SHIFT_DUTIES
    additional_off_day_duty = (
        source_duty_normalized in OFF_DUTIES
        and destination_duty_normalized in OFF_DUTIES
    )
    source_becomes_off = transfer_from_working_day and destination_duty_normalized in OFF_DUTIES
    if source_becomes_off:
        ensure_duty_switch_comp_off_releasable(employee_id, source_date)

    switch_id = str(uuid.uuid4())
    changed_on = datetime.utcnow()
    source_previous = {
        "assignedDuty": source_duty,
        "groupName": source_record.get("groupName"),
        "replacementDuty": bool(source_record.get("replacementDuty")),
    }
    destination_previous = {
        "assignedDuty": destination_duty,
        "groupName": destination_record.get("groupName"),
        "replacementDuty": bool(destination_record.get("replacementDuty")),
    }
    source_updated = {
        "assignedDuty": destination_duty,
        "groupName": source_record.get("groupName"),
    }
    destination_updated = {
        "assignedDuty": moved_duty,
        "groupName": (
            linked_leave.get("groupName")
            if linked_leave
            else destination_record.get("groupName") or source_record.get("groupName")
        ),
    }
    common_switch = {
        "switchId": switch_id,
        "changedBy": actor,
        "changedOn": changed_on,
        "reason": reason,
        "source": "Cross-date duty transfer",
        "sourceDate": source_date,
        "destinationDate": destination_date,
        "leaveId": leave_id or None,
    }

    # A cross-date move linked to approved leave is an additional destination
    # duty, not a two-way swap. The employee keeps their normal destination-day
    # duty and the source-day assignment becomes a visible vacancy.
    if linked_leave and transfer_from_working_day:
        vacancy_daily = None
        vacancy_employee = {}
        if vacancy_replacement_id:
            if vacancy_replacement_id == employee_id:
                raise HTTPException(409, "The employee whose duty moved cannot fill the vacated source duty")
            vacancy_daily = employee_daily_collection.find_one({
                "employeeId": employee_id_filter(vacancy_replacement_id), "date": source_date,
            })
            vacancy_employee = employee_by_id(vacancy_replacement_id) or {}
            if not vacancy_daily:
                raise HTTPException(404, "The selected source-duty replacement has no duty record on that date")
            if vacancy_daily.get("leaveStatus") in ACTIVE_LEAVE_STATUSES:
                raise HTTPException(409, "The selected source-duty replacement is on leave")
        source_updated = {
            "assignedDuty": "OFF",
            "groupName": source_record.get("groupName"),
            "replacementRequired": True,
            "vacatedDuty": source_duty,
            "vacancyReason": "Duty moved to cover leave replacement",
        }
        source_result = employee_daily_collection.update_one(
            {"_id": source_record["_id"], "assignedDuty": source_duty},
            {
                "$set": {
                    **source_updated,
                    "lastDutySwitch": {**common_switch, "previous": source_previous, "direction": "source"},
                },
                "$unset": {"replacementDuty": "", "replacementFor": "", "replacementOriginal": ""},
            },
        )
        if source_result.modified_count != 1:
            raise HTTPException(409, "The source duty changed before this transfer could be saved")

        replacement_result = assign_replacement(
            leave_id,
            {"replacementEmployeeId": employee_id, "mode": "normal", "halfDuty": False, "reason": reason},
            user=user,
        )

        vacancy_replacement = None
        if vacancy_replacement_id:
            vacancy_previous = {
                "assignedDuty": vacancy_daily.get("assignedDuty"),
                "groupName": vacancy_daily.get("groupName"),
                "replacementDuty": bool(vacancy_daily.get("replacementDuty")),
            }
            vacancy_updated = {
                "assignedDuty": source_duty,
                "groupName": source_record.get("groupName"),
                "replacementDuty": True,
            }
            vacancy_audit = {
                **common_switch,
                "date": source_date,
                "direction": "source-replacement",
                "employeeId": vacancy_replacement_id,
                "employeeName": vacancy_daily.get("name") or vacancy_employee.get("name"),
                "designation": vacancy_daily.get("designation") or vacancy_employee.get("designation"),
                "previous": vacancy_previous,
                "updated": vacancy_updated,
                "source": "Vacated source duty replacement",
                "replacedEmployeeId": employee_id,
                "replacedEmployeeName": source_record.get("name") or (employee_by_id(employee_id) or {}).get("name"),
            }
            inserted_vacancy_audit = duty_switch_collection.insert_one(vacancy_audit)
            employee_daily_collection.update_one(
                {"_id": vacancy_daily["_id"]},
                {"$set": {
                    **vacancy_updated,
                    "replacementMode": "duty-date-move-vacancy",
                    "replacementFor": {
                        "employeeId": employee_id,
                        "name": source_record.get("name") or (employee_by_id(employee_id) or {}).get("name"),
                    },
                    "replacementOriginal": {
                        field: vacancy_daily.get(field)
                        for field in ("assignedDuty", "groupName", "rosterId") if field in vacancy_daily
                    },
                    "lastDutySwitch": {
                        "auditId": str(inserted_vacancy_audit.inserted_id), "changedBy": actor,
                        "changedOn": changed_on, "reason": reason, "previous": vacancy_previous,
                    },
                }},
            )
            vacancy_replacement = {
                "employeeId": vacancy_replacement_id, "name": vacancy_audit.get("employeeName"),
            }
            notify_all(
                employee_ids=[vacancy_replacement_id], subject="Replacement duty assigned",
                message=(f"You were assigned {source_duty} duty on {source_date} in place of "
                         f"{source_record.get('name') or employee_id}. Reason: {reason}"),
                ref_id=switch_id, action="VIEW_CALENDAR", type="DUTY",
            )

        destination_updated = {
            "assignedDuty": moved_duty, "groupName": linked_leave.get("groupName"), "replacementDuty": True,
        }
        duty_switch_collection.insert_many([
            {**common_switch, "date": source_date, "direction": "source", "employeeId": employee_id,
             "employeeName": source_record.get("name") or (employee_by_id(employee_id) or {}).get("name"),
             "designation": source_record.get("designation"), "previous": source_previous, "updated": source_updated},
            {**common_switch, "date": destination_date, "direction": "destination-additional", "employeeId": employee_id,
             "employeeName": destination_record.get("name") or (employee_by_id(employee_id) or {}).get("name"),
             "designation": destination_record.get("designation"), "previous": destination_previous, "updated": destination_updated},
        ])
        if vacancy_replacement:
            employee_daily_collection.update_one(
                {"_id": source_record["_id"]}, {"$set": {"vacancyReplacement": vacancy_replacement}},
            )
        notify_all(
            employee_ids=[employee_id], subject="Duty moved to cover leave",
            message=(f"Your {source_duty or '-'} duty on {source_date} was moved as an additional "
                     f"{moved_duty or '-'} duty on {destination_date}. The original source slot is vacant. Reason: {reason}"),
            ref_id=switch_id, action="VIEW_CALENDAR", type="DUTY",
        )
        return {
            "message": "Duty moved as an additional replacement duty; source duty marked vacant",
            "switchId": switch_id,
            "source": {"date": source_date, "previous": source_previous, "updated": source_updated},
            "destination": {"date": destination_date, "previous": destination_previous, "updated": destination_updated},
            "vacancyReplacement": vacancy_replacement, "compOffAwarded": False,
            "linkedLeave": {"id": leave_id, "employeeId": linked_leave.get("employeeId"),
                            "name": linked_leave.get("name"), "assignedDuty": linked_leave.get("assignedDuty"),
                            "groupName": linked_leave.get("groupName")},
            "replacementResult": replacement_result,
        }

    source_result = employee_daily_collection.update_one(
        {"_id": source_record["_id"], "assignedDuty": source_duty},
        {"$set": {
            **source_updated,
            "lastDutySwitch": {**common_switch, "previous": source_previous, "direction": "source"},
        }},
    )
    if source_result.modified_count != 1:
        raise HTTPException(409, "The source duty changed before this transfer could be saved")
    destination_result = employee_daily_collection.update_one(
        {"_id": destination_record["_id"], "assignedDuty": destination_duty},
        {"$set": {
            **destination_updated,
            "lastDutySwitch": {**common_switch, "previous": destination_previous, "direction": "destination"},
        }},
    )
    if destination_result.modified_count != 1:
        employee_daily_collection.update_one(
            {"_id": source_record["_id"]},
            {"$set": {
                "assignedDuty": source_previous["assignedDuty"],
                "groupName": source_previous["groupName"],
            }},
        )
        raise HTTPException(409, "The destination duty changed before this transfer could be saved")
    if source_becomes_off:
        clear_available_duty_switch_comp_off(employee_id, source_date)

    employee = employee_by_id(employee_id) or {}
    audit_records = [
        {
            **common_switch,
            "date": source_date,
            "direction": "source",
            "employeeId": employee_id,
            "employeeName": source_record.get("name") or employee.get("name"),
            "designation": source_record.get("designation") or employee.get("designation"),
            "previous": source_previous,
            "updated": source_updated,
        },
        {
            **common_switch,
            "date": destination_date,
            "direction": "destination",
            "employeeId": employee_id,
            "employeeName": destination_record.get("name") or employee.get("name"),
            "designation": destination_record.get("designation") or employee.get("designation"),
            "previous": destination_previous,
            "updated": destination_updated,
        },
    ]
    duty_switch_collection.insert_many(audit_records)
    # USER REQUIREMENT: Moving a duty across dates is NOT an extra duty (no C-OFF awarded)
    comp_off_id = None
    if comp_off_id:
        duty_switch_collection.update_many(
            {"switchId": switch_id, "direction": "destination"},
            {"$set": {"compOffAwarded": True, "compOffId": comp_off_id}},
        )
        employee_daily_collection.update_one(
            {"_id": destination_record["_id"]},
            {"$set": {"lastDutySwitch.compOffAwarded": True, "lastDutySwitch.compOffId": comp_off_id}},
        )

    replacement_result = None
    if linked_leave:
        replacement_result = assign_replacement(
            leave_id,
            {
                "replacementEmployeeId": employee_id,
                "mode": "normal",
                "halfDuty": False,
                "reason": reason,
            },
            user=user,
        )

    notify_all(
        employee_ids=[employee_id],
        subject="Duty moved to another date",
        message=(
            f"Your {source_duty or '-'} duty was moved from {source_date} to "
            f"{moved_duty or '-'} duty on {destination_date}. "
            f"The {destination_duty or 'OFF'} assignment was moved to {source_date}."
            + (
                f" You were linked as replacement for {linked_leave.get('name') or linked_leave.get('employeeId')}."
                if linked_leave else ""
            )
            + f" Reason: {reason}"
        ),
        ref_id=switch_id,
        action="VIEW_CALENDAR",
        type="DUTY",
    )
    return {
        "message": "Duty moved between dates successfully",
        "switchId": switch_id,
        "source": {"date": source_date, "previous": source_previous, "updated": source_updated},
        "destination": {
            "date": destination_date,
            "previous": destination_previous,
            "updated": destination_updated,
        },
        "compOffAwarded": bool(comp_off_id),
        "compOffId": comp_off_id,
        "compOffReason": (
            "Additional duty assigned where both source and destination were OFF"
            if comp_off_id
            else "Not eligible because an existing working duty was shifted"
            if transfer_from_working_day and destination_duty_normalized in OFF_DUTIES
            else None
        ),
        "linkedLeave": {
            "id": leave_id,
            "employeeId": linked_leave.get("employeeId"),
            "name": linked_leave.get("name"),
            "assignedDuty": linked_leave.get("assignedDuty"),
            "groupName": linked_leave.get("groupName"),
        } if linked_leave else None,
        "replacementResult": replacement_result,
    }


@router.get("/duty-switch/history")
def duty_switch_history(
    startDate: Optional[str] = Query(None),
    endDate: Optional[str] = Query(None),
    user=Depends(get_authenticated_user),
):
    authority_date = endDate or startDate or datetime.now().strftime("%Y-%m-%d")
    require_duty_switch_authority(user, authority_date)
    query = {}
    if startDate or endDate:
        query["date"] = {}
        if startDate:
            query["date"]["$gte"] = startDate
        if endDate:
            query["date"]["$lte"] = endDate
    records = list(duty_switch_collection.find(query).sort([("changedOn", -1)]).limit(200))

    # Older replacement allocations were recorded as duty notifications but
    # were not always copied to the duty-switch audit. Surface those existing
    # assignments in the same history without mutating historical records.
    notification_query = {"leaveId": {"$exists": True}, "assignedDuty": {"$exists": True}}
    if startDate or endDate:
        notification_query["date"] = {}
        if startDate:
            notification_query["date"]["$gte"] = startDate
        if endDate:
            notification_query["date"]["$lte"] = endDate
    notifications = list(
        duty_notification_collection.find(notification_query).sort([("createdAt", -1)]).limit(200)
    )
    existing_replacement_keys = {
        (str(record.get("leaveId") or ""), str(record.get("employeeId") or ""))
        for record in records
        if "replacement" in str(record.get("source") or "").lower()
    }
    notification_leave_ids = [
        ObjectId(item.get("leaveId"))
        for item in notifications
        if ObjectId.is_valid(str(item.get("leaveId") or ""))
    ]
    notification_leaves = {
        str(item["_id"]): item
        for item in leave_request_collection.find(
            {"_id": {"$in": notification_leave_ids}},
            {"name": 1, "employeeId": 1, "groupName": 1},
        )
    }
    for item in notifications:
        key = (str(item.get("leaveId") or ""), str(item.get("employeeId") or ""))
        if key in existing_replacement_keys:
            continue
        leave = notification_leaves.get(key[0], {})
        records.append({
            "_id": f"replacement-notification-{item['_id']}",
            "date": item.get("date"),
            "employeeId": item.get("employeeId"),
            "employeeName": item.get("employeeName"),
            "previous": {},
            "updated": {
                "assignedDuty": item.get("assignedDuty"),
                "groupName": item.get("groupName") or leave.get("groupName"),
                "replacementDuty": True,
            },
            "reason": f"Assigned in place of {leave.get('name') or leave.get('employeeId') or 'employee on leave'}",
            "changedBy": item.get("assignedBy") or "-",
            "changedOn": item.get("createdAt"),
            "source": "Leave replacement assignment",
            "leaveId": key[0],
            "replacedEmployeeId": leave.get("employeeId"),
            "replacedEmployeeName": leave.get("name"),
        })
        existing_replacement_keys.add(key)

    records.sort(key=lambda item: item.get("changedOn") or datetime.min, reverse=True)
    records = records[:200]
    actor_ids = list({
        str(record.get("changedBy") or "").strip()
        for record in records
        if str(record.get("changedBy") or "").strip()
    })
    actor_names = {
        str(item.get("userId") or item.get("employeeId") or ""): item.get("name")
        for item in employee_collection.find(
            {"$or": [{"userId": {"$in": actor_ids}}, {"employeeId": {"$in": actor_ids}}]},
            {"userId": 1, "employeeId": 1, "name": 1},
        )
    }
    for record in records:
        record["_id"] = str(record["_id"])
        record["changedOn"] = api_datetime(record.get("changedOn"))
        record["changedByName"] = actor_names.get(str(record.get("changedBy") or ""), record.get("changedBy"))
    return records


@router.get("/pending")
def pending_replacements(user=Depends(get_authenticated_user)):

    leaves = list(
        leave_request_collection.find({
            "finalStatus": "Approved",
            "replacement": None
        })
    )

    result = []

    for l in leaves:
        if not has_replacement_authority(user, l):
            continue

        leave_date = l.get("date")

        # =============================
        # GET DAILY RECORD
        # =============================
        duty = employee_daily_collection.find_one({
            "employeeId": l["employeeId"],
            "date": leave_date
        })

        # An approved leave on a rostered shift must remain available for an
        # optional operational replacement even when the approvers originally
        # marked replacementRequired=false. That flag means a replacement was
        # not mandatory during approval; it must not prevent a later duty
        # reassignment when operational conditions require one.
        assigned_duty = (duty or {}).get("assignedDuty") or l.get("assignedDuty")
        if not l.get("replacementRequired") and normalized_duty(assigned_duty) not in SHIFT_DUTIES:
            continue

        is_sic_flag = leave_requires_sic(l, duty)
        if is_sic_flag:
            # USER REQUIREMENT: If SIC on leave and DIC didn't mark for replacement, no replacement requirement!
            sic_marked = bool(
                l.get("dicReplacementRequired") is True
                or (l.get("replacementRequired") is True and l.get("dicReplacementRequired") is not False)
            )
            if not sic_marked:
                continue

        # =============================
        # DATE LOGIC (FIXED POSITION)
        # =============================
        dt = datetime.strptime(leave_date, "%Y-%m-%d")
        weekday = dt.strftime("%A")

        next_day = (dt + timedelta(days=1)).strftime("%Y-%m-%d")

        next_day_record = employee_daily_collection.find_one({
            "employeeId": l["employeeId"],
            "date": next_day
        })

        next_day_is_holiday = (
            next_day_record and next_day_record.get("isHoliday") == "Y"
        )

        is_friday = weekday == "Friday"

        # =============================
        # RESPONSE
        # =============================
        result.append({
            "id": str(l["_id"]),
            "employeeId": l["employeeId"],
            "name": l["name"],
            "groupName": l.get("groupName"),
            "leaveType": l.get("leaveType"),
            "date": leave_date,
            "assignedDuty": assigned_duty,
            "replacementRequired": bool(l.get("replacementRequired")),
            "isSIC": is_sic_flag,
            "organization": group_organization_context(l.get("groupName")),
            "authorityIds": replacement_authority_ids(l),

            # ðŸ”¥ NEW FIELDS
            "isFriday": is_friday,
            "nextDayHoliday": next_day_is_holiday
        })

    return result


@router.get("/assigned")
def assigned_replacements(user=Depends(get_authenticated_user)):
    leaves = leave_request_collection.find({
        "finalStatus": "Approved",
        "replacement.employeeId": {"$exists": True, "$ne": None},
    }).sort([("date", 1), ("replacement.assignedOn", -1)])
    result = []
    for leave in leaves:
        if not has_replacement_authority(user, leave):
            continue
        replacement = leave.get("replacement") or {}
        notification = duty_notification_collection.find_one(
            {
                "leaveId": str(leave["_id"]),
                "employeeId": replacement.get("employeeId"),
                "status": {"$ne": "Superseded"},
            },
            sort=[("createdAt", -1)],
        ) or {}
        leave_daily = employee_daily_collection.find_one({
            "employeeId": leave.get("employeeId"),
            "date": leave.get("date"),
        }) or {}
        result.append({
            "id": str(leave["_id"]),
            "employeeId": leave.get("employeeId"),
            "name": leave.get("name"),
            "groupName": leave.get("groupName"),
            "leaveType": leave.get("leaveType"),
            "date": leave.get("date"),
            "assignedDuty": leave_daily.get("assignedDuty") or leave.get("assignedDuty"),
            "isSIC": leave_requires_sic(leave, leave_daily),
            "actingSIC": leave.get("actingSIC"),
            "organization": group_organization_context(leave.get("groupName")),
            "replacement": {
                "employeeId": replacement.get("employeeId"),
                "name": replacement.get("name"),
                "mode": replacement.get("mode"),
                "assignedOn": replacement.get("assignedOn"),
            },
            "notificationStatus": notification.get("status") or "Not recorded",
            "notificationDecision": notification.get("decision"),
            "notificationReason": notification.get("reason"),
            "notificationAutoAccepted": bool(notification.get("autoAccepted")),
            "notificationCutoffTime": api_datetime(notification.get("cutoffTime")),
            "mailDelivery": notification.get("mailDelivery") or {},
            "decisionHistory": api_decision_history(notification.get("decisionHistory")),
            "canChange": notification.get("status") not in {"Denied", "Superseded"},
        })
    return result


@router.get("/assignment-audit")
def replacement_assignment_audit(
    startDate: Optional[str] = Query(None),
    endDate: Optional[str] = Query(None),
    employeeId: Optional[str] = Query(None),
    user=Depends(get_current_user),
):
    check_replacement_access(user)
    auto_accept_pending_duty_notifications()
    query = {
        "$or": [
            {"assignedDuty": {"$exists": True, "$ne": None}},
            {"status": {"$in": ["Denied", "Cancelled", "Accepted", "Pending"]}},
        ]
    }
    if startDate or endDate:
        query["date"] = {}
        if startDate:
            query["date"]["$gte"] = startDate
        if endDate:
            query["date"]["$lte"] = endDate
    if employeeId:
        query["employeeId"] = str(employeeId).strip()

    notifications = list(duty_notification_collection.find(query).sort([("createdAt", -1)]).limit(500))
    employee_ids = set()
    for item in notifications:
        employee_ids.add(str(item.get("employeeId") or ""))
        employee_ids.update(str(value) for value in normalized_categories(item.get("controllerIds")))
        for decision in item.get("decisionHistory") or []:
            acted_by = str(decision.get("actedBy") or "")
            if acted_by and acted_by != "SYSTEM":
                employee_ids.add(acted_by)
    employee_ids.discard("")
    people = {
        str(person.get("userId") or person.get("employeeId")): person.get("name")
        for person in employee_collection.find(
            {"$or": [{"userId": {"$in": list(employee_ids)}}, {"employeeId": {"$in": list(employee_ids)}}]},
            {"userId": 1, "employeeId": 1, "name": 1},
        )
    }

    leave_ids = [ObjectId(item["leaveId"]) for item in notifications if ObjectId.is_valid(str(item.get("leaveId") or ""))]
    leaves = {
        str(item["_id"]): item
        for item in leave_request_collection.find({"_id": {"$in": leave_ids}}, {"name": 1, "employeeId": 1, "groupName": 1, "leaveType": 1})
    }
    result = []
    for item in notifications:
        leave = leaves.get(str(item.get("leaveId") or ""), {})
        controller_ids = normalized_categories(item.get("controllerIds"))
        decisions = []
        for decision in item.get("decisionHistory") or []:
            acted_by = str(decision.get("actedBy") or "")
            decisions.append({
                **decision,
                "actedByName": "System" if acted_by == "SYSTEM" else people.get(acted_by, acted_by),
                "actedAt": api_datetime(decision.get("actedAt")),
            })
        result.append({
            "id": str(item["_id"]),
            "leaveId": item.get("leaveId"),
            "date": item.get("date"),
            "groupName": item.get("groupName") or leave.get("groupName"),
            "assignedDuty": item.get("assignedDuty"),
            "assignmentMode": item.get("assignmentMode"),
            "employeeId": item.get("employeeId"),
            "employeeName": item.get("employeeName") or people.get(str(item.get("employeeId") or "")),
            "replacedEmployeeId": leave.get("employeeId"),
            "replacedEmployeeName": leave.get("name"),
            "leaveType": leave.get("leaveType"),
            "status": item.get("status") or "Pending",
            "decision": item.get("decision"),
            "reason": item.get("reason"),
            "autoAccepted": bool(item.get("autoAccepted")),
            "controllerIds": controller_ids,
            "controllerNames": [people.get(str(value), str(value)) for value in controller_ids],
            "cutoffTime": api_datetime(item.get("cutoffTime")),
            "createdAt": api_datetime(item.get("createdAt")),
            "updatedAt": api_datetime(item.get("updatedAt")),
            "mailDelivery": {
                **(item.get("mailDelivery") or {}),
                "attemptedAt": api_datetime((item.get("mailDelivery") or {}).get("attemptedAt")),
            },
            "cancellationMailDelivery": {
                **(item.get("cancellationMailDelivery") or {}),
                "attemptedAt": api_datetime((item.get("cancellationMailDelivery") or {}).get("attemptedAt")),
            },
            "decisionHistory": decisions,
        })
    return result


# =========================================================
# GET REPLACEMENT CANDIDATES
# =========================================================

from datetime import datetime, timedelta

# =========================================================
# GET REPLACEMENT CANDIDATES (ADVANCED LOGIC)
# =========================================================

@router.get("/candidates/{leave_id}")
def replacement_candidates(
    leave_id: str,
    roleFilter: str = Query("auto"),
    user=Depends(get_authenticated_user),
):

    leave = leave_request_collection.find_one({"_id": ObjectId(leave_id)})

    if not leave:
        raise HTTPException(status_code=404, detail="Leave request not found")
    require_replacement_authority(user, leave)

    leave_date = leave.get("date")
    leave_daily = employee_daily_collection.find_one({
        "employeeId": leave.get("employeeId"),
        "date": leave_date,
    }) or {}
    required_duty = leave_daily.get("assignedDuty") or leave.get("assignedDuty") or ""

    applicant_emp = employee_collection.find_one({
        "$or": [{"userId": leave.get("employeeId")}, {"employeeId": leave.get("employeeId")}]
    }) or {}
    from crew_legacy.services.replacement_roster_service import get_employee_roles, is_sic_place_vacant
    applicant_has_sic, applicant_has_se = get_employee_roles(applicant_emp)

    # Evaluate whether SIC place is vacant (he is SIC and no acting SIC assigned)
    sic_place_vacant, he_is_sic, has_acting_sic = is_sic_place_vacant(leave, leave_daily)
    is_sic = sic_place_vacant
    next_date = (
        datetime.strptime(leave_date, "%Y-%m-%d") + timedelta(days=1)
    ).strftime("%Y-%m-%d")

    # ðŸ”¥ DATE RANGE (LAST 90 DAYS)
    today = datetime.utcnow()
    last_90_days_date = today - timedelta(days=90)
    last_90_days_str = last_90_days_date.strftime("%Y-%m-%d")
    leave_month = datetime.strptime(leave_date, "%Y-%m-%d").replace(day=1)
    next_month = (leave_month.replace(day=28) + timedelta(days=4)).replace(day=1)
    month_start = leave_month.strftime("%Y-%m-%d")
    month_end = next_month.strftime("%Y-%m-%d")

    result = []
    effective_role_filter = (roleFilter or "auto").strip().lower()
    if effective_role_filter == "auto":
        effective_role_filter = "sic" if sic_place_vacant else "shift_engineer"

    # ==========================================
    # GET CANDIDATES
    # ==========================================
    group_context = group_organization_context(leave.get("groupName"))
    past_shift_roles = historical_shift_roles()
    current_shift_memberships = active_shift_memberships()
    from crew_legacy.services.replacement_roster_service import get_active_shift_group_member_ids
    excluded_group_ids = get_active_shift_group_member_ids()
    candidates = list(employee_collection.find({"isActive": {"$ne": False}}))

    for c in candidates:

        candidate_id = c.get("userId")
        if not candidate_id or candidate_id == leave.get("employeeId"):
            continue
        # USER REQUIREMENT: In crew setup page "crew/setup", persons associated with ANY group
        # must never be counted or included for replacement duty.
        if str(candidate_id).strip() in excluded_group_ids:
            continue

        category = normalized_categories(c.get("category"))
        current_organization = employee_current_organization(c)
        same_department = bool(
            group_context.get("departmentId")
            and group_context["departmentId"] in current_organization["departmentIds"]
        ) or bool(
            group_context.get("departmentName")
            and group_context["departmentName"] in current_organization["departments"]
        )
        historical_roles = past_shift_roles.get(str(candidate_id), set())
        active_membership = current_shift_memberships.get(
            str(candidate_id), {"roles": set(), "groups": set()}
        )
        active_shift_roles = active_membership.get("roles", set())
        active_shift_groups = sorted(active_membership.get("groups", set()))
        organization_eligible = bool(same_department and (historical_roles or active_shift_roles))
        configured_replacement = (
            str(c.get("dutyType") or "").strip().lower() == "replacement"
            or bool(c.get("isIC"))
        )
        if effective_role_filter != "all" and not configured_replacement and not organization_eligible:
            continue

        # ==========================================
        # ROLE FILTER (SIC / SHIFT ENGINEER)
        # USER REQUIREMENT: Based on Role leave, match similar person from the database where SIC or Shift Engineer is mentioned.
        # ==========================================
        cand_has_sic, cand_has_se = get_employee_roles(c)
        is_sic_candidate = cand_has_sic or category_matches(category, "sic")
        is_shift_engineer_candidate = cand_has_se or category_matches(category, "shift engineer")

        if effective_role_filter == "sic" and not is_sic_candidate:
            continue
        if effective_role_filter == "shift_engineer" and not is_shift_engineer_candidate:
            continue

        # ==========================================
        # SKIP IF ON LEAVE
        # ==========================================
        duty = employee_daily_collection.find_one({
            "employeeId": candidate_id,
            "date": leave_date
        })

        active_leave = leave_request_collection.find_one({
            "employeeId": candidate_id,
            "date": leave_date,
            "finalStatus": {"$in": list(ACTIVE_LEAVE_STATUSES)},
        })
        duty_leave_status = str((duty or {}).get("leaveStatus") or "").strip()
        has_leave_conflict = bool(active_leave or duty_leave_status in ACTIVE_LEAVE_STATUSES)
        conflict_reason = (
            f"Excluded: on {duty_leave_status or (active_leave or {}).get('finalStatus') or 'active'} leave on {leave_date}"
            if has_leave_conflict else ""
        )

        # ==========================================
        # REPLACEMENT COUNT (LAST 90 DAYS)
        # ==========================================
        replacement_count = employee_daily_collection.count_documents({
            "employeeId": candidate_id,
            "replacementDuty": True,
            "date": {"$gte": last_90_days_str}
        })
        monthly_replacement_count = employee_daily_collection.count_documents({
            "employeeId": candidate_id,
            "replacementDuty": True,
            "date": {"$gte": month_start, "$lt": month_end},
        })
        organization_labels = " ".join(
            current_organization.get("departments", [])
            + current_organization.get("verticals", [])
            + current_organization.get("sections", [])
        ).upper()
        monthly_quota_applicable = bool(
            "SCADA" in organization_labels
            or re.search(r"(^|[^A-Z])MO([^A-Z]|$)", organization_labels)
        )

        # ==========================================
        # DENIAL COUNT (LAST 90 DAYS)
        # ==========================================
        denial_count = duty_denial_collection.count_documents({
            "employeeId": candidate_id,
            "createdAt": {"$gte": last_90_days_date}
        })
        total_denial_count = duty_denial_collection.count_documents({
            "employeeId": candidate_id,
        })

        # Use the last occurrence of the duty being replaced as the transparent
        # fairness basis for replacement-tagged employees.
        last_matching_duty = employee_daily_collection.find_one({
            "employeeId": candidate_id,
            "assignedDuty": required_duty,
            "date": {"$lt": leave_date},
        }, sort=[("date", -1)])
        last_matching_duty_date = (
            last_matching_duty.get("date") if last_matching_duty else ""
        )
        days_since_matching_duty = date_difference_days(
            leave_date, last_matching_duty_date
        )
        last_shift_duty = last_matching_duty or employee_daily_collection.find_one({
            "employeeId": candidate_id,
            "assignedDuty": {"$in": ["Morning", "Evening", "Night"]},
            "date": {"$lt": leave_date},
        }, sort=[("date", -1)])
        last_duty_date = last_shift_duty.get("date") if last_shift_duty else ""
        last_duty_type = last_shift_duty.get("assignedDuty") if last_shift_duty else ""
        days_since_last_duty = date_difference_days(leave_date, last_duty_date)
        next_day_record = employee_daily_collection.find_one({
            "employeeId": candidate_id,
            "date": next_date,
        }) or {}
        duty_on_date = duty.get("assignedDuty") if duty else ""
        if active_shift_groups:
            candidate_source = "shift" if duty_on_date == required_duty else "otherShift"
        else:
            candidate_source = "replacement" if configured_replacement else "organization"

        # ==========================================
        # APPEND RESULT
        # ==========================================
        result.append({
            "employeeId": candidate_id,
            "name": c.get("name"),
            "designation": c.get("designation"),
            "category": category or (
                ["Former SIC"] if "sic" in historical_roles
                else ["Former Shift Engineer"] if "shift_engineer" in historical_roles
                else []
            ),

            "replacementCount90Days": replacement_count,
            "replacementCountMonth": monthly_replacement_count,
            "replacementMonthlyTarget": 5 if monthly_quota_applicable else None,
            "replacementMonthlyRemaining": max(0, 5 - monthly_replacement_count) if monthly_quota_applicable else None,
            "hasConflict": has_leave_conflict,
            "conflictReason": conflict_reason,
            "denialCount90Days": denial_count,
            "denialCount": total_denial_count,
            "requiredDuty": required_duty,
            "lastMatchingDutyDate": last_matching_duty_date,
            "daysSinceMatchingDuty": days_since_matching_duty,
            "lastDutyDate": last_duty_date,
            "lastDutyType": last_duty_type,
            "daysSinceLastDuty": days_since_last_duty,
            "assignedDuty": duty_on_date or "-",
            "nextDayDuty": next_day_record.get("assignedDuty") or "-",
            "isSIC": is_sic,
            "source": candidate_source,
            "organization": current_organization,
            "eligibility": (
                f"Active shift member · {', '.join(active_shift_groups)}"
                if active_shift_groups
                else "Replacement tagged"
                if configured_replacement
                else f"Past shift member; currently in {group_context.get('departmentName') or 'mapped department'}"
            ),
            "authorityIds": current_organization.get("authorityIds", []),
            "authorityNames": current_organization.get("authorityNames", []),

            "groupName": leave.get("groupName")
        })

    # ==========================================
    # SHIFT STAFF (LOW PRIORITY)
    # ==========================================
    shift_people = list(employee_daily_collection.find({
        "date": leave_date,
        "assignedDuty": {"$in": ["Morning", "Evening", "Night"]},
        "leaveStatus": {"$nin": list(ACTIVE_LEAVE_STATUSES)}
    }).sort([("groupName", 1), ("employeeId", 1)]))

    existing_ids = {r["employeeId"] for r in result}

    for s in shift_people:

        candidate_id = s.get("employeeId")

        if not candidate_id or candidate_id in existing_ids:
            continue

        if candidate_id == leave.get("employeeId"):
            continue

        employee_master = employee_collection.find_one(
            {"userId": candidate_id},
            {"category": 1, "isIC": 1},
        ) or {}
        category = normalized_categories(employee_master.get("category"))
        if effective_role_filter == "sic" and not category_matches(category, "sic"):
            continue
        if effective_role_filter == "shift_engineer" and not category_matches(category, "shift engineer"):
            continue

        next_day_record = employee_daily_collection.find_one({
            "employeeId": candidate_id,
            "date": next_date,
        }) or {}
        assigned_duty = s.get("assignedDuty") or "-"
        source = "shift" if assigned_duty == required_duty else "otherShift"

        result.append({
            "employeeId": candidate_id,
            "name": s.get("name"),
            "designation": s.get("designation"),
            "category": category or ["Shift Staff"],
            "assignedDuty": assigned_duty,
            "nextDayDuty": next_day_record.get("assignedDuty") or "-",
            "requiredDuty": required_duty,
            "isSIC": False,
            "source": source,

            "groupName": s.get("groupName")
        })

    # ==========================================
    # FINAL SERIAL ORDER
    # ==========================================
    source_order = {"replacement": 0, "organization": 1, "shift": 2, "otherShift": 3}

    def candidate_order(item):
        source = item.get("source")
        conflict_order = 1 if item.get("hasConflict") else 0
        quota_order = item.get("replacementCountMonth", 0) if item.get("replacementMonthlyTarget") else 999
        if source in {"replacement", "organization"}:
            days = item.get("daysSinceMatchingDuty")
            return (
                conflict_order,
                quota_order,
                source_order[source],
                0 if days is None else 1,
                -(days if days is not None else 0),
                employee_id_sort_key(item.get("employeeId")),
            )
        return (
            conflict_order,
            quota_order,
            source_order.get(source, 9),
            employee_id_sort_key(item.get("employeeId")),
        )

    result.sort(key=candidate_order)
    for index, item in enumerate(result, start=1):
        item["serialNo"] = index

    return result

# =========================================================
# ASSIGN REPLACEMENT
# =========================================================

@router.put("/assign/{leave_id}")
def assign_replacement(leave_id: str, payload: dict, user=Depends(get_authenticated_user)):

    if not ObjectId.is_valid(leave_id):
        raise HTTPException(400, "Invalid leave request")
    if payload.get("mode", "normal") not in {"normal", "double"}:
        raise HTTPException(400, "Invalid replacement mode")
    if not str(payload.get("replacementEmployeeId") or "").strip():
        raise HTTPException(400, "Select a replacement employee")

    replacement_id = payload.get("replacementEmployeeId")
    mode = payload.get("mode", "normal")
    half_duty = payload.get("halfDuty", False)   # âœ… FIXED

    leave = leave_request_collection.find_one({
        "_id": ObjectId(leave_id)
    })

    if not leave:
        # Check if this is a training nomination
        nom = training_nomination_history_collection.find_one({"_id": ObjectId(leave_id)})
        if nom:
            from crew_legacy.api.training_assignment import assign_training_replacement
            tr_payload = dict(payload)
            if "sicEmployeeId" in tr_payload and "replacementEmployeeId" not in tr_payload:
                tr_payload["replacementEmployeeId"] = tr_payload["sicEmployeeId"]
            return assign_training_replacement(leave_id, tr_payload, user=user)
        # Check if this is a sports application
        from crew_legacy.database.database_mongo import sports_application_collection
        sp = sports_application_collection.find_one({"_id": ObjectId(leave_id)})
        if sp:
            from crew_legacy.api.sports_api import assign_sports_replacement
            sp_payload = dict(payload)
            if "sicEmployeeId" in sp_payload and "replacementEmployeeId" not in sp_payload:
                sp_payload["replacementEmployeeId"] = sp_payload["sicEmployeeId"]
            return assign_sports_replacement(leave_id, sp_payload, user=user)
        raise HTTPException(404, "Leave not found")
    require_replacement_authority(user, leave)
    if leave.get("finalStatus") != "Approved":
        if payload.get("autoApprove") or str(user.get("role") or "").lower() == "admin" or str(user.get("employeeId") or "") == "50041":
            actor_name = str(user.get("name") or user.get("employeeId") or "ADMIN")
            leave_request_collection.update_one(
                {"_id": leave["_id"]},
                {"$set": {
                    "finalStatus": "Approved",
                    "approvedBy": actor_name,
                    "approvedOn": datetime.utcnow()
                }}
            )
            leave["finalStatus"] = "Approved"
        else:
            raise HTTPException(409, "Replacement can only be assigned after leave approval")
    if str(payload.get("replacementEmployeeId")) == str(leave.get("employeeId")):
        raise HTTPException(400, "An employee cannot replace their own leave duty")

    leave_conflict = leave_request_collection.find_one({
        "employeeId": str(replacement_id),
        "date": leave.get("date"),
        "finalStatus": {"$in": list(ACTIVE_LEAVE_STATUSES)},
    })
    daily_leave_conflict = employee_daily_collection.find_one({
        "employeeId": str(replacement_id),
        "date": leave.get("date"),
        "leaveStatus": {"$in": list(ACTIVE_LEAVE_STATUSES)},
    })
    if leave_conflict or daily_leave_conflict:
        conflict_type = (leave_conflict or daily_leave_conflict).get("leaveType") or "approved/pending"
        raise HTTPException(
            409,
            f"Employee {replacement_id} is on {conflict_type} leave on {leave.get('date')} and cannot be assigned",
        )


    # =============================
    # GET REPLACEMENT EMPLOYEE
    # =============================
    replacement_emp = employee_collection.find_one({
        "userId": replacement_id
    })

    if not replacement_emp:
        daily_emp = employee_daily_collection.find_one({
            "employeeId": replacement_id,
            "date": leave["date"]
        })

        if not daily_emp:
            raise HTTPException(404, "Employee not found")

        replacement_emp = {
            "userId": daily_emp["employeeId"],
            "name": daily_emp["name"],
            "designation": daily_emp["designation"]
        }

    # USER REQUIREMENT: Enforce registered Category eligibility based on SIC vacancy & acting SIC status:
    # Check whether employee on leave is SIC, and whether an acting SIC is already assigned.
    # If both true (he is SIC and no acting SIC assigned), SIC place is vacant -> SIC Category replacement required.
    # Otherwise -> Shift Engineer Category replacement deployed.
    from crew_legacy.services.replacement_roster_service import is_sic_place_vacant
    sic_place_vacant, he_is_sic, has_acting_sic = is_sic_place_vacant(leave)

    rep_category = normalized_categories(replacement_emp.get("category"))
    existing_replacement = leave.get("replacement") or {}
    is_swap_reassignment = bool(existing_replacement.get("employeeId") or payload.get("isSwap"))
    allow_override = bool(payload.get("force") or payload.get("overrideCategory") or is_swap_reassignment)
    if not allow_override:
        if sic_place_vacant and not category_matches(rep_category, "sic"):
            cat_disp = ", ".join(rep_category) if rep_category else "None"
            raise HTTPException(
                400,
                f"Cannot assign {replacement_emp.get('name')}: Registered Category is '{cat_disp}'. SIC place is vacant (applicant is SIC with no acting SIC assigned), so only employees registered as 'SIC' under Category can be placed."
            )
        if not sic_place_vacant and not category_matches(rep_category, "shift engineer"):
            cat_disp = ", ".join(rep_category) if rep_category else "None"
            acting_note = " (acting SIC is already assigned for this shift)" if (he_is_sic and has_acting_sic) else ""
            raise HTTPException(
                400,
                f"Cannot assign {replacement_emp.get('name')}: Registered Category is '{cat_disp}'. Only employees registered as 'Shift Engineer' under Category can be placed for this duty{acting_note}."
            )

    # USER REQUIREMENT: Female employees will be deployed ONLY in Morning & Evening duty.
    # Night shift replacement cannot be assigned to female employees!
    target_daily = employee_daily_collection.find_one({
        "employeeId": leave.get("employeeId"),
        "date": leave.get("date"),
    }) or {}
    assigned_shift_str = str(payload.get("assignedDuty") or target_daily.get("assignedDuty") or leave.get("assignedDuty") or "").strip().lower()
    if assigned_shift_str in ["night", "n", "n1", "n2"]:
        cand_gender = str(replacement_emp.get("gender") or "").strip().lower()
        if not cand_gender:
            emp_lookup = employee_collection.find_one({"$or": [{"userId": replacement_id}, {"employeeId": replacement_id}]}) or {}
            cand_gender = str(emp_lookup.get("gender") or "male").strip().lower()
        if cand_gender in ["female", "f"]:
            raise HTTPException(
                400,
                f"Cannot assign {replacement_emp.get('name')}: Female employees can only be deployed on Morning and Evening duties as per company policy."
            )

    existing_replacement = leave.get("replacement") or {}
    if existing_replacement.get("employeeId"):
        release_replacement_assignment(
            leave,
            "Assignment changed by replacement manager",
            str(user.get("employeeId") or user.get("userId") or "ADMIN"),
            "Replacement Manager",
        )
        duty_notification_collection.update_many(
            {
                "leaveId": str(leave["_id"]),
                "status": {"$in": ["Pending", "Accepted"]},
            },
            {
                "$set": {
                    "status": "Superseded",
                    "decision": "Assignment changed by replacement manager",
                    "updatedAt": datetime.utcnow(),
                }
            },
        )
        leave = leave_request_collection.find_one({"_id": ObjectId(leave_id)})

    duty_notification_collection.update_many(
        {
            "leaveId": str(leave["_id"]),
            "status": "Denied",
        },
        {
            "$set": {
                "resolvedByReallocation": True,
                "updatedAt": datetime.utcnow(),
            }
        },
    )


    leave_date = leave["date"]

    # =============================
    # UPDATE LEAVE
    # =============================
    assigned_duty = (
        payload.get("assignedDuty")
        or (employee_daily_collection.find_one({"employeeId": leave["employeeId"], "date": leave_date}) or {}).get("assignedDuty")
        or leave.get("assignedDuty")
        or "Morning"
    )

    leave_request_collection.update_one(
        {"_id": ObjectId(leave_id)},
        {
            "$set": {
                "replacementAssigned": True,
                "replacement": {
                    "employeeId": replacement_emp["userId"],
                    "name": replacement_emp["name"],
                    "assignedOn": datetime.utcnow(),
                    "mode": mode,
                    "assignedDuty": assigned_duty,
                }
            }
        }
    )

    # =============================
    # REPLACEMENT DAILY ENTRY
    # =============================
    existing_daily = employee_daily_collection.find_one({
        "employeeId": replacement_emp["userId"],
        "date": leave_date
    })

    update_data = {
        "replacementDuty": True,
        "replacementMode": mode,
        "halfDuty": half_duty,   # ✅ STORE

        "replacementFor": {
            "employeeId": leave["employeeId"],
            "name": leave["name"]
        },

        "groupName": leave.get("groupName"),
        "name": replacement_emp.get("name"),
        "designation": replacement_emp.get("designation"),
        "replacementCreatedDaily": existing_daily is None,
        "replacementOriginal": {
            field: existing_daily.get(field)
            for field in ("assignedDuty", "groupName", "rosterId")
            if existing_daily and field in existing_daily
        },
    }

    leave_daily = employee_daily_collection.find_one({
        "employeeId": leave["employeeId"],
        "date": leave_date
    })

    roster_id = leave_daily.get("rosterId") if leave_daily else None

    prev_shift_val = (existing_daily or {}).get("assignedDuty")
    if mode == "double" and normalized_duty(prev_shift_val) in SHIFT_DUTIES:
        update_data["assignedDuty"] = prev_shift_val
        update_data["hasAdditionalDuty"] = True
        update_data["additionalManpower"] = True
        existing_additional = list((existing_daily or {}).get("additionalDuties") or [])
        existing_additional = [
            item for item in existing_additional
            if str(item.get("leaveId") or "") != str(leave["_id"])
        ]
        existing_additional.append({
            "shift": assigned_duty,
            "groupName": leave.get("groupName"),
            "type": "AdditionalManpower",
            "leaveId": str(leave["_id"]),
            "replacedEmployeeId": leave.get("employeeId"),
            "replacedEmployeeName": leave.get("name"),
            "reason": str(payload.get("reason") or f"Double duty replacement for {leave.get('name') or leave.get('employeeId')}").strip(),
            "assignedOn": datetime.utcnow(),
        })
        update_data["additionalDuties"] = existing_additional
    else:
        update_data["assignedDuty"] = assigned_duty
    if roster_id:
        update_data["rosterId"] = roster_id

    # Every replacement allocation is an operational duty change, even when
    # the employee was already rostered on the same shift. Keep it in the
    # unified duty-change audit so replacement and acting-SIC actions are both
    # visible in Recent duty changes.
    switch_audit = {
        "date": leave_date,
        "employeeId": replacement_emp["userId"],
        "employeeName": replacement_emp.get("name"),
        "designation": replacement_emp.get("designation"),
        "previous": {
            "assignedDuty": (existing_daily or {}).get("assignedDuty"),
            "groupName": (existing_daily or {}).get("groupName"),
            "replacementDuty": bool((existing_daily or {}).get("replacementDuty")),
        },
        "updated": {
            "assignedDuty": assigned_duty,
            "groupName": leave.get("groupName"),
            "replacementDuty": True,
        },
        "reason": str(payload.get("reason") or f"Assigned in place of {leave.get('name') or leave.get('employeeId')} on leave").strip(),
        "changedBy": str(user.get("employeeId") or user.get("userId") or "ADMIN"),
        "changedOn": datetime.utcnow(),
        "source": "Leave replacement assignment",
        "leaveId": str(leave["_id"]),
        "replacedEmployeeId": str(leave.get("employeeId") or ""),
        "replacedEmployeeName": leave.get("name"),
    }
    inserted_switch = duty_switch_collection.insert_one(switch_audit)
    update_data["lastDutySwitch"] = {
        "auditId": str(inserted_switch.inserted_id),
        "changedBy": switch_audit["changedBy"],
        "changedOn": switch_audit["changedOn"],
        "reason": switch_audit["reason"],
        "previous": switch_audit["previous"],
    }

    employee_daily_collection.update_one(
        {
            "employeeId": replacement_emp["userId"],
            "date": leave_date,
        },
        {
            "$set": update_data
        },
        upsert=True
    )

    # =============================================
    # FETCH DATA (AFTER UPDATE)
    # =============================================

    daily_record = employee_daily_collection.find_one({
        "employeeId": replacement_emp["userId"],
        "date": leave_date
    })

    assigned_duty = daily_record.get("assignedDuty") if daily_record else None

    if not assigned_duty:
        assigned_duty = leave.get("assignedDuty")   # âœ… FIX

    emp_master = employee_collection.find_one({

        "userId": replacement_emp["userId"]

    })

    duty_type = (emp_master.get("dutyType") if emp_master else "Regular").lower()

    half_duty = bool(daily_record.get("halfDuty", False)) if daily_record else False

    prev_duty = (existing_daily or {}).get("assignedDuty")

    active_members = active_shift_memberships()

    is_shift_person = replacement_emp["userId"] in active_members or duty_type == "shift"



    eligible = False

    reason = None



    if is_shift_person:

        # Rule 5: Shift Group Person doing additional duty on OFF

        if mode == "double":

            eligible = True

            reason = "Double Duty"

        elif normalized_duty(prev_duty) in OFF_DUTIES and normalized_duty(assigned_duty) in SHIFT_DUTIES:

            if normalized_duty(assigned_duty) in NIGHT_DUTIES and is_next_day_duty_exempted(replacement_emp["userId"], leave_date):

                eligible = False

            else:

                eligible = True

                reason = "Additional replacement duty on rostered OFF day"

    else:

        # Rules 1, 2, 3, 4, 7: Replacement employee

        eligible, reason = evaluate_replacement_comp_off(

            employee_id=replacement_emp["userId"],

            duty_date=leave_date,

            assigned_duty=assigned_duty,

            previous_duty=prev_duty,

            half_duty=half_duty,

            mode=mode,

        )



    if eligible:

        existing = compensatory_off_collection.find_one({

            "employeeId": replacement_emp["userId"],

            "earnedDate": leave_date,

            "status": {"$in": ["Available", "Reserved", "Used"]},

        })

        if existing:

            comp_off_id = str(existing["_id"])

        else:

            inserted_co = compensatory_off_collection.insert_one({

                "employeeId": replacement_emp["userId"],

                "employeeName": replacement_emp.get("name"),

                "designation": replacement_emp.get("designation"),

                "earnedDate": leave_date,

                "expiryDate": calculate_expiry(leave_date),

                "status": "Available",

                "reason": reason,

                "dutyType": duty_type,

                "reference": {

                    "type": "AdditionalManpower" if is_shift_person else "Replacement",

                    "leaveRequestId": str(leave["_id"]),

                    "assignedDuty": assigned_duty,

                },

                "createdOn": datetime.utcnow(),

            })

            comp_off_id = str(inserted_co.inserted_id)



        leave_request_collection.update_one(

            {"_id": leave["_id"]},

            {"$set": {

                "replacement.compOffAwarded": True,

                "replacement.compOffId": comp_off_id,

            }},

        )

    # =============================
    # UPDATE LEAVE PERSON DAILY
    # =============================
    employee_daily_collection.update_one(
        {
            "employeeId": leave["employeeId"],
            "date": leave_date
        },
        {
            "$set": {
                "leaveStatus": "Approved",
                "replacementAssigned": True
            }
        }
    )

    # =============================
    # CREATE DUTY NOTIFICATION
    # =============================

    leave_date_obj = datetime.strptime(leave_date, "%Y-%m-%d")

    cutoff_local = IST.localize(
        leave_date_obj - timedelta(days=2)
    ).replace(hour=16, minute=0, second=0)
    cutoff = cutoff_local.astimezone(pytz.UTC).replace(tzinfo=None)
    now_utc = datetime.utcnow()
    auto_accepted = now_utc >= cutoff
    controller_ids = controlling_officer_ids(
        replacement_emp["userId"],
        leave_date,
        leave.get("groupName") or "",
    )

    notification_result = duty_notification_collection.insert_one({
        "employeeId": replacement_emp["userId"],
        "employeeName": replacement_emp.get("name"),
        "assignedBy": str(user.get("employeeId") or user.get("userId") or "ADMIN"),
        "controllerIds": controller_ids,
        "leaveId": str(leave["_id"]),
        "date": leave_date,
        "groupName": leave.get("groupName"),
        "assignedDuty": assigned_duty,
        "assignmentMode": mode,

        "status": "Accepted" if auto_accepted else "Pending",
        "decision": "Auto accepted at 16:00 cutoff" if auto_accepted else None,
        "autoAccepted": auto_accepted,
        "reason": None,

        "cutoffTime": cutoff,

        "createdAt": now_utc,
        "updatedAt": now_utc if auto_accepted else None,
        "decisionHistory": [{
            "action": "AutoAccepted",
            "actedBy": "SYSTEM",
            "actorRole": "System",
            "actedAt": now_utc,
        }] if auto_accepted else [],
    })

    # Email the replacement employee, their organization reporting officer(s),
    # the employee on leave, and the SIC/acting SIC of the affected group.
    email_list, reporting_officer_ids, sic_ids = replacement_mail_recipients(
        replacement_emp,
        leave,
        leave_date,
        leave.get("groupName") or "",
    )
    leave_employee = employee_by_id(leave.get("employeeId"))
    try:
        dt = datetime.strptime(leave_date, "%Y-%m-%d")
        display_date = f"{dt.strftime('%d-%b-%Y')}, {dt.strftime('%A')}"
    except (TypeError, ValueError):
        display_date = leave_date
    replacement_designation = replacement_emp.get("designation") or ""
    replacement_person = (
        f"{replacement_emp.get('name') or replacement_emp.get('userId')} "
        f"({replacement_designation or 'Designation not available'}, Employee ID {replacement_emp.get('userId')})"
    )
    mail_result = send_replacement_duty_email(
        email_list,
        {
            "replacement_person": replacement_person,
            "replacement_name": replacement_emp.get("name"),
            "replacement_designation": replacement_designation,
            "replacement_employee_id": replacement_emp.get("userId"),
            "shift_name": display_shift_name(assigned_duty),
            "date": display_date,
            "date_iso": leave_date,
            "leave_person": leave.get("name") or leave_employee.get("name") or leave.get("employeeId"),
            "leave_name": leave.get("name") or leave_employee.get("name"),
            "leave_designation": leave_employee.get("designation"),
            "leave_employee_id": leave.get("employeeId"),
            "group_name": leave.get("groupName"),
        },
    )
    duty_notification_collection.update_one(
        {"_id": notification_result.inserted_id},
        {
            "$set": {
                "mailDelivery": {
                    **mail_result,
                    "attemptedAt": datetime.utcnow(),
                    "reportingOfficerIds": reporting_officer_ids,
                    "shiftInChargeIds": sic_ids,
                }
            }
        },
    )

    # =============================
    # FINAL RETURN
    # =============================
    try:
        from crew_legacy.services.google_sheet_sync_service import sync_leave_or_replacement_update
        sync_leave_or_replacement_update(
            date_str=leave_date,
            employee_id=replacement_emp["userId"],
            duty_or_leave=assigned_duty,
            is_leave=False,
            is_replacement=True,
            employee_name=replacement_emp.get("name"),
            note=f"Replacement for {leave.get('name')}",
        )
    except Exception:
        pass

    return {"message": "Replacement processed successfully"}


@router.post("/assign/{leave_id}/delete-with-proof")
async def delete_replacement_assignment_with_proof(
    leave_id: str,
    date: str = Form(""),
    employeeId: str = Form(""),
    shift: str = Form(""),
    reason: str = Form(""),
    onBehalfOfEmployeeId: str = Form(""),
    isAdminRoutineDelete: str = Form(""),
    permanentNoRecord: str = Form(""),
    file: UploadFile = File(None),
    user=Depends(get_authenticated_user),
):
    perm_flag = str(permanentNoRecord or "").strip().lower() in {"true", "1", "yes"}
    if perm_flag and str(user.get("role") or "").lower() != "admin":
        raise HTTPException(403, "Only Administrator can permanently delete with no record.")
    from crew_legacy.api.special_events import (
        _DUTY_DENIAL_UPLOAD_DIR,
        _ALLOWED_PROOF_EXTS,
        _MAX_PROOF_BYTES,
    )

    proof_meta = None
    if file and file.filename:
        orig_name = Path(file.filename).name
        ext = os.path.splitext(orig_name)[1].lower()
        if ext not in _ALLOWED_PROOF_EXTS:
            raise HTTPException(400, "Only Image (.png, .jpg, .jpeg, .webp) or PDF (.pdf) files are allowed.")
        content = await file.read()
        if len(content) > _MAX_PROOF_BYTES:
            raise HTTPException(400, "Uploaded file exceeds 10 MB limit.")
        _DUTY_DENIAL_UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
        safe_stem = re.sub(r"[^A-Za-z0-9._ -]+", "_", Path(orig_name).stem).strip(" .") or "mail_snapshot"
        stored_name = f"{uuid.uuid4().hex}_{safe_stem}{ext}"
        dest = (_DUTY_DENIAL_UPLOAD_DIR / stored_name).resolve()
        if dest.parent != _DUTY_DENIAL_UPLOAD_DIR:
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

    actor_id = str(user.get("employeeId") or user.get("userId") or "ADMIN").strip()
    actor_role = "Administrator" if str(user.get("role") or "").lower() == "admin" else "Replacement authority"
    reason_clean = str(reason or "").strip()
    effective_reason = reason_clean or f"Replacement assignment denied / deleted by {actor_role} ({actor_id})"

    d_date = str(date or "").strip()
    incoming_emp_id = str(employeeId or "").strip()
    actual_rep_id = ""
    actual_rep_name = ""
    leave_holder_id = ""

    # Resolve the ACTUAL replacement person being released (never log denial against the absent/leave employee!)
    try:
        obj_id = ObjectId(leave_id) if ObjectId.is_valid(leave_id) else None
        if obj_id:
            lv = leave_request_collection.find_one({"_id": obj_id})
            if lv:
                leave_holder_id = str(lv.get("employeeId") or "").strip()
                rep_obj = lv.get("replacement") or lv.get("replacementEmployee") or {}
                actual_rep_id = str(rep_obj.get("employeeId") or "").strip()
                actual_rep_name = str(rep_obj.get("name") or "").strip()
            else:
                from crew_legacy.database.database_mongo import sports_application_collection, training_nomination_history_collection
                sp_doc = sports_application_collection.find_one({"_id": obj_id})
                if sp_doc:
                    leave_holder_id = str(sp_doc.get("employeeId") or "").strip()
                    rep_obj = sp_doc.get("replacementEmployee") or sp_doc.get("actingSICEmployee") or {}
                    actual_rep_id = str(rep_obj.get("employeeId") or "").strip()
                    actual_rep_name = str(rep_obj.get("name") or "").strip()
                else:
                    tr_doc = training_nomination_history_collection.find_one({"_id": obj_id})
                    if tr_doc:
                        leave_holder_id = str(tr_doc.get("employeeId") or "").strip()
                        rep_obj = (tr_doc.get("replacementByDate") or {}).get(d_date) or tr_doc.get("replacementEmployee") or tr_doc.get("actingSICEmployee") or {}
                        actual_rep_id = str(rep_obj.get("employeeId") or "").strip()
                        actual_rep_name = str(rep_obj.get("name") or "").strip()
    except Exception:
        pass

    res = delete_replacement_assignment(
        leave_id=leave_id,
        payload={"reason": effective_reason},
        date=d_date or None,
        employeeId=incoming_emp_id or None,
        user=user,
    )

    # Target the actual replacement person; skip if only the leave holder ID was passed and no replacement existed
    target_rep_id = actual_rep_id or (
        incoming_emp_id if (incoming_emp_id and incoming_emp_id != leave_holder_id) else ""
    )

    if target_rep_id and d_date and perm_flag:
        from crew_legacy.database.database_mongo import duty_notification_collection, duty_switch_collection
        duty_denial_collection.delete_many({"employeeId": target_rep_id, "date": d_date})
        duty_switch_collection.delete_many({"employeeId": target_rep_id, "date": d_date})
        duty_notification_collection.delete_many({"employeeId": target_rep_id, "date": d_date})
        compensatory_off_collection.delete_many({"employeeId": target_rep_id, "$or": [{"earnedDate": d_date}, {"date": d_date}]})
        employee_daily_collection.update_many(
            {"employeeId": target_rep_id, "date": d_date},
            {"$unset": {"lastDutySwitch": ""}},
        )
        if isinstance(res, dict):
            res["permanentNoRecord"] = True
    elif target_rep_id and d_date:
        emp_doc = employee_collection.find_one({"$or": [{"userId": target_rep_id}, {"employeeId": target_rep_id}]}) or {}
        actual_rep_name = actual_rep_name or emp_doc.get("name") or target_rep_id
        ob_id = str(onBehalfOfEmployeeId or "").strip()
        ob_meta = None
        if ob_id:
            ob_doc = employee_collection.find_one({"$or": [{"userId": ob_id}, {"employeeId": ob_id}]}) or {}
            ob_meta = {
                "employeeId": ob_id,
                "name": ob_doc.get("name") or ob_id,
                "department": ob_doc.get("department") or "-",
                "role": "Reporting/HOD Officer",
            }
        denial_set = {
            "employeeId": target_rep_id,
            "employeeName": actual_rep_name,
            "date": d_date,
            "shift": str(shift or "").strip() or "Replacement",
            "reason": effective_reason,
            "deniedBy": ob_id if ob_id else actor_id,
            "deniedByName": ob_meta["name"] if ob_meta else (user.get("name") or actor_id),
            "deniedByRole": "Reporting/HOD Officer" if ob_meta else actor_role,
            "actedByAdmin": actor_id if actor_role == "Administrator" else None,
            "onBehalfOf": ob_meta,
            "isAdminRoutineDelete": bool((str(isAdminRoutineDelete or "").strip().lower() in {"true", "1", "yes"}) or (actor_role == "Administrator" and not ob_id)),
            "createdAt": datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S"),
            "isInPeriod": True,
            "status": "Denied by Admin" if actor_role == "Administrator" else "Canceled / Excluded",
            "proofAttached": bool(proof_meta),
        }
        if proof_meta:
            denial_set["proofFile"] = proof_meta
        duty_denial_collection.update_one(
            {"employeeId": target_rep_id, "date": d_date},
            {"$set": denial_set},
            upsert=True,
        )

        # Evaluate 3-rejection cycle alert ONLY for the actual replacement person (skip routine admin deletes/corrections)
        if isinstance(res, dict) and not denial_set.get("isAdminRoutineDelete"):
            try:
                from crew_legacy.services.replacement_roster_service import get_candidate_cycle_rejections
                r_chk = get_candidate_cycle_rejections(target_rep_id)
                if int(r_chk.get("count") or 0) >= 3:
                    res["threeRejectionAlert"] = True
                    res["violatorId"] = target_rep_id
                    res["violatorName"] = actual_rep_name
                    res["cycleRejectionCount"] = int(r_chk.get("count") or 0)
                    res["cycleRejections"] = r_chk.get("items") or []
                    res["alertMessage"] = (
                        f"Alert: {actual_rep_name} ({target_rep_id}) has reached {r_chk.get('count')} rejections "
                        f"in the current cycle and is deferred for 4 iterations."
                    )
                    try:
                        from crew_legacy.services.replacement_stack_service import send_three_rejection_exclusion_email_async
                        send_three_rejection_exclusion_email_async(target_rep_id, pool_type="SIC", cycle_info=r_chk)
                    except Exception:
                        pass
            except Exception:
                pass

    if isinstance(res, dict):
        res["proofAttached"] = bool(proof_meta)
        if target_rep_id:
            res["releasedEmployeeId"] = target_rep_id
            res["releasedEmployeeName"] = actual_rep_name
    return res


@router.delete("/assign/{leave_id}")
def delete_replacement_assignment(
    leave_id: str,
    payload: Optional[dict] = None,
    date: Optional[str] = Query(None),
    employeeId: Optional[str] = Query(None),
    user=Depends(get_authenticated_user),
):
    try:
        object_id = ObjectId(leave_id) if ObjectId.is_valid(leave_id) else None
    except Exception:
        object_id = None

    leave = None
    sp = None
    nom = None
    daily_doc = None

    if object_id:
        leave = leave_request_collection.find_one({"_id": object_id})
        if not leave:
            from crew_legacy.database.database_mongo import sports_application_collection
            sp = sports_application_collection.find_one({"_id": object_id})
        if not leave and not sp:
            from crew_legacy.database.database_mongo import training_nomination_history_collection
            nom = training_nomination_history_collection.find_one({"_id": object_id})
        if not leave and not sp and not nom:
            daily_doc = employee_daily_collection.find_one({"_id": object_id})

    # If daily doc was passed, inspect its referenced absence
    if daily_doc and not leave and not sp and not nom:
        sp_id = daily_doc.get("sportsApplicationId") or (daily_doc.get("sportsReplacement") or {}).get("applicationId")
        if sp_id and ObjectId.is_valid(str(sp_id)):
            from crew_legacy.database.database_mongo import sports_application_collection
            sp = sports_application_collection.find_one({"_id": ObjectId(sp_id)})
        tr_id = daily_doc.get("trainingNominationId") or (daily_doc.get("trainingReplacement") or {}).get("nominationId")
        if not sp and tr_id and ObjectId.is_valid(str(tr_id)):
            from crew_legacy.database.database_mongo import training_nomination_history_collection
            nom = training_nomination_history_collection.find_one({"_id": ObjectId(tr_id)})
        lv_id = daily_doc.get("leaveRequestId") or (daily_doc.get("replacementFor") or {}).get("leaveId")
        if not sp and not nom and lv_id and ObjectId.is_valid(str(lv_id)):
            leave = leave_request_collection.find_one({"_id": ObjectId(lv_id)})

    # If still not found and employeeId + date provided, look up daily record
    if not leave and not sp and not nom and date and employeeId:
        target_daily = employee_daily_collection.find_one({"employeeId": employeeId, "date": date})
        if target_daily:
            sp_id = target_daily.get("sportsApplicationId") or (target_daily.get("sportsReplacement") or {}).get("applicationId")
            if sp_id and ObjectId.is_valid(str(sp_id)):
                from crew_legacy.database.database_mongo import sports_application_collection
                sp = sports_application_collection.find_one({"_id": ObjectId(sp_id)})
            tr_id = target_daily.get("trainingNominationId") or (target_daily.get("trainingReplacement") or {}).get("nominationId")
            if not sp and tr_id and ObjectId.is_valid(str(tr_id)):
                from crew_legacy.database.database_mongo import training_nomination_history_collection
                nom = training_nomination_history_collection.find_one({"_id": ObjectId(tr_id)})
            lv_id = target_daily.get("leaveRequestId") or (target_daily.get("replacementFor") or {}).get("leaveId")
            if not sp and not nom and lv_id and ObjectId.is_valid(str(lv_id)):
                leave = leave_request_collection.find_one({"_id": ObjectId(lv_id)})

    reason = str((payload or {}).get("reason") or "Replacement assignment deleted").strip()
    actor_id = str(user.get("employeeId") or user.get("userId") or "ADMIN").strip()
    actor_role = "Administrator" if str(user.get("role") or "").lower() == "admin" else "Replacement authority"
    now = datetime.utcnow()

    # =========================================================
    # 1. SPORTS APPLICATION REPLACEMENT RELEASE
    # =========================================================
    if sp:
        replacement = sp.get("replacementEmployee") or sp.get("actingSICEmployee") or {}
        replacement_id = str(replacement.get("employeeId") or "").strip()
        if not replacement_id:
            notif = duty_notification_collection.find_one(
                {"leaveId": str(sp["_id"]), "status": {"$nin": ["Cancelled", "Superseded", "Denied"]}}
            )
            if notif:
                replacement_id = str(notif.get("employeeId") or "").strip()
                replacement = {"employeeId": replacement_id, "name": notif.get("employeeName")}

        sports_emp_id = str(sp.get("employeeId") or "").strip()
        target_dates = [date] if date else list(set(
            (sp.get("replacementRequiredDates") or []) +
            (sp.get("selectedDates") or []) +
            [sp.get("startDate")]
        ))
        target_dates = [d for d in target_dates if d]

        active_remaining = employee_daily_collection.find_one({
            "sportsReplacement.applicationId": str(sp["_id"]),
            **({"date": {"$ne": date}} if date else {})
        })
        sp_update = {"updatedOn": now}
        if not active_remaining:
            sp_update.update({
                "replacementEmployee": None,
                "actingSICEmployee": None,
                "replacementMode": None,
            })
        from crew_legacy.database.database_mongo import sports_application_collection
        sports_application_collection.update_one({"_id": sp["_id"]}, {"$set": sp_update})

        for d_str in target_dates:
            if sports_emp_id:
                employee_daily_collection.update_many(
                    {"employeeId": sports_emp_id, "date": d_str},
                    {
                        "$set": {
                            "replacementAssigned": False,
                            "replacementEmployee": None,
                            "actingSICEmployee": None,
                            "updatedOn": now,
                        }
                    }
                )

            if replacement_id:
                rep_daily = employee_daily_collection.find_one({
                    "employeeId": replacement_id,
                    "date": d_str,
                })
                if rep_daily:
                    prev = (
                        rep_daily.get("sportsReplacementPreviousAssignment")
                        or rep_daily.get("previousAssignment")
                        or {}
                    )
                    if rep_daily.get("replacementCreatedDaily") and not prev.get("assignedDuty"):
                        employee_daily_collection.delete_one({"_id": rep_daily["_id"]})
                    else:
                        restore_duty = prev.get("assignedDuty") or "General"
                        restore_grp = prev.get("groupName") or "Other Employees"
                        employee_daily_collection.update_one(
                            {"_id": rep_daily["_id"]},
                            {
                                "$set": {
                                    "assignedDuty": restore_duty,
                                    "actualStatus": restore_duty,
                                    "groupName": restore_grp,
                                    "isActingSIC": False,
                                    "actingSICGroup": "",
                                    "actingSICFor": None,
                                    "actingSICAssignedBy": "",
                                    "actingSICAssignedOn": None,
                                    "replacementDuty": False,
                                    "updatedOn": now,
                                },
                                "$unset": {
                                    "replacementFor": "",
                                    "sportsReplacement": "",
                                    "sportsReplacementPreviousAssignment": "",
                                    "replacementMode": "",
                                    "replacementCreatedDaily": "",
                                },
                            }
                        )
                compensatory_off_collection.delete_many({
                    "employeeId": employee_id_filter(replacement_id),
                    "earnedDate": d_str,
                    "status": {"$nin": ["Reserved", "Used"]},
                })

        notif_filter = {"leaveId": str(sp["_id"]), "status": {"$nin": ["Superseded", "Cancelled"]}}
        if date:
            notif_filter["date"] = date
        duty_notification_collection.update_many(
            notif_filter,
            {
                "$set": {
                    "status": "Cancelled", "decision": reason, "updatedAt": now,
                },
                "$push": {"decisionHistory": {
                    "action": "AssignmentDeleted", "actedBy": actor_id,
                    "actorRole": actor_role, "actedAt": now, "reason": reason,
                }},
            },
        )

        if replacement_id:
            duty_switch_collection.insert_one({
                "date": date or sp.get("startDate"),
                "employeeId": replacement_id,
                "employeeName": replacement.get("name"),
                "previous": {
                    "assignedDuty": "Shift",
                    "replacementDuty": True,
                },
                "updated": {"replacementDuty": False},
                "reason": reason,
                "changedBy": actor_id,
                "changedOn": now,
                "source": "Sports replacement assignment deleted",
                "leaveId": str(sp["_id"]),
                "replacedEmployeeId": sports_emp_id,
                "replacedEmployeeName": sp.get("employeeName"),
            })

            for d_str in target_dates:
                try:
                    dispatch_replacement_cancellation_mail(
                        employee_id=replacement_id,
                        duty_date=d_str,
                        reason=reason,
                        actor_id=actor_id,
                    )
                except Exception as mail_err:
                    logger.warning("Cancellation mail error: %s", mail_err)

        try:
            from crew_legacy.services.replacement_roster_service import recalculate_sequential_pointers
            recalculate_sequential_pointers("SIC")
            recalculate_sequential_pointers("acting_sic")
            recalculate_sequential_pointers("regular")
        except Exception as e:
            logger.warning("Sequential pointer error: %s", e)

        return {"message": "Sports replacement assignment deleted and original duty restored"}

    # =========================================================
    # 2. TRAINING NOMINATION REPLACEMENT RELEASE
    # =========================================================
    if nom:
        date_rep_map = nom.get("replacementByDate") or {}
        replacement = (
            (date_rep_map.get(date) if date else None)
            or nom.get("replacementEmployee")
            or nom.get("actingSICEmployee")
            or {}
        )
        replacement_id = str(replacement.get("employeeId") or "").strip()
        if not replacement_id:
            notif = duty_notification_collection.find_one(
                {"leaveId": str(nom["_id"]), "status": {"$nin": ["Cancelled", "Superseded", "Denied"]}}
            )
            if notif:
                replacement_id = str(notif.get("employeeId") or "").strip()
                replacement = {"employeeId": replacement_id, "name": notif.get("employeeName")}
        if not replacement_id and date:
            fallback_rep_daily = employee_daily_collection.find_one({
                "date": date,
                "trainingReplacement.nominationId": str(nom["_id"]),
            })
            if fallback_rep_daily:
                replacement_id = str(fallback_rep_daily.get("employeeId") or "").strip()
                replacement = {"employeeId": replacement_id, "name": fallback_rep_daily.get("name")}

        trainee_id = str(nom.get("employeeId") or "").strip()
        from crew_legacy.api.training_assignment import training_record_dates, release_training_replacement
        release_training_replacement(
            nom,
            replacement,
            target_dates=[date] if date else None,
        )

        target_dates = [date] if date else list(set(
            (nom.get("replacementRequiredDates") or []) +
            (nom.get("selectedDates") or []) +
            training_record_dates(nom) +
            [nom.get("startDate"), nom.get("trainingDate")]
        ))
        target_dates = [d for d in target_dates if d]

        active_remaining = employee_daily_collection.find_one({
            "trainingReplacement.nominationId": str(nom["_id"]),
            **({"date": {"$ne": date}} if date else {})
        })
        nom_update = {"updatedOn": now}
        nom_unset = {}
        if date:
            nom_unset[f"replacementByDate.{date}"] = ""
            nom_unset[f"replacementAssignedDutyByDate.{date}"] = ""
        if not active_remaining:
            nom_update.update({
                "replacementEmployee": None,
                "actingSICEmployee": None,
                "replacementMode": None,
            })
        from crew_legacy.database.database_mongo import training_nomination_history_collection
        tr_update_op = {"$set": nom_update}
        if nom_unset:
            tr_update_op["$unset"] = nom_unset
        training_nomination_history_collection.update_one({"_id": nom["_id"]}, tr_update_op)

        for d_str in target_dates:
            if trainee_id:
                employee_daily_collection.update_many(
                    {"employeeId": trainee_id, "date": d_str},
                    {
                        "$set": {
                            "replacementAssigned": False,
                            "replacementEmployee": None,
                            "actingSICEmployee": None,
                            "updatedOn": now,
                        }
                    }
                )

            if replacement_id:
                rep_daily = employee_daily_collection.find_one({
                    "employeeId": replacement_id,
                    "date": d_str,
                })
                if rep_daily and (rep_daily.get("replacementDuty") or rep_daily.get("trainingReplacement")):
                    prev = rep_daily.get("trainingReplacementPreviousAssignment") or {}
                    if rep_daily.get("replacementCreatedDaily") and not prev.get("assignedDuty"):
                        employee_daily_collection.delete_one({"_id": rep_daily["_id"]})
                    else:
                        restore_duty = prev.get("assignedDuty") or "General"
                        restore_grp = prev.get("groupName") or "Other Employees"
                        employee_daily_collection.update_one(
                            {"_id": rep_daily["_id"]},
                            {
                                "$set": {
                                    "assignedDuty": restore_duty,
                                    "actualStatus": restore_duty,
                                    "groupName": restore_grp,
                                    "isActingSIC": False,
                                    "actingSICGroup": "",
                                    "actingSICFor": None,
                                    "actingSICAssignedBy": "",
                                    "actingSICAssignedOn": None,
                                    "replacementDuty": False,
                                    "updatedOn": now,
                                },
                                "$unset": {
                                    "replacementFor": "",
                                    "trainingReplacement": "",
                                    "trainingReplacementPreviousAssignment": "",
                                    "replacementMode": "",
                                    "replacementCreatedDaily": "",
                                },
                            }
                        )
                compensatory_off_collection.delete_many({
                    "employeeId": employee_id_filter(replacement_id),
                    "earnedDate": d_str,
                    "status": {"$nin": ["Reserved", "Used"]},
                })

        notif_filter = {"leaveId": str(nom["_id"]), "status": {"$nin": ["Superseded", "Cancelled"]}}
        if date:
            notif_filter["date"] = date
        duty_notification_collection.update_many(
            notif_filter,
            {
                "$set": {
                    "status": "Cancelled", "decision": reason, "updatedAt": now,
                },
                "$push": {"decisionHistory": {
                    "action": "AssignmentDeleted", "actedBy": actor_id,
                    "actorRole": actor_role, "actedAt": now, "reason": reason,
                }},
            },
        )

        if replacement_id:
            duty_switch_collection.insert_one({
                "date": date or nom.get("startDate") or nom.get("trainingDate"),
                "employeeId": replacement_id,
                "employeeName": replacement.get("name"),
                "previous": {
                    "assignedDuty": "Shift",
                    "replacementDuty": True,
                },
                "updated": {"replacementDuty": False},
                "reason": reason,
                "changedBy": actor_id,
                "changedOn": now,
                "source": "Training replacement assignment deleted",
                "leaveId": str(nom["_id"]),
                "replacedEmployeeId": trainee_id,
                "replacedEmployeeName": nom.get("employeeName"),
            })

            for d_str in target_dates:
                try:
                    dispatch_replacement_cancellation_mail(
                        employee_id=replacement_id,
                        duty_date=d_str,
                        reason=reason,
                        actor_id=actor_id,
                    )
                except Exception as mail_err:
                    logger.warning("Cancellation mail error: %s", mail_err)

        try:
            from crew_legacy.services.replacement_roster_service import recalculate_sequential_pointers
            recalculate_sequential_pointers("SIC")
            recalculate_sequential_pointers("acting_sic")
            recalculate_sequential_pointers("regular")
        except Exception as e:
            logger.warning("Sequential pointer error: %s", e)

        return {"message": "Training replacement assignment deleted and original duty restored"}

    # =========================================================
    # 3. DIRECT DAILY ASSIGNMENT FALLBACK
    # =========================================================
    if not leave:
        if date and employeeId:
            from crew_legacy.api.special_events import delete_daily_assignment
            return delete_daily_assignment(date=date, employeeId=employeeId, user=user)
        raise HTTPException(404, "Leave or absence record not found")

    # =========================================================
    # 4. REGULAR LEAVE REQUEST REPLACEMENT RELEASE
    # =========================================================
    require_replacement_authority(user, leave)
    replacement = leave.get("replacement") or leave.get("replacementEmployee") or leave.get("actingSIC") or {}
    replacement_id = str(replacement.get("employeeId") or "").strip()
    if not replacement_id:
        notif = duty_notification_collection.find_one(
            {"leaveId": str(leave["_id"]), "status": {"$nin": ["Cancelled", "Superseded", "Denied"]}}
        )
        if notif:
            replacement_id = str(notif.get("employeeId") or "").strip()
            replacement = {"employeeId": replacement_id, "name": notif.get("employeeName")}
    if not replacement_id:
        raise HTTPException(409, "No replacement assignment exists for this leave")

    leave_date = date or leave.get("date")
    replacement_daily = employee_daily_collection.find_one({
        "employeeId": employee_id_filter(replacement_id),
        "date": leave_date,
    }) or {}

    release_replacement_assignment(leave, reason, actor_id, actor_role)
    leave_request_collection.update_one(
        {"_id": leave["_id"]},
        {"$set": {
            "actingSIC": None,
            "actingSICEmployee": None,
            "replacement": None,
            "replacementEmployee": None,
            "replacementAssigned": False,
            "updatedOn": now,
        }}
    )
    duty_notification_collection.update_many(
        {"leaveId": str(leave["_id"]), "status": {"$nin": ["Superseded", "Cancelled"]}},
        {
            "$set": {
                "status": "Cancelled", "decision": reason, "updatedAt": now,
            },
            "$push": {"decisionHistory": {
                "action": "AssignmentDeleted", "actedBy": actor_id,
                "actorRole": actor_role, "actedAt": now, "reason": reason,
            }},
        },
    )
    from crew_legacy.database.database_mongo import duty_denial_collection
    duty_denial_collection.update_one(
        {"employeeId": replacement_id, "date": leave_date},
        {
            "$set": {
                "employeeId": replacement_id,
                "employeeName": replacement.get("name") or (replacement_daily or {}).get("name") or replacement_id,
                "date": leave_date,
                "shift": (replacement_daily or {}).get("assignedDuty") or "Shift",
                "reason": f"Replacement released / deleted: {reason}",
                "deniedBy": actor_id,
                "deniedByRole": actor_role,
                "createdAt": now.strftime("%Y-%m-%d %H:%M:%S"),
                "isInPeriod": True,
                "status": "Canceled / Excluded",
            }
        },
        upsert=True,
    )

    inserted = duty_switch_collection.insert_one({
        "date": leave_date,
        "employeeId": replacement_id,
        "employeeName": replacement.get("name") or replacement_daily.get("name"),
        "previous": {
            "assignedDuty": replacement_daily.get("assignedDuty"),
            "groupName": replacement_daily.get("groupName"),
            "replacementDuty": True,
        },
        "updated": {"replacementDuty": False},
        "reason": reason,
        "changedBy": actor_id,
        "changedOn": now,
        "source": "Replacement assignment deleted",
        "leaveId": str(leave["_id"]),
        "replacedEmployeeId": str(leave.get("employeeId") or ""),
        "replacedEmployeeName": leave.get("name"),
    })

    try:
        dispatch_replacement_cancellation_mail(
            employee_id=replacement_id,
            duty_date=leave_date,
            reason=reason,
            actor_id=actor_id,
        )
    except Exception as mail_err:
        logger.warning("Cancellation mail error: %s", mail_err)

    notify_all(
        employee_ids=[replacement_id, str(leave.get("employeeId") or "")],
        subject="Replacement assignment cancelled",
        message=(
            f"The replacement assignment for {leave_date} was cancelled by "
            f"{actor_role}. Reason: {reason}"
        ),
        ref_id=str(inserted.inserted_id),
        action="VIEW_CALENDAR",
        type="DUTY",
    )
    try:
        from crew_legacy.services.replacement_roster_service import recalculate_sequential_pointers
        recalculate_sequential_pointers("SIC")
        recalculate_sequential_pointers("acting_sic")
        recalculate_sequential_pointers("regular")
    except Exception as e:
        logger.warning("Sequential pointer error: %s", e)

    try:
        from crew_legacy.services.google_sheet_sync_service import sync_leave_or_replacement_update
        sync_leave_or_replacement_update(
            date_str=leave_date,
            employee_id=replacement_id,
            duty_or_leave="",
            is_leave=False,
            is_replacement=True,
            employee_name=replacement.get("name") or replacement_daily.get("name"),
            note="Replacement cancelled",
        )
    except Exception:
        pass
    return {"message": "Replacement assignment deleted and original duty restored"}

# =========================================================
# REPLACEMENT HISTORY
# =========================================================

@router.get("/history")
def replacement_history(
    startDate: Optional[str] = Query(None),
    endDate: Optional[str] = Query(None),
    employeeId: Optional[str] = Query(None)
):

    query = {
        "replacement.employeeId": {"$exists": True}
    }

    if startDate or endDate:

        date_filter = {}

        if startDate:
            date_filter["$gte"] = startDate

        if endDate:
            date_filter["$lte"] = endDate

        query["date"] = date_filter

    if employeeId:
        query["replacement.employeeId"] = employeeId

    leaves = leave_request_collection.find(query).sort("date", -1)

    results = []

    for leave in leaves:

        replacement_emp_id = leave.get("replacement", {}).get("employeeId")

        replacement_emp = employee_collection.find_one(
            {"userId": replacement_emp_id}
        )
        replacement_daily = employee_daily_collection.find_one({
            "employeeId": replacement_emp_id,
            "date": leave.get("date"),
        }) or {}
        replaced_daily = employee_daily_collection.find_one({
            "employeeId": leave.get("employeeId"),
            "date": leave.get("date"),
        }) or {}

        results.append({

            "date": leave.get("date"),
            "employeeName": replacement_emp.get("name") if replacement_emp else "",
            "replacedEmployee": leave.get("name"),
            "groupName": leave.get("groupName"),
            "leaveType": leave.get("leaveType"),
            "assignedDuty": leave.get("assignedDuty") or replacement_daily.get("assignedDuty") or replaced_daily.get("assignedDuty"),
            "status": (leave.get("replacement") or {}).get("status") or leave.get("status"),

        })

    return results


# =========================================================
# ASSIGN SIC
# =========================================================

@router.put("/assign-sic/{leave_id}")
def assign_sic(
    leave_id: str,
    payload: dict,
    user=Depends(get_authenticated_user),
):

    sic_id = payload.get("sicEmployeeId")

    leave = leave_request_collection.find_one({
        "_id": ObjectId(leave_id)
    })

    if not leave:
        # Check if this is a training nomination
        nom = training_nomination_history_collection.find_one({"_id": ObjectId(leave_id)})
        if nom:
            from crew_legacy.api.training_assignment import assign_training_replacement
            tr_payload = dict(payload)
            if "sicEmployeeId" in tr_payload and "replacementEmployeeId" not in tr_payload:
                tr_payload["replacementEmployeeId"] = tr_payload["sicEmployeeId"]
            return assign_training_replacement(leave_id, tr_payload, user=user)
        # Check if this is a sports application
        from crew_legacy.database.database_mongo import sports_application_collection
        sp = sports_application_collection.find_one({"_id": ObjectId(leave_id)})
        if sp:
            from crew_legacy.api.sports_api import assign_sports_replacement
            sp_payload = dict(payload)
            if "sicEmployeeId" in sp_payload and "replacementEmployeeId" not in sp_payload:
                sp_payload["replacementEmployeeId"] = sp_payload["sicEmployeeId"]
            return assign_sports_replacement(leave_id, sp_payload, user=user)
        raise HTTPException(404, "Leave not found")
    require_replacement_authority(user, leave)

    leave_date = leave.get("date")
    group_name = leave.get("groupName")

    # =============================
    # VALIDATION
    # =============================

    sic_daily = employee_daily_collection.find_one({
        "employeeId": sic_id,
        "date": leave_date
    })

    if not sic_daily:
        raise HTTPException(400, "SIC must be from same day")

    scope = payload.get("scope", "shift")
    if scope not in {"shift", "fleet"}:
        raise HTTPException(400, "Invalid SIC candidate scope")

    in_target_group = (
        sic_daily.get("groupName") == group_name
        or any((ad or {}).get("groupName") == group_name for ad in (sic_daily.get("additionalDuties") or []))
    )
    if scope == "shift" and not in_target_group:
        raise HTTPException(400, "SIC must be from same group")

    # if sic_daily.get("assignedDuty") not in ["Morning", "Evening", "Night"]:
    #     raise HTTPException(400, "SIC must be on active shift")

    if sic_daily.get("leaveStatus") in ACTIVE_LEAVE_STATUSES:
        raise HTTPException(400, "Cannot assign SIC from leave")

    # =============================
    # GET EMPLOYEE MASTER
    # =============================

    sic_emp = employee_collection.find_one({
        "userId": sic_id
    })

    if not sic_emp:
        raise HTTPException(404, "Employee not found")

    if not any(str(candidate.get("employeeId")) == str(sic_id) for candidate in get_sic_candidates(leave_id, user, scope=scope)):
        raise HTTPException(409, "Selected acting SIC is unavailable for this date or candidate scope")

    # =============================
    # 1ï¸âƒ£ REMOVE OLD SIC
    # =============================

    leave_daily = employee_daily_collection.find_one({
        "employeeId": leave.get("employeeId"),
        "date": leave_date,
    }) or {}
    raw_target_shift = str(
        payload.get("actingSICShift")
        or payload.get("shift")
        or leave_daily.get("assignedDuty")
        or leave.get("assignedDuty")
        or ""
    ).strip()
    norm_target = normalized_duty(raw_target_shift)
    if raw_target_shift.lower() in {"all", "both", "all shifts"}:
        target_shift = "All"
        shift_duties = None
    elif norm_target in {"M", "M1", "M2", "MORNING"}:
        target_shift = "Morning"
        shift_duties = ["Morning", "M", "M1", "M2"]
    elif norm_target in {"E", "E1", "E2", "EVENING"}:
        target_shift = "Evening"
        shift_duties = ["Evening", "E", "E1", "E2"]
    elif norm_target in {"N", "N1", "N2", "NIGHT"}:
        target_shift = "Night"
        shift_duties = ["Night", "N", "N1", "N2"]
    else:
        target_shift = raw_target_shift or "All"
        shift_duties = None

    unset_sic_fields = {
        "sic": "",
        "isActingSIC": "",
        "actingSICGroup": "",
        "actingSICShift": "",
        "actingSICFor": "",
        "actingSICAssignedBy": "",
        "actingSICAssignedOn": "",
    }
    if shift_duties:
        employee_daily_collection.update_many(
            {
                "date": leave_date,
                "groupName": group_name,
                "assignedDuty": {"$in": shift_duties},
            },
            {"$unset": {"sic": ""}},
        )
        employee_daily_collection.update_many(
            {
                "date": leave_date,
                "isActingSIC": True,
                "$or": [{"actingSICGroup": group_name}, {"groupName": group_name, "actingSICGroup": {"$in": [None, ""]}}],
                "$or_shift": None,
            } if False else {
                "date": leave_date,
                "isActingSIC": True,
                "$and": [
                    {"$or": [{"actingSICGroup": group_name}, {"groupName": group_name, "actingSICGroup": {"$in": [None, ""]}}]},
                    {"$or": [{"actingSICShift": target_shift}, {"actingSICShift": {"$in": [None, ""]}, "assignedDuty": {"$in": shift_duties}}]},
                ],
            },
            {"$unset": {k: v for k, v in unset_sic_fields.items() if k != "sic"}},
        )
    else:
        employee_daily_collection.update_many(
            {
                "date": leave_date,
                "$or": [{"actingSICGroup": group_name}, {"groupName": group_name, "actingSICGroup": {"$in": [None, ""]}}]
            },
            {"$unset": unset_sic_fields},
        )

    staff_filter = {
        "date": leave_date,
        "groupName": group_name,
        "leaveStatus": {"$nin": list(ACTIVE_LEAVE_STATUSES)},
    }
    if shift_duties:
        staff_filter["assignedDuty"] = {"$in": shift_duties}

    employee_daily_collection.update_many(
        staff_filter,
        {
            "$set": {
                "sic": {
                    "employeeId": sic_emp["userId"],
                    "name": sic_emp["name"],
                    "designation": sic_emp["designation"],
                    "shift": target_shift,
                    "type": "temporary",
                }
            }
        }
    )

    employee_daily_collection.update_one(
        {
            "employeeId": sic_emp["userId"],
            "date": leave_date
        },
        {
            "$set": {
                "isActingSIC": True,
                "actingSICGroup": group_name,
                "actingSICShift": target_shift,
                "actingSICFor": {
                    "employeeId": leave.get("employeeId"),
                    "name": leave.get("name"),
                    "leaveId": str(leave["_id"]),
                },
                "actingSICAssignedBy": str(user.get("employeeId") or user.get("userId") or ""),
                "actingSICAssignedOn": datetime.utcnow(),
            }
        }
    )

    acting_sic = {
        "employeeId": sic_emp["userId"],
        "name": sic_emp.get("name"),
        "designation": sic_emp.get("designation"),
        "groupName": group_name,
        "shift": target_shift,
        "date": leave_date,
        "assignedBy": str(user.get("employeeId") or user.get("userId") or ""),
        "assignedOn": datetime.utcnow(),
        "source": str(payload.get("source") or "Direct acting-SIC assignment"),
        "scope": scope,
    }
    leave_request_collection.update_one(
        {"_id": leave["_id"]},
        {
            "$set": {"actingSIC": acting_sic},
            "$push": {"actingSICHistory": acting_sic},
        },
    )

    duty_switch_collection.insert_one({
        "date": leave_date,
        "employeeId": sic_emp["userId"],
        "employeeName": sic_emp.get("name"),
        "designation": sic_emp.get("designation"),
        "previous": {
            "assignedDuty": sic_daily.get("assignedDuty"),
            "groupName": sic_daily.get("groupName"),
            "isActingSIC": bool(sic_daily.get("isActingSIC")),
        },
        "updated": {
            "assignedDuty": sic_daily.get("assignedDuty"),
            "groupName": group_name,
            "isActingSIC": True,
        },
        "reason": f"Acting SIC assigned for {leave.get('name') or leave.get('employeeId')} on leave",
        "changedBy": acting_sic["assignedBy"],
        "changedOn": acting_sic["assignedOn"],
        "source": acting_sic["source"],
        "leaveId": str(leave["_id"]),
    })

    return {"message": "Temporary SIC assigned successfully", "actingSIC": acting_sic}


# =========================================================
# GET SIC CANDIDATES
# =========================================================

@router.get("/sic-candidates/{leave_id}")
def get_sic_candidates(leave_id: str, user=Depends(get_current_user), scope: str = "shift"):

    check_replacement_access(user)

    leave = leave_request_collection.find_one({
        "_id": ObjectId(leave_id)
    })

    if not leave:
        # Check if this is a training nomination
        nom = training_nomination_history_collection.find_one({"_id": ObjectId(leave_id)})
        if nom:
            nom_emp = employee_by_id(nom.get("employeeId"))
            nom_date = nom.get("startDate") or nom.get("trainingDate")
            nom_daily = employee_daily_collection.find_one({"employeeId": nom.get("employeeId"), "date": nom_date}) or {}
            leave = {
                "_id": nom["_id"],
                "date": nom_date,
                "groupName": nom_daily.get("groupName") or nom_emp.get("shiftGroup") or "",
                "employeeId": nom.get("employeeId"),
                "name": nom.get("employeeName"),
            }
        # Check if this is a sports application
        if not leave:
            sp = sports_application_collection.find_one({"_id": ObjectId(leave_id)})
            if sp:
                sp_emp = employee_by_id(sp.get("employeeId"))
                sp_date = (sp.get("replacementRequiredDates") or [sp.get("startDate")])[0]
                sp_daily = employee_daily_collection.find_one({"employeeId": sp.get("employeeId"), "date": sp_date}) or {}
                leave = {
                    "_id": sp["_id"],
                    "date": sp_date,
                    "groupName": sp_daily.get("groupName") or sp_emp.get("shiftGroup") or "",
                    "employeeId": sp.get("employeeId"),
                    "name": sp.get("employeeName"),
                }
        # Check if this is a daily record
        if not leave:
            daily = employee_daily_collection.find_one({"_id": ObjectId(leave_id)})
            if daily:
                sp_id = daily.get("sportsApplicationId") or (daily.get("sportsReplacement") or {}).get("applicationId")
                if sp_id and ObjectId.is_valid(str(sp_id)):
                    from crew_legacy.database.database_mongo import sports_application_collection
                    sp = sports_application_collection.find_one({"_id": ObjectId(sp_id)})
                    if sp:
                        sp_emp = employee_by_id(sp.get("employeeId"))
                        sp_date = daily.get("date") or (sp.get("replacementRequiredDates") or [sp.get("startDate")])[0]
                        leave = {
                            "_id": sp["_id"],
                            "date": sp_date,
                            "groupName": daily.get("groupName") or sp_emp.get("shiftGroup") or "",
                            "employeeId": sp.get("employeeId"),
                            "name": sp.get("employeeName"),
                        }
                if not leave:
                    d_emp = employee_by_id(daily.get("employeeId")) or {}
                    leave = {
                        "_id": daily["_id"],
                        "date": daily.get("date"),
                        "groupName": daily.get("groupName") or d_emp.get("shiftGroup") or "",
                        "employeeId": daily.get("employeeId"),
                        "name": daily.get("name") or d_emp.get("name"),
                        "assignedDuty": daily.get("assignedDuty"),
                        "isSIC": bool(daily.get("isSIC")),
                    }
    if not leave:
        raise HTTPException(404, "Leave not found")
    require_replacement_authority(user, leave)

    leave_date = leave.get("date")
    group_name = leave.get("groupName")

    if scope not in {"shift", "fleet"}:
        raise HTTPException(400, "Invalid SIC candidate scope")

    shift_people = list(employee_daily_collection.find({
        "date": leave_date,
        **({"$or": [{"groupName": group_name}, {"additionalDuties.groupName": group_name}]} if scope == "shift" else {}),

        # âœ… only active shift
        # "assignedDuty": {"$in": ["Morning", "Evening", "Night"]},

        # â— exclude leave person
        "employeeId": {"$ne": leave.get("employeeId")},

        # include normal + replacement, but never a person on active leave
        "leaveStatus": {"$nin": list(ACTIVE_LEAVE_STATUSES)}
    }))

    result = []
    leave_daily = employee_daily_collection.find_one({"employeeId": leave.get("employeeId"), "date": leave_date}) or {}
    # Acting SIC is a designation by the authority, independent of replacement
    # eligibility or a previously configured SIC role. Compare shift families.
    def shift_family(value):
        value = normalized_duty(value)
        if value in {"M", "M1", "M2", "MORNING"}:
            return "M"
        if value in {"E", "E1", "E2", "EVENING"}:
            return "E"
        if value in {"N", "N1", "N2", "NIGHT"}:
            return "N"
        return ""

    shift = shift_family(leave.get("assignedDuty") or leave_daily.get("assignedDuty"))
    blocked_ids = {str(item.get("employeeId")) for item in leave_request_collection.find({"date": leave_date, "$or": [{"finalStatus": {"$in": list(ACTIVE_LEAVE_STATUSES)}}, {"status": {"$in": list(ACTIVE_LEAVE_STATUSES)}}]})}
    for s in shift_people:
        if s.get("leaveStatus") in ACTIVE_LEAVE_STATUSES or str(s.get("employeeId")) in blocked_ids:
            continue
        if s.get("isActingSIC") and (s.get("actingSICGroup") or s.get("groupName")) != group_name:
            continue
        duty = shift_family(s.get("assignedDuty"))
        additional_duties = s.get("additionalDuties") or []
        matching_additional = [
            ad for ad in additional_duties
            if (not shift or shift_family((ad or {}).get("shift")) == shift)
            and (scope != "shift" or (ad or {}).get("groupName") == group_name or s.get("groupName") == group_name or str((ad or {}).get("leaveId") or "") == str(leave.get("_id")))
        ]
        if scope == "shift" and not matching_additional and (not duty or (shift and duty != shift)):
            continue
        extra_shifts = [str((ad or {}).get("shift") or "").strip() for ad in additional_duties if str((ad or {}).get("shift") or "").strip()]
        display_duty = s.get("assignedDuty") or "-"
        if extra_shifts:
            display_duty = f"{display_duty} + {', '.join(dict.fromkeys(extra_shifts))} (Double Duty)"
        result.append({
            "employeeId": s.get("employeeId"),
            "name": s.get("name"),
            "designation": s.get("designation"),
            "assignedDuty": display_duty,
            "groupName": s.get("groupName"),
            "isReplacement": s.get("replacementDuty", False)
        })

    return result


# =========================================================
# PENDING SIC LIST
# =========================================================

@router.get("/pending-sic")
def pending_sic(user=Depends(get_current_user)):

    check_replacement_access(user)

    # SIC coverage is operational only for current/upcoming duties. Keeping
    # yesterday allows a delayed decision to be completed without loading the
    # full historical leave archive into this queue.
    coverage_from = (datetime.now() - timedelta(days=1)).strftime("%Y-%m-%d")
    leaves = list(leave_request_collection.find({
        "finalStatus": "Approved",
        "date": {"$gte": coverage_from},
    }))

    result = []

    for l in leaves:

        if not has_replacement_authority(user, l):
            continue

        duty = employee_daily_collection.find_one({
            "employeeId": l["employeeId"],
            "date": l.get("date")
        })

        # â— only if SIC required
        is_sic_leave = leave_requires_sic(l, duty)
        if not is_sic_leave:
            continue
        # USER REQUIREMENT: If SIC on leave and DIC didn't mark for replacement, no replacement requirement!
        sic_marked = bool(
            l.get("dicReplacementRequired") is True
            or (l.get("replacementRequired") is True and l.get("dicReplacementRequired") is not False)
        )
        if not sic_marked:
            continue

        # â— skip if already assigned
        existing_sic = employee_daily_collection.find_one({
            "date": l["date"],
            "$or": [{"actingSICGroup": l["groupName"]}, {"groupName": l["groupName"], "actingSICGroup": {"$in": [None, ""]}}],
            "leaveStatus": {"$nin": list(ACTIVE_LEAVE_STATUSES)},
            "isActingSIC": True
        })

        if existing_sic:
            continue

        result.append({
            "id": str(l["_id"]),
            "employeeId": l["employeeId"],
            "name": l["name"],
            "groupName": l.get("groupName"),
            "date": l.get("date"),
            "leaveType": l.get("leaveType"),
            "assignedDuty": (duty or {}).get("assignedDuty") or l.get("assignedDuty"),
            "isSIC": True,
            "replacementRequired": bool(l.get("replacementRequired")),
            "replacementAssigned": bool((l.get("replacement") or {}).get("employeeId")),
            "replacement": l.get("replacement"),
        })

    return result


@router.get("/notifications")
def get_notifications(user=Depends(get_current_user)):

    user_id = str(user.get("userId") or user.get("employeeId") or "")
    user_role = str(user.get("role") or "").lower()
    user_is_admin = user_role in ["admin", "hod", "dic", "dept_ic", "controller"] or user_id in ["50041", "admin"]
    auto_accept_pending_duty_notifications()
    now = datetime.utcnow()

    if user_is_admin:
        query = {
            "leaveId": {"$exists": True},
            "assignedDuty": {"$exists": True},
            "status": {"$ne": "Superseded"},
        }
    else:
        # Resolve all subordinates where logged-in user is reporting officer, intermediary, or HOD
        ro_subordinates = list(employee_collection.find({
            "$or": [
                {"reportingOfficerId": user_id},
                {"reportingOfficerIds": user_id},
                {"intermediaryReportingId": user_id},
                {"hodId": user_id},
            ]
        }, {"userId": 1, "employeeId": 1}))
        ro_emp_ids = [
            str(e.get("userId") or e.get("employeeId") or "").strip()
            for e in ro_subordinates
            if str(e.get("userId") or e.get("employeeId") or "").strip()
        ]

        user_ids = [user_id]
        if user_id.isdigit():
            user_ids.append(str(int(user_id)))
            user_ids.append(user_id.zfill(5))
        user_ids = list(dict.fromkeys(user_ids))

        or_conditions = [
            {"employeeId": {"$in": user_ids}},
            {"controllerIds": {"$in": user_ids}},
        ]
        if ro_emp_ids:
            all_ro_ids = list(ro_emp_ids)
            for eid in ro_emp_ids:
                if eid.isdigit():
                    all_ro_ids.append(str(int(eid)))
                    all_ro_ids.append(eid.zfill(5))
            or_conditions.append({"employeeId": {"$in": list(dict.fromkeys(all_ro_ids))}})

        query = {
            "$or": or_conditions,
            "leaveId": {"$exists": True},
            "assignedDuty": {"$exists": True},
            "status": {"$ne": "Superseded"},
        }

    data = list(duty_notification_collection.find(query).sort([("createdAt", -1)]))

    leave_obj_ids = [
        ObjectId(str(n["leaveId"]))
        for n in data
        if n.get("leaveId") and ObjectId.is_valid(str(n["leaveId"]))
    ]
    reassigned_leave_ids = set()
    if leave_obj_ids:
        for lv in leave_request_collection.find(
            {"_id": {"$in": leave_obj_ids}},
            {"replacementAssigned": 1, "replacement": 1},
        ):
            if lv.get("replacementAssigned") or lv.get("replacement"):
                reassigned_leave_ids.add(str(lv["_id"]))

    result = []

    for n in data:

        cutoff = utc_naive(n.get("cutoffTime"))

        n["_id"] = str(n["_id"])
        n["cutoffTime"] = api_datetime(n.get("cutoffTime"))
        n["createdAt"] = api_datetime(n.get("createdAt"))
        n["updatedAt"] = api_datetime(n.get("updatedAt"))
        n["decisionHistory"] = api_decision_history(n.get("decisionHistory"))
        def id_matches(a, b):
            s1 = str(a or "").strip()
            s2 = str(b or "").strip()
            if not s1 or not s2:
                return False
            if s1 == s2:
                return True
            if s1.isdigit() and s2.isdigit():
                return int(s1) == int(s2)
            return False

        is_assignee = id_matches(n.get("employeeId"), user_id)
        controller_ids = normalized_categories(n.get("controllerIds"))
        if not is_assignee and not any(id_matches(cid, user_id) for cid in controller_ids):
            computed_ctrls = controlling_officer_ids(n.get("employeeId"), n.get("date"), n.get("groupName"))
            for c in computed_ctrls:
                if c not in controller_ids:
                    controller_ids.append(c)
        is_controller = any(id_matches(cid, user_id) for cid in controller_ids)
        is_reporting_or_hod = bool(is_controller or user_is_admin or user_role in ["admin", "hod", "dic", "dept_ic", "controller"])
        before_cutoff = bool(cutoff and now <= cutoff)
        
        # Format date as DD-MMM-YYYY
        raw_date = str(n.get("date") or "")
        try:
            display_date = datetime.strptime(raw_date, "%Y-%m-%d").strftime("%d-%b-%Y")
        except Exception:
            display_date = raw_date
        n["displayDate"] = display_date

        n["notificationKind"] = "replacement"
        n["unread"] = user_id not in normalized_categories(n.get("readBy"))
        n["viewerRole"] = "Admin" if user_is_admin else ("Controlling Officer" if is_controller else "Employee")
        
        raw_date = str(n.get("date") or "")
        today_kolkata = datetime.now(ZoneInfo("Asia/Kolkata")).date().isoformat()
        is_elapsed = bool(raw_date and raw_date < today_kolkata)
        n["isElapsed"] = is_elapsed
        
        # User requirement: Both employee AND reporting officer/HOD can accept or deny
        n["canAccept"] = bool(
            (is_assignee or is_reporting_or_hod)
            and n.get("status") == "Pending"
            and (before_cutoff or is_reporting_or_hod)
            and not is_elapsed
        )
        # Deny / Cancel option: Admin can always cancel/deny Pending or Accepted (including auto-accepted) duties with remarks;
        # Reporting / HOD officers can deny for their subordinates (employees cannot self-deny).
        n["canDeny"] = bool(
            (user_is_admin or (is_reporting_or_hod and not is_assignee))
            and n.get("status") in {"Pending", "Accepted"}
            and (before_cutoff or is_reporting_or_hod or user_is_admin)
            and not is_elapsed
        )
        # Can revert assignment: Admin only for testing (reporting officer cannot reallocate/revert)
        n["canRevert"] = bool(
            user_is_admin
            and n.get("leaveId")
            and not is_elapsed
        )
        # Vanish denial once a new person is assigned or once marked read
        is_slot_reassigned = bool(
            n.get("resolvedByReallocation")
            or (str(n.get("leaveId") or "") in reassigned_leave_ids)
        )
        n["isSlotReassigned"] = is_slot_reassigned
        n["isDenied"] = bool(
            n.get("status") == "Denied"
            and not is_elapsed
            and not is_slot_reassigned
            and n["unread"]
        )

        result.append(n)

    return result


@router.put("/notifications/accept/{id}")
def accept_duty(id: str, user=Depends(get_current_user)):
    if not ObjectId.is_valid(id):
        raise HTTPException(400, "Invalid duty notification")
    notif = duty_notification_collection.find_one({"_id": ObjectId(id)})
    if not notif:
        raise HTTPException(404, "Duty notification not found")
    user_id = str(user.get("userId") or user.get("employeeId") or "")
    user_role = str(user.get("role") or "").lower()
    user_is_admin = user_role in ["admin", "hod", "dic", "dept_ic", "controller"] or user_id in ["50041", "admin"]
    controller_ids = normalized_categories(notif.get("controllerIds"))
    if user_id not in controller_ids:
        controller_ids.extend(controlling_officer_ids(notif.get("employeeId"), notif.get("date"), notif.get("groupName")))
    is_controller = user_id in controller_ids
    is_assignee = str(notif.get("employeeId") or "").strip() == user_id

    if not is_assignee and not is_controller and not user_is_admin:
        raise HTTPException(403, "Only the assigned employee, reporting officer, or administrator can accept this duty")
    if notif.get("status") != "Pending":
        raise HTTPException(409, f"Duty is already {notif.get('status')}")
    now = datetime.utcnow()
    cutoff = utc_naive(notif.get("cutoffTime"))
    if cutoff and now > cutoff and is_assignee and not is_controller and not user_is_admin:
        auto_accept_pending_duty_notifications()
        return {"message": "Duty auto accepted at the 16:00 cutoff"}

    actor_role = "Reporting/HOD Officer" if is_controller else ("Admin" if user_is_admin else "Employee")
    duty_notification_collection.update_one(
        {"_id": notif["_id"]},
        {
            "$set": {
                "status": "Accepted",
                "decision": f"Accepted by {actor_role}",
                "acceptedBy": user_id,
                "updatedAt": now,
            },
            "$push": {
                "decisionHistory": {
                    "action": "Accepted",
                    "actedBy": user_id,
                    "actorRole": actor_role,
                    "actedAt": now,
                }
            },
            "$addToSet": {"readBy": user_id},
        },
    )

    return {"message": "Accepted successfully"}



@router.put("/notifications/deny/{id}")
def deny_duty(id: str, payload: dict, user=Depends(get_current_user)):

    notif = None
    if ObjectId.is_valid(id):
        notif = duty_notification_collection.find_one({"_id": ObjectId(id)})
        if not notif:
            # Fallback: id might be a leaveId from the Assigned Replacement Board
            notif = duty_notification_collection.find_one(
                {"leaveId": str(id), "status": {"$in": ["Pending", "Accepted"]}},
                sort=[("createdAt", -1)],
            )
    if not notif and payload:
        p_eid = str(payload.get("employeeId") or "").strip()
        p_date = str(payload.get("date") or "").strip()
        if p_eid and p_date:
            notif = duty_notification_collection.find_one(
                {"employeeId": p_eid, "date": p_date, "status": {"$in": ["Pending", "Accepted"]}},
                sort=[("createdAt", -1)],
            )

    if not notif:
        raise HTTPException(404, "Notification not found")

    def id_matches(a, b):
        s1 = str(a or "").strip()
        s2 = str(b or "").strip()
        if not s1 or not s2:
            return False
        if s1 == s2:
            return True
        if s1.isdigit() and s2.isdigit():
            return int(s1) == int(s2)
        return False

    user_id = str(user.get("userId") or user.get("employeeId") or "")
    controller_ids = normalized_categories(notif.get("controllerIds"))
    if not any(id_matches(cid, user_id) for cid in controller_ids):
        controller_ids.extend(controlling_officer_ids(notif.get("employeeId"), notif.get("date"), notif.get("groupName")))
    is_controller = any(id_matches(cid, user_id) for cid in controller_ids)
    user_role = str(user.get("role") or "").lower()
    user_is_admin = user_role in ["admin", "hod", "dic", "dept_ic", "controller"] or user_id in ["50041", "admin"]

    access_doc = page_access_collection.find_one({"userId": user_id}) or {}
    user_pages = access_doc.get("pages") or {}
    has_leave_approval_power = bool((user_pages.get("crew_leave") or {}).get("write") or (user_pages.get("crew_leave") or {}).get("approve") or (user_pages.get("crew_replacement") or {}).get("write"))

    from crew_legacy.api.leave_api import get_my_role
    my_role = get_my_role(user=user)
    is_ro_or_authority = is_controller or user_is_admin or has_leave_approval_power or bool(my_role.get("isLeaveAuthority") or my_role.get("isReportingOfficer") or my_role.get("isSIC") or my_role.get("isDeptIC"))

    # USER REQUIREMENT: Employee should NOT have option to deny. Only His reporting officer/HOD/Admin can deny.
    is_assignee = id_matches(notif.get("employeeId"), user_id)
    if is_assignee and not user_is_admin:
        raise HTTPException(403, "Employees cannot deny replacement duties. Only the Reporting Officer or HOD can deny.")

    if not is_ro_or_authority:
        raise HTTPException(403, "Deny option is restricted to Reporting / HOD officers only")

    if notif.get("status") not in {"Pending", "Accepted"}:
        raise HTTPException(409, f"Duty is already {notif.get('status')}")

    now = datetime.utcnow()
    cutoff = utc_naive(notif.get("cutoffTime"))
    if cutoff and now > cutoff and not user_is_admin:
        auto_accept_pending_duty_notifications()
        raise HTTPException(400, "Denial time expired after the 16:00 cutoff")

    reason = str(payload.get("reason") or "").strip()
    if not reason:
        raise HTTPException(400, "Denial reason is required")
    actor_role = "Reporting/HOD Officer" if is_controller else "Admin"
    leave = None
    if ObjectId.is_valid(str(notif.get("leaveId") or "")):
        leave = leave_request_collection.find_one({"_id": ObjectId(notif["leaveId"])})
    if leave:
        replacement = leave.get("replacement") or {}
        consumed_credit = compensatory_off_collection.find_one({
            "employeeId": replacement.get("employeeId"),
            "reference.leaveRequestId": str(leave["_id"]),
            "status": {"$in": ["Reserved", "Used"]},
        })
        if consumed_credit:
            raise HTTPException(409, "Duty cannot be denied because its C-OFF credit is reserved or used")

    duty_notification_collection.update_one(
        {"_id": notif["_id"]},
        {
            "$set": {
                "status": "Denied",
                "decision": f"Denied by {actor_role}",
                "reason": reason,
                "deniedBy": user_id,
                "deniedByRole": actor_role,
                "updatedAt": now,
            },
            "$push": {
                "decisionHistory": {
                    "action": "Denied",
                    "actedBy": user_id,
                    "actorRole": actor_role,
                    "reason": reason,
                    "actedAt": now,
                }
            },
            "$addToSet": {"readBy": user_id},
        },
    )

    ob_id = str(payload.get("onBehalfOfEmployeeId") or "").strip()
    ob_meta = None
    if ob_id:
        ob_doc = employee_collection.find_one({"$or": [{"userId": ob_id}, {"employeeId": ob_id}]}) or {}
        ob_meta = {
            "employeeId": ob_id,
            "name": ob_doc.get("name") or ob_id,
            "department": ob_doc.get("department") or "-",
            "role": "Reporting/HOD Officer",
        }
    duty_denial_collection.insert_one({
        "employeeId": notif.get("employeeId"),
        "employeeName": notif.get("employeeName"),
        "date": notif.get("date"),
        "assignedDuty": notif.get("assignedDuty"),
        "leaveId": notif.get("leaveId"),
        "notificationId": str(notif["_id"]),
        "deniedBy": ob_id if ob_id else user_id,
        "deniedByName": ob_meta["name"] if ob_meta else (user.get("name") or user_id),
        "deniedByRole": "Reporting/HOD Officer" if ob_meta else actor_role,
        "actedByAdmin": user_id if user_is_admin else None,
        "onBehalfOf": ob_meta,
        "isAdminRoutineDelete": False,
        "reason": reason,
        "createdAt": now,
    })
    if leave:
        release_replacement_assignment(
            leave,
            reason,
            user_id,
            actor_role,
        )
    else:
        nom_id = notif.get("leaveId")
        if nom_id and ObjectId.is_valid(str(nom_id)):
            nom = training_nomination_history_collection.find_one({"_id": ObjectId(nom_id)})
            if nom:
                try:
                    from crew_legacy.api.training_assignment import release_training_replacement
                    release_training_replacement(nom, {"employeeId": notif.get("employeeId")})
                except Exception as rel_err:
                    logger.warning("release_training_replacement failed: %s", rel_err)
                training_nomination_history_collection.update_one(
                    {"_id": nom["_id"]},
                    {"$set": {"replacementEmployee": None, "actingSICEmployee": None, "replacementMode": None, "updatedOn": now}}
                )
                trainee_id = clean_id(nom.get("employeeId"))
                rep_date = clean_id(notif.get("date"))
                if trainee_id and rep_date:
                    employee_daily_collection.update_one(
                        {"employeeId": trainee_id, "date": rep_date},
                        {"$set": {"replacementAssigned": False, "replacementEmployee": None, "updatedOn": now}}
                    )

    # Also release sports application if leaveId refers to a sports application
    if not leave:
        sp_id_val = notif.get("leaveId")
        if sp_id_val and ObjectId.is_valid(str(sp_id_val)):
            sp_doc = sports_application_collection.find_one({"_id": ObjectId(sp_id_val)})
            if sp_doc:
                sports_application_collection.update_one(
                    {"_id": sp_doc["_id"]},
                    {"$set": {"replacementEmployee": None, "actingSICEmployee": None, "updatedOn": now}}
                )
                sp_eid = clean_id(sp_doc.get("employeeId"))
                sp_d = clean_id(notif.get("date"))
                if sp_eid and sp_d:
                    employee_daily_collection.update_one(
                        {"employeeId": sp_eid, "date": sp_d},
                        {"$set": {"replacementAssigned": False, "replacementEmployee": None, "updatedOn": now}}
                    )

    # In all cases, release the replacement record from employee_daily_collection
    rep_eid = clean_id(notif.get("employeeId"))
    rep_date = clean_id(notif.get("date"))
    if rep_eid and rep_date:
        compensatory_off_collection.delete_many({
            "employeeId": employee_id_filter(rep_eid),
            "earnedDate": rep_date,
            "status": {"$nin": ["Reserved", "Used"]},
        })
    if rep_eid and rep_date:
        d_rec = employee_daily_collection.find_one({"employeeId": rep_eid, "date": rep_date})
        if d_rec and (d_rec.get("replacementDuty") or d_rec.get("isActingSIC")):
            prev = d_rec.get("trainingReplacementPreviousAssignment") or d_rec.get("sportsReplacementPreviousAssignment") or {}
            if d_rec.get("replacementCreatedDaily") and not prev.get("assignedDuty"):
                employee_daily_collection.delete_one({"_id": d_rec["_id"]})
            else:
                employee_daily_collection.update_one(
                    {"_id": d_rec["_id"]},
                    {
                        "$set": {
                            "assignedDuty": prev.get("assignedDuty") or "General",
                            "actualStatus": prev.get("assignedDuty") or "General",
                            "groupName": prev.get("groupName") or "Other Employees",
                            "updatedOn": now,
                        },
                        "$unset": {
                            "replacementDuty": "",
                            "replacementMode": "",
                            "replacementFor": "",
                            "trainingReplacement": "",
                            "sportsReplacement": "",
                            "isActingSIC": "",
                            "actingSICFor": "",
                            "actingSICGroup": "",
                            "sic": "",
                            "actingSICAssignedBy": "",
                            "actingSICAssignedOn": "",
                        }
                    }
                )

    # USER REQUIREMENT: In case of denial mail to Admin
    notif_date = str(notif.get("date") or "")
    try:
        dt = datetime.strptime(notif_date, "%Y-%m-%d")
        display_date = f"{dt.strftime('%d-%b-%Y')}, {dt.strftime('%A')}"
    except Exception:
        display_date = notif_date

    admin_users = list(employee_collection.find({"$or": [{"role": "admin"}, {"userId": "50041"}, {"employeeId": "50041"}]}))
    admin_emails = list(dict.fromkeys(mail_address(a) for a in admin_users if mail_address(a)))
    from crew_legacy.admin_logic.notification_service import replacement_mail_settings, send_email
    settings = replacement_mail_settings()
    if settings.get("reportMailbox") and settings.get("reportMailbox") not in admin_emails:
        admin_emails.append(settings.get("reportMailbox"))

    import os
    frontend_url = os.getenv("CREW_FRONTEND_URL", "http://localhost:5173").rstrip("/")
    dash_link = f"{frontend_url}/crew/dashboard"

    denial_subject = f"Replacement Duty DENIED - {notif.get('assignedDuty')} on {display_date} - {notif.get('employeeName')}"
    denial_body = (
        f"A replacement duty assignment has been DENIED.\n\n"
        f"Replacement employee: {notif.get('employeeName')} ({notif.get('employeeId')})\n"
        f"Duty: {notif.get('assignedDuty')}\n"
        f"Date / period: {display_date}\n"
        f"Denied by: {user.get('name') or user_id} ({actor_role})\n"
        f"Reason for Denial: {reason}\n\n"
        f"Please check the duty calendar for details.\n"
        f"To convey any difficulty to perform duty or reassign, it may be conveyed via \"COMPASS\" Portal login. Crew Management Dashboard: {dash_link}"
    )

    if admin_emails:
        try:
            send_email(admin_emails, denial_subject, denial_body)
        except Exception as e:
            logger.warning("Failed to send denial email: %s", e)

    # Also notify the employee & controlling officers that the replacement duty is revoked / cancelled
    try:
        from crew_legacy.admin_logic.notification_service import send_replacement_revoked_email
        revoked_emp = employee_by_id(rep_eid)
        if revoked_emp:
            leave_stub = leave or {
                "employeeId": "",
                "name": notif.get("replacementForName") or "Shift Duty",
                "groupName": notif.get("groupName") or "",
            }
            rev_recipients, _, _ = replacement_mail_recipients(revoked_emp, leave_stub, rep_date, leave_stub.get("groupName") or "")
            emp_email = mail_address(revoked_emp)
            if emp_email and emp_email.lower() not in [r.lower() for r in rev_recipients]:
                rev_recipients.insert(0, emp_email)
            if rev_recipients:
                rev_desig = revoked_emp.get("designation") or "Staff"
                rev_res = send_replacement_revoked_email(
                    rev_recipients,
                    {
                        "replacement_name": revoked_emp.get("name") or rep_eid,
                        "replacement_person": f"{revoked_emp.get('name') or rep_eid} ({rev_desig}, Employee ID {rep_eid})",
                        "shift_name": display_shift_name(notif.get("assignedDuty") or "Shift"),
                        "date": display_date,
                        "leave_person": leave_stub.get("name") or "Shift Duty",
                        "group_name": leave_stub.get("groupName") or "Shift Group",
                        "reason": f"{reason} (Cancelled/Denied by {user.get('name') or user_id} - {actor_role})",
                        "employee_id": rep_eid,
                        "raw_date": rep_date,
                        "is_acting_sic": bool(notif.get("isActingSIC")),
                    },
                )
                cancellation_record = {
                    **(rev_res or {}),
                    "attemptedAt": datetime.utcnow(),
                    "recipients": rev_recipients,
                    "recipientCount": len(rev_recipients),
                    "reason": reason,
                    "triggeredBy": user_id,
                }
                duty_notification_collection.update_one(
                    {"_id": notif["_id"]},
                    {"$set": {"cancellationMailDelivery": cancellation_record, "mailDelivery": cancellation_record, "updatedAt": datetime.utcnow()}}
                )
                duty_denial_collection.update_many(
                    {"employeeId": rep_eid, "date": rep_date},
                    {"$set": {"cancellationMailDelivery": cancellation_record, "mailDelivery": cancellation_record}}
                )
    except Exception as rev_err:
        logger.warning("Failed to send revocation email during deny_duty: %s", rev_err)
        err_record = {
            "status": "failed",
            "error": str(rev_err),
            "attemptedAt": datetime.utcnow(),
            "reason": reason,
            "triggeredBy": user_id,
        }
        if notif and "_id" in notif:
            duty_notification_collection.update_one(
                {"_id": notif["_id"]},
                {"$set": {"cancellationMailDelivery": err_record, "mailDelivery": err_record, "updatedAt": datetime.utcnow()}}
            )
        if rep_eid and rep_date:
            duty_denial_collection.update_many(
                {"employeeId": rep_eid, "date": rep_date},
                {"$set": {"cancellationMailDelivery": err_record, "mailDelivery": err_record}}
            )

    # Recalculate backlog-first sequential pointers so cooldown & freed slots reflect immediately
    try:
        from crew_legacy.services.replacement_roster_service import recalculate_sequential_pointers
        recalculate_sequential_pointers(rep_date[:7] if rep_date and len(rep_date) >= 7 else None)
    except Exception as ptr_err:
        logger.warning("Failed to recalculate sequential pointers after deny_duty: %s", ptr_err)

    # USER REQUIREMENT: If admin gets Duty denied, option to allocate another duty or auto corn job will allocate next person in roster (as per activate process - Manual or auto sequential)
    auto_allocated_res = None
    setting = system_settings_collection.find_one({"type": "duty_denial_activation_process"}) or {}
    if setting.get("mode") == "auto_sequential":
        try:
            from crew_legacy.services.replacement_roster_service import auto_allocate_next_candidate_for_denied_duty
            auto_allocated_res = auto_allocate_next_candidate_for_denied_duty(str(notif["_id"]), user)
        except Exception as alloc_err:
            logger.warning("Auto sequential allocation after denial failed: %s", alloc_err)

    rej_alert_info = {}
    try:
        from crew_legacy.services.replacement_roster_service import get_candidate_cycle_rejections
        r_chk = get_candidate_cycle_rejections(rep_eid)
        if int(r_chk.get("count") or 0) >= 3:
            emp_disp = notif.get("employeeName") or rep_eid
            rej_alert_info = {
                "threeRejectionAlert": True,
                "cycleRejectionCount": int(r_chk.get("count") or 0),
                "cycleRejections": r_chk.get("items") or [],
                "alertMessage": (
                    f"Alert: {emp_disp} ({rep_eid}) has reached {r_chk.get('count')} rejections "
                    f"in the current cycle and is deferred for 4 iterations."
                ),
            }
    except Exception:
        pass

    return {
        "message": "Denied",
        "autoAllocated": bool(auto_allocated_res),
        "allocatedEmployee": (auto_allocated_res or {}).get("allocatedEmployee"),
        **rej_alert_info,
    }


@router.get("/denial-activation-process")
def get_denial_activation_process(user=Depends(get_authenticated_user)):
    setting = system_settings_collection.find_one({"type": "duty_denial_activation_process"}) or {}
    return {"mode": setting.get("mode", "manual")}


@router.put("/denial-activation-process")
def update_denial_activation_process(payload: dict, user=Depends(get_authenticated_user)):
    user_role = str(user.get("role") or "").lower()
    actor_id = str(user.get("employeeId") or user.get("userId") or "")
    if not (user.get("isAdmin") or user_role in ["admin", "dic", "dept_ic", "hod"] or actor_id == "50041" or bool(user.get("isDeptIC")) or bool(user.get("isLeaveAuthority"))):
        raise HTTPException(403, "Only administrators or DIC can configure activation process")
    mode = str(payload.get("mode") or "manual").strip().lower()
    if mode not in {"manual", "auto_sequential"}:
        raise HTTPException(400, "Mode must be 'manual' or 'auto_sequential'")
    system_settings_collection.update_one(
        {"type": "duty_denial_activation_process"},
        {"$set": {"type": "duty_denial_activation_process", "mode": mode, "updatedBy": actor_id, "updatedAt": datetime.utcnow()}},
        upsert=True
    )
    return {"mode": mode, "message": f"Activation process set to {mode}"}


@router.post("/reallocate-denied/{notification_id}")
def reallocate_denied_duty(notification_id: str, payload: dict = None, user=Depends(get_authenticated_user)):
    """
    Allocates another replacement duty after a duty denial.
    Supports:
    1. 'auto' mode: Automatically picks the next eligible candidate from the sequential roster pool.
    2. 'manual' mode: Allocates the specified employee ID.
    """
    user_role = str(user.get("role") or "").lower()
    actor_id = str(user.get("employeeId") or user.get("userId") or "")
    # USER REQUIREMENT: Reporting officer shouldn't have option to reallocate as of now. Only Administrator/DIC.
    if not (user.get("isAdmin") or user_role in ["admin", "dic", "dept_ic"] or actor_id in ["50041", "admin"] or bool(user.get("isDeptIC"))):
        raise HTTPException(403, "Only administrator or DIC can re-allocate denied duty")

    req_data = payload or {}
    mode = req_data.get("mode", "auto")

    if mode == "auto":
        from crew_legacy.services.replacement_roster_service import auto_allocate_next_candidate_for_denied_duty
        return auto_allocate_next_candidate_for_denied_duty(notification_id, user)
    else:
        replacement_id = req_data.get("replacementEmployeeId")
        if not replacement_id:
            raise HTTPException(400, "Replacement employee ID required for manual allocation")
        
        notif = None
        if ObjectId.is_valid(notification_id):
            notif = duty_notification_collection.find_one({"_id": ObjectId(notification_id)})
        if not notif:
            notif = duty_notification_collection.find_one({"_id": notification_id})
        if not notif:
            raise HTTPException(404, "Notification not found")

        leave_id = notif.get("leaveId")
        if leave_id and ObjectId.is_valid(str(leave_id)):
            return assign_replacement(str(leave_id), {
                "replacementEmployeeId": replacement_id,
                "mode": req_data.get("dutyMode", "normal"),
                "autoApprove": True,
                "reason": req_data.get("reason") or f"Manual re-allocation after duty denial ({notif.get('employeeName')})"
            }, user)
        else:
            emp = employee_collection.find_one({"$or": [{"userId": replacement_id}, {"employeeId": replacement_id}]}) or {}
            cname = emp.get("name") or replacement_id
            duty_date = notif.get("date")
            target_duty = notif.get("assignedDuty") or "Morning"
            now = datetime.utcnow()
            employee_daily_collection.update_one(
                {"employeeId": replacement_id, "date": duty_date},
                {
                    "$set": {
                        "employeeId": replacement_id,
                        "name": cname,
                        "date": duty_date,
                        "assignedDuty": target_duty,
                        "replacementDuty": True,
                        "replacementFor": {
                            "employeeId": notif.get("employeeId"),
                            "name": notif.get("employeeName") or "Staff",
                        },
                        "updatedAt": now,
                    }
                },
                upsert=True
            )
            duty_notification_collection.update_one(
                {"_id": notif["_id"]},
                {"$set": {"reallocatedTo": replacement_id, "reallocatedAt": now, "reallocationStatus": "Reallocated"}}
            )
            duty_notification_collection.insert_one({
                "employeeId": replacement_id,
                "employeeName": cname,
                "date": duty_date,
                "assignedDuty": target_duty,
                "status": "Pending",
                "isDenied": False,
                "reallocatedFrom": notif.get("employeeId"),
                "createdAt": now,
                "updatedAt": now,
                "decisionHistory": [{
                    "action": "Assigned",
                    "actedBy": actor_id,
                    "actorRole": "Admin / DIC (Manual Re-allocation)",
                    "actedAt": now,
                    "reason": f"Manually allocated after denial by {notif.get('employeeName')}"
                }]
            })
            return {"success": True, "message": f"Successfully allocated {cname} ({replacement_id}) for {target_duty} on {duty_date}"}


# -------------------------------------------------------------
# Replacement Roster & Matrix Endpoints
# -------------------------------------------------------------
@router.get("/roster/config")
@router.get("/replacement/roster/config")
def get_roster_config(user=Depends(get_current_user)):
    from crew_legacy.services.replacement_roster_service import get_replacement_roster_config
    return get_replacement_roster_config()


@router.put("/roster/config")
@router.put("/replacement/roster/config")
def update_roster_config(payload: dict, user=Depends(get_current_user)):
    from crew_legacy.services.replacement_roster_service import save_replacement_roster_config
    user_role = str(user.get("role") or "").lower()
    actor_id = str(user.get("employeeId") or user.get("userId") or "")
    if not (user.get("isAdmin") or user_role == "admin" or actor_id == "50041"):
        raise HTTPException(403, "Only administrators can configure replacement rosters")
    return save_replacement_roster_config(payload)


@router.get("/roster/matrix")
@router.get("/replacement/roster/matrix")
def get_roster_matrix(month: Optional[str] = Query(None), user=Depends(get_current_user)):
    from crew_legacy.services.replacement_roster_service import get_employee_duty_matrix
    return get_employee_duty_matrix(month=month)


@router.post("/roster/auto-allocate")
@router.post("/replacement/roster/auto-allocate")
def trigger_auto_allocation(payload: dict = None, user=Depends(get_current_user)):
    from crew_legacy.services.replacement_roster_service import auto_allocate_d5_replacements
    payload = payload or {}
    force = bool(payload.get("force", False))
    test_mode = payload.get("test_mode")
    return auto_allocate_d5_replacements(force=force, test_mode=test_mode)


@router.get("/roster/can-reject/{leave_id}")
@router.get("/replacement/roster/can-reject/{leave_id}")
def check_can_reject(leave_id: str, user=Depends(get_current_user)):
    from crew_legacy.services.replacement_roster_service import can_reject_replacement
    if not ObjectId.is_valid(leave_id):
        raise HTTPException(400, "Invalid leave ID")
    leave = (
        leave_request_collection.find_one({"_id": ObjectId(leave_id)})
        or sports_application_collection.find_one({"_id": ObjectId(leave_id)})
        or training_nomination_history_collection.find_one({"_id": ObjectId(leave_id)})
    )
    if not leave:
        raise HTTPException(404, "Leave or absence record not found")
    can_rej, role_title = can_reject_replacement(user, leave)
    rep_obj = leave.get("replacement") or leave.get("replacementEmployee") or leave.get("actingSICEmployee")
    return {
        "canReject": can_rej,
        "roleTitle": role_title,
        "leaveId": leave_id,
        "replacement": rep_obj,
        "employeeName": leave.get("employeeName"),
        "date": leave.get("date") or leave.get("startDate") or (leave.get("replacementRequiredDates") or [""])[0],
        "assignedDuty": leave.get("assignedDuty") or leave.get("leaveType") or "Shift",
    }


@router.post("/roster/reject/{leave_id}")
@router.post("/replacement/roster/reject/{leave_id}")
def reject_replacement_endpoint(leave_id: str, payload: dict, user=Depends(get_current_user)):
    from crew_legacy.services.replacement_roster_service import reject_replacement_assignment
    comment = str((payload or {}).get("comment") or (payload or {}).get("reason") or "").strip()
    return reject_replacement_assignment(leave_id=leave_id, comment=comment, user=user)


@router.post("/roster/long-duration-policy")
@router.post("/replacement/roster/long-duration-policy")
def set_roster_long_duration_policy(payload: dict, user=Depends(get_current_user)):
    from crew_legacy.services.replacement_roster_service import set_long_duration_policy
    leave_group_id = str(payload.get("leaveGroupId") or "")
    policy = str(payload.get("policy") or "sequential")
    permanent_employee_id = payload.get("permanentEmployeeId")
    if not leave_group_id:
        raise HTTPException(400, "leaveGroupId is required")
    return set_long_duration_policy(
        leave_group_id=leave_group_id,
        policy=policy,
        permanent_employee_id=permanent_employee_id,
    )

@router.post("/roster/cooldown-iterations")
@router.post("/replacement/roster/cooldown-iterations")
def set_denial_cooldown_iterations_endpoint(payload: dict, user=Depends(get_current_user)):
    from crew_legacy.services.replacement_roster_service import set_denial_cooldown_iterations
    iterations = int((payload or {}).get("iterations", 2))
    return set_denial_cooldown_iterations(iterations=iterations, user=user)



def dispatch_replacement_duty_mail(
    employee_id: str,
    duty_date: str,
    assigned_duty: str,
    leave_or_slot: dict = None,
    notification_id: str = None,
    actor_id: str = "SYSTEM",
):
    """
    Dispatches replacement duty email notification via Microsoft Graph API
    and records/updates duty_notification_collection.
    """
    emp_id = str(employee_id or "").strip()
    d_date = str(duty_date or "").strip()
    d_shift = str(assigned_duty or "General").strip()

    if not emp_id or not d_date:
        return {"status": "skipped", "reason": "Missing employeeId or duty_date"}

    replacement_emp = employee_by_id(emp_id)
    if not replacement_emp:
        return {"status": "skipped", "reason": f"Employee {emp_id} not found"}

    # Find existing notification
    notif = None
    if notification_id and ObjectId.is_valid(notification_id):
        notif = duty_notification_collection.find_one({"_id": ObjectId(notification_id)})
    if not notif:
        notif = duty_notification_collection.find_one({
            "employeeId": emp_id,
            "date": d_date,
            "status": {"$ne": "Cancelled"},
        })

    # Resolve context/leave
    leave = None
    if leave_or_slot and isinstance(leave_or_slot, dict):
        leave = leave_or_slot
    if not leave and notif and notif.get("leaveId") and ObjectId.is_valid(notif.get("leaveId")):
        lid = ObjectId(notif["leaveId"])
        leave = (
            leave_request_collection.find_one({"_id": lid})
            or sports_application_collection.find_one({"_id": lid})
            or training_nomination_history_collection.find_one({"_id": lid})
        )
    if not leave:
        daily = employee_daily_collection.find_one({"employeeId": emp_id, "date": d_date})
        rep_for = (daily or {}).get("replacementFor") or {}
        rep_for_id = rep_for.get("employeeId") if isinstance(rep_for, dict) else None
        if rep_for_id:
            leave_emp = employee_by_id(rep_for_id)
            leave = {
                "employeeId": rep_for_id,
                "name": rep_for.get("name") or (leave_emp or {}).get("name") or rep_for_id,
                "groupName": (daily or {}).get("groupName") or (leave_emp or {}).get("groupName") or "",
                "date": d_date,
                "assignedDuty": d_shift,
            }

    if not leave:
        leave = {
            "employeeId": "",
            "name": (notif or {}).get("replacementForName") or "Shift Replacement",
            "groupName": (notif or {}).get("groupName") or "",
            "date": d_date,
            "assignedDuty": d_shift,
        }

    recipients, reporting_officer_ids, sic_ids = replacement_mail_recipients(
        replacement_emp,
        leave,
        d_date,
        leave.get("groupName") or "",
    )

    rep_mail = mail_address(replacement_emp)
    if rep_mail and rep_mail.lower() not in [r.lower() for r in recipients]:
        recipients.insert(0, rep_mail)

    if not recipients:
        return {"status": "skipped", "reason": f"No email address found for employee {emp_id}"}

    leave_emp_doc = employee_by_id(leave.get("employeeId")) if leave.get("employeeId") else {}
    try:
        dt = datetime.strptime(d_date, "%Y-%m-%d")
        display_date = f"{dt.strftime('%d-%b-%Y')}, {dt.strftime('%A')}"
    except Exception:
        display_date = d_date

    rep_desig = replacement_emp.get("designation") or ""
    rep_person = f"{replacement_emp.get('name') or emp_id} ({rep_desig or 'Designation not available'}, Employee ID {replacement_emp.get('userId') or emp_id})"
    leave_person_name = leave.get("name") or leave.get("applicantName") or (leave_emp_doc or {}).get("name") or "Special Assignment"

    mail_values = {
        "replacement_person": rep_person,
        "replacement_name": replacement_emp.get("name"),
        "replacement_designation": rep_desig,
        "replacement_employee_id": replacement_emp.get("userId") or emp_id,
        "shift_name": display_shift_name(d_shift),
        "date": display_date,
        "date_iso": d_date,
        "leave_person": leave_person_name,
        "leave_name": leave_person_name,
        "leave_designation": (leave_emp_doc or {}).get("designation") or "",
        "leave_employee_id": leave.get("employeeId") or "",
        "group_name": leave.get("groupName") or "",
    }

    mail_result = send_replacement_duty_email(recipients, mail_values)

    # Save to notification
    mail_delivery_record = {
        **mail_result,
        "attemptedAt": datetime.utcnow(),
        "reportingOfficerIds": reporting_officer_ids,
        "shiftInChargeIds": sic_ids,
    }
    if notif:
        duty_notification_collection.update_one(
            {"_id": notif["_id"]},
            {"$set": {"mailDelivery": mail_delivery_record, "updatedAt": datetime.utcnow()}}
        )
    else:
        duty_notification_collection.insert_one({
            "employeeId": emp_id,
            "employeeName": replacement_emp.get("name"),
            "assignedBy": actor_id,
            "controllerIds": reporting_officer_ids,
            "leaveId": str(leave.get("_id") or leave.get("leaveId") or ""),
            "date": d_date,
            "groupName": leave.get("groupName") or "",
            "assignedDuty": d_shift,
            "status": "Pending",
            "decision": None,
            "autoAccepted": False,
            "source": "Sequential / Trigger Mail",
            "createdAt": datetime.utcnow(),
            "mailDelivery": mail_delivery_record,
        })

    return {
        "status": mail_result.get("status"),
        "recipientCount": mail_result.get("recipientCount", 0),
        "recipients": recipients,
        "employeeName": replacement_emp.get("name"),
    }


@router.post("/trigger-duty-mail")
@router.post("/notifications/trigger-mail")
@router.post("/replacement/trigger-duty-mail")
def trigger_duty_mail_endpoint(payload: dict, user=Depends(get_current_user)):
    """
    Manually triggers or resends duty notification email to an employee and controlling officers.
    Accepts: { notificationId?: str, employeeId?: str, date?: str, shift?: str }
    """
    payload = payload or {}
    notif_id = payload.get("notificationId")
    emp_id = str(payload.get("employeeId") or "").strip()
    duty_date = str(payload.get("date") or "").strip()
    duty_shift = str(payload.get("shift") or "").strip()
    actor_id = str(user.get("employeeId") or user.get("userId") or "ADMIN")

    if not notif_id and not (emp_id and duty_date):
        raise HTTPException(400, "Provide either 'notificationId' or both 'employeeId' and 'date'.")

    res = dispatch_replacement_duty_mail(
        employee_id=emp_id,
        duty_date=duty_date,
        assigned_duty=duty_shift,
        notification_id=notif_id,
        actor_id=actor_id,
    )
    if res.get("status") == "skipped":
        raise HTTPException(400, res.get("reason", "Email dispatch skipped."))

    return {
        "success": True,
        "message": f"Duty notification email sent to {res.get('employeeName', emp_id)} ({res.get('recipientCount', 0)} recipients).",
        "result": res,
    }


def dispatch_replacement_cancellation_mail(
    employee_id: str = "",
    duty_date: str = "",
    assigned_duty: str = "",
    reason: str = "",
    notification_id: str = None,
    actor_id: str = "ADMIN",
):
    """
    Dispatches cancellation/revocation email to employee and controlling officers,
    and records the delivery status under 'cancellationMailDelivery'.
    """
    from crew_legacy.admin_logic.notification_service import send_replacement_revoked_email

    notif = None
    if notification_id and ObjectId.is_valid(str(notification_id)):
        notif = duty_notification_collection.find_one({"_id": ObjectId(notification_id)})
    if not notif and employee_id and duty_date:
        notif = duty_notification_collection.find_one(
            {"employeeId": employee_id, "date": duty_date},
            sort=[("updatedAt", -1), ("createdAt", -1)],
        )

    emp_id = employee_id or (notif.get("employeeId") if notif else "")
    d_date = duty_date or (notif.get("date") if notif else "")
    d_shift = assigned_duty or (notif.get("assignedDuty") if notif else "")
    c_reason = reason or (notif.get("reason") if notif else "") or f"Duty assignment cancelled/revoked by {actor_id}"

    if not emp_id:
        return {"status": "skipped", "reason": "Employee ID is required for cancellation email."}

    replacement_emp = employee_by_id(emp_id)
    if not replacement_emp:
        return {"status": "skipped", "reason": f"Employee {emp_id} not found."}

    leave = None
    leave_id = notif.get("leaveId") if notif else None
    if leave_id and ObjectId.is_valid(str(leave_id)):
        leave = leave_request_collection.find_one({"_id": ObjectId(leave_id)})

    if not leave and notif:
        leave = {
            "employeeId": "",
            "name": notif.get("applicantName") or notif.get("replacementForName") or "Shift Duty",
            "groupName": notif.get("groupName") or "",
        }
    if not leave:
        leave = {"employeeId": "", "name": "Shift Duty", "groupName": ""}

    recipients, reporting_officer_ids, sic_ids = replacement_mail_recipients(
        replacement_emp,
        leave,
        d_date,
        leave.get("groupName") or "",
    )

    rep_mail = mail_address(replacement_emp)
    if rep_mail and rep_mail.lower() not in [r.lower() for r in recipients]:
        recipients.insert(0, rep_mail)

    if not recipients:
        return {"status": "skipped", "reason": f"No email address found for employee {emp_id} or reporting officers."}

    leave_emp_doc = employee_by_id(leave.get("employeeId")) if leave.get("employeeId") else {}
    try:
        dt = datetime.strptime(d_date, "%Y-%m-%d")
        display_date = f"{dt.strftime('%d-%b-%Y')}, {dt.strftime('%A')}"
    except Exception:
        display_date = d_date

    rep_desig = replacement_emp.get("designation") or ""
    rep_person = f"{replacement_emp.get('name') or emp_id} ({rep_desig or 'Designation not available'}, Employee ID {replacement_emp.get('userId') or emp_id})"
    leave_person_name = leave.get("name") or leave.get("applicantName") or (leave_emp_doc or {}).get("name") or "Shift Duty"

    mail_values = {
        "replacement_person": rep_person,
        "replacement_name": replacement_emp.get("name"),
        "replacement_designation": rep_desig,
        "replacement_employee_id": replacement_emp.get("userId") or emp_id,
        "shift_name": display_shift_name(d_shift or "Shift"),
        "date": display_date,
        "date_iso": d_date,
        "leave_person": leave_person_name,
        "leave_name": leave_person_name,
        "leave_designation": (leave_emp_doc or {}).get("designation") or "",
        "leave_employee_id": leave.get("employeeId") or "",
        "group_name": leave.get("groupName") or "",
        "reason": c_reason,
    }

    try:
        mail_result = send_replacement_revoked_email(recipients, mail_values)
    except Exception as send_err:
        mail_result = {"status": "failed", "error": str(send_err), "recipientCount": len(recipients)}

    cancellation_record = {
        **mail_result,
        "attemptedAt": datetime.utcnow(),
        "reportingOfficerIds": reporting_officer_ids,
        "shiftInChargeIds": sic_ids,
        "recipients": recipients,
        "recipientCount": mail_result.get("recipientCount") or len(recipients),
        "reason": c_reason,
        "triggeredBy": actor_id,
    }

    if notif:
        duty_notification_collection.update_one(
            {"_id": notif["_id"]},
            {
                "$set": {
                    "cancellationMailDelivery": cancellation_record,
                    "mailDelivery": cancellation_record,
                    "updatedAt": datetime.utcnow(),
                }
            },
        )
    else:
        duty_notification_collection.insert_one({
            "employeeId": emp_id,
            "employeeName": replacement_emp.get("name"),
            "assignedBy": actor_id,
            "controllerIds": reporting_officer_ids,
            "leaveId": str(leave.get("_id") or leave.get("leaveId") or ""),
            "date": d_date,
            "groupName": leave.get("groupName") or "",
            "assignedDuty": d_shift or "Shift",
            "status": "Denied",
            "decision": f"Cancelled/Revoked by {actor_id}",
            "reason": c_reason,
            "autoAccepted": False,
            "source": "Trigger Cancellation Mail",
            "createdAt": datetime.utcnow(),
            "cancellationMailDelivery": cancellation_record,
            "mailDelivery": cancellation_record,
        })

    duty_denial_collection.update_many(
        {"employeeId": emp_id, "date": d_date},
        {"$set": {"cancellationMailDelivery": cancellation_record, "mailDelivery": cancellation_record}},
    )

    return {
        "status": mail_result.get("status"),
        "recipientCount": mail_result.get("recipientCount", 0),
        "recipients": recipients,
        "employeeName": replacement_emp.get("name"),
        "error": mail_result.get("error"),
    }


@router.post("/trigger-cancellation-mail")
@router.post("/notifications/trigger-cancellation-mail")
@router.post("/replacement/trigger-cancellation-mail")
def trigger_cancellation_mail_endpoint(payload: dict, user=Depends(get_current_user)):
    """
    Manually triggers or resends duty cancellation/revocation email to an employee and controlling officers.
    Accepts: { notificationId?: str, employeeId?: str, date?: str, shift?: str, reason?: str }
    """
    payload = payload or {}
    notif_id = payload.get("notificationId")
    emp_id = str(payload.get("employeeId") or "").strip()
    duty_date = str(payload.get("date") or "").strip()
    duty_shift = str(payload.get("shift") or "").strip()
    reason = str(payload.get("reason") or "").strip()
    actor_id = str(user.get("employeeId") or user.get("userId") or "ADMIN")

    if not notif_id and not (emp_id and duty_date):
        raise HTTPException(400, "Provide either 'notificationId' or both 'employeeId' and 'date'.")

    res = dispatch_replacement_cancellation_mail(
        employee_id=emp_id,
        duty_date=duty_date,
        assigned_duty=duty_shift,
        reason=reason,
        notification_id=notif_id,
        actor_id=actor_id,
    )
    if res.get("status") == "skipped":
        raise HTTPException(400, res.get("reason", "Cancellation email dispatch skipped."))

    return {
        "success": True,
        "message": f"Cancellation notification email sent for {res.get('employeeName', emp_id)} ({res.get('recipientCount', 0)} recipients).",
        "result": res,
    }


# =====================================================================
# REPLACEMENT DUTY SWAPPING & NOTIFICATIONS
# =====================================================================

def dispatch_replacement_swap_mail(
    employee_id: str,
    new_date: str,
    new_shift: str,
    new_absentee_name: str,
    new_group: str,
    old_date: str,
    old_shift: str,
    old_absentee_name: str,
    swapped_with_name: str,
    reason: str = "Operational duty swap between replacement employees",
    actor_id: str = "ADMIN",
):
    """
    Dispatches swap email notification to the replacement employee and controlling officers,
    recording the delivery status in duty_notification_collection.
    """
    from crew_legacy.admin_logic.notification_service import send_replacement_swapped_email

    emp_id = str(employee_id or "").strip()
    if not emp_id:
        return {"status": "skipped", "reason": "Employee ID is required."}

    replacement_emp = employee_by_id(emp_id)
    if not replacement_emp:
        return {"status": "skipped", "reason": f"Employee {emp_id} not found."}

    fake_leave = {
        "employeeId": "",
        "name": new_absentee_name or "Shift Duty",
        "groupName": new_group or "",
    }
    recipients, reporting_officer_ids, sic_ids = replacement_mail_recipients(
        replacement_emp,
        fake_leave,
        new_date,
        new_group or "",
    )
    rep_mail = mail_address(replacement_emp)
    if rep_mail and rep_mail.lower() not in [r.lower() for r in recipients]:
        recipients.insert(0, rep_mail)

    if not recipients:
        return {"status": "skipped", "reason": f"No email address found for employee {emp_id}."}

    try:
        dt = datetime.strptime(new_date, "%Y-%m-%d")
        display_date = f"{dt.strftime('%d-%b-%Y')}, {dt.strftime('%A')}"
    except Exception:
        display_date = new_date

    try:
        old_dt = datetime.strptime(old_date, "%Y-%m-%d")
        old_display_date = f"{old_dt.strftime('%d-%b-%Y')}, {old_dt.strftime('%A')}"
    except Exception:
        old_display_date = old_date

    rep_desig = replacement_emp.get("designation") or ""
    rep_person = f"{replacement_emp.get('name') or emp_id} ({rep_desig or 'Staff'}, Employee ID {replacement_emp.get('userId') or emp_id})"

    mail_values = {
        "replacement_person": rep_person,
        "replacement_name": replacement_emp.get("name"),
        "replacement_designation": rep_desig,
        "replacement_employee_id": replacement_emp.get("userId") or emp_id,
        "date": f"{display_date} ({new_shift} Shift)",
        "date_iso": new_date,
        "shift_name": new_shift,
        "leave_person": new_absentee_name or "Shift Absence",
        "group_name": new_group or "",
        "old_date": f"{old_display_date} ({old_shift} Shift)",
        "old_shift_name": old_shift,
        "old_leave_person": old_absentee_name or "Shift Absence",
        "swapped_with_person": swapped_with_name or "Replacement Officer",
        "reason": reason,
    }

    try:
        mail_result = send_replacement_swapped_email(recipients, mail_values)
    except Exception as send_err:
        mail_result = {"status": "failed", "error": str(send_err), "recipientCount": len(recipients)}

    swap_record = {
        **mail_result,
        "employeeId": emp_id,
        "employeeName": replacement_emp.get("name"),
        "date": new_date,
        "assignedDuty": new_shift,
        "groupName": new_group,
        "status": "Swapped",
        "action": "ReplacementSwapped",
        "reason": reason,
        "swappedWith": swapped_with_name,
        "previousDuty": {
            "date": old_date,
            "shift": old_shift,
            "leavePerson": old_absentee_name,
        },
        "newDuty": {
            "date": new_date,
            "shift": new_shift,
            "leavePerson": new_absentee_name,
        },
        "recipients": recipients,
        "recipientCount": mail_result.get("recipientCount") or len(recipients),
        "attemptedAt": datetime.utcnow(),
        "triggeredBy": actor_id,
    }

    duty_notification_collection.insert_one(swap_record)
    return mail_result


@router.get("/active-assignments")
@router.get("/replacement/active-assignments")
@router.get("/crew/replacement/active-assignments")
def get_active_replacement_assignments(
    startDate: Optional[str] = Query(None),
    endDate: Optional[str] = Query(None),
    user=Depends(get_authenticated_user),
):
    """
    Returns all active replacement assignments currently deployed across the roster
    within the specified date window (or next 30 days).
    """
    now_str = datetime.utcnow().strftime("%Y-%m-%d")
    s_date = startDate or now_str
    e_date = endDate or (datetime.utcnow() + timedelta(days=30)).strftime("%Y-%m-%d")

    active_list = []
    seen = set()

    # 1. From employee_daily_collection
    dailies = list(employee_daily_collection.find({
        "date": {"$gte": s_date, "$lte": e_date},
        "$or": [{"replacementDuty": True}, {"isActingSIC": True}],
    }).sort("date", 1))

    for d in dailies:
        rep_id = str(d.get("employeeId") or "").strip()
        dt = str(d.get("date") or "").strip()
        shift = str(d.get("assignedDuty") or "Shift").strip()
        key = (rep_id, dt, shift)
        if key in seen:
            continue

        rep_for = d.get("replacementFor") or {}
        active_list.append({
            "id": f"daily_{d['_id']}",
            "source": "daily",
            "date": dt,
            "shift": shift,
            "groupName": str(d.get("groupName") or ""),
            "replacementEmployeeId": rep_id,
            "replacementEmployeeName": str(d.get("name") or rep_id),
            "replacementDesignation": str(d.get("designation") or "Staff"),
            "absenteeId": str(rep_for.get("employeeId") or ""),
            "absenteeName": str(rep_for.get("name") or "Shift Absence"),
            "absenceType": "Duty Replacement" if d.get("replacementDuty") else "Acting SIC",
            "absenceId": str(d.get("leaveRequestId") or ""),
            "isSIC": bool(d.get("isSIC")),
            "isActingSIC": bool(d.get("isActingSIC")),
        })
        seen.add(key)

    # 2. From leave_request_collection
    leaves = list(leave_request_collection.find({
        "date": {"$gte": s_date, "$lte": e_date},
        "$or": [
            {"replacementAssigned": True},
            {"replacement": {"$ne": None}},
            {"replacementEmployee": {"$ne": None}},
        ]
    }).sort("date", 1))

    for l in leaves:
        rep = l.get("replacement") or l.get("replacementEmployee") or {}
        rep_id = str(rep.get("employeeId") or "").strip()
        dt = str(l.get("date") or "").strip()
        shift = str(rep.get("assignedDuty") or l.get("assignedDuty") or "Shift").strip()
        key = (rep_id, dt, shift)
        if rep_id and key not in seen:
            active_list.append({
                "id": f"leave_{l['_id']}_{dt}",
                "source": "leave",
                "date": dt,
                "shift": shift,
                "groupName": str(l.get("groupName") or ""),
                "replacementEmployeeId": rep_id,
                "replacementEmployeeName": str(rep.get("name") or rep_id),
                "replacementDesignation": str(rep.get("designation") or "Staff"),
                "absenteeId": str(l.get("employeeId") or ""),
                "absenteeName": str(l.get("name") or l.get("employeeName") or ""),
                "absenceType": str(l.get("leaveType") or "Leave"),
                "absenceId": str(l["_id"]),
                "isSIC": bool(l.get("isSIC")),
                "isActingSIC": bool(l.get("actingSIC")),
            })
            seen.add(key)

    return {"activeAssignments": active_list, "count": len(active_list)}


@router.post("/swap")
@router.post("/replacement/swap")
@router.post("/crew/replacement/swap")
def execute_replacement_swap(
    payload: dict,
    user=Depends(get_authenticated_user),
):
    """
    Executes a bidirectional swap between two active replacement assignments.
    Updates absence documents, daily roster duties, compensatory offs, and sends
    email notifications to both officers.
    """
    assignment_a = payload.get("assignmentA") or {}
    assignment_b = payload.get("assignmentB") or {}
    reason = str(payload.get("reason") or "Operational duty swap between replacement employees").strip()
    send_email_flag = bool(payload.get("sendEmail", True))
    actor = str(user.get("employeeId") or user.get("userId") or "ADMIN").strip()

    emp_a_id = str(assignment_a.get("replacementEmployeeId") or "").strip()
    emp_b_id = str(assignment_b.get("replacementEmployeeId") or "").strip()
    date_a = str(assignment_a.get("date") or "").strip()
    date_b = str(assignment_b.get("date") or "").strip()
    shift_a = str(assignment_a.get("shift") or "").strip()
    shift_b = str(assignment_b.get("shift") or "").strip()

    if not emp_a_id or not emp_b_id:
        raise HTTPException(400, "Both replacement employees must be selected.")
    if emp_a_id == emp_b_id:
        raise HTTPException(400, "Cannot swap an employee with themselves. Select two different replacement employees.")
    if not date_a or not date_b or not shift_a or not shift_b:
        raise HTTPException(400, "Dates and shifts for both assignments are required.")

    # Validate night shift gender constraint
    emp_a_doc = employee_by_id(emp_a_id) or {}
    emp_b_doc = employee_by_id(emp_b_id) or {}

    gender_a = str(emp_a_doc.get("gender") or "male").strip().lower()
    gender_b = str(emp_b_doc.get("gender") or "male").strip().lower()

    if shift_b.lower() in ["night", "n", "n1", "n2"] and gender_a in ["female", "f"]:
        raise HTTPException(400, f"Female employees cannot be deployed for Night Shift duty ({emp_a_doc.get('name')}).")
    if shift_a.lower() in ["night", "n", "n1", "n2"] and gender_b in ["female", "f"]:
        raise HTTPException(400, f"Female employees cannot be deployed for Night Shift duty ({emp_b_doc.get('name')}).")

    name_a = str(emp_a_doc.get("name") or assignment_a.get("replacementEmployeeName") or emp_a_id)
    desig_a = str(emp_a_doc.get("designation") or assignment_a.get("replacementDesignation") or "Staff")
    name_b = str(emp_b_doc.get("name") or assignment_b.get("replacementEmployeeName") or emp_b_id)
    desig_b = str(emp_b_doc.get("designation") or assignment_b.get("replacementDesignation") or "Staff")

    absentee_a_id = str(assignment_a.get("absenteeId") or "").strip()
    absentee_a_name = str(assignment_a.get("absenteeName") or "").strip()
    absentee_b_id = str(assignment_b.get("absenteeId") or "").strip()
    absentee_b_name = str(assignment_b.get("absenteeName") or "").strip()
    group_a = str(assignment_a.get("groupName") or "").strip()
    group_b = str(assignment_b.get("groupName") or "").strip()

    now = datetime.utcnow()

    # Helper: update leave_request_collection.replacement (+ actingSIC) by ObjectId OR absentee+date fallback
    def _update_leave_on_swap(abs_id, absentee_id, dt_str, shift_str, old_emp_id, new_emp_id, new_name, new_desig, is_acting_sic):
        leave_doc = None
        if abs_id and ObjectId.is_valid(str(abs_id)):
            leave_doc = leave_request_collection.find_one({"_id": ObjectId(str(abs_id))})
        if not leave_doc and absentee_id and dt_str:
            leave_doc = leave_request_collection.find_one({
                "employeeId": absentee_id,
                "date": dt_str,
                "finalStatus": {"$ne": "Cancelled"},
            })
        if not leave_doc:
            return
        set_fields = {
            "replacement": {
                "employeeId": new_emp_id,
                "name": new_name,
                "designation": new_desig,
                "assignedDuty": shift_str,
                "assignedOn": now,
                "mode": "double",
                "swappedFrom": old_emp_id,
            },
            "replacementAssigned": True,
            "updatedOn": now,
        }
        cur_acting = leave_doc.get("actingSIC")
        if isinstance(cur_acting, dict) and (
            str(cur_acting.get("employeeId") or "") == str(old_emp_id) or is_acting_sic
        ):
            set_fields["actingSIC"] = {
                **cur_acting,
                "employeeId": new_emp_id,
                "name": new_name,
                "designation": new_desig,
                "date": dt_str or cur_acting.get("date"),
                "shift": shift_str or cur_acting.get("shift"),
                "assignedOn": now,
                "swappedFrom": old_emp_id,
            }
        leave_request_collection.update_one({"_id": leave_doc["_id"]}, {"$set": set_fields})

    # --- 1. Update Absence A (Leave / Sports / Training) to point to Employee B ---
    abs_id_a = assignment_a.get("absenceId")
    _update_leave_on_swap(
        abs_id_a, absentee_a_id, date_a, shift_a,
        emp_a_id, emp_b_id, name_b, desig_b,
        bool(assignment_a.get("isActingSIC")),
    )
    if abs_id_a and ObjectId.is_valid(str(abs_id_a)):
        obj_a = ObjectId(str(abs_id_a))
        # Try sports
        sports_application_collection.update_one(
            {"_id": obj_a},
            {"$set": {
                "replacementEmployee": {"employeeId": emp_b_id, "name": name_b, "designation": desig_b},
                "updatedOn": now,
            }}
        )
        # Try training
        training_nomination_history_collection.update_one(
            {"_id": obj_a},
            {"$set": {
                "replacementEmployee": {"employeeId": emp_b_id, "name": name_b, "designation": desig_b},
                "updatedOn": now,
            }}
        )

    # --- 2. Update Absence B (Leave / Sports / Training) to point to Employee A ---
    abs_id_b = assignment_b.get("absenceId")
    _update_leave_on_swap(
        abs_id_b, absentee_b_id, date_b, shift_b,
        emp_b_id, emp_a_id, name_a, desig_a,
        bool(assignment_b.get("isActingSIC")),
    )
    if abs_id_b and ObjectId.is_valid(str(abs_id_b)):
        obj_b = ObjectId(str(abs_id_b))
        # Try sports
        sports_application_collection.update_one(
            {"_id": obj_b},
            {"$set": {
                "replacementEmployee": {"employeeId": emp_a_id, "name": name_a, "designation": desig_a},
                "updatedOn": now,
            }}
        )
        # Try training
        training_nomination_history_collection.update_one(
            {"_id": obj_b},
            {"$set": {
                "replacementEmployee": {"employeeId": emp_a_id, "name": name_a, "designation": desig_a},
                "updatedOn": now,
            }}
        )

    # --- 3. Update Absentee Daily Records ---
    if absentee_a_id and date_a:
        employee_daily_collection.update_one(
            {"employeeId": absentee_a_id, "date": date_a},
            {"$set": {
                "replacementEmployee": {"employeeId": emp_b_id, "name": name_b, "designation": desig_b},
                "updatedOn": now,
            }}
        )
    if absentee_b_id and date_b:
        employee_daily_collection.update_one(
            {"employeeId": absentee_b_id, "date": date_b},
            {"$set": {
                "replacementEmployee": {"employeeId": emp_a_id, "name": name_a, "designation": desig_a},
                "updatedOn": now,
            }}
        )

    # --- 4. Update Replacement Daily Records ---
    if date_a == date_b:
        # Same date swap: trade shifts and replacement targets
        employee_daily_collection.update_one(
            {"employeeId": emp_a_id, "date": date_a},
            {"$set": {
                "assignedDuty": shift_b,
                "groupName": group_b,
                "replacementDuty": True,
                "replacementFor": {"employeeId": absentee_b_id, "name": absentee_b_name},
                "isActingSIC": bool(assignment_b.get("isActingSIC")),
                "lastDutySwitch": {
                    "reason": f"Replacement swap: switched to {shift_b} shift (replacing {absentee_b_name}) with {name_b}. {reason}",
                    "changedBy": actor,
                    "changedOn": now,
                },
                "updatedOn": now,
            }}
        )
        employee_daily_collection.update_one(
            {"employeeId": emp_b_id, "date": date_b},
            {"$set": {
                "assignedDuty": shift_a,
                "groupName": group_a,
                "replacementDuty": True,
                "replacementFor": {"employeeId": absentee_a_id, "name": absentee_a_name},
                "isActingSIC": bool(assignment_a.get("isActingSIC")),
                "lastDutySwitch": {
                    "reason": f"Replacement swap: switched to {shift_a} shift (replacing {absentee_a_name}) with {name_a}. {reason}",
                    "changedBy": actor,
                    "changedOn": now,
                },
                "updatedOn": now,
            }}
        )
    else:
        # Cross-date swap:
        # A) Relieve Employee A on Date A & assign on Date B
        daily_a_old = employee_daily_collection.find_one({"employeeId": emp_a_id, "date": date_a}) or {}
        if daily_a_old.get("replacementCreatedDaily") and not (daily_a_old.get("previousAssignment") or {}).get("assignedDuty"):
            employee_daily_collection.delete_one({"_id": daily_a_old["_id"]})
        else:
            prev_duty = (daily_a_old.get("previousAssignment") or {}).get("assignedDuty") or "OFF"
            prev_grp = (daily_a_old.get("previousAssignment") or {}).get("groupName") or "Other Employees"
            employee_daily_collection.update_one(
                {"employeeId": emp_a_id, "date": date_a},
                {"$set": {
                    "assignedDuty": prev_duty,
                    "groupName": prev_grp,
                    "replacementDuty": False,
                    "replacementFor": None,
                    "isActingSIC": False,
                    "updatedOn": now,
                }}
            )

        employee_daily_collection.update_one(
            {"employeeId": emp_a_id, "date": date_b},
            {
                "$set": {
                    "employeeId": emp_a_id,
                    "name": name_a,
                    "designation": desig_a,
                    "date": date_b,
                    "assignedDuty": shift_b,
                    "groupName": group_b,
                    "replacementDuty": True,
                    "replacementMode": "double",
                    "replacementFor": {"employeeId": absentee_b_id, "name": absentee_b_name},
                    "isActingSIC": bool(assignment_b.get("isActingSIC")),
                    "lastDutySwitch": {
                        "reason": f"Replacement swap with {name_b}: moved from {date_a} ({shift_a}) to {date_b} ({shift_b}). {reason}",
                        "changedBy": actor,
                        "changedOn": now,
                    },
                    "updatedOn": now,
                },
                "$setOnInsert": {
                    "year": int(date_b[:4]),
                    "month": int(date_b[5:7]),
                    "createdOn": now,
                    "replacementCreatedDaily": True,
                }
            },
            upsert=True
        )

        # B) Relieve Employee B on Date B & assign on Date A
        daily_b_old = employee_daily_collection.find_one({"employeeId": emp_b_id, "date": date_b}) or {}
        if daily_b_old.get("replacementCreatedDaily") and not (daily_b_old.get("previousAssignment") or {}).get("assignedDuty"):
            employee_daily_collection.delete_one({"_id": daily_b_old["_id"]})
        else:
            prev_duty = (daily_b_old.get("previousAssignment") or {}).get("assignedDuty") or "OFF"
            prev_grp = (daily_b_old.get("previousAssignment") or {}).get("groupName") or "Other Employees"
            employee_daily_collection.update_one(
                {"employeeId": emp_b_id, "date": date_b},
                {"$set": {
                    "assignedDuty": prev_duty,
                    "groupName": prev_grp,
                    "replacementDuty": False,
                    "replacementFor": None,
                    "isActingSIC": False,
                    "updatedOn": now,
                }}
            )

        employee_daily_collection.update_one(
            {"employeeId": emp_b_id, "date": date_a},
            {
                "$set": {
                    "employeeId": emp_b_id,
                    "name": name_b,
                    "designation": desig_b,
                    "date": date_a,
                    "assignedDuty": shift_a,
                    "groupName": group_a,
                    "replacementDuty": True,
                    "replacementMode": "double",
                    "replacementFor": {"employeeId": absentee_a_id, "name": absentee_a_name},
                    "isActingSIC": bool(assignment_a.get("isActingSIC")),
                    "lastDutySwitch": {
                        "reason": f"Replacement swap with {name_a}: moved from {date_b} ({shift_b}) to {date_a} ({shift_a}). {reason}",
                        "changedBy": actor,
                        "changedOn": now,
                    },
                    "updatedOn": now,
                },
                "$setOnInsert": {
                    "year": int(date_a[:4]),
                    "month": int(date_a[5:7]),
                    "createdOn": now,
                    "replacementCreatedDaily": True,
                }
            },
            upsert=True
        )

        # C) Update compensatory off earnedDate if applicable
        compensatory_off_collection.update_many(
            {"employeeId": emp_a_id, "earnedDate": date_a, "status": "Available"},
            {"$set": {"earnedDate": date_b, "reason": f"Replacement duty on {date_b} (swapped from {date_a})", "updatedOn": now}}
        )
        compensatory_off_collection.update_many(
            {"employeeId": emp_b_id, "earnedDate": date_b, "status": "Available"},
            {"$set": {"earnedDate": date_a, "reason": f"Replacement duty on {date_a} (swapped from {date_b})", "updatedOn": now}}
        )

    # --- 5. Mail Provisions ---
    mail_result_a = {"status": "skipped", "reason": "Email dispatch not requested"}
    mail_result_b = {"status": "skipped", "reason": "Email dispatch not requested"}

    if send_email_flag:
        mail_result_a = dispatch_replacement_swap_mail(
            employee_id=emp_a_id,
            new_date=date_b,
            new_shift=shift_b,
            new_absentee_name=absentee_b_name,
            new_group=group_b,
            old_date=date_a,
            old_shift=shift_a,
            old_absentee_name=absentee_a_name,
            swapped_with_name=name_b,
            reason=reason,
            actor_id=actor,
        )
        mail_result_b = dispatch_replacement_swap_mail(
            employee_id=emp_b_id,
            new_date=date_a,
            new_shift=shift_a,
            new_absentee_name=absentee_a_name,
            new_group=group_a,
            old_date=date_b,
            old_shift=shift_b,
            old_absentee_name=absentee_b_name,
            swapped_with_name=name_a,
            reason=reason,
            actor_id=actor,
        )

    # --- 6. Record Audit in duty_switch_collection ---
    swap_audit = {
        "switchType": "ReplacementSwap",
        "date": date_a,
        "secondDate": date_b,
        "employeeA": {"employeeId": emp_a_id, "name": name_a, "designation": desig_a},
        "employeeB": {"employeeId": emp_b_id, "name": name_b, "designation": desig_b},
        "assignmentA": assignment_a,
        "assignmentB": assignment_b,
        "newAssignmentForA": {
            "date": date_b,
            "shift": shift_b,
            "groupName": group_b,
            "replaced": absentee_b_name,
        },
        "newAssignmentForB": {
            "date": date_a,
            "shift": shift_a,
            "groupName": group_a,
            "replaced": absentee_a_name,
        },
        "reason": reason,
        "changedBy": actor,
        "changedOn": now,
        "mailDelivery": {
            "employeeA": mail_result_a,
            "employeeB": mail_result_b,
        },
    }
    duty_switch_collection.insert_one(swap_audit)

    return {
        "success": True,
        "message": f"Successfully swapped replacement duties between {name_a} and {name_b}.",
        "swapped": {
            "employeeA": {
                "name": name_a,
                "newDate": date_b,
                "newShift": shift_b,
                "replaced": absentee_b_name,
                "mail": mail_result_a,
            },
            "employeeB": {
                "name": name_b,
                "newDate": date_a,
                "newShift": shift_a,
                "replaced": absentee_a_name,
                "mail": mail_result_b,
            },
        },
    }


@router.get("/swap/history")
@router.get("/replacement/swap/history")
@router.get("/crew/replacement/swap/history")
def get_replacement_swap_history(
    limit: int = Query(50, ge=1, le=200),
    user=Depends(get_authenticated_user),
):
    """
    Returns the audit history of all replacement swaps.
    """
    swaps = list(duty_switch_collection.find(
        {"switchType": "ReplacementSwap"}
    ).sort("changedOn", -1).limit(limit))

    formatted = []
    for s in swaps:
        formatted.append({
            "id": str(s["_id"]),
            "date": s.get("date"),
            "secondDate": s.get("secondDate"),
            "employeeA": s.get("employeeA"),
            "employeeB": s.get("employeeB"),
            "newAssignmentForA": s.get("newAssignmentForA"),
            "newAssignmentForB": s.get("newAssignmentForB"),
            "reason": s.get("reason"),
            "changedBy": s.get("changedBy"),
            "changedOn": s.get("changedOn").isoformat() if hasattr(s.get("changedOn"), "isoformat") else str(s.get("changedOn")),
            "mailDelivery": s.get("mailDelivery"),
        })

    return {"swaps": formatted, "count": len(formatted)}


@router.post("/swap/resend-mail")
@router.post("/replacement/swap/resend-mail")
@router.post("/crew/replacement/swap/resend-mail")
def resend_swap_mail(
    payload: dict,
    user=Depends(get_authenticated_user),
):
    """
    Resends swap notification email for a specific employee involved in a swap.
    """
    actor = str(user.get("employeeId") or user.get("userId") or "ADMIN").strip()
    emp_id = str(payload.get("employeeId") or "").strip()
    new_date = str(payload.get("newDate") or payload.get("date") or "").strip()
    new_shift = str(payload.get("newShift") or payload.get("shift") or "Shift").strip()
    new_absentee_name = str(payload.get("newAbsenteeName") or payload.get("leavePerson") or "").strip()
    new_group = str(payload.get("newGroup") or payload.get("groupName") or "").strip()
    old_date = str(payload.get("oldDate") or "").strip()
    old_shift = str(payload.get("oldShift") or "").strip()
    old_absentee_name = str(payload.get("oldAbsenteeName") or "").strip()
    swapped_with_name = str(payload.get("swappedWithName") or "").strip()
    reason = str(payload.get("reason") or "Operational replacement swap").strip()

    if not emp_id or not new_date:
        raise HTTPException(400, "employeeId and newDate are required to resend swap mail.")

    res = dispatch_replacement_swap_mail(
        employee_id=emp_id,
        new_date=new_date,
        new_shift=new_shift,
        new_absentee_name=new_absentee_name,
        new_group=new_group,
        old_date=old_date,
        old_shift=old_shift,
        old_absentee_name=old_absentee_name,
        swapped_with_name=swapped_with_name,
        reason=reason,
        actor_id=actor,
    )

    return {
        "success": res.get("status") == "sent",
        "result": res,
        "message": f"Swap mail {res.get('status')} to {emp_id} ({res.get('recipientCount', 0)} recipients).",
    }



# =========================================================

# HALF-DUTY DECLARATION FOR NIGHT REPLACEMENT (RULES 3 & 4)
# =========================================================
@router.get("/half-duty-eligible")
def list_half_duty_eligible_duties(user=Depends(get_authenticated_user)):
    emp_id = clean_id(user.get("userId") or user.get("employeeId"))
    if not emp_id:
        return []

    records = list(employee_daily_collection.find({
        "employeeId": employee_id_filter(emp_id),
        "$or": [
            {"replacementDuty": True},
            {"replacementFor": {"$exists": True}},
            {"isReplacement": True},
        ],
    }).sort("date", -1))

    items = []
    for rec in records:
        d_str = str(rec.get("date") or "").strip()
        duty = str(rec.get("assignedDuty") or "").strip()
        if not d_str or normalized_duty(duty) not in NIGHT_DUTIES:
            continue
        try:
            weekday = datetime.strptime(d_str, "%Y-%m-%d").strftime("%A")
        except ValueError:
            continue
        is_fri = weekday == "Friday"
        is_before_hol = is_day_before_holiday(d_str)
        if not (is_fri or is_before_hol):
            continue

        co = compensatory_off_collection.find_one({
            "employeeId": employee_id_filter(emp_id),
            "earnedDate": d_str,
            "status": {"$in": ["Available", "Reserved", "Used"]},
        })
        items.append({
            "date": d_str,
            "weekday": weekday,
            "assignedDuty": duty,
            "ruleType": "Friday Night" if is_fri else "Day Before Holiday Night",
            "halfDutyDeclared": bool(rec.get("halfDuty", False)),
            "halfDutyDeclaredOn": rec.get("halfDutyDeclaredOn").isoformat() if rec.get("halfDutyDeclaredOn") else None,
            "halfDutyRemarks": rec.get("halfDutyRemarks") or "",
            "compOffGranted": bool(co),
            "compOffStatus": co.get("status") if co else None,
            "replacementFor": (rec.get("replacementFor") or {}).get("name") or "",
        })
    return items


@router.post("/half-duty-declaration")
def submit_half_duty_declaration(payload: dict, user=Depends(get_authenticated_user)):
    emp_id = clean_id(user.get("userId") or user.get("employeeId"))
    if not emp_id:
        raise HTTPException(401, "Authenticated employee is required")

    duty_date = str(payload.get("date") or "").strip()
    remarks = str(payload.get("remarks") or "").strip()
    willing = bool(payload.get("willing", True))
    if not duty_date:
        raise HTTPException(400, "date is required")
    if not willing:
        raise HTTPException(400, "Confirmation of willingness to perform half duty is required")

    rec = employee_daily_collection.find_one({
        "employeeId": employee_id_filter(emp_id),
        "date": duty_date,
        "$or": [
            {"replacementDuty": True},
            {"replacementFor": {"$exists": True}},
            {"isReplacement": True},
        ],
    })
    if not rec:
        raise HTTPException(404, "No replacement Night duty found for this date")

    assigned_duty = str(rec.get("assignedDuty") or "").strip()
    if normalized_duty(assigned_duty) not in NIGHT_DUTIES:
        raise HTTPException(400, "Half-duty declaration applies only to Night replacement duties")

    weekday = datetime.strptime(duty_date, "%Y-%m-%d").strftime("%A")
    if weekday != "Friday" and not is_day_before_holiday(duty_date):
        raise HTTPException(400, "Half-duty declaration applies only to Friday Night or Day Before Holiday Night duties")

    now = datetime.utcnow()
    employee_daily_collection.update_one(
        {"_id": rec["_id"]},
        {"$set": {
            "halfDuty": True,
            "halfDutyDeclaredOn": now,
            "halfDutyRemarks": remarks or "Willing to perform half duty",
            "updatedOn": now,
        }},
    )

    eligible, reason = evaluate_replacement_comp_off(
        employee_id=emp_id,
        duty_date=duty_date,
        assigned_duty=assigned_duty,
        previous_duty=(rec.get("replacementOriginal") or {}).get("assignedDuty"),
        half_duty=True,
    )
    comp_off_id = None
    if eligible:
        existing = compensatory_off_collection.find_one({
            "employeeId": employee_id_filter(emp_id),
            "earnedDate": duty_date,
            "status": {"$in": ["Available", "Reserved", "Used"]},
        })
        if existing:
            comp_off_id = str(existing["_id"])
        else:
            emp = employee_by_id(emp_id) or {}
            inserted = compensatory_off_collection.insert_one({
                "employeeId": emp_id,
                "employeeName": emp.get("name") or rec.get("name"),
                "designation": emp.get("designation") or rec.get("designation"),
                "earnedDate": duty_date,
                "expiryDate": calculate_expiry(duty_date),
                "status": "Available",
                "reason": reason,
                "dutyType": str(emp.get("dutyType") or "Replacement").lower(),
                "reference": {
                    "type": "Replacement",
                    "assignedDuty": assigned_duty,
                    "halfDutyDeclared": True,
                },
                "createdOn": now,
            })
            comp_off_id = str(inserted.inserted_id)

    return {
        "message": "Half-duty declaration recorded and C-OFF granted" if comp_off_id else "Half-duty declaration recorded",
        "date": duty_date,
        "compOffGranted": bool(comp_off_id),
        "compOffId": comp_off_id,
    }


# -------------------------------------------------------------
# Admin Sequential Pool Period Exclusions (with Mail / PDF / Image Proof)
# -------------------------------------------------------------
_POOL_EXCLUSION_UPLOAD_DIR = (Path(__file__).resolve().parent.parent.parent / "uploads" / "sequential_exclusion_proofs").resolve()
_ALLOWED_EXCLUSION_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".pdf", ".eml", ".msg"}
_MAX_EXCLUSION_BYTES = 10 * 1024 * 1024


def _is_pool_admin(user: dict) -> bool:
    role_lower = str((user or {}).get("role") or "").strip().lower()
    emp_id = str((user or {}).get("employeeId") or (user or {}).get("userId") or "").strip()
    return bool((user or {}).get("isAdmin") or role_lower == "admin" or emp_id == "50041")


@router.get("/pool-exclusions")
@router.get("/replacement/pool-exclusions")
def list_sequential_pool_exclusions(user=Depends(get_authenticated_user)):
    if not _is_pool_admin(user):
        raise HTTPException(403, "Only administrators can manage sequential pool exclusions.")

    from crew_legacy.database.database_mongo import sequential_pool_exclusions_collection
    from crew_legacy.services.replacement_roster_service import get_replacement_roster_config

    cfg = get_replacement_roster_config()
    pool_members = []
    seen_ids = set()
    for pool_label, pool_list in [("SIC Pool", cfg.get("sicPool") or []), ("Shift Engineer Pool", cfg.get("shiftEngineerPool") or [])]:
        for m in pool_list:
            eid = str(m.get("employeeId") or "").strip()
            if not eid or eid in seen_ids:
                continue
            seen_ids.add(eid)
            pool_members.append({
                "employeeId": eid,
                "name": m.get("name") or eid,
                "department": m.get("department") or "-",
                "designation": m.get("designation") or "-",
                "pool": pool_label,
            })

    # Include any active employees not yet in pool_members so admin can exclude anyone
    for emp in employee_collection.find({"$or": [{"isActive": {"$exists": False}}, {"isActive": True}]}, {"_id": 0, "userId": 1, "name": 1, "department": 1, "designation": 1}):
        eid = str(emp.get("userId") or "").strip()
        if not eid or eid in seen_ids:
            continue
        seen_ids.add(eid)
        pool_members.append({
            "employeeId": eid,
            "name": emp.get("name") or eid,
            "department": emp.get("department") or "-",
            "designation": emp.get("designation") or "-",
            "pool": "General / Staff",
        })
    pool_members.sort(key=lambda x: (0 if x["pool"] != "General / Staff" else 1, x["name"]))

    rows = []
    for doc in sequential_pool_exclusions_collection.find({}).sort([("active", -1), ("startDate", -1), ("createdAt", -1)]):
        proof = doc.get("proofFile")
        rows.append({
            "id": str(doc["_id"]),
            "employeeId": doc.get("employeeId"),
            "employeeName": doc.get("employeeName"),
            "department": doc.get("department"),
            "designation": doc.get("designation"),
            "startDate": doc.get("startDate"),
            "endDate": doc.get("endDate"),
            "reason": doc.get("reason"),
            "active": bool(doc.get("active", True)),
            "createdBy": doc.get("createdBy"),
            "createdByName": doc.get("createdByName"),
            "createdAt": doc.get("createdAt").strftime("%Y-%m-%d %H:%M:%S") if isinstance(doc.get("createdAt"), datetime) else str(doc.get("createdAt") or ""),
            "revokedBy": doc.get("revokedBy"),
            "proofFile": {
                "name": proof.get("name"),
                "contentType": proof.get("contentType"),
                "size": proof.get("size"),
                "isImage": bool(proof.get("isImage")),
                "downloadUrl": f"/api/crew/replacement/pool-exclusions/proof/{doc['_id']}",
            } if proof else None,
        })

    return {"exclusions": rows, "employees": pool_members}


@router.post("/pool-exclusions")
@router.post("/replacement/pool-exclusions")
async def create_sequential_pool_exclusion(
    employeeIds: str = Form(...),
    startDate: str = Form(...),
    endDate: str = Form(...),
    reason: str = Form(""),
    file: UploadFile = File(None),
    user=Depends(get_authenticated_user),
):
    if not _is_pool_admin(user):
        raise HTTPException(403, "Only administrators can create sequential pool exclusions.")

    from crew_legacy.database.database_mongo import sequential_pool_exclusions_collection
    from crew_legacy.services.replacement_roster_service import recalculate_sequential_pointers

    s_date = str(startDate or "").strip()[:10]
    e_date = str(endDate or "").strip()[:10]
    if not s_date or not e_date or e_date < s_date:
        raise HTTPException(400, "Valid From and To dates are required (End Date >= Start Date).")

    id_list = [x.strip() for x in str(employeeIds or "").split(",") if x.strip()]
    if not id_list:
        raise HTTPException(400, "Select at least one employee to exclude.")

    reason_clean = str(reason or "").strip() or "Excluded by Admin based on departmental mail"

    proof_meta = None
    if file and file.filename:
        orig_name = Path(file.filename).name
        ext = os.path.splitext(orig_name)[1].lower()
        if ext not in _ALLOWED_EXCLUSION_EXTS:
            raise HTTPException(400, "Only Image (.png, .jpg, .jpeg, .webp), PDF (.pdf), or Mail (.eml, .msg) files are allowed.")
        content = await file.read()
        if len(content) > _MAX_EXCLUSION_BYTES:
            raise HTTPException(400, "Uploaded file exceeds 10 MB limit.")
        _POOL_EXCLUSION_UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
        safe_stem = re.sub(r"[^A-Za-z0-9._ -]+", "_", Path(orig_name).stem).strip(" .") or "dept_mail"
        stored_name = f"{uuid.uuid4().hex}_{safe_stem}{ext}"
        dest = (_POOL_EXCLUSION_UPLOAD_DIR / stored_name).resolve()
        if dest.parent != _POOL_EXCLUSION_UPLOAD_DIR:
            raise HTTPException(400, "Invalid filename.")
        dest.write_bytes(content)
        proof_meta = {
            "name": orig_name,
            "storedName": stored_name,
            "contentType": file.content_type or ("application/pdf" if ext == ".pdf" else "application/octet-stream"),
            "extension": ext,
            "size": len(content),
            "isImage": ext in {".png", ".jpg", ".jpeg", ".webp"},
        }

    actor_id = str(user.get("employeeId") or user.get("userId") or "ADMIN").strip()
    actor_name = str(user.get("name") or actor_id).strip()
    now_utc = datetime.utcnow()

    created_ids = []
    for eid in id_list:
        emp_doc = employee_collection.find_one({"$or": [{"userId": eid}, {"employeeId": eid}]}) or {}
        doc = {
            "employeeId": eid,
            "employeeName": emp_doc.get("name") or eid,
            "department": emp_doc.get("department") or "-",
            "designation": emp_doc.get("designation") or "-",
            "startDate": s_date,
            "endDate": e_date,
            "reason": reason_clean,
            "proofFile": proof_meta,
            "active": True,
            "createdBy": actor_id,
            "createdByName": actor_name,
            "createdAt": now_utc,
        }
        ins = sequential_pool_exclusions_collection.insert_one(doc)
        created_ids.append(str(ins.inserted_id))

    try:
        recalculate_sequential_pointers()
    except Exception:
        pass

    return {
        "success": True,
        "createdCount": len(created_ids),
        "ids": created_ids,
        "message": f"Excluded {len(created_ids)} employee(s) from sequential pool ({s_date} to {e_date}).",
    }


@router.delete("/pool-exclusions/{exclusion_id}")
@router.delete("/replacement/pool-exclusions/{exclusion_id}")
def revoke_sequential_pool_exclusion(exclusion_id: str, user=Depends(get_authenticated_user)):
    if not _is_pool_admin(user):
        raise HTTPException(403, "Only administrators can revoke sequential pool exclusions.")
    if not ObjectId.is_valid(exclusion_id):
        raise HTTPException(400, "Invalid exclusion ID")

    from crew_legacy.database.database_mongo import sequential_pool_exclusions_collection
    from crew_legacy.services.replacement_roster_service import recalculate_sequential_pointers

    actor_id = str(user.get("employeeId") or user.get("userId") or "ADMIN").strip()
    res = sequential_pool_exclusions_collection.update_one(
        {"_id": ObjectId(exclusion_id)},
        {"$set": {"active": False, "revokedBy": actor_id, "revokedAt": datetime.utcnow()}},
    )
    if res.matched_count == 0:
        raise HTTPException(404, "Exclusion record not found")

    try:
        recalculate_sequential_pointers()
    except Exception:
        pass

    return {"success": True, "message": "Sequential pool exclusion revoked."}


@router.get("/pool-exclusions/proof/{exclusion_id}")
@router.get("/replacement/pool-exclusions/proof/{exclusion_id}")
def get_sequential_pool_exclusion_proof(exclusion_id: str, user=Depends(get_authenticated_user)):
    from fastapi.responses import FileResponse
    from crew_legacy.database.database_mongo import sequential_pool_exclusions_collection

    if not ObjectId.is_valid(exclusion_id):
        raise HTTPException(400, "Invalid exclusion ID")
    doc = sequential_pool_exclusions_collection.find_one({"_id": ObjectId(exclusion_id)})
    if not doc or not doc.get("proofFile"):
        raise HTTPException(404, "Supporting proof not found")
    proof = doc["proofFile"]
    stored = str(proof.get("storedName") or "")
    candidate = (_POOL_EXCLUSION_UPLOAD_DIR / stored).resolve()
    if candidate.parent != _POOL_EXCLUSION_UPLOAD_DIR or not candidate.is_file():
        raise HTTPException(404, "Supporting file is unavailable on disk")
    safe_name = re.sub(r"[^A-Za-z0-9._ -]+", "_", str(proof.get("name") or "proof")).strip() or "proof"
    return FileResponse(
        path=str(candidate),
        media_type=proof.get("contentType") or "application/octet-stream",
        filename=safe_name,
        content_disposition_type="inline",
    )
