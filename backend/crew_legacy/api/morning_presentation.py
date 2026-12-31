import calendar
import html
import re
from datetime import date, datetime, timedelta
from zoneinfo import ZoneInfo

from bson import ObjectId
from fastapi import APIRouter, Depends, HTTPException

from crew_legacy.admin_logic.auth_utils import get_authenticated_user, require_page_write
from crew_legacy.admin_logic.notification_service import (
    replacement_mail_settings,
    send_email,
)
from crew_legacy.database.database_mongo import (
    designation_master_collection,
    employee_collection,
    holiday_master_collection,
    morning_presentation_config_collection,
    morning_presentation_roster_collection,
    organization_unit_collection,
    roster_group_collection,
)


router = APIRouter(prefix="/presentation-roster", tags=["Morning Presentation Roster"])

CONFIG_KEY = "morning-presentation"
CYCLE_SEQUENCE_VERSION = "2026-12-circular-v3"
DEFAULT_DEPT_KEYS = {"systemoperation", "marketoperation", "scada", "communication"}
JE_DESIGNATION_KEYS = {"juniorengineer", "je"}
DEFAULT_EXCLUDED_IDS = {"00307"}  # Sharad Kumar Yadav — default excluded per Admin instruction
HISTORICAL_SEQUENCE = [
    "Ganesh Kumar", "Gitesh Patel", "Saurabh Vijay Agarwal", "Ramakant Shukla",
    "Roshan Jaiswal", "Doodam Vardhan", "Amit Kumar Chowdhury", "Bibek Agarwal",
    "Ranjit Pal", "Ramashankar Kumar", "Laldhari Kumar", "Soumya Kanti Das",
    "Himanshu Bharti", "Rishav Kumar", "Atanu Mandal", "Ayush Raj",
    "Kritika Debnath", "Subrat Swain", "Manish Kumar Yadav", "Samim Mondal",
    "Srimalya Ghosal", "Gaurav Kumar",
]


def _text_key(value):
    return re.sub(r"[^a-z0-9]+", "", str(value or "").casefold())


def _positive_int(value):
    try:
        result = int(value)
    except (TypeError, ValueError):
        return None
    return result if result > 0 else None


def _list(value):
    if isinstance(value, list):
        source = value
    elif not value:
        source = []
    else:
        source = str(value).split(",")
    return list(dict.fromkeys(str(item).strip() for item in source if str(item).strip()))


def _designation_rows():
    rows = []
    for item in designation_master_collection.find({"isActive": {"$ne": False}}):
        rows.append({
            "id": str(item["_id"]),
            "name": item.get("name") or "",
            "shortName": item.get("shortName") or "",
            "seniorityOrder": _positive_int(item.get("seniorityOrder")),
        })
    return sorted(rows, key=lambda item: (item["seniorityOrder"] or 10**9, item["name"].casefold()))


def _organization_unit_rows():
    units = list(organization_unit_collection.find(
        {"isActive": {"$ne": False}},
        {"name": 1, "unitType": 1, "parentId": 1},
    ))
    unit_by_id = {str(item["_id"]): item for item in units}
    rows = []
    for item in units:
        unit_type = str(item.get("unitType") or "").lower()
        if unit_type not in {"department", "vertical", "function"}:
            continue
        unit_id = str(item["_id"])
        ancestor_ids = []
        parent_id = str(item.get("parentId") or "")
        visited = {unit_id}
        while parent_id and parent_id in unit_by_id and parent_id not in visited:
            visited.add(parent_id)
            parent = unit_by_id[parent_id]
            if str(parent.get("unitType") or "").lower() in {"department", "vertical", "function"}:
                ancestor_ids.append(parent_id)
            parent_id = str(parent.get("parentId") or "")
        rows.append({
            "id": unit_id,
            "name": str(item.get("name") or "").strip(),
            "unitType": unit_type,
            "parentId": str(item.get("parentId") or ""),
            "ancestorIds": ancestor_ids,
        })
    type_order = {"department": 0, "vertical": 1, "function": 2}
    return sorted(rows, key=lambda item: (
        type_order.get(item["unitType"], 9),
        item["name"].casefold(),
    ))


def _canonical_unit_ids(values, organization_units):
    requested = set(_list(values))
    valid = [item for item in organization_units if item["id"] in requested]
    return [
        item["id"] for item in valid
        if not requested.intersection(item.get("ancestorIds") or [])
    ]


def _active_shift_employee_ids():
    employee_ids = set()
    for group in roster_group_collection.find({"isActive": True}, {"members": 1, "shiftInCharge": 1}):
        people = [group.get("shiftInCharge") or {}, *(group.get("members") or [])]
        for person in people:
            employee_id = str(
                person.get("employeeId") or person.get("userId") or ""
            ).strip()
            if employee_id:
                employee_ids.add(employee_id)
    return employee_ids


