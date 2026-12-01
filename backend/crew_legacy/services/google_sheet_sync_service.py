import calendar
import logging
import threading
from datetime import datetime
import requests
from crew_legacy.database.database_mongo import (
    employee_daily_collection,
    leave_request_collection,
    employee_collection,
    roster_master_collection,
    roster_group_collection,
    system_settings_collection,
)

logger = logging.getLogger(__name__)

DEFAULT_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbxYZAOYhNtS8vtgslliImlx40DRViwv0eFagFixKH-RuK67QSBHCJ6cpCSbn1RX9jIA8w/exec"

MONTH_NAMES_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
MONTH_NAMES_FULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

DUTY_CODE_MAP = {
    "M1": "Morning",
    "M2": "Morning",
    "M": "Morning",
    "MORNING": "Morning",
    "E1": "Evening",
    "E2": "Evening",
    "E": "Evening",
    "EVENING": "Evening",
    "N1": "Night",
    "N2": "Night",
    "N": "Night",
    "NIGHT": "Night",
    "O1": "OFF",
    "O2": "OFF",
    "OFF": "OFF",
    "G": "General",
    "GEN": "General",
    "GENERAL": "General",
}


def get_google_sheet_config() -> dict:
    """Retrieve Google Sheet sync config from system settings."""
    try:
        setting = system_settings_collection.find_one({"type": "google_sheet_config"}) or {}
        return {
            "webhookUrl": str(setting.get("webhookUrl") or DEFAULT_WEBAPP_URL).strip(),
            "secret": str(setting.get("secret") or "").strip(),
            "enableInboundPolling": bool(setting.get("enableInboundPolling", False)),
            "leaveFormUrl": str(setting.get("leaveFormUrl") or "").strip(),
            "lastSyncAt": setting.get("lastSyncAt"),
            "lastPullAt": setting.get("lastPullAt"),
        }
    except Exception:
        return {"webhookUrl": DEFAULT_WEBAPP_URL, "secret": "", "enableInboundPolling": False}


def get_webhook_url() -> str:
    """Retrieve webhook URL from system settings or default."""
    return get_google_sheet_config()["webhookUrl"]


def get_sheet_tab_name(year: int, month: int) -> str:
    """Returns Google Sheet tab name, e.g. 'Nov 26'."""
    short_m = MONTH_NAMES_SHORT[month - 1]
    short_y = str(year)[-2:]
    return f"{short_m} {short_y}"


def push_to_google_sheet(payload: dict) -> dict:
    """Synchronously send payload to Google Apps Script Webhook."""
    cfg = get_google_sheet_config()
    url = cfg["webhookUrl"]
    if cfg.get("secret") and "secret" not in payload:
        payload = {**payload, "secret": cfg["secret"]}
    try:
        resp = requests.post(url, json=payload, timeout=60, allow_redirects=True)
        resp.raise_for_status()
        data = resp.json()
        system_settings_collection.update_one(
            {"type": "google_sheet_config"},
            {"$set": {"lastSyncAt": datetime.utcnow()}},
            upsert=True,
        )
        return data
    except Exception as exc:
        logger.error(f"[GoogleSheetSync] Error pushing to Google Sheet: {exc}")
        return {"status": "error", "message": str(exc)}


def push_to_google_sheet_async(payload: dict):
    """Fire-and-forget background push to avoid blocking API responses."""
    def _run():
        try:
            res = push_to_google_sheet(payload)
            logger.info(f"[GoogleSheetSync] Background sync result: {res}")
        except Exception as err:
            logger.error(f"[GoogleSheetSync] Background sync failed: {err}")

    thread = threading.Thread(target=_run, daemon=True)
    thread.start()


