# roster_api.py

from fastapi import APIRouter, Depends, HTTPException, Query
from datetime import datetime, timedelta
from bson import ObjectId
from collections import defaultdict
from pymongo import UpdateOne
from fastapi.responses import FileResponse
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.platypus import HRFlowable
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.lib.pagesizes import A4, landscape
from reportlab.pdfbase.cidfonts import UnicodeCIDFont
from reportlab.pdfbase import pdfmetrics
import os
import logging
from fastapi import UploadFile, File
import pandas as pd
from crew_legacy.security_utils import ensure_upload_allowed

from crew_legacy.database.database_mongo import (
    cycle_config_collection,
    roster_group_collection,
    roster_collection,
    roster_master_collection,
    compensatory_off_collection,
    roster_master_collection,
    employee_collection,
    employee_shift_history
)

from crew_legacy.database.database_mongo import roster_master_collection, employee_daily_collection, holiday_master_collection
from crew_legacy.services.daily_service import generate_or_update_daily_from_roster
from crew_legacy.admin_logic.auth_utils import get_current_user

router = APIRouter()

DUTY_SEQUENCE = ["E1","E2","M1","M2","N1","N2","O1","O2"]


def _availability_shift(value):
    duty = str(value or "").strip().upper()
    if duty in {"M", "M1", "M2", "MORNING"}:
        return "Morning"
    if duty in {"E", "E1", "E2", "EVENING"}:
        return "Evening"
    if duty in {"N", "N1", "N2", "NIGHT"}:
        return "Night"
    return ""


@router.get("/shift-availability")
def get_shift_availability(
    date: str = Query(..., description="Duty date in YYYY-MM-DD format"),
    shiftType: str | None = Query(default=None, description="Morning, Evening or Night"),
    availableOnly: bool = Query(default=True),
    user=Depends(get_current_user),
):
    """Share the final date/shift-wise available Crew employee list."""
    try:
        datetime.strptime(date, "%Y-%m-%d")
    except ValueError:
        raise HTTPException(400, "date must be in YYYY-MM-DD format")
    selected_shift = _availability_shift(shiftType) if shiftType else ""
    if shiftType and not selected_shift:
        raise HTTPException(400, "shiftType must be Morning, Evening or Night")

    records = list(employee_daily_collection.find(
        {"date": date, "employeeId": {"$exists": True, "$nin": [None, ""]}},
        {"_id": 0, "employeeId": 1, "name": 1, "designation": 1, "assignedDuty": 1,
         "groupName": 1, "leaveType": 1, "leaveStatus": 1, "leaveRequestId": 1,
         "trainingName": 1, "replacementDuty": 1, "replacementFor": 1,
         "replacementMode": 1, "sic": 1},
    ))
    employee_ids = [str(item.get("employeeId") or "").strip() for item in records]
    directory = {
        str(item.get("userId") or item.get("employeeId")): item
        for item in employee_collection.find(
            {"$or": [{"userId": {"$in": employee_ids}}, {"employeeId": {"$in": employee_ids}}]},
            {"_id": 0, "userId": 1, "employeeId": 1, "name": 1, "designation": 1,
             "departments": 1, "department": 1, "sections": 1},
        )
    } if employee_ids else {}

    grouped = {"Morning": [], "Evening": [], "Night": []}
    for record in records:
        shift = _availability_shift(record.get("assignedDuty"))
        if not shift or (selected_shift and shift != selected_shift):
            continue
        employee_id = str(record.get("employeeId") or "").strip()
        employee = directory.get(employee_id) or {}
        leave_type = str(record.get("leaveType") or "").strip()
        training_name = str(record.get("trainingName") or "").strip()
        if leave_type:
            availability_status = "On leave"
        elif training_name:
            availability_status = "Training"
        else:
            availability_status = "Available"
        if availableOnly and availability_status != "Available":
            continue
        replacement_for = record.get("replacementFor") or {}
        if not isinstance(replacement_for, dict):
            replacement_for = {"employeeId": str(replacement_for)}
        sic_record = record.get("sic") or {}
        if not isinstance(sic_record, dict):
            sic_record = {}
        grouped[shift].append({
            "employeeId": employee_id,
            "name": record.get("name") or employee.get("name") or employee_id,
            "designation": record.get("designation") or employee.get("designation") or "",
            "date": date,
            "shiftType": shift,
            "assignedDuty": record.get("assignedDuty"),
            "groupName": record.get("groupName") or "",
            "availabilityStatus": availability_status,
            "isReplacement": bool(record.get("replacementDuty")),
            "replacementFor": {
                "employeeId": replacement_for.get("employeeId") or "",
                "name": replacement_for.get("name") or "",
            } if record.get("replacementDuty") else None,
            "isTemporarySic": bool(sic_record.get("type") == "temporary"),
            "leaveType": leave_type or None,
            "trainingName": training_name or None,
            "departments": employee.get("departments") or ([employee.get("department")] if employee.get("department") else []),
            "subDepartments": employee.get("sections") or [],
        })
    for people in grouped.values():
        people.sort(key=lambda item: (item["groupName"], item["name"].lower(), item["employeeId"]))
    if selected_shift:
        result_groups = {selected_shift: grouped[selected_shift]}
    else:
        result_groups = grouped
    return {
        "date": date,
        "shiftType": selected_shift or "All",
        "availableOnly": availableOnly,
        "counts": {shift: len(people) for shift, people in result_groups.items()},
        "total": sum(len(people) for people in result_groups.values()),
        "shifts": result_groups,
        "people": [person for people in result_groups.values() for person in people],
    }

def calculate_expiry(date_str):
    from datetime import datetime

    dt = datetime.strptime(date_str, "%Y-%m-%d")
    return f"{dt.year + 1}-03-31"


def get_emp_id(obj):
    return (obj.get("employeeId") or obj.get("id") or "").strip()


def sync_group_reporting_hierarchy():
    """Refresh employee reporting fields after a roster-group role changes."""
    from crew_legacy.api.admin_api import sync_employee_organization
    sync_employee_organization()


def enrich_authority_snapshot(authority: dict | None):
    if not authority:
        return None

    employee_id = (
        authority.get("employeeId")
        or authority.get("userId")
        or authority.get("id")
        or ""
    ).strip()

    lookup = {}
    if employee_id:
        lookup = employee_collection.find_one({
            "$or": [
                {"employeeId": employee_id},
                {"userId": employee_id},
            ]
        }) or {}
    elif authority.get("name"):
        lookup = employee_collection.find_one({"name": authority.get("name")}) or {}

    return {
        "employeeId": employee_id or lookup.get("employeeId") or lookup.get("userId") or "",
        "name": authority.get("name") or lookup.get("name") or "",
        "nameHindi": authority.get("nameHindi") or lookup.get("nameHindi") or "",
        "designation": authority.get("designation") or lookup.get("designation") or "",
        "designationHindi": authority.get("designationHindi") or lookup.get("designationHindi") or "",
    }

# =====================================================
# CYCLE SETUP
# =====================================================

@router.post("/cycle-setup")
def save_cycle_setup(data: dict):

    if not data.get("baseDate") or not data.get("groups"):
        raise HTTPException(400, "baseDate & groups required")

    cycle_config_collection.delete_many({})
    cycle_config_collection.insert_one(data)

    return {"message": "Cycle setup saved"}


@router.get("/cycle-setup")
def get_cycle_setup():
    config = cycle_config_collection.find_one()
    if not config:
        return {}
    return {
        "baseDate": config["baseDate"],
        "groups": config["groups"]
    }


# =====================================================
# GROUP MASTER (MAX 4 ACTIVE)
# =====================================================

@router.post("/group")
def create_group(data: dict):

    members = []
    for m in data.get("members", []):
        emp_id = get_emp_id(m)
        if not emp_id:
            continue

        members.append({
            "employeeId": emp_id,
            "name": m.get("name"),
            "designation": m.get("designation")
        })

    sic_raw = data.get("shiftInCharge") or {}

    sic = None
    if sic_raw:
        sic = {
            "employeeId": get_emp_id(sic_raw),
            "name": sic_raw.get("name"),
            "designation": sic_raw.get("designation")
        }

    roster_group_collection.insert_one({
        "groupName": data["groupName"],
        "startDate": data.get("startDate"),
        "endDate": data.get("endDate"),
        "members": members,
        "shiftInCharge": sic,
        "isActive": True
    })

    sync_group_reporting_hierarchy()

    return {"message": "Group saved successfully"}


