"""
Idempotent historical shift roster, leave, training, and replacement backfill importer.

Reads Excel workbooks formatted with:
  - 1_Group_Date_Long  (Date, Day, Month, Group, Scheduled Shift, Assigned Members,
                        Actually On Duty, On Leave, Training, Tour / Other, Replacements)
  - 5_Replacement_Log  (Date, Day, Month, Group, Scheduled Shift, Absent / Replaced Member,
                        Member Status, Replacement Person, Source Type (Shift vs Outside), Source Detail)
(Falls back to 2_Group_Date_Matrix / 3_Date_Shift_View / 4_Date_Summary_View if needed.)

Writes using the exact live schemas of:
  - roster_group_history       (for dates < group_cutoff, default 2026-06-01)
  - employee_daily_collection  (for dates < record_cutoff, default 2026-09-01)
  - leave_request_collection   (for dates < record_cutoff, default 2026-09-01)
"""

from __future__ import annotations

import io
import re
import uuid
from collections import defaultdict
from datetime import date, datetime
from typing import Any, Dict, List, Optional, Tuple, Union

import openpyxl

# Explicit alias table matching abbreviations in old Excel sheets -> employees.userId
NAME_ALIASES: Dict[str, str] = {
    "d mondal": "60034",
    "debashis mondal": "60034",
    "a k basak": "50040",
    "ashoke kumar basak": "50040",
    "ashoke kr basak": "50040",
    "s s k suman": "50048",
    "shiv shambhu kumar suman": "50048",
    "a p singh": "50042",
    "alok pratap singh": "50042",
    "asit kumar das": "00205",
    "asit kumar dash": "00205",
    "sandeep k maurya": "00137",
    "sandeep kumar maurya": "00137",
    "sanjeev k jha": "00304",
    "sanjeev kumar jha": "00304",
    "sharad kr yadav": "00307",
    "sharad kumar yadav": "00307",
    "ashutosh kr pandey": "20050",
    "ashutosh kumar pandey": "20050",
    "rakesh kr pradhan": "50027",
    "rakesh kumar pradhan": "50027",
    "akash kr modi": "50047",
    "akash kumar modi": "50047",
    "sourav mondal": "60028",
    "sourav mandal": "60028",
    "saurabh v agarwal": "00221",
    "saurabh vijay agarwal": "00221",
    "ramakant shukla": "00360",
    "pranab debnath": "60024",
    "raj protim kundu": "50036",
    "biswajit mondal": "50037",
    "joydev barman": "00243",
    "abhishek meena": "00318",
    "rakesh kumar singh": "50084",
    "babul choudhary": "00245",
    "prabhakar chaudhary": "00323",
    "sujit nandi": "50083",
    "sumanta sadhukhan": "10049",
    "sayan bhattacharya": "00272",
    "sarv verma": "00313",
    "shubham banjare": "00380",
    "doodam vardhan": "00357",
    "premkant kumar singh": "50088",
    "manas das": "50023",
    "gitesh patel": "00172",
    "chandan mallick": "50041",
    "bilash achari": "20022",
    "shabari pramanick": "50039",
    "gaurav kumar": "00296",
    "laldhari kumar": "50045",
    "soumya kanti das": "00277",
    "bimal swargiary": "60018",
    "samim mondal": "00264",
    "atanu mandal": "00203",
    "sourav biswas": "50044",
    "srimalya ghosal": "00300",
    "tapobrata paul": "60059",
    "abhijit bhuin": "50034",
    "ankit jain": "60026",
    "gaurav verma": "10028",
    "soupayan ballav": "50082",
    "pritam mukherjee": "50049",
    "k sai sumanth": "00386",
    "bibek agarwal": "50056",
    "manish kumar yadav": "00082",
    "ranajit pal": "60052",
    "roshan jaiswal": "50057",
    "rupam raj": "00253",
    "ramashankar kumar": "00347",
}

