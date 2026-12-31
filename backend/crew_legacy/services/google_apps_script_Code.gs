/**
 * COMPASS / RTG Portal — Google Sheets Semi-Live Calendar & Input Bridge
 * Paste into Extensions -> Apps Script of your "Duty Roster" Google Sheet,
 * then Deploy -> Manage deployments -> Edit -> New version -> Deploy.
 */

const SHARED_SECRET = ""; // Optional: set a secret string and match it in COMPASS google_sheet_config
const DEFAULT_LEAVE_FORM_URL = ""; // Optional: external Google Form URL (if empty, uses built-in ?view=form)

function _checkSecret(params, body) {
  if (!SHARED_SECRET) return true;
  const supplied = (params && params.secret) || (body && body.secret) || "";
  return supplied === SHARED_SECRET;
}

function _json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function _resolvedFormUrl(overrideUrl) {
  const explicit = String(overrideUrl || PropertiesService.getScriptProperties().getProperty("LEAVE_FORM_URL") || DEFAULT_LEAVE_FORM_URL || "").trim();
  if (explicit) return explicit;
  const svcUrl = ScriptApp.getService().getUrl();
  return svcUrl ? svcUrl + "?view=form" : "";
}

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("COMPASS")
    .addItem("Open Leave / Half-Duty Form", "openLeaveFormShortcut")
    .addToUi();
}

function openLeaveFormShortcut() {
  const url = _resolvedFormUrl("");
  if (!url) {
    SpreadsheetApp.getUi().alert("Deploy the Web App once so the Form URL is active.");
    return;
  }
  const html = HtmlService.createHtmlOutput(
    `<script>window.open("${url}", "_blank");google.script.host.close();</script><p>Opening <a href="${url}" target="_blank">Leave & Half-Duty Form</a>...</p>`
  ).setWidth(340).setHeight(95);
  SpreadsheetApp.getUi().showModalDialog(html, "Leave & Half-Duty Form");
}

function _ensurePendingInputsSheet(ss) {
  const sheet = ss.getSheetByName("Pending_Inputs") || ss.insertSheet("Pending_Inputs", ss.getNumSheets());
  const expected = ["Timestamp", "Email", "EmployeeID", "Action", "Date", "EndDate", "LeaveType", "Remarks", "SyncStatus", "SyncNote"];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(expected);
    return sheet;
  }
  const hdr = sheet.getRange(1, 1, 1, Math.max(10, sheet.getLastColumn())).getValues()[0];
  if (String(hdr[6] || "").trim() !== "LeaveType") {
    // Upgrade legacy 8-col layout (or mixed rows) to 10-col layout without losing data
    const rows = sheet.getDataRange().getValues();
    const upgraded = [expected];
    for (let r = 1; r < rows.length; r++) {
      const row = rows[r];
      const looks10Col = String(row[8] || "").trim().toUpperCase() === "PENDING"
        || String(row[8] || "").trim().toUpperCase() === "APPLIED"
        || String(row[8] || "").trim().toUpperCase() === "REJECTED"
        || String(row[6] || "").trim().length > 0 && row.length >= 9;
      if (looks10Col) {
        upgraded.push([
          row[0] || "", row[1] || "", row[2] || "", row[3] || "",
          row[4] || "", row[5] || "", row[6] || "", row[7] || "",
          row[8] || "PENDING", row[9] || "",
        ]);
      } else {
        upgraded.push([
          row[0] || "", row[1] || "", row[2] || "", row[3] || "",
          row[4] || "", row[4] || "", "", row[5] || "",
          row[6] || "PENDING", row[7] || "",
        ]);
      }
    }
    sheet.clear();
    sheet.getRange(1, 1, upgraded.length, 10).setValues(upgraded);
  }
  return sheet;
}

function submitExternalForm(formData) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = _ensurePendingInputsSheet(ss);
  sheet.appendRow([
    new Date(),
    String(formData.email || "").trim(),
    String(formData.employeeId || "").trim(),
    String(formData.action || "LEAVE_REQUEST").trim(),
    String(formData.date || "").trim(),
    String(formData.endDate || formData.date || "").trim(),
    String(formData.leaveType || "").trim(),
    String(formData.remarks || "").trim(),
    "PENDING",
    "",
  ]);
  return { ok: true, message: "Submitted! COMPASS will automatically process this request within 2 minutes." };
}