@router.get("/group")
def get_groups():

    groups = roster_group_collection.find({})   # ðŸ”¥ REMOVE FILTER

    return [
        {
            "id": str(g["_id"]),
            "groupName": g.get("groupName"),
            "members": g.get("members", []),
            "shiftInCharge": g.get("shiftInCharge"),
            "startDate": g.get("startDate"),
            "endDate": g.get("endDate"),
            "isActive": g.get("isActive", True)
        }
        for g in groups
    ]

@router.put("/group/toggle-status/{group_id}")
def toggle_group_status(group_id: str):

    try:
        object_id = ObjectId(group_id)
    except:
        raise HTTPException(status_code=400, detail="Invalid group ID")

    group = roster_group_collection.find_one({"_id": object_id})

    if not group:
        raise HTTPException(status_code=404, detail="Group not found")

    new_status = not group.get("isActive", True)

    roster_group_collection.update_one(
        {"_id": object_id},
        {
            "$set": {
                "isActive": new_status,
                "updatedOn": datetime.utcnow()
            }
        }
    )

    sync_group_reporting_hierarchy()

    return {
        "message": "Group status updated",
        "isActive": new_status
    }


@router.put("/group/update/{group_id}")
def update_group(group_id: str, data: dict):

    try:
        object_id = ObjectId(group_id)
    except:
        raise HTTPException(status_code=400, detail="Invalid group ID")

    update_fields = {}

    if "groupName" in data:
        update_fields["groupName"] = data["groupName"]

    if "startDate" in data:
        update_fields["startDate"] = data["startDate"]

    if "endDate" in data:
        update_fields["endDate"] = data["endDate"]

    # ðŸ”¥ FIX MEMBERS
    if "members" in data:
        members = []
        for m in data.get("members", []):
            emp_id = get_emp_id(m)
            if not emp_id:
                continue

            members.append({
                "employeeId": emp_id,
                "name": m.get("name"),
                "designation": m.get("designation")
            })

        update_fields["members"] = members

    # ðŸ”¥ FIX SIC
    if "shiftInCharge" in data:
        sic_raw = data.get("shiftInCharge") or {}

        update_fields["shiftInCharge"] = {
            "employeeId": get_emp_id(sic_raw),
            "name": sic_raw.get("name"),
            "designation": sic_raw.get("designation")
        }

    update_fields["updatedOn"] = datetime.utcnow()

    roster_group_collection.update_one(
        {"_id": object_id},
        {"$set": update_fields}
    )

    sync_group_reporting_hierarchy()

    return {"message": "Group updated successfully"}

# =====================================================
# GENERATE PREVIEW
# =====================================================

@router.post("/generate")
def generate_roster(data: dict):

    start_date = datetime.strptime(data["startDate"], "%Y-%m-%d")
    end_date = datetime.strptime(data["endDate"], "%Y-%m-%d")

    config = cycle_config_collection.find_one()
    if not config:
        raise HTTPException(400, "Cycle not configured")

    base_date = datetime.strptime(config["baseDate"], "%Y-%m-%d")
    engine_groups = config["groups"]

    active_groups = list(roster_group_collection.find({"isActive": True}))

    if len(active_groups) != 4:
        raise HTTPException(400, "Exactly 4 active groups required")

    roster_collection.delete_many({})

    result = []

    for g in active_groups:

        engine_group = next(
            (eg for eg in engine_groups if eg["groupName"] == g["groupName"]),
            None
        )

        if not engine_group:
            raise HTTPException(400, f"No engine config for {g['groupName']}")

        start_index = DUTY_SEQUENCE.index(engine_group["startDuty"])

        group_data = {}
        current = start_date

        while current <= end_date:
            diff = (current - base_date).days
            duty_index = (start_index + diff) % 8
            group_data[current.strftime("%Y-%m-%d")] = DUTY_SEQUENCE[duty_index]
            current += timedelta(days=1)

        roster_collection.insert_one({
            "groupName": g["groupName"],
            "members": g["members"],
            "shiftInCharge": g["shiftInCharge"],
            "startDate": data["startDate"],
            "endDate": data["endDate"],
            "data": group_data
        })

        result.append({
            "groupName": g["groupName"],
            "members": g["members"],
            "shiftInCharge": g["shiftInCharge"],
            "data": group_data
        })

    return result


# =====================================================
# SAVE ROSTER
# =====================================================
DEFAULT_INSTRUCTIONS = "1.  Shift Timing: Morning Shift (08:30-14:30hrs), Evening Shift (14:30-20:30hrs), Night Shift (20:30-08:30hrs [Next day]). 2. Shri Debashis Mondal, Shri Akash Kumar Modi, Shri Sumanta Sadhukhan & Shri SSK Suman shall report to Control Room 15 minutes before the commencement of shift duty to note the salient status of the Grid from the previous shift and may leave 15 minutes before the scheduled time. 3. Shift In Charge of a group will assign different responsibilities to his team members. Every Shift-in-charge shall nominate one person from his sub-ordinates to look after the RTSD work."
DEFAULT_ROSTER_HEADER = {
    "organizationHindi": "ग्रिड कंट्रोलर ऑफ इंडिया लिमिटेड (ग्रिड-इंडिया)",
    "officeHindi": "पूर्वी क्षेत्रीय भार प्रेषण केंद्र, कोलकाता",
    "organizationEnglish": "Grid Controller of India Limited (GRID-INDIA)",
    "officeEnglish": "EASTERN REGIONAL LOAD DESPATCH CENTRE, KOLKATA",
    "rosterTitle": "CONTROL ROOM SHIFT DUTY ROSTER",
}


def roster_header(value: dict | None) -> dict:
    val = value or {}
    return {
        "organizationHindi": val.get("organizationHindi") or DEFAULT_ROSTER_HEADER["organizationHindi"],
        "officeHindi": val.get("officeHindi") or DEFAULT_ROSTER_HEADER["officeHindi"],
        "organizationEnglish": val.get("organizationEnglish") or DEFAULT_ROSTER_HEADER["organizationEnglish"],
        "officeEnglish": val.get("officeEnglish") or DEFAULT_ROSTER_HEADER["officeEnglish"],
        "rosterTitle": val.get("rosterTitle") or DEFAULT_ROSTER_HEADER["rosterTitle"],
    }

@router.post("/saveroster")
def save_roster(data: dict):

    start_date = data.get("startDate")
    end_date = data.get("endDate")
    is_final = data.get("isFinal", False)

    if not start_date or not end_date:
        raise HTTPException(status_code=400, detail="Date range required")

    instructions = data.get("instructions") or DEFAULT_INSTRUCTIONS

    # ðŸ”¹ Leave Approving Authority (NEW)
    leave_auth_raw = data.get("leaveAuthority") or {}

    leave_authority_snapshot = {
        "employeeId": leave_auth_raw.get("employeeId") or leave_auth_raw.get("userId") or leave_auth_raw.get("id"),
        "name": leave_auth_raw.get("name"),
        "designation": leave_auth_raw.get("designation")
    }

    # ðŸ”¹ FETCH ACTIVE GROUP SNAPSHOT
    active_groups = list(roster_group_collection.find({"isActive": True}))
    group_snapshot = []

    for g in active_groups:

        sic = g.get("shiftInCharge", {}) or {}

        shift_incharge_snapshot = {
            "name": sic.get("name"),
            "designation": sic.get("designation"),
            "employeeId": sic.get("employeeId") or sic.get("id")
        }

        members_snapshot = []

        for m in g.get("members", []):
            members_snapshot.append({
                "name": m.get("name"),
                "designation": m.get("designation"),
                "employeeId": m.get("employeeId") or m.get("id")
            })

        group_snapshot.append({
            "groupName": g.get("groupName"),
            "shiftInCharge": shift_incharge_snapshot,
            "members": members_snapshot
        })

    signed = data.get("signedBy") or {}

    signed_snapshot = {
        "employeeId": signed.get("employeeId") or signed.get("userId") or signed.get("id"),
        "name": signed.get("name"),
        "nameHindi": signed.get("nameHindi"),
        "designation": signed.get("designation"),
        "designationHindi": signed.get("designationHindi")
    }

    roster_id = roster_master_collection.insert_one({
        "startDate": start_date,
        "endDate": end_date,
        "data": data.get("data", []),
        "groupDetails": group_snapshot,
        "instructions": instructions,
        "header": roster_header(data.get("header")),
        "signedBy": signed_snapshot,
        "leaveAuthority": leave_authority_snapshot,   # âœ… FIXED
        "signedOn": datetime.utcnow() if is_final else None,
        "isFinal": is_final,
        "createdOn": datetime.utcnow(),
        "calendarPushed": False,
        "distribution": data.get("distribution"),
    }).inserted_id

    try:
        from crew_legacy.services.google_sheet_sync_service import sync_roster_draft_or_final_to_sheet
        sync_roster_draft_or_final_to_sheet(str(roster_id))
    except Exception:
        pass

    return {
        "message": "Roster saved",
        "rosterId": str(roster_id)
    }

