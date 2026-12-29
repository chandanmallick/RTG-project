# Installed Capacity Dataset — Monthly Update Prompt & Schema

Saved permanently so any future chat can update All-India (and later Regional) Installed Capacity cleanly without duplicating dates.

---

## 1. Single Unified MongoDB Collection (`rtg_db.installed_capacity_monthly`)
- **Host**: `10.3.230.60:27017`
- **Unique Key**: `(region, as_on_date)` — **1 document per month per region** (`region: "ALL_INDIA"`; future regional rows use `"NR"`, `"WR"`, `"SR"`, `"ER"`, `"NER"`).
- **Document structure**:
  - Metadata: `region`, `month_year`, `as_on_date`, `financial_year`, `status` (`OK` / `MISSING_404`), `notes`, `updated_at`
  - CEA totals (MW): `coal_mw`, `lignite_mw`, `gas_mw`, `diesel_mw`, `thermal_total_mw`, `nuclear_mw`, `hydro_mw`, `res_mnre_total_mw`, `renewable_total_mw`, `grand_total_mw`
  - `res_breakup_mw`: `{ small_hydro, wind, bio_power, waste_to_energy, solar, total }`
  - `share_pct`: `% share of Grand Total for each category`
  - `mnre`: `{ solar_breakup_mw: { total_solar, ground_mounted, rooftop_including_pmsg, solar_comp_of_hybrid_projects, off_grid_solar }, pumped_storage_note, nuclear_note, sectors: [...] }` (populated for months where MNRE PDF is available)
  - `reconciliation`: `{ file, page, status, thermal_diff_mw, grand_total_diff_mw, res_breakup_diff_mw, note }`

---

## 2. Regular Monthly Update Prompt
Fetch the **latest monthly report** from both CEA and MNRE, validate it, and append only the new month(s) to my existing Excel workbooks **and** MongoDB `rtg_db.installed_capacity_*` collections without duplicating dates.

### Sources (Use Playwright / headless browser — both are JS-rendered)
- **CEA Installed Capacity (Archive):**
  `https://cea.nic.in/reports/dashboardView?headingId=107&subHeadingId=1003&subSubHeadingId=10014&title=Installed+Capacity&lang=en&source=archive`
  - Download PDF via `https://cea.nic.in/api/dashboardReports/download-pdf/en/<uuid>` for any month newer than `last As_On_Date` in `CEA_All_India_Installed_Capacity_Category_Wise_2017_2026.xlsx` / `installed_capacity_all_india_wide`.
- **MNRE Non-Fossil Installed Capacity:**
  `https://mnre.gov.in/documents/reports/monthly-status-progress-of-non-fossil-power-installed-capacity-in-the-country-UzNxQjMtQWa?pageTitle=Monthly-Status-of-Non-Fossil-Power-Installed-Capacity`
  - Download PDF from `https://mnre.gov.in/static/uploads/.../*.pdf` for any month newer than `last As_On_Date` in `MNRE_Non_Fossil_Installed_Capacity_All_Months.xlsx` / `installed_capacity_mnre_detail`.

### Extraction Rules
- **CEA (All-India category-wise, in MW; Regional later):**
  - Find the page containing `ALL INDIA INSTALLED CAPACITY` + `Grand Total` (page number shifts across releases).
  - Extract `ALL INDIA Total` row (`Coal`, `Lignite`, `Gas`, `Diesel`, `Thermal Total`, `Nuclear`, `Hydro`, `RES*(MNRE)`, `Renewable Total`, `Grand Total`) — handle 8/9/10 column layouts cleanly.
  - Extract `*Break up of RES all India` table (`Small Hydro`, `Wind`, `Bio-Power`, `Waste to Energy`, `Solar`, `Total Capacity`).
  - Append to `All_India_Category_Wide`, `Portal_Upload_Data` (with `Share_Pct`), and `Reconciliation_Log`.
- **MNRE (All rows + footnotes, in MW):**
  - Extract `As_On_Date` (`YYYY-MM-DD`), `Month_Year`, `Financial_Year`, all 12 rows (`Monthly`, `FY-to-date`, `Cumulative` in MW).
  - Parse Solar footer breakup (`Ground Mounted`, `Rooftop (including PMSG)`, `Solar Comp. of Hybrid Projects`, `Off-Grid Solar`), convert **GW × 1,000 → MW**, insert directly under `Solar Power`.
  - Capture Large Hydro Pumped Storage note & Nuclear long-outage note in `Notes`.
  - Append to `Portal_Upload_Data` and refresh `Monthly_Summary_Pivot`.

### Validation & Output
- **Skip duplicates:** Key by `As_On_Date`; keep existing rows untouched.
- **Reconcile:** Verify `Coal+Lignite+Gas+Diesel ≈ Thermal Total` (±0.01 MW), `Thermal+Nuclear+Hydro+RES ≈ Grand Total` (±0.01 MW), `RES breakup sum ≈ RES Total` (±0.01 MW), MNRE `RE Sub-Total diff = 0.00 MW`, and Solar 4-sub-sector sum within ±10 MW (2-decimal GW rounding).
- **Formatting:** Sort chronologically ascending, freeze header row, enable auto-filter, numeric `#,##0.00`.
- **Report back:** New month(s) added, headline MW totals, any failed/404 PDFs, and reconciliation diffs.