function _renderExternalForm() {
  const html = `<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>COMPASS — External Leave & Half-Duty Form</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #F1F5F9; margin: 0; padding: 20px; }
    .card { max-width: 460px; margin: 0 auto; background: #fff; border-radius: 12px; padding: 22px; box-shadow: 0 8px 24px rgba(15,23,42,.08); }
    h2 { margin: 0 0 6px; color: #0F172A; font-size: 19px; }
    p.sub { margin: 0 0 16px; color: #64748B; font-size: 12.5px; }
    label { display: block; font-size: 12px; font-weight: 700; color: #334155; margin: 10px 0 4px; }
    input, select, textarea { width: 100%; box-sizing: border-box; padding: 9px 10px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 13.5px; }
    button { width: 100%; margin-top: 16px; padding: 11px; border: 0; border-radius: 8px; background: #0057B7; color: #fff; font-weight: 800; font-size: 14px; cursor: pointer; }
    button:disabled { opacity: .6; }
    .msg { margin-top: 12px; padding: 10px; border-radius: 8px; font-size: 12.5px; display: none; }
    .ok { background: #DCFCE7; color: #166534; }
    .err { background: #FEE2E2; color: #991B1B; }
  </style>
</head>
<body>
  <div class="card">
    <h2>COMPASS — External Request Form</h2>
    <p class="sub">Submit Leave or Night Replacement Half-Duty Declaration from outside the office.</p>
    <form id="f" onsubmit="return sendForm(event)">
      <label>Employee ID *</label>
      <input name="employeeId" placeholder="e.g. 00300" required />
      <label>Registered Email *</label>
      <input name="email" type="email" placeholder="name@grid-india.in" required />
      <label>Request Type *</label>
      <select name="action" id="actionSel" onchange="toggleLeaveFields()">
        <option value="LEAVE_REQUEST">Leave Application Request</option>
        <option value="HALF_DUTY_DECLARATION">Night Replacement — Half-Duty Declaration (C-OFF)</option>
      </select>
      <div id="leaveFields">
        <label>Leave Type *</label>
        <select name="leaveType" id="leaveTypeSel">
          <option value="CL">CL (Casual Leave)</option>
          <option value="EL">EL (Earned Leave)</option>
          <option value="HPL">HPL (Half Pay Leave)</option>
          <option value="C-OFF">C-OFF (Compensatory Off)</option>
          <option value="Paternity Leave">Paternity Leave</option>
          <option value="Special Leave">Special Leave</option>
        </select>
      </div>
      <label>From Date *</label>
      <input name="date" type="date" required />
      <div id="endDateWrap">
        <label>To Date (optional, for multi-day leave)</label>
        <input name="endDate" type="date" />
      </div>
      <label>Reason / Remarks</label>
      <textarea name="remarks" rows="3" placeholder="Reason for leave or half-duty declaration"></textarea>
      <button id="btn" type="submit">Submit Request</button>
      <div id="msg" class="msg"></div>
    </form>
  </div>
  <script>
    function toggleLeaveFields() {
      var isLeave = document.getElementById('actionSel').value === 'LEAVE_REQUEST';
      document.getElementById('leaveFields').style.display = isLeave ? 'block' : 'none';
      document.getElementById('endDateWrap').style.display = isLeave ? 'block' : 'none';
    }
    toggleLeaveFields();
    function sendForm(e) {
      e.preventDefault();
      var btn = document.getElementById('btn');
      var msg = document.getElementById('msg');
      btn.disabled = true; btn.textContent = 'Submitting...';
      var f = document.getElementById('f');
      var payload = {
        employeeId: f.employeeId.value,
        email: f.email.value,
        action: f.action.value,
        leaveType: f.action.value === 'LEAVE_REQUEST' ? f.leaveType.value : '',
        date: f.date.value,
        endDate: f.action.value === 'LEAVE_REQUEST' ? (f.endDate.value || f.date.value) : f.date.value,
        remarks: f.remarks.value
      };
      google.script.run
        .withSuccessHandler(function(res) {
          btn.disabled = false; btn.textContent = 'Submit Request';
          msg.className = 'msg ok'; msg.style.display = 'block';
          msg.textContent = res.message || 'Submitted!';
          f.reset();
        })
        .withFailureHandler(function(err) {
          btn.disabled = false; btn.textContent = 'Submit Request';
          msg.className = 'msg err'; msg.style.display = 'block';
          msg.textContent = err.message || 'Submission failed';
        })
        .submitExternalForm(payload);
      return false;
    }
  </script>
</body>
</html>`;
  return HtmlService.createHtmlOutput(html).setTitle("COMPASS — External Request Form");
}

