import re
from datetime import datetime
from typing import Optional

from fastapi import APIRouter, Depends, Query

from crew_legacy.admin_logic.auth_utils import get_authenticated_user, require_page_view
from crew_legacy.api.leave_api import is_admin
from crew_legacy.database.database_mongo import (
    compensatory_off_collection,
    duty_exchange_request_collection,
    duty_switch_collection,
    employee_collection,
    employee_daily_collection,
    employee_shift_history,
    holiday_master_collection,
    leave_request_collection,
    organization_unit_collection,
    roster_group_collection,
    system_settings_collection,
)

router = APIRouter()

OFF_DUTY_TOKENS = {"OFF", "O", "REST", "WEEKLY OFF", "WO", "HOLIDAY", "H"}
WORKING_DUTY_TOKENS = {
    "M", "E", "N", "G", "D", "MORNING", "EVENING", "NIGHT", "GENERAL", "DAY",
    "ACTING SIC", "SHIFT", "RELIEVER", "REPLACEMENT",
}
EXTRA_DUTY_SOURCES = {
    "Additional manpower deployment",
    "Leave replacement assignment",
    "Assigned replacement board",
    "Vacated source duty replacement",
}


def _clean(value) -> str:
    return str(value or "").strip()


def _norm_duty(value) -> str:
    return _clean(value).upper()


def _is_off_duty(value) -> bool:
    return _norm_duty(value) in OFF_DUTY_TOKENS


def _is_working_duty(value) -> bool:
    token = _norm_duty(value)
    if not token or token in OFF_DUTY_TOKENS:
        return False
    return token in WORKING_DUTY_TOKENS or any(w in token for w in ("MORNING", "EVENING", "NIGHT", "GENERAL", "SIC", "SHIFT"))


def _is_weekend(date_str: str) -> bool:
    try:
        return datetime.strptime(date_str[:10], "%Y-%m-%d").weekday() >= 5
    except Exception:
        return False


def _format_dt(value) -> str:
    if isinstance(value, datetime):
        return value.strftime("%Y-%m-%d %H:%M")
    return _clean(value)[:16]


def _employee_lookup() -> tuple[dict[str, dict], dict[str, str]]:
    org_names = {
        str(doc["_id"]): _clean(doc.get("name") or doc.get("departmentName"))
        for doc in organization_unit_collection.find({}, {"name": 1, "departmentName": 1})
    }
    employees: dict[str, dict] = {}
    for emp in employee_collection.find(
        {},
        {
            "userId": 1,
            "employeeId": 1,
            "name": 1,
            "designation": 1,
            "department": 1,
            "functionIds": 1,
            "manualFunctionIds": 1,
            "dutyType": 1,
            "groupName": 1,
        },
    ):
        eid = _clean(emp.get("employeeId") or emp.get("userId"))
        if not eid:
            continue
        func_ids = [
            str(x)
            for x in (emp.get("manualFunctionIds") or emp.get("functionIds") or [])
            if _clean(x)
        ]
        dept_names = [org_names[fid] for fid in func_ids if fid in org_names and org_names[fid]]
        dept_label = _clean(emp.get("department")) or (dept_names[0] if dept_names else "")
        employees[eid] = {
            "employeeId": eid,
            "name": _clean(emp.get("name")) or eid,
            "designation": _clean(emp.get("designation")),
            "department": dept_label,
            "functionIds": set(func_ids),
            "dutyType": _clean(emp.get("dutyType")),
            "groupName": _clean(emp.get("groupName")),
        }
    return employees, org_names


def _is_shift_group_name(group_name: str) -> bool:
    return bool(re.search(r"group[\s_-]*\d+", _clean(group_name), re.I))


