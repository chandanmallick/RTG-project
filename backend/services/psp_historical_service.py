"""
Shared service for rtg_db.psp_historical:
1. Export psp_historical to a clean, formatted Excel workbook (.xlsx).
2. Import/overwrite psp_historical for the date period present in an uploaded Excel file.
3. Provide daily demand/energy override maps for PowerPoint Presentation Studio slides.
"""

from __future__ import annotations

import io
from datetime import datetime, date
from typing import Any, Dict, List, Optional, Tuple

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

from services.db_handler import MongoService

# Canonical column order for Excel export/import
ENTITIES = [
    ("ER", "ER", "ER"),
    ("BIHAR", "BIHAR", "BIHAR"),
    ("DVC", "DVC", "DVC"),
    ("JHARKHAND", "JHARKHAND", "JHARKHAND"),
    ("ODISHA", "ORISSA", "ODISHA"),  # Mongo stores ORISSA_MAX_DEMAND & ODISHA_ENERGY
    ("SIKKIM", "SIKKIM", "SIKKIM"),
    ("WEST_BENGAL", "WEST_BENGAL", "WEST_BENGAL"),
    ("RAILWAYS_ER_ISTS", "RAILWAYS_ER_ISTS", "RAILWAYS_ER_ISTS"),
]

# Normalized alias for PPT services
ENTITY_TO_PPT_KEY = {
    "ER": "ER",
    "BIHAR": "BIHAR",
    "DVC": "DVC",
    "JHARKHAND": "JHARKHAND",
    "ODISHA": "ODISHA",
    "SIKKIM": "SIKKIM",
    "WEST_BENGAL": "WEST BENGAL",
}


def _to_float(val: Any) -> Optional[float]:
    if val is None or val == "":
        return None
    try:
        f = float(val)
        return f if f == f else None  # guard NaN
    except (TypeError, ValueError):
        return None


def _normalize_date_str(val: Any) -> Optional[str]:
    if val is None or val == "":
        return None
    if isinstance(val, datetime):
        return val.strftime("%Y-%m-%d")
    if isinstance(val, date):
        return val.strftime("%Y-%m-%d")
    s = str(val).strip()
    if len(s) >= 10 and s[4] == "-" and s[7] == "-":
        return s[:10]
    for fmt in ("%d-%m-%Y", "%d/%m/%Y", "%Y/%m/%d", "%d.%m.%Y", "%Y-%m-%d %H:%M:%S"):
        try:
            return datetime.strptime(s[:19], fmt).strftime("%Y-%m-%d")
        except ValueError:
            continue
    return None


def _normalize_time_str(val: Any) -> Optional[str]:
    if val is None or val == "":
        return None
    if isinstance(val, datetime):
        return val.strftime("%H:%M")
    s = str(val).strip()
    return s[:5] if len(s) >= 5 and ":" in s else s