function _dutyColor(duty, isLeave, isReplacement) {
  const u = String(duty || "").toUpperCase();
  if (isLeave) return { bg: "#FEE2E2", fg: "#991B1B" };
  if (isReplacement) return { bg: "#DBEAFE", fg: "#1E40AF" };
  if (u.indexOf("MORNING") >= 0 || u === "M1" || u === "M2") return { bg: "#DCFCE7", fg: "#166534" };
  if (u.indexOf("EVENING") >= 0 || u === "E1" || u === "E2") return { bg: "#FEF3C7", fg: "#92400E" };
  if (u.indexOf("NIGHT") >= 0 || u === "N1" || u === "N2") return { bg: "#E0E7FF", fg: "#3730A3" };
  if (u === "OFF" || u === "O1" || u === "O2") return { bg: "#F1F5F9", fg: "#475569" };
  return { bg: "#FFFFFF", fg: "#0F172A" };
}

function doGet(e) {
  const params = (e && e.parameter) || {};
  if (params.view === "form") {
    return _renderExternalForm();
  }
  if (!_checkSecret(params, null)) return _json({ status: "error", message: "Unauthorized" });

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const action = params.action || "status";

  if (action === "pull_pending") {
    const sheet = _ensurePendingInputsSheet(ss);
    const values = sheet.getDataRange().getValues();
    const pending = [];
    for (let r = 1; r < values.length; r++) {
      const hasNewCols = values[0] && String(values[0][6] || "").trim() === "LeaveType";
      const statusCol = hasNewCols ? 8 : 6;
      const status = String(values[r][statusCol] || "").trim().toUpperCase();
      if (!status || status === "PENDING") {
        const fmt = (v) => v instanceof Date ? Utilities.formatDate(v, Session.getScriptTimeZone(), "yyyy-MM-dd") : String(v || "").trim();
        pending.push({
          row: r + 1,
          timestamp: values[r][0],
          email: values[r][1],
          employeeId: String(values[r][2] || "").trim(),
          action: String(values[r][3] || "").trim(),
          date: fmt(values[r][4]),
          endDate: hasNewCols ? fmt(values[r][5]) : fmt(values[r][4]),
          leaveType: hasNewCols ? String(values[r][6] || "").trim() : "",
          remarks: String(values[r][hasNewCols ? 7 : 5] || "").trim(),
        });
      }
    }
    return _json({ status: "ok", pending: pending });
  }

  return _json({
    status: "ok",
    spreadsheet: ss.getName(),
    formUrl: _resolvedFormUrl(""),
    sheets: ss.getSheets().map((s) => s.getName()),
  });
}

