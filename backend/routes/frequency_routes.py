# frequency_routes.py
import json
import base64
import io
import os
import re
import uuid
import shutil
from pathlib import Path
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from datetime import datetime, timedelta, time
from xml.sax.saxutils import escape as xml_escape
import requests
import pandas as pd
import numpy as np

# Matplotlib is used only for PNG exports.  Keep it lazy so a blocked native
# extension (for example, antivirus quarantining ft2font) does not prevent the
# complete API, including login, from starting.
plt = None
mdates = None

from docx import Document
import docx.shared
from docx.enum.section import WD_ORIENT, WD_SECTION
from docx.enum.text import WD_ALIGN_PARAGRAPH

from reportlab.lib.pagesizes import A4, landscape, portrait
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Image, PageBreak, Table, TableStyle, BaseDocTemplate, PageTemplate, Frame, NextPageTemplate
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors

from fastapi import APIRouter, File, UploadFile, Query, Form, Body, HTTPException, Depends
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from typing import Optional, List
from services.db_handler import MongoService
from crew_legacy.admin_logic.auth_utils import get_authenticated_user
from crew_legacy.admin_logic.notification_service import (
    replacement_mail_settings,
    send_email,
    workflow_mail_templates,
)

router = APIRouter(
    prefix="/api/frequency",
    tags=["Frequency Report"]
)

SSE_REPORT_JOBS = {}
CRMS_MESSAGE_URL = "https://crms.erldc.in/MessageAppUI/getIssuedMessagesApi"
CRMS_VIOLATION_TYPES = {"frequency", "deviation"}
CRMS_TRANSMISSION_OUTAGE_URL = "https://crms.erldc.in/Codebook/TrElementOutageHistoryData"
CRMS_TRANSMISSION_ELEMENT_TYPE = "AC_TRANSMISSION_LINE_CIRCUIT"
CRMS_PHYSICAL_REGULATION_REASON = "H/T ON PHYSICAL REGULATION"

# ──────────────────────────────────────────────────────────────
# TYPE-SAFE FORMATTING & METRIC RESOLUTION HELPERS
# ──────────────────────────────────────────────────────────────

def safe_float(val):
    if val is None:
        return None
    if isinstance(val, (int, float)):
        return float(val)
    try:
        val_str = str(val).strip()
        if val_str in ["—", "", "None", "null"]:
            return None
        return float(val_str.replace("%", "").strip())
    except ValueError:
        return None

def safe_round(val, decimals=0):
    f_val = safe_float(val)
    if f_val is None:
        return "—"
    return round(f_val, decimals)

def safe_format_mw(val):
    f_val = safe_float(val)
    if f_val is None:
        return "—"
    return f"{f_val:.0f} MW"

def safe_format_hz(val):
    f_val = safe_float(val)
    if f_val is None:
        return "—"
    return f"{f_val:.3f} Hz"

def safe_format_pct(val):
    f_val = safe_float(val)
    if f_val is None:
        return "—"
    return f"{f_val:.1f}%"

def export_font_size(payload: dict, default=8.5):
    try:
        size = float(payload.get("export_font_size", default))
    except Exception:
        size = float(default)
    return max(7.0, min(size, 16.0))

def apply_docx_font_size(doc, size_pt):
    size = docx.shared.Pt(size_pt)
    for paragraph in doc.paragraphs:
        for run in paragraph.runs:
            run.font.size = size
    for table in doc.tables:
        for row in table.rows:
            for cell in row.cells:
                for paragraph in cell.paragraphs:
                    for run in paragraph.runs:
                        run.font.size = size

def report_entity_label(row):
    name = str(row.get("plant_name") or "").strip()
    if row.get("is_state"):
        return name
    type_text = str(row.get("type") or "").strip().upper()
    state_text = str(row.get("state") or "").strip().upper()
    bracket = " | ".join([part for part in [type_text, state_text] if part])
    return f"{name} ({bracket})" if bracket else name

def get_stat(row, key):
    stats = row.get("statistics", {}) or {}
    aliases = {
        "max_od_freq": ["freq_at_max_od", "max_od_freq", "max_od_freq_str"],
        "max_ud_freq": ["freq_at_max_ud", "max_ud_freq", "max_ud_freq_str"],
        "over_drawal_pct": ["od_duration_pct", "over_drawal_pct"],
        "under_drawal_pct": ["helping_duration_pct", "under_drawal_pct"],
    }
    
    val = row.get(key)
    if val is not None:
        return val
    val = stats.get(key)
    if val is not None:
        return val
        
    if key in aliases:
        for alias in aliases[key]:
            val = row.get(alias)
            if val is not None:
                return val
            val = stats.get(alias)
            if val is not None:
                return val
                
    for canonical, alias_list in aliases.items():
        if key in alias_list:
            for alias in [canonical] + alias_list:
                if alias == key:
                    continue
                val = row.get(alias)
                if val is not None:
                    return val
                val = stats.get(alias)
                if val is not None:
                    return val
    return None

def normalize_event_type(value):
    text = str(value or "low").strip().lower()
    if text in ["high", "hf", "high_frequency", "high-frequency"]:
        return "high"
    return "low"

def event_config(event_type):
    mode = normalize_event_type(event_type)
    if mode == "high":
        return {
            "event_type": "high",
            "label": "High Frequency Operation",
            "threshold_label": "Freq>50.05",
            "threshold": 50.05,
            "is_event_freq": lambda freq: freq > 50.05,
            "state_max_key": "max_ud",
            "state_max_label": "Max UD",
            "state_max_compare": lambda dev, current: dev < current,
            "state_max_initial": 999999.0,
        }
    return {
        "event_type": "low",
        "label": "Low Frequency Operation",
        "threshold_label": "Freq<49.9",
        "threshold": 49.9,
        "is_event_freq": lambda freq: freq < 49.9,
        "state_max_key": "max_od",
        "state_max_label": "Max OD",
        "state_max_compare": lambda dev, current: dev > current,
        "state_max_initial": -999999.0,
    }

def lookup_capacity_on_bar(db, entity_list, date_strings):
    if not date_strings:
        date_strings = []
    snapshots = []
    for d in date_strings:
        doc = db.rtg_dashboard_collection.find_one(
            {"snapshot_date": d},
            sort=[("snapshot_time", -1)]
        )
        if doc:
            snapshots.append(doc)
    if not snapshots:
        latest = db.rtg_dashboard_collection.find_one({}, sort=[("snapshot_time", -1)])
        if latest:
            snapshots.append(latest)

    by_id = {}
    by_name = {}
    for doc in snapshots:
        for item in doc.get("data", []) or []:
            cap = safe_float(item.get("cap_on_bar"))
            if cap is None:
                continue
            for key in [item.get("plant_id"), item.get("rtg_plant_id")]:
                if key:
                    by_id[str(key).strip()] = cap
            name = str(item.get("plant_name") or "").strip().upper()
            if name:
                by_name[name] = cap

    result = {}
    for e in entity_list or []:
        pid = str(e.get("plant_id") or "").strip()
        rtg_pid = str(e.get("rtg_plant_id") or "").strip()
        name = str(e.get("plant_name") or e.get("STAGE_NAME") or "").strip().upper()
        cap = by_id.get(rtg_pid) or by_id.get(pid) or by_name.get(name)
        if cap is not None:
            result[pid] = cap
            if rtg_pid:
                result[rtg_pid] = cap
    return result

def get_rtg_cap_on_bar_url():
    db = MongoService()
    record = db.pipeline_config_collection.find_one({"config_type": "RTG"})
    if record and "rtg_cap_on_bar_url" in record:
        return record["rtg_cap_on_bar_url"]

    default_url = "https://rtgapi.grid-india.in/sendData/cap-on-bar/"
    db.pipeline_config_collection.update_one(
        {"config_type": "RTG"},
        {"$set": {"rtg_cap_on_bar_url": default_url}},
        upsert=True
    )
    return default_url

def extract_cap_on_bar_value(payload):
    if isinstance(payload, (int, float, str)):
        return safe_float(payload)
    if isinstance(payload, dict):
        for key in ["cap_on_bar", "capacity_on_bar", "capOnBar", "on_bar", "onbar", "value", "data"]:
            if key not in payload:
                continue
            value = payload.get(key)
            if isinstance(value, list):
                vals = [extract_cap_on_bar_value(item) for item in value]
                vals = [v for v in vals if v is not None]
                return sum(vals) if vals else None
            parsed = extract_cap_on_bar_value(value)
            if parsed is not None:
                return parsed
        return None
    if isinstance(payload, list):
        vals = [extract_cap_on_bar_value(item) for item in payload]
        vals = [v for v in vals if v is not None]
        return sum(vals) if vals else None
    return None

def fetch_rtg_cap_on_bar_raw(date_str: str, plant_id: str, db=None):
    db = db or MongoService()
    if not plant_id:
        return None

    try:
        cached = get_event_raw_data(db, date_str, plant_id=plant_id)
        cached_cap = (((cached or {}).get("sources", {}) or {}).get("rtg", {}) or {}).get("cap_on_bar")
        parsed_cached = safe_float(cached_cap)
        if parsed_cached is not None:
            return parsed_cached
    except Exception as cache_err:
        print(f"Error checking cache for RTG cap-on-bar {plant_id}: {cache_err}")

    rtg_cfg = db.pipeline_config_collection.find_one({"config_type": "RTG"})
    if not rtg_cfg:
        return None

    from services.token_service import TokenService
    try:
        token = TokenService.get_token(
            rtg_cfg["rtg_token_url"],
            rtg_cfg["rtg_username"],
            rtg_cfg["rtg_password"]
        )
    except Exception as e:
        print("Error generating RTG token for cap-on-bar:", e)
        return None

    base_url = get_rtg_cap_on_bar_url()
    if not base_url.endswith("/"):
        base_url += "/"
    url = f"{base_url}{date_str}/{plant_id}/"
    headers = {"Authorization": f"Token {token}", "Content-Type": "application/json"}

    try:
        session = get_legacy_session_no_verify()
        res = session.get(url, headers=headers, timeout=6)
        if res.status_code != 200:
            log_api_hit("RTG_CAP_ON_BAR", date_str, plant_id, url, "failed", res.status_code, f"Response: {res.text[:200]}")
            return None
        cap = extract_cap_on_bar_value(res.json())
        if cap is not None:
            merge_event_raw_data(
                db,
                date_str,
                plant_id=plant_id,
                set_fields={
                    "sources.rtg.cap_on_bar": cap,
                    "sources.rtg.cap_on_bar_fetched_at": datetime.utcnow().isoformat(),
                },
            )
            log_api_hit("RTG_CAP_ON_BAR", date_str, plant_id, url, "success", 200, data_count=1, data_saved=True)
        return cap
    except Exception as e:
        print(f"Error fetching RTG cap-on-bar for {plant_id} on {date_str}:", e)
        log_api_hit("RTG_CAP_ON_BAR", date_str, plant_id, url, "failed", 0, str(e))
        return None

def lookup_rtg_capacity_on_bar(db, entity_list, date_strings):
    result = lookup_capacity_on_bar(db, entity_list, date_strings)
    if not date_strings:
        return result

    for e in entity_list or []:
        if e.get("is_state") or e.get("is_frequency"):
            continue
        pid = str(e.get("plant_id") or "").strip()
        rtg_pid = str(e.get("rtg_plant_id") or pid).strip()
        if not rtg_pid or result.get(rtg_pid) is not None or result.get(pid) is not None:
            continue

        for d in date_strings:
            cap = fetch_rtg_cap_on_bar_raw(d, rtg_pid, db=db)
            if cap is not None:
                result[rtg_pid] = cap
                if pid:
                    result[pid] = cap
                break
    return result

def format_report_plant_name(entity, point=None):
    point = point or {}
    if entity.get("is_state") or point.get("is_state"):
        return str(point.get("plant_name") or entity.get("plant_name") or entity.get("state") or entity.get("state_name") or "").strip()
    plant_name = str(point.get("plant_name") or entity.get("plant_name") or "").strip()
    stage_name = str(point.get("stage_name") or point.get("STAGE_NAME") or entity.get("stage_name") or entity.get("STAGE_NAME") or "").strip()
    stage_id = str(point.get("stage_id") or point.get("STAGE_ID") or entity.get("stage_id") or entity.get("STAGE_ID") or "").strip().replace(".0", "")
    stage_label = stage_name or stage_id
    stage_text = f"St. {stage_label[4:].strip() if stage_label.lower().startswith('st. ') else stage_label}" if stage_label else ""
    plant_upper = plant_name.upper()
    raw_stage_upper = stage_label.upper() if stage_label else ""
    if stage_text and stage_text.upper() != plant_upper and f"({stage_text.upper()})" not in plant_upper and f"({raw_stage_upper})" not in plant_upper and f"STAGE {raw_stage_upper}" not in plant_upper:
        return f"{plant_name} ({stage_text})" if plant_name else stage_text
    return plant_name or stage_text

def lookup_unit_fuel_name(db, plant_id):
    if not plant_id:
        return ""
    plant_id_text = str(plant_id).replace(".0", "")
    plant_id_values = [plant_id, str(plant_id), plant_id_text]
    if plant_id_text.isdigit():
        plant_id_values.append(int(plant_id_text))
    doc = db.unit_collection.find_one(
        {"plant_id": {"$in": plant_id_values}, "ACTIVE": 1},
        {"_id": 0, "FuelName": 1, "fuel_type": 1, "Station_Type_Name": 1}
    )
    return (doc or {}).get("FuelName") or (doc or {}).get("fuel_type") or (doc or {}).get("Station_Type_Name") or ""

def cap_on_bar_reference(cap_on_bar, event_type):
    cap = safe_float(cap_on_bar)
    if cap is None:
        return None
    return cap * 0.94 if normalize_event_type(event_type) == "high" else None

def compute_frequency_statistics(scada_freqs, scada_dts, entity_dev, is_state, event_type):
    cfg = event_config(event_type)
    event_count = 0
    pos_count = 0
    neg_count = 0
    state_extreme_val = cfg["state_max_initial"]
    state_extreme_time = None
    state_extreme_freq = 50.0

    if entity_dev is None:
        return {
            "positive_pct": None,
            "negative_pct": None,
            "state_extreme": None,
            "state_extreme_time": "",
            "state_extreme_freq": None,
        }

    for idx, freq in enumerate(scada_freqs):
        dev_val = entity_dev[idx]
        if not cfg["is_event_freq"](freq):
            continue

        event_count += 1
        if dev_val > 0:
            pos_count += 1
        elif dev_val < 0:
            neg_count += 1

        if is_state and cfg["state_max_compare"](dev_val, state_extreme_val):
            state_extreme_val = dev_val
            state_extreme_time = scada_dts[idx]
            state_extreme_freq = freq

    return {
        "positive_pct": (pos_count / event_count * 100) if event_count > 0 else 0.0,
        "negative_pct": (neg_count / event_count * 100) if event_count > 0 else 0.0,
        "state_extreme": state_extreme_val if state_extreme_time is not None else None,
        "state_extreme_time": state_extreme_time.strftime('%d-%m-%y %H:%M') if state_extreme_time is not None else "",
        "state_extreme_freq": state_extreme_freq if state_extreme_time is not None else None,
    }

# ──────────────────────────────────────────────────────────────
# SETTINGS & CONFIGURATION
# ──────────────────────────────────────────────────────────────

def get_rtg_schedule_url():
    db = MongoService()
    record = db.pipeline_config_collection.find_one({"config_type": "RTG"})
    if record and "rtg_schedule_url" in record:
        return record["rtg_schedule_url"]
    
    default_url = "https://rtgapi.grid-india.in/sendData/wbes-data/"
    db.pipeline_config_collection.update_one(
        {"config_type": "RTG"},
        {"$set": {"rtg_schedule_url": default_url}},
        upsert=True
    )
    return default_url

def get_rtg_scada_url():
    db = MongoService()
    record = db.pipeline_config_collection.find_one({"config_type": "RTG"})
    if record and "rtg_scada_url" in record:
        return record["rtg_scada_url"]
    
    default_url = "https://rtgapi.grid-india.in/sendData/scada-data/"
    db.pipeline_config_collection.update_one(
        {"config_type": "RTG"},
        {"$set": {"rtg_scada_url": default_url}},
        upsert=True
    )
    return default_url

@router.get("/settings")
async def get_settings():
    sch_url = get_rtg_schedule_url()
    scada_url = get_rtg_scada_url()
    return {
        "success": True,
        "rtg_schedule_url": sch_url,
        "rtg_scada_url": scada_url
    }

@router.put("/settings")
async def update_settings(payload: dict):
    sch_url = payload.get("rtg_schedule_url", "").strip()
    scada_url = payload.get("scada_url", "").strip()
    if not sch_url or not scada_url:
        return {"success": False, "error": "URLs cannot be empty"}
    
    db = MongoService()
    db.pipeline_config_collection.update_one(
        {"config_type": "RTG"},
        {"$set": {"rtg_schedule_url": sch_url, "rtg_scada_url": scada_url}},
        upsert=True
    )
    return {"success": True, "message": "Settings updated successfully"}

@router.get("/check-rtg-status")
async def check_rtg_status(start_time: str, end_time: str):
    try:
        st = datetime.fromisoformat(start_time.replace("Z", ""))
        et = datetime.fromisoformat(end_time.replace("Z", ""))
        
        unique_dates = []
        curr = st.date()
        while curr <= et.date():
            unique_dates.append(curr.isoformat())
            curr += timedelta(days=1)
            
        db = MongoService()
        status_by_date = {}
        all_available = True
        
        for d in unique_dates:
            doc = db.rtg_dashboard_collection.find_one(
                {"snapshot_date": d},
                sort=[("snapshot_time", -1)]
            )
            if doc and doc.get("record_count", 0) > 0:
                records = doc.get("data", [])
                has_actuals = any(float(r.get("actual_gen") or r.get("actual_gen_derived") or 0) > 0 for r in records)
                if has_actuals:
                    status_by_date[d] = True
                else:
                    status_by_date[d] = False
                    all_available = False
            else:
                status_by_date[d] = False
                all_available = False
                
        return {
            "success": True,
            "all_available": all_available,
            "status_by_date": status_by_date,
            "message": "Actual data is reporting on RTG. Upload only Frequency Excel file." if all_available else "Actual data is NOT fully reporting on RTG. Both SCADA Actuals & Frequency data upload are required."
        }
    except Exception as e:
        return {"success": False, "error": str(e)}

# ──────────────────────────────────────────────────────────────
# GET /api/frequency/plant-mapping
# ──────────────────────────────────────────────────────────────
@router.get("/plant-mapping")
async def get_plant_mapping():
    db = MongoService()
    data = list(db.map_collection.find({}, {"_id": 0}))

    unit_proj = {
        "_id": 0,
        "plant_id": 1,
        "rtg_plant_id": 1,
        "STAGE_ID": 1,
        "STAGE_NAME": 1,
        "state_name": 1,
        "State_Name": 1,
        "fuel_type": 1,
        "FuelName": 1,
        "owner_name": 1,
        "Installed_Capacity_": 1,
        "AUXILARY_CONSUMPTION": 1,
    }
    units_by_pid_stage = {}
    units_by_stage = {}
    units_by_pid = {}
    for u in db.unit_collection.find({"ACTIVE": 1}, unit_proj):
        u_pid = clean_mapping_value("plant_id", u.get("plant_id", ""))
        u_rpid = clean_mapping_value("rtg_plant_id", u.get("rtg_plant_id", ""))
        u_sid = clean_mapping_value("STAGE_ID", u.get("STAGE_ID", ""))
        if u_pid and u_sid:
            units_by_pid_stage.setdefault((u_pid, u_sid), u)
        if u_sid:
            units_by_stage.setdefault(u_sid, u)
        if u_rpid and u_rpid != "RTG_ER00000":
            units_by_pid.setdefault(u_rpid, u)
        if u_pid and u_pid != "RTG_ER00000":
            units_by_pid.setdefault(u_pid, u)

    rtg_by_pid = {}
    for r in db.db["rtg_generator_details"].find({}, {"_id": 0, "plant_id": 1, "effective_capacity": 1, "installed_capacity": 1, "raw": 1}):
        r_pid = clean_mapping_value("plant_id", r.get("plant_id", ""))
        if r_pid:
            rtg_by_pid[r_pid] = r

    for row in data:
        for key in SCADA_KEY_FIELDS:
            row[key] = normalize_scada_key_value(row.get(key, ""))
        for key in ["plant_id", "STAGE_ID", "rtg_plant_id"]:
            if key in row:
                row[key] = clean_mapping_value(key, row.get(key, ""))

        pid = row.get("plant_id", "")
        sid = row.get("STAGE_ID", "")
        rpid = row.get("rtg_plant_id", "")

        unit_info = (
            units_by_pid_stage.get((pid, sid))
            or units_by_stage.get(sid)
            or (units_by_pid.get(rpid) if rpid and rpid != "RTG_ER00000" else None)
            or (units_by_pid.get(pid) if pid and pid != "RTG_ER00000" else None)
            or {}
        )

        if not rpid:
            inferred_rpid = clean_mapping_value("rtg_plant_id", unit_info.get("rtg_plant_id", ""))
            if not inferred_rpid:
                u_pid_cand = clean_mapping_value("plant_id", unit_info.get("plant_id", ""))
                if u_pid_cand and u_pid_cand != "RTG_ER00000":
                    inferred_rpid = u_pid_cand
                elif pid and pid != "RTG_ER00000":
                    inferred_rpid = pid
            if inferred_rpid:
                row["rtg_plant_id"] = inferred_rpid
                rpid = inferred_rpid

        rtg_doc = rtg_by_pid.get(rpid) or (rtg_by_pid.get(pid) if pid and pid != "RTG_ER00000" else None) or {}
        rtg_raw = rtg_doc.get("raw") or {}

        if not row.get("STAGE_NAME"):
            row["STAGE_NAME"] = unit_info.get("STAGE_NAME") or ""
        if not row.get("state_name"):
            row["state_name"] = unit_info.get("state_name") or unit_info.get("State_Name") or rtg_raw.get("state_name") or ""
        if not row.get("fuel_type"):
            row["fuel_type"] = unit_info.get("fuel_type") or unit_info.get("FuelName") or rtg_raw.get("fuel_type") or ""
        if not row.get("owner_name"):
            row["owner_name"] = unit_info.get("owner_name") or rtg_raw.get("owner_name") or ""
        if row.get("stage_installed_capacity") in (None, ""):
            cap = unit_info.get("Installed_Capacity_")
            if cap in (None, ""):
                cap = rtg_doc.get("installed_capacity")
            if cap in (None, ""):
                cap = rtg_raw.get("installed_capacity")
            if cap not in (None, ""):
                row["stage_installed_capacity"] = cap
        if row.get("aux_consumption") in (None, ""):
            aux = unit_info.get("AUXILARY_CONSUMPTION")
            if aux in (None, ""):
                aux = rtg_raw.get("auxilary_consumption")
            if aux not in (None, ""):
                row["aux_consumption"] = aux

    return {"success": True, "data": data}


def _schedule_data_generators():
    """Return the WBES generator choices from the maintained frequency map."""
    db = MongoService()
    choices = {}
    for row in db.map_collection.find({}, {"_id": 0, "plant_id": 1, "plant_name": 1, "STAGE_NAME": 1, "mis_name": 1, "station_name": 1, "scada_header": 1, "scada_actual_name": 1, "wbes_name": 1, "wbes_acronym": 1, "utility_type": 1, "type": 1, "is_state": 1}):
        identifier = normalize_wbes_identifier(row.get("wbes_name") or row.get("wbes_acronym"))
        if not identifier or identifier in {"NOTAVAILABLE", "NOT_AVAILABLE", "NA", "NONE"}:
            continue
        mis_name = str(row.get("mis_name") or "").strip()
        display_name = mis_name or row.get("plant_name") or row.get("STAGE_NAME") or identifier
        is_state_flag = (
            row.get("is_state") is True
            or str(row.get("is_state") or "").strip().lower() in {"1", "true", "yes"}
        )
        choices.setdefault(identifier, {
            "id": identifier,
            "label": display_name,
            "mis_name": mis_name,
            # State_IPP rows are generating stations owned by a state entity;
            # they are not state drawal schedules. Only an explicit state map
            # row may enter the CR Health Card's WBES state schedule.
            "kind": "state" if is_state_flag else "generator",
            "wbes_name": row.get("wbes_name") or row.get("wbes_acronym") or identifier,
            "plant_id": row.get("plant_id") or "",
        })
    return sorted(choices.values(), key=lambda item: str(item.get("label") or "").upper())


def _declaration_series(payload: dict, field_tokens: tuple[str, ...]) -> list:
    """Find a declaration series by meaning, not a fixed WBES JSON branch.

    WBES may expose ``ThermalDCJsonData`` or ``HydroDCJsonData`` (and can
    vary declaration order/key casing). Search every DeclarationData block for
    the requested field tokens and return the first numeric series found.
    """
    declarations = payload.get("DeclarationList") or []
    if isinstance(declarations, dict):
        declarations = [declarations]

    # The normal WBES entity response contains DeclarationList. The same
    # helper is also used with a DeclarationData object directly during
    # troubleshooting/export, so support both shapes.
    declaration_sources = []
    if declarations:
        declaration_sources.extend(
            declaration.get("DeclarationData") or {}
            for declaration in declarations
            if isinstance(declaration, dict)
        )
    if isinstance(payload.get("DeclarationData"), dict):
        declaration_sources.append(payload["DeclarationData"])
    if any(str(key).lower().endswith("dcjsondata") for key in payload):
        declaration_sources.append(payload)

    def find_series(value):
        if isinstance(value, dict):
            for key, item in value.items():
                normalized = re.sub(r"[^a-z0-9]", "", str(key).lower())
                if all(token in normalized for token in field_tokens) and isinstance(item, list):
                    return item
            for item in value.values():
                found = find_series(item)
                if found:
                    return found
        elif isinstance(value, list):
            for item in value:
                found = find_series(item)
                if found:
                    return found
        return []

    for declaration_data in declaration_sources:
        found = find_series(declaration_data)
        if found:
            return found
    return []


def _declaration_dc_series(payload: dict) -> tuple[list, list]:
    """Return (on-bar DC, normative DC) from Thermal/Hydro WBES payloads."""
    onbar = _declaration_series(payload, ("seller", "inp", "onbar", "amount"))
    if not onbar:
        # Legacy generator payloads may use SellerInpDCAmount instead.
        onbar = _declaration_series(payload, ("seller", "inp", "dc", "amount"))
    normative = _declaration_series(payload, ("onbar", "normative", "amount"))
    if not normative:
        normative = _declaration_series(payload, ("normative", "amount"))
    return onbar, normative


@router.get("/curve-series")
def get_curve_frequency_series(
    start_date: str = Query(...),
    end_date: str = Query(...),
    refresh: bool = Query(False),
    user=Depends(get_authenticated_user),
):
    """Pre-upload frequency overview using PSP's existing Curve file access."""
    from services.curve_frequency_service import load_curve_frequency_range
    try:
        return load_curve_frequency_range(start_date, end_date, refresh=refresh)
    except ValueError as exc:
        raise HTTPException(400, str(exc)) from exc


@router.post("/curve-series/export-excel")
def export_curve_frequency_excel_post(
    payload: dict = Body(...),
    user=Depends(get_authenticated_user),
):
    """Export loaded Curve frequency overview and statistics to Excel."""
    from services.curve_frequency_service import export_curve_frequency_excel_bytes
    start_date = str(payload.get("start_date") or "").strip()
    end_date = str(payload.get("end_date") or start_date).strip()
    points = payload.get("points")
    if not start_date:
        raise HTTPException(400, "start_date is required.")
    try:
        output = export_curve_frequency_excel_bytes(start_date, end_date, points=points)
        filename = f"Frequency_Overview_{start_date}_{end_date}.xlsx"
        return StreamingResponse(
            output,
            media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            headers={"Content-Disposition": f'attachment; filename="{filename}"'},
        )
    except ValueError as exc:
        raise HTTPException(400, str(exc)) from exc
    except Exception as exc:
        raise HTTPException(500, f"Failed to generate Excel: {str(exc)}") from exc


@router.get("/curve-series/export-excel")
def export_curve_frequency_excel_get(
    start_date: str = Query(...),
    end_date: str = Query(...),
    user=Depends(get_authenticated_user),
):
    """Export loaded Curve frequency overview and statistics to Excel (GET)."""
    from services.curve_frequency_service import export_curve_frequency_excel_bytes
    try:
        output = export_curve_frequency_excel_bytes(start_date, end_date)
        filename = f"Frequency_Overview_{start_date}_{end_date}.xlsx"
        return StreamingResponse(
            output,
            media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            headers={"Content-Disposition": f'attachment; filename="{filename}"'},
        )
    except ValueError as exc:
        raise HTTPException(400, str(exc)) from exc
    except Exception as exc:
        raise HTTPException(500, f"Failed to generate Excel: {str(exc)}") from exc



@router.get("/schedule-data/generators")
async def get_schedule_data_generators():
    return {"success": True, "data": _schedule_data_generators()}


