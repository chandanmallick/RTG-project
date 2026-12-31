import logging
import threading
from datetime import datetime
from typing import Any, Dict, List, Optional

from bson import ObjectId

from crew_legacy.database.database_mongo import (
    db,
    employee_collection,
    replacement_roster_config_collection,
)
from crew_legacy.admin_logic.notification_service import send_email

logger = logging.getLogger("replacement_stack_service")

CONFIG_ID = "replacement-roster-config"
stack_collection = db["replacement_department_stack"]
alert_log_collection = db["replacement_three_rejection_alert_log"]

DEFAULT_DEPARTMENT_SEQUENCE = [
    "System Operation",
    "Market Operation",
    "SCADA",
    "Communication",
    "Contracts",
    "Other",
]

VALID_LOGICS = ("alphabetical", "department_stack")


def _clean(val: Any) -> str:
    return str(val or "").replace("\xa0", " ").strip()


def _dept_rank(dept: str, sequence: List[str]) -> int:
    d_low = _clean(dept).lower()
    if not d_low:
        return len(sequence) + 1
    for idx, name in enumerate(sequence):
        n_low = _clean(name).lower()
        if d_low == n_low:
            return idx
        # Match common short aliases (SO, MO)
        if n_low == "system operation" and d_low in ("so", "system ops", "sys op"):
            return idx
        if n_low == "market operation" and d_low in ("mo", "market ops", "mkt op"):
            return idx
    return len(sequence)


def get_logic_config() -> Dict[str, Any]:
    cfg = replacement_roster_config_collection.find_one({"_id": CONFIG_ID}) or {}
    seq = cfg.get("departmentSequence") or list(DEFAULT_DEPARTMENT_SEQUENCE)
    logic = _clean(cfg.get("allocationLogic") or "alphabetical").lower()
    if logic not in VALID_LOGICS:
        logic = "alphabetical"
    return {
        "allocationLogic": logic,
        "logicEffectiveDate": _clean(cfg.get("logicEffectiveDate") or datetime.utcnow().strftime("%Y-%m-%d"))[:10],
        "departmentSequence": seq,
        "logicHistory": list(cfg.get("logicHistory") or []),
    }


def save_logic_config(payload: Dict[str, Any], actor_id: str = "ADMIN", actor_name: str = "Administrator") -> Dict[str, Any]:
    current = get_logic_config()
    new_logic = _clean(payload.get("allocationLogic") or current["allocationLogic"]).lower()
    if new_logic not in VALID_LOGICS:
        raise ValueError("allocationLogic must be 'alphabetical' or 'department_stack'")

    eff_date = _clean(payload.get("logicEffectiveDate") or current["logicEffectiveDate"])[:10]
    if not eff_date:
        eff_date = datetime.utcnow().strftime("%Y-%m-%d")

    seq = payload.get("departmentSequence")
    if isinstance(seq, list) and seq:
        cleaned_seq = [_clean(x) for x in seq if _clean(x)]
        if not cleaned_seq:
            cleaned_seq = list(DEFAULT_DEPARTMENT_SEQUENCE)
    else:
        cleaned_seq = list(current["departmentSequence"])

    note = _clean(payload.get("note") or "")
    history = list(current.get("logicHistory") or [])
    history.insert(0, {
        "logic": new_logic,
        "effectiveDate": eff_date,
        "departmentSequence": cleaned_seq,
        "changedBy": actor_id,
        "changedByName": actor_name,
        "changedAt": datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S"),
        "note": note,
    })
    history = history[:30]

    replacement_roster_config_collection.update_one(
        {"_id": CONFIG_ID},
        {"$set": {
            "allocationLogic": new_logic,
            "logicEffectiveDate": eff_date,
            "departmentSequence": cleaned_seq,
            "logicHistory": history,
            "updatedAt": datetime.utcnow(),
        }},
        upsert=True,
    )
    return get_logic_config()