# =====================================================
# HISTORY
# =====================================================

@router.get("/rosterhistory")
def history():

    data = roster_master_collection.find().sort("createdOn", -1)

    return [
        {
            "id": str(r["_id"]),
            "startDate": r["startDate"],
            "endDate": r["endDate"],
            "isFinal": r.get("isFinal", False),
            "calendarPushed": r.get("calendarPushed", False)
        }
        for r in data
    ]


# =====================================================
# LOAD
# =====================================================

@router.get("/loadroster/{roster_id}")
def load_roster(roster_id: str):

    roster = roster_master_collection.find_one({"_id": ObjectId(roster_id)})

    if not roster:
        raise HTTPException(status_code=404, detail="Roster not found")

    return {
        "startDate": roster["startDate"],
        "endDate": roster["endDate"],
        "data": roster["data"],
        "groupDetails": roster.get("groupDetails", []),
        "instructions": roster.get("instructions"),
        "header": roster_header(roster.get("header")),
        "distribution": roster.get("distribution", ""),
        "signedBy": enrich_authority_snapshot(roster.get("signedBy")),
        "leaveAuthority": enrich_authority_snapshot(roster.get("leaveAuthority")),
        "signedOn": roster.get("signedOn"),
        "isFinal": roster.get("isFinal", False),
        "calendarPushed": roster.get("calendarPushed", False)
    }



# =========================================================
# Download PDF Roster (UPDATED PROFESSIONAL FORMAT)
# =========================================================

@router.post("/downloadpdf")
def download_roster_pdf(data: dict):


    import os
    import subprocess
    from jinja2 import Environment, FileSystemLoader
    from fastapi.responses import FileResponse
    from datetime import datetime
    import logging

    print("Incoming PDF Data:", data)

    BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

    template_env = Environment(
        loader=FileSystemLoader(os.path.join(BASE_DIR, "templates"))
    )
    template = template_env.get_template("roster_template.html")

    roster_data = data.get("data")
    roster = roster_master_collection.find_one(
        {"_id": ObjectId(data.get("rosterId"))}
    ) if data.get("rosterId") else roster_master_collection.find_one(
        sort=[("createdOn", -1)]
    )

    group_details = roster.get("groupDetails", []) if roster else []
    group_details = sorted(
        group_details,
        key=lambda g: int(g.get("groupName", "Group-99").split("-")[-1])
    )

    signed_raw = data.get("signedBy")

    def lookup_employee_snapshot(source):
        if not source:
            return {}
        candidate_ids = [source.get("employeeId"), source.get("userId"), source.get("id")]
        candidate_ids = [str(value).strip() for value in candidate_ids if value]
        query = {"$or": []}
        for value in candidate_ids:
            query["$or"].append({"employeeId": value})
            query["$or"].append({"userId": value})
            query["$or"].append({"name": value})
        if not query["$or"] and source.get("name"):
            query["$or"].append({"name": source.get("name")})
        if not query["$or"]:
            return {}
        found = employee_collection.find_one(query)
        return found or {}

    # Default values
    sign_name_english = ""
    sign_name_hindi = ""
    sign_designation = ""
    sign_designation_hindi = ""
    sign_employee_id = ""

    # If signedBy is full object (new structure)
    if isinstance(signed_raw, dict):
        resolved = lookup_employee_snapshot(signed_raw)

        sign_name_english = signed_raw.get("name") or resolved.get("name", "")
        sign_name_hindi = signed_raw.get("nameHindi") or resolved.get("nameHindi", "")
        sign_designation = signed_raw.get("designation") or resolved.get("designation", "")
        sign_designation_hindi = signed_raw.get("designationHindi") or resolved.get("designationHindi", "")
        sign_employee_id = signed_raw.get("employeeId") or signed_raw.get("userId") or signed_raw.get("id") or resolved.get("employeeId") or resolved.get("userId") or ""

    # If signedBy is old string format (legacy support)
    elif isinstance(signed_raw, str):
        resolved = lookup_employee_snapshot({"name": signed_raw})
        sign_name_english = resolved.get("name") or signed_raw
        sign_name_hindi = resolved.get("nameHindi", "")
        sign_designation = resolved.get("designation", "")
        sign_designation_hindi = resolved.get("designationHindi", "")
        sign_employee_id = resolved.get("employeeId") or resolved.get("userId") or ""

    # If None or anything else -> keep default empty values

    if not roster_data:
        raise Exception("Roster data missing")

    dates = list(roster_data[0]["data"].keys())

    from datetime import datetime

    start_date_raw = data.get("startDate")
    end_date_raw = data.get("endDate")

    start_date = datetime.strptime(start_date_raw, "%Y-%m-%d").strftime("%d-%b-%Y").upper()
    end_date = datetime.strptime(end_date_raw, "%Y-%m-%d").strftime("%d-%b-%Y").upper()


    # sign_employee = next(
    #     (e for e in employees if e["name"] == data.get("signedBy")),
    #     {}
    # )

    # ==========================================
    # ðŸ”¥ BUILD GROUP-WISE MATRIX (REQUIRED FOR TEMPLATE)
    # ==========================================

    from collections import defaultdict

    group_map = defaultdict(dict)

    # ==========================================
    # ðŸ”¥ CORRECT GROUP-WISE MATRIX BUILD
    # ==========================================

    group_map = {}

    for rec in roster.get("data", []):

        group_name = rec.get("groupName")
        group_dates = rec.get("data", {})   # âœ… THIS IS KEY

        if not group_name:
            continue

        group_map[group_name] = group_dates


    # Convert to template format
    roster_data = [
        {
            "groupName": g,
            "data": group_map[g]
        }
        for g in group_map
    ]

    roster_data = sorted(
        roster_data,
        key=lambda x: int(x["groupName"].split("-")[-1])
    )

    logo_file = os.path.normpath(os.path.join(BASE_DIR, "..", "..", "frontend", "public", "logo.png"))
    logo_path = logo_file.replace("\\", "/") if os.path.exists(logo_file) else ""

    html_content = template.render(
        roster_data=roster_data,
        group_details=group_details,
        start_date=start_date,
        end_date=end_date,
        instructions=data.get("instructions", "").replace("\n", "<br>"),
        distribution=data.get("distribution", "").replace("\n", "<br>"),
        dates=dates,
        generated_on=datetime.now().strftime("%d-%m-%Y %H:%M"),
        header=roster_header(data.get("header") or (roster or {}).get("header")),
        sign_name_english=sign_name_english,
        sign_name_hindi=sign_name_hindi,
        sign_designation=sign_designation,
        sign_designation_hindi=sign_designation_hindi,
        sign_employee_id=sign_employee_id,
        logo_path=logo_path
    )

    temp_html = os.path.join(BASE_DIR, "temp_roster.html")
    with open(temp_html, "w", encoding="utf-8") as f:
        f.write(html_content)

    output_pdf = os.path.join(BASE_DIR, "Duty_Roster.pdf")

    # ðŸ”¥ Chrome path (adjust if needed)
    chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

    subprocess.run([
        chrome_path,
        "--headless",
        "--disable-gpu",
        "--no-sandbox",
        f"--print-to-pdf={output_pdf}",
        temp_html
    ], check=True)

    os.remove(temp_html)

    download_stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    return FileResponse(
        output_pdf,
        media_type="application/pdf",
        filename=f"Duty_Roster_{start_date_raw}_to_{end_date_raw}_{download_stamp}.pdf",
        headers={
            "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
            "Pragma": "no-cache",
            "Expires": "0",
        },
    )


@router.get("/debug/groupdetails/latest")
def debug_latest_groupdetails():

    roster = roster_master_collection.find_one(
        sort=[("createdOn", -1)]
    )

    if not roster:
        return {"message": "No roster found in roster_master_collection"}

    return {
        "rosterId": str(roster["_id"]),
        "startDate": roster.get("startDate"),
        "endDate": roster.get("endDate"),
        "groupDetails_type": str(type(roster.get("groupDetails"))),
        "groupDetails_length": len(roster.get("groupDetails", [])),
        "groupDetails": roster.get("groupDetails"),
        "Signed by": roster.get("signedBy"),
    }


# =========================================================
# Push to calender (create separate daily employee dictionary)
# =========================================================


from datetime import datetime, timedelta