@router.get("/schedule-data")
async def get_schedule_data(
    start_date: str = Query(..., description="Start date in YYYY-MM-DD"),
    end_date: str = Query(..., description="End date in YYYY-MM-DD"),
    generator: str = Query("", description="Mapped WBES name(s), comma separated"),
    generators: str = Query("", description="Mapped WBES name(s), comma separated"),
    kind: str = Query("all", description="all, generator or state"),
    frequency: int = Query(15, description="Output interval: 15, 5 or 1 minutes"),
    refresh: bool = Query(False, description="Fetch the latest WBES revision"),
):
    """Load WBES schedules for a date range and resample the 15-minute source."""
    try:
        start = datetime.strptime(start_date, "%Y-%m-%d").date()
        end = datetime.strptime(end_date, "%Y-%m-%d").date()
    except ValueError as exc:
        raise HTTPException(400, "Dates must be in YYYY-MM-DD format.") from exc
    if end < start:
        raise HTTPException(400, "End date must be on or after start date.")
    if frequency not in {1, 5, 15}:
        raise HTTPException(400, "Frequency must be 15, 5 or 1 minutes.")
    choices = _schedule_data_generators()
    by_id = {item["id"]: item for item in choices}
    requested = [value.strip() for value in (generators or generator).split(",") if value.strip()]
    selected = [by_id.get(normalize_wbes_identifier(value)) for value in requested] if requested else choices
    selected = [item for item in selected if item and (kind in {"all", ""} or item.get("kind") == kind)]
    if requested and not selected:
        raise HTTPException(404, "The selected generator is not present in the WBES mapping.")
    if not selected:
        return {"success": True, "frequency_minutes": frequency, "generators": [], "rows": [], "message": "No WBES generator mappings are configured."}

    acronyms = [item["id"] for item in selected]
    output_rows = []
    diagnostics = []
    source_details = []
    current = start
    while current <= end:
        source = fetch_wbes_schedule_raw(current.strftime("%d-%m-%Y"), acronyms, diagnostics=diagnostics, force_refresh=refresh)
        source_by_acronym = {normalize_wbes_identifier(item.get("Acronym")): item for item in source or []}
        source_details.append({"date": current.isoformat(), "mode": "live" if refresh else "cache_or_live", "utilities": [{"acronym": item.get("Acronym"), "NetScheduleSummary": item.get("NetScheduleSummary")} for item in source or []]})
        # WBES returns 96 quarter-hour samples. Repeat each sample for the
        # requested finer interval; this preserves the published schedule
        # step until a finer source is available.
        steps_per_source = 15 // frequency
        slots = 96 * steps_per_source
        for slot in range(slots):
            minutes = slot * frequency
            timestamp = datetime.combine(current, time(0, 0)) + timedelta(minutes=minutes)
            row = {"timestamp": timestamp.isoformat(timespec="minutes")}
            source_slot = min(95, slot // steps_per_source)
            for item in selected:
                payload = source_by_acronym.get(item["id"]) or {}
                series = (payload.get("NetScheduleSummary") or {}).get("TotalNetSchdAmount") or []
                dc_series, normative_dc_series = _declaration_dc_series(payload)
                row[item["id"]] = safe_float(series[source_slot]) if source_slot < len(series) else None
                row[f"{item['id']}_dc"] = (
                    float(dc_series[source_slot] or 0)
                    if source_slot < len(dc_series)
                    else None
                )
                row[f"{item['id']}_normative_dc"] = (
                    float(normative_dc_series[source_slot] or 0)
                    if source_slot < len(normative_dc_series)
                    else None
                )
            output_rows.append(row)
        current += timedelta(days=1)
    return {
        "success": True,
        "frequency_minutes": frequency,
        "start_date": start_date,
        "end_date": end_date,
        "generators": selected,
        "rows": output_rows,
        "diagnostics": diagnostics,
        "source": "WBES schedule API / existing frequency mapping",
        "source_path": "ResponseBody.GroupWiseDataList[Acronym].NetScheduleSummary.TotalNetSchdAmount[block - 1]",
        "source_details": source_details,
    }


SCHEDULE_DATA_ACTUAL_URL = "http://10.3.230.62:5010/GetThermalGeneratorData"
SCHEDULE_DATA_STATE_ACTUAL_URL = "http://10.3.230.62:5010/GetDemandData"


def _actual_value_list(item):
    for key in ("actual", "Actual", "generation", "Generation", "output", "Output", "values", "data", "mw", "MW", "value", "Value"):
        value = item.get(key) if isinstance(item, dict) else None
        if isinstance(value, list):
            return value
    return []


@router.get("/schedule-data/actual")
async def get_schedule_data_actual(
    start_date: str = Query(...),
    end_date: str = Query(...),
    station_names: str = Query(..., description="MIS names, comma separated"),
    frequency: int = Query(1, description="1 minute actual data"),
    kind: str = Query("generator"),
):
    """Fetch MIS actual generation and return a normalized timestamp matrix."""
    if frequency not in {1, 5, 15}:
        raise HTTPException(400, "Actual frequency must be 1, 5 or 15 minutes.")
    try:
        start = datetime.strptime(start_date, "%Y-%m-%d")
        end = datetime.strptime(end_date, "%Y-%m-%d")
    except ValueError as exc:
        raise HTTPException(400, "Dates must be in YYYY-MM-DD format.") from exc
    stations = [value.strip() for value in station_names.split(",") if value.strip()]
    if not stations:
        raise HTTPException(400, "Select at least one MIS name.")
    params = {
        "startDate": start.strftime("%Y-%m-%d 00:00"),
        "endDate": end.strftime("%Y-%m-%d 23:59"),
        "stationName": ",".join(stations),
        "time": frequency,
    }
    try:
        actual_url = SCHEDULE_DATA_STATE_ACTUAL_URL if kind == "state" else SCHEDULE_DATA_ACTUAL_URL
        response = requests.get(actual_url, params=params, timeout=180)
        response.raise_for_status()
        raw = response.json()
    except Exception as exc:
        raise HTTPException(502, f"Actual data fetch failed: {exc}") from exc
    data = raw.get("data") or raw.get("rows") or raw.get("result") if isinstance(raw, dict) else raw
    data = data if isinstance(data, list) else []
    series = {}
    for index, item in enumerate(data):
        if not isinstance(item, dict):
            continue
        name = str(item.get("stationName") or item.get("StationName") or item.get("name") or item.get("Name") or (stations[index] if index < len(stations) else "")).strip()
        values = _actual_value_list(item)
        if name and values:
            series[name] = values
    if not series and data and all(isinstance(item, dict) for item in data):
        # Some responses are row-oriented: {dateTime, APNRL MW: value, ...}.
        for item in data:
            for station in stations:
                if station in item:
                    series.setdefault(station, []).append(item.get(station))
    max_len = max((len(values) for values in series.values()), default=0)
    interval_count = int(((end - start).total_seconds() // 60) // frequency) + 1
    max_len = max(max_len, interval_count if series else 0)
    rows = []
    for index in range(max_len):
        timestamp = start + timedelta(minutes=index * frequency)
        row = {"timestamp": timestamp.isoformat(timespec="minutes")}
        for station in stations:
            values = series.get(station, [])
            value = values[index] if index < len(values) else None
            try:
                row[station] = round(float(value), 3) if value is not None else None
            except (TypeError, ValueError):
                row[station] = None
        rows.append(row)
    return {"success": True, "kind": kind, "frequency_minutes": frequency, "stations": stations, "rows": rows, "raw": raw if not rows else None}


@router.post("/schedule-data/export-excel")
async def export_schedule_data_excel(payload: dict = Body(...)):
    """Export the already displayed Schedule Data matrix as a real XLSX file."""
    headers = payload.get("headers") or []
    data_rows = payload.get("rows") or []
    if not headers or not isinstance(headers, list) or not isinstance(data_rows, list):
        raise HTTPException(400, "No displayed schedule data was supplied for export.")

    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "Schedule Data"
    ws.append([str(value or "") for value in headers])
    for source_row in data_rows:
        if not isinstance(source_row, list):
            continue
        ws.append(source_row)

    header_fill = PatternFill("solid", fgColor="DCEBFA")
    header_font = Font(bold=True, color="003B82")
    thin_blue = Side(style="thin", color="B9D0EA")
    for cell in ws[1]:
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        cell.border = Border(left=thin_blue, right=thin_blue, top=thin_blue, bottom=thin_blue)
    for row in ws.iter_rows(min_row=2):
        for cell in row:
            cell.border = Border(left=thin_blue, right=thin_blue, top=thin_blue, bottom=thin_blue)
            cell.alignment = Alignment(horizontal="center", vertical="center")

    ws.freeze_panes = "B2"
    ws.auto_filter.ref = ws.dimensions
    ws.row_dimensions[1].height = 34
    for index, header in enumerate(headers, start=1):
        sample_lengths = [len(str(ws.cell(row=row, column=index).value or "")) for row in range(1, min(ws.max_row, 100) + 1)]
        width = max([len(str(header))] + sample_lengths) + 2
        ws.column_dimensions[get_column_letter(index)].width = min(max(width, 14), 34)

    output = io.BytesIO()
    wb.save(output)
    output.seek(0)
    start_date = re.sub(r"[^0-9-]", "", str(payload.get("start_date") or ""))
    end_date = re.sub(r"[^0-9-]", "", str(payload.get("end_date") or ""))
    filename = f"Schedule_Actual_Deviation_{start_date}_{end_date}.xlsx"
    return StreamingResponse(
        output,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )


@router.post("/schedule-data/send-chart-mail")
async def send_schedule_data_chart_mail(
    payload: dict = Body(...),
    user=Depends(get_authenticated_user),
):
    """Mail the browser-generated, generator-wise interactive HTML report."""
    html = str(payload.get("html") or "").strip()
    start_date = re.sub(r"[^0-9-]", "", str(payload.get("startDate") or ""))
    end_date = re.sub(r"[^0-9-]", "", str(payload.get("endDate") or ""))
    generator_names = [
        str(value).strip()
        for value in (payload.get("generatorNames") or [])
        if str(value).strip()
    ]
    if not html or "<html" not in html.lower():
        raise HTTPException(400, "No HTML chart report was supplied.")
    html_bytes = html.encode("utf-8")
    if len(html_bytes) > 2_500_000:
        raise HTTPException(
            413,
            "The HTML report is too large for a normal Microsoft Graph attachment. Reduce the date range or generator selection.",
        )

    settings = replacement_mail_settings()
    template = workflow_mail_templates().get("schedule_data_charts") or {}
    if not settings.get("enabled"):
        raise HTTPException(409, "Enable Microsoft Graph mail delivery in Mail Settings before sending.")
    if not template.get("enabled"):
        raise HTTPException(409, "Enable the Schedule data chart report template in Mail Settings before sending.")
    split_addresses = lambda value: [
        item.strip() for item in re.split(r"[,;\n]+", str(value or "")) if item.strip()
    ]
    recipients = split_addresses(template.get("recipients"))
    cc_recipients = split_addresses(template.get("ccRecipients"))
    if not recipients:
        raise HTTPException(409, "Configure at least one Schedule data chart report recipient in Mail Settings.")

    report_period = start_date if start_date == end_date else f"{start_date} to {end_date}"
    values = {"report_date": report_period}
    try:
        subject = str(template.get("subjectTemplate") or "Schedule Data Charts - {report_date}").format(**values)
        body = str(template.get("bodyTemplate") or "Please find the chart report attached.").format(**values)
    except (KeyError, ValueError) as exc:
        raise HTTPException(400, f"Schedule chart mail template is invalid: {exc}") from exc
    if generator_names:
        body += (
            "<br><br><strong>Generators:</strong> "
            + xml_escape(", ".join(generator_names))
        )
    filename = f"Schedule_Actual_Deviation_Charts_{start_date}_{end_date}.html"
    result = send_email(
        recipients,
        subject,
        body,
        html=True,
        sender=settings.get("sender"),
        enabled=True,
        cc_list=cc_recipients,
        attachments=[{
            "name": filename,
            "contentType": "text/html; charset=utf-8",
            "contentBytes": base64.b64encode(html_bytes).decode("ascii"),
        }],
    )
    if result.get("status") != "sent":
        raise HTTPException(503, result.get("error") or "The chart report email could not be sent.")
    return {
        "success": True,
        "message": (
            f"Generator-wise HTML chart report sent to {result.get('recipientCount', 0)} recipient(s)"
            f" with {result.get('ccRecipientCount', 0)} CC recipient(s)."
        ),
        "attachmentName": filename,
    }


@router.get("/schedule-data/raw")
async def get_schedule_data_raw(
    date: str = Query(..., description="Date in DD-MM-YYYY or YYYY-MM-DD"),
    generator: str = Query(..., description="Mapped WBES acronym"),
    user=Depends(get_authenticated_user),
):
    """Return the cached/API WBES payload for administrator troubleshooting."""
    employee_id = str(user.get("employeeId") or user.get("userId") or "").strip()
    if str(user.get("role") or "").lower() != "admin" and employee_id != "50041":
        raise HTTPException(403, "Raw WBES responses are available to administrators only.")
    try:
        parsed = datetime.strptime(date, "%Y-%m-%d")
        dmy = parsed.strftime("%d-%m-%Y")
    except ValueError:
        try:
            dmy = datetime.strptime(date, "%d-%m-%Y").strftime("%d-%m-%Y")
        except ValueError as exc:
            raise HTTPException(400, "Date must be YYYY-MM-DD or DD-MM-YYYY.") from exc
    identifier = normalize_wbes_identifier(generator)
    if not identifier:
        raise HTTPException(400, "A WBES generator acronym is required.")
    diagnostics = []
    payload = fetch_wbes_schedule_raw(dmy, [identifier], diagnostics=diagnostics)
    return {
        "success": bool(payload),
        "date": dmy,
        "generator": identifier,
        "diagnostics": diagnostics,
        "payload": payload,
    }

# ──────────────────────────────────────────────────────────────
# PUT /api/frequency/plant-mapping
# ──────────────────────────────────────────────────────────────
@router.put("/plant-mapping")
async def update_plant_mapping(payload = Body(...)):
    db = MongoService()
    rows = payload.get("rows") if isinstance(payload, dict) else payload
    if not isinstance(rows, list):
        return {"success": False, "error": "Expected mapping rows as a JSON array.", "received_type": type(payload).__name__}
    updated = 0
    matched = 0
    for row in rows:
        if not isinstance(row, dict):
            continue
        plant_id = row.get("plant_id")
        if plant_id in [None, ""]:
            continue
        stage_id = row.get("STAGE_ID")
        plant_id_str = str(plant_id).strip()
        stage_id_str = str(stage_id).strip() if stage_id not in [None, ""] else ""
        selector = {"plant_id": {"$in": [plant_id, plant_id_str]}}
        if stage_id not in [None, ""]:
            selector["STAGE_ID"] = {"$in": [stage_id, stage_id_str]}

        set_doc = {
            "wbes_name":          row.get("wbes_name", ""),
            "mis_name":           row.get("mis_name", ""),
            "curve_actual":       row.get("curve_actual", ""),
            "wbes_acronym":       row.get("wbes_acronym", ""),
            "scada_key":          normalize_scada_key_value(row.get("scada_key", "")),
            "scada_header":       row.get("scada_header", ""),
            "scada_schedule_key": normalize_scada_key_value(row.get("scada_schedule_key", "")),
            "scada_schedule_header": row.get("scada_schedule_header", ""),
            "scada_dc_key":       normalize_scada_key_value(row.get("scada_dc_key", "")),
            "scada_dc_header":    row.get("scada_dc_header", ""),
            "schedule_source":    row.get("schedule_source", "RTG"),
            "dc_source":          row.get("dc_source", "RTG"),
            "actual_source":      row.get("actual_source", "RTG"),
            "type":               row.get("type", "IPP"),
            "rtg_plant_id":       clean_mapping_value("rtg_plant_id", row.get("rtg_plant_id", "")),
            "crms_utility_name":   clean_mapping_value("crms_utility_name", row.get("crms_utility_name", "")),
            "aux_consumption":    row.get("aux_consumption", ""),
            "is_state":           row.get("is_state", False),
            "is_frequency":       row.get("is_frequency", False),
            "mapping_updated_at": datetime.utcnow().isoformat(),
        }

        result = db.map_collection.update_one(
            selector,
            {"$set": set_doc},
            upsert=False
        )
        if result.matched_count == 0 and stage_id not in [None, ""]:
            result = db.map_collection.update_one(
                {"plant_id": {"$in": [plant_id, plant_id_str]}},
                {"$set": set_doc},
                upsert=False
        )
        matched += result.matched_count
        updated += result.modified_count
    return {"success": True, "updated": updated, "matched": matched, "requested": len(rows)}

# ──────────────────────────────────────────────────────────────
# DATA ACQUISITION & PROCESSING UTILS
# ──────────────────────────────────────────────────────────────

def parse_crms_message_datetime(value):
    if value in [None, ""]:
        return None
    text = str(value).strip()
    for fmt in ("%d-%m-%Y %H:%M", "%d-%m-%Y %H:%M:%S", "%Y-%m-%d %H:%M", "%Y-%m-%dT%H:%M", "%Y-%m-%d %H:%M:%S", "%Y-%m-%dT%H:%M:%S"):
        try:
            return datetime.strptime(text, fmt)
        except Exception:
            continue
    try:
        return pd.to_datetime(text, dayfirst=True).to_pydatetime()
    except Exception:
        return None


def normalize_crms_message(item, msg_dt):
    issued_to = item.get("issuedTo") or item.get("issued_to") or []
    if isinstance(issued_to, str):
        issued_to = [part.strip() for part in issued_to.replace(";", ",").split(",") if part.strip()]
    elif not isinstance(issued_to, list):
        issued_to = [str(issued_to)] if issued_to else []

    copy_to = item.get("copyTo") or []
    if isinstance(copy_to, str):
        copy_to = [part.strip() for part in copy_to.replace(";", ",").split(",") if part.strip()]
    elif not isinstance(copy_to, list):
        copy_to = [str(copy_to)] if copy_to else []

    category = item.get("category") or item.get("Category") or item.get("subcategory") or item.get("subCategory") or []
    if isinstance(category, str):
        category = [part.strip() for part in category.replace(";", ",").split(",") if part.strip()]
    elif not isinstance(category, list):
        category = [str(category)] if category else []

    return {
        "s_no": item.get("sNo") or item.get("s_no"),
        "message_no": item.get("messageNo") or item.get("message_no") or "",
        "message_date": item.get("messageDate") or item.get("message_date") or "",
        "timestamp": msg_dt.strftime("%Y-%m-%d %H:%M:%S"),
        "violation_type": item.get("violationType") or item.get("violation_type") or "",
        "category": category,
        "issued_to": issued_to,
        "issued_by": item.get("issuedBy") or item.get("issued_by") or "",
        "copy_to": copy_to,
        "remarks": item.get("remarks") or "",
    }


async def fetch_crms_frequency_messages(start_dt: datetime, end_dt: datetime):
    """Fetch and normalize CRMS Frequency/Deviation messages for one range."""
    params = {
        "startDate": start_dt.strftime("%Y-%m-%d"),
        "endDate": end_dt.strftime("%Y-%m-%d"),
    }
    session = get_legacy_session_no_verify()
    response = session.get(CRMS_MESSAGE_URL, params=params, timeout=30, verify=False)
    response.raise_for_status()
    payload = response.json()
    raw_messages = payload.get("data") if isinstance(payload, dict) else payload
    if not isinstance(raw_messages, list):
        raw_messages = []

    messages = []
    skipped = 0
    for item in raw_messages:
        if not isinstance(item, dict):
            skipped += 1
            continue
        violation_type = str(item.get("violationType") or item.get("violation_type") or "").strip()
        if violation_type.lower() not in CRMS_VIOLATION_TYPES:
            continue
        msg_dt = parse_crms_message_datetime(item.get("messageDate") or item.get("message_date"))
        if msg_dt is None or msg_dt < start_dt or msg_dt > end_dt:
            continue
        messages.append(normalize_crms_message(item, msg_dt))
    return messages, skipped


@router.get("/crms-deviation-matrix")
async def get_crms_deviation_matrix(
    start_date: str = Query(...),
    end_date: str = Query(...),
    violation_type: str = Query("All"),
):
    """Return daily entity-wise CRMS Deviation/Frequency message counts in matrix form."""
    try:
        d_start = datetime.strptime(start_date.strip(), "%Y-%m-%d").date()
        d_end = datetime.strptime(end_date.strip(), "%Y-%m-%d").date()
    except ValueError as exc:
        raise HTTPException(status_code=400, detail="Dates must use YYYY-MM-DD format") from exc
    if d_end < d_start:
        raise HTTPException(status_code=400, detail="end_date cannot be before start_date")
    if (d_end - d_start).days > 92:
        raise HTTPException(status_code=400, detail="Maximum 93 days per matrix query")

    start_dt = datetime.combine(d_start, datetime.min.time())
    end_dt = datetime.combine(d_end, datetime.max.time())
    messages, skipped = await fetch_crms_frequency_messages(start_dt, end_dt)

    vt_filter = str(violation_type or "All").strip().lower()
    if vt_filter not in {"", "all"}:
        messages = [m for m in messages if str(m.get("violation_type") or "").strip().lower() == vt_filter]

    day_list = []
    cur = d_start
    while cur <= d_end:
        day_list.append(cur.isoformat())
        cur += timedelta(days=1)

    counts_by_day = {d: {} for d in day_list}
    daily_totals = {d: 0 for d in day_list}
    entity_totals = {}

    for msg in messages:
        d_str = str(msg.get("timestamp") or "")[:10]
        if d_str not in counts_by_day:
            continue
        entities_hit = msg.get("issued_to") or ["Unspecified"]
        daily_totals[d_str] += 1
        for ent in entities_hit:
            ent_name = str(ent or "").strip() or "Unspecified"
            counts_by_day[d_str][ent_name] = counts_by_day[d_str].get(ent_name, 0) + 1
            entity_totals[ent_name] = entity_totals.get(ent_name, 0) + 1

    entities = sorted(entity_totals.keys(), key=lambda e: (-entity_totals[e], e.casefold()))
    rows = [
        {
            "date": d_str,
            "counts": {ent: counts_by_day[d_str].get(ent, 0) for ent in entities},
            "dailyTotal": daily_totals[d_str],
        }
        for d_str in day_list
    ]

    return {
        "startDate": d_start.isoformat(),
        "endDate": d_end.isoformat(),
        "violationType": violation_type,
        "entities": entities,
        "rows": rows,
        "entityTotals": entity_totals,
        "grandTotal": sum(daily_totals.values()),
        "skipped": skipped,
    }


def crms_text_list(value):
    if isinstance(value, list):
        items = value
    elif value in [None, ""]:
        return []
    else:
        items = re.split(r"[;,|]+", str(value))
    return list(dict.fromkeys(str(item).strip() for item in items if str(item).strip()))


def crms_first_value(item, *keys):
    for key in keys:
        value = item.get(key)
        if value not in [None, ""]:
            return value
    return ""


def normalize_crms_lookup(value):
    return re.sub(r"[^A-Z0-9]", "", str(value or "").upper())


def normalize_crms_transmission_event(item, event_dt):
    owners = crms_text_list(crms_first_value(
        item, "owner", "OWNER", "Owner", "owners", "OWNERS"
    ))
    agency_name = str(crms_first_value(
        item, "RequestingEntity", "requestingEntity", "REQUESTING_ENTITY",
        "agencyName", "AGENCY_NAME"
    ) or "").strip()
    return {
        "line_name": str(crms_first_value(
            item, "ELEMENTNAME", "elementName", "entityElementName", "NAME", "name"
        ) or "").strip(),
        "timestamp": event_dt.strftime("%Y-%m-%d %H:%M:%S"),
        "outage_date_time": str(crms_first_value(
            item, "OUTAGE_DATE_TIME", "outageDateTime", "outage_date_time", "START_DATE_TIME"
        ) or "").strip(),
        "revived_date_time": str(crms_first_value(
            item, "REVIVED_DATE_TIME", "revivedDateTime", "revived_date_time", "END_DATE_TIME"
        ) or "").strip(),
        "reason": str(crms_first_value(item, "REASON", "reason", "Reason") or "").strip(),
        "owners": owners,
        "agency_name": agency_name,
        "outage_type": str(crms_first_value(item, "OUTAGE_TYPE", "outageType", "outage_type") or "").strip(),
        "element_type": CRMS_TRANSMISSION_ELEMENT_TYPE,
    }


def crms_message_category(message: dict):
    raw = message.get("category") if isinstance(message, dict) else ""
    if isinstance(raw, list) and raw:
        return str(raw[0] or "Message").strip() or "Message"
    if raw:
        return str(raw).strip() or "Message"
    return str((message or {}).get("violation_type") or "Message").strip() or "Message"


def crms_message_issue_time(message: dict):
    raw = str((message or {}).get("message_date") or (message or {}).get("timestamp") or "")
    time_part = raw.split(" ")[1] if " " in raw else (raw.split("T")[1] if "T" in raw else raw)
    parts = time_part.split(":")
    if len(parts) >= 2 and parts[0] and parts[1]:
        return f"{parts[0]}:{parts[1]} hrs"
    return raw


def crms_message_rows(row: dict):
    messages = row.get("crms_messages") or []
    if not isinstance(messages, list):
        return []
    result = []
    for message in messages:
        if not isinstance(message, dict):
            continue
        result.append({
            "category": crms_message_category(message),
            "issue_time": crms_message_issue_time(message),
            "message_no": message.get("message_no") or "",
        })
    return result


def append_pdf_chart_note(story, row, styles):
    note = str(row.get("chart_note") or "").strip()
    if not note:
        return
    note_style = ParagraphStyle(
        "ChartNote",
        parent=styles["Normal"],
        fontSize=8,
        leading=10,
        textColor=colors.HexColor("#1E293B"),
        backColor=colors.HexColor("#F8FAFC"),
        borderColor=colors.HexColor("#CBD5E1"),
        borderWidth=0.5,
        borderPadding=5,
        spaceBefore=6,
        spaceAfter=4,
    )
    story.append(Paragraph(f"<b>Chart Note:</b> {xml_escape(note)}", note_style))


def append_docx_chart_note(doc, row):
    note = str(row.get("chart_note") or "").strip()
    if not note:
        return
    paragraph = doc.add_paragraph()
    paragraph.add_run("Chart Note: ").bold = True
    paragraph.add_run(note)


def append_pdf_crms_messages(story, row, styles):
    messages = crms_message_rows(row)
    if not messages:
        return
    small_style = ParagraphStyle("CrmsSmall", parent=styles["Normal"], fontSize=6, leading=7)
    story.append(Spacer(1, 4))
    story.append(Paragraph("Issued CRMS Messages", ParagraphStyle(
        "CrmsHeading",
        parent=styles["Heading3"],
        fontSize=8,
        textColor=colors.HexColor("#0F172A"),
        spaceAfter=3,
    )))
    data = [["Category", "Issue Time", "Msg No"]]
    for msg in messages:
        data.append([
            Paragraph(xml_escape(msg["category"]), small_style),
            Paragraph(xml_escape(msg["issue_time"]), small_style),
            Paragraph(xml_escape(msg["message_no"]), small_style),
        ])
    table = Table(data, colWidths=[80, 70, 130])
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#EAF2FF")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.HexColor("#0F172A")),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, 0), 6),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#CBD5E1")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("BACKGROUND", (0, 1), (-1, -1), colors.white),
    ]))
    story.append(table)


def append_pdf_annexure_writeup_crms(story, row, styles):
    note = str(row.get("chart_note") or "").strip() or "-"
    messages = crms_message_rows(row)
    small_style = ParagraphStyle("AnnexureSmall", parent=styles["Normal"], fontSize=6, leading=7)
    heading_style = ParagraphStyle("AnnexureHeading", parent=styles["Normal"], fontSize=6.5, leading=8, textColor=colors.HexColor("#0F172A"))

    note_table = Table([
        [Paragraph("<b>Observation</b>", heading_style)],
        [Paragraph(xml_escape(note), small_style)],
    ], colWidths=[270])
    note_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#EAF2FF")),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#CBD5E1")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ]))

    crms_data = [[Paragraph("<b>Category</b>", small_style), Paragraph("<b>Issue Time</b>", small_style), Paragraph("<b>Msg No</b>", small_style)]]
    if messages:
        for msg in messages:
            crms_data.append([
                Paragraph(xml_escape(msg["category"]), small_style),
                Paragraph(xml_escape(msg["issue_time"]), small_style),
                Paragraph(xml_escape(msg["message_no"]), small_style),
            ])
    else:
        crms_data.append([Paragraph("-", small_style), Paragraph("-", small_style), Paragraph("-", small_style)])
    crms_table = Table(crms_data, colWidths=[80, 70, 120])
    crms_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#EAF2FF")),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#CBD5E1")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ]))

    wrapper = Table([[note_table, crms_table]], colWidths=[285, 285])
    wrapper.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 6),
    ]))
    story.append(wrapper)


def append_docx_crms_messages(doc, row):
    messages = crms_message_rows(row)
    if not messages:
        return
    doc.add_paragraph("Issued CRMS Messages")
    table = doc.add_table(rows=1, cols=3)
    table.style = "Light Shading Accent 1"
    headers = ["Category", "Issue Time", "Msg No"]
    for idx, header in enumerate(headers):
        table.rows[0].cells[idx].text = header
    for msg in messages:
        cells = table.add_row().cells
        cells[0].text = msg["category"]
        cells[1].text = msg["issue_time"]
        cells[2].text = msg["message_no"]
    for table_row in table.rows:
        for cell in table_row.cells:
            for paragraph in cell.paragraphs:
                for run in paragraph.runs:
                    run.font.size = docx.shared.Pt(7)
    doc.add_paragraph()


def append_docx_annexure_writeup_crms(doc, row):
    note = str(row.get("chart_note") or "").strip() or "-"
    messages = crms_message_rows(row)

    wrapper = doc.add_table(rows=1, cols=2)
    wrapper.style = "Table Grid"
    left, right = wrapper.rows[0].cells
    left.width = docx.shared.Inches(5.0)
    right.width = docx.shared.Inches(5.0)

    left.paragraphs[0].text = "Observation"
    left.paragraphs[0].runs[0].bold = True
    left.add_paragraph(note)

    right.paragraphs[0].text = "Issued CRMS Messages"
    right.paragraphs[0].runs[0].bold = True
    if messages:
        for msg in messages:
            right.add_paragraph(
                f"{msg['category']} | {msg['issue_time']} | {msg['message_no']}",
                style=None,
            )
    else:
        right.add_paragraph("-")

    for table_row in wrapper.rows:
        for cell in table_row.cells:
            for paragraph in cell.paragraphs:
                for run in paragraph.runs:
                    run.font.size = docx.shared.Pt(7)


@router.get("/crms-messages")
async def get_crms_frequency_messages(start_time: str = Query(...), end_time: str = Query(...)):
    try:
        st = datetime.fromisoformat(start_time.replace("Z", ""))
        et = datetime.fromisoformat(end_time.replace("Z", ""))
        if et < st:
            return {"success": False, "error": "end_time must be after start_time", "messages": []}
        messages, skipped = await fetch_crms_frequency_messages(st, et)

        return {
            "success": True,
            "messages": messages,
            "count": len(messages),
            "skipped": skipped,
            "source_url": CRMS_MESSAGE_URL,
        }
    except Exception as e:
        return {"success": False, "error": str(e), "messages": []}


class FrequencyMessageRange(BaseModel):
    start_time: str
    end_time: str


class FrequencyMessageTimelinePayload(BaseModel):
    ranges: List[FrequencyMessageRange]
    event_id: Optional[str] = None
    stored_only: bool = False


CRMS_CONSTITUENT_DEFAULTS = {
    "BSPTCL": "Bihar",
    "DVC": "DVC",
    "JUSNL": "Jharkhand",
    "GRIDCO": "Odisha",
    "WBSETCL": "West Bengal",
    "SIKKIM": "Sikkim",
}


def _timeline_state_mappings(db):
    """Build CRMS addressee -> state mapping from maintained Frequency Mapping."""
    by_alias = {}
    for alias, display in CRMS_CONSTITUENT_DEFAULTS.items():
        by_alias[normalize_crms_lookup(alias)] = {"display_name": display}
    for item in db.map_collection.find({"is_state": True}, {"_id": 0}):
        display = str(item.get("plant_name") or item.get("state_name") or item.get("state") or "").strip()
        aliases = crms_text_list(item.get("crms_utility_name"))
        if not aliases:
            aliases = [alias for alias, name in CRMS_CONSTITUENT_DEFAULTS.items() if normalize_crms_lookup(name) == normalize_crms_lookup(display)]
        mapped = {**item, "display_name": display or str(item.get("crms_utility_name") or "").strip()}
        for alias in aliases:
            if normalize_crms_lookup(alias):
                by_alias[normalize_crms_lookup(alias)] = mapped
    return by_alias


def _nearest_saved_event_values(db, message_dt: datetime, state_name: str):
    """Read the nearest frequency/deviation point from a saved event."""
    event = db.db[EVENT_COLLECTION].find_one(
        {"start_time": {"$lte": message_dt.isoformat(timespec="minutes")}, "end_time": {"$gte": message_dt.isoformat(timespec="minutes")}},
        {"_id": 0},
        sort=[("updated_at", -1)],
    )
    if not event:
        return None, None
    wanted = normalize_crms_lookup(state_name)
    for point in event.get("data_points") or []:
        if str(point.get("type") or "").strip().lower() != "state":
            continue
        point_name = point.get("state") or point.get("state_name") or point.get("plant_name")
        if normalize_crms_lookup(point_name) != wanted:
            continue
        series = point.get("series") or {}
        timestamps = series.get("timestamps") or []
        nearest_index = None
        nearest_seconds = None
        for index, value in enumerate(timestamps):
            try:
                parsed = pd.to_datetime(value).to_pydatetime()
            except Exception:
                continue
            seconds = abs((parsed - message_dt).total_seconds())
            if nearest_seconds is None or seconds < nearest_seconds:
                nearest_index, nearest_seconds = index, seconds
        if nearest_index is None or nearest_seconds is None or nearest_seconds > 15 * 60:
            return None, None
        frequency = safe_float((series.get("frequency") or [])[nearest_index]) if nearest_index < len(series.get("frequency") or []) else None
        deviation = safe_float((series.get("deviation") or [])[nearest_index]) if nearest_index < len(series.get("deviation") or []) else None
        return frequency, deviation
    return None, None


def _raw_timeline_values(db, message_dt: datetime, mapping: dict):
    frequency = get_source_series_for_timestamp(
        db, message_dt, "SYSTEM_FREQUENCY", "SYSTEM_FREQUENCY", "scada", "actual"
    )
    plant_id = str(mapping.get("plant_id") or "")
    wbes_name = get_wbes_identifier(mapping)
    actual = None
    for source in ("scada", "scada_file"):
        actual = get_source_series_for_timestamp(db, message_dt, plant_id, wbes_name, source, "actual")
        if actual is not None:
            break
    schedule = None
    preferred = str(mapping.get("schedule_source") or "RTG").strip().lower()
    schedule_sources = [preferred, "wbes", "rtg", "scada_file"]
    for source in dict.fromkeys(schedule_sources):
        schedule = get_source_series_for_timestamp(db, message_dt, plant_id, wbes_name, source, "schedule")
        if schedule is not None:
            break
    deviation = (safe_float(actual) - safe_float(schedule)) if safe_float(actual) is not None and safe_float(schedule) is not None else None
    return safe_float(frequency), deviation