def sync_leave_or_replacement_update(
    date_str: str,
    employee_id: str,
    duty_or_leave: str,
    is_leave: bool = False,
    is_replacement: bool = False,
    employee_name: str = "",
    note: str = "",
):
    """Push a single leave, replacement, or duty change to the corresponding monthly sheet."""
    try:
        dt = datetime.strptime(date_str, "%Y-%m-%d")
        year, month = dt.year, dt.month
        sheet_name = get_sheet_tab_name(year, month)

        emp = employee_collection.find_one({"$or": [{"userId": employee_id}, {"employeeId": employee_id}]}) or {}
        if not employee_name:
            employee_name = emp.get("name") or employee_id

        payload = {
            "action": "upsert_cells",
            "sheetName": sheet_name,
            "month": month,
            "year": year,
            "updates": [
                {
                    "employeeId": employee_id,
                    "employeeName": employee_name,
                    "designation": emp.get("designation") or "",
                    "groupName": emp.get("groupName") or "",
                    "date": date_str,
                    "duty": duty_or_leave,
                    "isLeave": is_leave,
                    "isReplacement": is_replacement,
                    "note": note,
                }
            ],
        }
        push_to_google_sheet_async(payload)
    except Exception as exc:
        logger.error(f"[GoogleSheetSync] Failed to queue sync for {employee_id} on {date_str}: {exc}")