DEFAULT_SIC_BY_GROUP = {
    "Group-1": "60024",  # Pranab Debnath
    "Group-2": "50036",  # Raj Protim Kundu
    "Group-3": "50037",  # Biswajit Mondal
    "Group-4": "50040",  # Ashoke Kumar Basak
}

SHIFT_MAP = {
    "morning": "Morning",
    "evening": "Evening",
    "night": "Night",
    "off": "OFF",
    "m": "Morning",
    "e": "Evening",
    "n": "Night",
}


def _norm_key(name: str) -> str:
    s = str(name or "").replace("\xa0", " ").strip().lower()
    s = re.sub(r"[.,]", " ", s)
    s = re.sub(r"\s+", " ", s)
    return s.strip()


def _norm_group(grp: str) -> str:
    s = str(grp or "").strip()
    m = re.search(r"(\d)", s)
    if m:
        return f"Group-{m.group(1)}"
    return s


def _norm_shift(sh: str) -> str:
    s = str(sh or "").strip().lower()
    return SHIFT_MAP.get(s, str(sh or "").strip())


def _parse_date(val: Any) -> Optional[str]:
    if val is None or val == "":
        return None
    if isinstance(val, datetime):
        return val.strftime("%Y-%m-%d")
    if isinstance(val, date):
        return val.strftime("%Y-%m-%d")
    s = str(val).strip()
    m = re.match(r"^(\d{4})-(\d{2})-(\d{2})", s)
    if m:
        return f"{m.group(1)}-{m.group(2)}-{m.group(3)}"
    m2 = re.match(r"^(\d{2})[-/](\d{2})[-/](\d{4})", s)
    if m2:
        return f"{m2.group(3)}-{m2.group(2)}-{m2.group(1)}"
    return None


def _split_csv_list(val: Any) -> List[str]:
    if not val:
        return []
    return [x.strip() for x in str(val).split(",") if x and x.strip()]


def _parse_name_and_note(token: str) -> Tuple[str, str]:
    """Parse 'Raj Protim Kundu (Paternity leave)' -> ('Raj Protim Kundu', 'Paternity leave')."""
    t = str(token or "").strip()
    m = re.match(r"^(.+?)\s*\((.+?)\)\s*$", t)
    if m:
        return m.group(1).strip(), m.group(2).strip()
    return t, ""


def _map_leave_type(raw_note: str) -> Tuple[str, bool]:
    """Return (leaveType, stationLeave) from Excel leave note."""
    n = str(raw_note or "").strip()
    nu = n.upper()
    station_leave = ("OUT OF STATION" in nu) or ("OOS" in nu)
    if "PATERNITY" in nu:
        return "Paternity Leave", station_leave
    if "C-OFF" in nu or "COFF" in nu or "COMP" in nu:
        return "C-OFF", station_leave
    if "HPL" in nu:
        return "HPL", station_leave
    if "EL" in nu and "CL" not in nu:
        return "EL", station_leave
    if "SL" in nu:
        return "SL", station_leave
    if "CL" in nu:
        return "CL", station_leave
    return n or "CL", station_leave


def _build_employee_index(db) -> Tuple[Dict[str, Dict[str, Any]], Dict[str, Dict[str, Any]]]:
    """Return (by_user_id, by_norm_name)."""
    by_id: Dict[str, Dict[str, Any]] = {}
    by_name: Dict[str, Dict[str, Any]] = {}
    for emp in db["employees"].find(
        {},
        {"_id": 0, "userId": 1, "name": 1, "nameHindi": 1, "designation": 1, "designationHindi": 1, "department": 1, "isActive": 1},
    ):
        uid = str(emp.get("userId") or "").replace("\xa0", "").strip()
        if not uid:
            continue
        emp_clean = {
            "employeeId": uid,
            "name": str(emp.get("name") or "").strip(),
            "nameHindi": emp.get("nameHindi"),
            "designation": str(emp.get("designation") or "").strip(),
            "designationHindi": emp.get("designationHindi"),
            "department": emp.get("department"),
            "isActive": emp.get("isActive"),
        }
        # Prefer active record if duplicate userId existed with whitespace
        if uid not in by_id or emp.get("isActive") is True:
            by_id[uid] = emp_clean
        nk = _norm_key(emp_clean["name"])
        if nk and (nk not in by_name or emp.get("isActive") is True):
            by_name[nk] = emp_clean
    return by_id, by_name


