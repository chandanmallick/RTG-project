# Historical Shift Roster / Leave / Training / Replacement Backfill Prompt

## 1-Sentence Instruction for Future Updates
> Backfill older shift group rosters (before `<GROUP_CUTOFF>`) and historical daily duties, leaves, trainings, tours, and replacements (before `<RECORD_CUTOFF>`) from the attached Excel workbook using `backend/services/historical_roster_importer.py` in idempotent mode matching the live MongoDB schemas (`roster_group_history`, `employee_daily_collection`, `leave_request_collection`), without modifying existing live records on or after the cutoff dates.

## Full Reusable Specification
- **Input Workbook Sheets**:
  - `1_Group_Date_Long` (columns: `Date`, `Day`, `Month`, `Group`, `Scheduled Shift`, `Assigned Members`, `Actually On Duty`, `On Leave`, `Training`, `Tour / Other`, `Replacements`) — primary source for group membership spans, scheduled shifts, actual duty, leave, training, and tour records.
  - `5_Replacement_Log` (columns: `Date`, `Day`, `Month`, `Group`, `Scheduled Shift`, `Absent / Replaced Member`, `Member Status`, `Replacement Person`, `Source Type (Shift vs Outside)`, `Source Detail`) — primary source for replacements.
  - `2_Group_Date_Matrix`, `3_Date_Shift_View`, `4_Date_Summary_View` — cross-reference views.
- **Database Mapping (Exact Live Schemas)**:
  1. `roster_group_history` (dates `< group_cutoff`, e.g., `2026-06-01`): contiguous spans per `(groupName, member_ids)` with `shiftInCharge`, `members`, `isActive: False`, `dataSource`.
  2. `employee_daily_collection` (dates `< record_cutoff`, e.g., `2026-09-01`): inserts missing daily rows and enriches existing rows with missing leave/training/tour fields; preserves existing live app records. Outside-shift replacements create `replacementDuty: True` daily docs; cross-shift replacements preserve regular shift duty and attach `additionalReplacementDuty`.
  3. `leave_request_collection` (dates `< record_cutoff`, e.g., `2026-09-01`): upserts approved leave documents (`finalStatus: "Approved"`, `deptApprovalStatus: "Approved"`, `sicApprovalStatus: "Forwarded"`) and links `replacement` when present.
- **Safety Rules**:
  - Always run `preview_historical_backfill(...)` first to confirm `unmatched_names == []`.
  - Add any new abbreviated Excel name aliases to `NAME_ALIASES` in `backend/services/historical_roster_importer.py` before applying.
  - Never overwrite live records on or after the cutoff dates.
  - Admin can also upload and run this directly from the **Historical Excel Backfill** section in the Admin UI (`/crew/admin/shift-history`) via:
    - `POST /api/crew/admin/historical-backfill/preview`
    - `POST /api/crew/admin/historical-backfill/apply`