def update_shift_history(roster):

    from crew_legacy.database.database_mongo import employee_shift_history

    start_date = roster.get("startDate")
    end_date = roster.get("endDate")

    if not start_date:
        return

    # ==========================================
    # BUILD EMPLOYEE â†’ GROUP MAP FROM ROSTER
    # ==========================================
    roster_data = roster.get("data", [])
    group_details = roster.get("groupDetails", [])

    emp_group_map = {}

    for group in roster_data:

        group_name = group.get("groupName")

        group_info = next(
            (g for g in group_details if g["groupName"] == group_name),
            {}
        )

        members = group_info.get("members", [])
        sic = group_info.get("shiftInCharge")

        all_members = members.copy()
        if sic:
            all_members.append(sic)

        for m in all_members:

            emp_id = (m.get("employeeId") or "").strip()

            if not emp_id:
                continue

            emp_group_map[emp_id] = {
                "groupName": group_name,
                "name": m.get("name"),
                "designation": m.get("designation")
            }

    # ==========================================
    # GET ALL ACTIVE RECORDS
    # ==========================================
    active_records = list(employee_shift_history.find({
        "isActive": True
    }))

    active_map = {
        r["employeeId"]: r for r in active_records
    }

    new_start_dt = datetime.strptime(start_date, "%Y-%m-%d")

    # ==========================================
    # STEP 1: HANDLE EXISTING EMPLOYEES
    # ==========================================
    for emp_id, existing in active_map.items():

        existing_group = existing.get("groupName")
        existing_start = existing.get("startDate")

        # ðŸ”¥ SAFETY CHECK
        if not existing_start:
            # Option 1: skip bad record
            continue

        try:
            existing_start_dt = datetime.strptime(existing_start, "%Y-%m-%d")
        except Exception:
            # Option 2: skip invalid format
            continue

        new_data = emp_group_map.get(emp_id)

        # ------------------------------------------
        # CASE A: EMPLOYEE REMOVED FROM SHIFT
        # ------------------------------------------
        if not new_data:

            # close if overlapping
            if existing_start_dt < new_start_dt:

                employee_shift_history.update_one(
                    {"_id": existing["_id"]},
                    {
                        "$set": {
                            "endDate": (new_start_dt - timedelta(days=1)).strftime("%Y-%m-%d"),
                            "isActive": False,
                            "updatedOn": datetime.utcnow()
                        }
                    }
                )

            else:
                # future record â†’ delete
                employee_shift_history.delete_one({"_id": existing["_id"]})

            continue

        # ------------------------------------------
        # CASE B: SAME GROUP â†’ CONTINUE
        # ------------------------------------------
        if existing_group == new_data["groupName"]:
            continue

        # ------------------------------------------
        # CASE C: GROUP CHANGED
        # ------------------------------------------
        if existing_start_dt < new_start_dt:

            # close old properly
            employee_shift_history.update_one(
                {"_id": existing["_id"]},
                {
                    "$set": {
                        "endDate": (new_start_dt - timedelta(days=1)).strftime("%Y-%m-%d"),
                        "isActive": False,
                        "updatedOn": datetime.utcnow()
                    }
                }
            )

        else:
            # invalid future â†’ delete
            employee_shift_history.delete_one({"_id": existing["_id"]})

    # ==========================================
    # STEP 2: CREATE NEW RECORDS
    # ==========================================
    for emp_id, data in emp_group_map.items():

        existing = employee_shift_history.find_one({
            "employeeId": emp_id,
            "isActive": True
        })

        # already handled SAME GROUP
        if existing:
            continue

        employee_shift_history.insert_one({
            "employeeId": emp_id,
            "name": data.get("name"),
            "designation": data.get("designation"),

            "groupName": data.get("groupName"),

            "startDate": start_date,
            "endDate": None,

            "isActive": True,

            "createdOn": datetime.utcnow()
        })

@router.post("/push-to-calendar/{roster_id}")
def push_roster_to_calendar(roster_id: str):

    try:
        object_id = ObjectId(roster_id)
    except:
        raise HTTPException(status_code=400, detail="Invalid roster ID")

    # ==========================================
    # FETCH ROSTER (FIXES YOUR ERROR)
    # ==========================================
    roster = roster_master_collection.find_one({"_id": object_id})
    print("ðŸ”¥ PUSH CALLED")
    print("Roster ID:", roster_id)
    print("Is Final:", roster.get("isFinal"))
    print("Data length:", len(roster.get("data", [])))

    if not roster:
        raise HTTPException(status_code=404, detail="Roster not found")

    is_final = roster.get("isFinal", False)

    start_date = roster.get("startDate")
    end_date = roster.get("endDate")

    roster_data_raw = roster.get("data", [])
    group_details = roster.get("groupDetails", [])
    DiC = roster.get("leaveAuthority", [])
    print("Start of data")
    print(roster)
    print("end of data")

    roster_data = []

    for group in roster_data_raw:

        group_name = group.get("groupName")
        group_dates = group.get("data", {})

        # find members from snapshot
        group_info = next(
            (g for g in group_details if g["groupName"] == group_name),
            {}
        )

        members = group_info.get("members", [])
        sic = group_info.get("shiftInCharge")

        all_members = members.copy()

        if sic:
            all_members.append(sic)

        for date_str, shift in group_dates.items():

            for m in all_members:

                emp_id = (m.get("employeeId") or "").strip()

                is_sic_flag = False

                if sic and emp_id == (sic.get("employeeId") or "").strip():
                    is_sic_flag = True

                roster_data.append({
                    "employeeId": emp_id,
                    "name": m.get("name"),
                    "designation": m.get("designation"),
                    "groupName": group_name,
                    "date": date_str,
                    "shift": shift,
                    "isSIC": is_sic_flag   # ðŸ”¥ FIX
                })

    # ==========================================
    # FINAL â†’ CLEAN OLD DATA
    # ==========================================
    if is_final:
        employee_daily_collection.delete_many({
            "date": {"$gte": start_date, "$lte": end_date},
            "dataSource": "Roster"
        })

    bulk_operations = []
    holiday_by_date = {
        item.get("date"): item.get("holidayName") or "Holiday"
        for item in holiday_master_collection.find({
            "date": {"$gte": start_date, "$lte": end_date},
            "status": {"$not": {"$regex": "^(inactive|deleted)$", "$options": "i"}},
        }, {"date": 1, "holidayName": 1})
        if item.get("date")
    }
    # print(roster_data)

    for rec in roster_data:

        employee_id = (rec.get("employeeId") or "").strip()
        name = rec.get("name")
        designation = rec.get("designation")
        group_name = rec.get("groupName")
        date_str = rec.get("date")
        shift = rec.get("shift")

        is_holiday = "Y" if date_str in holiday_by_date else "N"
        is_sic = rec.get("isSIC", False)

        sic_details = rec.get("sic")
        department_ic = DiC

        # ==========================================
        # SHIFT CONVERSION (CUSTOMIZE IF NEEDED)
        # ==========================================
        def map_shift(shift):
            if shift in ["M1", "M2"]:
                return "Morning"
            elif shift in ["E1", "E2"]:
                return "Evening"
            elif shift in ["N1", "N2"]:
                return "Night"
            elif shift in ["O1", "O2", "OFF"]:
                return "OFF"
            return shift  # fallback

        converted_shift = map_shift(shift)

        # ==========================================
        # CHECK EXISTING RECORD
        # ==========================================
        filter_query = {
            "employeeId": employee_id,
            "date": date_str
        }

        existing_record = employee_daily_collection.find_one(filter_query)

        has_leave = False
        has_training = False

        if existing_record:
            if existing_record.get("leaveStatus") in ["Approved", "Pending"]:
                has_leave = True

            if existing_record.get("trainingName"):
                has_training = True

        # ==========================================
        # BUILD SAFE UPDATE
        # ==========================================



        set_fields = {
            "name": name,
            "designation": designation,
            "groupName": group_name,
            "updatedOn": datetime.utcnow(),

            "isHoliday": is_holiday,
            "holidayName": holiday_by_date.get(date_str),
            "compensatoryOffEligible": "Yes" if is_holiday == "Y" else "No"
        }

        # âŒ DO NOT override leave/training
        if not has_leave and not has_training:
            set_fields.update({
                "assignedDuty": converted_shift,
                "actualStatus": converted_shift,
                "dutyAsPerLogbook": converted_shift
            })

        # âœ… FINAL vs DRAFT
        if is_final:
            set_fields.update({
                "attachedRosterId": str(object_id),
                "rosterVersion": str(object_id),
                "isFinalRoster": True,
                "rosterType": "FINAL"
            })
        else:
            set_fields.update({
                "isFinalRoster": False,
                "rosterType": "DRAFT"
            })

        update_doc = {
            "$set": set_fields,
            "$setOnInsert": {
                "employeeId": employee_id,
                "date": date_str,
                "year": int(date_str[:4]),
                "month": int(date_str[5:7]),
                "flag": "Duty",
                "isEditable": True,
                "dataSource": "Roster",

                "isSIC": is_sic,

                "sic": {
                    "employeeId": sic_details.get("employeeId") if sic_details else None,
                    "name": sic_details.get("name") if sic_details else None,
                    "designation": sic_details.get("designation") if sic_details else None,
                    "type": "permanent"
                } if sic_details else None,

                "departmentIC": department_ic,

                "trainingName": None,
                "trainingLocation": None,
                "leaveRequestId": None,
                "leaveStatus": None,
                "exchangeRequestId": None,
                "exchangeStatus": None,
                "remarks": None,

                "createdOn": datetime.utcnow()
            }
        }

        bulk_operations.append(
            UpdateOne(filter_query, update_doc, upsert=True)
        )

        # ==========================================
        # C-OFF ONLY FOR FINAL
        # ==========================================
        if is_final and is_holiday == "Y" and converted_shift not in ["OFF", None]:
            coff_doc = {
                "employeeId": employee_id,
                "date": date_str,
                "earnedDate": date_str,
                "expiryDate": f"{int(date_str[:4]) + 1}-03-31",
                "status": "Available",
                "reason": "Duty performed on roster holiday",
                "type": "C-OFF",
                "createdOn": datetime.utcnow(),
                "rosterId": str(object_id),
                "reference": {"type": "Roster", "rosterId": str(object_id)},
            }

            compensatory_off_collection.update_one(
                {
                    "employeeId": employee_id,
                    "date": date_str,
                    "type": "C-OFF"
                },
                {"$setOnInsert": coff_doc},
                upsert=True
            )
            compensatory_off_collection.update_one(
                {
                    "employeeId": employee_id,
                    "date": date_str,
                    "type": "C-OFF",
                    "status": {"$exists": False},
                },
                {
                    "$set": {
                        "earnedDate": date_str,
                        "expiryDate": f"{int(date_str[:4]) + 1}-03-31",
                        "status": "Available",
                        "reason": "Duty performed on roster holiday",
                        "reference": {"type": "Roster", "rosterId": str(object_id)},
                    }
                },
            )

    # ==========================================
    # EXECUTE BULK
    # ==========================================
    if bulk_operations:
        employee_daily_collection.bulk_write(bulk_operations)

    # ðŸ”¥ UPDATE SHIFT HISTORY (NEW ENGINE)

    if is_final:
        update_shift_history(roster)

    # ==========================================
    # MARK CALENDAR PUSHED
    # ==========================================
    roster_master_collection.update_one(
        {"_id": object_id},
        {"$set": {"calendarPushed": True}}
    )

    try:
        from crew_legacy.services.google_sheet_sync_service import sync_roster_draft_or_final_to_sheet
        sync_roster_draft_or_final_to_sheet(str(object_id))
    except Exception:
        pass

    return {
        "message": "Roster pushed successfully",
        "type": "FINAL" if is_final else "DRAFT"
    }