def _employee_rows(designations, organization_units):
    rank_by_id = {item["id"]: item["seniorityOrder"] for item in designations}
    rank_by_name = {_text_key(item["name"]): item["seniorityOrder"] for item in designations}
    units_by_type_and_name = {
        (item["unitType"], _text_key(item["name"])): item["id"]
        for item in organization_units
    }
    history_rank = {_text_key(name): index for index, name in enumerate(HISTORICAL_SEQUENCE)}
    shift_employee_ids = _active_shift_employee_ids()
    rows = []
    for item in employee_collection.find(
        {},
        {
            "userId": 1, "employeeId": 1, "name": 1, "designation": 1,
            "designationMasterId": 1, "seniorityOrder": 1, "departments": 1,
            "department": 1, "departmentIds": 1, "verticals": 1, "verticalIds": 1,
            "functionIds": 1,
        },
    ):
        employee_id = str(item.get("userId") or item.get("employeeId") or "").strip()
        if not employee_id:
            continue
        departments = _list(item.get("departments") or item.get("department"))
        designation_rank = (
            rank_by_id.get(str(item.get("designationMasterId") or ""))
            or rank_by_name.get(_text_key(item.get("designation")))
        )
        verticals = _list(item.get("verticals"))
        organization_unit_ids = list(dict.fromkeys([
            *_list(item.get("departmentIds")),
            *_list(item.get("verticalIds")),
            *_list(item.get("functionIds")),
            *[
                units_by_type_and_name.get(("department", _text_key(value)))
                for value in departments
            ],
            *[
                units_by_type_and_name.get(("vertical", _text_key(value)))
                for value in verticals
            ],
        ]))
        organization_unit_ids = [value for value in organization_unit_ids if value]
        rows.append({
            "id": employee_id,
            "name": str(item.get("name") or employee_id).strip(),
            "designation": item.get("designation") or "",
            "designationSeniority": designation_rank,
            "employeeSeniority": _positive_int(item.get("seniorityOrder")),
            "departments": departments,
            "verticals": verticals,
            "organizationUnitIds": organization_unit_ids,
            "isShiftGroupMember": employee_id in shift_employee_ids,
            "isJuniorEngineer": _text_key(item.get("designation")) in JE_DESIGNATION_KEYS,
            "_historyRank": history_rank.get(_text_key(item.get("name")), 10**9),
        })
    rows.sort(key=lambda item: (
        item["_historyRank"],
        item["employeeSeniority"] or 10**9,
        item["name"].casefold(),
    ))
    for item in rows:
        item.pop("_historyRank", None)
    return rows


def _is_junior_engineer(employee: dict) -> bool:
    return _text_key(employee.get("designation")) in JE_DESIGNATION_KEYS


def _prev_month(month_value: str, steps: int = 1) -> str:
    year, month = _parse_month(month_value)
    total = (year * 12 + (month - 1)) - steps
    return f"{total // 12:04d}-{(total % 12) + 1:02d}"