def sync_month_to_sheet(year: int, month: int, force_recreate: bool = False) -> dict:
    """Sync all daily roster records, draft rosters, leaves and replacements for the specified month."""
    _, num_days = calendar.monthrange(year, month)
    start_date = f"{year:04d}-{month:02d}-01"
    end_date = f"{year:04d}-{month:02d}-{num_days:02d}"
    sheet_name = get_sheet_tab_name(year, month)

    daily_records = list(employee_daily_collection.find({
        "$or": [
            {"date": {"$regex": f"^{year:04d}-{month:02d}-"}},
            {"month": month, "year": year},
        ]
    }))

    leaves = list(leave_request_collection.find({
        "date": {"$regex": f"^{year:04d}-{month:02d}"},
        "finalStatus": "Approved",
    }))
    leave_map = {(str(l.get("employeeId") or "").strip(), l.get("date")): l for l in leaves}

    permanent_group_by_emp = {}
    sic_ids = set()
    for grp in roster_group_collection.find({"isActive": True}, {"groupName": 1, "shiftInCharge": 1, "members": 1}):
        g_name = str(grp.get("groupName") or "").strip()
        if not g_name:
            continue
        sic_id = str((grp.get("shiftInCharge") or {}).get("employeeId") or "").strip()
        if sic_id:
            permanent_group_by_emp[sic_id] = g_name
            sic_ids.add(sic_id)
        for m in grp.get("members") or []:
            mid = str(m.get("employeeId") or "").strip()
            if mid:
                permanent_group_by_emp[mid] = g_name

    from crew_legacy.api.admin_api import normalize_seniority_order
    seniority_by_emp = {}
    for emp_doc in employee_collection.find({}, {"userId": 1, "employeeId": 1, "seniorityOrder": 1}):
        order_val = normalize_seniority_order(emp_doc.get("seniorityOrder")) or 10**9
        for key_field in (emp_doc.get("userId"), emp_doc.get("employeeId")):
            k = str(key_field or "").strip()
            if k:
                seniority_by_emp[k] = order_val

    updates = []
    employee_meta = {}

    if daily_records:
        for d in daily_records:
            eid = str(d.get("employeeId") or "").strip()
            date_str = str(d.get("date") or "").strip()
            ename = str(d.get("name") or d.get("employeeName") or eid).strip()
            group_name = permanent_group_by_emp.get(eid) or "Replacement / Other"
            designation = str(d.get("designation") or "").strip()
            assigned_duty = str(d.get("assignedDuty") or d.get("actualStatus") or "OFF").strip()

            employee_meta.setdefault(eid, {
                "employeeId": eid,
                "employeeName": ename,
                "designation": designation,
                "groupName": group_name,
            })

            l_doc = leave_map.get((eid, date_str))
            is_leave = bool(l_doc or d.get("leaveStatus") == "Approved")
            duty_val = l_doc.get("leaveType") if l_doc else (d.get("leaveType") if is_leave else assigned_duty)
            rep_name = ((l_doc or {}).get("replacement") or {}).get("name") or ""

            is_rep = bool(d.get("replacementDuty") or d.get("isActingSIC"))
            if is_rep and not is_leave:
                duty_val = assigned_duty

            rep_for = (d.get("replacementFor") or {}).get("name") or ""
            note = f"Rep: {rep_name}" if (is_leave and rep_name) else (f"For: {rep_for}" if rep_for else "")

            updates.append({
                "employeeId": eid,
                "employeeName": ename,
                "designation": designation,
                "groupName": group_name,
                "date": date_str,
                "duty": duty_val or "OFF",
                "isLeave": is_leave,
                "isReplacement": is_rep,
                "note": note,
            })
        seen_emp_dates = {(u["employeeId"], u["date"]) for u in updates}
        for lv in leaves:
            rep = lv.get("replacement") or {}
            rep_id = str(rep.get("employeeId") or "").strip()
            d_str = str(lv.get("date") or "").strip()
            if not rep_id or not d_str or (rep_id, d_str) in seen_emp_dates:
                continue
            rep_emp = employee_collection.find_one({"$or": [{"userId": rep_id}, {"employeeId": rep_id}]}) or {}
            rep_name = str(rep.get("name") or rep_emp.get("name") or rep_id).strip()
            rep_group = permanent_group_by_emp.get(rep_id) or "Replacement / Other"
            rep_desig = str(rep_emp.get("designation") or "").strip()
            employee_meta.setdefault(rep_id, {
                "employeeId": rep_id,
                "employeeName": rep_name,
                "designation": rep_desig,
                "groupName": rep_group,
            })
            lv_emp_name = str(lv.get("employeeName") or lv.get("employeeId") or "").strip()
            duty_val = str(rep.get("assignedDuty") or lv.get("assignedDuty") or "Replacement").strip()
            updates.append({
                "employeeId": rep_id,
                "employeeName": rep_name,
                "designation": rep_desig,
                "groupName": rep_group,
                "date": d_str,
                "duty": duty_val,
                "isLeave": False,
                "isReplacement": True,
                "note": f"For: {lv_emp_name}" if lv_emp_name else "",
            })
            seen_emp_dates.add((rep_id, d_str))
    else:
        roster = (
            roster_master_collection.find_one({"startDate": start_date, "isFinal": True})
            or roster_master_collection.find_one({"startDate": start_date})
        )
        if roster:
            for grp in roster.get("data", []):
                group_name = str(grp.get("groupName") or "").strip()
                sic = grp.get("shiftInCharge") or {}
                members = grp.get("members", [])
                date_duties = grp.get("data", {})

                all_emp = []
                if sic.get("employeeId"):
                    all_emp.append(sic)
                all_emp.extend(members)

                for person in all_emp:
                    pid = str(person.get("employeeId") or "").strip()
                    pname = str(person.get("name") or pid).strip()
                    pdesig = str(person.get("designation") or "").strip()
                    employee_meta.setdefault(pid, {
                        "employeeId": pid,
                        "employeeName": pname,
                        "designation": pdesig,
                        "groupName": group_name,
                    })
                    for d_str, raw_duty in date_duties.items():
                        norm_duty = DUTY_CODE_MAP.get(str(raw_duty).upper(), raw_duty)
                        l_doc = leave_map.get((pid, d_str))
                        is_l = bool(l_doc)
                        val = l_doc.get("leaveType") if l_doc else norm_duty
                        updates.append({
                            "employeeId": pid,
                            "employeeName": pname,
                            "designation": pdesig,
                            "groupName": group_name,
                            "date": d_str,
                            "duty": val,
                            "isLeave": is_l,
                            "isReplacement": False,
                            "note": "",
                        })

    days = [f"{year:04d}-{month:02d}-{day:02d}" for day in range(1, num_days + 1)]
    def _group_rank(g: str) -> tuple[int, str]:
        if g == "Replacement / Other":
            return (99, g)
        if g.startswith("Group-"):
            try:
                return (int(g.split("-", 1)[1]), g)
            except Exception:
                return (50, g)
        return (50, g)

    employees = sorted(
        employee_meta.values(),
        key=lambda item: (
            _group_rank(item.get("groupName") or "Replacement / Other"),
            0 if item.get("employeeId") in sic_ids else 1,
            seniority_by_emp.get(item.get("employeeId"), 10**9),
            str(item.get("employeeName") or "").casefold(),
        ),
    )

    cfg = get_google_sheet_config()
    payload = {
        "action": "sync_month",
        "sheetName": sheet_name,
        "leaveFormUrl": cfg.get("leaveFormUrl") or f"{cfg['webhookUrl']}?view=form",
        "month": month,
        "year": year,
        "startDate": start_date,
        "endDate": end_date,
        "days": days,
        "employees": employees,
        "forceRecreate": force_recreate,
        "updates": updates,
    }

    return push_to_google_sheet(payload)


