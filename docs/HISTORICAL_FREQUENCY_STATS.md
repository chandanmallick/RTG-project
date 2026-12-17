# Historical Daily Frequency Statistics (1998-01-01 to Present)

## Overview
Daily system frequency statistics (`Max`, `Min`, `Average Frequency`, `FVI` / Frequency Variation Index, and `Standard Deviation` / SD) are stored across **two** MongoDB collections in `RTG_DB` so that all existing and future frequency analysis features automatically cover **1998-01-01 through the present** without gaps or hardcoded date limits.

- **Pre-2020 Historical Range**: `1998-01-01` to `2019-12-31` (`8,035` daily records)
- **PSP Database Range**: `2020-01-01` to present (ingested daily from ERLDC PSP reports)

---

## Data Storage Architecture

### 1. `psp_data` Collection (`db.psp_collection`)
Historical pre-2020 dates are stored in `psp_data` using the exact same `pspFrequencyProfileMaxMin` subdocument schema used by `2020+` PSP records:

```json
{
  "date": "1998-01-01",
  "source": "historical_frequency_1998_2019",
  "pspFrequencyProfileMaxMin": [
    {
      "DATE_KEY": 19980101,
      "MAX_FREQ": 52.36,
      "MIN_FREQ": 49.24,
      "AVERAGE_FREQUENCY": 51.284167,
      "FREQ_VARIATION_INDEX": 20.0157,
      "STANDARD_DEVIATION": 0.526109,
      "MAX_TIME": null,
      "MIN_TIME": null,
      "FREQ_15_MINS_MAX": null,
      "FREQ_15_MINS_MIN": null
    }
  ]
}
```

- **Safety rule**: Pre-2020 inserts use `$setOnInsert` (and only backfill `pspFrequencyProfileMaxMin` if missing/empty), so `2020+` PSP documents are **never** overwritten.

### 2. `historical_frequency_stats` Collection (`db.db["historical_frequency_stats"]`)
A dedicated flat collection (unique index on `date`) holds normalized daily records for `1998-01-01` through `2019-12-31`:

| Field | Type | Description |
| :--- | :--- | :--- |
| `date` | `str` (`YYYY-MM-DD`) | Operational date (unique index) |
| `date_key` | `int` (`YYYYMMDD`) | Integer date key |
| `average_frequency` | `float` | Daily average frequency (Hz) |
| `max_freq` | `float` | Daily maximum frequency (Hz) |
| `min_freq` | `float` | Daily minimum frequency (Hz) |
| `fvi` | `float` | Frequency Variation Index |
| `standard_deviation` | `float` | Daily frequency standard deviation (Hz) |
| `source` | `str` | `"Historical_Frequency_1998-2019"` |

---

## Source Backup & Idempotent Importer
- **Normalized CSV Backup**: `backend/data/historical_frequency_1998_2019.csv`
- **Idempotent Import Script**: `backend/scripts/import_historical_frequency_1998_2019.py`

Run anytime to re-verify or re-seed without affecting `2020+` data:
```powershell
.venv\Scripts\python.exe backend\scripts\import_historical_frequency_1998_2019.py
```

---

## Mandatory Integration Rules (For All Current & Future Features)
1. **No Hardcoded 2020 Lower Bound**: Never assume PSP or frequency history starts on `2020-01-01`. Date pickers, trend queries, and aggregations must support dates back to `1998-01-01`.
2. **Unified Query Pattern**:
   - Query `psp_data.pspFrequencyProfileMaxMin` for daily `MAX_FREQ`, `MIN_FREQ`, `AVERAGE_FREQUENCY`, `FREQ_VARIATION_INDEX`, and `STANDARD_DEVIATION`.
   - Use `historical_frequency_stats` as a fallback/merge source whenever a `psp_data` document is missing `pspFrequencyProfileMaxMin` (as implemented in `GET /api/psp/report-checking/frequency-trend` in `backend/routes/psp_routes.py`).
3. **API & UI Metrics**:
   - `extract_frequency_check()` and `GET /api/psp/report-checking/frequency-trend` expose all 5 parameters: `max_freq`, `min_freq`, `average_frequency`, `fvi`, and `standard_deviation`.
   - Frontend chart `frontend/src/components/ui/PSPFrequencyTrendModal.jsx` provides metric switching across `Max / Min / Avg (Hz)`, `FVI`, and `Standard Deviation (SD)`.