def _recent_roster_history(month_value: str, lookback_months: int = 2) -> dict:
    """Inspect the last `lookback_months` saved rosters strictly prior to `month_value`
    to drive circular non-repeating scheduling and trailing 1-day slot carryover.
    """
    lookback = [_prev_month(month_value, i) for i in range(lookback_months, 0, -1)]
    docs = list(
        morning_presentation_roster_collection.find(
            {"month": {"$in": lookback}},
            {"month": 1, "status": 1, "entries": 1, "cycleStateAfter": 1},
        ).sort("month", 1)
    )
    if not docs:
        # Fallback to the latest 2 rosters before month_value if exact calendar gap exists
        docs = list(
            morning_presentation_roster_collection.find(
                {"month": {"$lt": month_value}},
                {"month": 1, "status": 1, "entries": 1, "cycleStateAfter": 1},
            )
            .sort("month", -1)
            .limit(lookback_months)
        )
        docs.sort(key=lambda d: str(d.get("month") or ""))

    recent_counts: dict[str, int] = {}
    last_served_date: dict[str, str] = {}
    months_summary = []

    for doc in docs:
        ents = sorted(
            [e for e in (doc.get("entries") or []) if e.get("employeeId") and e.get("date")],
            key=lambda e: str(e.get("date") or ""),
        )
        seen_in_month = []
        for e in ents:
            eid = str(e.get("employeeId") or "").strip()
            dt = str(e.get("date") or "")[:10]
            if not eid:
                continue
            recent_counts[eid] = recent_counts.get(eid, 0) + 1
            if dt and (eid not in last_served_date or dt > last_served_date[eid]):
                last_served_date[eid] = dt
            if eid not in seen_in_month:
                seen_in_month.append(eid)
        last_ent = ents[-1] if ents else {}
        months_summary.append({
            "month": doc.get("month"),
            "status": doc.get("status") or "DRAFT",
            "entryCount": len(ents),
            "uniquePresenters": len(seen_in_month),
            "lastDate": last_ent.get("date") or "",
            "lastEmployeeId": str(last_ent.get("employeeId") or "").strip(),
            "lastEmployeeName": str(last_ent.get("employeeName") or "").strip(),
        })

    carryover_id = ""
    carryover_name = ""
    carryover_days = 0
    last_emp_id = ""
    prev_m_ids: set[str] = set()
    prev_m_minus1_end_order: list[str] = []

    if docs:
        latest_doc = docs[-1]
        ents = sorted(
            [e for e in (latest_doc.get("entries") or []) if e.get("employeeId") and e.get("date")],
            key=lambda e: str(e.get("date") or ""),
        )
        prev_m_ids = {str(e.get("employeeId") or "").strip() for e in ents if str(e.get("employeeId") or "").strip()}
        if ents:
            last_ent = ents[-1]
            last_emp_id = str(last_ent.get("employeeId") or "").strip()
            last_emp_name = str(last_ent.get("employeeName") or "").strip()
            # Count trailing consecutive working days for this last presenter
            trailing_days = 0
            for e in reversed(ents):
                if str(e.get("employeeId") or "").strip() == last_emp_id:
                    trailing_days += 1
                else:
                    break
            if trailing_days == 1:
                carryover_id = last_emp_id
                carryover_name = last_emp_name
                carryover_days = 1

    if len(docs) >= 2:
        m_minus1_doc = docs[-2]
        m1_ents = sorted(
            [e for e in (m_minus1_doc.get("entries") or []) if e.get("employeeId") and e.get("date")],
            key=lambda e: str(e.get("date") or ""),
        )
        seen_rev = set()
        for e in reversed(m1_ents):
            eid = str(e.get("employeeId") or "").strip()
            if eid and eid not in seen_rev:
                seen_rev.add(eid)
                prev_m_minus1_end_order.append(eid)

    return {
        "lookbackMonths": lookback,
        "monthsSummary": months_summary,
        "recentCounts": recent_counts,
        "lastServedDate": last_served_date,
        "lastEmployeeId": last_emp_id,
        "carryoverEmployeeId": carryover_id,
        "carryoverEmployeeName": carryover_name,
        "carryoverDaysRemaining": carryover_days,
        "prevMIds": prev_m_ids,
        "prevMMinus1EndOrder": prev_m_minus1_end_order,
    }


def _is_default_excluded(employee: dict) -> bool:
    eid = str(employee.get("id") or "").strip()
    return _is_junior_engineer(employee) or eid in DEFAULT_EXCLUDED_IDS


def _default_config(employees, designations, organization_units):
    chief_manager = next(
        (item for item in designations if _text_key(item["name"]) == "chiefmanager"),
        None,
    )
    cutoff_rank = (chief_manager or {}).get("seniorityOrder")
    department_unit_ids = [
        item["id"] for item in organization_units
        if item["unitType"] == "department" and _text_key(item["name"]) in DEFAULT_DEPT_KEYS
    ]
    if not department_unit_ids:
        department_unit_ids = [
            item["id"] for item in organization_units if item["unitType"] == "department"
        ]
    unit_by_id = {item["id"]: item for item in organization_units}
    departments = sorted({
        unit_by_id[uid]["name"] for uid in department_unit_ids if uid in unit_by_id
    })
    dept_set = set(department_unit_ids)

    eligible_pool = [
        employee for employee in employees
        if not employee.get("isShiftGroupMember")
        and (not dept_set or dept_set.intersection(employee.get("organizationUnitIds") or []))
        and (
            not cutoff_rank
            or (
                employee.get("designationSeniority")
                and employee["designationSeniority"] > cutoff_rank
            )
        )
    ]
    participant_ids = [employee["id"] for employee in eligible_pool]
    default_excluded_ids = [
        employee["id"] for employee in eligible_pool if _is_default_excluded(employee)
    ]
    active_ids = [eid for eid in participant_ids if eid not in set(default_excluded_ids)]
    return {
        "key": CONFIG_KEY,
        "sequenceVersion": CYCLE_SEQUENCE_VERSION,
        "departments": departments,
        "organizationUnitIds": department_unit_ids,
        "cutoffDesignationId": (chief_manager or {}).get("id") or "",
        "cutoffSeniorityOrder": cutoff_rank,
        "participantIds": participant_ids,
        "excludedIds": default_excluded_ids,
        "defaultExcludedIds": default_excluded_ids,
        "nextEmployeeId": active_ids[0] if active_ids else "",
        "daysAssignedInCurrentSlot": 0,
        "slotDays": 2,
        "skipHolidays": True,
    }


def _eligible_employee_ids(config, employees):
    organization_unit_ids = set(_list(config.get("organizationUnitIds")))
    cutoff_rank = _positive_int(config.get("cutoffSeniorityOrder"))
    return {
        employee["id"] for employee in employees
        if not employee.get("isShiftGroupMember")
        and (
            not organization_unit_ids
            or organization_unit_ids.intersection(employee.get("organizationUnitIds") or [])
        )
        and (
            not cutoff_rank
            or (
                employee.get("designationSeniority")
                and employee["designationSeniority"] > cutoff_rank
            )
        )
    }