# =========================================================
# calender View page
# =========================================================


from collections import defaultdict
from fastapi import APIRouter, Query
from crew_legacy.database.database_mongo import employee_daily_collection



from collections import defaultdict
from fastapi import Query


def normalize_members(members):
    normalized = []
    for m in members:
        emp_id = (m.get("employeeId") or m.get("id") or "").strip()

        if not emp_id:
            continue

        normalized.append({
            "employeeId": emp_id,
            "name": m.get("name"),
            "designation": m.get("designation")
        })
    return normalized


def _is_operational_shift_duty(value: str) -> bool:
    duty = str(value or "").strip().upper()
    return duty in {"MORNING", "EVENING", "NIGHT", "M1", "M2", "E1", "E2", "N1", "N2"}


def sync_holiday_comp_off_for_roster_date(
    date_str: str,
    holiday_name: str = "Holiday",
    allow_future: bool = False,
) -> dict:
    """Award roster C-OFF for a holiday date, excluding staff on leave/sports/training."""
    date_str = str(date_str or "").strip()
    if not date_str:
        return {"created": 0, "eligible": 0, "skippedOnLeave": 0, "rosterId": None}

    today_str = datetime.now().strftime("%Y-%m-%d")
    if not allow_future and date_str > today_str:
        return {"created": 0, "eligible": 0, "skippedOnLeave": 0, "rosterId": None, "skippedFuture": True}

    roster = roster_master_collection.find_one(
        {
            "startDate": {"$lte": date_str},
            "endDate": {"$gte": date_str},
            "$or": [{"isFinal": True}, {"calendarPushed": True}],
        },
        sort=[("createdOn", -1)],
    )

    daily_records = list(employee_daily_collection.find({"date": date_str}))
    if not roster and not daily_records:
        return {"created": 0, "eligible": 0, "skippedOnLeave": 0, "rosterId": None}

    from crew_legacy.database.database_mongo import leave_request_collection
    on_leave_ids = set()
    for lv in leave_request_collection.find({
        "date": date_str,
        "finalStatus": "Approved",
    }):
        if not lv.get("stationLeaveOnly"):
            eid = str(lv.get("employeeId") or "").strip()
            if eid:
                on_leave_ids.add(eid)

    daily_by_emp = {}
    for rec in daily_records:
        eid = str(rec.get("employeeId") or "").strip()
        if eid:
            daily_by_emp[eid] = rec
            duty_upper = str(rec.get("assignedDuty") or "").strip().upper()
            actual_upper = str(rec.get("actualStatus") or "").strip().upper()
            if (
                (rec.get("leaveStatus") == "Approved" and not rec.get("stationLeaveOnly"))
                or duty_upper in {"SPORTS", "TRAINING", "TR", "S"}
                or actual_upper in {"SPORTS", "TRAINING", "TR", "S", "LEAVE"}
            ):
                on_leave_ids.add(eid)

    eligible_map = {}
    skipped_on_leave = 0

    active_groups = list(roster_group_collection.find(
        {"isActive": True},
        {"groupName": 1, "shiftInCharge": 1, "members": 1},
    ))
    active_group_names = {str(g.get("groupName") or "").strip() for g in active_groups if str(g.get("groupName") or "").strip()}
    active_member_ids = set()
    for g in active_groups:
        sic_id = str((g.get("shiftInCharge") or {}).get("employeeId") or "").strip()
        if sic_id:
            active_member_ids.add(sic_id)
        for m in g.get("members") or []:
            mid = str(m.get("employeeId") or "").strip()
            if mid:
                active_member_ids.add(mid)

    # Rule 9: Every Holiday adds 1 C-OFF to Shift Group Person (any duty, only if in an active group)
    if roster:
        group_details = {item.get("groupName"): item for item in (roster.get("groupDetails") or [])}
        for group in roster.get("data") or []:
            group_name = str(group.get("groupName") or "").strip()
            if active_group_names and group_name not in active_group_names:
                continue
            shift = str((group.get("data") or {}).get(date_str) or "").strip()
            detail = group_details.get(group_name) or {}
            people = [*(detail.get("members") or [])]
            if detail.get("shiftInCharge"):
                people.append(detail["shiftInCharge"])
            for person in people:
                employee_id = str(person.get("employeeId") or person.get("userId") or "").strip()
                if not employee_id:
                    continue
                if active_member_ids and employee_id not in active_member_ids:
                    continue
                if employee_id in on_leave_ids:
                    skipped_on_leave += 1
                    continue
                eligible_map[employee_id] = (person, group_name, shift or "Holiday")

    for employee_id, rec in daily_by_emp.items():
        if employee_id in on_leave_ids:
            continue
        group_name = str(rec.get("groupName") or "").strip()
        if active_member_ids and employee_id not in active_member_ids:
            continue
        if active_group_names and group_name not in active_group_names and employee_id not in active_member_ids:
            continue
        duty = str(rec.get("assignedDuty") or "").strip()
        if employee_id not in eligible_map:
            eligible_map[employee_id] = (
                {"name": rec.get("name") or employee_id, "designation": rec.get("designation")},
                group_name,
                duty or "Holiday",
            )

    created = 0
    now = datetime.utcnow()
    roster_id = str(roster["_id"]) if roster else None

    for eid in on_leave_ids:
        if eid in daily_by_emp:
            employee_daily_collection.update_one(
                {"employeeId": eid, "date": date_str},
                {"$set": {"isHoliday": "Y", "holidayName": holiday_name, "compensatoryOffEligible": "No", "updatedOn": now}},
            )

    for employee_id, (person, group_name, shift) in eligible_map.items():
        employee_daily_collection.update_one(
            {"employeeId": employee_id, "date": date_str},
            {"$set": {"isHoliday": "Y", "holidayName": holiday_name, "compensatoryOffEligible": "Yes", "updatedOn": now}},
        )
        result = compensatory_off_collection.update_one(
            {"employeeId": employee_id, "$or": [{"date": date_str}, {"earnedDate": date_str}]},
            {"$setOnInsert": {
                "employeeId": employee_id,
                "employeeName": person.get("name"),
                "designation": person.get("designation"),
                "groupName": group_name,
                "date": date_str,
                "earnedDate": date_str,
                "expiryDate": calculate_expiry(date_str),
                "status": "Available",
                "reason": holiday_name,
                "type": "C-OFF",
                "createdOn": now,
                "rosterId": roster_id,
                "reference": {"type": "Roster Holiday", "rosterId": roster_id, "groupName": group_name, "shift": shift},
            }},
            upsert=True,
        )
        created += int(bool(result.upserted_id))

    return {
        "date": date_str,
        "holidayName": holiday_name,
        "created": created,
        "eligible": len(eligible_map),
        "skippedOnLeave": skipped_on_leave,
        "rosterId": roster_id,
    }


