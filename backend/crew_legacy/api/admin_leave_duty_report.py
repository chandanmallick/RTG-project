import re
from datetime import datetime, timedelta
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query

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
            "reportingOfficerId": 1,
            "reportingOfficer": 1,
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
        ro_obj = emp.get("reportingOfficer") if isinstance(emp.get("reportingOfficer"), dict) else {}
        ro_id = _clean(emp.get("reportingOfficerId") or ro_obj.get("employeeId") or ro_obj.get("userId"))
        employees[eid] = {
            "employeeId": eid,
            "name": _clean(emp.get("name")) or eid,
            "designation": _clean(emp.get("designation")),
            "department": dept_label,
            "functionIds": set(func_ids),
            "dutyType": _clean(emp.get("dutyType")),
            "groupName": _clean(emp.get("groupName")),
            "reportingOfficerId": ro_id,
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
            "negativeMarking": bool(item.get("negativeMarking", True)),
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
    negative_marking_events = [ev for ev in events if ev.get("negativeMarking", True)]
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
        matched_evs = _matching_events(lv_date, emp_info, negative_marking_events)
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
                "negativeMarking": bool(ev.get("negativeMarking", True)),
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



@router.get("/replacement-support-stats")
def get_admin_replacement_support_stats(
    startDate: str | None = Query(None),
    endDate: str | None = Query(None),
    user=Depends(get_authenticated_user),
):
    """Admin-only statistics comparing approved Leave & Training days against replacement coverage,
    shift vs general shift breakup, general shift member breakdown, department-wise support, and department-wise rejections.
    """
    if not is_admin(user):
        raise HTTPException(status_code=403, detail="Administrator access required.")

    from crew_legacy.database.database_mongo import (
        duty_denial_collection,
        training_nomination_history_collection,
    )

    today_dt = datetime.utcnow().date()
    start = _clean(startDate)[:10] or f"{today_dt.year}-01-01"
    end = _clean(endDate)[:10] or f"{today_dt.year}-12-31"
    if end < start:
        start, end = end, start

    shift_periods = _shift_group_periods()
    emp_dir, _ = _employee_lookup()

    def _emp_meta(eid: str, fallback_name: str = "") -> dict:
        meta = emp_dir.get(eid) or {}
        return {
            "employeeId": eid,
            "name": meta.get("name") or fallback_name or eid,
            "department": meta.get("department") or "Other / Unassigned",
            "designation": meta.get("designation") or "-",
        }

    # --- 1. Approved Leave Days ---
    leaves = list(leave_request_collection.find({
        "finalStatus": "Approved",
        "date": {"$gte": start, "$lte": end},
        "stationLeaveOnly": {"$ne": True},
    }))

    leave_approved_total = len(leaves)
    leave_approved_shift = 0
    leave_rep_other_shift = 0
    leave_rep_general = 0

    other_shift_by_shift: dict[str, dict] = {
        "Morning": {"shift": "Morning", "leaveCount": 0, "trainingCount": 0, "totalCount": 0},
        "Evening": {"shift": "Evening", "leaveCount": 0, "trainingCount": 0, "totalCount": 0},
        "Night": {"shift": "Night", "leaveCount": 0, "trainingCount": 0, "totalCount": 0},
    }
    other_shift_by_group: dict[str, dict] = {}
    emp_group_map: dict[str, str] = {}
    for grp in roster_group_collection.find({"isActive": True}, {"groupName": 1, "shiftInCharge": 1, "members": 1}):
        gname = _clean(grp.get("groupName"))
        if not gname:
            continue
        for person in [grp.get("shiftInCharge") or {}, *(grp.get("members") or [])]:
            peid = _clean(person.get("employeeId") or person.get("userId") or person.get("id"))
            if peid:
                emp_group_map[peid] = gname

    def _norm_shift_bucket(raw_shift: str) -> str:
        s_low = _clean(raw_shift).lower()
        if s_low.startswith("m") or "morning" in s_low:
            return "Morning"
        if s_low.startswith("e") or "evening" in s_low:
            return "Evening"
        if s_low.startswith("n") or "night" in s_low:
            return "Night"
        return "Other"

    daily_rep_shift_map: dict[tuple[str, str], str] = {}
    daily_assigned_shift_map: dict[tuple[str, str], str] = {}
    for ddoc in employee_daily_collection.find(
        {"date": {"$gte": start, "$lte": end}},
        {"employeeId": 1, "date": 1, "assignedDuty": 1, "replacementDuty": 1},
    ):
        deid = _clean(ddoc.get("employeeId"))
        ddt = _clean(ddoc.get("date"))[:10]
        aduty = _clean(ddoc.get("assignedDuty"))
        if deid and ddt and aduty:
            if ddoc.get("replacementDuty"):
                daily_rep_shift_map[(deid, ddt)] = aduty
            else:
                daily_assigned_shift_map[(deid, ddt)] = aduty

    shift_leave_map: dict[str, int] = {"Morning": 0, "Evening": 0, "Night": 0}
    group_training_map: dict[str, int] = {}
    leaderboard_map: dict[str, dict] = {}

    def _record_leaderboard(rid: str, r_name: str, kind: str, source_lbl: str):
        rmeta = _emp_meta(rid, r_name)
        lb = leaderboard_map.setdefault(rid, {
            "employeeId": rid,
            "name": rmeta["name"],
            "department": rmeta["department"],
            "designation": rmeta["designation"],
            "source": source_lbl,
            "leaveCount": 0,
            "trainingCount": 0,
            "totalCount": 0,
        })
        if lb["source"] != source_lbl and source_lbl == "Shift":
            lb["source"] = "Shift"
        if kind == "Leave":
            lb["leaveCount"] += 1
        else:
            lb["trainingCount"] += 1
        lb["totalCount"] += 1

    def _record_other_shift_breakup(rid: str, kind: str, raw_shift: str):
        sb = _norm_shift_bucket(raw_shift)
        bucket = other_shift_by_shift.setdefault(sb, {"shift": sb, "leaveCount": 0, "trainingCount": 0, "totalCount": 0})
        if kind == "Leave":
            bucket["leaveCount"] += 1
        else:
            bucket["trainingCount"] += 1
        bucket["totalCount"] += 1

        grp_name = emp_group_map.get(rid) or "Other Shift Group"
        g_entry = other_shift_by_group.setdefault(grp_name, {"groupName": grp_name, "leaveCount": 0, "trainingCount": 0, "totalCount": 0})
        if kind == "Leave":
            g_entry["leaveCount"] += 1
        else:
            g_entry["trainingCount"] += 1
        g_entry["totalCount"] += 1

    gen_rep_map: dict[str, dict] = {}
    dept_sup_map: dict[str, dict] = {}
    ro_sup_map: dict[str, dict] = {}

    def _record_general_support(rid: str, r_name: str, d_str: str, kind: str, for_name: str, shift_lbl: str):
        rmeta = _emp_meta(rid, r_name)
        dept = rmeta["department"]
        entry = gen_rep_map.setdefault(rid, {
            "employeeId": rid,
            "name": rmeta["name"],
            "department": dept,
            "designation": rmeta["designation"],
            "leaveCount": 0,
            "trainingCount": 0,
            "totalCount": 0,
            "items": [],
        })
        if kind == "Leave":
            entry["leaveCount"] += 1
        else:
            entry["trainingCount"] += 1
        entry["totalCount"] += 1
        entry["items"].append({
            "date": d_str,
            "type": kind,
            "forEmployee": for_name,
            "shift": shift_lbl or "-",
        })

        d_entry = dept_sup_map.setdefault(dept, {
            "department": dept,
            "leaveCount": 0,
            "trainingCount": 0,
            "supportCount": 0,
            "_members": set(),
        })
        if kind == "Leave":
            d_entry["leaveCount"] += 1
        else:
            d_entry["trainingCount"] += 1
        d_entry["supportCount"] += 1
        d_entry["_members"].add(rid)

        ro_id = _clean((emp_dir.get(rid) or {}).get("reportingOfficerId"))
        ro_key = ro_id or "UNASSIGNED"
        ro_meta = _emp_meta(ro_id) if ro_id else {
            "employeeId": "-",
            "name": "Unassigned RO",
            "department": dept,
            "designation": "-",
        }
        ro_s_entry = ro_sup_map.setdefault(ro_key, {
            "officerId": ro_meta["employeeId"],
            "name": ro_meta["name"],
            "department": ro_meta["department"],
            "designation": ro_meta["designation"],
            "leaveCount": 0,
            "trainingCount": 0,
            "supportCount": 0,
            "_members": set(),
            "items": [],
        })
        if kind == "Leave":
            ro_s_entry["leaveCount"] += 1
        else:
            ro_s_entry["trainingCount"] += 1
        ro_s_entry["supportCount"] += 1
        ro_s_entry["_members"].add(rid)
        ro_s_entry["items"].append({
            "date": d_str,
            "type": kind,
            "forEmployee": for_name,
            "shift": f"{shift_lbl or '-'} ({rmeta['name']})",
        })

    # --- Lead-Time Tracking (days before duty date replacement notification was sent) ---
    lead_time_by_dept: dict[str, dict] = {}
    lead_time_all_days: list[int] = []

    def _to_date_obj(raw_ts):
        if raw_ts is None:
            return None
        if isinstance(raw_ts, datetime):
            return raw_ts.date()
        txt = _clean(raw_ts)
        if not txt:
            return None
        for fmt in ("%Y-%m-%dT%H:%M:%S", "%Y-%m-%d %H:%M:%S", "%Y-%m-%d"):
            try:
                return datetime.strptime(txt[:len(fmt) + 2].replace("Z", "")[:19] if "T" in fmt else txt[:10], fmt).date()
            except Exception:
                continue
        return None

    def _record_lead_time(
        rid: str,
        r_name: str,
        duty_date_str: str,
        sent_raw,
        kind: str,
        for_name: str,
        shift_lbl: str,
    ):
        sent_dt = _to_date_obj(sent_raw)
        duty_dt = _to_date_obj(duty_date_str)
        if not sent_dt or not duty_dt:
            return
        days_before = (duty_dt - sent_dt).days
        # Guard against obviously corrupt dates (>365d ahead or <-180d)
        if days_before > 365 or days_before < -180:
            return
        rmeta = _emp_meta(rid, r_name)
        dept = rmeta["department"]
        lead_time_all_days.append(days_before)
        entry = lead_time_by_dept.setdefault(dept, {
            "department": dept,
            "days": [],
            "leaveCount": 0,
            "trainingCount": 0,
            "postFactoCount": 0,
            "sameDayCount": 0,
            "oneToThreeDaysCount": 0,
            "fourToSevenDaysCount": 0,
            "overSevenDaysCount": 0,
            "items": [],
        })
        entry["days"].append(days_before)
        if kind == "Leave":
            entry["leaveCount"] += 1
        else:
            entry["trainingCount"] += 1
        if days_before < 0:
            entry["postFactoCount"] += 1
        elif days_before == 0:
            entry["sameDayCount"] += 1
        elif days_before <= 3:
            entry["oneToThreeDaysCount"] += 1
        elif days_before <= 7:
            entry["fourToSevenDaysCount"] += 1
        else:
            entry["overSevenDaysCount"] += 1
        entry["items"].append({
            "date": duty_date_str,
            "sentOn": sent_dt.strftime("%Y-%m-%d"),
            "daysBefore": days_before,
            "type": kind,
            "employeeId": rid,
            "employeeName": rmeta["name"],
            "forEmployee": for_name,
            "shift": shift_lbl or "-",
        })

    for lv in leaves:
        eid = _clean(lv.get("employeeId"))
        d_str = _clean(lv.get("date"))[:10]
        is_shift_applicant = _is_in_shift_group_on(eid, d_str, shift_periods)
        if is_shift_applicant:
            leave_approved_shift += 1
            lv_sb = _norm_shift_bucket(_clean(lv.get("assignedDuty") or lv.get("shift") or daily_assigned_shift_map.get((eid, d_str)) or ""))
            shift_leave_map[lv_sb] = shift_leave_map.get(lv_sb, 0) + 1

        rep = lv.get("replacement") or lv.get("replacementEmployee") or {}
        rid = _clean(rep.get("employeeId"))
        if rid:
            _record_lead_time(
                rid,
                _clean(rep.get("name")),
                d_str,
                rep.get("assignedOn") or lv.get("updatedOn") or lv.get("createdOn"),
                "Leave",
                _clean(lv.get("name") or eid),
                _clean(rep.get("assignedDuty") or lv.get("assignedDuty") or lv.get("shift") or ""),
            )
            if _is_in_shift_group_on(rid, d_str, shift_periods):
                leave_rep_other_shift += 1
                _record_other_shift_breakup(rid, "Leave", _clean(lv.get("assignedDuty") or lv.get("shift") or daily_rep_shift_map.get((rid, d_str)) or ""))
                _record_leaderboard(rid, _clean(rep.get("name")), "Leave", "Shift")
            else:
                leave_rep_general += 1
                _record_general_support(
                    rid,
                    _clean(rep.get("name")),
                    d_str,
                    "Leave",
                    _clean(lv.get("name") or eid),
                    _clean(lv.get("assignedDuty") or lv.get("shift") or ""),
                )
                _record_leaderboard(rid, _clean(rep.get("name")), "Leave", "General")

    # --- 2. Approved Training Days ---
    trainings = list(training_nomination_history_collection.find({"status": "Approved"}))
    training_approved_total = 0
    training_approved_shift = 0
    tr_rep_other_shift = 0
    tr_rep_general = 0

    for tr in trainings:
        dates = list(tr.get("selectedDates") or [])
        if not dates and tr.get("startDate"):
            try:
                s_dt = datetime.strptime(_clean(tr["startDate"])[:10], "%Y-%m-%d").date()
                e_dt = datetime.strptime(_clean(tr.get("endDate") or tr["startDate"])[:10], "%Y-%m-%d").date()
                dates = [(s_dt + timedelta(days=i)).strftime("%Y-%m-%d") for i in range((e_dt - s_dt).days + 1)]
            except Exception:
                dates = []

        eid = _clean(tr.get("employeeId"))
        req_dates_set = set(tr.get("replacementRequiredDates") or [])
        rep_by_date = tr.get("replacementByDate") or {}
        duty_by_date = tr.get("replacementAssignedDutyByDate") or {}

        for d_raw in dates:
            d_str = _clean(d_raw)[:10]
            if not d_str or not (start <= d_str <= end):
                continue
            training_approved_total += 1
            if _is_in_shift_group_on(eid, d_str, shift_periods):
                training_approved_shift += 1
                tr_grp = emp_group_map.get(eid) or _clean((emp_dir.get(eid) or {}).get("groupName")) or "Other Shift Group"
                group_training_map[tr_grp] = group_training_map.get(tr_grp, 0) + 1

            rep = rep_by_date.get(d_str) or tr.get("replacementEmployee") or {}
            rid = _clean(rep.get("employeeId"))
            has_rep_flag = bool(tr.get("replacementRequired")) or (d_str in req_dates_set) or (d_str in rep_by_date)
            if rid and has_rep_flag:
                tr_hist = tr.get("replacementDecisionHistory") or []
                tr_sent = (
                    rep.get("assignedOn")
                    or (tr_hist[-1].get("decidedOn") or tr_hist[-1].get("timestamp") or tr_hist[-1].get("date") if tr_hist and isinstance(tr_hist[-1], dict) else None)
                    or tr.get("approvedOn")
                    or tr.get("updatedOn")
                    or tr.get("createdOn")
                )
                _record_lead_time(
                    rid,
                    _clean(rep.get("name")),
                    d_str,
                    tr_sent,
                    "Training",
                    _clean(tr.get("employeeName") or eid),
                    _clean(duty_by_date.get(d_str) or tr.get("workflowKind") or "Training"),
                )
                if _is_in_shift_group_on(rid, d_str, shift_periods):
                    tr_rep_other_shift += 1
                    _record_other_shift_breakup(rid, "Training", _clean(duty_by_date.get(d_str) or tr.get("workflowKind") or ""))
                    _record_leaderboard(rid, _clean(rep.get("name")), "Training", "Shift")
                else:
                    tr_rep_general += 1
                    _record_general_support(
                        rid,
                        _clean(rep.get("name")),
                        d_str,
                        "Training",
                        _clean(tr.get("employeeName") or eid),
                        _clean(duty_by_date.get(d_str) or tr.get("workflowKind") or "Training"),
                    )
                    _record_leaderboard(rid, _clean(rep.get("name")), "Training", "General")

    leave_rep_total = leave_rep_other_shift + leave_rep_general
    training_rep_total = tr_rep_other_shift + tr_rep_general
    total_approved_shift = leave_approved_shift + training_approved_shift
    total_approved_all = leave_approved_total + training_approved_total
    rep_given_total = leave_rep_total + training_rep_total
    rep_other_shift_total = leave_rep_other_shift + tr_rep_other_shift
    rep_general_total = leave_rep_general + tr_rep_general

    # --- 3. Department-Wise Rejections / Denials (exclude routine Admin deletes/corrections/shift drags) ---
    all_denials = list(duty_denial_collection.find({"date": {"$gte": start, "$lte": end}}).sort("date", -1))
    routine_admin_deletes = sum(1 for dn in all_denials if dn.get("isAdminRoutineDelete"))
    denials = [dn for dn in all_denials if not dn.get("isAdminRoutineDelete")]
    dept_rej_map: dict[str, dict] = {}
    for dn in denials:
        eid = _clean(dn.get("employeeId"))
        emeta = _emp_meta(eid, _clean(dn.get("employeeName")))
        dept = emeta["department"]
        role_d = _clean(dn.get("deniedByRole")).lower()
        status_d = _clean(dn.get("status") or ("Denied by Admin" if "admin" in role_d else "Denied"))
        row = dept_rej_map.setdefault(dept, {
            "department": dept,
            "totalCount": 0,
            "adminDenials": 0,
            "officerDenials": 0,
            "employeeDenials": 0,
            "items": [],
        })
        row["totalCount"] += 1
        if "admin" in role_d:
            row["adminDenials"] += 1
        elif "employee" in role_d:
            row["employeeDenials"] += 1
        else:
            row["officerDenials"] += 1

        proof = dn.get("proofFile")
        denied_by_id = _clean(dn.get("deniedBy"))
        denied_by_meta = _emp_meta(denied_by_id, _clean(dn.get("deniedByName"))) if denied_by_id else {"name": "-"}
        row["items"].append({
            "id": str(dn.get("_id") or ""),
            "employeeId": eid,
            "employeeName": emeta["name"],
            "date": _clean(dn.get("date"))[:10],
            "shift": _clean(dn.get("shift") or "-"),
            "reason": _clean(dn.get("reason") or "-"),
            "deniedBy": denied_by_id or "-",
            "deniedByName": denied_by_meta["name"] if denied_by_id else "-",
            "deniedByRole": _clean(dn.get("deniedByRole") or "-"),
            "actedByAdmin": _clean(dn.get("actedByAdmin") or ""),
            "isAdminRoutineDelete": bool(dn.get("isAdminRoutineDelete")),
            "status": status_d,
            "proofUrl": f"/api/crew/special-events/daily-assignment/proof/{dn['_id']}" if proof else None,
            "proofName": _clean((proof or {}).get("name")),
        })

    general_shift_replacements = sorted(
        gen_rep_map.values(),
        key=lambda x: (-x["totalCount"], x["department"], x["name"]),
    )
    for g in general_shift_replacements:
        g["items"].sort(key=lambda x: x["date"], reverse=True)

    dept_general_staff: dict[str, int] = {}
    for _eid, _meta in emp_dir.items():
        _dept = _meta.get("department") or "Other / Unassigned"
        if _dept.strip().lower() == "system operation":
            if _is_in_shift_group_on(_eid, end, shift_periods):
                continue
        dept_general_staff[_dept] = dept_general_staff.get(_dept, 0) + 1

    department_support = []
    for d_entry in dept_sup_map.values():
        cnt = d_entry["supportCount"]
        g_staff = dept_general_staff.get(d_entry["department"], 0)
        norm_factor = round(cnt / g_staff, 2) if g_staff > 0 else 0.0
        department_support.append({
            "department": d_entry["department"],
            "leaveCount": d_entry["leaveCount"],
            "trainingCount": d_entry["trainingCount"],
            "supportCount": cnt,
            "uniqueMembers": len(d_entry["_members"]),
            "totalGeneralStaff": g_staff,
            "normalizedFactor": norm_factor,
            "sharePct": round((cnt / rep_general_total) * 100.0, 1) if rep_general_total > 0 else 0.0,
        })
    department_support.sort(key=lambda x: (-x["supportCount"], x["department"]))

    reporting_officer_support = []
    for r_entry in ro_sup_map.values():
        cnt = r_entry["supportCount"]
        r_entry["items"].sort(key=lambda x: x["date"], reverse=True)
        reporting_officer_support.append({
            "officerId": r_entry["officerId"],
            "name": r_entry["name"],
            "department": r_entry["department"],
            "designation": r_entry["designation"],
            "leaveCount": r_entry["leaveCount"],
            "trainingCount": r_entry["trainingCount"],
            "supportCount": cnt,
            "uniqueMembers": len(r_entry["_members"]),
            "sharePct": round((cnt / rep_general_total) * 100.0, 1) if rep_general_total > 0 else 0.0,
            "items": r_entry["items"],
        })
    reporting_officer_support.sort(key=lambda x: (-x["supportCount"], x["name"]))

    department_rejections = sorted(
        dept_rej_map.values(),
        key=lambda x: (-x["totalCount"], x["department"]),
    )

    # --- 4. Crew Manager Scorecard ---
    deployment_ratio_pct = round((rep_given_total / total_approved_shift) * 100.0, 1) if total_approved_shift > 0 else 0.0
    less_deployment_score = round(max(0.0, 100.0 - deployment_ratio_pct), 1)
    other_dept_deployments = sum(
        d["supportCount"] for d in department_support
        if str(d["department"]).strip().lower() != "system operation"
    )
    so_general_deployments = sum(
        d["supportCount"] for d in department_support
        if str(d["department"]).strip().lower() == "system operation"
    )
    other_dept_share_pct = round((other_dept_deployments / rep_general_total) * 100.0, 1) if rep_general_total > 0 else 0.0
    other_dept_score = round(min(100.0, other_dept_share_pct * 2.0), 1)
    overall_manager_score = round((0.6 * less_deployment_score) + (0.4 * other_dept_score), 1)

    crew_manager_scorecard = {
        "overallScore": overall_manager_score,
        "lessDeploymentScore": less_deployment_score,
        "deploymentRatioPct": deployment_ratio_pct,
        "otherDeptScore": other_dept_score,
        "otherDeptSharePct": other_dept_share_pct,
        "otherDeptDeployments": other_dept_deployments,
        "soGeneralDeployments": so_general_deployments,
        "totalShiftAbsences": total_approved_shift,
        "replacementGivenTotal": rep_given_total,
    }

    # --- 5. Reporting Officer Rejection-Wise Score ---
    ro_map: dict[str, dict] = {}

    def _ensure_ro(oid: str) -> dict:
        meta = _emp_meta(oid)
        return ro_map.setdefault(oid, {
            "officerId": oid,
            "name": meta["name"],
            "department": meta["department"],
            "designation": meta["designation"],
            "dutyDenials": 0,
            "leaveRejections": 0,
            "totalRejections": 0,
            "roles": set(),
            "items": [],
        })

    # Seed known reporting officers from employees & leave requests
    for emp_doc in employee_collection.find({}, {"userId": 1, "reportingOfficer": 1, "reportingOfficerId": 1}):
        for rf in (emp_doc.get("reportingOfficerId"), (emp_doc.get("reportingOfficer") or {}).get("employeeId") if isinstance(emp_doc.get("reportingOfficer"), dict) else None):
            rf_id = _clean(rf)
            if rf_id:
                _ensure_ro(rf_id)

    for dn in denials:
        if dn.get("isAdminRoutineDelete"):
            continue
        role_d = _clean(dn.get("deniedByRole")).lower()
        if role_d == "employee":
            continue
        by_id = _clean(dn.get("deniedBy"))
        if not by_id:
            continue
        row = _ensure_ro(by_id)
        row["dutyDenials"] += 1
        row["totalRejections"] += 1
        if dn.get("deniedByRole"):
            row["roles"].add(_clean(dn.get("deniedByRole")))
        eid_d = _clean(dn.get("employeeId"))
        emeta_d = _emp_meta(eid_d, _clean(dn.get("employeeName")))
        proof_d = dn.get("proofFile")
        status_d = _clean(dn.get("status") or ("Denied by Admin" if "admin" in role_d else "Denied"))
        row["items"].append({
            "id": str(dn.get("_id") or ""),
            "employeeId": eid_d,
            "employeeName": emeta_d["name"],
            "date": _clean(dn.get("date"))[:10],
            "shift": _clean(dn.get("shift") or "-"),
            "reason": _clean(dn.get("reason") or "-"),
            "deniedBy": by_id,
            "deniedByName": row["name"],
            "deniedByRole": _clean(dn.get("deniedByRole") or "-"),
            "actedByAdmin": _clean(dn.get("actedByAdmin") or ""),
            "isAdminRoutineDelete": bool(dn.get("isAdminRoutineDelete")),
            "status": status_d,
            "proofUrl": f"/api/crew/special-events/daily-assignment/proof/{dn['_id']}" if proof_d else None,
            "proofName": _clean((proof_d or {}).get("name")),
        })

    # Leave rejections are excluded; track only replacement duty denials/revocations by Reporting/HOD/Interim officers

    max_ro_rej = max((r["totalRejections"] for r in ro_map.values()), default=0)
    reporting_officer_rejections = []
    for r in ro_map.values():
        tot = r["totalRejections"]
        rej_pct_of_max = round((tot / max_ro_rej) * 100.0, 1) if max_ro_rej > 0 else 0.0
        discipline_score = round(max(0.0, 100.0 - tot * 5.0), 1)
        reporting_officer_rejections.append({
            "officerId": r["officerId"],
            "name": r["name"],
            "department": r["department"],
            "designation": r["designation"],
            "dutyDenials": r["dutyDenials"],
            "leaveRejections": r["leaveRejections"],
            "totalRejections": tot,
            "rejectionIntensityPct": rej_pct_of_max,
            "disciplineScore": discipline_score,
            "roles": sorted(r["roles"]),
            "items": r["items"],
        })
    reporting_officer_rejections.sort(key=lambda x: (-x["totalRejections"], x["name"]))

    other_shift_shift_list = [
        v for v in other_shift_by_shift.values()
        if v["totalCount"] > 0 or v["shift"] in {"Morning", "Evening", "Night"}
    ]
    other_shift_group_list = sorted(other_shift_by_group.values(), key=lambda x: (-x["totalCount"], x["groupName"]))

    department_lead_time = []
    for entry in lead_time_by_dept.values():
        dlist = entry["days"]
        adv_list = [v for v in dlist if v >= 0]
        tot = len(dlist)
        adv_tot = len(adv_list)
        adv3 = sum(1 for v in adv_list if v >= 3)
        entry["items"].sort(key=lambda x: x["date"], reverse=True)
        department_lead_time.append({
            "department": entry["department"],
            "totalReplacements": tot,
            "advanceTracked": adv_tot,
            "postFactoCount": entry["postFactoCount"],
            "leaveCount": entry["leaveCount"],
            "trainingCount": entry["trainingCount"],
            "avgDaysBefore": round(sum(adv_list) / adv_tot, 1) if adv_tot > 0 else 0.0,
            "minDaysBefore": min(adv_list) if adv_tot > 0 else 0,
            "maxDaysBefore": max(adv_list) if adv_tot > 0 else 0,
            "sameDayCount": entry["sameDayCount"],
            "oneToThreeDaysCount": entry["oneToThreeDaysCount"],
            "fourToSevenDaysCount": entry["fourToSevenDaysCount"],
            "overSevenDaysCount": entry["overSevenDaysCount"],
            "pctAdvance3Plus": round((adv3 / adv_tot) * 100.0, 1) if adv_tot > 0 else 0.0,
            "items": entry["items"],
        })
    department_lead_time.sort(key=lambda x: (-x["advanceTracked"], -x["totalReplacements"], x["department"]))

    adv_all = [v for v in lead_time_all_days if v >= 0]
    tot_lt = len(lead_time_all_days)
    adv_lt = len(adv_all)
    lead_time_summary = {
        "totalTracked": tot_lt,
        "advanceTracked": adv_lt,
        "postFactoCount": sum(1 for v in lead_time_all_days if v < 0),
        "avgDaysBefore": round(sum(adv_all) / adv_lt, 1) if adv_lt > 0 else 0.0,
        "minDaysBefore": min(adv_all) if adv_lt > 0 else 0,
        "maxDaysBefore": max(adv_all) if adv_lt > 0 else 0,
        "sameDayCount": sum(1 for v in lead_time_all_days if v == 0),
        "overSevenDaysCount": sum(1 for v in lead_time_all_days if v > 7),
        "pctAdvance3Plus": round((sum(1 for v in adv_all if v >= 3) / adv_lt) * 100.0, 1) if adv_lt > 0 else 0.0,
    }

    return {
        "startDate": start,
        "endDate": end,
        "summary": {
            "leaveApprovedTotal": leave_approved_total,
            "leaveApprovedShift": leave_approved_shift,
            "leaveReplacementGiven": leave_rep_total,
            "leaveRepOtherShift": leave_rep_other_shift,
            "leaveRepGeneral": leave_rep_general,
            "trainingApprovedTotal": training_approved_total,
            "trainingApprovedShift": training_approved_shift,
            "trainingReplacementGiven": training_rep_total,
            "trRepOtherShift": tr_rep_other_shift,
            "trRepGeneral": tr_rep_general,
            "totalApprovedShift": total_approved_shift,
            "totalApprovedAll": total_approved_all,
            "replacementGivenTotal": rep_given_total,
            "repFromOtherShift": rep_other_shift_total,
            "repFromGeneralShift": rep_general_total,
            "withoutReplacementShift": max(0, total_approved_shift - rep_given_total),
            "coveragePctShift": deployment_ratio_pct,
            "totalRejections": len(denials),
            "routineAdminDeletes": routine_admin_deletes,
        },
        "otherShiftByShift": other_shift_shift_list,
        "otherShiftByGroup": other_shift_group_list,
        "crewManagerScorecard": crew_manager_scorecard,
        "reportingOfficerRejections": reporting_officer_rejections,
        "generalShiftReplacements": general_shift_replacements,
        "departmentSupport": department_support,
        "reportingOfficerSupport": reporting_officer_support,
        "departmentRejections": department_rejections,
        "shiftWiseLeave": [
            {"shift": k, "count": v}
            for k, v in shift_leave_map.items()
            if v > 0 or k in {"Morning", "Evening", "Night"}
        ],
        "shiftWiseTraining": [
            {"shift": k, "count": v, "groupName": k}
            for k, v in sorted(group_training_map.items(), key=lambda item: item[0])
            if v > 0
        ],
        "topReplacementLeaderboard": sorted(
            [v for v in leaderboard_map.values() if v["source"] == "General"],
            key=lambda x: (-x["totalCount"], x["name"]),
        )[:25],
        "changedDutyLeaderboard": sorted(
            [v for v in leaderboard_map.values() if v["source"] == "Shift"],
            key=lambda x: (-x["totalCount"], x["name"]),
        )[:25],
        "leadTimeSummary": lead_time_summary,
        "departmentLeadTime": department_lead_time,
    }


@router.put("/duty-denials/{denial_id}/on-behalf")
def update_duty_denial_on_behalf(
    denial_id: str,
    payload: dict,
    user=Depends(get_authenticated_user),
):
    """Admin-only: reassign `onBehalfOf` / `deniedBy` on an existing duty denial record."""
    if not is_admin(user):
        raise HTTPException(status_code=403, detail="Administrator access required.")
    from bson import ObjectId
    from crew_legacy.database.database_mongo import duty_denial_collection
    if not ObjectId.is_valid(denial_id):
        raise HTTPException(status_code=400, detail="Invalid denial ID.")

    ob_id = _clean((payload or {}).get("onBehalfOfEmployeeId"))
    mark_routine = bool((payload or {}).get("isAdminRoutineDelete", False))
    actor_id = _clean(user.get("employeeId") or user.get("userId") or "ADMIN")

    if mark_routine or not ob_id:
        duty_denial_collection.update_one(
            {"_id": ObjectId(denial_id)},
            {"$set": {
                "isAdminRoutineDelete": True,
                "actedByAdmin": actor_id,
                "onBehalfOf": None,
            }},
        )
        return {"success": True, "message": "Marked as routine Admin deletion."}

    emp_doc = employee_collection.find_one({"$or": [{"userId": ob_id}, {"employeeId": ob_id}]}) or {}
    ob_name = _clean(emp_doc.get("name")) or ob_id
    ob_dept = _clean(emp_doc.get("department")) or "-"
    ob_role = _clean((payload or {}).get("role")) or "Reporting/HOD Officer"
    duty_denial_collection.update_one(
        {"_id": ObjectId(denial_id)},
        {"$set": {
            "deniedBy": ob_id,
            "deniedByName": ob_name,
            "deniedByRole": ob_role,
            "actedByAdmin": actor_id,
            "onBehalfOf": {
                "employeeId": ob_id,
                "name": ob_name,
                "department": ob_dept,
                "role": ob_role,
            },
            "isAdminRoutineDelete": False,
        }},
    )
    return {"success": True, "message": f"Updated rejection attribution to {ob_name} ({ob_id})."}