def _config(employees, designations, organization_units):
    saved = morning_presentation_config_collection.find_one({"key": CONFIG_KEY})
    defaults = _default_config(employees, designations, organization_units)
    if not saved:
        return defaults
    result = {
        **defaults,
        **{key: saved.get(key, defaults.get(key)) for key in defaults},
        "participantIds": _list(saved.get("participantIds")),
        "excludedIds": _list(saved.get("excludedIds")),
    }
    if saved.get("sequenceVersion") != CYCLE_SEQUENCE_VERSION:
        # Upgrade to circular v3:
        # - Default departments: MO, SCADA, SO, Communication (below CM)
        # - Permanent default exclusions ONLY: Junior Engineers + Sharad Kumar Yadav (00307)
        # - Previous-month (M) and end-of-(M-1) exclusions are handled automatically in _generate!
        result["organizationUnitIds"] = defaults["organizationUnitIds"]
        result["departments"] = defaults["departments"]
        result["cutoffDesignationId"] = defaults["cutoffDesignationId"]
        result["cutoffSeniorityOrder"] = defaults["cutoffSeniorityOrder"]
        result["sequenceVersion"] = CYCLE_SEQUENCE_VERSION
        result["participantIds"] = defaults["participantIds"]
        result["excludedIds"] = list(defaults["defaultExcludedIds"])
        result["defaultExcludedIds"] = list(defaults["defaultExcludedIds"])
        active_ids = [eid for eid in result["participantIds"] if eid not in set(result["excludedIds"])]
        result["nextEmployeeId"] = active_ids[0] if active_ids else ""
        result["daysAssignedInCurrentSlot"] = 0
    if "organizationUnitIds" not in saved:
        saved_departments = set(_list(saved.get("departments")))
        result["organizationUnitIds"] = [
            item["id"] for item in organization_units
            if item["unitType"] == "department" and item["name"] in saved_departments
        ]
    result["organizationUnitIds"] = _canonical_unit_ids(
        result.get("organizationUnitIds"), organization_units
    )
    eligible_employee_ids = _eligible_employee_ids(result, employees)
    result["participantIds"] = [
        value for value in result["participantIds"] if value in eligible_employee_ids
    ]
    # Add any newly eligible employees not yet listed in participantIds (so new joiners never silently vanish)
    emp_by_id = {e["id"]: e for e in employees}
    for eid in sorted(eligible_employee_ids):
        if eid not in result["participantIds"]:
            result["participantIds"].append(eid)
    result["defaultExcludedIds"] = [
        eid for eid in result["participantIds"]
        if eid in emp_by_id and _is_default_excluded(emp_by_id[eid])
    ]
    result["excludedIds"] = [
        value for value in result["excludedIds"] if value in result["participantIds"]
    ]
    return result


def _serialize_config(config):
    return {key: value for key, value in config.items() if key != "_id"}


def _parse_month(value):
    try:
        year, month = (int(part) for part in str(value).split("-", 1))
        return year, month
    except (TypeError, ValueError):
        raise HTTPException(400, "Month must use YYYY-MM format")


def _working_dates(month_value, skip_holidays=True):
    year, month = _parse_month(month_value)
    last_day = calendar.monthrange(year, month)[1]
    holiday_dates = set()
    if skip_holidays:
        start = f"{year:04d}-{month:02d}-01"
        end = f"{year:04d}-{month:02d}-{last_day:02d}"
        holiday_dates = {
            str(item.get("date") or "")
            for item in holiday_master_collection.find({
                "date": {"$gte": start, "$lte": end},
                "status": {"$ne": "Inactive"},
            }, {"date": 1})
        }
    return [
        date(year, month, day)
        for day in range(1, last_day + 1)
        if date(year, month, day).weekday() < 5
        and date(year, month, day).isoformat() not in holiday_dates
    ]