def sync_all_holiday_comp_offs(up_to_date: str | None = None) -> dict:
    """Evaluate all configured holidays up to today and award missing C-OFF credits."""
    from crew_legacy.database.database_mongo import holiday_master_collection
    cutoff = str(up_to_date or datetime.now().strftime("%Y-%m-%d")).strip()
    holidays = list(holiday_master_collection.find({"date": {"$lte": cutoff}}).sort("date", 1))
    total_created = 0
    details = []
    for h in holidays:
        d_str = str(h.get("date") or "").strip()
        h_name = str(h.get("holidayName") or h.get("name") or "Holiday").strip()
        if not d_str:
            continue
        res = sync_holiday_comp_off_for_roster_date(d_str, h_name, allow_future=False)
        total_created += res.get("created", 0)
        details.append(res)
    return {
        "holidaysChecked": len(details),
        "created": total_created,
        "cutoffDate": cutoff,
        "details": details,
    }


@router.get("/calendar-view")
def get_calendar_view(
    start_date: str = Query(...),
    end_date: str = Query(...)
):

    # ==========================================
    # 1ï¸âƒ£ GET MASTER ROSTER (SOURCE OF ROWS)
    # ==========================================
    overlapping_rosters = list(roster_master_collection.find({
        "calendarPushed": True,
        "startDate": {"$lte": end_date},
        "endDate": {"$gte": start_date},
    }).sort("createdOn", 1))
    roster = next(
        (item for item in reversed(overlapping_rosters)
         if item.get("startDate", "") <= start_date <= item.get("endDate", "")),
        overlapping_rosters[-1] if overlapping_rosters else None,
    )

    if not roster:
        raise HTTPException(404, "No active roster found")

    holiday_map = {
        item.get("date"): item.get("holidayName") or "Holiday"
        for item in holiday_master_collection.find({
            "date": {"$gte": start_date, "$lte": end_date},
            "status": {"$not": {"$regex": "^(inactive|deleted)$", "$options": "i"}},
        }, {"date": 1, "holidayName": 1})
        if item.get("date")
    }

    group_details = roster.get("groupDetails", [])

    def calendar_shift_name(value):
        shift = str(value or "").strip().upper()
        if shift in {"M", "M1", "M2", "MORNING"}:
            return "Morning"
        if shift in {"E", "E1", "E2", "EVENING"}:
            return "Evening"
        if shift in {"N", "N1", "N2", "NIGHT"}:
            return "Night"
        if shift in {"O", "O1", "O2", "OFF"}:
            return "OFF"
        return str(value or "-")

    roster_shift_map = {}
    for published_roster in overlapping_rosters:
        for group in (published_roster.get("data") or []):
            for date, shift in (group.get("data") or {}).items():
                roster_shift_map[(group.get("groupName"), date)] = calendar_shift_name(shift)

    group_members_map = {}

    for g in group_details:

        group_name = g.get("groupName")

        members = g.get("members", [])
        sic = g.get("shiftInCharge")

        all_members = []

        for m in members:
            all_members.append({
                "employeeId": get_emp_id(m),
                "name": m.get("name"),
                "designation": m.get("designation"),
                "IsSIC": False
            })

        # ðŸ”¥ Add permanent SIC
        if sic:
            all_members.append({
                "employeeId": (sic.get("employeeId") or "").strip(),
                "name": sic.get("name"),
                "designation": sic.get("designation"),
                "IsSIC": True
            })

        group_members_map[group_name] = all_members

    # ==========================================
    # 2ï¸âƒ£ FETCH DAILY RECORDS (ONLY FOR CELLS)
    # ==========================================
    records = list(employee_daily_collection.find({
        "date": {"$gte": start_date, "$lte": end_date},
        "employeeId": {"$exists": True, "$ne": None}
    }))

    # ==========================================
    # ðŸ”¥ STEP 1: BUILD REPLACEMENT MAP
    # ==========================================
    replacement_map = {}

    for rec in records:

        if rec.get("replacementDuty"):

            rep_for = rec.get("replacementFor")

            if not rep_for:
                continue

            leave_emp_id = (rep_for.get("employeeId") or "").strip()
            date = rec.get("date")

            if leave_emp_id and date:
                replacement_map[(leave_emp_id, date)] = {
                    "employeeId": (rec.get("employeeId") or "").strip(),
                    "name": rec.get("name")
                }

    # ==========================================
    # 3ï¸âƒ£ CREATE LOOKUP MAP
    # ==========================================
    daily_map = defaultdict(dict)

    for rec in records:

        emp_id = (rec.get("employeeId") or "").strip()
        date = rec.get("date")

        if not emp_id or not date:
            continue

        # ðŸ”¥ TEMP SIC DETECTION
        temp_sic_flag = False
        sic_data = rec.get("sic")

        if sic_data and sic_data.get("type") == "temporary":
            if sic_data.get("employeeId") == emp_id:
                temp_sic_flag = True



        # ðŸ”¥ GET REPLACEMENT FOR THIS EMPLOYEE (IF ANY)
        replacement = replacement_map.get((emp_id, date))

        daily_map[(emp_id, date)] = {
            "shift": rec.get("assignedDuty") or "-",
            "isHoliday": date in holiday_map,
            "holidayName": holiday_map.get(date),
            "replacementDuty": bool(rec.get("replacementDuty")),
            "replacementMode": rec.get("replacementMode"),
            "replacementFor": rec.get("replacementFor"),
            "replacementGroupName": rec.get("groupName"),
            "replacementOriginal": rec.get("replacementOriginal"),
            "vacatedDuty": rec.get("vacatedDuty"),
            "vacancyReason": rec.get("vacancyReason"),
            "vacancyReplacement": rec.get("vacancyReplacement"),
            "leaveType": rec.get("leaveType"),
            "leaveStatus": rec.get("leaveStatus"),
            "stationLeave": bool(rec.get("stationLeave")),
            "stationLeaveOnly": bool(rec.get("stationLeaveOnly")),
            "leaveRequestId": str(rec.get("leaveRequestId") or ""),
            "trainingName": rec.get("trainingName"),
            "replacementRequired": bool(
                rec.get("replacementRequired")
                or (rec.get("trainingFinal") or {}).get("replacementRequired")
            ),

            # ðŸ”¥ FIX: Inject correct replacement
            "replacementEmployee": replacement,

            "tempSIC": temp_sic_flag
        }

    # ==========================================
    # 4ï¸âƒ£ BUILD FINAL RESPONSE (ROW FROM ROSTER)
    # ==========================================
    final_output = []

    # generate all dates in range
    from datetime import datetime, timedelta

    start_dt = datetime.strptime(start_date, "%Y-%m-%d")
    end_dt = datetime.strptime(end_date, "%Y-%m-%d")

    date_list = []
    curr = start_dt
    while curr <= end_dt:
        date_list.append(curr.strftime("%Y-%m-%d"))
        curr += timedelta(days=1)

    # build group-wise output
    def group_sort_key(g):
        try:
            return int(g.split("-")[1])
        except:
            return 999
    for group_name in sorted(group_members_map.keys(), key=group_sort_key):

        members = group_members_map[group_name]

        emp_list = []

        for emp in members:

            emp_id = emp["employeeId"]

            duties = {}

            for d in date_list:

                duty = daily_map.get((emp_id, d))

                if duty:
                    # Only double-duty replacements preserve the employee's
                    # original roster duty. A normal replacement transfers the
                    # employee to the absent person's duty.
                    if duty.get("replacementDuty") and duty.get("replacementMode") == "double":
                        original = duty.get("replacementOriginal") or {}
                        duties[d] = {
                            "shift": roster_shift_map.get(
                                (group_name, d),
                                original.get("assignedDuty") or duty.get("shift") or "-",
                            ),
                            "isHoliday": bool(duty.get("isHoliday")),
                            "holidayName": duty.get("holidayName"),
                            "leaveType": None,
                            "leaveStatus": None,
                            "stationLeave": False,
                            "stationLeaveOnly": False,
                            "leaveRequestId": "",
                            "trainingName": None,
                            "replacementRequired": False,
                            "replacementEmployee": None,
                            "additionalDuties": [{
                                "shift": duty.get("shift") or "-",
                                "groupName": duty.get("replacementGroupName"),
                                "replacementFor": duty.get("replacementFor"),
                                "type": "Replacement",
                            }],
                            "tempSIC": duty.get("tempSIC", False),
                        }
                    else:
                        duties[d] = duty
                else:
                    duties[d] = {
                        "shift": "-",
                        "isHoliday": d in holiday_map,
                        "holidayName": holiday_map.get(d),
                        "leaveType": None,
                        "leaveStatus": None,
                        "stationLeave": False,
                        "stationLeaveOnly": False,
                        "leaveRequestId": "",
                        "trainingName": None,
                        "replacementRequired": False,
                        "replacementEmployee": None,
                        "tempSIC": False
                    }

            emp_list.append({
                "employeeId": emp_id,
                "name": emp.get("name"),
                "designation": emp.get("designation"),
                "IsSIC": emp.get("IsSIC"),
                "duties": duties
            })

        # ðŸ”¥ SIC always on top
        emp_list.sort(key=lambda x: x["IsSIC"], reverse=True)

        final_output.append({
            "groupName": group_name,
            "employees": emp_list
        })

    return final_output