function _parseMonthTabKey_(name) {
  const m = String(name || '').trim().match(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s*['’]?\s*(\d{2,4})$/i);
  if (!m) return null;
  const months = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
  const mo = months[m[1].toLowerCase().slice(0, 3)];
  let yr = parseInt(m[2], 10);
  if (yr < 100) yr += 2000;
  return yr * 100 + mo;
}

function _sortMonthlySheetsChronologically_(ss) {
  const sheets = ss.getSheets();
  const monthly = [];
  const other = [];
  sheets.forEach((s) => {
    const key = _parseMonthTabKey_(s.getName());
    if (key !== null) monthly.push({ sheet: s, key: key });
    else other.push(s);
  });
  if (monthly.length < 2) return;
  monthly.sort((a, b) => a.key - b.key);
  const ordered = monthly.map((x) => x.sheet).concat(other);
  if (sheets.map((s) => s.getName()).join('||') === ordered.map((s) => s.getName()).join('||')) return;
  ordered.forEach((s, idx) => {
    ss.setActiveSheet(s);
    ss.moveActiveSheet(idx + 1);
  });
}

function doPost(e) {
  const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
  if (!_checkSecret((e && e.parameter) || {}, body)) {
    return _json({ status: "error", message: "Unauthorized" });
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const action = body.action || (body.updates ? "sync_month" : "");

  if (action === "ack_inputs") {
    const sheet = ss.getSheetByName("Pending_Inputs");
    if (!sheet) return _json({ status: "ok", updated: 0 });
    const acks = body.acks || [];
    acks.forEach((a) => {
      if (a.row >= 2) {
        const hdr = sheet.getRange(1, 1, 1, Math.max(10, sheet.getLastColumn())).getValues()[0];
        const isNew = String(hdr[6] || "").trim() === "LeaveType";
        sheet.getRange(a.row, isNew ? 9 : 7).setValue(a.status || "APPLIED");
        sheet.getRange(a.row, isNew ? 10 : 8).setValue(a.note || "");
      }
    });
    return _json({ status: "success", updated: acks.length });
  }

  const sheetName = body.sheetName;
  if (!sheetName) return _json({ status: "error", message: "sheetName is required" });

  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) sheet = ss.insertSheet(sheetName, ss.getNumSheets());
  _sortMonthlySheetsChronologically_(ss);

  const updates = body.updates || [];
  const days = body.days || [];
  const employees = body.employees || [];
  if (body.leaveFormUrl) {
    PropertiesService.getScriptProperties().setProperty("LEAVE_FORM_URL", String(body.leaveFormUrl).trim());
  }
  const formUrl = _resolvedFormUrl(body.leaveFormUrl);

  if (body.forceRecreate || (sheet.getLastRow() <= 2 && days.length && employees.length)) {
    sheet.clear();
    const totalCols = 4 + days.length;
    const syncedAt = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "dd MMM yyyy HH:mm");

    // Row 1: Semi-live status + Leave Application Google Form shortcut
    const bannerRow = new Array(totalCols).fill("");
    bannerRow[0] = "COMPASS Roster — " + sheetName;
    bannerRow[2] = "Last Synced: " + syncedAt;
    bannerRow[4] = formUrl
      ? '=HYPERLINK("' + formUrl + '", "📝 Open Leave & Half-Duty Form")'
      : "Use COMPASS -> Open Leave / Half-Duty Form";
    const bannerRange = sheet.getRange(1, 1, 1, totalCols);
    bannerRange.setValues([bannerRow]);
    bannerRange.setBackground("#EFF6FF").setFontColor("#1E3A8A").setFontWeight("bold").setVerticalAlignment("middle");
    sheet.setRowHeight(1, 28);

    // Row 2: Frozen Table Header
    const header = ["Employee ID", "Name", "Designation", "Group"].concat(days);
    const headerRange = sheet.getRange(2, 1, 1, header.length);
    headerRange.setNumberFormat("@");
    headerRange.setValues([header]).setFontWeight("bold").setBackground("#0F172A").setFontColor("#FFFFFF").setVerticalAlignment("middle").setWrap(true);
    sheet.setRowHeight(2, 28);
    sheet.setFrozenRows(2);
    sheet.setFrozenColumns(4);

    // Build rows with a dark demarcation line between every 2 groups
    const allRows = [];
    const dividerRowIndices = [];
    let currentGroup = null;
    employees.forEach((emp) => {
      const grp = String(emp.groupName || "Replacement / Other").trim();
      if (grp !== currentGroup) {
        currentGroup = grp;
        const divRow = new Array(totalCols).fill("");
        divRow[0] = "▶ " + grp;
        allRows.push(divRow);
        dividerRowIndices.push(3 + allRows.length - 1);
      }
      const empRow = new Array(totalCols).fill("");
      empRow[0] = String(emp.employeeId || "");
      empRow[1] = emp.employeeName || "";
      empRow[2] = emp.designation || "";
      empRow[3] = grp;
      allRows.push(empRow);
    });

    if (allRows.length) {
      sheet.getRange(3, 1, allRows.length, 1).setNumberFormat("@");
      const bodyRange = sheet.getRange(3, 1, allRows.length, totalCols);
      bodyRange.setValues(allRows);
      bodyRange.setWrap(true).setVerticalAlignment("middle");
      sheet.getRange(3, 5, allRows.length, days.length).setHorizontalAlignment("center");
      sheet.setRowHeights(3, allRows.length, 32);

      // Dark demarcation bar & thick dark line between groups
      dividerRowIndices.forEach((rowIdx) => {
        const divRange = sheet.getRange(rowIdx, 1, 1, totalCols);
        divRange.setBackground("#1E293B").setFontColor("#FFFFFF").setFontWeight("bold");
        divRange.setBorder(true, false, true, false, false, false, "#020617", SpreadsheetApp.BorderStyle.SOLID_THICK);
        sheet.setRowHeight(rowIdx, 24);
      });
    }

    sheet.setColumnWidth(1, 88);
    sheet.setColumnWidth(2, 165);
    sheet.setColumnWidth(3, 130);
    sheet.setColumnWidth(4, 135);
    for (let c = 5; c <= totalCols; c++) {
      sheet.setColumnWidth(c, 118);
    }
  }

  const data = sheet.getDataRange().getValues();
  if (data.length < 2) return _json({ status: "success", sheetUpdated: sheetName, cellsUpdated: 0 });

  const headerIdx = String(data[1] && data[1][0] || "").trim() === "Employee ID" ? 1 : 0;
  const headerRow = data[headerIdx].map((v) => v instanceof Date
    ? Utilities.formatDate(v, Session.getScriptTimeZone(), "yyyy-MM-dd")
    : String(v || "").trim());
  const colByDate = {};
  for (let c = 4; c < headerRow.length; c++) {
    if (headerRow[c]) colByDate[headerRow[c]] = c;
  }

  const rowByEmp = {};
  for (let r = headerIdx + 1; r < data.length; r++) {
    const eid = String(data[r][0] || "").trim();
    if (!eid || eid.indexOf("▶") === 0) continue;
    rowByEmp[eid] = r;
    const stripped = eid.replace(/^0+/, "");
    if (stripped && rowByEmp[stripped] === undefined) rowByEmp[stripped] = r;
  }

  let cellsUpdated = 0;
  const numRows = data.length;
  const numCols = headerRow.length;
  const bgGrid = sheet.getRange(1, 1, numRows, numCols).getBackgrounds();
  const fgGrid = sheet.getRange(1, 1, numRows, numCols).getFontColors();

  updates.forEach((u) => {
    const rawEid = String(u.employeeId || "").trim();
    const r = rowByEmp[rawEid] !== undefined ? rowByEmp[rawEid] : rowByEmp[rawEid.replace(/^0+/, "")];
    const c = colByDate[String(u.date || "").trim()];
    if (r === undefined || c === undefined) return;
    const text = u.note ? `${u.duty}\n(${u.note})` : String(u.duty || "");
    data[r][c] = text;
    const colors = _dutyColor(u.duty, u.isLeave, u.isReplacement);
    bgGrid[r][c] = colors.bg;
    fgGrid[r][c] = colors.fg;
    cellsUpdated++;
  });

  if (cellsUpdated > 0) {
    const startRow = headerIdx + 2;
    const dataRowCount = numRows - (headerIdx + 1);
    const updateRange = sheet.getRange(startRow, 1, dataRowCount, numCols);
    updateRange.setValues(data.slice(headerIdx + 1));
    updateRange.setBackgrounds(bgGrid.slice(headerIdx + 1));
    updateRange.setFontColors(fgGrid.slice(headerIdx + 1));
    updateRange.setWrap(true).setVerticalAlignment("middle");
  }

  return _json({ status: "success", sheetUpdated: sheetName, cellsUpdated: cellsUpdated });
}
