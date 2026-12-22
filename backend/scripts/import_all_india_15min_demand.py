"""
Idempotent importer for All India 15-Minute Blockwise Demand (2011-01-01 to 2026-12-18).

Reads from the downloaded Grid-India / NLDC HTML-formatted .xls export:
  `C:\\Users\\crew-admin\\Downloads\\demand-for-all-india-fro (1).xls`
and idempotently populates the `all_india_15min_demand` MongoDB collection
(unique index on `date` = YYYY-MM-DD) with:
  - `blocks`: 96-element list of MW values (index 0 = block 1 [00:00-00:15] .. index 95 = block 96 [23:45-24:00])
  - `max_demand`, `max_demand_block`, `max_demand_time`
  - `max_solar_demand`, `max_solar_block`, `max_solar_time` (blocks 37..68 = 09:00 to 17:00 hrs)
  - `max_non_solar_demand`, `max_non_solar_block`, `max_non_solar_time` (blocks 1..36 and 69..96)
  - `min_demand`, `avg_demand`, `energy_mu`, `block_count`, `year`, `month`, `day`, `date_key`
"""

import argparse
import re
import sys
from collections import defaultdict
from datetime import datetime
from pathlib import Path

from pymongo import ASCENDING, UpdateOne

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from services.db_handler import MongoService  # noqa: E402

DEFAULT_XLS = Path(r"C:\Users\crew-admin\Downloads\demand-for-all-india-fro (1).xls")
COLLECTION_NAME = "all_india_15min_demand"

CELL_PAIR_RE = re.compile(
    r"<th[^>]*>\s*(\d{2}-\d{2}-\d{4})\s*:\s*(\d+)\s*</th>\s*<td[^>]*>\s*([\d,.-]+)\s*</td>",
    re.IGNORECASE,
)


def block_to_time_str(block_num: int) -> str:
    """Convert 1-based 15-min block (1..96) to end-of-block HH:MM string (00:15..24:00)."""
    total_mins = int(block_num) * 15
    hh, mm = divmod(total_mins, 60)
    return f"{hh:02d}:{mm:02d}"


def build_daily_doc(date_str: str, block_map: dict[int, float], source: str) -> dict:
    blocks = [None] * 96
    for b, val in block_map.items():
        if 1 <= b <= 96:
            blocks[b - 1] = round(float(val), 2)

    valid_pairs = [(idx + 1, v) for idx, v in enumerate(blocks) if v is not None]
    solar_pairs = [(b, v) for b, v in valid_pairs if 37 <= b <= 68]
    non_solar_pairs = [(b, v) for b, v in valid_pairs if b < 37 or b > 68]

    max_b, max_v = max(valid_pairs, key=lambda x: x[1])
    min_b, min_v = min(valid_pairs, key=lambda x: x[1])
    sol_b, sol_v = max(solar_pairs, key=lambda x: x[1]) if solar_pairs else (None, None)
    non_sol_b, non_sol_v = max(non_solar_pairs, key=lambda x: x[1]) if non_solar_pairs else (None, None)

    vals = [v for _, v in valid_pairs]
    avg_v = round(sum(vals) / len(vals), 2) if vals else None
    energy_mu = round(sum(vals) / 4000.0, 3) if vals else None

    dt = datetime.strptime(date_str, "%Y-%m-%d")
    return {
        "date": date_str,
        "date_key": int(date_str.replace("-", "")),
        "year": dt.year,
        "month": dt.month,
        "day": dt.day,
        "blocks": blocks,
        "block_count": len(valid_pairs),
        "max_demand": max_v,
        "max_demand_block": max_b,
        "max_demand_time": block_to_time_str(max_b),
        "max_solar_demand": sol_v,
        "max_solar_block": sol_b,
        "max_solar_time": block_to_time_str(sol_b) if sol_b else None,
        "max_non_solar_demand": non_sol_v,
        "max_non_solar_block": non_sol_b,
        "max_non_solar_time": block_to_time_str(non_sol_b) if non_sol_b else None,
        "min_demand": min_v,
        "min_demand_block": min_b,
        "min_demand_time": block_to_time_str(min_b),
        "avg_demand": avg_v,
        "energy_mu": energy_mu,
        "source": source,
    }


def parse_xls_file(xls_path: Path) -> dict[str, dict[int, float]]:
    if not xls_path.exists():
        raise FileNotFoundError(f"Source file not found: {xls_path}")
    text = xls_path.read_text(encoding="utf-8", errors="ignore")
    grouped: dict[str, dict[int, float]] = defaultdict(dict)
    for ddmmyyyy, block_str, val_str in CELL_PAIR_RE.findall(text):
        val_clean = val_str.replace(",", "").strip()
        if not val_clean or val_clean in ("-", "--"):
            continue
        try:
            val = float(val_clean)
            block_num = int(block_str)
        except ValueError:
            continue
        dd, mm, yyyy = ddmmyyyy.split("-")
        iso_date = f"{yyyy}-{mm}-{dd}"
        grouped[iso_date][block_num] = val
    return grouped


def run_import(xls_path: Path) -> None:
    grouped = parse_xls_file(xls_path)
    if not grouped:
        raise RuntimeError("No valid blockwise demand rows parsed from file.")

    db = MongoService().db
    col = db[COLLECTION_NAME]
    col.create_index([("date", ASCENDING)], unique=True)
    col.create_index([("year", ASCENDING), ("month", ASCENDING), ("day", ASCENDING)])
    col.create_index([("date_key", ASCENDING)])

    ops = []
    dates = sorted(grouped.keys())
    for d in dates:
        doc = build_daily_doc(d, grouped[d], source=f"excel_import:{xls_path.name}")
        ops.append(UpdateOne({"date": d}, {"$set": doc}, upsert=True))
        if len(ops) >= 1000:
            col.bulk_write(ops, ordered=False)
            ops.clear()
    if ops:
        col.bulk_write(ops, ordered=False)

    total = col.count_documents({})
    print(f"Imported {len(dates)} days ({dates[0]} to {dates[-1]}). Collection '{COLLECTION_NAME}' total docs: {total}")


def main():
    parser = argparse.ArgumentParser(description="Import All India 15-min demand into MongoDB")
    parser.add_argument("--xls", type=Path, default=DEFAULT_XLS)
    args = parser.parse_args()
    run_import(args.xls)


if __name__ == "__main__":
    main()