def _resolve_emp(raw_name: str, by_id: Dict[str, Dict[str, Any]], by_name: Dict[str, Dict[str, Any]]) -> Optional[Dict[str, Any]]:
    nk = _norm_key(raw_name)
    if not nk or nk == "off":
        return None
    if nk in NAME_ALIASES:
        uid = NAME_ALIASES[nk]
        if uid in by_id:
            return by_id[uid]
    if nk in by_name:
        return by_name[nk]
    return None


def _load_workbook(source: Union[str, bytes, io.BytesIO]):
    if isinstance(source, (bytes, bytearray)):
        return openpyxl.load_workbook(io.BytesIO(source), data_only=True, read_only=True)
    if isinstance(source, io.BytesIO):
        source.seek(0)
        return openpyxl.load_workbook(source, data_only=True, read_only=True)
    return openpyxl.load_workbook(source, data_only=True, read_only=True)


def parse_historical_workbook(
    db,
    source: Union[str, bytes, io.BytesIO],
    group_cutoff: str = "2026-06-01",
    record_cutoff: str = "2026-09-01",
) -> Dict[str, Any]:
    by_id, by_name = _build_employee_index(db)
    wb = _load_workbook(source)
    sheet_names = wb.sheetnames

    unmatched_names: set = set()
    long_rows: List[Dict[str, Any]] = []
    repl_rows: List[Dict[str, Any]] = []

    if "1_Group_Date_Long" in sheet_names:
        ws = wb["1_Group_Date_Long"]
        all_r = list(ws.iter_rows(min_row=1, values_only=True))
        if all_r:
            hdr = [str(x or "").strip() for x in all_r[0]]
            idx = {h: i for i, h in enumerate(hdr)}
            for r in all_r[1:]:
                if not r or not r[0]:
                    continue
                dstr = _parse_date(r[idx.get("Date", 0)])
                if not dstr:
                    continue
                grp = _norm_group(r[idx.get("Group", 3)])
                shift = _norm_shift(r[idx.get("Scheduled Shift", 4)])
                assigned_raw = _split_csv_list(r[idx.get("Assigned Members", 5)] if idx.get("Assigned Members", 5) < len(r) else "")
                actual_raw = _split_csv_list(r[idx.get("Actually On Duty", 6)] if idx.get("Actually On Duty", 6) < len(r) else "")
                leave_raw = _split_csv_list(r[idx.get("On Leave", 7)] if idx.get("On Leave", 7) < len(r) else "")
                train_raw = _split_csv_list(r[idx.get("Training", 8)] if idx.get("Training", 8) < len(r) else "")
                tour_raw = _split_csv_list(r[idx.get("Tour / Other", 9)] if idx.get("Tour / Other", 9) < len(r) else "")

                assigned_emps = []
                for nm in assigned_raw:
                    emp = _resolve_emp(nm, by_id, by_name)
                    if emp:
                        assigned_emps.append(emp)
                    else:
                        unmatched_names.add(nm)

                leaves = []
                for tok in leave_raw:
                    nm, note = _parse_name_and_note(tok)
                    emp = _resolve_emp(nm, by_id, by_name)
                    if emp:
                        lt, st_lv = _map_leave_type(note)
                        leaves.append({"emp": emp, "leaveType": lt, "stationLeave": st_lv, "rawNote": note})
                    elif nm:
                        unmatched_names.add(nm)

                trainings = []
                for tok in train_raw:
                    nm, note = _parse_name_and_note(tok)
                    emp = _resolve_emp(nm, by_id, by_name)
                    if emp:
                        trainings.append({"emp": emp, "note": note or "Training"})
                    elif nm:
                        unmatched_names.add(nm)

                tours = []
                for tok in tour_raw:
                    nm, note = _parse_name_and_note(tok)
                    emp = _resolve_emp(nm, by_id, by_name)
                    if emp:
                        tours.append({"emp": emp, "note": note or "Tour"})
                    elif nm:
                        unmatched_names.add(nm)

                actual_worked_notes: Dict[str, str] = {}
                for tok in actual_raw:
                    if tok.strip().upper() == "OFF":
                        continue
                    nm, note = _parse_name_and_note(tok)
                    if "repl for" in note.lower():
                        continue
                    emp = _resolve_emp(nm, by_id, by_name)
                    if emp:
                        actual_worked_notes[emp["employeeId"]] = note
                    elif nm:
                        unmatched_names.add(nm)

                long_rows.append({
                    "date": dstr,
                    "groupName": grp,
                    "shift": shift,
                    "assigned": assigned_emps,
                    "actualWorkedNotes": actual_worked_notes,
                    "leaves": leaves,
                    "trainings": trainings,
                    "tours": tours,
                })

    if "5_Replacement_Log" in sheet_names:
        ws_r = wb["5_Replacement_Log"]
        all_rr = list(ws_r.iter_rows(min_row=1, values_only=True))
        if all_rr:
            hdr = [str(x or "").strip() for x in all_rr[0]]
            idx = {h: i for i, h in enumerate(hdr)}
            for r in all_rr[1:]:
                if not r or not r[0]:
                    continue
                dstr = _parse_date(r[idx.get("Date", 0)])
                if not dstr:
                    continue
                grp = _norm_group(r[idx.get("Group", 3)])
                shift = _norm_shift(r[idx.get("Scheduled Shift", 4)])
                absent_nm = str(r[idx.get("Absent / Replaced Member", 5)] or "").strip()
                member_status = str(r[idx.get("Member Status", 6)] or "").strip()
                repl_nm = str(r[idx.get("Replacement Person", 7)] or "").strip()
                src_type = str(r[idx.get("Source Type (Shift vs Outside)", 8)] or "").strip()
                src_detail = str(r[idx.get("Source Detail", 9)] or "").strip()

                abs_emp = _resolve_emp(absent_nm, by_id, by_name)
                rep_emp = _resolve_emp(repl_nm, by_id, by_name)
                if not abs_emp and absent_nm:
                    unmatched_names.add(absent_nm)
                if not rep_emp and repl_nm:
                    unmatched_names.add(repl_nm)
                if abs_emp and rep_emp:
                    repl_rows.append({
                        "date": dstr,
                        "groupName": grp,
                        "shift": shift,
                        "absentEmp": abs_emp,
                        "memberStatus": member_status,
                        "replacementEmp": rep_emp,
                        "sourceType": src_type,
                        "sourceDetail": src_detail,
                    })

    wb.close()

    # Build contiguous roster_group_history spans for dates < group_cutoff
    by_grp_date: Dict[str, List[Tuple[str, List[Dict[str, Any]]]]] = defaultdict(list)
    for lr in long_rows:
        if lr["date"] < group_cutoff and lr["assigned"]:
            by_grp_date[lr["groupName"]].append((lr["date"], lr["assigned"]))

    group_spans: List[Dict[str, Any]] = []
    for grp, items in sorted(by_grp_date.items()):
        items.sort(key=lambda x: x[0])
        sic_uid = DEFAULT_SIC_BY_GROUP.get(grp)
        cur_sig = None
        cur_start = None
        cur_end = None
        cur_emps = None
        for dstr, emps in items:
            sig = tuple(e["employeeId"] for e in emps)
            if sig != cur_sig:
                if cur_sig is not None:
                    group_spans.append(_make_group_history_doc(grp, cur_start, cur_end, cur_emps, sic_uid))
                cur_sig = sig
                cur_start = dstr
                cur_end = dstr
                cur_emps = emps
            else:
                cur_end = dstr
        if cur_sig is not None:
            group_spans.append(_make_group_history_doc(grp, cur_start, cur_end, cur_emps, sic_uid))

    # Filter records strictly before record_cutoff
    rec_rows = [lr for lr in long_rows if lr["date"] < record_cutoff]
    rec_repls = [rr for rr in repl_rows if rr["date"] < record_cutoff]

    return {
        "group_cutoff": group_cutoff,
        "record_cutoff": record_cutoff,
        "sheets_found": sheet_names,
        "group_spans": group_spans,
        "long_rows": rec_rows,
        "repl_rows": rec_repls,
        "unmatched_names": sorted(unmatched_names),
        "by_id": by_id,
    }