def sync_month_to_sheet_async(year: int, month: int, force_recreate: bool = False):
    """Asynchronous wrapper for sync_month_to_sheet."""
    def _run():
        try:
            res = sync_month_to_sheet(year, month, force_recreate=force_recreate)
            logger.info(f"[GoogleSheetSync] sync_month_to_sheet_async result: {res}")
        except Exception as err:
            logger.error(f"[GoogleSheetSync] sync_month_to_sheet_async failed: {err}")

    thread = threading.Thread(target=_run, daemon=True)
    thread.start()


def sync_roster_draft_or_final_to_sheet(roster_id: str):
    """Called when a roster (draft or final) is created / saved."""
    from bson import ObjectId
    try:
        roster = roster_master_collection.find_one({"_id": ObjectId(roster_id)})
        if not roster or not roster.get("startDate"):
            return
        dt = datetime.strptime(roster["startDate"], "%Y-%m-%d")
        sync_month_to_sheet_async(dt.year, dt.month, force_recreate=True)
    except Exception as exc:
        logger.error(f"[GoogleSheetSync] Error syncing saved roster {roster_id}: {exc}")


def _resolve_external_employee(emp_id: str, email: str) -> dict | None:
    emp_id = str(emp_id or "").strip()
    email = str(email or "").strip().lower()
    if not emp_id or not email:
        return None
    doc = employee_collection.find_one({"$or": [{"userId": emp_id}, {"employeeId": emp_id}]})
    if not doc:
        return None
    doc_email = str(doc.get("email") or "").strip().lower()
    if doc_email and doc_email != email:
        return None
    return doc