def _schedule_page_fallback(db, message_dt: datetime, mapping: dict, cache: dict):
    """Use the same WBES schedule + MIS state actual sources as Schedule Data."""
    day = message_dt.strftime("%Y-%m-%d")
    wbes_name = get_wbes_identifier(mapping)
    mis_name = str(mapping.get("mis_name") or mapping.get("plant_name") or "").strip()
    cache_key = (day, wbes_name, mis_name)
    if cache_key not in cache:
        schedule_series = []
        if wbes_name:
            try:
                source = fetch_wbes_schedule_raw(message_dt.strftime("%d-%m-%Y"), [wbes_name])
                payload = next((item for item in source if normalize_wbes_identifier(item.get("Acronym")) == wbes_name), {})
                schedule_series = (payload.get("NetScheduleSummary") or {}).get("TotalNetSchdAmount") or []
            except Exception:
                schedule_series = []
        actual_series = []
        if mis_name:
            params = {
                "startDate": f"{day} 00:00",
                "endDate": f"{day} 23:59",
                "stationName": mis_name,
                "time": 1,
            }
            try:
                response = requests.get(SCHEDULE_DATA_STATE_ACTUAL_URL, params=params, timeout=180)
                response.raise_for_status()
                raw = response.json()
                data = raw.get("data") or raw.get("rows") or raw.get("result") if isinstance(raw, dict) else raw
                data = data if isinstance(data, list) else []
                for item in data:
                    if not isinstance(item, dict):
                        continue
                    values = _actual_value_list(item)
                    if values:
                        actual_series = values
                        break
                    if mis_name in item:
                        actual_series.append(item.get(mis_name))
            except Exception:
                actual_series = []
        cache[cache_key] = (schedule_series, actual_series)
    schedule_series, actual_series = cache[cache_key]
    schedule_index = min(message_dt.hour * 4 + message_dt.minute // 15, 95)
    actual_index = message_dt.hour * 60 + message_dt.minute
    schedule = safe_float(schedule_series[schedule_index]) if schedule_index < len(schedule_series) else None
    actual = safe_float(actual_series[actual_index]) if actual_index < len(actual_series) else None
    return (actual - schedule) if actual is not None and schedule is not None else None


@router.post("/message-timeline")
async def build_frequency_message_timeline(payload: FrequencyMessageTimelinePayload):
    return await _build_frequency_message_timeline(payload)


async def _build_frequency_message_timeline(payload, *, event_context=None, aliases_override=None, value_lookup=None, messages_override=None, db=None, data_source_label="Saved frequency event"):
    """Create a chronological, constituent-wise CRMS message timeline."""
    if not 1 <= len(payload.ranges) <= 20:
        raise HTTPException(400, "Select between 1 and 20 date-time ranges.")
    parsed_ranges = []
    for item in payload.ranges:
        try:
            start_dt = datetime.fromisoformat(item.start_time.replace("Z", ""))
            end_dt = datetime.fromisoformat(item.end_time.replace("Z", ""))
        except ValueError as exc:
            raise HTTPException(400, "Every range must contain valid ISO date-time values.") from exc
        if end_dt < start_dt:
            raise HTTPException(400, "A range end time cannot be before its start time.")
        if end_dt - start_dt > timedelta(days=366 if event_context is not None else 31):
            raise HTTPException(400, "A single message range cannot exceed 31 days.")
        parsed_ranges.append((start_dt, end_dt))

    db = db or MongoService()
    event_doc = event_context
    if event_doc is not None or payload.event_id:
        from services.frequency_event_reporting import event_period, timeline_aliases, timeline_point_values
    warnings = []
    messages_complete = True
    if payload.event_id and event_doc is None:
        event_doc = db.db[EVENT_COLLECTION].find_one({"event_id": payload.event_id}, {"_id": 0})
        if not event_doc:
            raise HTTPException(404, "Saved event not found.")
        try:
            event_start, event_end = event_period(event_doc)
        except ValueError as exc:
            raise HTTPException(400, str(exc)) from exc
        parsed_ranges = [(max(start, event_start), min(end, event_end)) for start, end in parsed_ranges if end >= event_start and start <= event_end]
        if not parsed_ranges:
            raise HTTPException(400, "Message ranges do not intersect the saved event period.")
    messages_by_key = {}
    skipped = 0
    if event_doc:
        for point in event_doc.get("data_points") or []:
            for message in point.get("crms_messages") or []:
                stamp = parse_crms_message_datetime(message.get("timestamp") or message.get("message_date"))
                if stamp and any(start <= stamp <= end for start, end in parsed_ranges):
                    normalized = normalize_crms_message(message, stamp)
                    if not normalized["issued_to"]:
                        normalized["issued_to"] = [point.get("plant_name") or point.get("plant_id")]
                    key = f"{normalized.get('message_no')}|{normalized.get('timestamp')}"
                    if key in messages_by_key:
                        normalized["issued_to"] = list(dict.fromkeys(messages_by_key[key]["issued_to"] + normalized["issued_to"]))
                    messages_by_key[key] = normalized

    for start_dt, end_dt in parsed_ranges:
        if event_doc and payload.stored_only:
            messages_complete = False
            warnings.append("Stored messages only; message counts are unavailable until CRMS coverage is verified.")
            continue
        try:
            messages, range_skipped = messages_override if messages_override is not None else await fetch_crms_frequency_messages(start_dt, end_dt)
        except Exception as exc:
            import logging
            logging.getLogger(__name__).exception('CRMS frequency message fetch failed')
            if not event_doc:
                raise HTTPException(502, f"CRMS message fetch failed: {exc}") from exc
            messages_complete = False
            warnings.append("CRMS is unavailable. Saved message rows are shown; complete message counts are unavailable.")
            continue
        skipped += range_skipped
        for message in messages:
            key = f"{message.get('message_no')}|{message.get('timestamp')}"
            messages_by_key[key] = message

    alias_map = aliases_override if aliases_override is not None else (timeline_aliases(db, event_doc) if event_doc else _timeline_state_mappings(db))
    schedule_cache = {}
    rows = []
    for message in messages_by_key.values():
        message_dt = parse_crms_message_datetime(message.get("timestamp") or message.get("message_date"))
        if not message_dt or not any(start <= message_dt <= end for start, end in parsed_ranges):
            continue
        for issued_to in message.get("issued_to") or []:
            match = alias_map.get(normalize_crms_lookup(issued_to))
            if not match:
                continue
            for mapping in (match if isinstance(match, list) else [match]):
                state_name = mapping.get("display_name") or issued_to
                frequency, deviation = value_lookup(mapping, message_dt) if value_lookup is not None else (timeline_point_values(mapping, message_dt, event_doc) if event_doc else _nearest_saved_event_values(db, message_dt, state_name))
                data_source = data_source_label
                raw_frequency, raw_deviation = (None, None) if event_doc else _raw_timeline_values(db, message_dt, mapping)
                if frequency is None:
                    frequency = raw_frequency
                if deviation is None:
                    deviation = raw_deviation
                    if deviation is not None:
                        data_source = "Frequency raw data"
                if deviation is None and not event_doc:
                    deviation = _schedule_page_fallback(db, message_dt, mapping, schedule_cache)
                    if deviation is not None:
                        data_source = "Schedule Data fallback"
                rows.append({
                    "timestamp": message_dt.isoformat(timespec="seconds" if event_doc else "minutes"),
                    "entity_id": mapping.get("entity_id"),
                    "entity_group": mapping.get("group"),
                    "message_details": message.get("remarks") or "",
                    "time": message_dt.strftime("%H:%M"),
                    "frequency_hz": round(frequency, 3) if frequency is not None else None,
                    "frequency_raw_hz": frequency if event_doc else None,
                    "state": state_name,
                    "deviation_mw": (round(deviation, 3) if event_doc else round(deviation)) if deviation is not None else None,
                    "message_type": crms_message_category(message),
                    "message_categories": crms_text_list(message.get("category")) or [crms_message_category(message)],
                    "message_no": message.get("message_no") or "",
                    "issued_to": issued_to,
                    "data_source": data_source if frequency is not None or deviation is not None else "Unavailable",
                })
    if event_doc:
        rows = list({(row["timestamp"], row["message_no"], row.get("entity_id")): row for row in rows}.values())
    rows.sort(key=lambda row: (row["timestamp"], row["message_no"], row["state"]))
    return {
        "success": True,
        "messages_complete": messages_complete,
        "warnings": warnings,
        "ranges": [{"start_time": start.isoformat(timespec="minutes"), "end_time": end.isoformat(timespec="minutes")} for start, end in parsed_ranges],
        "message_count": len(messages_by_key),
        "row_count": len(rows),
        "skipped": skipped,
        "rows": rows,
        "source_url": CRMS_MESSAGE_URL,
    }


@router.get("/crms-transmission-lines")
async def get_crms_frequency_transmission_lines(start_time: str = Query(...), end_time: str = Query(...)):
    try:
        st = datetime.fromisoformat(start_time.replace("Z", ""))
        et = datetime.fromisoformat(end_time.replace("Z", ""))
        if et < st:
            return {"success": False, "error": "end_time must be after start_time", "events": []}

        session = get_legacy_session_no_verify()
        params = {
            "start_date": st.strftime("%Y-%m-%d %H:%M"),
            "end_date": et.strftime("%Y-%m-%d %H:%M"),
        }
        response = session.get(
            CRMS_TRANSMISSION_OUTAGE_URL,
            params=params,
            timeout=180,
            verify=False,
        )
        response.raise_for_status()
        payload = response.json()
        raw_rows = (payload.get("data") or payload.get("rows") or []) if isinstance(payload, dict) else payload
        if not isinstance(raw_rows, list):
            raw_rows = []

        events = []
        seen = set()
        for item in raw_rows:
            if not isinstance(item, dict):
                continue
            line_name = str(crms_first_value(
                item, "ELEMENTNAME", "elementName", "entityElementName", "NAME", "name"
            ) or "").strip()
            if not line_name:
                continue

            element_type = str(crms_first_value(
                item, "ENTITY_NAME", "entityName", "ELEMENT_TYPE", "elementType",
                "ENTITY_TYPE", "entityType", "EntityType"
            ) or "").strip()
            if normalize_crms_lookup(element_type) != normalize_crms_lookup(CRMS_TRANSMISSION_ELEMENT_TYPE):
                continue

            reason = str(crms_first_value(item, "REASON", "reason", "Reason") or "").strip()
            if normalize_crms_lookup(CRMS_PHYSICAL_REGULATION_REASON) not in normalize_crms_lookup(reason):
                continue

            event_dt = parse_crms_message_datetime(crms_first_value(
                item, "OUTAGE_DATE_TIME", "outageDateTime", "outage_date_time", "START_DATE_TIME"
            ))
            if event_dt is None or event_dt < st or event_dt > et:
                continue

            normalized = normalize_crms_transmission_event(item, event_dt)
            key = (
                normalize_crms_lookup(normalized["line_name"]),
                normalized["timestamp"],
                tuple(normalized["owners"]),
            )
            if key in seen:
                continue
            seen.add(key)
            events.append(normalized)

        events.sort(key=lambda item: (item["timestamp"], item["line_name"]))
        return {
            "success": True,
            "events": events,
            "count": len(events),
            "reason_filter": CRMS_PHYSICAL_REGULATION_REASON,
            "element_type": CRMS_TRANSMISSION_ELEMENT_TYPE,
            "source_url": response.url,
        }
    except Exception as e:
        return {"success": False, "error": str(e), "events": []}


def get_legacy_session_no_verify():
    import ssl
    import urllib3
    class CustomHttpAdapterNoVerify(requests.adapters.HTTPAdapter):
        def __init__(self, ssl_context=None, **kwargs):
            self.ssl_context = ssl_context
            super().__init__(**kwargs)

        def init_poolmanager(self, connections, maxsize, block=False):
            self.poolmanager = urllib3.poolmanager.PoolManager(
                num_pools=connections,
                maxsize=maxsize,
                block=block,
                ssl_context=self.ssl_context
            )

    ctx = ssl.create_default_context(ssl.Purpose.SERVER_AUTH)
    ctx.options |= 0x4  # OP_LEGACY_SERVER_CONNECT
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE

    session = requests.session()
    session.mount('https://', CustomHttpAdapterNoVerify(ctx))
    return session

def log_api_hit(api_type: str, date_str: str, target: str, url: str, status: str, status_code: int, error_message: str = "", data_count: int = 0, data_saved: bool = False):
    try:
        db = MongoService()
        db.pipeline_log_collection.insert_one({
            "timestamp": datetime.utcnow().isoformat(),
            "event_type": "api_fetch",
            "api_type": api_type,
            "date": date_str,
            "target": target,
            "url": url,
            "status": status,
            "status_code": status_code,
            "error_message": error_message,
            "data_count": data_count,
            "data_saved": data_saved
        })
    except Exception as e:
        print("Error logging API hit to Mongo:", e)

RAW_DATA_COLLECTION = "frequency_event_raw_data"
EVENT_COLLECTION = "frequency_events"


def frequency_event_name(event_type: str, start_dt: datetime, end_dt: datetime, with_seconds: bool = False) -> str:
    """Return the single canonical display name used by every frequency event."""
    prefix = "High Freq" if normalize_event_type(event_type) == "high" else "Low Freq"
    clock_format = '%H:%M:%S' if with_seconds else '%H:%M'
    return f"{prefix} {start_dt.strftime('%d-%b-%y')} ({start_dt.strftime(clock_format)}-{end_dt.strftime(clock_format)})"

def normalize_series(values, length=96):
    result = []
    for value in values or []:
        parsed = safe_float(value)
        result.append(parsed if parsed is not None else 0.0)
    if len(result) < length:
        result.extend([0.0] * (length - len(result)))
    return result[:length]

def normalize_series_for_resolution(values):
    if values is None:
        return None
    length = len(values) if isinstance(values, list) else 0
    if length >= 1440:
        return normalize_series(values, 1440)
    return normalize_series(values, 96)

def normalize_wbes_identifier(value):
    return " ".join(str(value or "").strip().upper().split())

def get_wbes_identifier(entity: dict):
    return normalize_wbes_identifier(
        entity.get("wbes_name")
        or entity.get("wbes_acronym")
        or ""
    )

def needs_wbes_source(entity: dict):
    return (
        entity.get("sched_src") == "WBES"
        or entity.get("schedule_source") == "WBES"
        or entity.get("dc_src") == "WBES"
        or entity.get("dc_source") == "WBES"
    )

def get_unique_date_strings(start_dt: datetime, end_dt: datetime):
    dates = []
    curr = start_dt.date()
    while curr <= end_dt.date():
        dates.append(curr.isoformat())
        curr += timedelta(days=1)
    return dates

def block_index_for_time(dt_value: datetime, series_len: int):
    if series_len <= 0:
        return 0
    block_size = max(1, 1440 // series_len)
    minute_of_day = dt_value.hour * 60 + dt_value.minute
    return min(minute_of_day // block_size, series_len - 1)

def merge_event_raw_data(db, date_iso: str, plant_id: str = "", wbes_name: str = "", set_fields: Optional[dict] = None):
    dd_mm_yyyy, yyyy_mm_dd = get_date_formats(date_iso)
    wbes_key = normalize_wbes_identifier(wbes_name)
    wbes_terms = [term for term in {wbes_name or "", wbes_key} if term]
    query = {
        "date": yyyy_mm_dd,
        "$or": [
            {"plant_id": plant_id or ""},
            *[{"wbes_name": term} for term in wbes_terms],
            *[{"wbes_acronym": term} for term in wbes_terms],
        ],
    }
    if not plant_id and wbes_name:
        query = {
            "date": yyyy_mm_dd,
            "$or": [
                *[{"wbes_name": term} for term in wbes_terms],
                *[{"wbes_acronym": term} for term in wbes_terms],
            ],
        }
    elif plant_id and not wbes_name:
        query = {"date": yyyy_mm_dd, "plant_id": plant_id}

    existing = db.db[RAW_DATA_COLLECTION].find_one(query)
    selector = {"_id": existing["_id"]} if existing else {
        "date": yyyy_mm_dd,
        "plant_id": plant_id or "",
        "wbes_name": wbes_name or "",
    }
    base_fields = {
        "date": yyyy_mm_dd,
        "date_dmy": dd_mm_yyyy,
        "plant_id": plant_id or (existing or {}).get("plant_id", ""),
        "wbes_name": wbes_name or (existing or {}).get("wbes_name", ""),
        "wbes_acronym": wbes_key or (existing or {}).get("wbes_acronym", ""),
        "last_updated": datetime.utcnow().isoformat(),
    }
    if set_fields:
        base_fields.update(set_fields)
    db.db[RAW_DATA_COLLECTION].update_one(selector, {"$set": base_fields}, upsert=True)

def get_event_raw_data(db, date_iso: str, plant_id: str = "", wbes_name: str = ""):
    dd_mm_yyyy, yyyy_mm_dd = get_date_formats(date_iso)
    query_parts = []
    if plant_id:
        query_parts.append({"plant_id": plant_id})
    if wbes_name:
        wbes_terms = [term for term in {wbes_name, normalize_wbes_identifier(wbes_name)} if term]
        query_parts.extend([{"wbes_name": term} for term in wbes_terms])
        query_parts.extend([{"wbes_acronym": term} for term in wbes_terms])
    if not query_parts:
        return None
    return db.db[RAW_DATA_COLLECTION].find_one({"date": yyyy_mm_dd, "$or": query_parts})

def get_source_series(raw_doc: Optional[dict], source: str, field: str):
    if not raw_doc:
        return None
    sources = raw_doc.get("sources", {}) or {}
    values = (sources.get(source, {}) or {}).get(field)
    if field == "schedule_components":
        return values
    if field == "schedule" and isinstance(values, list):
        return [safe_float(value) for value in values]
    return normalize_series_for_resolution(values)

def get_source_series_for_timestamp(db, dt_value: datetime, plant_id: str, wbes_name: str, source: str, field: str):
    raw_doc = get_event_raw_data(db, dt_value.date().isoformat(), plant_id=plant_id, wbes_name=wbes_name)
    series = get_source_series(raw_doc, source, field)
    if series is None:
        return None
    return series[block_index_for_time(dt_value, len(series))]

def get_scada_file_series_for_timestamp(db, dt_value: datetime, plant_id: str, wbes_name: str, field: str):
    raw_doc = get_event_raw_data(db, dt_value.date().isoformat(), plant_id=plant_id, wbes_name=wbes_name)
    sources = (raw_doc or {}).get("sources", {}) or {}
    series = (sources.get("scada_file", {}) or {}).get(field)
    if series is None:
        return None
    normalized = normalize_series_for_resolution(series)
    return normalized[block_index_for_time(dt_value, len(normalized))]

def detect_data_frequency(db, start_dt: datetime, end_dt: datetime):
    """Detect the actual frequency of data from the database.
    Returns '1min' for 1-minute intervals or '15min' for 15-minute intervals."""
    dates = get_unique_date_strings(start_dt, end_dt)
    if not dates:
        return '15min'  # Default fallback
    
    # Check the first available raw data to determine frequency
    for date_str in dates:
        raw_doc = db.db[RAW_DATA_COLLECTION].find_one({"date": date_str})
        if not raw_doc:
            continue
        
        sources = raw_doc.get("sources", {}) or {}
        # Check SCADA frequency source
        scada_freq = (sources.get("scada", {}) or {}).get("actual")
        if scada_freq:
            series_len = len(scada_freq) if isinstance(scada_freq, list) else 0
            # If series has 1440 values, it's 1min data. Otherwise default to 15min
            if series_len == 1440:
                return '1min'
            elif series_len == 96:
                return '15min'
        
        # Check SCADA file data as fallback
        scada_file = sources.get("scada_file", {}) or {}
        for field_data in scada_file.values():
            if isinstance(field_data, list):
                series_len = len(field_data)
                if series_len == 1440:
                    return '1min'
                elif series_len == 96:
                    return '15min'
    
    return '15min'  # Default fallback

def build_database_scada_frame(db, start_dt: datetime, end_dt: datetime, entity_list: list, event_id: Optional[str] = None):
    if event_id:
        event_doc = db.db[EVENT_COLLECTION].find_one({"event_id": event_id}, {"_id": 0})
        event_points = (event_doc or {}).get("data_points") or []
        if event_points:
            point_by_plant = {str(point.get("plant_id")): point for point in event_points}
            first_point = event_points[0]
            timestamps = [
                pd.to_datetime(ts).to_pydatetime()
                for ts in ((first_point.get("series") or {}).get("timestamps") or [])
            ]
            filtered_indexes = [
                idx for idx, ts in enumerate(timestamps)
                if start_dt <= ts <= end_dt
            ]
            scada_dts = [timestamps[idx] for idx in filtered_indexes]
            if scada_dts:
                first_series = first_point.get("series") or {}
                frequency_values = first_series.get("frequency") or []
                df_data_dict = {
                    0: scada_dts,
                    1: [
                        safe_float(frequency_values[idx]) or 0.0
                        for idx in filtered_indexes
                        if idx < len(frequency_values)
                    ],
                }
                if len(df_data_dict[1]) < len(scada_dts):
                    df_data_dict[1].extend([0.0] * (len(scada_dts) - len(df_data_dict[1])))
                headers = ["DATE & TIME", "FREQUENCY"]
                keys = ["DATE & TIME", "FREQUENCY"]
                col_counter = 2
                for entity in entity_list:
                    point = point_by_plant.get(str(entity.get("plant_id")))
                    if not point:
                        continue
                    series = point.get("series") or {}
                    for col_type, db_key in [
                        ("actual", scada_identifier(entity, "actual")),
                        ("schedule", scada_identifier(entity, "schedule")),
                        ("dc", scada_identifier(entity, "dc")),
                    ]:
                        if not db_key:
                            continue
                        values = series.get(col_type) or []
                        df_data_dict[col_counter] = [
                            safe_float(values[idx]) or 0.0
                            for idx in filtered_indexes
                            if idx < len(values)
                        ]
                        if len(df_data_dict[col_counter]) < len(scada_dts):
                            df_data_dict[col_counter].extend([0.0] * (len(scada_dts) - len(df_data_dict[col_counter])))
                        headers.append(str(db_key))
                        keys.append(str(db_key))
                        col_counter += 1
                return pd.DataFrame(df_data_dict), headers, keys, 0, 1, None

    detected_freq = detect_data_frequency(db, start_dt, end_dt)
    scada_dts = pd.date_range(start=start_dt, end=end_dt, freq=detected_freq).tolist()
    if not scada_dts:
        return None, None, None, None, None, "No timestamps were generated for the selected event range."

    freq_vals = []
    missing_freq_dates = set()
    for ts in scada_dts:
        value = get_source_series_for_timestamp(
            db,
            ts,
            "SYSTEM_FREQUENCY",
            "SYSTEM_FREQUENCY",
            "scada",
            "actual",
        )
        if value is None:
            missing_freq_dates.add(ts.date().isoformat())
            value = 0.0
        freq_vals.append(float(value or 0.0))

    if missing_freq_dates and all(v == 0.0 for v in freq_vals):
        missing = ", ".join(sorted(missing_freq_dates))
        return None, None, None, None, None, f"No frequency data found in database for {missing}."

    df_data_dict = {
        0: scada_dts,
        1: freq_vals,
    }
    headers = ["DATE & TIME", "FREQUENCY"]
    keys = ["DATE & TIME", "FREQUENCY"]
    col_counter = 2

    for e in entity_list:
        pid = e.get("plant_id")
        wbes_name = e.get("wbes_name", "")
        for col_type, db_key in [
            ("actual", scada_identifier(e, "actual")),
            ("schedule", scada_identifier(e, "schedule")),
            ("dc", scada_identifier(e, "dc")),
        ]:
            if not db_key:
                continue
            df_data_dict[col_counter] = [
                get_scada_file_series_for_timestamp(db, ts, pid, wbes_name, col_type) or 0.0
                for ts in scada_dts
            ]
            headers.append(str(db_key))
            keys.append(str(db_key))
            col_counter += 1

    return pd.DataFrame(df_data_dict), headers, keys, 0, 1, None

def save_series_by_date(db, timestamps: list, values: list, plant_id: str, wbes_name: str, field_path: str):
    grouped = {}
    for ts, value in zip(timestamps, values):
        if not isinstance(ts, datetime):
            ts = pd.to_datetime(ts).to_pydatetime()
        date_iso = ts.date().isoformat()
        grouped.setdefault(date_iso, [0.0] * 1440)
        grouped[date_iso][block_index_for_time(ts, 1440)] = safe_float(value) or 0.0

    for date_iso, series in grouped.items():
        merge_event_raw_data(
            db,
            date_iso,
            plant_id=plant_id,
            wbes_name=wbes_name,
            set_fields={
                field_path: normalize_series(series, 1440),
                f"{'.'.join(field_path.split('.')[:2])}.cached_at": datetime.utcnow().isoformat(),
                f"{'.'.join(field_path.split('.')[:2])}.resolution": "1min",
            },
        )

def series_has_data(values):
    return bool(values) and any((safe_float(value) or 0.0) != 0.0 for value in values)

def build_source_status(db, plant_id: str, wbes_name: str, start_dt: datetime, end_dt: datetime):
    dates = get_unique_date_strings(start_dt, end_dt)

    def status(source: str, field: str):
        available_days = 0
        total_points = 0

        for date_iso in dates:
            raw_doc = get_event_raw_data(db, date_iso, plant_id=plant_id, wbes_name=wbes_name)
            sources = (raw_doc or {}).get("sources", {}) or {}
            values = (sources.get(source, {}) or {}).get(field)
            if values is None:
                continue
            normalized = normalize_series_for_resolution(values)
            if series_has_data(normalized):
                available_days += 1
                total_points += sum(1 for value in normalized if (safe_float(value) or 0.0) != 0.0)

        return {
            "available": available_days > 0,
            "days": available_days,
            "total_days": len(dates),
            "points": total_points,
        }

    return {
        "actual": {
            "RTG": status("scada", "actual"),
            "SCADA File": status("scada_file", "actual"),
        },
        "schedule": {
            "RTG": status("rtg", "schedule"),
            "WBES": status("wbes", "schedule"),
            "SCADA File": status("scada_file", "schedule"),
        },
        "dc": {
            "RTG": status("rtg", "dc"),
            "WBES": status("wbes", "dc"),
            "SCADA File": status("scada_file", "dc"),
        },
    }

def build_saved_event_response(
    db,
    event_id: str,
    entity_list: list,
    start_dt: datetime,
    end_dt: datetime,
    include_generation_comparison: bool = False,
    saved_document: Optional[dict] = None,
    refresh_capacity: bool = True,
):
    event_doc = saved_document if saved_document is not None else db.db[EVENT_COLLECTION].find_one({"event_id": event_id}, {"_id": 0})
    if not event_doc:
        return None, f"Saved event not found for id {event_id}."

    event_points = event_doc.get("data_points") or []
    if not event_points:
        return None, "Saved event has no merged data points. Please reprocess/upload once and save the event again."

    point_by_plant = {str(point.get("plant_id")): point for point in event_points}
    point_by_stage = {(str(point.get("plant_id")), str(point.get("stage_id") or point.get("STAGE_ID") or "")): point for point in event_points}
    missing_sources = []
    rows = []
    event_type = normalize_event_type(event_doc.get("event_type"))
    date_strings = get_unique_date_strings(start_dt, end_dt)
    cap_on_bar_by_id = lookup_rtg_capacity_on_bar(db, entity_list or event_points, date_strings) if refresh_capacity else {}

    source_entities = entity_list or event_points

    for entity in source_entities:
        if entity.get("is_frequency"):
            continue
        pid = str(entity.get("plant_id"))
        stage = str(entity.get("stage_id") or entity.get("STAGE_ID") or "")
        point = point_by_stage.get((pid, stage)) or point_by_plant.get(pid)
        if not point:
            missing_sources.append({
                "plant_id": pid,
                "plant_name": format_report_plant_name(entity),
                "missing": ["actual", "schedule", "dc"],
            })
            continue

        series = point.get("series") or {}
        timestamps = series.get("timestamps") or []
        keep_indexes = []
        for idx, ts in enumerate(timestamps):
            try:
                parsed_ts = pd.to_datetime(ts).to_pydatetime()
                if saved_document is not None and parsed_ts.tzinfo:
                    from zoneinfo import ZoneInfo
                    parsed_ts = parsed_ts.astimezone(ZoneInfo('Asia/Kolkata')).replace(tzinfo=None)
                if start_dt <= parsed_ts <= end_dt:
                    keep_indexes.append(idx)
            except Exception:
                pass

        def take(key):
            values = series.get(key) or []
            if not keep_indexes:
                return [] if saved_document is not None else values
            return [values[idx] for idx in keep_indexes if idx < len(values)]

        filtered_series = {
            "timestamps": take("timestamps"),
            "frequency": take("frequency"),
            "actual": take("actual"),
            "schedule": take("schedule"),
            "dc": take("dc"),
            "deviation": take("deviation"),
            "purulia_psp_net": take("purulia_psp_net"),
            "generation_categories": {
                label: ([values[idx] for idx in keep_indexes if idx < len(values)] if keep_indexes else ([] if saved_document is not None else values))
                for label, values in (series.get("generation_categories") or {}).items()
                if isinstance(values, list)
            },
        }
        missing = [
            key for key in ["actual", "schedule", "dc"]
            if not series_has_data(filtered_series.get(key))
        ]
        if missing:
            missing_sources.append({
                "plant_id": pid,
                "plant_name": format_report_plant_name(entity, point),
                "missing": missing,
            })

        summary = dict(point.get("summary") or {})
        # Prepared events store the source series, while older manually saved
        # events also store scalar workspace summaries. Restore missing scalars
        # from this event's clipped readings when opening either kind.
        from services.frequency_event_reporting import number
        n = len(filtered_series['timestamps'])
        deviations = []
        for index in range(n):
            def reading(key):
                values = filtered_series.get(key) or []
                return number(values[index]) if index < len(values) else None
            deviation = reading('deviation')
            actual, schedule = reading('actual'), reading('schedule')
            deviations.append(deviation if deviation is not None else (actual-schedule if actual is not None and schedule is not None else None))
        filtered_series['deviation'] = deviations
        for key in ('actual','schedule','dc','deviation'):
            if summary.get(key) is None:
                values = [value for raw in filtered_series[key] if (value := number(raw)) is not None]
                summary[key] = sum(values)/len(values) if values else None
        rtg_pid = entity.get("rtg_plant_id") or pid
        cap_on_bar = summary.get("cap_on_bar") or point.get("cap_on_bar") or cap_on_bar_by_id.get(rtg_pid) or cap_on_bar_by_id.get(pid)
        cap_55 = summary.get("cap_on_bar_55") or cap_on_bar_reference(cap_on_bar, event_type)
        rows.append({
            "plant_id": pid,
            "plant_name": format_report_plant_name(entity, point),
            "stage_id": point.get("stage_id") or point.get("STAGE_ID") or entity.get("stage_id") or entity.get("STAGE_ID") or "",
            "stage_name": point.get("stage_name") or point.get("STAGE_NAME") or entity.get("stage_name") or entity.get("STAGE_NAME") or "",
            "is_state": (str(point.get("type") or "").lower() == "state") or entity.get("is_state", False),
            "type": point.get("type") or entity.get("type") or ("State" if entity.get("is_state", False) else "IPP"),
            "event_type": event_type,
            "capacity": entity.get("stage_installed_capacity") or entity.get("capacity") or 0.0,
            "cap_on_bar": cap_on_bar,
            "cap_on_bar_55": cap_55,
            "avg_capacity_on_bar_pct": summary.get("avg_capacity_on_bar_pct"),
            "actual_source": point.get("actual_source") or entity.get("actual_source") or "RTG",
            "sched_src": point.get("schedule_source") or entity.get("sched_src") or entity.get("schedule_source") or "RTG",
            "dc_src": point.get("dc_source") or entity.get("dc_src") or entity.get("dc_source") or "RTG",
            "wbes_name": entity.get("wbes_name", ""),
            "crms_utility_name": entity.get("crms_utility_name", ""),
            "rtg_plant_id": rtg_pid,
            "scada_key": entity.get("scada_key", ""),
            "scada_header": entity.get("scada_header", ""),
            "scada_schedule_key": entity.get("scada_schedule_key", ""),
            "scada_schedule_header": entity.get("scada_schedule_header", ""),
            "scada_dc_key": entity.get("scada_dc_key", ""),
            "scada_dc_header": entity.get("scada_dc_header", ""),
            "state": entity.get("state_name") or entity.get("state") or "",
            "state_name": entity.get("state_name") or entity.get("state") or "",
            "fuel": lookup_unit_fuel_name(db, pid) or entity.get("fuel_type") or entity.get("fuel") or "",
            "owner": entity.get("owner_name") or entity.get("owner") or "",
            "actual": summary.get("actual"),
            "schedule": summary.get("schedule"),
            "dc": summary.get("dc"),
            "deviation": summary.get("deviation"),
            "pct_dc": summary.get("pct_dc"),
            "statistics": summary.get("statistics") or {},
            "series": filtered_series,
            "source_status": build_source_status(db, pid, entity.get("wbes_name", ""), start_dt, end_dt),
            "reason": point.get("reason", ""),
            "chart_note": point.get("chart_note", ""),
            "crms_messages": point.get("crms_messages") or [],
            "transmission_line_events": point.get("transmission_line_events") or [],
        })

    generation_sources = []
    if include_generation_comparison:
        for row in rows:
            if not row.get("is_state"):
                continue
            state_name = _normalized_header(row.get("state") or row.get("state_name") or row.get("plant_name"))
            if state_name not in {"WEST BENGAL", "WESTBENGAL", "WB"} and "WEST BENGAL" not in state_name:
                continue
            timestamps = (row.get("series") or {}).get("timestamps") or []
            categories, sources, missing_headers = load_state_generation_series(timestamps, state_name)
            if sources:
                row["series"]["generation_categories"] = categories
                row["series"]["purulia_psp_net"] = categories.get("Purulia PSP Net (G + P)") or []
                row["purulia_psp_source_files"] = sources
                row["generation_comparison_missing_headers"] = missing_headers
                generation_sources.extend(source for source in sources if source not in generation_sources)

    return {
        "success": True,
        "rows": rows,
        "start_time": event_doc.get("start_time"),
        "end_time": event_doc.get("end_time"),
        "event_id": event_id,
        "event_name": event_doc.get("name"),
        "event_type": event_type,
        "report_notes": event_doc.get("report_notes") or {},
        "from_saved_event": True,
        "missing_sources": missing_sources,
        "logs": [
            f"Loaded historical event from Mongo: {event_doc.get('name')}",
            f"Merged event rows loaded: {len(rows)}",
            f"Missing source groups: {len(missing_sources)}",
            *(
                [f"Generation comparison refreshed from {len(generation_sources)} dated source workbook(s)."]
                if include_generation_comparison and generation_sources
                else (["Generation comparison requested, but no matching dated source workbook was found."] if include_generation_comparison else [])
            ),
        ],
        "generation_comparison_refreshed": bool(generation_sources),
        "generation_comparison_sources": generation_sources,
    }, None

def fetch_wbes_schedule_raw(
    date_str: str,
    acronyms: list,
    diagnostics: list | None = None,
    force_refresh: bool = False,
):
    """
    date_str is in DD-MM-YYYY format
    """
    db = MongoService()
    diagnostics = diagnostics if diagnostics is not None else []
    results = []
    missing_acronyms = []
    supplied_names = {normalize_wbes_identifier(acr): str(acr).strip() for acr in acronyms or [] if normalize_wbes_identifier(acr)}
    acronyms = list(supplied_names)
    # Cache identifiers are case-insensitive; WBES request acronyms are not.
    request_names = {}
    for mapping in db.map_collection.find({}, {"wbes_name": 1, "wbes_acronym": 1}):
        name = str(mapping.get("wbes_name") or mapping.get("wbes_acronym") or "").strip()
        if name:
            request_names.setdefault(normalize_wbes_identifier(name), name)
    
    for acr in acronyms:
        try:
            cached = None if force_refresh else get_event_raw_data(db, date_str, wbes_name=acr)
            cached_schedule = get_source_series(cached, "wbes", "schedule")
            cached_dc = get_source_series(cached, "wbes", "dc")
            cached_components = get_source_series(cached, "wbes", "schedule_components")
            if cached_schedule is not None or cached_dc is not None:
                results.append({
                    "Acronym": acr,
                    "NetScheduleSummary": {
                        "TotalNetSchdAmount": cached_schedule or [],
                        "NetSchdDataList": cached_components or [],
                    },
                    "DeclarationList": [{
                        "DeclarationData": {
                            "ThermalDCJsonData": {
                                "SellerInpOnbarAmount": cached_dc or [0.0]*96
                            }
                        }
                    }]
                })
            else:
                legacy_cached = None if force_refresh else db.db["wbes_schedule_raw"].find_one({"date": date_str, "acronym": acr})
                if legacy_cached:
                    results.append({
                        "Acronym": acr,
                        "NetScheduleSummary": {"TotalNetSchdAmount": normalize_series(legacy_cached.get("schedule"))},
                        "DeclarationList": [{
                            "DeclarationData": {
                                "ThermalDCJsonData": {
                                    "SellerInpOnbarAmount": normalize_series(legacy_cached.get("dc"))
                                }
                            }
                        }]
                    })
                    _, iso_date = get_date_formats(date_str)
                    merge_event_raw_data(
                        db,
                        iso_date,
                        wbes_name=acr,
                        set_fields={
                            "sources.wbes.schedule": normalize_series(legacy_cached.get("schedule")),
                            "sources.wbes.dc": normalize_series(legacy_cached.get("dc")),
                            "sources.wbes.migrated_at": datetime.utcnow().isoformat(),
                        },
                    )
                else:
                    missing_acronyms.append(acr)
        except Exception as cache_err:
            print(f"Error checking cache for WBES {acr}: {cache_err}")
            missing_acronyms.append(acr)
            
    if not missing_acronyms:
        return results

    # WBES credentials and endpoint are maintained in PSP Settings.  The
    # legacy SCHEDULE config is retained only as a migration fallback; no
    # credentials are embedded in this fetcher.
    cfg = db.pipeline_config_collection.find_one({"config_type": "PSP"}) or db.pipeline_config_collection.find_one({"config_type": "SCHEDULE"})
    if not cfg:
        diagnostics.append({"date": date_str, "status": "error", "message": "WBES settings are not configured in PSP Settings."})
        return results
    schedule_url = cfg.get("wbes_url") or cfg.get("schedule_url")
    api_key = cfg.get("wbes_api_key") or cfg.get("schedule_api_key")
    username = cfg.get("wbes_username") or cfg.get("schedule_username")
    password = cfg.get("wbes_password") or cfg.get("schedule_password")
    if not schedule_url or not api_key or not username or not password:
        diagnostics.append({"date": date_str, "status": "error", "message": "WBES PSP Settings are incomplete (URL, API key, username or password missing)."})
        return results

    url = f"{schedule_url}?apikey={api_key}"
    data = {
        "Date": date_str,
        "SchdRevNo": -1,
        "UserName": username,
        "UtilAcronymList": [request_names.get(acr, supplied_names[acr]) for acr in missing_acronyms],
        "UtilRegionIdList": [1]
    }
    auth = (username, password)
    
    try:
        session = get_legacy_session_no_verify()
        res = session.post(url, json=data, auth=auth, timeout=30)
        status_code = res.status_code
        if status_code == 200:
            resp_body = res.json().get("ResponseBody", {}) or {}
            group_list = resp_body.get("GroupWiseDataList", []) or []
            returned = {normalize_wbes_identifier(item.get("Acronym")) for item in group_list if item.get("Acronym")}
            missing_returned = [acr for acr in missing_acronyms if acr not in returned]
            if missing_returned:
                diagnostics.append({"date": date_str, "status": "no_data", "generators": missing_returned, "message": "WBES returned no record for the requested generator."})
            
            for fsData in group_list:
                acr = normalize_wbes_identifier(fsData.get("Acronym"))
                if not acr: continue
                
                net_summary = fsData.get('NetScheduleSummary') or {}
                # WBES publishes the canonical net schedule and its component
                # breakdown together. Keep both so schedule updates and later
                # category views use the same source payload.
                totalNetSchdAmount = net_summary.get('TotalNetSchdAmount') or []
                if not totalNetSchdAmount:
                    diagnostics.append({"date": date_str, "status": "no_data", "generators": [acr], "message": "WBES TotalNetSchdAmount is missing or empty; schedule is unavailable, not zero."})
                netScheduleDataList = net_summary.get('NetSchdDataList') or []
                
                DCList = [0.0] * 96
                for declaration_entry in fsData.get('DeclarationList', []):
                    decl_data = declaration_entry.get('DeclarationData', {}) or {}
                    for dc_key in ['ThermalDCJsonData', 'GasDCJsonData', 'NuclearDCJsonData', 'HydroDCJsonData']:
                        dc_data = decl_data.get(dc_key)
                        if dc_data and isinstance(dc_data, dict):
                            dc_val = dc_data.get('SellerInpOnbarAmount')
                            if dc_val and isinstance(dc_val, list):
                                DCList = [a + float(b or 0) for a, b in zip(DCList, dc_val)]
                
                _, iso_date = get_date_formats(date_str)
                merge_event_raw_data(
                    db,
                    iso_date,
                    wbes_name=acr,
                    set_fields={
                        "sources.wbes.schedule": [safe_float(value) for value in totalNetSchdAmount],
                        "sources.wbes.schedule_components": netScheduleDataList,
                        "sources.wbes.dc": normalize_series(DCList),
                        "sources.wbes.fetched_at": datetime.utcnow().isoformat(),
                    },
                )
                
                results.append(fsData)
            
            log_api_hit("WBES_SCHEDULE", date_str, ",".join(missing_acronyms), url, "success", 200, data_count=len(group_list), data_saved=True)
            return results
        else:
            diagnostics.append({"date": date_str, "status": "error", "http_status": status_code, "message": f"WBES returned HTTP {status_code}: {res.text[:500]}"})
            log_api_hit("WBES_SCHEDULE", date_str, ",".join(missing_acronyms), url, "failed", status_code, f"Response: {res.text[:200]}")
    except Exception as e:
        print("Error fetching WBES schedule:", e)
        diagnostics.append({"date": date_str, "status": "error", "message": str(e)})
        log_api_hit("WBES_SCHEDULE", date_str, ",".join(missing_acronyms), url, "failed", 0, str(e))
        
    return results

def fetch_rtg_schedule_raw(date_str: str, plant_id: str, force_refresh: bool = False):
    """
    date_str is in YYYY-MM-DD format
    """
    db = MongoService()
    
    try:
        cached = None if force_refresh else get_event_raw_data(db, date_str, plant_id=plant_id)
        cached_schedule = get_source_series(cached, "rtg", "schedule")
        cached_dc = get_source_series(cached, "rtg", "dc")
        if cached_schedule is not None or cached_dc is not None:
            return {
                "schedule": cached_schedule or [],
                "dc": cached_dc or [0.0]*96
            }
        legacy_cached = None if force_refresh else db.db["rtg_schedule_raw"].find_one({"date": date_str, "plant_id": plant_id})
        if legacy_cached:
            schedule = normalize_series(legacy_cached.get("schedule"))
            dc = normalize_series(legacy_cached.get("dc"))
            merge_event_raw_data(
                db,
                date_str,
                plant_id=plant_id,
                set_fields={
                    "sources.rtg.schedule": schedule,
                    "sources.rtg.dc": dc,
                    "sources.rtg.migrated_at": datetime.utcnow().isoformat(),
                },
            )
            return {"schedule": schedule, "dc": dc}
    except Exception as cache_err:
        print(f"Error checking cache for RTG schedule {plant_id}: {cache_err}")

    rtg_cfg = db.pipeline_config_collection.find_one({"config_type": "RTG"})
    if not rtg_cfg:
        return {}
    
    from services.token_service import TokenService
    try:
        token = TokenService.get_token(
            rtg_cfg["rtg_token_url"],
            rtg_cfg["rtg_username"],
            rtg_cfg["rtg_password"]
        )
    except Exception as e:
        print("Error generating RTG token:", e)
        log_api_hit("RTG_SCHEDULE", date_str, plant_id, rtg_cfg.get("rtg_token_url", ""), "failed", 0, f"Token error: {e}")
        return {}
    
    base_url = get_rtg_schedule_url()
    if not base_url.endswith("/"):
        base_url += "/"
    
    url = f"{base_url}{date_str}/{plant_id}/"
    headers = {
        "Authorization": f"Token {token}",
        "Content-Type": "application/json"
    }
    try:
        session = get_legacy_session_no_verify()
        res = session.get(url, headers=headers, timeout=5)
        status_code = res.status_code
        if status_code == 200:
            res_json = res.json() or {}
            sch = res_json.get("schedule") or []
            dc_val = res_json.get("dc", [0.0]*96)
            
            merge_event_raw_data(
                db,
                date_str,
                plant_id=plant_id,
                set_fields={
                    "sources.rtg.schedule": [safe_float(value) for value in sch],
                    "sources.rtg.dc": normalize_series(dc_val),
                    "sources.rtg.fetched_at": datetime.utcnow().isoformat(),
                },
            )
            
            log_api_hit("RTG_SCHEDULE", date_str, plant_id, url, "success", 200, data_count=len(sch), data_saved=True)
            return res_json
        else:
            log_api_hit("RTG_SCHEDULE", date_str, plant_id, url, "failed", status_code, f"Response: {res.text[:200]}")
    except Exception as e:
        print(f"Error fetching RTG data for {plant_id} on {date_str}:", e)
        log_api_hit("RTG_SCHEDULE", date_str, plant_id, url, "failed", 0, str(e))
    return {}

def fetch_rtg_scada_raw(date_str: str, plant_id: str):
    """
    date_str is in YYYY-MM-DD format
    """
    db = MongoService()
    
    try:
        cached = get_event_raw_data(db, date_str, plant_id=plant_id)
        cached_actual = get_source_series(cached, "scada", "actual")
        if cached_actual is not None:
            return cached_actual
        legacy_cached = db.db["rtg_scada_raw"].find_one({"date": date_str, "plant_id": plant_id})
        if legacy_cached:
            actual = normalize_series(legacy_cached.get("actual"))
            merge_event_raw_data(
                db,
                date_str,
                plant_id=plant_id,
                set_fields={
                    "sources.scada.actual": actual,
                    "sources.scada.migrated_at": datetime.utcnow().isoformat(),
                },
            )
            return actual
    except Exception as cache_err:
        print(f"Error checking cache for RTG SCADA {plant_id}: {cache_err}")

    rtg_cfg = db.pipeline_config_collection.find_one({"config_type": "RTG"})
    if not rtg_cfg:
        return {}
    
    from services.token_service import TokenService
    try:
        token = TokenService.get_token(
            rtg_cfg["rtg_token_url"],
            rtg_cfg["rtg_username"],
            rtg_cfg["rtg_password"]
        )
    except Exception as e:
        print("Error generating RTG token for SCADA:", e)
        log_api_hit("RTG_SCADA", date_str, plant_id, rtg_cfg.get("rtg_token_url", ""), "failed", 0, f"Token error: {e}")
        return {}
    
    base_url = get_rtg_scada_url()
    if not base_url.endswith("/"):
        base_url += "/"
    
    url = f"{base_url}{date_str}/{plant_id}/"
    headers = {
        "Authorization": f"Token {token}",
        "Content-Type": "application/json"
    }
    try:
        session = get_legacy_session_no_verify()
        res = session.get(url, headers=headers, timeout=5)
        status_code = res.status_code
        if status_code == 200:
            res_json = res.json()
            val_list = []
            if isinstance(res_json, dict):
                for k in ["actual", "data", "scada", "values", "schedule"]:
                    if k in res_json and isinstance(res_json[k], list):
                        val_list = res_json[k]
                        break
            elif isinstance(res_json, list):
                val_list = res_json
            
            merge_event_raw_data(
                db,
                date_str,
                plant_id=plant_id,
                set_fields={
                    "sources.scada.actual": normalize_series(val_list),
                    "sources.scada.fetched_at": datetime.utcnow().isoformat(),
                },
            )
            
            log_api_hit("RTG_SCADA", date_str, plant_id, url, "success", 200, data_count=len(val_list), data_saved=True)
            return res_json
        else:
            log_api_hit("RTG_SCADA", date_str, plant_id, url, "failed", status_code, f"Response: {res.text[:200]}")
    except Exception as e:
        print(f"Error fetching RTG SCADA for {plant_id} on {date_str}:", e)
        log_api_hit("RTG_SCADA", date_str, plant_id, url, "failed", 0, str(e))
    return {}

def get_aligned_schedule_dc(entities: list, start_time: datetime, end_time: datetime):
    # 1. Identify all unique dates in the range
    unique_dates = []
    curr = start_time.date()
    while curr <= end_time.date():
        unique_dates.append(curr)
        curr += timedelta(days=1)
    
    # 2. Pre-fetch WBES data for unique dates
    wbes_acronyms = sorted({
        get_wbes_identifier(e)
        for e in entities
        if needs_wbes_source(e) and get_wbes_identifier(e)
    })
    
    wbes_cache = {}
    from concurrent.futures import ThreadPoolExecutor
    
    def fetch_one_wbes(d):
        dmy = d.strftime('%d-%m-%Y')
        if not wbes_acronyms:
            return [], True
        try:
            group_data = fetch_wbes_schedule_raw(dmy, wbes_acronyms)
            results = []
            if not group_data:
                return [], False
            for fsData in group_data:
                acronym = normalize_wbes_identifier(fsData.get("Acronym"))
                totalNetSchdAmount = fsData.get('NetScheduleSummary', {}).get('TotalNetSchdAmount', [0]*96)
                
                NormativeList = [0] * 96
                DCList = [0] * 96
                for declaration_entry in fsData.get('DeclarationList', []):
                    decl_data = declaration_entry.get('DeclarationData', {}) or {}
                    for dc_key in ['ThermalDCJsonData', 'GasDCJsonData', 'NuclearDCJsonData', 'HydroDCJsonData']:
                        dc_data = decl_data.get(dc_key)
                        if dc_data and isinstance(dc_data, dict):
                            norm = dc_data.get('OnbarNormativeAmount')
                            dc_val = dc_data.get('SellerInpOnbarAmount')
                            if norm and isinstance(norm, list):
                                NormativeList = [a + float(b or 0) for a, b in zip(NormativeList, norm)]
                            if dc_val and isinstance(dc_val, list):
                                DCList = [a + float(b or 0) for a, b in zip(DCList, dc_val)]
                results.append(((dmy, acronym), {
                    "schedule": totalNetSchdAmount,
                    "dc": DCList
                }))
            return results, True
        except Exception as e:
            print(f"Error fetching WBES for {dmy}: {e}")
            return [], False
            
    wbes_success = 0
    wbes_failed = 0
    with ThreadPoolExecutor(max_workers=5) as executor:
        wbes_results = list(executor.map(fetch_one_wbes, unique_dates))
        for res_list, ok in wbes_results:
            if ok:
                wbes_success += 1
            else:
                wbes_failed += 1
            for key, val in res_list:
                wbes_cache[key] = val
    
    # 3. Pre-fetch RTG data for unique dates in parallel
    rtg_cache = {}
    
    def fetch_one_rtg(e, d):
        s_src = e.get("sched_src") or e.get("schedule_source") or "RTG"
        d_src = e.get("dc_src") or e.get("dc_source") or "RTG"
        if s_src == "RTG" or d_src == "RTG":
            pid = e.get("rtg_plant_id") or e.get("plant_id")
            if pid:
                iso = d.isoformat()
                try:
                    rtg_data = fetch_rtg_schedule_raw(iso, pid)
                    if rtg_data:
                        return (iso, pid), {
                            "schedule": rtg_data.get("schedule", [0]*96),
                            "dc": rtg_data.get("dc", [0]*96)
                        }, True
                    else:
                        return None, None, False
                except Exception as ex:
                    print(f"Error fetching RTG data for {pid} on {iso}: {ex}")
                    return None, None, False
        return None, None, True

    rtg_tasks = []
    for e in entities:
        for d in unique_dates:
            rtg_tasks.append((e, d))
            
    rtg_success = 0
    rtg_failed = 0
    with ThreadPoolExecutor(max_workers=15) as executor:
        rtg_results = list(executor.map(lambda t: fetch_one_rtg(t[0], t[1]), rtg_tasks))
        for key, val, ok in rtg_results:
            if not ok:
                rtg_failed += 1
            else:
                rtg_success += 1
            if key and val:
                rtg_cache[key] = val
    
    # 4. Generate 1-minute time series for each entity
    dt_index = pd.date_range(start=start_time, end=end_time, freq='1min')
    aligned_data = {}
    
    for e in entities:
        pid = e.get("plant_id")
        sched_src = e.get("sched_src") or e.get("schedule_source") or "RTG"
        dc_src = e.get("dc_src") or e.get("dc_source") or "RTG"
        wbes_name = get_wbes_identifier(e)
        rtg_pid = e.get("rtg_plant_id") or e.get("plant_id")
        is_frequency = e.get("is_frequency", False)
        
        sched_series = []
        dc_series = []
        
        for t in dt_index:
            if is_frequency:
                sched_series.append(50.0)
                dc_series.append(50.0)
                continue
            
            dmy = t.strftime('%d-%m-%Y')
            iso = t.date().isoformat()
            minute_of_day = t.hour * 60 + t.minute
            
            # --- Get Schedule ---
            sched_val = 0.0
            if sched_src == "WBES" and wbes_name:
                cache_data = wbes_cache.get((dmy, wbes_name), {})
                sch_list = cache_data.get("schedule", [0]*96)
                idx = min(minute_of_day // 15, len(sch_list) - 1)
                sched_val = float(sch_list[idx] or 0)
            elif sched_src == "RTG" and rtg_pid:
                cache_data = rtg_cache.get((iso, rtg_pid), {})
                sch_list = cache_data.get("schedule", [0]*96)
                block_size = 1440 // len(sch_list) if len(sch_list) > 0 else 15
                idx = min(minute_of_day // block_size, len(sch_list) - 1)
                sched_val = float(sch_list[idx] or 0)
            elif sched_src == "Manual":
                sched_val = float(e.get("schedule", 0) or 0)
            
            # --- Get DC ---
            dc_val = 0.0
            if dc_src == "WBES" and wbes_name:
                cache_data = wbes_cache.get((dmy, wbes_name), {})
                dc_list = cache_data.get("dc", [0]*96)
                idx = min(minute_of_day // 15, len(dc_list) - 1)
                dc_val = float(dc_list[idx] or 0)
            elif dc_src == "RTG" and rtg_pid:
                cache_data = rtg_cache.get((iso, rtg_pid), {})
                dc_list = cache_data.get("dc", [0]*96)
                block_size = 1440 // len(dc_list) if len(dc_list) > 0 else 15
                idx = min(minute_of_day // block_size, len(dc_list) - 1)
                dc_val = float(dc_list[idx] or 0)
            elif dc_src == "Manual":
                dc_val = float(e.get("dc", 0) or 0)
            
            sched_series.append(sched_val)
            dc_series.append(dc_val)
            
        aligned_data[pid] = {
            "schedule": sched_series,
            "dc": dc_series
        }
    
    return dt_index, aligned_data, {"success": rtg_success, "failed": rtg_failed}, {"success": wbes_success, "failed": wbes_failed}

SCADA_KEY_FIELDS = {
    "scada_key",
    "scada_schedule_key",
    "scada_dc_key",
}

def normalize_scada_key_value(value):
    if value in [None, ""]:
        return ""
    if isinstance(value, float) and value.is_integer():
        value = int(value)
    text = str(value).strip()
    if text.endswith(".0") and text[:-2].isdigit():
        text = text[:-2]
    if text.isdigit() and not text.startswith("0"):
        return f"0{text}"
    return text

def clean_mapping_value(key, value):
    if value in [None, ""]:
        return ""
    if key in SCADA_KEY_FIELDS:
        return normalize_scada_key_value(value)
    if key in ["plant_id", "STAGE_ID", "rtg_plant_id"]:
        if isinstance(value, float) and value.is_integer():
            return str(int(value))
        return str(value).strip()
    if isinstance(value, float) and value.is_integer():
        return int(value)
    return value

def parse_scada_file(contents: bytes, read_only: bool = False):
    wb = openpyxl.load_workbook(io.BytesIO(contents), data_only=True, read_only=read_only)
    sheet_name = "Sheet1" if "Sheet1" in wb.sheetnames else wb.sheetnames[0]
    ws = wb[sheet_name]
    
    rows = list(ws.iter_rows(values_only=True))
    wb.close()
    if len(rows) < 3:
        raise ValueError("SCADA file must have at least 3 rows (header, keys, and values)")
    
    # Dynamically find the row containing date-time header (DATE & TIME) in column 0
    key_row_idx = None
    for idx, row in enumerate(rows):
        if row and row[0] is not None:
            cell_val = str(row[0]).strip().upper()
            if cell_val in ["DATE & TIME", "DATE AND TIME", "DATE &TIME", "DATE/TIME", "DATETIME", "TIME", "DATE_TIME"]:
                key_row_idx = idx
                break
                
    if key_row_idx is None:
        # Fallback to default index if not found
        key_row_idx = 2 if len(rows) > 2 else 1
        
    headers_idx = max(0, key_row_idx - 1)
    
    headers = [str(h).strip() if h is not None else "" for h in rows[headers_idx]]
    keys = [normalize_scada_key_value(k) if k is not None else "" for k in rows[key_row_idx]]
    
    dt_col_idx = 0
    freq_col_idx = 1
    
    data_list = []
    for row in rows[key_row_idx + 1:]:
        if row[dt_col_idx] is None:
            continue
        data_list.append(row)
        
    df_data = pd.DataFrame(data_list)
    
    def parse_dt(val):
        if isinstance(val, datetime):
            return val
        val_str = str(val).strip()
        # Test common formats
        for fmt_str in [
            "%d-%m-%Y %H:%M:%S", "%Y-%m-%d %H:%M:%S", 
            "%d-%m-%Y %H:%M", "%Y-%m-%d %H:%M",
            "%d/%m/%Y %H:%M:%S", "%d/%m/%Y %H:%M",
            "%Y/%m/%d %H:%M:%S", "%Y/%m/%d %H:%M",
            "%d-%b-%Y %H:%M", "%d-%b-%Y %H:%M:%S"
        ]:
            try:
                return datetime.strptime(val_str, fmt_str)
            except ValueError:
                pass
        try:
            return pd.to_datetime(val_str)
        except Exception as e:
            raise ValueError(f"Unknown datetime string format, unable to parse: {val_str}")
        
    df_data[dt_col_idx] = df_data[dt_col_idx].apply(parse_dt)
    df_data = df_data.sort_values(by=dt_col_idx).reset_index(drop=True)
    
    # Identify freq column by key or header
    for idx, (h, k) in enumerate(zip(headers, keys)):
        if k == "04245232" or h.upper() == "FREQUENCY":
            freq_col_idx = idx
            break
            
    return df_data, headers, keys, dt_col_idx, freq_col_idx


THERMAL_GENERATION_ROOT = Path(os.getenv(
    "FREQUENCY_THERMAL_GENERATION_ROOT",
    r"\\10.3.95.200\HTTP-Access\ScadaData\er_web",
))


def _normalized_header(value):
    return " ".join(str(value or "").strip().upper().split())


def load_purulia_psp_net_series(timestamps: list):
    """Return Purulia generation + pumping (pumping is negative in the dump)."""
    requested = [pd.to_datetime(value).to_pydatetime() for value in timestamps or []]
    if not requested:
        return [], []
    values_by_minute = {}
    source_files = []
    for source_date in sorted({value.date() for value in requested}):
        source = THERMAL_GENERATION_ROOT / f"ER_THERMAL_GEN_{source_date:%d%m%Y}.xlsx"
        if not source.is_file():
            continue
        workbook = openpyxl.load_workbook(source, read_only=True, data_only=True)
        try:
            worksheet = workbook["DATA"] if "DATA" in workbook.sheetnames else workbook[workbook.sheetnames[0]]
            rows = worksheet.iter_rows(values_only=True)
            previous = None
            header_row = None
            for row in rows:
                first = _normalized_header(row[0] if row else "")
                if first in {"DATE AND TIME", "DATE & TIME", "DATETIME", "DATE/TIME"}:
                    header_row = previous
                    key_row = row
                    break
                previous = row
            if header_row is None:
                continue
            headers = [_normalized_header(value) for value in header_row]
            generation_index = next((idx for idx, name in enumerate(headers) if name == "PURULIA PSP(G)"), None)
            pumping_index = next((idx for idx, name in enumerate(headers) if name == "PURULIA PSP(P)"), None)
            if generation_index is None or pumping_index is None:
                continue
            for row in rows:
                if not row or row[0] is None:
                    continue
                try:
                    timestamp = pd.to_datetime(row[0]).to_pydatetime().replace(second=0, microsecond=0)
                except Exception:
                    continue
                generation = safe_float(row[generation_index]) or 0.0
                pumping = safe_float(row[pumping_index]) or 0.0
                net = generation + pumping
                values_by_minute[timestamp] = 0.0 if abs(net) < 1e-8 else round(net, 3)
            source_files.append(str(source))
        finally:
            workbook.close()
    return [values_by_minute.get(value.replace(second=0, microsecond=0)) for value in requested], source_files


def load_state_generation_series(timestamps: list, state_name: str):
    """Load configured state generation categories plus Purulia net for West Bengal."""
    requested = [pd.to_datetime(value).to_pydatetime() for value in timestamps or []]
    if not requested:
        return {}, [], []
    normalized_state = _normalized_header(state_name)
    db = MongoService()
    mapping_doc = db.db["psp_portfolio_mapping"].find_one({"mapping.name": normalized_state}, {"_id": 0}) or {}
    mapping = mapping_doc.get("mapping") or {}
    configured = {
        "Thermal": mapping.get("scada_thermal"),
        "Hydro": mapping.get("scada_hydro"),
        "Solar / Renewable": mapping.get("scada_solar"),
        "Others": mapping.get("scada_others"),
        "Nuclear": mapping.get("scada_nuclear"),
        "Own Generation Total": mapping.get("scada_gen"),
    }
    configured = {label: header for label, header in configured.items() if str(header or "").strip()}
    is_west_bengal = normalized_state.replace(" ", "") in {"WESTBENGAL", "WB"}
    values_by_category = {label: {} for label in configured}
    if is_west_bengal:
        values_by_category["Purulia PSP Net (G + P)"] = {}
    source_files = []
    missing_headers = set()

    for source_date in sorted({value.date() for value in requested}):
        source = THERMAL_GENERATION_ROOT / f"ER_THERMAL_GEN_{source_date:%d%m%Y}.xlsx"
        if not source.is_file():
            continue
        workbook = openpyxl.load_workbook(source, read_only=True, data_only=True)
        try:
            worksheet = workbook["DATA"] if "DATA" in workbook.sheetnames else workbook[workbook.sheetnames[0]]
            rows = worksheet.iter_rows(values_only=True)
            previous = None
            header_row = None
            for row in rows:
                first = _normalized_header(row[0] if row else "")
                if first in {"DATE AND TIME", "DATE & TIME", "DATETIME", "DATE/TIME"}:
                    header_row = previous
                    break
                previous = row
            if header_row is None:
                continue
            headers = [_normalized_header(value) for value in header_row]
            indexes = {}
            for label, configured_header in configured.items():
                wanted = _normalized_header(configured_header)
                index = next((idx for idx, header in enumerate(headers) if header == wanted), None)
                if index is None:
                    missing_headers.add(str(configured_header))
                else:
                    indexes[label] = index
            purulia_generation_index = next((idx for idx, header in enumerate(headers) if header == "PURULIA PSP(G)"), None)
            purulia_pumping_index = next((idx for idx, header in enumerate(headers) if header == "PURULIA PSP(P)"), None)
            for row in rows:
                if not row or row[0] is None:
                    continue
                try:
                    timestamp = pd.to_datetime(row[0]).to_pydatetime().replace(second=0, microsecond=0)
                except Exception:
                    continue
                for label, index in indexes.items():
                    value = safe_float(row[index])
                    values_by_category[label][timestamp] = round(value, 3) if value is not None else None
                if is_west_bengal and purulia_generation_index is not None and purulia_pumping_index is not None:
                    generation = safe_float(row[purulia_generation_index]) or 0.0
                    pumping = safe_float(row[purulia_pumping_index]) or 0.0
                    net = generation + pumping
                    values_by_category["Purulia PSP Net (G + P)"][timestamp] = 0.0 if abs(net) < 1e-8 else round(net, 3)
            source_files.append(str(source))
        finally:
            workbook.close()

    output = {
        label: [values.get(value.replace(second=0, microsecond=0)) for value in requested]
        for label, values in values_by_category.items()
        if values
    }
    return output, source_files, sorted(missing_headers)


def attach_purulia_series_to_west_bengal(processed_rows: list, timestamps: list):
    for row in processed_rows:
        if not row.get("is_state"):
            continue
        state_name = _normalized_header(row.get("state") or row.get("state_name") or row.get("plant_name"))
        if state_name not in {"WEST BENGAL", "WB", "WESTBENGAL"} and "WEST BENGAL" not in state_name:
            continue
        categories, sources, missing_headers = load_state_generation_series(timestamps, "WEST BENGAL")
        if not sources:
            continue
        row["series_generation_categories"] = categories
        row["series_purulia_psp_net"] = categories.get("Purulia PSP Net (G + P)") or []
        row["purulia_psp_source_files"] = sources
        row["generation_comparison_missing_headers"] = missing_headers

def normalize_match_text(value):
    if value in [None, ""]:
        return ""
    text = normalize_scada_key_value(value)
    return " ".join(str(text).strip().upper().split())

def scada_identifier(entity: dict, col_type: str):
    if col_type == "schedule":
        return entity.get("scada_schedule_key") or entity.get("scada_schedule_header") or entity.get("plant_name") or entity.get("STAGE_NAME") or entity.get("plant_id")
    if col_type == "dc":
        return entity.get("scada_dc_key") or entity.get("scada_dc_header") or entity.get("plant_name") or entity.get("STAGE_NAME") or entity.get("plant_id")
    return entity.get("scada_key") or entity.get("scada_header") or entity.get("plant_name") or entity.get("STAGE_NAME") or entity.get("plant_id")

def match_scada_columns(entities: list, headers: list, keys: list):
    matched = {}
    for e in entities:
        pid = e.get("plant_id")
        matched[pid] = {
            "actual": None,
            "schedule": None,
            "dc": None
        }
        for col_type, db_key in [
            ("actual", e.get("scada_key")),
            ("schedule", e.get("scada_schedule_key")),
            ("dc", e.get("scada_dc_key"))
        ]:
            match_candidates = [
                db_key,
                e.get("scada_header") if col_type == "actual" else None,
                e.get("scada_schedule_header") if col_type == "schedule" else None,
                e.get("scada_dc_header") if col_type == "dc" else None,
                e.get("plant_name"),
                e.get("STAGE_NAME"),
                e.get("plant_id"),
                e.get("rtg_plant_id"),
            ]
            candidate_set = {
                normalize_match_text(item)
                for item in match_candidates
                if normalize_match_text(item)
            }
            if not candidate_set:
                continue
            matched_idx = None
            for idx, k in enumerate(keys):
                if normalize_match_text(k) in candidate_set:
                    matched_idx = idx
                    break
            if matched_idx is None:
                for idx, h in enumerate(headers):
                    if normalize_match_text(h) in candidate_set:
                        matched_idx = idx
                        break
            # State mappings historically only stored the actual key. Daily
            # event workbooks also carry a clearly named schedule column, so
            # resolve it from the header without requiring a portal mapping.
            if matched_idx is None and col_type == "schedule" and e.get("is_state"):
                base = normalize_match_text(e.get("plant_name") or e.get("state_name"))
                aliases = {base}
                if "WESTBENGAL" in base.replace(" ", ""):
                    aliases.add("WB")
                for idx, h in enumerate(headers):
                    normalized_header = normalize_match_text(h)
                    if "SCHEDULE" not in normalized_header:
                        continue
                    if any(alias and alias in normalized_header for alias in aliases):
                        matched_idx = idx
                        break
            if matched_idx is not None:
                matched[pid][col_type] = matched_idx
    return matched

def resolve_plant_data_series(
    db,
    e,
    scada_dts,
    df_filtered,
    matched_cols,
    keys,
    headers,
    aligned_schedules_dc,
    rtg_scada_cache,
    timestamp_to_idx
):
    pid = e.get("plant_id")
    rtg_pid = e.get("rtg_plant_id") or pid

    sched_src = e.get("sched_src") or e.get("schedule_source") or "RTG"
    dc_src = e.get("dc_src") or e.get("dc_source") or "RTG"
    act_src = e.get("actual_source") or "RTG"

    def column_series(col_idx):
        if col_idx is None:
            return None
        values = []
        for value in df_filtered[col_idx].tolist():
            parsed = safe_float(value)
            values.append(parsed if parsed is not None else 0.0)
        return values

    def has_values(values):
        return bool(values) and any((safe_float(v) or 0.0) != 0.0 for v in values)

    def at_index(values, idx, fallback_idx=None):
        if not values:
            return None
        if fallback_idx is None:
            fallback_idx = idx
        use_idx = fallback_idx if fallback_idx is not None else idx
        use_idx = min(max(int(use_idx), 0), len(values) - 1)
        parsed = safe_float(values[use_idx])
        return parsed if parsed is not None else 0.0

    col_map = matched_cols.get(pid, {})
    scada_act_series = column_series(col_map.get("actual"))
    scada_sch_series = column_series(col_map.get("schedule"))
    scada_dc_series = column_series(col_map.get("dc"))

    aligned = aligned_schedules_dc.get(pid, {}) or {}
    aligned_sch = aligned.get("schedule")
    aligned_dc = aligned.get("dc")

    actual_series = []
    sched_series = []
    dc_series = []
    actual_logs = []
    sched_logs = []
    dc_logs = []

    def add_log(logs, value):
        if value not in logs:
            logs.append(value)

    for idx, t in enumerate(scada_dts):
        yyyy_mm_dd = t.date().isoformat()
        minute_of_day = t.hour * 60 + t.minute
        cache_idx = timestamp_to_idx.get(t)

        actual_val = 0.0
        actual_src = "Missing"
        if scada_act_series is not None:
            actual_val = at_index(scada_act_series, idx)
            actual_src = "SCADA File"
        elif act_src == "SCADA":
            actual_src = "SCADA File (Missing Column)"
        elif act_src == "RTG":
            rtg_scada = (
                rtg_scada_cache.get((yyyy_mm_dd, rtg_pid))
                or rtg_scada_cache.get((yyyy_mm_dd, pid))
            )
            if has_values(rtg_scada):
                block_size = max(1, 1440 // len(rtg_scada))
                actual_val = at_index(rtg_scada, idx, minute_of_day // block_size)
                actual_src = "COMPASS"
            else:
                actual_src = "Missing (RTG & SCADA unavailable)"

        sched_val = None
        sched_src_log = "Missing"
        if sched_src == "Manual":
            sched_val = safe_float(e.get("schedule")) or 0.0
            sched_src_log = "Manual"
        elif scada_sch_series is not None:
            sched_val = at_index(scada_sch_series, idx)
            sched_src_log = "SCADA File"
        elif sched_src == "SCADA":
            sched_src_log = "SCADA File (Missing Column)"
        elif sched_src in ["WBES", "RTG"]:
            if has_values(aligned_sch):
                sched_val = at_index(aligned_sch, idx, cache_idx)
                sched_src_log = f"{sched_src} Portal"
            else:
                sched_src_log = f"Missing ({sched_src} & SCADA unavailable)"

        dc_val = None
        dc_src_log = "Missing"
        if dc_src == "Manual":
            dc_val = safe_float(e.get("dc")) or 0.0
            dc_src_log = "Manual"
        elif scada_dc_series is not None:
            dc_val = at_index(scada_dc_series, idx)
            dc_src_log = "SCADA File"
        elif dc_src == "SCADA":
            dc_src_log = "SCADA File (Missing Column)"
        elif dc_src in ["WBES", "RTG"]:
            if has_values(aligned_dc):
                dc_val = at_index(aligned_dc, idx, cache_idx)
                dc_src_log = f"{dc_src} Portal"
            else:
                dc_src_log = f"Missing ({dc_src} & SCADA unavailable)"

        actual_series.append(actual_val)
        sched_series.append(sched_val)
        dc_series.append(dc_val)
        add_log(actual_logs, actual_src)
        add_log(sched_logs, sched_src_log)
        add_log(dc_logs, dc_src_log)

    if all(v is None for v in sched_series):
        sched_series = None
        deviation_series = None
    else:
        deviation_series = [
            actual - (sched if sched is not None else 0.0)
            for actual, sched in zip(actual_series, sched_series)
        ]

    if all(v is None for v in dc_series):
        dc_series = None

    return (
        actual_series,
        sched_series,
        dc_series,
        deviation_series,
        "/".join(actual_logs),
        "/".join(sched_logs),
        "/".join(dc_logs),
    )

# ──────────────────────────────────────────────────────────────
# PLOT GENERATION
# ──────────────────────────────────────────────────────────────

def generate_plot_base64(row_data: dict, start_time: datetime, end_time: datetime):
    global plt, mdates
    try:
        if plt is None or mdates is None:
            import matplotlib
            matplotlib.use('Agg')
            import matplotlib.pyplot as matplotlib_pyplot
            import matplotlib.dates as matplotlib_dates
            plt = matplotlib_pyplot
            mdates = matplotlib_dates
        import matplotlib.ticker as ticker
    except Exception as exc:
        raise HTTPException(
            status_code=503,
            detail=(
                "Chart image export is unavailable because the local Python "
                f"Matplotlib component could not load: {exc}"
            ),
        ) from exc
    timestamps_str = row_data["series_timestamps"]
    timestamps = [datetime.strptime(ts, '%Y-%m-%d %H:%M:%S') for ts in timestamps_str]
    deviations = row_data.get("series_deviation")
    frequencies = row_data.get("series_frequency", [])
    is_state = row_data["is_state"]
    pname = row_data["plant_name"]
    
    times = np.array(timestamps)
    freqs = np.array(frequencies) if frequencies else np.zeros(len(times))
    
    has_dev = deviations is not None and len(deviations) > 0
    if has_dev:
        devs = np.array(deviations)
        finite_devs=devs[np.isfinite(devs)]
        max_abs_dev = max(1.0, float(np.max(np.abs(finite_devs)))) if len(finite_devs) else 10.0
    else:
        devs = np.zeros(len(times))
        max_abs_dev = 10.0
        
    fig, ax1 = plt.subplots(figsize=(12, 5.5), dpi=120)
    
    dev_color = '#10B981' if is_state else '#EF4444'
    freq_color = '#8B5CF6' if is_state else '#3B82F6'
    
    if has_dev:
        ax1.plot(times, devs, color=dev_color, linewidth=1.5, label='Deviation (MW)')
        ax1.set_ylabel('Deviation (MW)', color=dev_color, fontweight='bold', fontsize=9)
        ax1.set_ylim(-max_abs_dev * 1.1, max_abs_dev * 1.1)
    else:
        ax1.set_ylabel('Deviation Not Available (MW)', color='gray', fontweight='bold', fontsize=9)
        ax1.set_ylim(-10, 10)
        
    ax1.set_xlabel('Date-Time', fontweight='bold', fontsize=9)
    ax1.tick_params(axis='y', labelcolor='#475569', labelsize=8)
    ax1.tick_params(axis='x', labelcolor='#475569', labelsize=8)
    
    ax2 = ax1.twinx()
    ax2.plot(times, freqs, color=freq_color, linewidth=1.0, linestyle='--', label='Frequency (Hz)')
    ax2.set_ylabel('Frequency (Hz)', color=freq_color, fontweight='bold', fontsize=9)
    ax2.tick_params(axis='y', labelcolor='#475569', labelsize=8)
    
    ax2.set_ylim(49.4, 50.6)
    if row_data.get('analysis_chart'):
        valid_freqs=freqs[np.isfinite(freqs)]
        if len(valid_freqs):ax2.set_ylim(min(49.4,float(np.min(valid_freqs))-.03),max(50.08,float(np.max(valid_freqs))+.03))
        for level in (49.50,49.70,49.90,50.05):ax2.axhline(level,color='#dc2626',linestyle=':',linewidth=.8,alpha=.65)
    
    ax1.axhline(0, color='gray', linestyle='-', linewidth=0.8)
    ax2.axhline(50.0, color='purple', linestyle=':', linewidth=0.8, alpha=0.5)
    
    ax1.grid(True, which='both', linestyle=':', color='lightgray')
    
    ax1.xaxis.set_major_formatter(mdates.DateFormatter('%d-%m-%y %H:%M'))
    ax1.yaxis.set_major_formatter(ticker.FormatStrFormatter('%d'))
    ax2.yaxis.set_major_formatter(ticker.FormatStrFormatter('%.3f'))
    fig.autofmt_xdate()
    
    if has_dev:
        # Low frequency operation shading (< 49.9 Hz)
        freq_low = freqs < 49.9
        if is_state:
            # Over Drawal (Gold): Freq < 49.9 & Dev > 0
            gold_fill = freq_low & (devs > 0)
            # Under Drawal / Helping Grid (Cyan): Freq < 49.9 & Dev < 0
            cyan_fill = freq_low & (devs < 0)
            
            ax1.fill_between(times, 0, devs, where=gold_fill, color='#EAB308', alpha=0.35, label='Over Drawal (Gold Shade)')
            ax1.fill_between(times, 0, devs, where=cyan_fill, color='#06B6D4', alpha=0.35, label='Under Drawal (Cyan Shade)')
        else:
            # Under Injection (Orange): Freq < 49.9 & Dev < 0 (Detoriating)
            orange_fill = freq_low & (devs < 0)
            # Helping Grid (Green): Freq < 49.9 & Dev > 0 (Helping)
            green_fill = freq_low & (devs > 0)
            
            ax1.fill_between(times, 0, devs, where=orange_fill, color='#F97316', alpha=0.35, label='Under Injection (Orange Shade)')
            ax1.fill_between(times, 0, devs, where=green_fill, color='#10B981', alpha=0.35, label='Over Injection (Green Shade)')
            
    period_str = f"{start_time.strftime('%d-%m-%y %H:%M')} to {end_time.strftime('%d-%m-%y %H:%M')}"
    event_label = "High Frequency Operation" if normalize_event_type(row_data.get("event_type")) == "high" else "Low Frequency Operation"
    plt.title(f"{pname.strip()}: Frequency (Hz) vs Deviation (MW)\n{event_label}: {period_str}", 
              fontweight='bold', fontsize=11, pad=12)
              
    if not has_dev:
        ann_text = "Schedule data not available;\nDeviation compliance not computed."
    elif is_state:
        ann_text = (
            f"+Ve Dev : Over Drawal (Gold Shade)\n"
            f"% Duration (Freq<49.9 & Dev>0): {safe_float(row_data.get('over_drawal_pct')) or 0.0:.1f}%\n\n"
            f"-Ve Dev : Under Drawal (Cyan Shade)\n"
            f"% Duration (Freq<49.9 & Dev<0): {safe_float(row_data.get('under_drawal_pct')) or 0.0:.1f}%\n\n"
            f"Max OD = {safe_float(row_data.get('max_od')) or 0.0:.0f} MW\n"
            f"Time: {row_data.get('max_od_time') or '—'}\n"
            f"Freq = {safe_float(row_data.get('max_od_freq') or row_data.get('freq_at_max_od')) or 50.000:.3f} Hz"
        )
    else:
        ann_text = (
            f"+Ve Dev : Over Injection (Green Shade)\n"
            f"% Duration (Freq<49.9 & Dev>0): {safe_float(row_data.get('helping_grid_pct')) or 0.0:.1f}%\n\n"
            f"-Ve Dev : Under Injection (Orange Shade)\n"
            f"% Duration (Freq<49.9 & Dev<0): {safe_float(row_data.get('under_inj_pct')) or 0.0:.1f}%"
        )
        
    props = dict(boxstyle='round', facecolor='white', edgecolor='lightgray', alpha=0.9)
    if not row_data.get('analysis_chart'):
        ax1.text(0.02, 0.98, ann_text, transform=ax1.transAxes, fontsize=8,
                 verticalalignment='top', bbox=props, family='monospace')
             
    buf = io.BytesIO()
    plt.savefig(buf, format='png', bbox_inches='tight', dpi=120)
    plt.close(fig)
    buf.seek(0)
    img_b64 = base64.b64encode(buf.read()).decode('utf-8')
    return img_b64


@router.get("/curve-headers")
async def get_all_curve_headers(date_str: str = None):
    """Return all non-empty column headers from the Curve file 30SEC sheet for Plant Mapping."""
    from datetime import date as dt_date, timedelta
    from routes.psp_routes import (
        get_psp_config_with_curve_defaults,
        curve_file_name_for_date,
        path_exists_with_timeout,
    )
    from openpyxl.utils import get_column_letter
    try:
        if not date_str:
            date_str = (dt_date.today() - timedelta(days=1)).strftime("%Y-%m-%d")
        dt_date.fromisoformat(date_str)
        config = get_psp_config_with_curve_defaults()
        curve_dir = str(config.get("curve_file_dir") or "").strip()
        if not curve_dir:
            return {"success": False, "headers": [], "message": "Curve file directory is not configured."}
        file_name = curve_file_name_for_date(date_str)
        file_path = os.path.join(curve_dir, file_name)
        exists, path_error = path_exists_with_timeout(file_path)
        if not exists:
            return {"success": False, "headers": [], "message": f"Curve file not found: {file_name}"}
        from python_calamine import load_workbook as load_calamine_workbook
        wb = load_calamine_workbook(file_path)
        sheet_name = "Raw" if "Raw" in wb.sheet_names else (config.get("curve_sheet_name") or "30SEC")
        rows = wb.get_sheet_by_name(sheet_name).to_python()
        wb.close()
        headers = []
        seen = set()
        if sheet_name == "Raw" and rows:
            for col_idx, cell_val in enumerate(rows[0]):
                val = str(cell_val or "").strip()
                if val and val.lower() != "gen date" and val not in seen:
                    seen.add(val)
                    headers.append({"column": get_column_letter(col_idx + 1), "header": val})
        else:
            max_cols = max((len(rows[r]) for r in (4, 5, 3, 2) if r < len(rows)), default=0)
            for col_idx in range(max_cols):
                val = ""
                for row_idx in (5, 4, 3, 2):
                    if row_idx < len(rows) and col_idx < len(rows[row_idx]):
                        candidate = str(rows[row_idx][col_idx] or "").strip()
                        if candidate and not candidate.isdigit() and candidate.upper() != "X":
                            val = candidate
                            break
                if val and val not in seen:
                    seen.add(val)
                    headers.append({"column": get_column_letter(col_idx + 1), "header": val})
        return {"success": True, "file": file_name, "sheet": sheet_name, "headers": headers}
    except Exception as exc:
        return {"success": False, "headers": [], "message": str(exc)}


@router.get("/export-mapping")
async def export_mapping():
    db = MongoService()
    mappings = list(db.map_collection.find({}, {"_id": 0}))
    
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "Mappings"
    
    headers = [
        "plant_id", "plant_name", "STAGE_ID", "STAGE_NAME", "wbes_name", "mis_name", "curve_actual",
        "wbes_acronym", "crms_utility_name", "scada_key", "scada_header", "scada_schedule_key",
        "scada_schedule_header", "scada_dc_key", "scada_dc_header",
        "schedule_source", "dc_source", "actual_source",
        "type", "rtg_plant_id", "is_state", "is_frequency", "stage_installed_capacity"
    ]
    
    for col_num, header in enumerate(headers, 1):
        cell = ws.cell(row=1, column=col_num)
        cell.value = header
        cell.font = Font(bold=True)
        
    for row_num, mapping in enumerate(mappings, 2):
        for col_num, header in enumerate(headers, 1):
            cell = ws.cell(row=row_num, column=col_num)
            val = mapping.get(header, "")
            if val is True:
                cell.value = 1
            elif val is False:
                cell.value = 0
            else:
                cell.value = val
                
    buf = io.BytesIO()
    wb.save(buf)
    buf.seek(0)
    
    return StreamingResponse(
        buf,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": "attachment; filename=frequency_mapping.xlsx"}
    )


@router.post("/import-mapping")
async def import_mapping(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        df = pd.read_excel(io.BytesIO(contents), dtype=str)
        
        # Drop completely empty rows from the Excel
        df = df.dropna(how='all')
        
        errors = []
        required = ["plant_id"]
        for r in required:
            if r not in df.columns:
                errors.append(f"Missing required column: {r}")
                
        if errors:
            return {"success": False, "errors": errors}
            
        if "STAGE_ID" in df.columns:
            dups = df[df.duplicated(["plant_id", "STAGE_ID"], keep=False)]
            duplicate_refs = [
                f"{row.get('plant_id')} / {row.get('STAGE_ID')}"
                for _, row in dups.dropna(subset=["plant_id"]).iterrows()
            ]
            if duplicate_refs:
                errors.append(f"Duplicate plant_id/STAGE_ID references found: {', '.join(map(str, duplicate_refs[:10]))}")
        else:
            dups_id = df[df.duplicated(["plant_id"], keep=False)]["plant_id"].dropna().astype(str).unique().tolist()
            if dups_id:
                errors.append(f"Duplicate plant_id values found: {', '.join(dups_id)}")
            
        for idx, row in df.iterrows():
            r_idx = idx + 2
            if pd.isna(row.get("plant_id")):
                errors.append(f"Row {r_idx}: plant_id is empty")
                
            for s_col in ["schedule_source", "dc_source", "actual_source"]:
                val = row.get(s_col)
                if pd.notna(val) and val not in ["RTG", "WBES", "Manual", "SCADA"]:
                    errors.append(f"Row {r_idx}: Invalid value for {s_col} ('{val}'). Must be one of RTG, WBES, Manual, SCADA")
                    
        if errors:
            return {"success": False, "errors": errors}
            
        db = MongoService()
        new_docs = []
        for _, row in df.iterrows():
            doc = row.to_dict()
            if "plant_name" not in doc or pd.isna(doc.get("plant_name")) or str(doc.get("plant_name")).strip() == "":
                doc["plant_name"] = doc.get("STAGE_NAME") or doc.get("plant_id") or ""
            if "STAGE_NAME" not in doc or pd.isna(doc.get("STAGE_NAME")):
                doc["STAGE_NAME"] = doc.get("plant_name") or ""
            if "STAGE_ID" not in doc or pd.isna(doc.get("STAGE_ID")):
                doc["STAGE_ID"] = doc.get("plant_id") or ""
            cleaned = {}
            for k, v in doc.items():
                if k in ["is_state", "is_frequency"]:
                    cleaned[k] = bool(v) if pd.notna(v) and v not in ["", 0, "0", False] else False
                elif pd.isna(v):
                    cleaned[k] = ""
                elif k == "stage_installed_capacity":
                    cleaned[k] = float(v or 0)
                else:
                    cleaned[k] = clean_mapping_value(k, v)
            new_docs.append(cleaned)
            
        db.db["frequency_mapping"].delete_many({})
        if new_docs:
            db.db["frequency_mapping"].insert_many(new_docs)
        
        return {"success": True, "message": f"Successfully imported {len(new_docs)} mapping records!"}
    except Exception as e:
        return {"success": False, "errors": [str(e)]}


@router.post("/upload-temp-file")
async def upload_temp_file(file: UploadFile = File(...)):
    try:
        os.makedirs("temp_uploads", exist_ok=True)
        file_id = str(uuid.uuid4())
        file_path = os.path.join("temp_uploads", f"{file_id}.xlsx")
        contents = await file.read()
        with open(file_path, "wb") as f:
            f.write(contents)
        return {"success": True, "file_id": file_id}
    except Exception as e:
        return {"success": False, "error": str(e)}


@router.post("/process-report-job")
async def create_process_report_job(payload: dict = Body(...)):
    now = datetime.utcnow()
    stale_ids = [
        job_id
        for job_id, job in SSE_REPORT_JOBS.items()
        if (now - job.get("created_at", now)).total_seconds() > 3600
    ]
    for job_id in stale_ids:
        SSE_REPORT_JOBS.pop(job_id, None)

    job_id = str(uuid.uuid4())
    SSE_REPORT_JOBS[job_id] = {
        "created_at": now,
        "payload": {
            "file_id": payload.get("file_id"),
            "start_time": payload.get("start_time"),
            "end_time": payload.get("end_time"),
            "entities": payload.get("entities") or [],
            "event_id": payload.get("event_id") or None,
            "event_type": normalize_event_type(payload.get("event_type")),
            "include_generation_comparison": bool(payload.get("include_generation_comparison")),
        },
    }
    return {"success": True, "job_id": job_id}


@router.get("/process-report-sse")
async def process_report_sse(
    file_id: Optional[str] = None,
    start_time: Optional[str] = None,
    end_time: Optional[str] = None,
    entities: str = "[]",
    job_id: Optional[str] = None,
    event_id: Optional[str] = None
):
    async def sse_generator():
        try:
            if job_id:
                job = SSE_REPORT_JOBS.get(job_id)
                if not job:
                    yield "data: " + json.dumps({"success": False, "error": "Report job expired. Please run again."}) + "\n\n"
                    return
                payload = job.get("payload") or {}
                file_id_from_job = payload.get("file_id")
                start_time_from_job = payload.get("start_time")
                end_time_from_job = payload.get("end_time")
                event_id_from_job = payload.get("event_id")
                event_type_from_job = payload.get("event_type")
                include_generation_comparison = bool(payload.get("include_generation_comparison"))
                entity_payload = payload.get("entities") or []
                file_id = file_id_from_job
                start_time = start_time_from_job
                end_time = end_time_from_job
                event_id = event_id_from_job
                event_type = normalize_event_type(event_type_from_job)
                entities = json.dumps(entity_payload)
            else:
                event_type = normalize_event_type(None)
                include_generation_comparison = False

            if not file_id or not start_time or not end_time:
                yield "data: " + json.dumps({"success": False, "error": "Missing report job parameters."}) + "\n\n"
                return

            st = datetime.fromisoformat(start_time.replace("Z", ""))
            et = datetime.fromisoformat(end_time.replace("Z", ""))
            entity_list = json.loads(entities)
            cfg = event_config(event_type)

            if file_id == "database" and event_id:
                yield "data: " + json.dumps({"step": 1, "message": "Reading saved historical event from MongoDB..."}) + "\n\n"
            elif file_id == "database":
                yield "data: " + json.dumps({"step": 1, "message": "Reading merged SCADA/frequency data from MongoDB..."}) + "\n\n"
            else:
                yield "data: " + json.dumps({"step": 1, "message": "Reading configuration and uploaded file..."}) + "\n\n"
            
            db = MongoService()

            uploaded_scada_only = file_id != "database"
            if uploaded_scada_only:
                # A new-event reset can race the mapping request in the UI.
                # Always recover the maintained mapping server-side so a valid
                # SCADA workbook can never compile to zero configured rows.
                if not entity_list:
                    entity_list = list(db.map_collection.find({}, {"_id": 0}))
                entity_list = [
                    {
                        **entity,
                        "actual_source": "SCADA",
                        "sched_src": "SCADA",
                        "schedule_source": "SCADA",
                        "dc_src": "SCADA",
                        "dc_source": "SCADA",
                    }
                    for entity in entity_list
                ]

            saved_event_doc = None
            if file_id == "database":
                if event_id:
                    saved_event_doc = db.db[EVENT_COLLECTION].find_one({"event_id": event_id}, {"_id": 0, "data_points": 0})
                    if not saved_event_doc:
                        yield "data: " + json.dumps({"success": False, "error": f"Saved event not found for id {event_id}."}) + "\n\n"
                        return
                    yield "data: " + json.dumps({"step": 2, "message": "Saved event found. Loading stored event series from MongoDB."}) + "\n\n"
                    saved_response, saved_error = build_saved_event_response(
                        db,
                        event_id,
                        entity_list,
                        st,
                        et,
                        include_generation_comparison=include_generation_comparison,
                    )
                    if saved_error:
                        yield "data: " + json.dumps({"success": False, "error": saved_error}) + "\n\n"
                        return
                    yield "data: " + json.dumps({"complete": True, "result": saved_response}) + "\n\n"
                    return
                df_filtered, headers, keys, dt_col, freq_col, db_error = build_database_scada_frame(db, st, et, entity_list, event_id=None)
                if db_error:
                    yield "data: " + json.dumps({"success": False, "error": db_error}) + "\n\n"
                    return
            else:
                file_path = os.path.join("temp_uploads", f"{file_id}.xlsx")
                if not os.path.exists(file_path):
                    yield "data: " + json.dumps({"success": False, "error": "Uploaded file not found"}) + "\n\n"
                    return
                
                with open(file_path, "rb") as f:
                    contents = f.read()
                df_data, headers, keys, dt_col, freq_col = parse_scada_file(contents)
                df_filtered = df_data[(df_data[dt_col] >= st) & (df_data[dt_col] <= et)].reset_index(drop=True)
                
                # Save system frequency actuals to MongoDB
                try:
                    save_series_by_date(
                        db,
                        df_filtered[dt_col].tolist(),
                        df_filtered[freq_col].tolist(),
                        "SYSTEM_FREQUENCY",
                        "SYSTEM_FREQUENCY",
                        "sources.scada.actual",
                    )
                except Exception as freq_save_err:
                    print(f"Error saving system frequency: {freq_save_err}")
            if df_filtered.empty:
                yield "data: " + json.dumps({"success": False, "error": "No SCADA data found in the selected datetime range"}) + "\n\n"
                return

            unique_dates = get_unique_date_strings(st, et)
            cap_on_bar_by_id = {} if uploaded_scada_only else lookup_rtg_capacity_on_bar(db, entity_list, unique_dates)

            
            if uploaded_scada_only:
                yield "data: " + json.dumps({"step": 2, "message": "Matching SCADA workbook columns to configured plants and states..."}) + "\n\n"
                yield "data: " + json.dumps({"step": 3, "message": "Using SCADA workbook only; RTG and WBES fetches skipped."}) + "\n\n"
                rtg_available = False
                dt_index = df_filtered[dt_col].tolist()
                aligned_schedules_dc = {}
                rtg_stats = {"success": 0, "failed": 0}
                wbes_stats = {"success": 0, "failed": 0}
            else:
                yield "data: " + json.dumps({"step": 2, "message": "Checking MongoDB cache for existing actuals and schedules..."}) + "\n\n"
                yield "data: " + json.dumps({"step": 3, "message": "Fetching missing data from RTG & WBES in parallel..."}) + "\n\n"
                rtg_available = True
                for d in unique_dates:
                    doc = db.rtg_dashboard_collection.find_one(
                        {"snapshot_date": d},
                        sort=[("snapshot_time", -1)]
                    )
                    if doc and doc.get("record_count", 0) > 0:
                        records = doc.get("data", [])
                        has_actuals = any(float(r.get("actual_gen") or r.get("actual_gen_derived") or 0) > 0 for r in records)
                        if not has_actuals:
                            rtg_available = False
                            break
                    else:
                        rtg_available = False
                        break
                dt_index, aligned_schedules_dc, rtg_stats, wbes_stats = get_aligned_schedule_dc(entity_list, st, et)

            rtg_scada_success = 0
            rtg_scada_failed = 0
            rtg_scada_cache = {}
            from concurrent.futures import ThreadPoolExecutor
            
            def fetch_one_scada(e, d):
                is_freq = e.get("is_frequency", False)
                if is_freq: return None, None, True
                pid = e.get("rtg_plant_id") or e.get("plant_id")
                if pid:
                    try:
                        scada_data = fetch_rtg_scada_raw(d, pid)
                        val_list = []
                        if isinstance(scada_data, dict):
                            for k in ["actual", "data", "scada", "values", "schedule"]:
                                if k in scada_data and isinstance(scada_data[k], list):
                                    val_list = scada_data[k]
                                    break
                        elif isinstance(scada_data, list):
                            val_list = scada_data
                            
                        parsed_vals = []
                        for item in val_list:
                            if isinstance(item, dict):
                                val = item.get("actual") or item.get("value") or item.get("actual_gen") or item.get("actual_gen_derived") or 0
                                parsed_vals.append(float(val or 0))
                            else:
                                parsed_vals.append(float(item or 0))
                        if parsed_vals:
                            return (d, pid), parsed_vals, True
                        return None, None, False
                    except Exception as exx:
                        print(f"Error fetching RTG SCADA for {pid} on {d}: {exx}")
                        return None, None, False
                return None, None, True

            scada_tasks = []
            if not uploaded_scada_only:
                for e in entity_list:
                    for d in unique_dates:
                        scada_tasks.append((e, d))
                    
            with ThreadPoolExecutor(max_workers=15) as executor:
                scada_results = list(executor.map(lambda t: fetch_one_scada(t[0], t[1]), scada_tasks))
                for key, val, ok in scada_results:
                    if not ok:
                        rtg_scada_failed += 1
                    else:
                        rtg_scada_success += 1
                    if key and val:
                        rtg_scada_cache[key] = val

            if not uploaded_scada_only:
                yield "data: " + json.dumps({
                    "step": 3,
                    "message": f"Fetch complete. RTG SCADA (Success: {rtg_scada_success}, Fail: {rtg_scada_failed}), RTG Sched (Success: {rtg_stats['success']}, Fail: {rtg_stats['failed']}), WBES (Success: {wbes_stats['success']}, Fail: {wbes_stats['failed']})"
                }) + "\n\n"

            yield "data: " + json.dumps({"step": 4, "message": "Aligning and resolving multi-source data priorities..."}) + "\n\n"
            
            logs = []
            if uploaded_scada_only:
                logs.append("Source mode: uploaded SCADA workbook only (RTG/WBES not requested)")
            elif rtg_available:
                logs.append(f"RTG SCADA Actuals fetch status: Success={rtg_scada_success} requests | Failed/Timeout={rtg_scada_failed} requests")
                logs.append(f"RTG Schedules fetch status: Success={rtg_stats['success']} requests | Failed/Timeout={rtg_stats['failed']} requests")
                logs.append(f"WBES Schedules fetch status: Success={wbes_stats['success']} requests | Failed/Timeout={wbes_stats['failed']} requests")
            else:
                logs.append("RTG SCADA Actuals: Unavailable (skipped backend fetch)")
                logs.append(f"RTG Schedules fetch status: Success={rtg_stats['success']} requests | Failed/Timeout={rtg_stats['failed']} requests")
                logs.append(f"WBES Schedules fetch status: Success={wbes_stats['success']} requests | Failed/Timeout={wbes_stats['failed']} requests")

            logs.append(f"Report Period: {st.strftime('%d-%m-%Y %H:%M')} to {et.strftime('%d-%m-%Y %H:%M')}")
            logs.append(f"SCADA data range: {df_filtered[dt_col].iloc[0]} to {df_filtered[dt_col].iloc[-1]} ({len(df_filtered)} rows)")
            
            scada_dts = df_filtered[dt_col].tolist()
            scada_freqs = [float(v or 0) for v in df_filtered[freq_col].tolist()]
            
            matched_cols = match_scada_columns(entity_list, headers, keys)
            timestamp_to_idx = {t: idx for idx, t in enumerate(dt_index)}
            processed_rows = []

            for e in entity_list:
                pid = e.get("plant_id")
                pname = format_report_plant_name(e)
                is_state = e.get("is_state", False)
                is_freq = e.get("is_frequency", False)
                if is_freq: continue
                    
                sched_src = e.get("sched_src") or e.get("schedule_source") or "RTG"
                dc_src = e.get("dc_src") or e.get("dc_source") or "RTG"
                act_src = e.get("actual_source") or "RTG"
                plant_type = e.get("type") or ("State" if is_state else "IPP")
                
                wbes_name = e.get("wbes_name", "")
                rtg_pid = e.get("rtg_plant_id") or e.get("plant_id", "")
                
                # Call resolve_plant_data_series helper
                entity_act, entity_sch, entity_dc, entity_dev, actual_log_src, sched_log_src, dc_log_src = resolve_plant_data_series(
                    db, e, scada_dts, df_filtered, matched_cols, keys, headers, aligned_schedules_dc, rtg_scada_cache, timestamp_to_idx
                )
                
                entity_log = f"[{plant_type}] {pname} ({pid}): Actuals -> {actual_log_src} | Schedule -> {sched_log_src} | DC -> {dc_log_src}"
                logs.append(entity_log)

                try:
                    source_fields = {}
                    col_map = matched_cols.get(pid, {})
                    if col_map.get("actual") is not None:
                        save_series_by_date(
                            db,
                            df_filtered[dt_col].tolist(),
                            df_filtered[col_map["actual"]].tolist(),
                            pid,
                            wbes_name,
                            "sources.scada_file.actual",
                        )
                    if col_map.get("schedule") is not None:
                        save_series_by_date(
                            db,
                            df_filtered[dt_col].tolist(),
                            df_filtered[col_map["schedule"]].tolist(),
                            pid,
                            wbes_name,
                            "sources.scada_file.schedule",
                        )
                    if col_map.get("dc") is not None:
                        save_series_by_date(
                            db,
                            df_filtered[dt_col].tolist(),
                            df_filtered[col_map["dc"]].tolist(),
                            pid,
                            wbes_name,
                            "sources.scada_file.dc",
                        )
                except Exception as cache_err:
                    print(f"Error caching SCADA file series for {pid}: {cache_err}")
                
                # Set up fallback write-up in case schedule is missing
                reason_val = e.get("reason", "").strip()
                if entity_sch is None:
                    missing_msg = "Schedule data not available; deviation compliance not computed."
                    if not reason_val:
                        reason_val = missing_msg
                    elif missing_msg not in reason_val:
                        reason_val = f"{reason_val}. {missing_msg}"

                # Save pipeline log to MongoDB
                try:
                    db.pipeline_log_collection.insert_one({
                        "timestamp": datetime.utcnow().isoformat(),
                        "event_type": "plant_resolution",
                        "plant_id": pid,
                        "plant_name": pname,
                        "date": unique_dates[0] if unique_dates else start_time.date().isoformat(),
                        "actual_source": actual_log_src,
                        "schedule_source": sched_log_src,
                        "dc_source": dc_log_src
                    })
                except Exception as db_log_err:
                    print(f"Error logging plant resolution to mongo: {db_log_err}")

                yield "data: " + json.dumps({"step": 5, "message": f"Running deviation and compliance stats for {pname}..."}) + "\n\n"

                has_deviation = entity_dev is not None
                stat_calc = compute_frequency_statistics(scada_freqs, scada_dts, entity_dev, is_state, event_type)
                positive_pct = stat_calc["positive_pct"]
                negative_pct = stat_calc["negative_pct"]
                    
                avg_sched = (sum(entity_sch) / len(entity_sch)) if (entity_sch and len(entity_sch) > 0) else None
                avg_dc = (sum(entity_dc) / len(entity_dc)) if (entity_dc and len(entity_dc) > 0) else None
                avg_act = (sum(entity_act) / len(entity_act)) if (entity_act and len(entity_act) > 0) else 0.0
                avg_dev = (avg_act - avg_sched) if (avg_sched is not None) else None
                cap_on_bar = cap_on_bar_by_id.get(rtg_pid) or cap_on_bar_by_id.get(pid)
                cap_55 = cap_on_bar_reference(cap_on_bar, cfg["event_type"])
                avg_capacity_pct = (avg_act / cap_on_bar * 100) if (cap_on_bar and cap_on_bar > 0) else None
                if not is_state and cfg["event_type"] == "high" and cap_on_bar is None:
                    cap_msg = "Capacity on bar not available from RTG cap-on-bar API."
                    reason_val = f"{reason_val}. {cap_msg}" if reason_val and cap_msg not in reason_val else (reason_val or cap_msg)
                
                row_data = {
                    "plant_id": pid,
                    "plant_name": pname,
                    "stage_id": e.get("stage_id") or e.get("STAGE_ID", ""),
                    "stage_name": e.get("stage_name") or e.get("STAGE_NAME", ""),
                    "is_state": is_state,
                    "event_type": cfg["event_type"],
                    "capacity": e.get("stage_installed_capacity") or e.get("capacity") or 0.0,
                    "cap_on_bar": cap_on_bar,
                    "cap_on_bar_55": cap_55,
                    "avg_capacity_on_bar_pct": avg_capacity_pct,
                    "schedule": avg_sched,
                    "dc": avg_dc,
                    "actual": avg_act,
                    "deviation": avg_dev,
                    "pct_dc": (avg_act / avg_dc * 100) if (avg_dc is not None and avg_dc > 0) else None,
                    "sched_src": sched_src,
                    "dc_src": dc_src,
                    "actual_source": actual_log_src,
                    "type": plant_type,
                    "wbes_name": wbes_name,
                    "crms_utility_name": e.get("crms_utility_name", ""),
                    "rtg_plant_id": rtg_pid,
                    "scada_key": e.get("scada_key"),
                    "scada_header": e.get("scada_header"),
                    "scada_schedule_key": e.get("scada_schedule_key", ""),
                    "scada_schedule_header": e.get("scada_schedule_header", ""),
                    "scada_dc_key": e.get("scada_dc_key", ""),
                    "scada_dc_header": e.get("scada_dc_header", ""),
                    "reason": reason_val,
                    
                    "series_timestamps": [t.strftime('%Y-%m-%d %H:%M:%S') for t in scada_dts],
                    "series_schedule": entity_sch,
                    "series_dc": entity_dc,
                    "series_actual": entity_act,
                    "series_deviation": entity_dev,
                    "series_frequency": scada_freqs,
                    "source_status": build_source_status(db, pid, wbes_name, st, et),
                }
                
                if is_state:
                    if cfg["event_type"] == "high":
                        row_data.update({
                            "max_ud": stat_calc["state_extreme"],
                            "max_ud_time": stat_calc["state_extreme_time"],
                            "max_ud_freq": stat_calc["state_extreme_freq"],
                            "over_drawal_pct": positive_pct,
                            "under_drawal_pct": negative_pct
                        })
                    else:
                        row_data.update({
                            "max_od": stat_calc["state_extreme"],
                            "max_od_time": stat_calc["state_extreme_time"],
                            "max_od_freq": stat_calc["state_extreme_freq"],
                            "over_drawal_pct": positive_pct,
                            "under_drawal_pct": negative_pct
                        })
                else:
                    row_data.update({
                        "under_inj_pct": negative_pct,
                        "helping_grid_pct": positive_pct
                    })
                processed_rows.append(row_data)

            attach_purulia_series_to_west_bengal(processed_rows, scada_dts)
            for row in processed_rows:
                is_state = row.get("is_state", False)
                row["series"] = {
                    "timestamps": row.pop("series_timestamps", []),
                    "frequency":  row.pop("series_frequency", []),
                    "deviation":  row.pop("series_deviation", None) or [],
                    "schedule":   row.pop("series_schedule", None) or [],
                    "actual":     row.pop("series_actual", None) or [],
                    "dc":         row.pop("series_dc", None) or [],
                    "purulia_psp_net": row.pop("series_purulia_psp_net", None) or [],
                    "generation_categories": row.pop("series_generation_categories", None) or {},
                }
                if is_state:
                    row["statistics"] = {
                        "max_od":               row.pop("max_od", None),
                        "max_ud":               row.pop("max_ud", None),
                        "max_od_time":          row.pop("max_od_time", ""),
                        "max_ud_time":          row.pop("max_ud_time", ""),
                        "freq_at_max_od":       row.pop("max_od_freq", None),
                        "freq_at_max_ud":       row.pop("max_ud_freq", None),
                        "od_duration_pct":      row.pop("over_drawal_pct", None),
                        "helping_duration_pct": row.pop("under_drawal_pct", None),
                        "under_inj_pct":        None,
                        "helping_grid_pct":     None,
                    }
                else:
                    row["statistics"] = {
                        "max_od":               None,
                        "max_od_time":          None,
                        "freq_at_max_od":       None,
                        "od_duration_pct":      None,
                        "helping_duration_pct": None,
                        "under_inj_pct":        row.pop("under_inj_pct", 0.0),
                        "helping_grid_pct":     row.pop("helping_grid_pct", 0.0),
                    }
                matching_entity = next((item for item in entity_list if item.get("plant_id") == row.get("plant_id")), {})
                row["type"] = matching_entity.get("type") or ("state" if is_state else "generator")
                row["crms_utility_name"] = row.get("crms_utility_name") or matching_entity.get("crms_utility_name", "")
                row["state"] = row.get("state") or (matching_entity.get("state_name") or matching_entity.get("state") or "")
                row["fuel"]  = lookup_unit_fuel_name(db, row.get("plant_id")) or row.get("fuel")  or (matching_entity.get("fuel_type") or matching_entity.get("fuel") or "")
                row["owner"] = row.get("owner") or (matching_entity.get("owner_name") or matching_entity.get("owner") or "")

            yield "data: " + json.dumps({"step": 6, "message": "Preparing compliance report response..."}) + "\n\n"

            try:
                if file_id != "database" and os.path.exists(file_path):
                    os.remove(file_path)
            except Exception as rm_err:
                print(f"Error removing temp file: {rm_err}")

            response_data = {
                "success": True,
                "event_type": cfg["event_type"],
                "rows": processed_rows,
                "start_time": start_time,
                "end_time": end_time,
                "logs": logs,
                "event_id": event_id or None,
                "event_name": (saved_event_doc or {}).get("name") if saved_event_doc else None,
                "report_notes": (saved_event_doc or {}).get("report_notes") or {},
                "from_saved_event": bool(saved_event_doc),
            }
            yield "data: " + json.dumps({"complete": True, "result": response_data}) + "\n\n"
        except Exception as ex:
            import traceback
            tb_str = traceback.format_exc()
            print(tb_str)
            yield "data: " + json.dumps({"success": False, "error": str(ex), "traceback": tb_str}) + "\n\n"

    return StreamingResponse(sse_generator(), media_type="text/event-stream")

# ──────────────────────────────────────────────────────────────
# REPORT PROCESSING ENDPOINT
# ──────────────────────────────────────────────────────────────

@router.post("/process-report")
async def process_report(
    start_time: str = Form(...),
    end_time: str = Form(...),
    entities: str = Form(...),
    file: Optional[UploadFile] = File(None)
):
    try:
        st = datetime.fromisoformat(start_time.replace("Z", ""))
        et = datetime.fromisoformat(end_time.replace("Z", ""))
        entity_list = json.loads(entities)
        
        db = MongoService()

        if start_time == "database" or (not file and start_time):
            # Fallback handling if query formats are mixed up, let's keep it safe
            pass

        if not file:
            # Running from database
            df_filtered, headers, keys, dt_col, freq_col, db_error = build_database_scada_frame(db, st, et, entity_list)
            if db_error:
                return {"success": False, "error": db_error}
        else:
            contents = await file.read()
            df_data, headers, keys, dt_col, freq_col = parse_scada_file(contents)
            df_filtered = df_data[(df_data[dt_col] >= st) & (df_data[dt_col] <= et)].reset_index(drop=True)
            
            # Save system frequency actuals to MongoDB
            try:
                save_series_by_date(
                    db,
                    df_filtered[dt_col].tolist(),
                    df_filtered[freq_col].tolist(),
                    "SYSTEM_FREQUENCY",
                    "SYSTEM_FREQUENCY",
                    "sources.scada.actual",
                )
            except Exception as freq_save_err:
                print(f"Error saving system frequency: {freq_save_err}")
        unique_dates = get_unique_date_strings(st, et)

        if df_filtered.empty:
            return {"success": False, "error": "No SCADA data found in the selected datetime range"}

        rtg_available = True
        for d in unique_dates:
            doc = db.rtg_dashboard_collection.find_one(
                {"snapshot_date": d},
                sort=[("snapshot_time", -1)]
            )
            if doc and doc.get("record_count", 0) > 0:
                records = doc.get("data", [])
                has_actuals = any(float(r.get("actual_gen") or r.get("actual_gen_derived") or 0) > 0 for r in records)
                if not has_actuals:
                    rtg_available = False
                    break
            else:
                rtg_available = False
                break

        dt_index, aligned_schedules_dc, rtg_stats, wbes_stats = get_aligned_schedule_dc(entity_list, st, et)

        logs = []
        rtg_scada_success = 0
        rtg_scada_failed = 0
        
        rtg_scada_cache = {}
        from concurrent.futures import ThreadPoolExecutor
        
        def fetch_one_scada(e, d):
            is_freq = e.get("is_frequency", False)
            if is_freq: return None, None, True
            pid = e.get("rtg_plant_id") or e.get("plant_id")
            if pid:
                try:
                    scada_data = fetch_rtg_scada_raw(d, pid)
                    val_list = []
                    if isinstance(scada_data, dict):
                        for k in ["actual", "data", "scada", "values", "schedule"]:
                            if k in scada_data and isinstance(scada_data[k], list):
                                val_list = scada_data[k]
                                break
                    elif isinstance(scada_data, list):
                        val_list = scada_data
                        
                    parsed_vals = []
                    for item in val_list:
                        if isinstance(item, dict):
                            val = item.get("actual") or item.get("value") or item.get("actual_gen") or item.get("actual_gen_derived") or 0
                            parsed_vals.append(float(val or 0))
                        else:
                            parsed_vals.append(float(item or 0))
                    if parsed_vals:
                        return (d, pid), parsed_vals, True
                    return None, None, False
                except Exception as exx:
                    print(f"Error fetching RTG SCADA for {pid} on {d}: {exx}")
                    return None, None, False
            return None, None, True

        scada_tasks = []
        for e in entity_list:
            for d in unique_dates:
                scada_tasks.append((e, d))
                
        with ThreadPoolExecutor(max_workers=15) as executor:
            scada_results = list(executor.map(lambda t: fetch_one_scada(t[0], t[1]), scada_tasks))
            for key, val, ok in scada_results:
                if not ok:
                    rtg_scada_failed += 1
                else:
                    rtg_scada_success += 1
                if key and val:
                    rtg_scada_cache[key] = val

        logs.append(f"RTG SCADA Actuals fetch status: Success={rtg_scada_success} requests | Failed/Timeout={rtg_scada_failed} requests")
        logs.append(f"RTG Schedules fetch status: Success={rtg_stats['success']} requests | Failed/Timeout={rtg_stats['failed']} requests")
        logs.append(f"WBES Schedules fetch status: Success={wbes_stats['success']} requests | Failed/Timeout={wbes_stats['failed']} requests")

        logs.append(f"Report Period: {st.strftime('%d-%m-%Y %H:%M')} to {et.strftime('%d-%m-%Y %H:%M')}")
        logs.append(f"SCADA data range: {df_filtered[dt_col].iloc[0]} to {df_filtered[dt_col].iloc[-1]} ({len(df_filtered)} rows)")
        
        scada_dts = df_filtered[dt_col].tolist()
        scada_freqs = [float(v or 0) for v in df_filtered[freq_col].tolist()]
        
        matched_cols = match_scada_columns(entity_list, headers, keys)
        timestamp_to_idx = {t: idx for idx, t in enumerate(dt_index)}
        cap_on_bar_by_id = lookup_rtg_capacity_on_bar(db, entity_list, unique_dates)
        processed_rows = []

        for e in entity_list:
            pid = e.get("plant_id")
            pname = format_report_plant_name(e)
            is_state = e.get("is_state", False)
            is_freq = e.get("is_frequency", False)
            if is_freq: continue
                
            sched_src = e.get("sched_src") or e.get("schedule_source") or "RTG"
            dc_src = e.get("dc_src") or e.get("dc_source") or "RTG"
            act_src = e.get("actual_source") or "RTG"
            plant_type = e.get("type") or ("State" if is_state else "IPP")
            
            wbes_name = e.get("wbes_name", "")
            rtg_pid = e.get("rtg_plant_id") or e.get("plant_id", "")
            
            # Call resolve_plant_data_series helper
            entity_act, entity_sch, entity_dc, entity_dev, actual_log_src, sched_log_src, dc_log_src = resolve_plant_data_series(
                db, e, scada_dts, df_filtered, matched_cols, keys, headers, aligned_schedules_dc, rtg_scada_cache, timestamp_to_idx
            )
            
            entity_log = f"[{plant_type}] {pname} ({pid}): Actuals -> {actual_log_src} | Schedule -> {sched_log_src} | DC -> {dc_log_src}"
            logs.append(entity_log)

            try:
                col_map = matched_cols.get(pid, {})
                if col_map.get("actual") is not None:
                    save_series_by_date(
                        db,
                        df_filtered[dt_col].tolist(),
                        df_filtered[col_map["actual"]].tolist(),
                        pid,
                        wbes_name,
                        "sources.scada_file.actual",
                    )
                if col_map.get("schedule") is not None:
                    save_series_by_date(
                        db,
                        df_filtered[dt_col].tolist(),
                        df_filtered[col_map["schedule"]].tolist(),
                        pid,
                        wbes_name,
                        "sources.scada_file.schedule",
                    )
                if col_map.get("dc") is not None:
                    save_series_by_date(
                        db,
                        df_filtered[dt_col].tolist(),
                        df_filtered[col_map["dc"]].tolist(),
                        pid,
                        wbes_name,
                        "sources.scada_file.dc",
                    )
            except Exception as cache_err:
                print(f"Error caching SCADA file series for {pid}: {cache_err}")
            
            # Set up fallback write-up in case schedule is missing
            reason_val = e.get("reason", "").strip()
            if entity_sch is None:
                missing_msg = "Schedule data not available; deviation compliance not computed."
                if not reason_val:
                    reason_val = missing_msg
                elif missing_msg not in reason_val:
                    reason_val = f"{reason_val}. {missing_msg}"

            # Save pipeline log to MongoDB
            try:
                db.pipeline_log_collection.insert_one({
                    "timestamp": datetime.utcnow().isoformat(),
                    "event_type": "plant_resolution",
                    "plant_id": pid,
                    "plant_name": pname,
                    "date": unique_dates[0] if unique_dates else start_time.date().isoformat(),
                    "actual_source": actual_log_src,
                    "schedule_source": sched_log_src,
                    "dc_source": dc_log_src
                })
            except Exception as db_log_err:
                print(f"Error logging plant resolution to mongo: {db_log_err}")

            # --- 3. STATISTICS CALCULATIONS ---
            total_count = len(scada_freqs)
            under_inj_count = 0
            helping_grid_count = 0
            over_drawal_count = 0
            under_drawal_count = 0
            
            max_od_val = -999999.0
            max_od_time = None
            max_od_freq = 50.0
            
            has_deviation = entity_dev is not None
            
            if has_deviation:
                for idx, freq in enumerate(scada_freqs):
                    dev_val = entity_dev[idx]
                    if freq < 49.9:
                        if is_state:
                            if dev_val > 0:
                                over_drawal_count += 1
                            else:
                                under_drawal_count += 1
                        else:
                            if dev_val < 0:
                                under_inj_count += 1
                            else:
                                helping_grid_count += 1
                    if is_state:
                        if dev_val > max_od_val:
                            max_od_val = dev_val
                            max_od_time = scada_dts[idx]
                            max_od_freq = freq
                            
            if has_deviation:
                under_inj_pct = (under_inj_count / total_count * 100) if total_count > 0 else 0.0
                helping_grid_pct = (helping_grid_count / total_count * 100) if total_count > 0 else 0.0
                over_drawal_pct = (over_drawal_count / total_count * 100) if total_count > 0 else 0.0
                under_drawal_pct = (under_drawal_count / total_count * 100) if total_count > 0 else 0.0
            else:
                under_inj_pct = None
                helping_grid_pct = None
                over_drawal_pct = None
                under_drawal_pct = None
                
            avg_sched = (sum(entity_sch) / len(entity_sch)) if (entity_sch and len(entity_sch) > 0) else None
            avg_dc = (sum(entity_dc) / len(entity_dc)) if (entity_dc and len(entity_dc) > 0) else None
            avg_act = (sum(entity_act) / len(entity_act)) if (entity_act and len(entity_act) > 0) else 0.0
            avg_dev = (avg_act - avg_sched) if (avg_sched is not None) else None
            cap_on_bar = cap_on_bar_by_id.get(rtg_pid) or cap_on_bar_by_id.get(pid)
            cap_55 = cap_on_bar_reference(cap_on_bar, "low")
            
            row_data = {
                "plant_id": pid,
                "plant_name": pname,
                "is_state": is_state,
                "stage_id": e.get("stage_id") or e.get("STAGE_ID", ""),
                "stage_name": e.get("stage_name") or e.get("STAGE_NAME", ""),
                "capacity": e.get("stage_installed_capacity") or e.get("capacity") or 0.0,
                "cap_on_bar": cap_on_bar,
                "cap_on_bar_55": cap_55,
                "avg_capacity_on_bar_pct": (avg_act / cap_on_bar * 100) if (cap_on_bar and cap_on_bar > 0) else None,
                "schedule": avg_sched,
                "dc": avg_dc,
                "actual": avg_act,
                "deviation": avg_dev,
                "pct_dc": (avg_act / avg_dc * 100) if (avg_dc is not None and avg_dc > 0) else None,
                "sched_src": sched_src,
                "dc_src": dc_src,
                "actual_source": actual_log_src,
                "type": plant_type,
                "wbes_name": wbes_name,
                "crms_utility_name": e.get("crms_utility_name", ""),
                "rtg_plant_id": rtg_pid,
                "scada_key": e.get("scada_key"),
                "scada_header": e.get("scada_header"),
                "scada_schedule_key": e.get("scada_schedule_key", ""),
                "scada_schedule_header": e.get("scada_schedule_header", ""),
                "scada_dc_key": e.get("scada_dc_key", ""),
                "scada_dc_header": e.get("scada_dc_header", ""),
                "reason": reason_val,
                
                "series_timestamps": [t.strftime('%Y-%m-%d %H:%M:%S') for t in scada_dts],
                "series_schedule": entity_sch,
                "series_dc": entity_dc,
                "series_actual": entity_act,
                "series_deviation": entity_dev,
                "series_frequency": scada_freqs,
                "source_status": build_source_status(db, pid, wbes_name, st, et),
            }
            
            if is_state:
                row_data.update({
                    "max_od": max_od_val if (has_deviation and max_od_time is not None) else None,
                    "max_od_time": max_od_time.strftime('%d-%m-%y %H:%M') if (has_deviation and max_od_time is not None) else "",
                    "max_od_freq": max_od_freq if (has_deviation and max_od_time is not None) else None,
                    "over_drawal_pct": over_drawal_pct,
                    "under_drawal_pct": under_drawal_pct
                })
            else:
                row_data.update({
                    "under_inj_pct": under_inj_pct,
                    "helping_grid_pct": helping_grid_pct
                })
            processed_rows.append(row_data)

        attach_purulia_series_to_west_bengal(processed_rows, scada_dts)
        for row in processed_rows:
            is_state = row.get("is_state", False)
            row["series"] = {
                "timestamps": row.pop("series_timestamps", []),
                "frequency":  row.pop("series_frequency", []),
                "deviation":  row.pop("series_deviation", None) or [],
                "schedule":   row.pop("series_schedule", None) or [],
                "actual":     row.pop("series_actual", None) or [],
                "dc":         row.pop("series_dc", None) or [],
                "purulia_psp_net": row.pop("series_purulia_psp_net", None) or [],
                "generation_categories": row.pop("series_generation_categories", None) or {},
            }
            if is_state:
                row["statistics"] = {
                    "max_od":               row.pop("max_od", None),
                    "max_od_time":          row.pop("max_od_time", ""),
                    "freq_at_max_od":       row.pop("max_od_freq", None),
                    "od_duration_pct":      row.pop("over_drawal_pct", None),
                    "helping_duration_pct": row.pop("under_drawal_pct", None),
                    "under_inj_pct":        None,
                    "helping_grid_pct":     None,
                }
            else:
                row["statistics"] = {
                    "max_od":               None,
                    "max_od_time":          None,
                    "freq_at_max_od":       None,
                    "od_duration_pct":      None,
                    "helping_duration_pct": None,
                    "under_inj_pct":        row.pop("under_inj_pct", 0.0),
                    "helping_grid_pct":     row.pop("helping_grid_pct", 0.0),
                }
            # Add entity type
            matching_entity = next((item for item in entity_list if item.get("plant_id") == row.get("plant_id")), {})
            row["type"] = matching_entity.get("type") or ("state" if is_state else "generator")
            row["crms_utility_name"] = row.get("crms_utility_name") or matching_entity.get("crms_utility_name", "")
            row["state"] = row.get("state") or (matching_entity.get("state_name") or matching_entity.get("state") or "")
            row["fuel"]  = lookup_unit_fuel_name(db, row.get("plant_id")) or row.get("fuel")  or (matching_entity.get("fuel_type") or matching_entity.get("fuel") or "")
            row["owner"] = row.get("owner") or (matching_entity.get("owner_name") or matching_entity.get("owner") or "")

        return {
            "success": True,
            "rows": processed_rows,
            "start_time": start_time,
            "end_time": end_time,
            "logs": logs
        }
    except Exception as e:
        import traceback
        tb_str = traceback.format_exc()
        print(tb_str)
        return {
            "success": False,
            "error": str(e),
            "traceback": tb_str
        }



# ──────────────────────────────────────────────────────────────
# EXCEL / PDF / WORD DOWNLOADS
# ──────────────────────────────────────────────────────────────

@router.post("/download-excel")
async def download_excel(payload: dict):
    rows = payload.get("rows", [])
    event_type = normalize_event_type(payload.get("event_type") or (rows[0].get("event_type") if rows else None))
    cfg = event_config(event_type)
    wb = openpyxl.Workbook()

    HDR_FILL   = PatternFill("solid", fgColor="0F172A")
    HDR_FONT   = Font(color="FFFFFF", bold=True, size=10)
    TITLE_FONT = Font(bold=True, size=13, color="0F172A")
    center = Alignment(horizontal="center", vertical="center")
    thin = Border(
        left=Side(style="thin", color="CCCCCC"), right=Side(style="thin", color="CCCCCC"),
        top=Side(style="thin", color="CCCCCC"),  bottom=Side(style="thin", color="CCCCCC"),
    )

    # ── Sheet 1: Executive Summary ──────────────────────────────
    ws_exec = wb.active
    ws_exec.title = "Executive Summary"
    ws_exec.cell(row=1, column=1, value=f"{cfg['label']} Deviation Compliance Report").font = TITLE_FONT
    ws_exec.cell(row=2, column=1, value=payload.get("executive_summary", ""))
    ws_exec.cell(row=4, column=1, value=f"Period: {payload.get('start_time','')} to {payload.get('end_time','')}").font = Font(italic=True)

    # ── Sheet 2: State Summary ──────────────────────────────────
    ws_state = wb.create_sheet(title="State Summary")
    ws_state.cell(row=1, column=1, value="State Drawal Compliance Summary").font = TITLE_FONT
    ws_state.row_dimensions[1].height = 25
    ws_state.row_dimensions[3].height = 20
    if event_type == "high":
        state_pos_header = "% Duration Freq>50.05 & Dev>0 (Over Drawal)"
        state_neg_header = "% Duration Freq>50.05 & Dev<0 (Under Drawal)"
        gen_neg_header = "% Duration Freq>50.05 & Dev<0 (Under Injection)"
        gen_pos_header = "% Duration Freq>50.05 & Dev>0 (Over Injection)"
    else:
        state_pos_header = "% Duration Freq<49.9 & Dev>0 (Over Drawal)"
        state_neg_header = "% Duration Freq<49.9 & Dev<0 (Helping Grid)"
        gen_neg_header = "% Duration Freq<49.9 & Dev<0 (Under Injection)"
        gen_pos_header = "% Duration Freq<49.9 & Dev>0 (Helping Grid)"

    state_headers = [
        "State Name", "Schedule Source", "DC (MW)", "Schedule (MW)", "Actual (MW)",
        "Deviation (MW)", "% DC", "Max UD (MW)" if event_type == "high" else "Max OD (MW)",
        "Time of Max UD" if event_type == "high" else "Time of Max OD",
        "Freq at Max UD (Hz)" if event_type == "high" else "Freq at Max OD (Hz)",
        state_pos_header,
        state_neg_header,
        "Reason"
    ]
    for ci, h in enumerate(state_headers, 1):
        c = ws_state.cell(row=3, column=ci, value=h)
        c.fill = HDR_FILL; c.font = HDR_FONT; c.alignment = center; c.border = thin
    state_row_idx = 4
    for r in rows:
      if r.get("is_state"):
        dc_val = get_stat(r, "dc")
        sched_val = get_stat(r, "schedule")
        act_val = get_stat(r, "actual")
        dev_val = get_stat(r, "deviation")
        pct_val = get_stat(r, "pct_dc")
        
        max_od_val = get_stat(r, "max_ud") if event_type == "high" else get_stat(r, "max_od")
        max_time_val = get_stat(r, "max_ud_time") if event_type == "high" else get_stat(r, "max_od_time")
        freq_at_max_val = get_stat(r, "freq_at_max_ud") if event_type == "high" else get_stat(r, "freq_at_max_od")
        od_dur_val = get_stat(r, "od_duration_pct")
        help_dur_val = get_stat(r, "helping_duration_pct")
        
        ws_state.cell(state_row_idx, 1,  r.get("plant_name", "")).border = thin
        ws_state.cell(state_row_idx, 2,  r.get("sched_src", "")).border = thin
        ws_state.cell(state_row_idx, 3,  safe_round(dc_val, 0)).border = thin
        ws_state.cell(state_row_idx, 4,  safe_round(sched_val, 0)).border = thin
        ws_state.cell(state_row_idx, 5,  safe_round(act_val, 0)).border = thin
        ws_state.cell(state_row_idx, 6,  safe_round(dev_val, 0)).border = thin
        ws_state.cell(state_row_idx, 7,  safe_round(pct_val, 0)).border = thin
        ws_state.cell(state_row_idx, 8,  safe_round(max_od_val, 0)).border = thin
        ws_state.cell(state_row_idx, 9,  max_time_val or "-").border = thin
        ws_state.cell(state_row_idx, 10, safe_round(freq_at_max_val, 3)).border = thin
        ws_state.cell(state_row_idx, 11, safe_round(od_dur_val, 1)).border = thin
        ws_state.cell(state_row_idx, 12, safe_round(help_dur_val, 1)).border = thin
        ws_state.cell(state_row_idx, 13, r.get("reason", "")).border = thin
        state_row_idx += 1

    # ── Sheet 3: Generator Summary ──────────────────────────────
    ws_gen = wb.create_sheet(title="Generator Summary")
    ws_gen.cell(row=1, column=1, value="Generator Deviation Compliance Summary").font = TITLE_FONT
    ws_gen.row_dimensions[1].height = 25
    ws_gen.row_dimensions[3].height = 20
    gen_headers = [
        "Plant Name", "State", "Fuel", "Schedule Source", "DC (MW)", "Schedule (MW)",
        "Actual (MW)", "Deviation (MW)", "% DC", "Cap On Bar (MW)", "94% Cap On Bar (MW)", "Actual % Cap On Bar",
        gen_neg_header, gen_pos_header, "Reason"
    ]
    for ci, h in enumerate(gen_headers, 1):
        c = ws_gen.cell(row=3, column=ci, value=h)
        c.fill = HDR_FILL; c.font = HDR_FONT; c.alignment = center; c.border = thin
    gen_row_idx = 4
    for r in rows:
      if not r.get("is_state"):
        dc_val = get_stat(r, "dc")
        sched_val = get_stat(r, "schedule")
        act_val = get_stat(r, "actual")
        dev_val = get_stat(r, "deviation")
        pct_val = get_stat(r, "pct_dc")
        under_inj_val = get_stat(r, "under_inj_pct")
        helping_grid_val = get_stat(r, "helping_grid_pct")
        
        ws_gen.cell(gen_row_idx, 1,  report_entity_label(r)).border = thin
        ws_gen.cell(gen_row_idx, 2,  r.get("state", "")).border = thin
        ws_gen.cell(gen_row_idx, 3,  r.get("fuel", "")).border = thin
        ws_gen.cell(gen_row_idx, 4,  r.get("sched_src", "")).border = thin
        ws_gen.cell(gen_row_idx, 5,  safe_round(dc_val, 0)).border = thin
        ws_gen.cell(gen_row_idx, 6,  safe_round(sched_val, 0)).border = thin
        ws_gen.cell(gen_row_idx, 7,  safe_round(act_val, 0)).border = thin
        ws_gen.cell(gen_row_idx, 8,  safe_round(dev_val, 0)).border = thin
        ws_gen.cell(gen_row_idx, 9,  safe_round(pct_val, 0)).border = thin
        ws_gen.cell(gen_row_idx, 10, safe_round(r.get("cap_on_bar"), 0)).border = thin
        ws_gen.cell(gen_row_idx, 11, safe_round(r.get("cap_on_bar_55"), 0)).border = thin
        ws_gen.cell(gen_row_idx, 12, safe_round(r.get("avg_capacity_on_bar_pct"), 1)).border = thin
        ws_gen.cell(gen_row_idx, 13, safe_round(under_inj_val, 1)).border = thin
        ws_gen.cell(gen_row_idx, 14, safe_round(helping_grid_val, 1)).border = thin
        ws_gen.cell(gen_row_idx, 15, r.get("reason", "")).border = thin
        gen_row_idx += 1

    for ws in [ws_exec, ws_state, ws_gen]:
        for col in ws.columns:
            max_len = max((len(str(cell.value or "")) for cell in col), default=10)
            ws.column_dimensions[get_column_letter(col[0].column)].width = min(max_len + 4, 40)

    buf = io.BytesIO()
    wb.save(buf)
    buf.seek(0)
    return StreamingResponse(
        buf,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": "attachment; filename=deviation_compliance_report.xlsx"}
    )



@router.post("/download-pdf")
async def download_pdf(payload: dict):
    try:
        rows = payload.get("rows", [])
        rows = [r for r in rows if r.get("is_state")] + [r for r in rows if not r.get("is_state")]
        event_type = normalize_event_type(payload.get("event_type") or (rows[0].get("event_type") if rows else None))
        include_annexure = bool(payload.get("include_annexure", True))
        base_font = export_font_size(payload, 8.5)
        frequency_plot_b64 = payload.get("frequency_plot_image")

        buf = io.BytesIO()
        landscape_size = landscape(A4)
        # Compliance tables contain long plant labels.  Keeping them on a
        # portrait page made adjacent columns overlap and the exported report
        # unreadable.  Use a landscape frame and wrap every table cell.
        doc = BaseDocTemplate(buf, pagesize=landscape_size, rightMargin=22, leftMargin=22, topMargin=20, bottomMargin=20)
        doc.addPageTemplates([
            PageTemplate(id="landscape", pagesize=landscape_size, frames=[
                Frame(22, 20, landscape_size[0] - 44, landscape_size[1] - 40, id="landscape-frame")
            ]),
        ])

        styles = getSampleStyleSheet()
        title_style = ParagraphStyle("ReportTitle", parent=styles["Heading1"], fontSize=base_font + 8.5, textColor=colors.HexColor("#022726"), spaceAfter=12, alignment=1)
        section_style = ParagraphStyle("SectionHeading", parent=styles["Heading2"], fontSize=base_font + 2.5, textColor=colors.HexColor("#03624C"), spaceBefore=9, spaceAfter=7)
        text_style = ParagraphStyle("NormalText", parent=styles["Normal"], fontSize=base_font, leading=base_font + 2.5, spaceAfter=7)
        small_style = ParagraphStyle("SmallText", parent=styles["Normal"], fontSize=max(6.5, base_font - 1.5), leading=base_font + 0.5, textColor=colors.HexColor("#475569"))
        table_font = min(10.0, max(8.5, base_font - 2.0))
        table_header_cell = ParagraphStyle(
            "PdfTableHeader", parent=styles["Normal"], fontName="Helvetica-Bold",
            fontSize=table_font, leading=table_font + 2, textColor=colors.white,
        )
        table_body_cell = ParagraphStyle(
            "PdfTableBody", parent=styles["Normal"], fontName="Helvetica",
            fontSize=table_font, leading=table_font + 2, textColor=colors.HexColor("#111827"),
        )
        def pdf_cell(value, style=table_body_cell):
            return Paragraph(xml_escape(str(value if value not in [None, ""] else "-")), style)

        table_style = TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#0F172A")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.whitesmoke),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("FONTSIZE", (0, 0), (-1, 0), table_font),
            ("FONTSIZE", (0, 1), (-1, -1), table_font),
            ("BACKGROUND", (0, 1), (-1, -1), colors.HexColor("#F8FAFC")),
            ("GRID", (0, 0), (-1, -1), 0.6, colors.HexColor("#CBD5E1")),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ("LEFTPADDING", (0, 0), (-1, -1), 4),
            ("RIGHTPADDING", (0, 0), (-1, -1), 4),
            ("TOPPADDING", (0, 0), (-1, -1), 5),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
        ])

        state_rows = [r for r in rows if r.get("is_state")]
        gen_rows = [r for r in rows if not r.get("is_state")]
        story = [
            NextPageTemplate("landscape"),
            Paragraph(xml_escape(str(payload.get("report_title") or "POWER SYSTEM DEVIATION ANALYSIS REPORT")), title_style),
            Paragraph(f"Generated on {datetime.now().strftime('%d-%m-%Y %H:%M')}", text_style),
        ]
        if payload.get("start_time") or payload.get("end_time"):
            story.append(Paragraph(f"Report Date Range: {xml_escape(str(payload.get('start_time', '')))} to {xml_escape(str(payload.get('end_time', '')))}", text_style))

        if payload.get("include_existing_sections", True):
            story.append(Paragraph("Executive Summary & General Notes", section_style))
            if payload.get("intro_desc"):
                story.append(Paragraph(xml_escape(str(payload.get("intro_desc"))), text_style))

            if state_rows:
                story.append(Paragraph("State Drawal Compliance Details", section_style))
                if payload.get("state_desc"):
                    story.append(Paragraph(xml_escape(str(payload.get("state_desc"))), text_style))
                state_data = [[pdf_cell(value, table_header_cell) for value in ["State Name", "Max UD (MW)" if event_type == "high" else "Max OD (MW)", "Time", "Freq", "% Dev>0", "% Dev<0"]]]
                for r in state_rows:
                    state_data.append([pdf_cell(value) for value in [
                        str(r.get("plant_name") or ""),
                        safe_format_mw(get_stat(r, "max_ud") if event_type == "high" else get_stat(r, "max_od")),
                        str((get_stat(r, "max_ud_time") if event_type == "high" else get_stat(r, "max_od_time")) or "-"),
                        safe_format_hz(get_stat(r, "max_ud_freq") if event_type == "high" else get_stat(r, "max_od_freq")),
                        safe_format_pct(get_stat(r, "over_drawal_pct")),
                        safe_format_pct(get_stat(r, "under_drawal_pct")),
                    ]])
                t = Table(state_data, colWidths=[150, 115, 155, 100, 105, 105], repeatRows=1)
                t.setStyle(table_style)
                story.append(t)
                if include_annexure:
                    story.append(Paragraph("Annexure - 1 attached", small_style))

            if gen_rows:
                story.append(Spacer(1, 8))
                story.append(Paragraph("Generator Scheduling Compliance Details", section_style))
                if payload.get("gen_desc"):
                    story.append(Paragraph(xml_escape(str(payload.get("gen_desc"))), text_style))
                gen_data = [[pdf_cell(value, table_header_cell) for value in ["Generator Name", "% Dev<0", "% Dev>0"]]]
                for r in gen_rows:
                    gen_data.append([pdf_cell(report_entity_label(r)), pdf_cell(safe_format_pct(get_stat(r, "under_inj_pct"))), pdf_cell(safe_format_pct(get_stat(r, "helping_grid_pct")))])
                t = Table(gen_data, colWidths=[550, 115, 115], repeatRows=1)
                t.setStyle(table_style)
                story.append(t)
                if include_annexure:
                    story.append(Paragraph("Annexure - 2 attached", small_style))

            if include_annexure:
                annexure_rows = [r for r in rows if r.get("plot_image") or r.get("capacity_plot_image")]
                if frequency_plot_b64 or annexure_rows:
                    story.append(PageBreak())
                    if frequency_plot_b64:
                        story.append(Paragraph("Annexure: System Frequency", section_style))
                        try:
                            story.append(Image(io.BytesIO(base64.b64decode(frequency_plot_b64)), width=760, height=315))
                        except Exception as img_err:
                            print(f"Skipping invalid PDF frequency plot image: {img_err}")
                        if annexure_rows:
                            story.append(PageBreak())
                    for idx, r in enumerate(annexure_rows, 1):
                        entity_type = "State" if r.get("is_state") else "Generator"
                        annexure_no = "1" if r.get("is_state") else "2"
                        story.append(Paragraph(f"Annexure {annexure_no}: {entity_type}: {xml_escape(report_entity_label(r))}", section_style))
                        for image_key, height in [("plot_image", 285), ("capacity_plot_image", 145)]:
                            plot_b64 = r.get(image_key)
                            if not plot_b64:
                                continue
                            try:
                                story.append(Image(io.BytesIO(base64.b64decode(plot_b64)), width=760, height=height))
                                story.append(Spacer(1, 3))
                            except Exception as img_err:
                                print(f"Skipping invalid PDF plot image for {r.get('plant_name')}: {img_err}")
                        append_pdf_annexure_writeup_crms(story, r, styles)
                        if idx < len(annexure_rows):
                            story.append(PageBreak())

        from services.frequency_event_reporting import append_pdf_supplements
        append_pdf_supplements(story, payload, styles, table_style, pdf_cell, table_header_cell)
        doc.build(story)
        buf.seek(0)
        return StreamingResponse(
            buf,
            media_type="application/pdf",
            headers={"Content-Disposition": "attachment; filename=deviation_compliance_report.pdf"}
        )
        cfg = event_config(event_type)
        
        buf = io.BytesIO()
        doc = SimpleDocTemplate(buf, pagesize=A4, rightMargin=12, leftMargin=12, topMargin=14, bottomMargin=14)
        
        styles = getSampleStyleSheet()
        
        title_style = ParagraphStyle(
            'ReportTitle',
            parent=styles['Heading1'],
            fontSize=18,
            textColor=colors.HexColor('#022726'),
            spaceAfter=15,
            alignment=1
        )
        section_style = ParagraphStyle(
            'SectionHeading',
            parent=styles['Heading2'],
            fontSize=12,
            textColor=colors.HexColor('#03624C'),
            spaceBefore=10,
            spaceAfter=10
        )
        text_style = ParagraphStyle(
            'NormalText',
            parent=styles['Normal'],
            fontSize=9,
            spaceAfter=8
        )
        
        story = []
        
        story.append(Paragraph("POWER SYSTEM DEVIATION ANALYSIS REPORT", title_style))
        story.append(Paragraph(f"Generated on {datetime.now().strftime('%d-%m-%Y %H:%M')}", text_style))
        story.append(Spacer(1, 10))
        
        for idx, r in enumerate(rows):
            story.append(Paragraph(f"ENTITY: {r.get('plant_name')}", section_style))
            
            plot_b64 = r.get("plot_image")
            if plot_b64:
                try:
                    plot_data = base64.b64decode(plot_b64)
                    plot_buf = io.BytesIO(plot_data)
                    img = Image(plot_buf, width=570, height=245)
                    story.append(img)
                except Exception as img_err:
                    print(f"Skipping invalid PDF plot image for {r.get('plant_name')}: {img_err}")
            append_pdf_chart_note(story, r, styles)
            append_pdf_crms_messages(story, r, styles)

            if not r.get("is_state") and r.get("capacity_plot_image"):
                try:
                    plot_data = base64.b64decode(r.get("capacity_plot_image"))
                    plot_buf = io.BytesIO(plot_data)
                    img = Image(plot_buf, width=570, height=220)
                    story.append(Spacer(1, 6))
                    story.append(img)
                except Exception as img_err:
                    print(f"Skipping invalid PDF capacity plot image for {r.get('plant_name')}: {img_err}")
                
            if r.get("is_state"):
                max_od_str = safe_format_mw(get_stat(r, 'max_od'))
                max_od_time_str = str(get_stat(r, 'max_od_time') or "—")
                max_od_freq_str = safe_format_hz(get_stat(r, 'max_od_freq'))
                over_drawal_pct_str = safe_format_pct(get_stat(r, 'over_drawal_pct'))
                under_drawal_pct_str = safe_format_pct(get_stat(r, 'under_drawal_pct'))
                
                data = [
                    ["Stat Name", "Value"],
                    ["Max Over Drawal", max_od_str],
                    ["Time of Max OD", max_od_time_str],
                    ["Frequency at Max OD", max_od_freq_str],
                    ["% Duration Over Drawal (Freq<49.9 & Dev>0)", over_drawal_pct_str],
                    ["% Duration Helping Grid (Freq<49.9 & Dev<0)", under_drawal_pct_str]
                ]
            else:
                helping_grid_pct_str = safe_format_pct(get_stat(r, 'helping_grid_pct'))
                under_inj_pct_str = safe_format_pct(get_stat(r, 'under_inj_pct'))
                
                data = [
                    ["Stat Name", "Value"],
                    ["% Duration Helping Grid (Freq<49.9 & Dev>0)", helping_grid_pct_str],
                    ["% Duration Under Injection (Freq<49.9 & Dev<0)", under_inj_pct_str]
                ]
                
            if event_type == "high":
                if r.get("is_state"):
                    data = [
                        ["Stat Name", "Value"],
                        ["Max Under Drawal", safe_format_mw(get_stat(r, "max_ud"))],
                        ["Time of Max UD", str(get_stat(r, "max_ud_time") or "-")],
                        ["Frequency at Max UD", safe_format_hz(get_stat(r, "max_ud_freq"))],
                        ["% Duration Over Drawal (Freq>50.05 & Dev>0)", safe_format_pct(get_stat(r, "over_drawal_pct"))],
                        ["% Duration Under Drawal (Freq>50.05 & Dev<0)", safe_format_pct(get_stat(r, "under_drawal_pct"))],
                    ]
                else:
                    data = [
                        ["Stat Name", "Value"],
                        ["% Duration Under Injection (Freq>50.05 & Dev<0)", safe_format_pct(get_stat(r, "under_inj_pct"))],
                        ["% Duration Over Injection (Freq>50.05 & Dev>0)", safe_format_pct(get_stat(r, "helping_grid_pct"))],
                    ]

            t = Table(data, colWidths=[280, 220])
            t.setStyle(TableStyle([
                ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#0F172A')),
                ('TEXTCOLOR', (0,0), (-1,0), colors.whitesmoke),
                ('ALIGN', (0,0), (-1,-1), 'LEFT'),
                ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
                ('FONTSIZE', (0,0), (-1,0), 8),
                ('BOTTOMPADDING', (0,0), (-1,0), 4),
                ('BACKGROUND', (0,1), (-1,-1), colors.HexColor('#F8FAFC')),
                ('GRID', (0,0), (-1,-1), 1, colors.HexColor('#CBD5E1')),
                ('FONTSIZE', (0,1), (-1,-1), 8),
            ]))
            story.append(Spacer(1, 8))
            story.append(t)
            
            if idx < len(rows) - 1:
                story.append(PageBreak())
                
        doc.build(story)
        buf.seek(0)
        return StreamingResponse(
            buf,
            media_type="application/pdf",
            headers={"Content-Disposition": "attachment; filename=deviation_compliance_report.pdf"}
        )
    except Exception as e:
        import traceback
        with open(r"d:\RTG-project\backend\error.log", "w") as f:
            f.write(traceback.format_exc())
        raise e

@router.post("/download-docx")
async def download_docx(payload: dict):
    intro_desc = payload.get("intro_desc", "")
    gen_desc = payload.get("gen_desc", "")
    state_desc = payload.get("state_desc", "")
    rows = payload.get("rows", [])
    event_type = normalize_event_type(payload.get("event_type") or (rows[0].get("event_type") if rows else None))
    state_rows = [r for r in rows if r.get("is_state")]
    gen_rows = [r for r in rows if not r.get("is_state")]
    include_annexure = bool(payload.get("include_annexure", True))
    base_font = export_font_size(payload, 10)
    frequency_plot_b64 = payload.get("frequency_plot_image")

    doc = Document()
    for section in doc.sections:
        section.orientation = WD_ORIENT.PORTRAIT
        section.top_margin = docx.shared.Inches(0.45)
        section.bottom_margin = docx.shared.Inches(0.45)
        section.left_margin = docx.shared.Inches(0.45)
        section.right_margin = docx.shared.Inches(0.45)

    title = doc.add_heading(payload.get("report_title") or "Power System Deviation Analysis Report", level=0)
    title.style.font.color.rgb = docx.shared.RGBColor(2, 39, 38)
    doc.add_paragraph(f"Report Date Range: {payload.get('start_time', '')} to {payload.get('end_time', '')}")
    doc.add_paragraph(f"Generated at: {datetime.now().strftime('%d-%m-%Y %H:%M')}")

    if payload.get("include_existing_sections", True):
        doc.add_heading("Executive Summary & General Notes", level=1)
        if intro_desc:
            doc.add_paragraph(intro_desc)

        doc.add_heading("State Drawal Compliance Details", level=1)
        if state_desc:
            doc.add_paragraph(state_desc)
        if state_rows:
            table = doc.add_table(rows=1, cols=6)
            table.style = 'Light Shading Accent 1'
            hdr_cells = table.rows[0].cells
            hdr_cells[0].text = 'State Name'
            hdr_cells[1].text = 'Max UD (MW)' if event_type == "high" else 'Max OD (MW)'
            hdr_cells[2].text = 'Time'
            hdr_cells[3].text = 'Freq'
            hdr_cells[4].text = '% Dev>0'
            hdr_cells[5].text = '% Dev<0'
            for r in state_rows:
                row_cells = table.add_row().cells
                row_cells[0].text = report_entity_label(r)
                row_cells[1].text = safe_format_mw(get_stat(r, 'max_ud') if event_type == "high" else get_stat(r, 'max_od'))
                row_cells[2].text = str((get_stat(r, 'max_ud_time') if event_type == "high" else get_stat(r, 'max_od_time')) or "-")
                row_cells[3].text = safe_format_hz(get_stat(r, 'max_ud_freq') if event_type == "high" else get_stat(r, 'max_od_freq'))
                row_cells[4].text = safe_format_pct(get_stat(r, 'over_drawal_pct'))
                row_cells[5].text = safe_format_pct(get_stat(r, 'under_drawal_pct'))
            if include_annexure:
                doc.add_paragraph("Annexure - 1 attached")

        doc.add_heading("Generator Scheduling Compliance Details", level=1)
        if gen_desc:
            doc.add_paragraph(gen_desc)
        if gen_rows:
            table = doc.add_table(rows=1, cols=3)
            table.style = 'Light Shading Accent 1'
            hdr_cells = table.rows[0].cells
            hdr_cells[0].text = 'Generator Name'
            hdr_cells[1].text = '% Dev<0'
            hdr_cells[2].text = '% Dev>0'
            for r in gen_rows:
                row_cells = table.add_row().cells
                row_cells[0].text = str(r.get("plant_name") or "")
                row_cells[1].text = safe_format_pct(get_stat(r, 'under_inj_pct'))
                row_cells[2].text = safe_format_pct(get_stat(r, 'helping_grid_pct'))
            if include_annexure:
                doc.add_paragraph("Annexure - 2 attached")

        if include_annexure:
            annexure_rows = [r for r in rows if r.get("plot_image") or r.get("capacity_plot_image")]
            if frequency_plot_b64:
                section = doc.add_section(WD_SECTION.NEW_PAGE)
                section.orientation = WD_ORIENT.LANDSCAPE
                section.page_width = docx.shared.Inches(11.69)
                section.page_height = docx.shared.Inches(8.27)
                section.top_margin = docx.shared.Inches(0.25)
                section.bottom_margin = docx.shared.Inches(0.25)
                section.left_margin = docx.shared.Inches(0.28)
                section.right_margin = docx.shared.Inches(0.28)
                section.header.is_linked_to_previous = False
                section.header.paragraphs[0].text = "Annexure: System Frequency"
                section.header.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
                doc.add_heading("System Frequency", level=1)
                try:
                    doc.add_picture(io.BytesIO(base64.b64decode(frequency_plot_b64)), width=docx.shared.Inches(9.2))
                except Exception as img_err:
                    print(f"Skipping invalid DOCX frequency plot image: {img_err}")
            if annexure_rows:
                for r in annexure_rows:
                    section = doc.add_section(WD_SECTION.NEW_PAGE)
                    section.orientation = WD_ORIENT.LANDSCAPE
                    section.page_width = docx.shared.Inches(11.69)
                    section.page_height = docx.shared.Inches(8.27)
                    section.top_margin = docx.shared.Inches(0.25)
                    section.bottom_margin = docx.shared.Inches(0.25)
                    section.left_margin = docx.shared.Inches(0.28)
                    section.right_margin = docx.shared.Inches(0.28)
                    section.header.is_linked_to_previous = False
                    entity_type = "State" if r.get("is_state") else "Generator"
                    annexure_no = "1" if r.get("is_state") else "2"
                    header_para = section.header.paragraphs[0]
                    header_para.text = f"Annexure {annexure_no}"
                    header_para.alignment = WD_ALIGN_PARAGRAPH.CENTER

                    doc.add_heading(f"{entity_type}: {report_entity_label(r)}", level=1)
                    for image_key in ["plot_image", "capacity_plot_image"]:
                        plot_b64 = r.get(image_key)
                        if not plot_b64:
                            continue
                        try:
                            doc.add_picture(io.BytesIO(base64.b64decode(plot_b64)), width=docx.shared.Inches(9.0))
                        except Exception as img_err:
                            print(f"Skipping invalid DOCX plot image for {r.get('plant_name')}: {img_err}")
                    append_docx_annexure_writeup_crms(doc, r)

    apply_docx_font_size(doc, base_font)
    from services.frequency_event_reporting import append_docx_supplements
    append_docx_supplements(doc, payload)
    buf = io.BytesIO()
    doc.save(buf)
    buf.seek(0)
    return StreamingResponse(
        buf,
        media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        headers={"Content-Disposition": "attachment; filename=deviation_compliance_report.docx"}
    )
    
    doc = Document()
    for section in doc.sections:
        section.top_margin = docx.shared.Inches(0.35)
        section.bottom_margin = docx.shared.Inches(0.35)
        section.left_margin = docx.shared.Inches(0.35)
        section.right_margin = docx.shared.Inches(0.35)
    
    title = doc.add_heading("Power System Deviation Analysis Report", level=0)
    title.style.font.color.rgb = docx.shared.RGBColor(2, 39, 38)
    
    doc.add_paragraph(f"Report Date Range: {payload.get('start_time', '')} to {payload.get('end_time', '')}")
    doc.add_paragraph(f"Generated at: {datetime.now().strftime('%d-%m-%Y %H:%M')}")
    
    if intro_desc:
        doc.add_heading("1. Executive Summary & General Notes", level=1)
        doc.add_paragraph(intro_desc)
            
    # State Section
    doc.add_heading("2. State Drawal Compliance Details", level=1)
    if state_desc:
        doc.add_paragraph(state_desc)
        
    if state_rows:
        table = doc.add_table(rows=1, cols=6)
        table.style = 'Light Shading Accent 1'
        hdr_cells = table.rows[0].cells
        hdr_cells[0].text = 'State Name'
        hdr_cells[1].text = 'Max UD (MW)' if event_type == "high" else 'Max OD (MW)'
        hdr_cells[2].text = 'Time of Max UD' if event_type == "high" else 'Time of Max OD'
        hdr_cells[3].text = 'Freq at Max UD' if event_type == "high" else 'Freq at Max OD'
        hdr_cells[4].text = '% Duration Over Drawal'
        hdr_cells[5].text = '% Duration Under Drawal' if event_type == "high" else '% Duration Helping Grid'
        
        for r in state_rows:
            row_cells = table.add_row().cells
            row_cells[0].text = str(r.get("plant_name"))
            
            max_od = get_stat(r, 'max_ud') if event_type == "high" else get_stat(r, 'max_od')
            max_od_time = get_stat(r, 'max_ud_time') if event_type == "high" else get_stat(r, 'max_od_time')
            max_od_freq = get_stat(r, 'max_ud_freq') if event_type == "high" else get_stat(r, 'max_od_freq')
            over_drawal = get_stat(r, 'over_drawal_pct')
            under_drawal = get_stat(r, 'under_drawal_pct')
            
            row_cells[1].text = safe_format_mw(max_od)
            row_cells[2].text = str(max_od_time or "—")
            row_cells[3].text = safe_format_hz(max_od_freq)
            row_cells[4].text = safe_format_pct(over_drawal)
            row_cells[5].text = safe_format_pct(under_drawal)
            
        doc.add_paragraph() # spacing
        for r in state_rows:
            doc.add_heading(f"State Drawal: {r.get('plant_name')}", level=2)
            
            plot_b64 = r.get("plot_image")
            if plot_b64:
                try:
                    plot_data = base64.b64decode(plot_b64)
                    plot_buf = io.BytesIO(plot_data)
                    doc.add_picture(plot_buf, width=docx.shared.Inches(7.6))
                except Exception as img_err:
                    print(f"Skipping invalid DOCX plot image for {r.get('plant_name')}: {img_err}")
            append_docx_chart_note(doc, r)
            append_docx_crms_messages(doc, r)
                
            doc.add_paragraph(f"Reason/Comments: {r.get('reason', 'None')}")

    # Generator Section
    doc.add_heading("3. Generator Scheduling Compliance Details", level=1)
    if gen_desc:
        doc.add_paragraph(gen_desc)

    if gen_rows:
        table = doc.add_table(rows=1, cols=3)
        table.style = 'Light Shading Accent 1'
        hdr_cells = table.rows[0].cells
        hdr_cells[0].text = 'Generator Name'
        hdr_cells[1].text = '% Duration Under Inj (Freq>50.05 & Dev<0)' if event_type == "high" else '% Duration Under Inj (Freq<49.9 & Dev<0)'
        hdr_cells[2].text = '% Duration Over Inj (Freq>50.05 & Dev>0)' if event_type == "high" else '% Duration Helping Grid (Freq<49.9 & Dev>0)'

        for r in gen_rows:
            row_cells = table.add_row().cells
            row_cells[0].text = str(r.get("plant_name"))
            under_inj = get_stat(r, 'under_inj_pct')
            helping_grid = get_stat(r, 'helping_grid_pct')
            row_cells[1].text = safe_format_pct(under_inj)
            row_cells[2].text = safe_format_pct(helping_grid)

        doc.add_paragraph()
        for r in gen_rows:
            doc.add_heading(f"Generator: {r.get('plant_name')}", level=2)

            plot_b64 = r.get("plot_image")
            if plot_b64:
                try:
                    plot_data = base64.b64decode(plot_b64)
                    plot_buf = io.BytesIO(plot_data)
                    doc.add_picture(plot_buf, width=docx.shared.Inches(7.6))
                except Exception as img_err:
                    print(f"Skipping invalid DOCX plot image for {r.get('plant_name')}: {img_err}")
            append_docx_chart_note(doc, r)
            append_docx_crms_messages(doc, r)

            capacity_plot_b64 = r.get("capacity_plot_image")
            if capacity_plot_b64:
                try:
                    plot_data = base64.b64decode(capacity_plot_b64)
                    plot_buf = io.BytesIO(plot_data)
                    doc.add_picture(plot_buf, width=docx.shared.Inches(7.6))
                except Exception as img_err:
                    print(f"Skipping invalid DOCX capacity plot image for {r.get('plant_name')}: {img_err}")

            doc.add_paragraph(f"Reason/Comments: {r.get('reason', 'None')}")
            
    buf = io.BytesIO()
    doc.save(buf)
    buf.seek(0)
    
    return StreamingResponse(
        buf,
        media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        headers={"Content-Disposition": "attachment; filename=deviation_compliance_report.docx"}
    )

# ──────────────────────────────────────────────────────────────
# BACKWARD COMPATIBILITY ENDPOINTS (KEEP EXISTING)
# ──────────────────────────────────────────────────────────────

@router.get("/report-data")
async def get_report_data(date: str = Query(..., description="YYYY-MM-DD")):
    db = MongoService()
    mapping = list(db.map_collection.find({}, {"_id": 0}))
    rtg_snap = db.rtg_dashboard_collection.find_one({}, sort=[("snapshot_time", -1)])
    rtg_by_id = {}
    if rtg_snap and "data" in rtg_snap:
        for p in rtg_snap["data"]:
            pid = p.get("plant_id", "")
            if pid:
                rtg_by_id[pid] = p

    psp_doc = db.psp_collection.find_one({"date": date}, {"_id": 0})
    wbes_schedule_by_acronym = {}
    wbes_dc_by_acronym = {}
    state_load_details = {}
    if psp_doc:
        net_schd = psp_doc.get("Net_schd_list", [])
        for item in net_schd:
            name = item.get("EnergyScheduleTypeName") or item.get("EnergyScheduleSubTypeName") or ""
            amounts = item.get("NetSchdAmount", [])
            total = sum(float(v or 0) for v in amounts)
            if name:
                wbes_schedule_by_acronym[normalize_wbes_identifier(name)] = total

        stoa = psp_doc.get("pspSTOADetails1", [])
        for item in stoa:
            acronym = item.get("UNIT_NAME") or item.get("UTILITY_NAME") or ""
            dc_val = float(item.get("DC", 0) or 0)
            if acronym:
                wbes_dc_by_acronym[normalize_wbes_identifier(acronym)] = dc_val

        load_list = psp_doc.get("pspstateloaddetailsER", [])
        for item in load_list:
            st_name = (item.get("STATE_NAME") or "").upper()
            if st_name:
                state_load_details[st_name] = {
                    "schedule": float(item.get("DRAWAL_SCHDULE", 0) or 0),
                    "dc": float(item.get("AVAILABILITY", 0) or 0)
                }
        if state_load_details:
            er_sched = sum(v["schedule"] for v in state_load_details.values())
            er_dc = sum(v["dc"] for v in state_load_details.values())
            state_load_details["ER"] = {"schedule": er_sched, "dc": er_dc}

    rows = []
    for m in mapping:
        plant_name     = format_report_plant_name(m)
        state          = m.get("state_name", "")
        fuel           = lookup_unit_fuel_name(db, m.get("plant_id", "")) or m.get("fuel_type", "")
        owner          = m.get("owner_name", "")
        capacity       = float(m.get("stage_installed_capacity") or m.get("installed_capacity") or 0)
        sched_src      = m.get("schedule_source", "RTG")
        dc_src         = m.get("dc_source", "RTG")
        wbes_key       = get_wbes_identifier(m)
        rtg_pid        = m.get("rtg_plant_id") or m.get("plant_id") or ""
        plant_id       = m.get("plant_id", "")
        stage_id       = m.get("stage_id") or m.get("STAGE_ID", "")
        stage_name     = m.get("stage_name") or m.get("STAGE_NAME", "")
        scada_key      = m.get("scada_key", "")
        scada_header   = m.get("scada_header", "")
        scada_schedule_key = m.get("scada_schedule_key", "")
        scada_schedule_header = m.get("scada_schedule_header", "")
        scada_dc_key = m.get("scada_dc_key", "")
        scada_dc_header = m.get("scada_dc_header", "")
        is_state_row   = m.get("is_state", False)

        schedule = 0.0
        dc       = 0.0

        if is_state_row:
            if plant_id == "SYSTEM_FREQUENCY":
                schedule = 50.0
                dc       = 50.0
            else:
                st_lookup_key = plant_name.upper()
                if "WEST BENGAL" in st_lookup_key:
                    st_lookup_key = "WEST BENGAL"
                elif "EASTERN REGION" in st_lookup_key or "ER" in st_lookup_key:
                    st_lookup_key = "ER"
                details = state_load_details.get(st_lookup_key, {"schedule": 0.0, "dc": 0.0})
                if sched_src == "WBES" and wbes_key:
                    schedule = wbes_schedule_by_acronym.get(wbes_key, details["schedule"])
                elif sched_src != "Manual":
                    schedule = details["schedule"]
                if dc_src == "WBES" and wbes_key:
                    dc = wbes_dc_by_acronym.get(wbes_key, details["dc"])
                elif dc_src != "Manual":
                    dc = details["dc"]
        else:
            if sched_src == "RTG" or dc_src == "RTG":
                rtg = rtg_by_id.get(rtg_pid) or rtg_by_id.get(plant_id) or {}
                if sched_src == "RTG":
                    schedule = float(rtg.get("schedule", 0) or 0)
                if dc_src == "RTG":
                    dc = float(rtg.get("dc", 0) or 0)
            if sched_src == "WBES" and wbes_key:
                schedule = wbes_schedule_by_acronym.get(wbes_key, schedule)
            if dc_src == "WBES" and wbes_key:
                dc = wbes_dc_by_acronym.get(wbes_key, dc)

        rows.append({
            "plant_id":     plant_id,
            "stage_id":     stage_id,
            "stage_name":   stage_name,
            "plant_name":   plant_name,
            "state":        state,
            "state_name":   state,
            "fuel":         fuel,
            "owner":        owner,
            "capacity":     capacity,
            "schedule":     schedule,
            "dc":           dc,
            "actual":       None,
            "deviation":    None,
            "pct_dc":       None,
            "reason":       "",
            "scada_key":    scada_key,
            "scada_header": scada_header,
            "scada_schedule_key": scada_schedule_key,
            "scada_schedule_header": scada_schedule_header,
            "scada_dc_key": scada_dc_key,
            "scada_dc_header": scada_dc_header,
            "sched_src":    sched_src,
            "dc_src":       dc_src,
            "is_state":     is_state_row,
            "is_frequency": m.get("is_frequency", False)
        })

    return {
        "success":  True,
        "date":     date,
        "rows":     rows,
        "wbes_loaded": psp_doc is not None,
        "rtg_loaded":  len(rtg_by_id) > 0,
    }

@router.post("/upload-scada")
async def upload_scada(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        wb = openpyxl.load_workbook(io.BytesIO(contents), read_only=True, data_only=True)
        ws = wb.active

        rows = list(ws.iter_rows(values_only=True))
        if len(rows) < 2:
            return {"success": False, "error": "File has no data rows"}

        headers = [str(h).strip() if h is not None else "" for h in rows[0]]

        col_data = {h: [] for h in headers if h}
        for row in rows[1:]:
            for idx, h in enumerate(headers):
                if h and idx < len(row):
                    v = row[idx]
                    if v is not None:
                        try:
                            col_data[h].append(float(v))
                        except (ValueError, TypeError):
                            pass

        result = {}
        for h, vals in col_data.items():
            if vals:
                result[h] = {
                    "latest": vals[-1],
                    "average": round(sum(vals) / len(vals), 2),
                    "total": round(sum(vals), 2),
                    "count": len(vals),
                    "all": vals
                }

        raw_rows = []
        for row in rows[1:]:
            raw_rows.append({
                headers[i]: row[i]
                for i in range(len(headers))
                if headers[i]
            })

        return {
            "success":  True,
            "headers":  [h for h in headers if h],
            "columns":  result,
            "raw_rows": raw_rows[:96],
        }

    except Exception as e:
        return {"success": False, "error": str(e)}

@router.post("/export-excel")
async def export_excel(payload: dict):
    date  = payload.get("date", "")
    rows  = payload.get("rows", [])
    title = f"Frequency Report — {date}"

    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "Frequency Report"

    HDR_FILL = PatternFill("solid", fgColor="022726")
    HDR_FONT = Font(color="FFFFFF", bold=True, size=10)
    ALT_FILL = PatternFill("solid", fgColor="F0FDF4")
    TITLE_FONT = Font(bold=True, size=13, color="022726")
    center = Alignment(horizontal="center", vertical="center")
    thin = Border(
        left=Side(style="thin", color="CCCCCC"),
        right=Side(style="thin", color="CCCCCC"),
        top=Side(style="thin", color="CCCCCC"),
        bottom=Side(style="thin", color="CCCCCC"),
    )

    ws.merge_cells("A1:K1")
    ws["A1"] = title
    ws["A1"].font = TITLE_FONT
    ws["A1"].alignment = center
    ws.row_dimensions[1].height = 30

    curr_row = 3

    freq_row = next((r for r in rows if r.get("is_frequency")), None)
    if freq_row:
        ws.cell(row=curr_row, column=1, value="SYSTEM FREQUENCY").font = Font(bold=True, size=11, color="022726")
        ws.cell(row=curr_row, column=2, value="Target: 50.00 Hz")
        actual_val = freq_row.get("actual")
        if actual_val is not None:
            ws.cell(row=curr_row, column=3, value=f"Actual: {actual_val:.2f} Hz")
            dev_val = actual_val - 50.0
            ws.cell(row=curr_row, column=4, value=f"Deviation: {dev_val:+.2f} Hz").font = Font(
                bold=True, color="FF0000" if abs(dev_val) >= 0.05 else "166534"
            )
        else:
            ws.cell(row=curr_row, column=3, value="Actual: —")
            ws.cell(row=curr_row, column=4, value="Deviation: —")
        curr_row += 2

    states = [r for r in rows if r.get("is_state") and not r.get("is_frequency")]
    if states:
        ws.cell(row=curr_row, column=1, value="STATE COMPLIANCE DETAILS").font = Font(bold=True, size=11, color="022726")
        curr_row += 1
        
        STATE_HEADERS = [
            "State/Region Name", "Sch.Source", "DC Source", "DC (MU)", "Sched (MU)", "Actual (MU)", "Deviation (MU)", "% DC", "Reason"
        ]
        for ci, h in enumerate(STATE_HEADERS, start=1):
            cell = ws.cell(row=curr_row, column=ci, value=h)
            cell.fill = HDR_FILL
            cell.font = HDR_FONT
            cell.alignment = center
            cell.border = thin
        ws.row_dimensions[curr_row].height = 24
        curr_row += 1
        
        for ri, r in enumerate(states):
            actual = r.get("actual")
            schedule = r.get("schedule") or 0.0
            dc = r.get("dc") or 0.0
            deviation = (actual - schedule) if actual is not None else None
            pct_dc = (actual / dc * 100) if (actual is not None and dc) else None
            
            vals = [
                r.get("plant_name", ""),
                r.get("sched_src", ""),
                r.get("dc_src", ""),
                round(dc, 2),
                round(schedule, 2),
                round(actual, 2) if actual is not None else "",
                round(deviation, 2) if deviation is not None else "",
                f"{pct_dc:.1f}%" if pct_dc is not None else "",
                r.get("reason", "")
            ]
            
            fill = ALT_FILL if ri % 2 == 0 else PatternFill()
            for ci, val in enumerate(vals, start=1):
                cell = ws.cell(row=curr_row, column=ci, value=val)
                cell.alignment = Alignment(vertical="center", horizontal="right" if ci in [4,5,6,7,8] else ("center" if ci in [2,3] else "left"))
                cell.border = thin
                if fill.fgColor.rgb != "00000000":
                    cell.fill = fill
                if ci == 7 and isinstance(val, float):
                    cell.font = Font(color="FF0000" if val < 0 else "166534", bold=True)
            curr_row += 1
        curr_row += 2

    plants = [r for r in rows if not r.get("is_state")]
    if plants:
        ws.cell(row=curr_row, column=1, value="PLANT COMPLIANCE DETAILS").font = Font(bold=True, size=11, color="022726")
        curr_row += 1
        
        PLANT_HEADERS = [
            "Plant Name", "State", "Fuel", "Owner", "Capacity (MW)", "DC (MW)", "Sched (MW)", "Actual (MW)", "Deviation (MW)", "% DC", "Reason"
        ]
        for ci, h in enumerate(PLANT_HEADERS, start=1):
            cell = ws.cell(row=curr_row, column=ci, value=h)
            cell.fill = HDR_FILL
            cell.font = HDR_FONT
            cell.alignment = center
            cell.border = thin
        ws.row_dimensions[curr_row].height = 24
        curr_row += 1
        
        total_capacity = total_dc = total_sched = total_actual = total_dev = 0.0
        
        for ri, r in enumerate(plants):
            actual = r.get("actual")
            schedule = r.get("schedule") or 0.0
            dc = r.get("dc") or 0.0
            deviation = (actual - schedule) if actual is not None else None
            pct_dc = (actual / dc * 100) if (actual is not None and dc) else None
            
            vals = [
                r.get("plant_name", ""),
                r.get("state", ""),
                r.get("fuel", ""),
                r.get("owner", ""),
                r.get("capacity") or 0,
                round(dc, 2),
                round(schedule, 2),
                round(actual, 2) if actual is not None else "",
                round(deviation, 2) if deviation is not None else "",
                f"{pct_dc:.1f}%" if pct_dc is not None else "",
                r.get("reason", "")
            ]
            
            fill = ALT_FILL if ri % 2 == 0 else PatternFill()
            for ci, val in enumerate(vals, start=1):
                cell = ws.cell(row=curr_row, column=ci, value=val)
                cell.alignment = Alignment(vertical="center", horizontal="right" if ci in [5,6,7,8,9,10] else "left")
                cell.border = thin
                if fill.fgColor.rgb != "00000000":
                    cell.fill = fill
                if ci == 9 and isinstance(val, float):
                    cell.font = Font(color="FF0000" if val < 0 else "166534", bold=True)
            
            total_capacity += r.get("capacity") or 0
            total_dc += dc
            total_sched += schedule
            if actual is not None:
                total_actual += actual
                if deviation is not None:
                    total_dev += deviation
            curr_row += 1
            
        ws.cell(row=curr_row, column=1, value="TOTAL").font = Font(bold=True)
        for ci, val in enumerate([
            "", "", "", total_capacity, total_dc,
            total_sched, total_actual, total_dev, "", ""
        ], start=2):
            cell = ws.cell(row=curr_row, column=ci, value=round(val, 2) if isinstance(val, float) else val)
            cell.font = Font(bold=True)
            cell.fill = PatternFill("solid", fgColor="D1FAE5")
            cell.alignment = Alignment(horizontal="right")
            cell.border = thin

    for col in ws.columns:
        max_len = max(len(str(cell.value or '')) for cell in col)
        col_letter = get_column_letter(col[0].column)
        ws.column_dimensions[col_letter].width = max(max_len + 3, 11)

    ws.freeze_panes = "B3"

    buf = io.BytesIO()
    wb.save(buf)
    buf.seek(0)

    filename = f"frequency_report_{date}.xlsx"
    return StreamingResponse(
        buf,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )

def get_date_formats(date_str: str):
    if "-" in date_str:
        parts = date_str.split("-")
        if len(parts[0]) == 4: # YYYY-MM-DD
            return f"{parts[2]}-{parts[1]}-{parts[0]}", date_str
        elif len(parts[0]) == 2: # DD-MM-YYYY
            return date_str, f"{parts[2]}-{parts[1]}-{parts[0]}"
    return date_str, date_str

class RawDataSavePayload(BaseModel):
    plant_id: str
    date: str
    wbes_name: Optional[str] = ""
    wbes_schedule: Optional[List[float]] = None
    wbes_dc: Optional[List[float]] = None
    rtg_schedule: Optional[List[float]] = None
    rtg_dc: Optional[List[float]] = None
    actual: Optional[List[float]] = None
    scada_file_actual: Optional[List[float]] = None
    scada_file_schedule: Optional[List[float]] = None
    scada_file_dc: Optional[List[float]] = None
    
    # Old fields for backward compatibility
    source: Optional[str] = ""
    schedule: Optional[List[float]] = None
    dc: Optional[List[float]] = None

class FrequencyEventPayload(BaseModel):
    name: str
    start_time: str
    end_time: str
    event_type: Optional[str] = "low"
    notes: Optional[str] = ""
    report_notes: Optional[dict] = None
    details: Optional[List[dict]] = None
    data_points: Optional[List[dict]] = None


class FrequencyEventStackPayload(BaseModel):
    event_ids: List[str]
    state: Optional[str] = None
    states: Optional[List[str]] = None

@router.get("/raw-data")
def get_raw_data(plant_id: str, date: str, source: Optional[str] = "", wbes_name: Optional[str] = ""):
    db = MongoService()
    try:
        dd_mm_yyyy, yyyy_mm_dd = get_date_formats(date)
        acr = wbes_name or plant_id

        raw_doc = get_event_raw_data(db, yyyy_mm_dd, plant_id=plant_id, wbes_name=acr)

        legacy_wbes = db.db["wbes_schedule_raw"].find_one({"date": dd_mm_yyyy, "acronym": acr})
        legacy_rtg = db.db["rtg_schedule_raw"].find_one({"date": yyyy_mm_dd, "plant_id": plant_id})
        legacy_scada = db.db["rtg_scada_raw"].find_one({"date": yyyy_mm_dd, "plant_id": plant_id})

        wbes_schedule = get_source_series(raw_doc, "wbes", "schedule")
        wbes_dc = get_source_series(raw_doc, "wbes", "dc")
        rtg_schedule = get_source_series(raw_doc, "rtg", "schedule")
        rtg_dc = get_source_series(raw_doc, "rtg", "dc")
        actual = get_source_series(raw_doc, "scada", "actual")
        scada_file_actual = get_source_series(raw_doc, "scada_file", "actual")
        scada_file_schedule = get_source_series(raw_doc, "scada_file", "schedule")
        scada_file_dc = get_source_series(raw_doc, "scada_file", "dc")

        wbes_schedule = wbes_schedule if wbes_schedule is not None else normalize_series((legacy_wbes or {}).get("schedule"))
        wbes_dc = wbes_dc if wbes_dc is not None else normalize_series((legacy_wbes or {}).get("dc"))
        rtg_schedule = rtg_schedule if rtg_schedule is not None else normalize_series((legacy_rtg or {}).get("schedule"))
        rtg_dc = rtg_dc if rtg_dc is not None else normalize_series((legacy_rtg or {}).get("dc"))
        actual = actual if actual is not None else normalize_series((legacy_scada or {}).get("actual"))
        
        # Backwards compatible schedule and dc
        schedule = wbes_schedule if source == "WBES" else rtg_schedule
        dc = wbes_dc if source == "WBES" else rtg_dc
        
        return {
            "success": True,
            "wbes_schedule": wbes_schedule,
            "wbes_dc": wbes_dc,
            "rtg_schedule": rtg_schedule,
            "rtg_dc": rtg_dc,
            "actual": actual,
            "scada_file_actual": scada_file_actual if scada_file_actual is not None else [0.0] * 96,
            "scada_file_schedule": scada_file_schedule if scada_file_schedule is not None else [0.0] * 96,
            "scada_file_dc": scada_file_dc if scada_file_dc is not None else [0.0] * 96,
            "schedule": schedule,
            "dc": dc
        }
    except Exception as e:
        return {"success": False, "error": str(e)}

@router.post("/raw-data")
def save_raw_data(payload: RawDataSavePayload):
    db = MongoService()
    try:
        dd_mm_yyyy, yyyy_mm_dd = get_date_formats(payload.date)
        acr = payload.wbes_name or payload.plant_id
        
        # Determine values to save (supporting both new lists and old list fallbacks)
        wbes_schedule = payload.wbes_schedule if payload.wbes_schedule is not None else (payload.schedule if payload.source == "WBES" else None)
        wbes_dc = payload.wbes_dc if payload.wbes_dc is not None else (payload.dc if payload.source == "WBES" else None)
        
        rtg_schedule = payload.rtg_schedule if payload.rtg_schedule is not None else (payload.schedule if payload.source != "WBES" else None)
        rtg_dc = payload.rtg_dc if payload.rtg_dc is not None else (payload.dc if payload.source != "WBES" else None)
        
        set_fields = {}
        if wbes_schedule is not None or wbes_dc is not None:
            if wbes_schedule is not None:
                set_fields["sources.wbes.schedule"] = normalize_series(wbes_schedule)
            if wbes_dc is not None:
                set_fields["sources.wbes.dc"] = normalize_series(wbes_dc)
            set_fields["sources.wbes.edited_at"] = datetime.utcnow().isoformat()
            
        if rtg_schedule is not None or rtg_dc is not None:
            if rtg_schedule is not None:
                set_fields["sources.rtg.schedule"] = normalize_series(rtg_schedule)
            if rtg_dc is not None:
                set_fields["sources.rtg.dc"] = normalize_series(rtg_dc)
            set_fields["sources.rtg.edited_at"] = datetime.utcnow().isoformat()
            
        if payload.actual is not None:
            set_fields["sources.scada.actual"] = normalize_series(payload.actual)
            set_fields["sources.scada.edited_at"] = datetime.utcnow().isoformat()

        if (
            payload.scada_file_actual is not None
            or payload.scada_file_schedule is not None
            or payload.scada_file_dc is not None
        ):
            if payload.scada_file_actual is not None:
                set_fields["sources.scada_file.actual"] = normalize_series(payload.scada_file_actual)
            if payload.scada_file_schedule is not None:
                set_fields["sources.scada_file.schedule"] = normalize_series(payload.scada_file_schedule)
            if payload.scada_file_dc is not None:
                set_fields["sources.scada_file.dc"] = normalize_series(payload.scada_file_dc)
            set_fields["sources.scada_file.edited_at"] = datetime.utcnow().isoformat()

        merge_event_raw_data(
            db,
            yyyy_mm_dd,
            plant_id=payload.plant_id,
            wbes_name=acr,
            set_fields=set_fields,
        )
            
        return {
            "success": True,
            "message": f"Raw data updated in {RAW_DATA_COLLECTION} successfully",
            "collection": RAW_DATA_COLLECTION
        }
    except Exception as e:
        return {"success": False, "error": str(e)}

@router.get("/available-dates")
def get_available_dates():
    try:
        db = MongoService()
        dates = db.db[RAW_DATA_COLLECTION].distinct("date")
        # filter out empty or null dates and sort descending
        valid_dates = sorted([d for d in dates if d], reverse=True)
        events = list(db.db[EVENT_COLLECTION].find({}, {"_id": 0, "data_points": 0}).sort("start_time", -1))
        return {"success": True, "dates": valid_dates, "events": events}
    except Exception as e:
        return {"success": False, "error": str(e)}

@router.get("/events")
def list_frequency_events():
    try:
        db = MongoService()
        events = list(db.db[EVENT_COLLECTION].find({}, {"_id": 0, "data_points": 0}).sort("start_time", -1))
        return {"success": True, "events": events}
    except Exception as e:
        return {"success": False, "error": str(e)}


@router.post("/events/stacked-comparison")
def stacked_frequency_event_comparison(payload: FrequencyEventStackPayload):
    event_ids = list(dict.fromkeys(str(value or "").strip() for value in payload.event_ids if str(value or "").strip()))
    if not 1 <= len(event_ids) <= 10:
        raise HTTPException(400, "Select between 1 and 10 saved frequency events.")
    requested_states = list(dict.fromkeys(
        str(value or "").strip()
        for value in ((payload.states or []) + ([payload.state] if payload.state else []))
        if str(value or "").strip()
    ))
    if not requested_states:
        raise HTTPException(400, "Select at least one state for the stacked comparison.")
    db = MongoService()
    output = []
    missing = []
    for event_id in event_ids:
        event = db.db[EVENT_COLLECTION].find_one({"event_id": event_id}, {"_id": 0})
        if not event:
            missing.append({"event_id": event_id, "reason": "Event not found"})
            continue
        for state_name in requested_states:
            requested_state = _normalized_header(state_name)
            matching_point = None
            for point in event.get("data_points") or []:
                if str(point.get("type") or "").strip().lower() != "state":
                    continue
                point_name = _normalized_header(point.get("state") or point.get("state_name") or point.get("plant_name"))
                aliases = {point_name, point_name.replace(" ", "")}
                if requested_state in aliases or requested_state.replace(" ", "") in aliases:
                    matching_point = point
                    break
            if not matching_point:
                missing.append({"event_id": event_id, "event_name": event.get("name"), "state": state_name, "reason": f"{state_name} state row not saved"})
                continue
            series = dict(matching_point.get("series") or {})
            timestamps = series.get("timestamps") or []
            generation_sources = []
            missing_headers = []
            categories = series.get("generation_categories") or {}
            if not categories:
                categories, generation_sources, missing_headers = load_state_generation_series(timestamps, state_name)
            if requested_state.replace(" ", "") in {"WESTBENGAL", "WB"} and not series.get("purulia_psp_net"):
                series["purulia_psp_net"] = categories.get("Purulia PSP Net (G + P)") or []
            output.append({
                "event_id": event_id,
                "event_name": event.get("name") or event_id,
                "event_type": normalize_event_type(event.get("event_type")),
                "start_time": event.get("start_time"),
                "end_time": event.get("end_time"),
                "state": state_name,
                "crms_messages": matching_point.get("crms_messages") or [],
                "crms_message_count": len(matching_point.get("crms_messages") or []),
                "transmission_line_events": matching_point.get("transmission_line_events") or [],
                "transmission_line_event_count": len(matching_point.get("transmission_line_events") or []),
                "statistics": (matching_point.get("summary") or {}).get("statistics") or matching_point.get("statistics") or {},
                "series": {
                    "timestamps": timestamps,
                    "frequency": series.get("frequency") or [],
                    "deviation": series.get("deviation") or [],
                    "purulia_psp_net": series.get("purulia_psp_net") or [],
                    "generation_categories": categories,
                },
                "purulia_psp_source_files": generation_sources or matching_point.get("purulia_psp_source_files") or [],
                "generation_comparison_missing_headers": missing_headers,
            })
    if not output:
        raise HTTPException(404, "No saved event contains any selected state record.")
    return {"success": True, "state": requested_states[0], "states": requested_states, "events": output, "missing": missing}


class FrequencySavedReportPayload(BaseModel):
    event_ids: List[str]
    format: str = "xlsx"
    consolidated: bool = False
    include_existing_sections: bool = True
    include_chronology: bool = True
    include_entity_performance: bool = True
    performance_groups: List[str] = ["State", "ISGS", "IPP"]
    refresh: bool = False
    include_threshold_performance: bool = False
    operation_report: bool = False
    operation_sections: List[str] = ['summary', 'states', 'generators', 'actions', 'defence', 'annexure_states', 'annexure_generators']
    executive_summary: str = ''
    action_summary: str = ''
    chart_event_id: Optional[str] = None
    chart_revision: Optional[str] = None
    operation_charts: List[dict] = []
    operation_entity_ids: Optional[List[str]] = None
    operation_chart_kinds: Optional[List[str]] = None
    operation_section_notes: dict[str, str] = {}


async def _saved_report_events(payload):
    from services.frequency_event_reporting import saved_event_analysis
    ids = list(dict.fromkeys(value.strip() for value in payload.event_ids if value.strip()))
    if not ids or len(ids) > 100:
        raise HTTPException(400, "Select between 1 and 100 saved instances.")
    db = MongoService()
    output, documents = [], []
    for event_id in ids:
        try:
            result, document = await saved_event_analysis(db, event_id, refresh=payload.refresh, include_physical=payload.operation_report and 'actions' in payload.operation_sections)
        except ValueError as exc:
            raise HTTPException(400, str(exc)) from exc
        output.append(result)
        documents.append(document)
    return db, output, documents


@router.post("/events/report-analysis")
async def analyse_saved_frequency_events(payload: FrequencySavedReportPayload, user=Depends(get_authenticated_user)):
    _, events, _ = await _saved_report_events(payload)
    return {"success": True, "events": events}


@router.post("/events/report-export")
async def export_saved_frequency_events(payload: FrequencySavedReportPayload, user=Depends(get_authenticated_user)):
    if payload.operation_report:
        from services.low_frequency_operation_report import render, SECTIONS
        from services.frequency_event_reporting import event_period, event_entities, point_samples, GROUPS
        import logging
        if payload.consolidated or len(set(payload.event_ids)) != 1 or payload.format not in {'html', 'docx', 'pdf'}:
            raise HTTPException(400, 'Select one low-frequency event per operation report.')
        if not payload.operation_sections or any(section not in SECTIONS for section in payload.operation_sections):
            raise HTTPException(400, 'Select valid report sections.')
        db, events, documents = await _saved_report_events(payload)
        event = events[0]
        if event['event_type'] != 'low':
            raise HTTPException(400, 'Operation reports require a low-frequency event.')
        options = payload.model_dump() if hasattr(payload, 'model_dump') else payload.dict()
        if not payload.operation_charts and payload.chart_event_id is None:
            start, end = event_period(documents[0])
            result, error = build_saved_event_response(db, event['event_id'], [], start, end, include_generation_comparison=False, saved_document=documents[0], refresh_capacity=False)
            if error:
                logging.getLogger(__name__).error('Operation report source failed: %s', error)
                raise HTTPException(400, 'Event report data is unavailable.')
            entities = event_entities(db, documents[0])
            rows = []
            for row in result['rows']:
                entity = next((item for item in entities if str(item['point'].get('plant_id')) == str(row['plant_id']) and str(item['point'].get('stage_id') or item['point'].get('STAGE_ID') or '') == str(row.get('stage_id') or '')), None)
                if entity:
                    utility = str(entity['mapping'].get('utility_type') or entity['mapping'].get('type') or '').upper().replace(' ', '_')
                    row.update(entity_id=entity['entity_id'], is_state=entity['group']=='State', plant_name=entity['display_name'], type=entity['group'] or ('State Gen' if utility.startswith('STATE') else 'Other Generator'))
                    row['annexure_thresholds'] = ((event.get('threshold_analysis') or {}).get('annexure_performance', {}).get(entity['entity_id']) or {}).get('thresholds', {})
                    if entity['group'] in GROUPS:
                        row['crms_messages'] = [{'timestamp': message['timestamp'], 'message_no': message.get('message_no'), 'remarks': message.get('message_details'), 'category': message.get('message_categories') or [message.get('message_type')]} for message in event['chronology'] if message.get('entity_id') == entity['entity_id']]
                    rows.append(row)
            frequency_point = next((point for point in documents[0].get('data_points', []) if point.get('is_frequency') or str(point.get('plant_id')) == 'SYSTEM_FREQUENCY'), None)
            if frequency_point:
                samples = point_samples(frequency_point, start, end)
                rows.append({'plant_id': 'SYSTEM_FREQUENCY', 'plant_name': 'System Frequency', 'is_frequency': True, 'event_type': 'low',
                             'series': {'timestamps': [stamp.isoformat() for stamp, _, _ in samples], 'frequency': [value for _, value, _ in samples]}})
            from services.low_frequency_operation_report import event_title
            return {'success': True, 'capture_required': True, 'rows': rows, 'chart_revision': str(documents[0].get('updated_at') or ''), 'context': {'title': event_title(event), 'start_time': event['start_time'], 'end_time': event['end_time'], 'event_type': 'low'}}
        if payload.chart_event_id != event['event_id']:
            raise HTTPException(400, 'Chart capture does not match this event.')
        if payload.chart_revision != str(documents[0].get('updated_at') or ''):
            raise HTTPException(409, 'Event data changed. Please capture the report again.')
        try:
            from PIL import Image as PILImage
            if len(payload.operation_charts) > 500:
                raise ValueError('Too many chart images')
            allowed = {entity['entity_id']: entity['group'] for entity in event.get('report_entities', [])}
            if payload.operation_entity_ids is not None and set(payload.operation_entity_ids)-set(allowed):
                raise ValueError('Selected entity does not belong to this event')
            for chart in payload.operation_charts:
                if chart.get('event_id') != event['event_id'] or not isinstance(chart.get('title'), str) or len(chart['title']) > 1000:
                    raise ValueError('Invalid chart identity')
                if chart.get('kind') != 'System Frequency' and (chart.get('entity_id') not in allowed or (allowed[chart['entity_id']] == 'State') != bool(chart.get('is_state'))):
                    raise ValueError('Chart entity does not belong to this event')
                encoded = chart.get('image', '')
                if len(encoded) > 16_000_000:
                    raise ValueError('Chart image too large')
                raw = base64.b64decode(encoded, validate=True)
                with PILImage.open(io.BytesIO(raw)) as image:
                    if image.format != 'PNG' or image.width * image.height > 20_000_000:
                        raise ValueError('Invalid chart image')
                    image.verify()
            import asyncio
            selected_charts = [chart for chart in payload.operation_charts if (payload.operation_chart_kinds is None or chart.get('kind') in payload.operation_chart_kinds) and (chart.get('kind') == 'System Frequency' or payload.operation_entity_ids is None or chart.get('entity_id') in payload.operation_entity_ids)]
            output = await asyncio.to_thread(render, event, options, selected_charts, payload.format)
        except Exception:
            logging.getLogger(__name__).exception('Low frequency operation report export failed')
            raise HTTPException(400, 'The report could not be generated. Please retry chart capture.')
        if payload.format == 'html':
            return {'success': True, 'html': output}
        media = 'application/pdf' if payload.format == 'pdf' else 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        return StreamingResponse(output, media_type=media, headers={'Content-Disposition': f'attachment; filename="low_frequency_operation_report.{payload.format}"'})
    from services.frequency_event_reporting import GROUPS, event_period, supplements_excel, supplements_html
    if payload.format not in {"xlsx", "docx", "pdf", "html"}:
        raise HTTPException(400, "Unsupported report format.")
    if payload.consolidated and payload.format not in {"xlsx", "docx"}:
        raise HTTPException(400, "Consolidated supplements support Excel and Word.")
    if not payload.consolidated and len(set(payload.event_ids)) != 1:
        raise HTTPException(400, "Each full event report must contain exactly one saved instance.")
    if any(group not in GROUPS for group in payload.performance_groups):
        raise HTTPException(400, "Performance groups must be State, ISGS or IPP.")
    if payload.include_entity_performance and not payload.performance_groups:
        raise HTTPException(400, "Select at least one performance group.")
    if not (payload.include_chronology or payload.include_entity_performance or (payload.include_existing_sections and not payload.consolidated)):
        raise HTTPException(400, "Select at least one report section.")
    db, events, documents = await _saved_report_events(payload)
    options = payload.model_dump() if hasattr(payload, "model_dump") else payload.dict()
    options["include_existing_sections"] = payload.include_existing_sections and not payload.consolidated
    options["supplemental_events"] = events
    options["start_time"] = min(event["start_time"] for event in events)
    options["end_time"] = max(event["end_time"] for event in events)
    options["report_title"] = "Consolidated Frequency Event Analysis" if payload.consolidated else events[0]["event_name"]
    options["include_annexure"] = False
    options["rows"] = []
    if options["include_existing_sections"] and payload.format != "xlsx":
        start, end = event_period(documents[0])
        result, error = build_saved_event_response(db, documents[0]["event_id"], [], start, end, include_generation_comparison=False)
        if error:
            raise HTTPException(400, error)
        options["rows"] = result["rows"]
        notes = documents[0].get("report_notes") or {}
        options.update({"intro_desc": notes.get("executive_summary", ""), "state_desc": "\n\n".join(filter(None, [notes.get("state_drawal_compliance", ""), notes.get("state_observation", "")])), "gen_desc": "\n\n".join(filter(None, [notes.get("generator_scheduling_compliance", ""), notes.get("generator_observation", "")])), "event_type": documents[0].get("event_type", "low")})
    if payload.format == "xlsx":
        try:
            buffer = supplements_excel(events, options)
        except ValueError as exc:
            raise HTTPException(400, str(exc)) from exc
        return StreamingResponse(buffer, media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", headers={"Content-Disposition": 'attachment; filename="frequency_event_analysis.xlsx"'})
    if payload.format == "html":
        # Return series only for the explicitly requested existing interactive
        # HTML template; overview tables never carry these large arrays.
        return {"success": True, "context": {"title": events[0]["event_name"], "start_time": options["start_time"], "end_time": options["end_time"], "event_type": events[0]["event_type"]}, "rows": options["rows"], "supplemental_html": supplements_html(events, options), "include_existing_sections": options["include_existing_sections"]}
    if payload.format == "pdf":
        return await download_pdf(options)
    return await download_docx(options)

@router.post("/events")
def save_frequency_event(payload: FrequencyEventPayload):
    return persist_frequency_event(payload)


def persist_frequency_event(payload: FrequencyEventPayload, db=None, precise=False):
    try:
        start_dt = datetime.fromisoformat(payload.start_time.replace("Z", ""))
        end_dt = datetime.fromisoformat(payload.end_time.replace("Z", ""))
        if end_dt < start_dt:
            return {"success": False, "error": "Event end time cannot be before start time."}

        db = db or MongoService()
        date_span = get_unique_date_strings(start_dt, end_dt)
        event_id = str(uuid.uuid4())
        event_type = normalize_event_type(payload.event_type)
        name = frequency_event_name(event_type, start_dt, end_dt, with_seconds=precise and bool(start_dt.second or end_dt.second))
        doc = {
            "event_id": event_id,
            "name": name,
            "event_type": event_type,
            "start_time": start_dt.isoformat(timespec="seconds" if precise else "minutes"),
            "end_time": end_dt.isoformat(timespec="seconds" if precise else "minutes"),
            "dates": date_span,
            "duration_minutes": (end_dt - start_dt).total_seconds() / 60 if precise else int((end_dt - start_dt).total_seconds() // 60) + 1,
            "notes": payload.notes or "",
            "report_notes": payload.report_notes or {},
            "details": payload.details or [],
            "data_points": payload.data_points or [],
            "single_event_record": True,
            "updated_at": datetime.utcnow().isoformat(),
        }
        update_fields = dict(doc)
        insert_fields = {"created_at": datetime.utcnow().isoformat()}
        if precise:
            update_fields.pop("event_id", None)
            insert_fields["event_id"] = event_id
        db.db[EVENT_COLLECTION].update_one(
            {
                "name": name,
                "start_time": doc["start_time"],
                "end_time": doc["end_time"],
            },
            {
                "$set": update_fields,
                "$setOnInsert": insert_fields,
            },
            upsert=True,
        )
        saved = db.db[EVENT_COLLECTION].find_one(
            {"name": name, "start_time": doc["start_time"], "end_time": doc["end_time"]},
            {"_id": 0},
        )
        return {"success": True, "event": saved}
    except Exception as e:
        return {"success": False, "error": str(e)}

@router.delete("/events/{event_id}")
def delete_frequency_event(event_id: str):
    try:
        db = MongoService()
        result = db.db[EVENT_COLLECTION].delete_one({"event_id": event_id})
        if result.deleted_count == 0:
            return {"success": False, "error": f"No event found for id {event_id}."}
        return {"success": True, "deleted_event_id": event_id}
    except Exception as e:
        return {"success": False, "error": str(e)}

class ResyncSourcePayload(BaseModel):
    start_time: str
    end_time: str
    source: str # "SCADA" | "WBES" | "RTG"
    entities: List[dict]

@router.post("/resync-source")
def resync_source(payload: ResyncSourcePayload):
    try:
        st = datetime.fromisoformat(payload.start_time.replace("Z", ""))
        et = datetime.fromisoformat(payload.end_time.replace("Z", ""))
        
        unique_dates = []
        curr = st.date()
        while curr <= et.date():
            unique_dates.append(curr)
            curr += timedelta(days=1)
            
        db = MongoService()
        import concurrent.futures
        
        resync_count = 0
        
        if payload.source == "WBES":
            wbes_acronyms = sorted({
                get_wbes_identifier(e)
                for e in payload.entities
                if get_wbes_identifier(e)
            })
            for d in unique_dates:
                dmy = d.strftime('%d-%m-%Y')
                # Force fetch and overwrite cache
                fetch_wbes_schedule_raw(dmy, wbes_acronyms)
                resync_count += len(wbes_acronyms)
                
        elif payload.source == "RTG":
            rtg_pids = list(set([
                e.get("rtg_plant_id") or e.get("plant_id")
                for e in payload.entities
                if e.get("rtg_plant_id") or e.get("plant_id")
            ]))
            for d in unique_dates:
                iso = d.isoformat()
                for pid in rtg_pids:
                    # Force fetch and overwrite cache
                    fetch_rtg_schedule_raw(iso, pid)
                    resync_count += 1
                    
        elif payload.source == "SCADA":
            pids = list(set([
                e.get("rtg_plant_id") or e.get("plant_id")
                for e in payload.entities
                if e.get("rtg_plant_id") or e.get("plant_id")
            ]))
            for d in unique_dates:
                iso = d.isoformat()
                for pid in pids:
                    # Force fetch and overwrite cache
                    fetch_rtg_scada_raw(iso, pid)
                    resync_count += 1
                    
        return {
            "success": True,
            "message": f"Successfully resynced {resync_count} {payload.source} records.",
            "resync_count": resync_count
        }
    except Exception as e:
        return {"success": False, "error": str(e)}


# Temporary long-period/consolidated APIs share this feature prefix.
from routes.frequency_analysis_routes import router as frequency_analysis_router
router.include_router(frequency_analysis_router)