def _resolve_hod_and_person_emails(employee_id: str) -> Dict[str, Any]:
    eid = _clean(employee_id)
    emp = employee_collection.find_one({"$or": [{"userId": eid}, {"employeeId": eid}]}) or {}
    person_email = _clean(emp.get("email"))
    person_name = _clean(emp.get("name") or eid)
    dept = _clean(emp.get("department") or "-")

    hod_email = ""
    hod_name = ""
    hod_id = _clean(
        emp.get("hodId")
        or emp.get("departmentIC")
        or (emp.get("reportingOfficer") or {}).get("employeeId") if isinstance(emp.get("reportingOfficer"), dict) else None
        or emp.get("reportingOfficerId")
    )
    if not hod_id:
        hod_id = _clean(emp.get("reportingOfficerId"))

    if hod_id:
        hod_doc = employee_collection.find_one({"$or": [{"userId": hod_id}, {"employeeId": hod_id}]}) or {}
        hod_email = _clean(hod_doc.get("email"))
        hod_name = _clean(hod_doc.get("name") or hod_id)

    # Fallback: find department HOD/IC in employee collection
    if not hod_email and dept and dept != "-":
        hod_doc = employee_collection.find_one({
            "department": dept,
            "isActive": {"$ne": False},
            "$or": [
                {"isDepartmentIC": True},
                {"isHOD": True},
                {"role": {"$regex": "hod|ic|head", "$options": "i"}},
            ],
        })
        if hod_doc:
            hod_email = _clean(hod_doc.get("email"))
            hod_name = _clean(hod_doc.get("name") or "")

    return {
        "employeeId": eid,
        "employeeName": person_name,
        "department": dept,
        "personEmail": person_email,
        "hodEmail": hod_email,
        "hodName": hod_name,
        "hodId": hod_id,
    }


def send_three_rejection_exclusion_email(
    employee_id: str,
    pool_type: str = "SIC",
    cycle_info: Optional[Dict[str, Any]] = None,
    force: bool = False,
) -> Dict[str, Any]:
    """Send red-marked exclusion alert email to BOTH the employee and their HOD when 3 rejections occur."""
    from crew_legacy.services.replacement_roster_service import get_candidate_cycle_rejections

    eid = _clean(employee_id)
    if not eid:
        return {"sent": False, "reason": "Missing employeeId"}

    info = cycle_info or get_candidate_cycle_rejections(eid, pool_type=pool_type)
    rej_count = int(info.get("count") or 0)
    if rej_count < 3 and not force:
        return {"sent": False, "reason": f"Only {rej_count}/3 rejections in cycle"}

    # Deduplicate per cycle unless forced
    cycle_key = f"{eid}:{pool_type}:{rej_count}:{(info.get('items') or [{}])[0].get('date', '')}"
    if not force and alert_log_collection.find_one({"cycleKey": cycle_key}):
        return {"sent": False, "reason": "Alert already sent for this rejection cycle"}

    contacts = _resolve_hod_and_person_emails(eid)
    to_list = [e for e in [contacts["personEmail"]] if e]
    cc_list = [e for e in [contacts["hodEmail"]] if e and e.lower() != (contacts["personEmail"] or "").lower()]
    if not to_list and cc_list:
        to_list, cc_list = cc_list, []

    if not to_list:
        return {"sent": False, "reason": "No email address found for employee or HOD"}

    rows_html = ""
    for it in (info.get("items") or []):
        rows_html += (
            f"<tr>"
            f"<td style='padding:6px 10px;border:1px solid #FCA5A5;'>{_clean(it.get('date') or '-')}</td>"
            f"<td style='padding:6px 10px;border:1px solid #FCA5A5;'>{_clean(it.get('shift') or '-')}</td>"
            f"<td style='padding:6px 10px;border:1px solid #FCA5A5;'>{_clean(it.get('reason') or '-')}</td>"
            f"</tr>"
        )

    subject = f"[ACTION REQUIRED - RED ALERT] Replacement Exclusion: {contacts['employeeName']} ({eid}) — {rej_count} Rejections"
    body = f"""
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:640px;margin:auto;border:2px solid #DC2626;border-radius:8px;overflow:hidden;">
      <div style="background:#DC2626;color:#FFFFFF;padding:14px 20px;">
        <h2 style="margin:0;font-size:18px;">⚠ Replacement Pool Exclusion Alert (3 Rejections)</h2>
        <p style="margin:4px 0 0;font-size:12px;opacity:0.95;">Red-Marked Notification · Copy to HOD &amp; Employee</p>
      </div>
      <div style="padding:18px 20px;background:#FEF2F2;color:#7F1D1D;">
        <p style="margin:0 0 10px;font-size:14px;">
          <strong>{contacts['employeeName']} ({eid})</strong> — Department: <strong>{contacts['department']}</strong>
          has reached <strong>{rej_count} replacement duty rejections</strong> in the current cycle ({pool_type} Pool).
        </p>
        <p style="margin:0 0 12px;font-size:13px;background:#FFFFFF;border-left:4px solid #DC2626;padding:10px 12px;">
          <strong>Status:</strong> <span style="color:#DC2626;font-weight:bold;">EXCLUDED FROM CURRENT CYCLE (RED MARKED)</span><br/>
          <strong>Re-entry Rule:</strong> Automatically returns to the stack sequence <strong>after the 4th iteration</strong>.
        </p>
        <table style="width:100%;border-collapse:collapse;font-size:12.5px;background:#FFFFFF;margin-top:8px;">
          <thead>
            <tr style="background:#FEE2E2;color:#991B1B;">
              <th style="padding:6px 10px;border:1px solid #FCA5A5;text-align:left;">Date</th>
              <th style="padding:6px 10px;border:1px solid #FCA5A5;text-align:left;">Shift</th>
              <th style="padding:6px 10px;border:1px solid #FCA5A5;text-align:left;">Reason / Status</th>
            </tr>
          </thead>
          <tbody>{rows_html or "<tr><td colspan='3' style='padding:8px;border:1px solid #FCA5A5;'>Recorded in rejection audit log</td></tr>"}</tbody>
        </table>
      </div>
      <div style="padding:10px 20px;background:#FFFFFF;color:#64748B;font-size:11px;border-top:1px solid #FECACA;">
        Automated alert from COMPASS Replacement Pool Management System.
      </div>
    </div>
    """

    try:
        send_email(to_list, subject, body, html=True, cc_list=cc_list)
        alert_log_collection.update_one(
            {"cycleKey": cycle_key},
            {"$set": {
                "cycleKey": cycle_key,
                "employeeId": eid,
                "employeeName": contacts["employeeName"],
                "department": contacts["department"],
                "poolType": pool_type,
                "rejectionCount": rej_count,
                "to": to_list,
                "cc": cc_list,
                "sentAt": datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S"),
            }},
            upsert=True,
        )
        return {"sent": True, "to": to_list, "cc": cc_list}
    except Exception as exc:
        logger.error(f"[3-Rej Mail] Failed for {eid}: {exc}")
        return {"sent": False, "reason": str(exc)}