def pull_and_process_external_inputs() -> dict:
    """Poll Google Sheet Pending_Inputs tab, validate & apply actions, and acknowledge back."""
    cfg = get_google_sheet_config()
    url = cfg["webhookUrl"]
    params = {"action": "pull_pending"}
    if cfg.get("secret"):
        params["secret"] = cfg["secret"]

    try:
        res = requests.get(url, params=params, timeout=20, allow_redirects=True)
        res.raise_for_status()
        data = res.json()
    except Exception as exc:
        return {"status": "error", "message": f"Failed to pull pending inputs: {exc}", "processed": 0}

    pending_rows = data.get("pending") or []
    if not pending_rows:
        system_settings_collection.update_one(
            {"type": "google_sheet_config"},
            {"$set": {"lastPullAt": datetime.utcnow()}},
            upsert=True,
        )
        return {"status": "success", "processed": 0, "results": []}

    from datetime import timedelta
    from crew_legacy.api.replacement import submit_half_duty_declaration
    from crew_legacy.api.leave_api import apply_leave_v2
    from crew_legacy.database.database_mongo import compensatory_off_collection

    acks = []
    for row in pending_rows:
        row_num = row.get("row")
        action = str(row.get("action") or "").strip().upper()
        emp_id = str(row.get("employeeId") or "").strip()
        email = str(row.get("email") or "").strip()
        duty_date = str(row.get("date") or "").strip()[:10]
        end_date = str(row.get("endDate") or duty_date).strip()[:10] or duty_date
        leave_type = str(row.get("leaveType") or "").strip()
        remarks = str(row.get("remarks") or row.get("reason") or "").strip()

        emp = _resolve_external_employee(emp_id, email)
        if not emp:
            acks.append({"row": row_num, "status": "REJECTED", "note": "Employee ID and registered Email do not match"})
            continue

        resolved_id = str(emp.get("userId") or emp.get("employeeId") or "").strip()
        fake_user = {
            "userId": resolved_id,
            "employeeId": resolved_id,
            "name": emp.get("name"),
            "role": emp.get("role") or "user",
        }

        try:
            if action in {"HALF_DUTY_DECLARATION", "HALF_DUTY", "C-OFF DECLARATION"}:
                result = submit_half_duty_declaration(
                    {"date": duty_date, "willing": True, "remarks": remarks or "Submitted via Google Form/Sheet"},
                    fake_user,
                )
                acks.append({"row": row_num, "status": "APPLIED", "note": result.get("message") or "Half-duty recorded"})
            elif action in {"LEAVE_REQUEST", "LEAVE", "LEAVE APPLICATION"}:
                if not leave_type:
                    raise ValueError("Leave type is required")
                d_start = datetime.strptime(duty_date, "%Y-%m-%d").date()
                d_end = datetime.strptime(end_date, "%Y-%m-%d").date()
                if d_end < d_start:
                    raise ValueError("End date cannot be earlier than start date")
                if (d_end - d_start).days > 31:
                    raise ValueError("Maximum 31 days per external leave submission")

                used_coff_ids = set()
                applications = []
                cur = d_start
                while cur <= d_end:
                    d_iso = cur.isoformat()
                    comp_off_id = None
                    if leave_type.upper() == "C-OFF":
                        credit = compensatory_off_collection.find_one(
                            {
                                "employeeId": resolved_id,
                                "status": "Available",
                                "expiryDate": {"$gte": d_iso},
                                "_id": {"$nin": list(used_coff_ids)},
                            },
                            sort=[("expiryDate", 1), ("earnedDate", 1)],
                        )
                        if not credit:
                            raise ValueError(f"No available C-OFF credit for {d_iso}")
                        used_coff_ids.add(credit["_id"])
                        comp_off_id = str(credit["_id"])
                    applications.append({
                        "date": d_iso,
                        "leaveType": leave_type,
                        "stationLeaveOnly": False,
                        **({"compOffId": comp_off_id} if comp_off_id else {}),
                    })
                    cur += timedelta(days=1)

                res_leave = apply_leave_v2(
                    {
                        "employeeId": resolved_id,
                        "reason": remarks or f"{leave_type} applied via Google Form",
                        "applications": applications,
                    },
                    fake_user,
                )
                acks.append({
                    "row": row_num,
                    "status": "APPLIED",
                    "note": res_leave.get("message") or f"{leave_type} leave applied ({len(applications)} day(s))",
                })
            else:
                acks.append({"row": row_num, "status": "REJECTED", "note": f"Unsupported action '{action}'"})
        except Exception as exc:
            acks.append({"row": row_num, "status": "REJECTED", "note": str(getattr(exc, "detail", exc))})

    if acks:
        push_to_google_sheet({"action": "ack_inputs", "acks": acks})

    system_settings_collection.update_one(
        {"type": "google_sheet_config"},
        {"$set": {"lastPullAt": datetime.utcnow()}},
        upsert=True,
    )
    return {"status": "success", "processed": len(acks), "results": acks}

def sync_active_months_job():
    """Hourly scheduled job to keep Google Sheet semi-live for current and next month."""
    from datetime import timedelta
    now = datetime.utcnow()
    next_m = (now.replace(day=1) + timedelta(days=32)).replace(day=1)
    try:
        res1 = sync_month_to_sheet(now.year, now.month, force_recreate=True)
        res2 = sync_month_to_sheet(next_m.year, next_m.month, force_recreate=True)
        logger.info(f"[GoogleSheetSync] Hourly sync complete: cur={res1}, next={res2}")
    except Exception as exc:
        logger.error(f"[GoogleSheetSync] Hourly sync failed: {exc}")


def pull_external_inputs_job():
    """Periodic scheduled job to pull pending Google Form / Sheet submissions into COMPASS."""
    try:
        res = pull_and_process_external_inputs()
        if res.get("processed"):
            logger.info(f"[GoogleSheetSync] External input poll processed {res['processed']} row(s): {res}")
    except Exception as exc:
        logger.error(f"[GoogleSheetSync] External input poll failed: {exc}")