def _generate(month_value, config, employees):
    import math

    employee_by_id = {item["id"]: item for item in employees}
    eligible_employee_ids = _eligible_employee_ids(config, employees)
    excluded = set(_list(config.get("excludedIds")))
    participant_ids = [
        value for value in _list(config.get("participantIds"))
        if value in eligible_employee_ids
        and value not in excluded
    ]
    if not participant_ids:
        raise HTTPException(400, "Add at least one included employee to the presentation cycle")

    history = _recent_roster_history(month_value, lookback_months=2)
    prev_m_ids: set[str] = history["prevMIds"]
    prev_m_minus1_end_order: list[str] = history["prevMMinus1EndOrder"]
    raw_carryover_id = history["carryoverEmployeeId"]

    # Boundary 1-day carryover rule: NEVER exclude a person who only completed 1 day on M's boundary!
    carryover_id = (
        raw_carryover_id
        if (raw_carryover_id and raw_carryover_id in eligible_employee_ids and raw_carryover_id in employee_by_id)
        else ""
    )

    working_days = _working_dates(month_value, config.get("skipHolidays", True))
    slot_days = 2
    slot_number = 1
    entries = []
    assigned_in_month: set[str] = set()

    if carryover_id and working_days:
        wd = working_days[0]
        emp = employee_by_id[carryover_id]
        entries.append({
            "date": wd.isoformat(),
            "day": wd.strftime("%A"),
            "employeeId": carryover_id,
            "employeeName": emp["name"],
            "designation": emp["designation"],
            "department": ", ".join(emp["departments"]),
            "slotId": f"{month_value}-{slot_number:02d}",
            "manual": False,
            "carryover": True,
        })
        assigned_in_month.add(carryover_id)
        slot_number += 1
        remaining_days = working_days[1:]
    else:
        remaining_days = working_days

    # Exclude everyone who already presented in previous month M (and carryover person already placed on Day 1)
    excluded_from_m = {eid for eid in prev_m_ids if eid != carryover_id}
    remaining_candidates = [
        eid for eid in participant_ids
        if eid not in prev_m_ids and eid != carryover_id
    ]
    # Also track how many were auto-excluded from M
    auto_excluded_from_m = [
        {"employeeId": eid, "name": employee_by_id[eid]["name"]}
        for eid in participant_ids
        if eid in excluded_from_m and eid in employee_by_id
    ]

    # How many distinct presenters are needed to cover remaining_days (2 working days each; last gets 1 if odd)
    slots_needed = math.ceil(len(remaining_days) / slot_days) if remaining_days else 0

    # If remaining_candidates > slots_needed, auto-defer excess from END of M-1 backwards!
    auto_deferred_m1: list[dict] = []
    if len(remaining_candidates) > slots_needed:
        excess = len(remaining_candidates) - slots_needed
        defer_set: set[str] = set()
        for eid in prev_m_minus1_end_order:
            if len(defer_set) >= excess:
                break
            if eid in remaining_candidates:
                defer_set.add(eid)
                auto_deferred_m1.append({
                    "employeeId": eid,
                    "name": employee_by_id[eid]["name"],
                })
        # Order selected candidates: keep non-deferred ones (preferring unseen first, then oldest M-1)
        selected_candidates = [eid for eid in remaining_candidates if eid not in defer_set]
    else:
        selected_candidates = list(remaining_candidates)

    # Order selected candidates cleanly: unseen (never in M-1) first, then earliest in M-1
    m1_rank = {eid: idx for idx, eid in enumerate(reversed(prev_m_minus1_end_order))}
    selected_candidates.sort(key=lambda eid: (1 if eid in m1_rank else 0, m1_rank.get(eid, 0), participant_ids.index(eid)))

    # If fewer candidates than slots_needed, wrap around only using oldest-first from M-1 then M
    if len(selected_candidates) < slots_needed:
        m1_oldest_first = [
            eid for eid in reversed(prev_m_minus1_end_order)
            if eid in participant_ids and eid not in selected_candidates and eid != carryover_id
        ]
        m_fallback = [
            eid for eid in participant_ids
            if eid not in selected_candidates and eid not in m1_oldest_first and eid != carryover_id
        ]
        circular_queue = selected_candidates + m1_oldest_first + m_fallback
    else:
        circular_queue = selected_candidates

    if not circular_queue and carryover_id:
        circular_queue = [carryover_id]

    q_index = 0
    days_used = 0
    repeated_count = 0
    for wd in remaining_days:
        employee_id = circular_queue[q_index]
        employee = employee_by_id[employee_id]
        if days_used == 0 and employee_id in prev_m_ids:
            repeated_count += 1
        entries.append({
            "date": wd.isoformat(),
            "day": wd.strftime("%A"),
            "employeeId": employee_id,
            "employeeName": employee["name"],
            "designation": employee["designation"],
            "department": ", ".join(employee["departments"]),
            "slotId": f"{month_value}-{slot_number:02d}",
            "manual": False,
        })
        assigned_in_month.add(employee_id)
        days_used += 1
        if days_used >= slot_days:
            days_used = 0
            q_index = (q_index + 1) % len(circular_queue)
            slot_number += 1

    next_emp_after = circular_queue[q_index] if circular_queue else ""
    return {
        "month": month_value,
        "entries": entries,
        "cycleStateAfter": {
            "nextEmployeeId": next_emp_after,
            "daysAssignedInCurrentSlot": days_used,
        },
        "participantIds": participant_ids,
        "cycleMeta": {
            "lookbackMonths": history["lookbackMonths"],
            "monthsSummary": history["monthsSummary"],
            "activePoolSize": len(participant_ids),
            "remainingAfterPrevM": len(remaining_candidates),
            "slotsNeeded": slots_needed + (1 if carryover_id else 0),
            "carryoverEmployeeId": carryover_id,
            "carryoverEmployeeName": employee_by_id[carryover_id]["name"] if carryover_id else "",
            "carryoverDaysRemaining": 1 if carryover_id else 0,
            "autoExcludedFromPrevM": auto_excluded_from_m,
            "autoDeferredFromMMinus1": auto_deferred_m1,
            "repeatedSlotsCount": repeated_count,
            "uniqueAssignedInMonth": len(assigned_in_month),
        },
    }


