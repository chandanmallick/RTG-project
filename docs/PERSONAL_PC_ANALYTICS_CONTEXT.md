# RTG / PSP / All-India Demand — Personal PC Data Analytics & PPT Context

Paste this file into a new Antigravity chat (or save it as a project rule) so the agent knows your MongoDB schema immediately and can run data analysis, plots, Excel exports, and PowerPoint (`python-pptx`) decks with minimal tokens.

---

## 1. MongoDB Connection
- **Host / URI**: `mongodb://10.3.230.60:27017` (`directConnection=True`)
- **Primary Analytics DB**: `rtg_db` (51 collections)
- **Secondary DBs**:
  - `Old_logbook` (`Outage`, `Tripping`, `shutdown`, `Auto_Reclose`, `Anti_Theft`, `Violation_Message`)
  - `crew_management` (`employees`, `employee_daily_collection`, `leave_request_collection`, etc.)
- **Rule**: Treat all analysis queries as **read-only**. Always use `date` strings in `YYYY-MM-DD` format for filtering.

```python
from pymongo import MongoClient
import pandas as pd

client = MongoClient("mongodb://10.3.230.60:27017", directConnection=True, serverSelectionTimeoutMS=5000)
db = client["rtg_db"]
```

---

## 2. Core Collections in `rtg_db`

| Collection | Docs | Date Range | What's Inside & Key Fields |
| :--- | ---: | :--- | :--- |
| **`psp_data`** | 10,582 | `1998-01-01`..`2026-12-22` | Daily ER Power Supply Position (PSP). Full demand/energy/gen from `2020-01-01`; `1998–2019` has frequency stats only. Key nested arrays: `pspstateloaddetailsER`, `pspstatedemandrequirement`, `pspregionalavailibilitydemand`, `pspstateentitiesgeneration`, `pspregionalentitiesgeneration`, `pspFrequencyProfile`, `pspFrequencyProfileMaxMin`, `pspVoltageProfile_400kv`, `pspVoltageProfile_765kv`, `pspinterregionalexchanges`, `pspTransnationalExchangeState`, `pspTransnationalExchangeLine`, `pspSTOADetails1`, `pspSTOADetails2`, `pspStateCurtailmentDetails`, `pspSystemReliabilityIndices`, `maxODlist`. |
| **`all_india_15min_demand`** | 5,831 | `2011-01-01`..`2026-12-18` | Daily All-India 15-min blockwise demand (96 blocks/day). Fields: `date`, `blocks`, `avg_demand`, `energy_mu`, `max_demand`, `max_demand_time`, `min_demand`, `max_solar_demand`, `max_solar_time`, `max_non_solar_demand`, `max_non_solar_time`. |
| **`India_15_Min_Demand`** | 355 | `2026-01-01`..`2026-12-22` | Live 2026 All-India 15-min generation mix (`raw_rows`: `TIMESTAMP`, `NR_FREQUENCY`, `AI_GAS`, `AI_HYD`, `AI_NUC`, `AI_TH`, ...). |
| **`All_State_Demand`** | 355 | `2026-01-01`..`2026-12-22` | All-India state-wise daily peak demand & energy met. Key dicts: `regions` (`NR`, `WR`, `SR`, `ER`, `NER`), `states` (`HP`, `UP`, `BIHAR`, `WEST BENGAL`, ...). Row fields: `region`, `state_name`, `max_demand_met_during_day_mw`, `shortage_during_max_demand_mw`, `energy_met_mu`. |
| **`NLDC_PSP_Demand`** | 720 | `2025-01-01`..`2026-12-22` | Regional + All-India summary (`regions`: `NR`, `WR`, `SR`, `ER`, `NER`, `ALL INDIA`). Row fields: `max_demand_met`, `max_demand_met_time`, `max_demand_met_solar`, `max_demand_met_non_solar`. |
| **`historical_frequency_stats`** | 8,035 | `1998-01-01`..`2019-12-31` | Daily historical frequency: `date`, `max_freq`, `min_freq`, `average_frequency`, `fvi`, `standard_deviation`. Merge with `psp_data.pspFrequencyProfileMaxMin` (`2020+`) for full `1998–present` trends. |
| **`weather_saved_data`** | 163,324 | `2011-01-01`..`2026-12-20` | NASA POWER daily weather (28 ER cities, D-2 lag): `city_name`, `date`, `t2m`, `t2m_max`, `t2m_min`, `t2m_range`, `t2mdew`, `t2mwet`, `ts`. |
| **`psp_highest_records`** | 7 | All-time | ER + 6 constituents (`BIHAR`, `DVC`, `JHARKHAND`, `ODISHA`, `SIKKIM`, `WEST BENGAL`): `max_demand`, `max_demand_time`, `date`, `portfolio`, `previous_highest`. |
| **`psp_generation_outage_daily`** | 203 | `2026-05-17`..`2026-12-22` | Daily CRMS generation outages (`rows`: `ELEMENT_NAME`, `SECTOR`, `UNIT_NUMBER`, `INSTALLED_CAPACITY`, `REGION_NAME`, `LOCATION`). |
| **`frequency_mapping`** | 78 | Master | Cross-system plant mapping (`plant_name`, `wbes_name`, `mis_name`, `crms_utility_name`, `curve_actual`, `scada_key`). |

