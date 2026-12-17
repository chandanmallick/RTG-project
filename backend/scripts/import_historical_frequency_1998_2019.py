"""
Idempotent importer for Historical Daily Frequency Stats (1998-01-01 to 2019-12-31).

Reads from the source Excel/CSV file, writes a normalized CSV backup to
`backend/data/historical_frequency_1998_2019.csv`, and idempotently populates:
  1. `historical_frequency_stats` collection (unique index on `date`)
  2. `psp_data` collection (`pspFrequencyProfileMaxMin` array) using `$setOnInsert`
     so existing 2020+ PSP documents are never overwritten.
"""

import argparse
import csv
import os
import sys
from datetime import datetime, date
from pathlib import Path

from pymongo import ASCENDING, UpdateOne

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from services.db_handler import MongoService  # noqa: E402

DEFAULT_XLSX = Path(
    r"C:\Users\crew-admin\.gemini\antigravity\brain\45f4f8c4-e96f-41b3-b39c-725a4cc46192\.user_uploaded\media_1796888561149_0d7ef759.xlsx"
)
DEFAULT_CSV = BACKEND_DIR / "data" / "historical_frequency_1998_2019.csv"


def _parse_date(val) -> str:
    if isinstance(val, datetime):
        return val.strftime("%Y-%m-%d")
    if isinstance(val, date):
        return val.strftime("%Y-%m-%d")
    text = str(val).strip()
    for fmt in ("%Y-%m-%d", "%d-%m-%Y", "%d/%m/%Y", "%d.%m.%Y"):
        try:
            return datetime.strptime(text, fmt).strftime("%Y-%m-%d")
        except ValueError:
            continue
    raise ValueError(f"Unrecognized date format: {val!r}")


def _to_float(val) -> float:
    if val is None or val == "":
        raise ValueError("Empty numeric value")
    return float(val)


def load_records_from_xlsx(xlsx_path: Path):
    import openpyxl

    wb = openpyxl.load_workbook(xlsx_path, read_only=True, data_only=True)
    ws = wb[wb.sheetnames[0]]
    records = []
    for row in ws.iter_rows(min_row=2, values_only=True):
        if not row or row[0] is None:
            continue
        date_str = _parse_date(row[0])
        records.append({
            "date": date_str,
            "date_key": int(date_str.replace("-", "")),
            "average_frequency": round(_to_float(row[1]), 6),
            "max_freq": round(_to_float(row[2]), 4),
            "min_freq": round(_to_float(row[3]), 4),
            "fvi": round(_to_float(row[4]), 6),
            "standard_deviation": round(_to_float(row[5]), 6),
        })
    wb.close()
    return records


def load_records_from_csv(csv_path: Path):
    records = []
    with open(csv_path, "r", encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            date_str = _parse_date(row["date"])
            records.append({
                "date": date_str,
                "date_key": int(date_str.replace("-", "")),
                "average_frequency": round(_to_float(row["average_frequency"]), 6),
                "max_freq": round(_to_float(row["max_freq"]), 4),
                "min_freq": round(_to_float(row["min_freq"]), 4),
                "fvi": round(_to_float(row["fvi"]), 6),
                "standard_deviation": round(_to_float(row["standard_deviation"]), 6),
            })
    return records


def write_csv_backup(records, csv_path: Path):
    csv_path.parent.mkdir(parents=True, exist_ok=True)
    with open(csv_path, "w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=[
                "date",
                "date_key",
                "average_frequency",
                "max_freq",
                "min_freq",
                "fvi",
                "standard_deviation",
            ],
        )
        writer.writeheader()
        writer.writerows(records)