def _make_group_history_doc(grp: str, start_d: str, end_d: str, emps: List[Dict[str, Any]], sic_uid: Optional[str]) -> Dict[str, Any]:
    sic_emp = None
    members = []
    for e in emps:
        entry = {
            "employeeId": e["employeeId"],
            "name": e["name"],
            "nameHindi": e.get("nameHindi"),
            "designation": e["designation"],
            "designationHindi": e.get("designationHindi"),
        }
        if sic_uid and e["employeeId"] == sic_uid:
            sic_emp = entry
        else:
            members.append(entry)
    if sic_emp is None and members:
        sic_emp = members.pop(0)
    return {
        "groupName": grp,
        "startDate": start_d,
        "endDate": end_d,
        "isActive": False,
        "shiftInCharge": sic_emp,
        "members": members,
    }


def preview_historical_backfill(
    db,
    source: Union[str, bytes, io.BytesIO],
    group_cutoff: str = "2026-06-01",
    record_cutoff: str = "2026-09-01",
) -> Dict[str, Any]:
    parsed = parse_historical_workbook(db, source, group_cutoff=group_cutoff, record_cutoff=record_cutoff)
    daily_count = sum(len(lr["assigned"]) for lr in parsed["long_rows"])
    leave_count = sum(len(lr["leaves"]) for lr in parsed["long_rows"])
    training_count = sum(len(lr["trainings"]) for lr in parsed["long_rows"])
    tour_count = sum(len(lr["tours"]) for lr in parsed["long_rows"])
    return {
        "success": True,
        "group_cutoff": group_cutoff,
        "record_cutoff": record_cutoff,
        "sheets_found": parsed["sheets_found"],
        "group_history_spans": len(parsed["group_spans"]),
        "group_spans_preview": [
            {
                "groupName": g["groupName"],
                "startDate": g["startDate"],
                "endDate": g["endDate"],
                "sic": (g.get("shiftInCharge") or {}).get("name"),
                "memberCount": len(g.get("members") or []),
            }
            for g in parsed["group_spans"]
        ],
        "daily_duty_rows": daily_count,
        "leave_rows": leave_count,
        "training_rows": training_count,
        "tour_rows": tour_count,
        "replacement_rows": len(parsed["repl_rows"]),
        "unmatched_names": parsed["unmatched_names"],
    }