def _serialize_roster(doc):
    if not doc:
        return None
    return {
        "id": str(doc["_id"]),
        "month": doc.get("month"),
        "status": doc.get("status") or "DRAFT",
        "entries": doc.get("entries") or [],
        "participantIds": doc.get("participantIds") or [],
        "cycleStateAfter": doc.get("cycleStateAfter") or {},
        "updatedAt": doc.get("updatedAt"),
        "publishedAt": doc.get("publishedAt"),
        "publicationMail": doc.get("publicationMail"),
        "reminderLog": doc.get("reminderLog") or [],
    }


def _employee_mail_map(employee_ids):
    result = {}
    for employee in employee_collection.find(
        {"$or": [
            {"userId": {"$in": list(employee_ids)}},
            {"employeeId": {"$in": list(employee_ids)}},
        ]},
        {"userId": 1, "employeeId": 1, "gmail": 1, "email": 1, "mailId": 1},
    ):
        employee_id = str(employee.get("userId") or employee.get("employeeId") or "").strip()
        address = str(
            employee.get("gmail") or employee.get("email") or employee.get("mailId") or ""
        ).strip()
        if employee_id and "@" in address:
            result[employee_id] = address
    return result


def _roster_period(entries):
    dates = sorted(str(item.get("date") or "") for item in entries if item.get("date"))
    if not dates:
        return "", ""
    return dates[0], dates[-1]


def _presentation_mail_html(entries, heading, intro):
    rows = []
    for entry in sorted(entries, key=lambda item: str(item.get("date") or "")):
        try:
            display_date = date.fromisoformat(str(entry.get("date"))).strftime("%A, %d %B %Y")
        except ValueError:
            display_date = str(entry.get("date") or "")
        rows.append(
            "<tr>"
            f"<td style='padding:8px;border:1px solid #C7DDF8'>{html.escape(str(entry.get('employeeName') or ''))}</td>"
            f"<td style='padding:8px;border:1px solid #C7DDF8'>{html.escape(display_date)}</td>"
            "</tr>"
        )
    return (
        "<div style='font-family:Arial,sans-serif;color:#0F172A'>"
        f"<h2 style='color:#0057B7'>{html.escape(heading)}</h2>"
        f"<p>{html.escape(intro)}</p>"
        "<table style='border-collapse:collapse;width:100%;max-width:760px'>"
        "<thead><tr style='background:#EAF2FF'>"
        "<th style='padding:8px;border:1px solid #C7DDF8;text-align:left'>Employee</th>"
        "<th style='padding:8px;border:1px solid #C7DDF8;text-align:left'>Presentation date</th>"
        "</tr></thead><tbody>"
        + "".join(rows)
        + "</tbody></table><p style='color:#64748B'>This is an automated notification from COMPASS.</p></div>"
    )


def _snapshot_attachment(snapshot_data_url, month_value):
    value = str(snapshot_data_url or "").strip()
    match = re.match(r"^data:image/(png|jpeg);base64,([A-Za-z0-9+/=]+)$", value)
    if not match:
        return None
    extension = "jpg" if match.group(1) == "jpeg" else "png"
    content = match.group(2)
    # Microsoft Graph's simple file attachment flow supports small attachments.
    if len(content) > 3_500_000:
        return None
    return {
        "name": f"Morning_Presentation_Roster_{month_value}.{extension}",
        "contentType": f"image/{match.group(1)}",
        "contentBytes": content,
    }


def _send_published_roster_mail(entries, month_value, snapshot_data_url=None):
    employee_ids = {
        str(item.get("employeeId") or "").strip()
        for item in entries if str(item.get("employeeId") or "").strip()
    }
    mail_by_employee = _employee_mail_map(employee_ids)
    recipients = sorted(set(mail_by_employee.values()))
    start, end = _roster_period(entries)
    heading = f"Morning Presentation Roster: {start} to {end}"
    settings = replacement_mail_settings()
    attachment = _snapshot_attachment(snapshot_data_url, month_value)
    result = send_email(
        recipients,
        heading,
        _presentation_mail_html(
            entries,
            heading,
            "The monthly Morning Presentation roster has been published. Please note your assigned date(s).",
        ),
        html=True,
        sender=settings.get("sender"),
        enabled=bool(settings.get("enabled")),
        attachments=[attachment] if attachment else [],
    )
    return {
        **result,
        "missingEmailCount": len(employee_ids - set(mail_by_employee)),
        "snapshotAttached": bool(attachment),
        "processedAt": datetime.utcnow(),
    }