def send_three_rejection_exclusion_email_async(employee_id: str, pool_type: str = "SIC", cycle_info: Optional[Dict[str, Any]] = None):
    def _run():
        send_three_rejection_exclusion_email(employee_id, pool_type=pool_type, cycle_info=cycle_info)

    threading.Thread(target=_run, daemon=True).start()


def list_department_stack(as_of_date: Optional[str] = None, include_all: bool = True) -> Dict[str, Any]:
    from crew_legacy.services.replacement_roster_service import get_candidate_cycle_rejections

    logic_cfg = get_logic_config()
    seq = logic_cfg["departmentSequence"]
    check_date = _clean(as_of_date or datetime.utcnow().strftime("%Y-%m-%d"))[:10]

    docs = list(stack_collection.find({}))
    entries = []
    for d in docs:
        eid = _clean(d.get("employeeId"))
        start_d = _clean(d.get("startDate"))[:10]
        end_d = _clean(d.get("endDate"))[:10]
        is_active = bool(d.get("isActive", True))
        in_period = is_active and (not start_d or start_d <= check_date) and (not end_d or check_date <= end_d)
        if not include_all and not in_period:
            continue

        pool_type = _clean(d.get("poolType") or "Both")
        rej_pool = "Shift Engineer" if pool_type.lower() == "shift engineer" else "SIC"
        try:
            rej_info = get_candidate_cycle_rejections(eid, pool_type=rej_pool)
        except Exception:
            rej_info = {"count": 0, "inCooldown": False, "items": []}

        rej_count = int(rej_info.get("count") or 0)
        is_excluded = bool(rej_count >= 3 or rej_info.get("inCooldown"))
        is_emergency = bool(d.get("isEmergency", False))
        entries.append({
            "id": str(d["_id"]),
            "employeeId": eid,
            "name": _clean(d.get("name") or eid),
            "department": _clean(d.get("department") or "Other"),
            "designation": _clean(d.get("designation") or "-"),
            "poolType": pool_type,
            "isEmergency": is_emergency,
            "startDate": start_d,
            "endDate": end_d,
            "stackOrder": int(d.get("stackOrder") or 1),
            "isActive": is_active,
            "inActivePeriod": in_period,
            "notes": _clean(d.get("notes") or ""),
            "rejectionCount": rej_count,
            "isExcludedRed": is_excluded,
            "cooldownStatus": (
                f"Excluded ({rej_count}/3 rej · {rej_info.get('iterationsWaited', 0)}/4 iter)"
                if is_excluded
                else f"Eligible ({rej_count}/3 rej)"
            ),
            "rejectionItems": rej_info.get("items") or [],
            "_deptRank": _dept_rank(d.get("department") or "", seq),
        })

    # Regular stack first (0), Emergency pool strictly at the bottom (1)
    entries.sort(key=lambda x: (1 if x["isEmergency"] else 0, x["_deptRank"], x["stackOrder"], x["name"].lower()))
    for idx, e in enumerate(entries):
        e["sequencePosition"] = idx + 1
        e.pop("_deptRank", None)

    active_cycle = [e for e in entries if e["inActivePeriod"]]

    def _is_sic_pool(pt: str) -> bool:
        p = _clean(pt).lower()
        return p in ("sic", "both", "sic & shift engineer")

    def _is_non_sic_pool(pt: str) -> bool:
        p = _clean(pt).lower()
        return p in ("shift engineer", "non-sic", "non sic", "both", "sic & shift engineer")

    sic_entries = [dict(e) for e in entries if _is_sic_pool(e["poolType"])]
    for idx, e in enumerate(sic_entries):
        e["poolSeq"] = idx + 1

    non_sic_entries = [dict(e) for e in entries if _is_non_sic_pool(e["poolType"])]
    for idx, e in enumerate(non_sic_entries):
        e["poolSeq"] = idx + 1

    sic_active_cycle = [e for e in sic_entries if e["inActivePeriod"]]
    non_sic_active_cycle = [e for e in non_sic_entries if e["inActivePeriod"]]

    # Group by department in exact sequence order
    grouped: Dict[str, List[Dict[str, Any]]] = {}
    for e in entries:
        grouped.setdefault(e["department"], []).append(e)

    dept_groups = sorted(
        [{"department": k, "rank": _dept_rank(k, seq), "members": v} for k, v in grouped.items()],
        key=lambda g: (g["rank"], g["department"]),
    )
    for g in dept_groups:
        g.pop("rank", None)

    return {
        "asOfDate": check_date,
        "logicConfig": logic_cfg,
        "entries": entries,
        "sicEntries": sic_entries,
        "nonSicEntries": non_sic_entries,
        "activeCycle": active_cycle,
        "sicActiveCycle": sic_active_cycle,
        "nonSicActiveCycle": non_sic_active_cycle,
        "departmentGroups": dept_groups,
    }