def _shift_group_periods() -> dict[str, list[tuple[str, str]]]:
    """Build admin-assigned shift group periods per employee (excluding replacements)."""
    periods: dict[str, list[tuple[str, str]]] = {}

    for doc in employee_shift_history.find(
        {},
        {"employeeId": 1, "groupName": 1, "startDate": 1, "endDate": 1},
    ):
        eid = _clean(doc.get("employeeId"))
        if not eid or not _is_shift_group_name(doc.get("groupName")):
            continue
        s = _clean(doc.get("startDate"))[:10]
        e = _clean(doc.get("endDate"))[:10]
        periods.setdefault(eid, []).append((s, e))

    for grp in roster_group_collection.find(
        {},
        {"groupName": 1, "startDate": 1, "endDate": 1, "isActive": 1, "shiftInCharge": 1, "members": 1},
    ):
        if not _is_shift_group_name(grp.get("groupName")):
            continue
        s = _clean(grp.get("startDate"))[:10]
        e = _clean(grp.get("endDate"))[:10]
        if not s and grp.get("isActive") is False:
            continue
        people = [grp.get("shiftInCharge") or {}, *(grp.get("members") or [])]
        for p in people:
            eid = _clean(p.get("employeeId") or p.get("userId") or p.get("id"))
            if eid:
                periods.setdefault(eid, []).append((s, e))

    return periods


def _is_in_shift_group_on(eid: str, date_str: str, periods: dict[str, list[tuple[str, str]]]) -> bool:
    for s, e in periods.get(eid, []):
        if (not s or s <= date_str) and (not e or date_str <= e):
            return True
    return False


def _special_events_in_range(start_date: str, end_date: str) -> list[dict]:
    events = []
    for item in system_settings_collection.find({"type": "leave_block"}).sort("startDate", 1):
        ev_start = _clean(item.get("startDate"))
        ev_end = _clean(item.get("endDate")) or ev_start
        if not ev_start:
            continue
        if ev_end < start_date or ev_start > end_date:
            continue
        events.append({
            "id": str(item["_id"]),
            "title": _clean(item.get("title") or item.get("reason") or "Special event"),
            "reason": _clean(item.get("reason")),
            "startDate": ev_start,
            "endDate": ev_end,
            "active": bool(item.get("active", True)),
            "leaveBlocked": bool(item.get("leaveBlocked", True)),
            "departmentIds": {str(x) for x in (item.get("departmentIds") or []) if _clean(x)},
            "departmentNames": item.get("departmentNames") or [],
        })
    return events


def _matching_events(leave_date: str, emp_info: dict, events: list[dict]) -> list[dict]:
    matched = []
    emp_funcs = emp_info.get("functionIds") or set()
    for ev in events:
        if ev["startDate"] <= leave_date <= ev["endDate"]:
            ev_depts = ev["departmentIds"]
            if not ev_depts or not emp_funcs or ev_depts.intersection(emp_funcs):
                matched.append(ev)
    return matched