def send_morning_presentation_reminders(target_date=None):
    """Send each published assignment's D-1 reminder once."""
    target = target_date or (
        datetime.now(ZoneInfo("Asia/Kolkata")).date() + timedelta(days=1)
    )
    target_iso = target.isoformat()
    settings = replacement_mail_settings()
    results = []
    for roster in morning_presentation_roster_collection.find({
        "status": "PUBLISHED",
        "entries.date": target_iso,
    }):
        already_sent = any(
            item.get("date") == target_iso and item.get("status") == "sent"
            for item in roster.get("reminderLog") or []
        )
        if already_sent:
            continue
        entries = [
            item for item in roster.get("entries") or []
            if str(item.get("date") or "") == target_iso
        ]
        employee_ids = {
            str(item.get("employeeId") or "").strip()
            for item in entries if str(item.get("employeeId") or "").strip()
        }
        mail_by_employee = _employee_mail_map(employee_ids)
        day_results = []
        for entry in entries:
            employee_id = str(entry.get("employeeId") or "").strip()
            recipient = mail_by_employee.get(employee_id)
            employee_name = str(entry.get("employeeName") or employee_id)
            subject = f"Reminder: Morning Presentation on {target.strftime('%d %B %Y')}"
            body = (
                f"Dear {html.escape(employee_name)},<br><br>"
                f"This is a reminder that your Morning Presentation is scheduled for "
                f"<strong>{target.strftime('%A, %d %B %Y')}</strong>.<br><br>"
                "Regards,<br>COMPASS"
            )
            mail_result = send_email(
                [recipient] if recipient else [],
                subject,
                body,
                html=True,
                sender=settings.get("sender"),
                enabled=bool(settings.get("enabled")),
            )
            day_results.append({"employeeId": employee_id, **mail_result})
        status = (
            "sent"
            if day_results and all(item.get("status") == "sent" for item in day_results)
            else "partial"
            if any(item.get("status") == "sent" for item in day_results)
            else (day_results[0].get("status") if day_results else "skipped")
        )
        log_entry = {
            "date": target_iso,
            "status": status,
            "results": day_results,
            "processedAt": datetime.utcnow(),
        }
        morning_presentation_roster_collection.update_one(
            {"_id": roster["_id"]},
            {"$push": {"reminderLog": log_entry}},
        )
        results.append({"rosterId": str(roster["_id"]), **log_entry})
    return {"date": target_iso, "rosters": results}


@router.get("/setup")
def get_setup(user=Depends(get_authenticated_user)):
    designations = _designation_rows()
    organization_units = _organization_unit_rows()
    employees = _employee_rows(designations, organization_units)
    config = _config(employees, designations, organization_units)
    department_options = sorted({
        department for employee in employees for department in employee["departments"]
    })
    employee_name_keys = {_text_key(employee["name"]) for employee in employees}
    return {
        "config": _serialize_config(config),
        "employees": employees,
        "designations": designations,
        "departmentOptions": department_options,
        "organizationUnitOptions": organization_units,
        "defaultExcludedIds": config.get("defaultExcludedIds") or [],
        "unmatchedHistoricalNames": [],
    }


@router.put("/setup")
def save_setup(data: dict, user=Depends(get_authenticated_user)):
    require_page_write(user, "crew_presentation")
    designations = _designation_rows()
    organization_units = _organization_unit_rows()
    employees = _employee_rows(designations, organization_units)
    cutoff = next(
        (item for item in designations if item["id"] == str(data.get("cutoffDesignationId") or "")),
        None,
    )
    eligibility = {
        "organizationUnitIds": _canonical_unit_ids(
            data.get("organizationUnitIds"), organization_units
        ),
        "cutoffSeniorityOrder": (cutoff or {}).get("seniorityOrder"),
    }
    employee_ids = _eligible_employee_ids(eligibility, employees)
    participant_ids = [value for value in _list(data.get("participantIds")) if value in employee_ids]
    excluded_ids = [value for value in _list(data.get("excludedIds")) if value in participant_ids]
    current = _config(employees, designations, organization_units)
    unit_by_id = {item["id"]: item for item in organization_units}
    selected_departments = sorted({
        unit_by_id[value]["name"]
        for value in eligibility["organizationUnitIds"]
        if value in unit_by_id and unit_by_id[value]["unitType"] == "department"
    })
    document = {
        "key": CONFIG_KEY,
        "sequenceVersion": CYCLE_SEQUENCE_VERSION,
        "departments": selected_departments,
        "organizationUnitIds": eligibility["organizationUnitIds"],
        "cutoffDesignationId": (cutoff or {}).get("id") or "",
        "cutoffSeniorityOrder": (cutoff or {}).get("seniorityOrder"),
        "participantIds": participant_ids,
        "excludedIds": excluded_ids,
        "nextEmployeeId": (
            current.get("nextEmployeeId")
            if current.get("nextEmployeeId") in participant_ids
            else (participant_ids[0] if participant_ids else "")
        ),
        "daysAssignedInCurrentSlot": current.get("daysAssignedInCurrentSlot", 0),
        "slotDays": 2,
        "skipHolidays": data.get("skipHolidays", True) is not False,
        "updatedAt": datetime.utcnow(),
        "updatedBy": user.get("employeeId"),
    }
    morning_presentation_config_collection.update_one(
        {"key": CONFIG_KEY}, {"$set": document}, upsert=True
    )
    return {"message": "Presentation cycle saved", "config": _serialize_config(document)}