################# Departmental


def _org_list(value):
    if isinstance(value, list):
        items = value
    elif value in [None, ""]:
        return []
    else:
        items = str(value).split(",")
    return list(dict.fromkeys(
        str(item).strip() for item in items if str(item).strip()
    ))


def _employee_verticals(employee):
    return _org_list(employee.get("verticals") or employee.get("vertical")) or ["Others"]


def _employee_reporting_ids(employee):
    return _org_list(
        employee.get("reportingOfficerIds") or employee.get("reportingOfficerId")
    )


@router.get("/employees/org-structure")
def get_org_structure():

    employees = list(employee_collection.find({}))

    structure = {}

    # Helper map for name lookup
    emp_map = {e.get("userId"): e for e in employees if e.get("userId")}

    for emp in employees:

        dept = emp.get("department") or "General"
        reporting_ids = _employee_reporting_ids(emp)

        officer_names = [
            emp_map[officer_id].get("name")
            for officer_id in reporting_ids
            if officer_id in emp_map
        ] or ["Direct"]

        for vertical in _employee_verticals(emp):
            vertical_group = structure.setdefault(vertical, {})
            for officer_name in officer_names:
                department_group = vertical_group.setdefault(officer_name, {})
                department_group.setdefault(dept, []).append({
                    "name": emp.get("name"),
                    "designation": emp.get("designation"),
                    "userId": emp.get("userId"),
                    "reportingOfficerIds": reporting_ids,
                })

    return structure


@router.get("/employees/org-tree")
def get_org_tree(vertical: str | None = Query(default=None)):

    employees = list(employee_collection.find({}))
    employees = [employee for employee in employees if employee.get("userId")]
    available_verticals = sorted({
        name for employee in employees for name in _employee_verticals(employee)
    })
    selected_verticals = [vertical] if vertical else available_verticals

    def person_node(employee, children_map, path):
        employee_id = employee.get("userId")
        if employee_id in path:
            return None
        child_path = {*path, employee_id}
        children = [
            person_node(child, children_map, child_path)
            for child in children_map.get(employee_id, [])
        ]
        return {
            "expanded": True,
            "type": "person",
            "data": {
                "userId": employee_id,
                "name": employee.get("name") or employee_id,
                "title": employee.get("designation") or "",
                "department": employee.get("department") or "General",
                "verticals": _employee_verticals(employee),
                "reportingOfficerIds": _employee_reporting_ids(employee),
                "image": employee.get("profilePhoto"),
            },
            "children": [child for child in children if child],
        }

    result = []
    for vertical_name in selected_verticals:
        members = [
            employee for employee in employees
            if vertical_name in _employee_verticals(employee)
        ]
        member_ids = {employee.get("userId") for employee in members}
        children_map = defaultdict(list)
        roots = []

        for employee in members:
            applicable_parents = [
                officer_id for officer_id in _employee_reporting_ids(employee)
                if officer_id in member_ids and officer_id != employee.get("userId")
            ]
            if applicable_parents:
                for officer_id in applicable_parents:
                    children_map[officer_id].append(employee)
            else:
                roots.append(employee)

        # Bad legacy data can contain a closed reporting cycle. Keep the chart
        # usable and let the recursive path guard stop the loop.
        if members and not roots:
            roots = members

        roots.sort(key=lambda item: (item.get("name") or "").lower())
        result.append({
            "expanded": True,
            "type": "vertical",
            "data": {
                "name": vertical_name,
                "title": f"{len(members)} employee{'s' if len(members) != 1 else ''}",
            },
            "children": [person_node(root, children_map, set()) for root in roots],
        })

    return result



######## Previous published roster
@router.get("/previous-final")
def get_previous_final_roster():

    roster = roster_master_collection.find_one(
        {"isFinal": True, "calendarPushed": True},
        sort=[("createdOn", -1)]
    )

    # Older final rosters may pre-date the explicit publish flag.
    if not roster:
        roster = roster_master_collection.find_one(
            {"isFinal": True},
            sort=[("createdOn", -1)]
        )

    if not roster:
        return {}

    return {
        "instructions": roster.get("instructions", ""),
        "header": roster_header(roster.get("header")),
        "distribution": roster.get("distribution", ""),
        "signedBy": enrich_authority_snapshot(roster.get("signedBy")),
        "leaveAuthority": enrich_authority_snapshot(roster.get("leaveAuthority"))
    }


@router.delete("/{roster_id}")
def delete_roster(roster_id: str):

    roster = roster_master_collection.find_one({"_id": ObjectId(roster_id)})

    if not roster:
        raise HTTPException(404, "Roster not found")

    if roster.get("isFinal"):
        raise HTTPException(400, "Final roster cannot be deleted")

    roster_master_collection.delete_one({"_id": ObjectId(roster_id)})

    return {"message": "Draft roster deleted"}


############### Shift person history #####################

from typing import List
from fastapi import Body

@router.post("/shift-history/upload")
def upload_shift_history(data: List[dict] = Body(...)):

    from crew_legacy.database.database_mongo import employee_shift_history
    from datetime import datetime

    bulk = []

    for row in data:

        emp_id = (row.get("employeeId") or "").strip()
        if not emp_id or not row.get("startDate"):
            continue

        bulk.append({
            "employeeId": emp_id,
            "name": row.get("name"),
            "designation": row.get("designation"),
            "groupName": row.get("groupName"),

            "startDate": row.get("startDate"),
            "endDate": row.get("endDate"),

            "isActive": True if not row.get("endDate") else False,

            "createdOn": datetime.utcnow()
        })

    if bulk:
        employee_shift_history.insert_many(bulk)

    return {"message": "Uploaded", "count": len(bulk)}


@router.post("/shift-history/upload-excel")
def upload_shift_history_excel(file: UploadFile = File(...)):

    import pandas as pd
    from datetime import datetime

    import math

    def clean_value(val):
        if val is None:
            return None
        if isinstance(val, float) and math.isnan(val):
            return None
        return val

    contents = ensure_upload_allowed(
        file,
        allowed_content_types={
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            "application/vnd.ms-excel",
        },
        allowed_extensions={"xlsx", "xls"},
        max_bytes=5 * 1024 * 1024,
    )

    df = pd.read_excel(contents)

    records = []

    last_emp = None
    last_name = None

    for _, row in df.iterrows():

        emp_id = str(row.get("emp_id") or "")
        name = row.get("name")

        # Handle merged rows
        if emp_id:
            last_emp = emp_id
            last_name = name

        emp_id = last_emp
        name = name or last_name

        if not emp_id:
            continue

        # ðŸ”¥ DATE CONVERSION
        def format_date(val):
            if pd.isna(val):
                return None
            if isinstance(val, datetime):
                return val.strftime("%Y-%m-%d")

            try:
                return datetime.strptime(str(val), "%d-%m-%Y").strftime("%Y-%m-%d")
            except:
                return str(val)

        start_date = format_date(row.get("startDate"))
        end_date = format_date(row.get("endDate"))

        group_name = str(row.get("groupName")).replace(" ", "-")

        records.append({
            "employeeId": str(clean_value(emp_id)),
            "name": clean_value(name),
            "groupName": clean_value(group_name),
            "startDate": clean_value(start_date),
            "endDate": clean_value(end_date),
            "isActive": False if end_date else True,
            "createdOn": datetime.utcnow()
        })

    if records:
        employee_shift_history.insert_many(records)

    return {
        "message": "Excel uploaded successfully",
        "count": len(records)
    }