def export_psp_historical_excel(
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
) -> Tuple[io.BytesIO, int, Optional[str], Optional[str]]:
    """Build a formatted Excel workbook from rtg_db.psp_historical."""
    mongo = MongoService()
    col = mongo.db["psp_historical"]

    query: Dict[str, Any] = {}
    if start_date or end_date:
        date_q: Dict[str, str] = {}
        if start_date:
            date_q["$gte"] = start_date
        if end_date:
            date_q["$lte"] = end_date
        query["date"] = date_q

    docs = list(col.find(query, {"_id": 0}).sort("date", 1))

    headers = ["date"]
    for label, _, _ in ENTITIES:
        headers.extend([
            f"{label}_MAX_DEMAND",
            f"{label}_MAX_DEMAND_TIME",
            f"{label}_ENERGY",
        ])

    wb = Workbook()
    ws = wb.active
    ws.title = "PSP_Historical"

    header_fill = PatternFill(start_color="133B5C", end_color="133B5C", fill_type="solid")
    header_font = Font(color="FFFFFF", bold=True, size=10)
    center = Alignment(horizontal="center", vertical="center")

    ws.append(headers)
    for col_idx in range(1, len(headers) + 1):
        cell = ws.cell(row=1, column=col_idx)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = center

    for doc in docs:
        row: List[Any] = [doc.get("date")]
        for label, demand_prefix, energy_prefix in ENTITIES:
            # Coalesce ODISHA/ORISSA demand fields cleanly
            d_val = doc.get(f"{demand_prefix}_MAX_DEMAND")
            t_val = doc.get(f"{demand_prefix}_MAX_DEMAND_TIME")
            if label == "ODISHA":
                if d_val is None:
                    d_val = doc.get("ODISHA_MAX_DEMAND")
                if t_val is None:
                    t_val = doc.get("ODISHA_MAX_DEMAND_TIME")
            e_val = doc.get(f"{energy_prefix}_ENERGY")
            row.extend([d_val, t_val, e_val])
        ws.append(row)

    # Formatting & column widths
    ws.freeze_panes = "B2"
    if docs:
        ws.auto_filter.ref = f"A1:{get_column_letter(len(headers))}{len(docs) + 1}"
    ws.column_dimensions["A"].width = 13
    for i, h in enumerate(headers[1:], start=2):
        col_letter = get_column_letter(i)
        if h.endswith("_TIME"):
            ws.column_dimensions[col_letter].width = 14
        elif h.endswith("_ENERGY"):
            ws.column_dimensions[col_letter].width = 16
            for r in range(2, len(docs) + 2):
                ws.cell(row=r, column=i).number_format = "#,##0.00"
        else:
            ws.column_dimensions[col_letter].width = 17
            for r in range(2, len(docs) + 2):
                ws.cell(row=r, column=i).number_format = "#,##0"

    # Info sheet
    info = wb.create_sheet("README")
    info.append(["Field", "Notes"])
    info.append(["Collection", "rtg_db.psp_historical"])
    info.append(["Rows Exported", len(docs)])
    info.append(["Start Date", docs[0]["date"] if docs else ""])
    info.append(["End Date", docs[-1]["date"] if docs else ""])
    info.append(["Upload Behavior", "Uploading this workbook overwrites rtg_db.psp_historical ONLY for the date period (min date to max date) present in the uploaded file."])
    info.append(["Units", "MAX_DEMAND in MW | ENERGY in MU | TIME in HH:MM"])
    info.column_dimensions["A"].width = 20
    info.column_dimensions["B"].width = 92

    buf = io.BytesIO()
    wb.save(buf)
    buf.seek(0)
    min_d = docs[0]["date"] if docs else None
    max_d = docs[-1]["date"] if docs else None
    return buf, len(docs), min_d, max_d