@router.post("/generate")
def generate_roster(data: dict, user=Depends(get_authenticated_user)):
    require_page_write(user, "crew_presentation")
    month_value = str(data.get("month") or "")
    _parse_month(month_value)
    designations = _designation_rows()
    organization_units = _organization_unit_rows()
    employees = _employee_rows(designations, organization_units)
    config = _config(employees, designations, organization_units)
    if data.get("participantIds") is not None:
        config["participantIds"] = _list(data.get("participantIds"))
    if data.get("excludedIds") is not None:
        config["excludedIds"] = _list(data.get("excludedIds"))
    if data.get("skipHolidays") is not None:
        config["skipHolidays"] = data.get("skipHolidays") is not False
    return _generate(month_value, config, employees)


@router.get("/{month_value}")
def get_roster(month_value: str, autoPreview: bool = True, user=Depends(get_authenticated_user)):
    _parse_month(month_value)
    saved = morning_presentation_roster_collection.find_one({"month": month_value})
    history = _recent_roster_history(month_value, lookback_months=2)
    if saved:
        return {
            "roster": _serialize_roster(saved),
            "preview": None,
            "recentHistory": history["monthsSummary"],
            "lookbackMonths": history["lookbackMonths"],
        }
    preview = None
    if autoPreview:
        try:
            designations = _designation_rows()
            organization_units = _organization_unit_rows()
            employees = _employee_rows(designations, organization_units)
            config = _config(employees, designations, organization_units)
            preview = _generate(month_value, config, employees)
            preview["status"] = "PREVIEW"
        except Exception:
            preview = None
    return {
        "roster": None,
        "preview": preview,
        "recentHistory": history["monthsSummary"],
        "lookbackMonths": history["lookbackMonths"],
    }


@router.put("/{month_value}")
def save_roster(month_value: str, data: dict, user=Depends(get_authenticated_user)):
    require_page_write(user, "crew_presentation")
    _parse_month(month_value)
    entries = data.get("entries") or []
    if not entries:
        raise HTTPException(400, "Generate at least one roster assignment before saving")
    status = "PUBLISHED" if str(data.get("status") or "").upper() == "PUBLISHED" else "DRAFT"
    existing = morning_presentation_roster_collection.find_one({"month": month_value})
    now = datetime.utcnow()
    document = {
        "month": month_value,
        "status": status,
        "entries": entries,
        "participantIds": _list(data.get("participantIds")),
        "cycleStateAfter": data.get("cycleStateAfter") or {},
        "updatedAt": now,
        "updatedBy": user.get("employeeId"),
    }
    if status == "PUBLISHED":
        document["publishedAt"] = now
        document["publishedBy"] = user.get("employeeId")
    if existing:
        morning_presentation_roster_collection.update_one({"_id": existing["_id"]}, {"$set": document})
        roster_id = existing["_id"]
    else:
        document["createdAt"] = now
        roster_id = morning_presentation_roster_collection.insert_one(document).inserted_id

    if status == "PUBLISHED":
        cycle_state = document["cycleStateAfter"]
        morning_presentation_config_collection.update_one(
            {"key": CONFIG_KEY},
            {"$set": {
                "sequenceVersion": CYCLE_SEQUENCE_VERSION,
                "participantIds": document["participantIds"],
                "nextEmployeeId": cycle_state.get("nextEmployeeId") or "",
                "daysAssignedInCurrentSlot": min(
                    _positive_int(cycle_state.get("daysAssignedInCurrentSlot")) or 0, 1
                ),
                "updatedAt": now,
            }},
            upsert=True,
        )
        publication_mail = _send_published_roster_mail(
            entries,
            month_value,
            data.get("snapshotDataUrl"),
        )
        morning_presentation_roster_collection.update_one(
            {"_id": roster_id},
            {"$set": {"publicationMail": publication_mail}},
        )
    saved = morning_presentation_roster_collection.find_one({"_id": roster_id})
    return {
        "message": f"Roster {status.lower()} saved",
        "roster": _serialize_roster(saved),
        "mail": saved.get("publicationMail") if status == "PUBLISHED" else None,
    }