@router.get("/shift-history/current")
def get_current_shift():


    return list(employee_shift_history.find({
        "isActive": True
    }))

@router.get("/shift-history/all")
def get_all_shift_history():

    data = list(employee_shift_history.find())

    cleaned = []

    import math

    for d in data:
        d["_id"] = str(d["_id"])

        for k, v in d.items():
            if isinstance(v, float) and math.isnan(v):
                d[k] = None

        cleaned.append(d)

    return cleaned


@router.get("/shift-history/export-excel")
def export_shift_history_excel(search: str = Query(default="")):
    import io
    from datetime import datetime as _dt
    from fastapi.responses import StreamingResponse
    import openpyxl
    from openpyxl.styles import Font, PatternFill, Alignment

    def _fmt_dur(days: int) -> str:
        if not days or days <= 0:
            return "0 Days"
        y, rem = divmod(days, 365)
        m, d = divmod(rem, 30)
        parts = []
        if y > 0:
            parts.append(f"{y} Yr")
        if m > 0:
            parts.append(f"{m} Mo")
        if d > 0:
            parts.append(f"{d} Days")
        return " ".join(parts)

    def _span_days(s_str: str, e_str: str | None) -> int:
        if not s_str:
            return 0
        try:
            s_d = _dt.strptime(str(s_str)[:10], "%Y-%m-%d").date()
            e_d = _dt.strptime(str(e_str)[:10], "%Y-%m-%d").date() if e_str else _dt.today().date()
            diff = (e_d - s_d).days + 1
            return max(0, diff)
        except Exception:
            return 0

    norm_q = str(search or "").strip().lower()
    raw_spans = list(employee_shift_history.find({}, {"_id": 0}))
    all_emps = list(employee_collection.find({}, {"_id": 0, "userId": 1, "employeeId": 1, "name": 1, "department": 1, "groupName": 1}))

    emp_meta = {}
    for e in all_emps:
        eid = str(e.get("employeeId") or e.get("userId") or "").strip()
        if eid:
            emp_meta[eid] = {
                "employeeId": eid,
                "name": str(e.get("name") or eid).strip(),
                "department": str(e.get("department") or "").strip(),
                "groupName": str(e.get("groupName") or "").strip(),
            }

    grouped = {}
    for eid, m in emp_meta.items():
        grouped[eid] = {
            "employeeId": eid,
            "name": m["name"],
            "department": m["department"],
            "latestGroup": m["groupName"],
            "latestStart": "",
            "isActive": False,
            "spans": [],
        }

    for sp in raw_spans:
        eid = str(sp.get("employeeId") or "").strip()
        if not eid:
            continue
        if eid not in grouped:
            grouped[eid] = {
                "employeeId": eid,
                "name": str(sp.get("name") or eid).strip(),
                "department": "",
                "latestGroup": str(sp.get("groupName") or "").strip(),
                "latestStart": "",
                "isActive": False,
                "spans": [],
            }
        entry = grouped[eid]
        entry["spans"].append(sp)
        if sp.get("isActive") or not sp.get("endDate"):
            entry["isActive"] = True
        st = str(sp.get("startDate") or "")
        if st >= entry["latestStart"]:
            entry["latestStart"] = st
            if sp.get("groupName"):
                entry["latestGroup"] = str(sp.get("groupName")).strip()

    combined_rows = []
    for entry in grouped.values():
        spans = sorted(entry["spans"], key=lambda x: str(x.get("startDate") or ""))
        total_days = sum(_span_days(sp.get("startDate"), sp.get("endDate")) for sp in spans)
        spans_text = "; ".join(
            f"{sp.get('startDate')} -> {sp.get('endDate') or 'Present'}"
            for sp in spans
        ) if spans else "-"
        row = {
            "employeeId": entry["employeeId"],
            "name": entry["name"],
            "department": entry["department"] or "-",
            "groupName": entry["latestGroup"] or "-",
            "spansText": spans_text,
            "totalDays": total_days,
            "totalDuration": _fmt_dur(total_days),
            "inShift": "Yes" if entry["isActive"] else "No",
        }
        if norm_q:
            hay = f"{row['employeeId']} {row['name']} {row['department']} {row['groupName']} {row['spansText']}".lower()
            if norm_q not in hay:
                continue
        combined_rows.append(row)

    combined_rows.sort(key=lambda r: (-r["totalDays"], r["name"].lower()))

    span_rows = []
    for sp in sorted(raw_spans, key=lambda x: (str(x.get("employeeId") or ""), str(x.get("startDate") or ""))):
        eid = str(sp.get("employeeId") or "").strip()
        nm = str(sp.get("name") or (emp_meta.get(eid) or {}).get("name") or eid).strip()
        grp = str(sp.get("groupName") or "-").strip()
        s_dt = str(sp.get("startDate") or "")
        e_dt = str(sp.get("endDate") or "")
        if norm_q:
            hay = f"{eid} {nm} {grp} {s_dt} {e_dt}".lower()
            if norm_q not in hay:
                continue
        span_rows.append([
            eid,
            nm,
            grp,
            s_dt,
            e_dt or "Present",
            _span_days(s_dt, e_dt or None),
            "Yes" if (sp.get("isActive") or not e_dt) else "No",
        ])

    wb = openpyxl.Workbook()
    header_fill = PatternFill("solid", fgColor="1E3A8A")
    header_font = Font(color="FFFFFF", bold=True)

    ws1 = wb.active
    ws1.title = "Combined Total"
    h1 = ["Emp ID", "Name", "Department", "Current Group", "Shift Spans", "Total Days", "Total Duration", "In Shift"]
    ws1.append(h1)
    for col_idx in range(1, len(h1) + 1):
        c = ws1.cell(1, col_idx)
        c.fill = header_fill
        c.font = header_font
        c.alignment = Alignment(horizontal="center")
    for r in combined_rows:
        ws1.append([
            r["employeeId"], r["name"], r["department"], r["groupName"],
            r["spansText"], r["totalDays"], r["totalDuration"], r["inShift"],
        ])
    widths1 = [12, 26, 20, 15, 48, 12, 20, 10]
    for i, w in enumerate(widths1, 1):
        ws1.column_dimensions[openpyxl.utils.get_column_letter(i)].width = w
    ws1.freeze_panes = "A2"

    ws2 = wb.create_sheet("All Spans")
    h2 = ["Emp ID", "Name", "Group", "Start Date", "End Date", "Days", "Active"]
    ws2.append(h2)
    for col_idx in range(1, len(h2) + 1):
        c = ws2.cell(1, col_idx)
        c.fill = header_fill
        c.font = header_font
        c.alignment = Alignment(horizontal="center")
    for r in span_rows:
        ws2.append(r)
    widths2 = [12, 26, 14, 14, 14, 10, 10]
    for i, w in enumerate(widths2, 1):
        ws2.column_dimensions[openpyxl.utils.get_column_letter(i)].width = w
    ws2.freeze_panes = "A2"

    buf = io.BytesIO()
    wb.save(buf)
    buf.seek(0)
    return StreamingResponse(
        buf,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": 'attachment; filename="Shift_History_Combined_and_Spans.xlsx"'},
    )


@router.get("/shift-history/{employee_id}")
def get_employee_shift_history(employee_id: str):

    from crew_legacy.database.database_mongo import employee_shift_history

    records = list(employee_shift_history.find({
        "employeeId": employee_id
    }).sort("startDate", 1))

    for r in records:
        r["_id"] = str(r["_id"])

    return records


@router.delete("/shift-history/{record_id}")
def delete_shift_record(record_id: str):

    from bson import ObjectId

    result = employee_shift_history.delete_one({
        "_id": ObjectId(record_id)
    })

    if result.deleted_count == 0:
        raise HTTPException(404, "Record not found")

    return {"message": "Deleted successfully"}

@router.put("/shift-history/{record_id}")
def update_shift_record(record_id: str, data: dict):

    from bson import ObjectId

    update_fields = {
        "employeeId": data.get("employeeId"),
        "name": data.get("name"),
        "groupName": data.get("groupName"),
        "startDate": data.get("startDate"),
        "endDate": data.get("endDate"),
        "isActive": data.get("isActive"),
        "updatedOn": datetime.utcnow()
    }

    employee_shift_history.update_one(
        {"_id": ObjectId(record_id)},
        {"$set": update_fields}
    )

    return {"message": "Updated successfully"}