**Other useful `rtg_db` collections**: `psp_curve_metrics`, `psp_loadshedding`, `psp_portfolio_breakdown`, `rtg_dashboard_snapshot` (22k docs), `rtg_isgs_schedule_checks` (9.8k docs), `frequency_events` / `frequency_event_raw_data`, `outage_ml_training_records` (62.8k docs), `dso_reports`.

---

## 3. Domain Rules & Gotchas
1. **Indian Financial Year (FY)**: `Apr 1` to `Mar 31` (e.g., FY `2026-27` = `2026-04-01`..`2027-03-31`).
2. **Solar vs Non-Solar Window**: Solar demand = `09:00–17:00` hrs; Non-Solar = outside `09:00–17:00`.
3. **ER Constituents**: `BIHAR`, `DVC`, `JHARKHAND`, `ODISHA`, `SIKKIM`, `WEST BENGAL`, and total `ER`.
4. **Units**: Demand in **MW**, Energy in **MU**, Frequency in **Hz**, Temperature in **°C**.
5. **Pre-2020 PSP Demand/Energy**: `psp_data` only holds frequency stats before `2020-01-01`. Older ER PSP PDFs (if needed) are on `\\10.3.95.200\HTTP-Access\Control_Room_Report\PSP\<YEAR>\`.
6. **Frequency 1998–Present**: Always combine `historical_frequency_stats` (`1998–2019`) + `psp_data.pspFrequencyProfileMaxMin` (`2020–present`).

---

## 4. Preferred Output Stack (PPT / Excel / Plots)
- **Plots**: `matplotlib` (high-DPI PNG, clean gridlines, value labels, tight layout, readable legends).
- **Excel**: `openpyxl` (bold header row, number formats, auto column widths, live Excel formulas where applicable).
- **PowerPoint**: `python-pptx` (16:9 widescreen, executive dark-blue/teal power-sector theme, KPI callout cards, embedded high-DPI charts, summary tables, key takeaways slide).
- **Always** verify exact row counts and date ranges before generating slides/tables. Save outputs to a clear folder (e.g. `deliverables/`).

---

## 5. Quick Example Prompts for Your New Chat
- *"Compare All-India Max, Solar, and Non-Solar Demand for Nov–Dec 2024 vs 2025 vs 2026 from `all_india_15min_demand` and make a 5-slide PPT."*
- *"Correlate Kolkata & Patna `t2m_max` (`weather_saved_data`) with West Bengal & Bihar peak demand (`psp_data`) for Apr–Jun 2022–2026. Export Excel + charts."*
- *"Show ER vs NR/WR/SR/NER demand growth in FY 2025-26 vs FY 2026-27 YTD from `NLDC_PSP_Demand` and build an executive PPT."*
- *"Plot monthly average frequency and FVI from 1998 to 2026 combining `historical_frequency_stats` and `psp_data`."*