def import_psp_historical_excel(file_bytes: bytes) -> Dict[str, Any]:
    """
    Parse an uploaded Excel workbook and overwrite rtg_db.psp_historical
    ONLY for the date period [min_date, max_date] contained in the upload.
    """
    wb = load_workbook(io.BytesIO(file_bytes), data_only=True)
    ws = wb["PSP_Historical"] if "PSP_Historical" in wb.sheetnames else wb.active

    rows_iter = ws.iter_rows(values_only=True)
    header_row = next(rows_iter, None)
    if not header_row:
        raise ValueError("Uploaded Excel sheet is empty.")

    headers = [str(h or "").strip().upper() for h in header_row]
    col_map = {h: idx for idx, h in enumerate(headers) if h}

    date_idx = col_map.get("DATE")
    if date_idx is None:
        raise ValueError("Missing required 'date' column in uploaded Excel sheet.")

    parsed_by_date: Dict[str, Dict[str, Any]] = {}
    skipped_rows = 0

    def _get_cell(row_vals: Tuple[Any, ...], *keys: str) -> Any:
        for k in keys:
            idx = col_map.get(k)
            if idx is not None and idx < len(row_vals):
                val = row_vals[idx]
                if val is not None and val != "":
                    return val
        return None

    for row_vals in rows_iter:
        if not row_vals or date_idx >= len(row_vals):
            continue
        dt_str = _normalize_date_str(row_vals[date_idx])
        if not dt_str:
            skipped_rows += 1
            continue

        dt_obj = datetime.strptime(dt_str, "%Y-%m-%d")
        doc: Dict[str, Any] = {
            "date": dt_str,
            "year": dt_obj.year,
            "month": dt_obj.month,
            "day": dt_obj.day,
        }

        for label, demand_prefix, energy_prefix in ENTITIES:
            if label == "ODISHA":
                d_raw = _get_cell(row_vals, "ODISHA_MAX_DEMAND", "ORISSA_MAX_DEMAND")
                t_raw = _get_cell(row_vals, "ODISHA_MAX_DEMAND_TIME", "ORISSA_MAX_DEMAND_TIME")
            else:
                d_raw = _get_cell(row_vals, f"{label}_MAX_DEMAND")
                t_raw = _get_cell(row_vals, f"{label}_MAX_DEMAND_TIME")
            e_raw = _get_cell(row_vals, f"{label}_ENERGY")

            d_val = _to_float(d_raw)
            t_val = _normalize_time_str(t_raw)
            e_val = _to_float(e_raw)

            if d_val is not None:
                doc[f"{demand_prefix}_MAX_DEMAND"] = round(d_val, 2) if d_val % 1 else int(d_val)
            if t_val is not None:
                doc[f"{demand_prefix}_MAX_DEMAND_TIME"] = t_val
            if e_val is not None:
                doc[f"{energy_prefix}_ENERGY"] = round(e_val, 4)

        parsed_by_date[dt_str] = doc

    if not parsed_by_date:
        raise ValueError("No valid date rows found in the uploaded Excel sheet.")

    sorted_dates = sorted(parsed_by_date.keys())
    min_date, max_date = sorted_dates[0], sorted_dates[-1]
    docs_to_insert = [parsed_by_date[d] for d in sorted_dates]

    mongo = MongoService()
    col = mongo.db["psp_historical"]
    del_res = col.delete_many({"date": {"$gte": min_date, "$lte": max_date}})
    col.insert_many(docs_to_insert)

    return {
        "success": True,
        "start_date": min_date,
        "end_date": max_date,
        "deleted_count": del_res.deleted_count,
        "inserted_count": len(docs_to_insert),
        "skipped_rows": skipped_rows,
        "total_collection_docs": col.count_documents({}),
    }


def load_psp_historical_overrides(
    start_date: str,
    end_date: str,
) -> Tuple[Dict[str, Dict[str, float]], Dict[str, Dict[str, float]]]:
    """
    Load daily override maps from rtg_db.psp_historical for [start_date, end_date].

    Returns:
      - demand_overrides: { "YYYY-MM-DD": { "ER": mw, "BIHAR": mw, ... } }
      - energy_overrides: { "YYYY-MM-DD": { "ER": mu, "BIHAR": mu, ... } }
    """
    mongo = MongoService()
    col = mongo.db["psp_historical"]
    docs = list(col.find({"date": {"$gte": start_date, "$lte": end_date}}, {"_id": 0}))

    demand_overrides: Dict[str, Dict[str, float]] = {}
    energy_overrides: Dict[str, Dict[str, float]] = {}

    for doc in docs:
        dt = str(doc.get("date") or "")[:10]
        if len(dt) < 10:
            continue
        d_map: Dict[str, float] = {}
        e_map: Dict[str, float] = {}
        for label, demand_prefix, energy_prefix in ENTITIES:
            ppt_key = ENTITY_TO_PPT_KEY.get(label)
            if not ppt_key:
                continue
            d_val = _to_float(doc.get(f"{demand_prefix}_MAX_DEMAND"))
            if label == "ODISHA" and d_val is None:
                d_val = _to_float(doc.get("ODISHA_MAX_DEMAND"))
            if d_val is not None and d_val > 0:
                d_map[ppt_key] = d_val

            e_val = _to_float(doc.get(f"{energy_prefix}_ENERGY"))
            if e_val is not None and e_val > 0:
                e_map[ppt_key] = e_val

        if d_map:
            demand_overrides[dt] = d_map
        if e_map:
            energy_overrides[dt] = e_map

    return demand_overrides, energy_overrides