def import_records(records):
    db = MongoService()
    hist_col = db.db["historical_frequency_stats"]
    psp_col = db.psp_collection

    hist_col.create_index([("date", ASCENDING)], unique=True)
    psp_col.create_index([("date", ASCENDING)])

    now_iso = datetime.utcnow().isoformat()

    hist_ops = []
    psp_insert_ops = []
    psp_backfill_ops = []

    for rec in records:
        date_str = rec["date"]
        max_min_entry = {
            "DATE_KEY": rec["date_key"],
            "MAX_FREQ": rec["max_freq"],
            "MIN_FREQ": rec["min_freq"],
            "AVERAGE_FREQUENCY": rec["average_frequency"],
            "FREQ_VARIATION_INDEX": rec["fvi"],
            "STANDARD_DEVIATION": rec["standard_deviation"],
            "MAX_TIME": None,
            "MIN_TIME": None,
            "FREQ_15_MINS_MAX": None,
            "FREQ_15_MINS_MIN": None,
        }

        hist_ops.append(
            UpdateOne(
                {"date": date_str},
                {
                    "$set": {
                        "date": date_str,
                        "date_key": rec["date_key"],
                        "average_frequency": rec["average_frequency"],
                        "max_freq": rec["max_freq"],
                        "min_freq": rec["min_freq"],
                        "fvi": rec["fvi"],
                        "standard_deviation": rec["standard_deviation"],
                        "source": "Historical_Frequency_1998-2019",
                        "updated_at": now_iso,
                    }
                },
                upsert=True,
            )
        )

        # Insert into psp_data only if the date does not exist yet
        psp_insert_ops.append(
            UpdateOne(
                {"date": date_str},
                {
                    "$setOnInsert": {
                        "date": date_str,
                        "source": "historical_frequency_1998_2019",
                        "pspFrequencyProfileMaxMin": [max_min_entry],
                        "created_at": now_iso,
                    }
                },
                upsert=True,
            )
        )

        # If a document exists without pspFrequencyProfileMaxMin, backfill it safely
        psp_backfill_ops.append(
            UpdateOne(
                {
                    "date": date_str,
                    "$or": [
                        {"pspFrequencyProfileMaxMin": {"$exists": False}},
                        {"pspFrequencyProfileMaxMin": []},
                    ],
                },
                {
                    "$set": {
                        "pspFrequencyProfileMaxMin": [max_min_entry],
                    }
                },
                upsert=False,
            )
        )

    hist_res = hist_col.bulk_write(hist_ops, ordered=False)
    psp_ins_res = psp_col.bulk_write(psp_insert_ops, ordered=False)
    psp_bf_res = psp_col.bulk_write(psp_backfill_ops, ordered=False)

    return {
        "total_records": len(records),
        "hist_upserted": hist_res.upserted_count,
        "hist_modified": hist_res.modified_count,
        "hist_matched": hist_res.matched_count,
        "psp_upserted": psp_ins_res.upserted_count,
        "psp_matched": psp_ins_res.matched_count,
        "psp_backfilled": psp_bf_res.modified_count,
        "hist_total_docs": hist_col.count_documents({}),
        "psp_total_docs": psp_col.count_documents({}),
        "psp_pre_2020_docs": psp_col.count_documents({"date": {"$lt": "2020-01-01"}}),
    }


def main():
    parser = argparse.ArgumentParser(description="Import 1998-2019 historical frequency stats into MongoDB.")
    parser.add_argument("--xlsx", type=Path, default=DEFAULT_XLSX, help="Path to Historical_Frequency_1998-2019.xlsx")
    parser.add_argument("--csv", type=Path, default=DEFAULT_CSV, help="Path to CSV backup")
    args = parser.parse_args()

    if args.xlsx.exists():
        records = load_records_from_xlsx(args.xlsx)
        write_csv_backup(records, args.csv)
        print(f"Loaded {len(records)} records from XLSX and saved CSV backup to {args.csv}")
    elif args.csv.exists():
        records = load_records_from_csv(args.csv)
        print(f"Loaded {len(records)} records from CSV {args.csv}")
    else:
        raise FileNotFoundError(f"Neither XLSX ({args.xlsx}) nor CSV ({args.csv}) exists.")

    records.sort(key=lambda r: r["date"])
    summary = import_records(records)
    print("Import summary:", summary)


if __name__ == "__main__":
    main()