@router.get("/leave-duty-report")
def get_admin_leave_duty_report(
    startDate: Optional[str] = Query(default=None),
    endDate: Optional[str] = Query(default=None),
    department: Optional[str] = Query(default=None),
    employeeId: Optional[str] = Query(default=None),
    leaveStatus: str = Query(default="Active"),
    user=Depends(get_authenticated_user),
):
    if not is_admin(user):
        require_page_view(user, "admin_leave_duty_report")

    today = datetime.now().strftime("%Y-%m-%d")
    start = _clean(startDate) or f"{today[:7]}-01"
    end = _clean(endDate) or today
    if end < start:
        start, end = end, start

    dept_filter = _clean(department)
    emp_filter = _clean(employeeId)
    employees, _ = _employee_lookup()
    shift_periods = _shift_group_periods()

    def _matches_filters(eid: str, fallback_dept: str = "") -> bool:
        if emp_filter and eid != emp_filter:
            return False
        if dept_filter and dept_filter.lower() != "all":
            emp_dept = (employees.get(eid) or {}).get("department") or fallback_dept
            if emp_dept.lower() != dept_filter.lower():
                return False
        return True

    events = _special_events_in_range(start, end)
    holidays = {
        _clean(h.get("date")): _clean(h.get("holidayName") or h.get("name") or "Holiday")
        for h in holiday_master_collection.find(
            {"date": {"$gte": start, "$lte": end}, "status": {"$ne": "Inactive"}},
            {"date": 1, "holidayName": 1, "name": 1},
        )
    }

    # 1 & 2. Leave segregation: Special Marked Events vs Other Period
    leave_query: dict = {"date": {"$gte": start, "$lte": end}}
    if leaveStatus == "Active":
        leave_query["finalStatus"] = {"$nin": ["Cancelled", "Rejected", "Withdrawn"]}
    elif leaveStatus and leaveStatus != "All":
        leave_query["finalStatus"] = leaveStatus

    special_event_leaves = []
    other_period_leaves = []
    for lv in leave_request_collection.find(leave_query).sort([("date", -1), ("createdOn", -1)]):
        eid = _clean(lv.get("employeeId"))
        if not _matches_filters(eid):
            continue
        lv_date = _clean(lv.get("date"))
        emp_info = employees.get(eid, {})
        rep = lv.get("replacement") if isinstance(lv.get("replacement"), dict) else {}
        matched_evs = _matching_events(lv_date, emp_info, events)
        row = {
            "id": str(lv["_id"]),
            "date": lv_date,
            "employeeId": eid,
            "employeeName": _clean(lv.get("name")) or emp_info.get("name") or eid,
            "designation": _clean(lv.get("designation")) or emp_info.get("designation"),
            "department": emp_info.get("department") or "",
            "groupName": _clean(lv.get("groupName")) or emp_info.get("groupName"),
            "leaveType": _clean(lv.get("leaveType")),
            "finalStatus": _clean(lv.get("finalStatus")),
            "reason": _clean(lv.get("reason")),
            "replacementName": _clean(rep.get("name") or rep.get("employeeId")),
            "isWeekend": _is_weekend(lv_date),
            "holidayName": holidays.get(lv_date, ""),
            "specialEvents": [ev["title"] for ev in matched_evs],
            "leaveBlockedDuringEvent": any(ev["leaveBlocked"] for ev in matched_evs),
        }
        if matched_evs:
            special_event_leaves.append(row)
        else:
            other_period_leaves.append(row)

    # Own exchange IDs from duty_exchange_request_collection
    own_exchange_ids = {
        _clean(doc.get("exchangeId"))
        for doc in duty_exchange_request_collection.find(
            {"date": {"$gte": start, "$lte": end}},
            {"exchangeId": 1},
        )
        if _clean(doc.get("exchangeId"))
    }

    # 3. Extraordinary Day Duty:
    #    - Shift group member (by admin-assigned shift period, not replacement):
    #      exclude Holiday duty; only include duty on Normal OFF day or Double/Additional duty.
    #    - Other (non-shift-group): include duty on Special Marking Day, Holiday/Weekend, Double/Off-Day/Replacement.
    extra_by_key: dict[tuple[str, str], dict] = {}
    for coff in compensatory_off_collection.find(
        {
            "$or": [
                {"earnedDate": {"$gte": start, "$lte": end}},
                {"date": {"$gte": start, "$lte": end}},
            ],
            "status": {"$ne": "Cancelled"},
        }
    ).sort([("earnedDate", -1)]):
        eid = _clean(coff.get("employeeId"))
        c_date = _clean(coff.get("earnedDate") or coff.get("date"))
        if not eid or not c_date or not _matches_filters(eid):
            continue
        emp_info = employees.get(eid, {})
        ref = coff.get("reference") if isinstance(coff.get("reference"), dict) else {}
        ref_type = _clean(ref.get("type"))
        ref_source = _clean(ref.get("source"))
        prev_duty = _clean(ref.get("previousDuty"))
        assigned_duty = _clean(ref.get("assignedDuty"))
        reason = _clean(coff.get("reason") or ref.get("reason"))
        holiday_name = holidays.get(c_date, "")
        weekend = _is_weekend(c_date)
        in_shift = _is_in_shift_group_on(eid, c_date, shift_periods)
        matched_evs = _matching_events(c_date, emp_info, events)

        is_off_day_duty = _is_off_duty(prev_duty) or "rostered off" in reason.lower() or ref_type == "DutySwitch"
        is_double_duty = ref_type == "AdditionalManpower" or "double" in reason.lower() or ref_source == "Additional manpower deployment"
        is_holiday_ref = ref_type in {"Roster Holiday", "Roster Holiday Backfill"} or (bool(holiday_name) and holiday_name.lower() in reason.lower())

        if in_shift:
            # Shift group member: exclude Holiday/Training/normal Roster credits; keep only Normal OFF-day or Double duty
            if is_holiday_ref or not (is_off_day_duty or is_double_duty):
                continue
            category = "Double / Additional Duty (Shift)" if is_double_duty else "Off-Day Duty (Shift)"
        else:
            if matched_evs:
                category = "Special Marking Day Duty (Other)"
            elif is_holiday_ref or holiday_name:
                category = "Holiday Duty (Other)"
            elif weekend:
                category = "Weekend Duty (Other)"
            elif is_double_duty:
                category = "Double / Additional Duty (Other)"
            elif is_off_day_duty or ref_type == "Replacement":
                category = "Off-Day / Replacement Duty (Other)"
            else:
                category = ref_type or "Compensatory Duty (Other)"

        extra_by_key[(eid, c_date)] = {
            "id": str(coff["_id"]),
            "date": c_date,
            "employeeId": eid,
            "employeeName": _clean(coff.get("employeeName")) or emp_info.get("name") or eid,
            "designation": _clean(coff.get("designation")) or emp_info.get("designation"),
            "department": emp_info.get("department") or "",
            "dutyType": _clean(coff.get("dutyType")) or emp_info.get("dutyType"),
            "category": category,
            "previousDuty": prev_duty,
            "assignedDuty": assigned_duty,
            "forEmployee": _clean(ref.get("forEmployeeName") or ref.get("replacedEmployeeName") or ref.get("replacedEmployeeId")),
            "source": ref_source or ref_type or "C-OFF Earned",
            "reason": reason,
            "compOffStatus": _clean(coff.get("status")) or "Available",
            "holidayName": holiday_name,
            "isWeekend": weekend,
        }

    # 4. Duty change by Admin (excl. own exchanges & acting SIC, Night only) + Extraordinary Day Duty from duty_switch
    admin_duty_changes = []
    for sw in duty_switch_collection.find({"date": {"$gte": start, "$lte": end}}).sort([("changedOn", -1), ("date", -1)]):
        eid = _clean(sw.get("employeeId"))
        sw_date = _clean(sw.get("date"))
        if not eid or not sw_date or not _matches_filters(eid):
            continue

        emp_info = employees.get(eid, {})
        prev = sw.get("previous") if isinstance(sw.get("previous"), dict) else {}
        upd = sw.get("updated") if isinstance(sw.get("updated"), dict) else {}
        prev_duty = _clean(prev.get("assignedDuty"))
        upd_duty = _clean(upd.get("assignedDuty"))
        source = _clean(sw.get("source"))
        changed_by = _clean(sw.get("changedBy"))
        other_eid = _clean(sw.get("otherEmployeeId"))
        exchange_id = _clean(sw.get("exchangeId"))
        reason = _clean(sw.get("reason"))
        replaced_emp = _clean(sw.get("replacedEmployeeName") or sw.get("replacedEmployeeId"))
        holiday_name = holidays.get(sw_date, "")
        weekend = _is_weekend(sw_date)
        in_shift = _is_in_shift_group_on(eid, sw_date, shift_periods)
        matched_evs = _matching_events(sw_date, emp_info, events)

        is_own_exchange = (
            (exchange_id and exchange_id in own_exchange_ids)
            or (source == "Manpower exchange" and (not changed_by or changed_by in {eid, other_eid}))
            or (changed_by and changed_by == eid)
        )

        worked_from_off = _is_off_duty(prev_duty) and _is_working_duty(upd_duty)
        is_double_duty = source == "Additional manpower deployment" or "double" in reason.lower()
        is_for_other = source in EXTRA_DUTY_SOURCES or bool(replaced_emp) or bool(upd.get("replacementDuty"))

        if in_shift:
            qualifies_extra = not is_own_exchange and (worked_from_off or is_double_duty)
        else:
            qualifies_extra = not is_own_exchange and (
                (bool(matched_evs) and _is_working_duty(upd_duty))
                or worked_from_off
                or is_double_duty
                or (is_for_other and (holiday_name or weekend or _is_working_duty(upd_duty)))
            )

        if qualifies_extra:
            key = (eid, sw_date)
            if key not in extra_by_key:
                if in_shift:
                    cat = "Double / Additional Duty (Shift)" if is_double_duty else "Off-Day Duty (Shift)"
                elif matched_evs:
                    cat = "Special Marking Day Duty (Other)"
                elif holiday_name:
                    cat = "Holiday Duty (Other)"
                elif weekend:
                    cat = "Weekend Duty (Other)"
                elif is_double_duty:
                    cat = "Double / Additional Duty (Other)"
                elif worked_from_off:
                    cat = "Off-Day Duty (Other)"
                else:
                    cat = "Replacement Duty (Other)"
                extra_by_key[key] = {
                    "id": str(sw["_id"]),
                    "date": sw_date,
                    "employeeId": eid,
                    "employeeName": _clean(sw.get("employeeName")) or emp_info.get("name") or eid,
                    "designation": _clean(sw.get("designation")) or emp_info.get("designation"),
                    "department": emp_info.get("department") or "",
                    "dutyType": emp_info.get("dutyType"),
                    "category": cat,
                    "previousDuty": prev_duty,
                    "assignedDuty": upd_duty,
                    "forEmployee": replaced_emp or _clean(sw.get("otherEmployeeName")),
                    "source": source or "Duty Switch",
                    "reason": reason,
                    "compOffStatus": "—",
                    "holidayName": holiday_name,
                    "isWeekend": weekend,
                }
            else:
                existing_row = extra_by_key[key]
                if not existing_row["previousDuty"] and prev_duty:
                    existing_row["previousDuty"] = prev_duty
                if not existing_row["assignedDuty"] and upd_duty:
                    existing_row["assignedDuty"] = upd_duty
                if not existing_row["forEmployee"] and replaced_emp:
                    existing_row["forEmployee"] = replaced_emp

        src_lower = source.lower()
        is_acting_sic = (
            "acting sic" in src_lower
            or "acting-sic" in src_lower
            or "sic assignment" in src_lower
        )
        is_change_to_night = _norm_duty(upd_duty) in {"N", "NIGHT"}

        if not is_own_exchange and not is_acting_sic and is_change_to_night:
            actor_name = (employees.get(changed_by) or {}).get("name") or changed_by or "System / Admin"
            admin_duty_changes.append({
                "id": str(sw["_id"]),
                "date": sw_date,
                "employeeId": eid,
                "employeeName": _clean(sw.get("employeeName")) or emp_info.get("name") or eid,
                "designation": _clean(sw.get("designation")) or emp_info.get("designation"),
                "department": emp_info.get("department") or "",
                "previousDuty": prev_duty or "—",
                "updatedDuty": upd_duty or "—",
                "previousGroup": _clean(prev.get("groupName")),
                "updatedGroup": _clean(upd.get("groupName")),
                "source": source or "Admin Duty Change",
                "reason": reason,
                "changedBy": changed_by or "Admin",
                "changedByName": actor_name,
                "changedOn": _format_dt(sw.get("changedOn")),
                "otherEmployee": replaced_emp or _clean(sw.get("otherEmployeeName")),
            })

    # For Other (non-shift-group) employees: also capture duty on Special Marking Days from employee_daily_collection
    for ev in events:
        ev_start = max(start, ev["startDate"])
        ev_end = min(end, ev["endDate"])
        if ev_end < ev_start:
            continue
        for daily in employee_daily_collection.find(
            {"date": {"$gte": ev_start, "$lte": ev_end}},
            {"employeeId": 1, "name": 1, "date": 1, "assignedDuty": 1, "groupName": 1, "replacementDuty": 1},
        ):
            eid = _clean(daily.get("employeeId"))
            d_date = _clean(daily.get("date"))
            assigned = _clean(daily.get("assignedDuty"))
            if not eid or not d_date or not _matches_filters(eid):
                continue
            if _is_in_shift_group_on(eid, d_date, shift_periods):
                continue
            if not (_is_working_duty(assigned) or bool(daily.get("replacementDuty"))):
                continue
            emp_info = employees.get(eid, {})
            if not _matching_events(d_date, emp_info, [ev]):
                continue
            key = (eid, d_date)
            if key not in extra_by_key:
                extra_by_key[key] = {
                    "id": str(daily["_id"]),
                    "date": d_date,
                    "employeeId": eid,
                    "employeeName": _clean(daily.get("name")) or emp_info.get("name") or eid,
                    "designation": emp_info.get("designation") or "",
                    "department": emp_info.get("department") or "",
                    "dutyType": emp_info.get("dutyType") or "",
                    "category": "Special Marking Day Duty (Other)",
                    "previousDuty": "",
                    "assignedDuty": assigned or "Duty",
                    "forEmployee": "—",
                    "source": f"Special Event: {ev['title']}",
                    "reason": ev.get("reason") or f"Duty on special marked event ({ev['title']})",
                    "compOffStatus": "—",
                    "holidayName": holidays.get(d_date, ""),
                    "isWeekend": _is_weekend(d_date),
                }

    extra_duties = sorted(extra_by_key.values(), key=lambda r: (r["date"], r["employeeName"]), reverse=True)
    departments = sorted({emp["department"] for emp in employees.values() if emp["department"]})

    # Build consolidated single table per employee with breakup & drill-down rows
    emp_bucket: dict[str, dict] = {}

    def _ensure_emp(eid: str, fallback_name: str = "", fallback_desig: str = "", fallback_dept: str = "", fallback_group: str = "") -> dict:
        if eid not in emp_bucket:
            info = employees.get(eid, {})
            emp_bucket[eid] = {
                "employeeId": eid,
                "employeeName": info.get("name") or fallback_name or eid,
                "designation": info.get("designation") or fallback_desig,
                "department": info.get("department") or fallback_dept,
                "groupName": info.get("groupName") or fallback_group,
                "specialEventLeaveCount": 0,
                "otherPeriodLeaveCount": 0,
                "totalLeaveCount": 0,
                "extraDutyCount": 0,
                "adminDutyChangeCount": 0,
                "specialEventBreakup": {},
                "otherPeriodBreakup": {},
                "extraDutyBreakup": {},
                "adminDutyChangeBreakup": {},
                "specialEventLeaves": [],
                "otherPeriodLeaves": [],
                "extraDuties": [],
                "adminDutyChanges": [],
            }
        return emp_bucket[eid]

    for row in special_event_leaves:
        b = _ensure_emp(row["employeeId"], row["employeeName"], row["designation"], row["department"], row["groupName"])
        b["specialEventLeaves"].append(row)
        b["specialEventLeaveCount"] += 1
        b["totalLeaveCount"] += 1
        for ev_title in (row.get("specialEvents") or ["Special Event"]):
            b["specialEventBreakup"][ev_title] = b["specialEventBreakup"].get(ev_title, 0) + 1

    for row in other_period_leaves:
        b = _ensure_emp(row["employeeId"], row["employeeName"], row["designation"], row["department"], row["groupName"])
        b["otherPeriodLeaves"].append(row)
        b["otherPeriodLeaveCount"] += 1
        b["totalLeaveCount"] += 1
        ltype = row.get("leaveType") or "Other"
        b["otherPeriodBreakup"][ltype] = b["otherPeriodBreakup"].get(ltype, 0) + 1

    for row in extra_duties:
        b = _ensure_emp(row["employeeId"], row["employeeName"], row["designation"], row["department"])
        b["extraDuties"].append(row)
        b["extraDutyCount"] += 1
        cat = row.get("category") or "Extra Duty"
        b["extraDutyBreakup"][cat] = b["extraDutyBreakup"].get(cat, 0) + 1

    for row in admin_duty_changes:
        b = _ensure_emp(row["employeeId"], row["employeeName"], row["designation"], row["department"])
        b["adminDutyChanges"].append(row)
        b["adminDutyChangeCount"] += 1
        src = row.get("source") or "Admin Duty Change"
        b["adminDutyChangeBreakup"][src] = b["adminDutyChangeBreakup"].get(src, 0) + 1

    employee_rows = sorted(
        emp_bucket.values(),
        key=lambda r: (
            -(r["specialEventLeaveCount"] + r["otherPeriodLeaveCount"] + r["extraDutyCount"] + r["adminDutyChangeCount"]),
            r["employeeName"].lower(),
        ),
    )

    return {
        "startDate": start,
        "endDate": end,
        "departments": departments,
        "specialEvents": [
            {
                "id": ev["id"],
                "title": ev["title"],
                "startDate": ev["startDate"],
                "endDate": ev["endDate"],
                "active": ev["active"],
                "leaveBlocked": ev["leaveBlocked"],
                "departmentNames": ev["departmentNames"],
            }
            for ev in events
        ],
        "summary": {
            "employeeCount": len(employee_rows),
            "specialEventLeaveCount": len(special_event_leaves),
            "otherPeriodLeaveCount": len(other_period_leaves),
            "totalLeaveCount": len(special_event_leaves) + len(other_period_leaves),
            "extraDutyCount": len(extra_duties),
            "adminDutyChangeCount": len(admin_duty_changes),
        },
        "employeeRows": employee_rows,
        "specialEventLeaves": special_event_leaves,
        "otherPeriodLeaves": other_period_leaves,
        "extraDuties": extra_duties,
        "adminDutyChanges": admin_duty_changes,
    }