def apply_historical_backfill(
    db,
    source: Union[str, bytes, io.BytesIO],
    group_cutoff: str = "2026-06-01",
    record_cutoff: str = "2026-09-01",
    source_tag: str = "excel_backfill_jan_oct_2026",
    overwrite_groups: bool = False,
) -> Dict[str, Any]:
    parsed = parse_historical_workbook(db, source, group_cutoff=group_cutoff, record_cutoff=record_cutoff)
    now = datetime.utcnow()
    col_group_hist = db["roster_group_history"]
    col_daily = db["employee_daily_collection"]
    col_leave = db["leave_request_collection"]

    # Department IC reference matching live records
    dept_ic = {
        "employeeId": "20022",
        "name": "Bilash Achari",
        "nameHindi": "बिलास आचारि",
        "designation": "Deputy General Manager",
        "designationHindi": "उप महाप्रबंधक",
    }

    stats = {
        "group_history_upserted": 0,
        "daily_inserted": 0,
        "daily_updated": 0,
        "leaves_inserted": 0,
        "leaves_updated": 0,
        "replacements_linked": 0,
        "replacements_daily_upserted": 0,
        "unmatched_names": parsed["unmatched_names"],
    }

    # 1. roster_group_history (before group_cutoff)
    for gdoc in parsed["group_spans"]:
        q = {
            "groupName": gdoc["groupName"],
            "startDate": gdoc["startDate"],
            "endDate": gdoc["endDate"],
        }
        existing = col_group_hist.find_one(q)
        if existing and not overwrite_groups and existing.get("dataSource") != source_tag:
            continue
        doc = {
            **gdoc,
            "dataSource": source_tag,
            "updatedOn": now,
        }
        col_group_hist.update_one(q, {"$set": doc}, upsert=True)
        stats["group_history_upserted"] += 1

    # Index replacements by (date, absent_employeeId) for quick attachment to leaves
    repl_by_key: Dict[Tuple[str, str], Dict[str, Any]] = {}
    for rr in parsed["repl_rows"]:
        repl_by_key[(rr["date"], rr["absentEmp"]["employeeId"])] = rr

    # Build a lookup of (date, empId) -> scheduled shift (to know cross-shift vs outside-shift)
    sched_shift_by_key: Dict[Tuple[str, str], str] = {}
    for lr in parsed["long_rows"]:
        for emp in lr["assigned"]:
            sched_shift_by_key[(lr["date"], emp["employeeId"])] = lr["shift"]

    # 2. employee_daily_collection + leave_request_collection (before record_cutoff)
    for lr in parsed["long_rows"]:
        dstr = lr["date"]
        dt_obj = date.fromisoformat(dstr)
        grp = lr["groupName"]
        shift = lr["shift"]
        sic_uid = DEFAULT_SIC_BY_GROUP.get(grp)
        sic_emp = parsed["by_id"].get(sic_uid) if sic_uid else None

        leave_map = {lv["emp"]["employeeId"]: lv for lv in lr["leaves"]}
        train_map = {tr["emp"]["employeeId"]: tr for tr in lr["trainings"]}
        tour_map = {to["emp"]["employeeId"]: to for to in lr["tours"]}

        for emp in lr["assigned"]:
            uid = emp["employeeId"]
            is_sic = (uid == sic_uid)
            lv = leave_map.get(uid)
            tr = train_map.get(uid)
            to = tour_map.get(uid)
            rr = repl_by_key.get((dstr, uid))

            # Upsert leave_request_collection if on leave
            leave_req_id = None
            if lv:
                lq = {"employeeId": uid, "date": dstr}
                existing_lv = col_leave.find_one(lq)
                repl_obj = None
                if rr:
                    rep_e = rr["replacementEmp"]
                    is_cross = (rr["sourceType"].strip().lower() == "from shift")
                    repl_obj = {
                        "employeeId": rep_e["employeeId"],
                        "name": rep_e["name"],
                        "assignedOn": now,
                        "mode": "double" if is_cross else "normal",
                        "assignedDuty": shift,
                    }
                if existing_lv:
                    leave_req_id = str(existing_lv["_id"])
                    upd_lv: Dict[str, Any] = {}
                    if not existing_lv.get("replacement") and repl_obj:
                        upd_lv["replacement"] = repl_obj
                        upd_lv["replacementRequired"] = True
                        upd_lv["replacementAssigned"] = True
                    if existing_lv.get("dataSource") == source_tag:
                        upd_lv["leaveType"] = lv["leaveType"]
                        upd_lv["stationLeave"] = lv["stationLeave"]
                        upd_lv["updatedOn"] = now
                    if upd_lv:
                        col_leave.update_one({"_id": existing_lv["_id"]}, {"$set": upd_lv})
                        stats["leaves_updated"] += 1
                else:
                    new_lv = {
                        "employeeId": uid,
                        "name": emp["name"],
                        "designation": emp["designation"],
                        "groupName": grp,
                        "isSIC": is_sic,
                        "date": dstr,
                        "leaveType": lv["leaveType"],
                        "stationLeave": lv["stationLeave"],
                        "stationLeaveOnly": False,
                        "reason": f"Historical import ({lv['rawNote'] or lv['leaveType']})",
                        "leaveGroupId": f"hist-{dstr}-{uid}",
                        "sicApprovalStatus": "Forwarded",
                        "deptApprovalStatus": "Approved",
                        "finalStatus": "Approved",
                        "approvalMode": "Shift",
                        "approvalChain": [],
                        "configuredApprovalLevels": None,
                        "currentApprovalIndex": 0,
                        "organizationApprovalStatus": None,
                        "replacementRequired": bool(repl_obj),
                        "sicReplacementRequired": bool(repl_obj),
                        "dicReplacementRequired": bool(repl_obj),
                        "replacementDecisionHistory": [],
                        "replacement": repl_obj,
                        "replacementAssigned": bool(repl_obj),
                        "compOffId": None,
                        "createdBy": "system_historical_backfill",
                        "urgencyTag": "Historical",
                        "dataSource": source_tag,
                        "createdOn": now,
                        "updatedOn": now,
                    }
                    res = col_leave.insert_one(new_lv)
                    leave_req_id = str(res.inserted_id)
                    stats["leaves_inserted"] += 1

            # Determine actualStatus for employee_daily_collection
            worked_note = lr["actualWorkedNotes"].get(uid, "")
            if tr:
                actual_status = "Training"
            elif lv:
                actual_status = shift
            elif to:
                actual_status = shift
            elif worked_note:
                wn = worked_note.lower()
                if "m + e" in wn:
                    actual_status = "M + E"
                elif "m + n" in wn:
                    actual_status = "M + N"
                elif "worked morning" in wn:
                    actual_status = "Morning"
                elif "worked evening" in wn:
                    actual_status = "Evening"
                elif "worked night" in wn:
                    actual_status = "Night"
                else:
                    actual_status = shift
            else:
                actual_status = shift

            dq = {"employeeId": uid, "date": dstr}
            existing_d = col_daily.find_one(dq)
            if existing_d is None:
                new_d: Dict[str, Any] = {
                    "date": dstr,
                    "employeeId": uid,
                    "name": emp["name"],
                    "designation": emp["designation"],
                    "groupName": grp,
                    "isSIC": is_sic,
                    "assignedDuty": shift,
                    "actualStatus": actual_status,
                    "dutyAsPerLogbook": actual_status,
                    "flag": "OFF" if shift == "OFF" else "Duty",
                    "month": dt_obj.month,
                    "year": dt_obj.year,
                    "isEditable": True,
                    "isFinalRoster": True,
                    "rosterType": "FINAL",
                    "dataSource": source_tag,
                    "departmentIC": dept_ic,
                    "createdOn": now,
                    "updatedOn": now,
                }
                if sic_emp:
                    new_d["sic"] = {
                        "employeeId": sic_emp["employeeId"],
                        "name": sic_emp["name"],
                        "designation": sic_emp["designation"],
                        "type": "permanent",
                    }
                if lv:
                    new_d["leaveRequestId"] = leave_req_id
                    new_d["leaveStatus"] = "Approved"
                    new_d["leaveType"] = lv["leaveType"]
                    new_d["stationLeave"] = lv["stationLeave"]
                    new_d["stationLeaveOnly"] = False
                    new_d["replacementRequired"] = bool(rr)
                if tr:
                    new_d["trainingName"] = tr["note"] or "Training (Historical Excel)"
                    new_d["trainingFinal"] = {
                        "trainingName": tr["note"] or "Training (Historical Excel)",
                        "status": "Approved",
                        "source": source_tag,
                    }
                if to:
                    new_d["remarks"] = to["note"] or "Tour"
                col_daily.insert_one(new_d)
                stats["daily_inserted"] += 1
            else:
                upd_d: Dict[str, Any] = {}
                if lv and not existing_d.get("leaveRequestId"):
                    upd_d["leaveRequestId"] = leave_req_id
                    upd_d["leaveStatus"] = "Approved"
                    upd_d["leaveType"] = lv["leaveType"]
                    upd_d["stationLeave"] = lv["stationLeave"]
                    upd_d["stationLeaveOnly"] = False
                    upd_d["replacementRequired"] = bool(rr)
                if tr and existing_d.get("actualStatus") != "Training":
                    upd_d["actualStatus"] = "Training"
                    upd_d["trainingName"] = existing_d.get("trainingName") or tr["note"] or "Training (Historical Excel)"
                    upd_d["trainingFinal"] = existing_d.get("trainingFinal") or {
                        "trainingName": tr["note"] or "Training (Historical Excel)",
                        "status": "Approved",
                        "source": source_tag,
                    }
                if to and not existing_d.get("remarks"):
                    upd_d["remarks"] = to["note"] or "Tour"
                if upd_d:
                    upd_d["updatedOn"] = now
                    col_daily.update_one({"_id": existing_d["_id"]}, {"$set": upd_d})
                    stats["daily_updated"] += 1

    # 3. Replacements from 5_Replacement_Log (outside-shift creates daily doc; cross-shift leaves primary shift untouched)
    for rr in parsed["repl_rows"]:
        dstr = rr["date"]
        dt_obj = date.fromisoformat(dstr)
        rep_e = rr["replacementEmp"]
        abs_e = rr["absentEmp"]
        shift = rr["shift"]
        grp = rr["groupName"]
        uid = rep_e["employeeId"]

        lv_doc = col_leave.find_one({"employeeId": abs_e["employeeId"], "date": dstr}, {"_id": 1})
        lv_id_str = str(lv_doc["_id"]) if lv_doc else None

        existing_rep_d = col_daily.find_one({"employeeId": uid, "date": dstr})
        is_cross = (rr["sourceType"].strip().lower() == "from shift") or (
            existing_rep_d is not None and not existing_rep_d.get("replacementDuty")
        )

        if existing_rep_d is None:
            col_daily.insert_one({
                "employeeId": uid,
                "name": rep_e["name"],
                "designation": rep_e["designation"],
                "date": dstr,
                "month": dt_obj.month,
                "year": dt_obj.year,
                "assignedDuty": shift,
                "actualStatus": shift,
                "dutyAsPerLogbook": shift,
                "groupName": grp,
                "flag": "Duty",
                "halfDuty": False,
                "replacementDuty": True,
                "replacementCreatedDaily": True,
                "replacementMode": "double" if is_cross else "normal",
                "replacementFor": {
                    "employeeId": abs_e["employeeId"],
                    "name": abs_e["name"],
                    **({"leaveRequestId": lv_id_str} if lv_id_str else {}),
                },
                "replacementOriginal": {},
                "dataSource": source_tag,
                "isEditable": True,
                "isFinalRoster": True,
                "rosterType": "FINAL",
                "createdOn": now,
                "updatedOn": now,
            })
            stats["replacements_daily_upserted"] += 1
        elif not existing_rep_d.get("replacementDuty") and is_cross:
            # Cross-shift replacement: keep regular assignedDuty intact and record replacement metadata
            col_daily.update_one(
                {"_id": existing_rep_d["_id"]},
                {"$set": {
                    "additionalReplacementDuty": {
                        "shift": shift,
                        "groupName": grp,
                        "mode": "double",
                        "replacementFor": {
                            "employeeId": abs_e["employeeId"],
                            "name": abs_e["name"],
                            **({"leaveRequestId": lv_id_str} if lv_id_str else {}),
                        },
                        "source": source_tag,
                    },
                    "updatedOn": now,
                }},
            )
            stats["replacements_linked"] += 1

    return {"success": True, "source_tag": source_tag, **stats}