def upsert_stack_entry(payload: Dict[str, Any], entry_id: Optional[str] = None, actor_id: str = "ADMIN") -> Dict[str, Any]:
    eid = _clean(payload.get("employeeId"))
    if not eid:
        raise ValueError("employeeId is required")

    emp = employee_collection.find_one({"$or": [{"userId": eid}, {"employeeId": eid}]}) or {}
    start_d = _clean(payload.get("startDate"))[:10]
    end_d = _clean(payload.get("endDate"))[:10]
    if not start_d or not end_d:
        raise ValueError("Both startDate and endDate are required")
    if end_d < start_d:
        start_d, end_d = end_d, start_d

    doc = {
        "employeeId": eid,
        "name": _clean(payload.get("name") or emp.get("name") or eid),
        "department": _clean(payload.get("department") or emp.get("department") or "Other"),
        "designation": _clean(payload.get("designation") or emp.get("designation") or "-"),
        "poolType": _clean(payload.get("poolType") or "Both"),
        "isEmergency": bool(payload.get("isEmergency", False)),
        "startDate": start_d,
        "endDate": end_d,
        "stackOrder": int(payload.get("stackOrder") or 1),
        "isActive": bool(payload.get("isActive", True)),
        "notes": _clean(payload.get("notes") or ""),
        "updatedBy": actor_id,
        "updatedAt": datetime.utcnow(),
    }

    if entry_id and ObjectId.is_valid(entry_id):
        stack_collection.update_one({"_id": ObjectId(entry_id)}, {"$set": doc})
        return {"id": entry_id, **doc}

    doc["createdBy"] = actor_id
    doc["createdAt"] = datetime.utcnow()
    res = stack_collection.insert_one(doc)
    return {"id": str(res.inserted_id), **doc}


def delete_stack_entry(entry_id: str) -> bool:
    if not ObjectId.is_valid(entry_id):
        return False
    res = stack_collection.delete_one({"_id": ObjectId(entry_id)})
    return res.deleted_count > 0

