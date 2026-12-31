import { useEffect, useMemo, useRef, useState } from "react";
import dayjs from "dayjs";
import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { ArrowLeftRight, CalendarRange, CheckCircle2, Clock, RefreshCw, Scale, UserCheck, X } from "lucide-react";
import api from "../../crewLegacy/api";

const Field = ({ label, children, helper }) => (
  <Box sx={{ minWidth: 0 }}>
    <Typography sx={{ mb: .65, color: "#334155", fontSize: 12, lineHeight: 1.25, fontWeight: 850 }}>{label}</Typography>
    {children}
    {helper && <Typography sx={{ mt: .45, color: "#64748B", fontSize: 10.5 }}>{helper}</Typography>}
  </Box>
);

const employeeLabel = (item) => (
  `${item?.name || item?.employeeId || "-"} (${item?.employeeId || "-"}) · ${item?.assignedDuty || "No duty"} · ${item?.groupName || "No group"}`
);

const SHIFT_OPTIONS = ["Morning", "Evening", "Night", "M1", "M2", "E1", "E2", "N1", "N2"];

const isShiftPerson = (item) => {
  if (!item) return false;
  const grp = String(item.groupName || item.rosterGroup || "").toLowerCase();
  const duty = String(item.assignedDuty || item.shift || "").toLowerCase();
  if (/group[- ]?[1-4]/.test(grp)) return true;
  if (["morning", "evening", "night", "m1", "m2", "e1", "e2", "n1", "n2", "off", "o1", "o2"].includes(duty)) return true;
  return false;
};

export default function DutyReassignmentPanel({
  initialDate,
  initialMode = "exchange",
  initialEmployeeId = "",
  initialLeave = null,
  initialRequestId = "",
  onChanged,
  defaultExpanded = true,
}) {
  const urlParams = useMemo(() => new URLSearchParams(window.location.search), []);
  const urlDate = urlParams.get("date");
  const urlMode = urlParams.get("mode");
  const urlEmployeeId = urlParams.get("employeeId");
  const urlShift = urlParams.get("shift");

  const [date, setDate] = useState(initialDate || urlDate || dayjs().format("YYYY-MM-DD"));
  const [role, setRole] = useState({});
  const [mode, setMode] = useState(urlMode || initialMode);
  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [history, setHistory] = useState([]);
  const [exchangeRequests, setExchangeRequests] = useState([]);
  const [firstId, setFirstId] = useState(initialEmployeeId || urlEmployeeId || "");
  const [secondId, setSecondId] = useState("");
  const [secondDate, setSecondDate] = useState(initialDate || urlDate || dayjs().format("YYYY-MM-DD"));
  const [secondDateEmployees, setSecondDateEmployees] = useState([]);
  const [destinationDate, setDestinationDate] = useState(dayjs(initialDate || urlDate || undefined).add(1, "day").format("YYYY-MM-DD"));
  const [destinationDuty, setDestinationDuty] = useState(urlShift || "Morning");
  const [destinationEmployees, setDestinationEmployees] = useState([]);
  const [vacancyCandidates, setVacancyCandidates] = useState([]);
  const [dutyDebits, setDutyDebits] = useState([]);
  const [balanceAction, setBalanceAction] = useState("defer");
  const [debitId, setDebitId] = useState("");
  const [leaveId, setLeaveId] = useState(initialLeave?.id || "");
  const [vacancyReplacementId, setVacancyReplacementId] = useState("");
  const [actingSICId, setActingSICId] = useState("");
  const [reason, setReason] = useState("");
  const [notice, setNotice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [requestsLoaded, setRequestsLoaded] = useState(false);
  const [viewingExchange, setViewingExchange] = useState(null);
  const approvalsFocused = useRef(false);
  const focusApprovals = new URLSearchParams(window.location.search).get("focus") === "approvals";

  const isDICOrReportingOfficer = Boolean(
    role.isAdmin || role.isDeptIC || role.isLeaveAuthority || role.isReportingOfficer || role.isHOD
  );
  const canManage = Boolean(role.isAdmin || role.isDeptIC || role.isLeaveAuthority || role.isReportingOfficer || role.isHOD);
  const actorId = String(role.employeeId || "");

  const load = async () => {
    setLoading(true);
    try {
      const roleResult = await api.get("/leave/my-role");
      const nextRole = roleResult.data || {};
      const manager = Boolean(nextRole.isAdmin || nextRole.isDeptIC || nextRole.isLeaveAuthority || nextRole.isReportingOfficer || nextRole.isHOD);
      const requests = [
        api.get("/replacement/duty-switch/options", { params: { date } }),
        api.get("/replacement/duty-switch/exchange-requests", { params: { status: "Pending" } }),
      ];
      if (manager) {
        requests.push(api.get("/replacement/pending"));
        requests.push(api.get("/replacement/duty-switch/history", {
          params: {
            startDate: dayjs(date).subtract(30, "day").format("YYYY-MM-DD"),
            endDate: dayjs(date).add(90, "day").format("YYYY-MM-DD"),
          },
        }));
        requests.push(api.get("/replacement/duty-switch/debits", { params: { authorityDate: date } }));
      }
      const [optionResult, exchangeResult, leaveResult, historyResult, debitResult] = await Promise.all(requests);
      setRole(nextRole);
      setEmployees(optionResult.data || []);
      setExchangeRequests(exchangeResult.data || []);
      setRequestsLoaded(true);
      const fetchedLeaves = leaveResult?.data || [];
      setLeaves(
        initialLeave && !fetchedLeaves.some((item) => item.id === initialLeave.id)
          ? [...fetchedLeaves, initialLeave]
          : fetchedLeaves
      );
      setHistory(historyResult?.data || []);
      setDutyDebits(debitResult?.data || []);
      setFirstId((current) => current || (manager ? (urlEmployeeId || "") : String(nextRole.employeeId || "")));
      setMode((current) => urlMode || (manager ? current : "exchange"));
    } catch (error) {
      setNotice({ severity: "error", text: error.response?.data?.detail || "Duty reassignment data could not be loaded." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [date]);

  useEffect(() => {
    if (!focusApprovals || !requestsLoaded || approvalsFocused.current) return;
    approvalsFocused.current = true;
    document.getElementById("duty-exchange-approvals")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [focusApprovals, requestsLoaded]);

  useEffect(() => {
    if (!initialRequestId || !exchangeRequests.some((item) => String(item.id) === String(initialRequestId))) return;
    window.setTimeout(() => document.getElementById(`duty-exchange-request-${initialRequestId}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 180);
  }, [exchangeRequests, initialRequestId]);

  useEffect(() => {
    setSecondDate((prev) => prev || date);
  }, [date]);

  useEffect(() => {
    if (mode !== "exchange" || !secondDate || secondDate === date) {
      setSecondDateEmployees([]);
      return;
    }
    api.get("/replacement/duty-switch/options", { params: { date: secondDate } })
      .then((result) => setSecondDateEmployees(result.data || []))
      .catch(() => setSecondDateEmployees([]));
  }, [mode, secondDate, date]);

  useEffect(() => {
    if (!canManage || mode !== "cross_date" || !destinationDate) {
      setDestinationEmployees([]);
      return;
    }
    api.get("/replacement/duty-switch/options", { params: { date: destinationDate } })
      .then((result) => setDestinationEmployees(result.data || []))
      .catch((error) => {
        setDestinationEmployees([]);
        setNotice({ severity: "error", text: error.response?.data?.detail || "Destination-date duties could not be loaded." });
      });
  }, [canManage, mode, destinationDate]);

  useEffect(() => {
    if (!canManage || !["vacancy", "additional", "single"].includes(mode) || !date) {
      setVacancyCandidates([]);
      return;
    }
    api.get("/replacement/duty-switch/vacancy/candidates", { params: { date } })
      .then((result) => setVacancyCandidates(result.data || []))
      .catch((error) => {
        setVacancyCandidates([]);
        setNotice({ severity: "error", text: error.response?.data?.detail || "Candidates could not be loaded." });
      });
  }, [canManage, mode, date]);

  const allAvailableEmployees = useMemo(() => {
    if (vacancyCandidates.length) {
      return vacancyCandidates;
    }
    return employees;
  }, [vacancyCandidates, employees]);

  const first = allAvailableEmployees.find((item) => item.employeeId === firstId) || employees.find((item) => item.employeeId === firstId);
  const exchangeSourceList = (mode === "exchange" && secondDate && secondDate !== date) ? secondDateEmployees : employees;
  const second = (mode === "exchange" && secondDate && secondDate !== date)
    ? secondDateEmployees.find((item) => item.employeeId === secondId)
    : (allAvailableEmployees.find((item) => item.employeeId === secondId) || employees.find((item) => item.employeeId === secondId));
  const destinationAssignment = destinationEmployees.find((item) => item.employeeId === firstId);
  const selectedLeave = leaves.find((item) => item.id === leaveId);
  const vacantDuties = useMemo(
    () => employees.filter((item) => item.replacementRequired && item.vacatedDuty && !item.vacancyReplacement?.employeeId),
    [employees],
  );
  const leavesForSourceDate = leaves.filter((item) => item.date === date);
  const leavesForDestinationDate = leaves.filter((item) => item.date === destinationDate);

  useEffect(() => {
    if (mode === "cross_date" && leaveId && !leaves.some(item => item.id === leaveId && item.date === destinationDate)) {
      setLeaveId("");
      setVacancyReplacementId("");
    }
  }, [mode, leaveId, leaves, destinationDate]);
  const exchangeEmployees = useMemo(
    () => exchangeSourceList.filter((item) => item.employeeId !== firstId && !item.onLeave && isShiftPerson(item)),
    [exchangeSourceList, firstId],
  );
  const vacancyEmployees = useMemo(
    () => vacancyCandidates.filter((item) => item.employeeId !== firstId && !item.onLeave),
    [vacancyCandidates, firstId],
  );
  const employeeDebits = useMemo(
    () => dutyDebits.filter((item) => String(item.employeeId) === String(firstId)),
    [dutyDebits, firstId],
  );
  const selectedDebit = employeeDebits.find((item) => item.id === debitId);
  const sourceSICMoved = Boolean(
    canManage
    && mode === "cross_date"
    && first?.isSIC
    && (
      destinationDate !== date
      || (destinationDuty && String(destinationDuty).toUpperCase() !== String(first.assignedDuty || "").toUpperCase())
    )
  );
  const actingSICCandidates = useMemo(
    () => employees.filter((item) => (
      item.employeeId !== firstId
      && !item.onLeave
      && item.groupName === first?.groupName
      && SHIFT_OPTIONS.includes(item.assignedDuty)
    )),
    [employees, firstId, first?.groupName],
  );

  const save = async () => {
    if (!reason.trim()) {
      setNotice({ severity: "warning", text: "Enter the reason before saving." });
      return;
    }
    setLoading(true);
    try {
      if (mode === "single") {
        if (!canManage || !firstId || !leaveId) throw new Error("Select the replacement employee and pending leave.");
        await api.put(`/replacement/assign/${leaveId}`, {
          replacementEmployeeId: firstId,
          mode: "normal",
          halfDuty: false,
          reason: reason.trim(),
        });
        setNotice({ severity: "success", text: "Leave duty replaced; the employee's original duty was removed." });
      } else if (mode === "additional") {
        if (!canManage || !firstId) throw new Error("Select the additional manpower employee.");
        if (!destinationDuty) throw new Error("Select the shift duty to assign.");
        if (leaveId) {
          await api.put(`/replacement/assign/${leaveId}`, {
            replacementEmployeeId: firstId,
            mode: "double",
            halfDuty: false,
            reason: reason.trim(),
          });
          setNotice({ severity: "success", text: "Additional leave-replacement duty assigned and recorded." });
        } else {
          const result = await api.put("/replacement/duty-switch/additional-manpower", {
            employeeId: firstId,
            date,
            assignedDuty: destinationDuty,
            mode: "double",
            reason: reason.trim(),
          });
          setNotice({ severity: "success", text: result.data?.message || "Additional manpower successfully deployed." });
        }
      } else if (mode === "vacancy") {
        if (!canManage || !firstId || !secondId) throw new Error("Select the vacant duty and additional manpower.");
        const result = await api.put("/replacement/duty-switch/vacancy/assign", {
          date,
          vacantEmployeeId: firstId,
          replacementEmployeeId: secondId,
          reason: reason.trim(),
        });
        setNotice({ severity: "success", text: result.data?.message || "Vacant duty assigned successfully." });
      } else if (mode === "exchange") {
        if (!firstId || !secondId) throw new Error("Select both employees for the exchange.");
        const targetDate = secondDate || date;
        const result = await api.put("/replacement/duty-switch/exchange", {
          date,
          secondDate: targetDate,
          firstEmployeeId: firstId,
          secondEmployeeId: secondId,
          reason: reason.trim(),
        });
        setNotice({
          severity: "success",
          text: result.data?.pendingApproval
            ? "Duty exchange requested. It now requires the other employee, both SICs, and final DIC approval."
            : "Both employees’ duties and groups were exchanged.",
        });
      } else if (mode === "balance") {
        if (!canManage || !firstId) throw new Error("Select an employee.");
        if (balanceAction === "defer") {
          const result = await api.put("/replacement/duty-switch/defer", {
            employeeId: firstId,
            date,
            reason: reason.trim(),
          });
          setNotice({ severity: "success", text: result.data?.message || "Duty changed to OFF and debit recorded." });
        } else {
          if (!debitId || !destinationDuty) throw new Error("Select an outstanding debit and settlement shift.");
          const result = await api.put(`/replacement/duty-switch/debits/${debitId}/settle`, {
            destinationDate: date,
            assignedDuty: destinationDuty,
            reason: reason.trim(),
          });
          setNotice({ severity: "success", text: result.data?.message || "Outstanding duty debit settled." });
        }
      } else {
        if (!canManage || !firstId || !destinationDate) throw new Error("Select an employee and destination date.");
        if (leaveId && selectedLeave?.date !== destinationDate) throw new Error("Select a leave vacancy on the destination duty date.");
        if (!destinationAssignment) throw new Error("The employee has no roster duty on the destination date.");
        const result = await api.put("/replacement/duty-switch/cross-date", {
          employeeId: firstId,
          sourceDate: date,
          destinationDate,
          destinationDuty: destinationDuty || first?.assignedDuty,
          leaveId: leaveId || undefined,
          vacancyReplacementEmployeeId: vacancyReplacementId || undefined,
          reason: reason.trim(),
        });
        if (sourceSICMoved && actingSICId) {
          await api.put("/replacement/duty-switch/acting-sic", {
            date,
            groupName: first.groupName,
            movedSICEmployeeId: firstId,
            actingSICEmployeeId: actingSICId,
            reason: reason.trim(),
          });
        }
        setNotice({
          severity: "success",
          text: [
            result.data?.singleAssignment ? "Single duty assigned and recorded." : "Duty moved across dates and recorded.",
            result.data?.linkedLeave ? `Replacement linked for ${result.data.linkedLeave.name || result.data.linkedLeave.employeeId}.` : "",
            result.data?.compOffAwarded ? "A C-OFF credit was added for duty on the OFF day." : "",
            sourceSICMoved && actingSICId ? "Acting SIC assigned for the source duty." : "",
          ].filter(Boolean).join(" "),
        });
      }
      setSecondId("");
      setLeaveId("");
      setVacancyReplacementId("");
      setActingSICId("");
      setDebitId("");
      setReason("");
      await load();
      if (mode === "cross_date" && destinationDate) {
        const refreshedDestination = await api.get("/replacement/duty-switch/options", { params: { date: destinationDate } });
        setDestinationEmployees(refreshedDestination.data || []);
      }
      onChanged?.();
    } catch (error) {
      setNotice({ severity: "error", text: error.response?.data?.detail || error.message || "The duty change could not be saved." });
    } finally {
      setLoading(false);
    }
  };

  const decideExchange = async (request, decision) => {
    let comment = "";
    if (decision === "reject") {
      comment = window.prompt("Enter the rejection comment:", "") ?? "";
      if (!comment.trim()) return;
    }
    setLoading(true);
    try {
      const result = await api.put(`/replacement/duty-switch/exchange-requests/${request.id}/decision`, {
        decision,
        comment: comment.trim(),
      });
      setNotice({ severity: "success", text: result.data?.message || "Duty-exchange decision recorded." });
      await load();
      onChanged?.();
    } catch (error) {
      setNotice({ severity: "error", text: error.response?.data?.detail || "Duty-exchange decision could not be recorded." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={0} sx={{ overflow: "hidden", borderRadius: 3, border: "1px solid #BFDBFE", background: "#FFFFFF", mb: 2.5, backgroundImage: "none !important" }}>
      <Box sx={{ px: { xs: 2, md: 3 }, py: 2, color: "#FFFFFF", background: "linear-gradient(105deg,#08103A 0%,#0057B7 65%,#0F6FDB 100%)" }}>
        <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} gap={1}>
          <Box>
            <Typography sx={{ fontSize: 19, fontWeight: 950 }}>Duty Switching & Reassignment</Typography>
            <Typography sx={{ mt: .25, fontSize: 11.5, opacity: .9 }}>
              {canManage ? "Leave replacement, manpower exchange, or move one employee’s duty between dates." : "Exchange your duty with another available employee."}
            </Typography>
          </Box>
          <Button size="small" onClick={load} disabled={loading} startIcon={<RefreshCw size={14} />} sx={{ color: "#FFFFFF", border: "1px solid rgba(255,255,255,.55)", fontWeight: 850 }}>Refresh</Button>
        </Stack>
      </Box>

      <Box sx={{ p: { xs: 2, md: 2.5 } }}>
        {notice && <Alert severity={notice.severity} onClose={() => setNotice(null)} sx={{ mb: 2 }}>{notice.text}</Alert>}
        {initialLeave && mode === "exchange" && (
          <Alert severity="info" sx={{ mb: 2 }}>
            SIC leave coverage for <strong>{initialLeave.name}</strong> on <strong>{dayjs(initialLeave.date).format("DD MMM YYYY")}</strong>.
            Exchange manpower into <strong>{initialLeave.groupName}</strong>; acting-SIC selection will open after the exchange is saved.
          </Alert>
        )}
        {!canManage && mode === "exchange" && first && !isShiftPerson(first) && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            Duty exchange is available for Shift personnel only (Morning, Evening, Night duties / Shift Groups 1-4).
          </Alert>
        )}

        {canManage && <Box sx={{ mb: 2, p: 1.4, borderRadius: 2.2, border: "1px solid #D7E3F4", background: "#F8FBFF" }}>
          <Typography sx={{ mb: .7, color: "#334155", fontSize: 11, fontWeight: 950, letterSpacing: ".04em", textTransform: "uppercase" }}>What coverage action is required?</Typography>
          <FormControl fullWidth size="small">
            <Select value={mode} onChange={(event) => { const value = event.target.value; setMode(value); setSecondId(""); setLeaveId(""); setVacancyReplacementId(""); setActingSICId(""); setDebitId(""); if (value === "vacancy") setFirstId(""); }} sx={{ background: "#FFF", fontWeight: 850 }}>
              <MenuItem value="single">Replace an approved leave duty</MenuItem>
              <MenuItem value="additional">Add an additional Manpower / leave replacement</MenuItem>
              <MenuItem value="vacancy">Fill a vacant duty / add manpower</MenuItem>
              <MenuItem value="cross_date">Move or reallocate a duty to another date</MenuItem>
              <MenuItem value="exchange">Switch duties between two employees</MenuItem>
              <MenuItem value="balance">Defer or settle a duty credit/debit</MenuItem>
            </Select>
          </FormControl>
          <Typography sx={{ mt: .65, color: "#64748B", fontSize: 10.5 }}>Select the duty first. The remaining fields change automatically for replacement, additional manpower, reallocation or switching.</Typography>
        </Box>}

        <Grid container spacing={2}>
          <Grid item xs={12} md={2.2}>
            <Field label={mode === "cross_date" ? "Source duty date" : mode === "vacancy" ? "Vacancy date" : mode === "balance" ? (balanceAction === "defer" ? "Duty date to give OFF" : "Settlement duty date") : "Duty date"}>
              <input type="date" value={date} onChange={(event) => { setDate(event.target.value); setDestinationDate(dayjs(event.target.value).add(1, "day").format("YYYY-MM-DD")); setFirstId(canManage ? "" : actorId); setSecondId(""); setLeaveId(""); setVacancyReplacementId(""); setActingSICId(""); }} style={{ width: "100%", height: 40, padding: "0 11px", border: "1px solid #CBD5E1", borderRadius: 8, color: "#0F172A", background: "#FFFFFF", fontWeight: 750, boxSizing: "border-box" }} />
            </Field>
          </Grid>

          <Grid item xs={12} md={mode === "additional" ? 3.5 : mode === "single" ? 4.1 : mode === "cross_date" || mode === "balance" ? 4.6 : 3.5}>
            <Field label={mode === "additional" ? "Additional manpower employee" : mode === "single" ? "Replacement employee" : mode === "vacancy" ? "Vacant duty" : mode === "cross_date" ? "Employee whose duty will move" : mode === "balance" ? "Employee duty balance" : "First employee"} helper={!canManage ? "Your logged-in employee account" : undefined}>
              <FormControl fullWidth size="small">
                <Select value={firstId} disabled={!canManage} displayEmpty onChange={(event) => {
                  const employee = allAvailableEmployees.find((item) => item.employeeId === event.target.value) || employees.find((item) => item.employeeId === event.target.value);
                  setFirstId(event.target.value);
                  setDestinationDuty((current) => current || (SHIFT_OPTIONS.includes(employee?.assignedDuty) ? employee.assignedDuty : "Morning"));
                  setSecondId("");
                  setDebitId("");
                  setActingSICId("");
                }}>
                  <MenuItem value="" disabled>{mode === "additional" ? "Select additional manpower" : "Select employee"}</MenuItem>
                  {(mode === "vacancy"
                    ? vacantDuties
                    : mode === "exchange"
                      ? employees.filter((item) => !item.onLeave && isShiftPerson(item))
                      : ["additional", "single"].includes(mode)
                        ? allAvailableEmployees.filter((item) => !item.onLeave)
                        : employees.filter((item) => !item.onLeave)
                  ).map((item) => (
                    <MenuItem key={item.employeeId} value={item.employeeId}>
                      {mode === "vacancy"
                        ? `${item.name || item.employeeId} (${item.employeeId}) · ${item.vacatedDuty} vacancy · ${item.groupName || "No group"}`
                        : employeeLabel(item)}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Field>
          </Grid>

          {mode === "additional" && (
            <Grid item xs={12} md={2.3}>
              <Field label="Shift to deploy">
                <FormControl fullWidth size="small">
                  <Select value={destinationDuty || "Morning"} displayEmpty onChange={(event) => setDestinationDuty(event.target.value)}>
                    <MenuItem value="" disabled>Select shift</MenuItem>
                    {SHIFT_OPTIONS.map((duty) => (
                      <MenuItem key={duty} value={duty}>{duty}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Field>
            </Grid>
          )}

          {mode === "additional" ? (
            <Grid item xs={12} md={4.0}>
              <Field label="Link to leave vacancy (optional)" helper="Leave empty for surge / special event coverage">
                <FormControl fullWidth size="small">
                  <Select
                    value={leaveId}
                    displayEmpty
                    onChange={(event) => {
                      const selectedVal = event.target.value;
                      setLeaveId(selectedVal);
                      const leave = leavesForSourceDate.find((item) => item.id === selectedVal);
                      if (leave?.assignedDuty) {
                        setDestinationDuty(leave.assignedDuty);
                      }
                    }}
                  >
                    <MenuItem value="">Direct additional manpower (no leave link)</MenuItem>
                    {leavesForSourceDate.map((leave) => (
                      <MenuItem key={leave.id} value={leave.id}>
                        {leave.name} ({leave.employeeId}) · {leave.assignedDuty || "Duty"} · {leave.groupName}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Field>
            </Grid>
          ) : mode === "single" ? (
            <Grid item xs={12} md={5.7}>
              <Field label="Pending leave replacement duty">
                <FormControl fullWidth size="small">
                  <Select value={leaveId} displayEmpty onChange={(event) => setLeaveId(event.target.value)}>
                    <MenuItem value="" disabled>Select approved leave requiring replacement</MenuItem>
                    {leavesForSourceDate.map((leave) => (
                      <MenuItem key={leave.id} value={leave.id}>
                        {leave.name} ({leave.employeeId}) · {leave.assignedDuty || "Duty"} · {leave.groupName}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Field>
            </Grid>
          ) : mode === "exchange" ? (
            <>
              <Grid item xs={12} md={2.3}>
                <Field label="2nd duty date" helper={secondDate && secondDate !== date ? "Cross-day exchange" : "Same-day exchange"}>
                  <TextField
                    fullWidth
                    size="small"
                    type="date"
                    value={secondDate || date}
                    onChange={(event) => {
                      setSecondDate(event.target.value);
                      setSecondId("");
                    }}
                    InputLabelProps={{ shrink: true }}
                  />
                </Field>
              </Grid>
              <Grid item xs={12} md={4.0}>
                <Field label="Employee to exchange with">
                  <FormControl fullWidth size="small">
                    <Select value={secondId} displayEmpty onChange={(event) => setSecondId(event.target.value)}>
                      <MenuItem value="" disabled>Select employee on {dayjs(secondDate || date).format("DD MMM")}</MenuItem>
                      {exchangeEmployees.map((item) => <MenuItem key={item.employeeId} value={item.employeeId}>{employeeLabel(item)}</MenuItem>)}
                    </Select>
                  </FormControl>
                </Field>
              </Grid>
            </>
          ) : mode === "vacancy" ? (
            <Grid item xs={12} md={6.3}>
              <Field label="Additional manpower / replacement employee">
                <FormControl fullWidth size="small">
                  <Select value={secondId} displayEmpty onChange={(event) => setSecondId(event.target.value)}>
                    <MenuItem value="" disabled>Select employee to cover this vacant duty</MenuItem>
                    {vacancyEmployees.map((item) => <MenuItem key={item.employeeId} value={item.employeeId}>{employeeLabel(item)}</MenuItem>)}
                  </Select>
                </FormControl>
              </Field>
            </Grid>
          ) : mode === "balance" ? (
            <Grid item xs={12} md={5.2}>
              <Field label="Balance transaction" helper={balanceAction === "defer" ? "The selected working duty becomes OFF and duty balance increases by 1." : "Assign duty on this OFF date and reduce the selected outstanding balance by 1; no C-OFF is created."}>
                <Stack direction={{ xs: "column", md: "row" }} spacing={1}>
                  <FormControl fullWidth size="small">
                    <Select value={balanceAction} onChange={(event) => { setBalanceAction(event.target.value); setDebitId(""); setDestinationDuty(""); }}>
                      <MenuItem value="defer">Give OFF now (+1 duty debit)</MenuItem>
                      <MenuItem value="settle">Assign later duty (-1 duty debit)</MenuItem>
                    </Select>
                  </FormControl>
                  {balanceAction === "settle" && (
                    <>
                      <FormControl fullWidth size="small">
                        <Select value={debitId} displayEmpty onChange={(event) => {
                          const next = employeeDebits.find((item) => item.id === event.target.value);
                          setDebitId(event.target.value);
                          setDestinationDuty(next?.owedDuty || "");
                        }}>
                          <MenuItem value="" disabled>Select outstanding debit</MenuItem>
                          {employeeDebits.map((item) => <MenuItem key={item.id} value={item.id}>{dayjs(item.sourceDate).format("DD MMM YYYY")} · {item.owedDuty} · {item.reason}</MenuItem>)}
                        </Select>
                      </FormControl>
                      <FormControl sx={{ minWidth: 135 }} size="small">
                        <Select value={destinationDuty} displayEmpty onChange={(event) => setDestinationDuty(event.target.value)}>
                          <MenuItem value="" disabled>Shift</MenuItem>
                          {SHIFT_OPTIONS.map((duty) => <MenuItem key={duty} value={duty}>{duty}</MenuItem>)}
                        </Select>
                      </FormControl>
                    </>
                  )}
                </Stack>
              </Field>
            </Grid>
          ) : (
            <Grid item xs={12} md={3}>
              <Field label="Destination duty date" helper={destinationDate === date ? "Same date: only the selected duty will be assigned; no second duty is moved." : leaveId ? "The destination is an additional leave-replacement duty; the original source duty becomes vacant." : "Different dates: the two date assignments will be swapped; duty is not duplicated."}>
                <input type="date" value={destinationDate} onChange={(event) => { setDestinationDate(event.target.value); setLeaveId(""); setVacancyReplacementId(""); setActingSICId(""); }} style={{ width: "100%", height: 40, padding: "0 11px", border: "1px solid #CBD5E1", borderRadius: 8, color: "#0F172A", background: "#FFFFFF", fontWeight: 750, boxSizing: "border-box" }} />
              </Field>
            </Grid>
          )}

          {mode === "cross_date" && (
            <Grid item xs={12} md={2.2}>
              <Field label="Destination shift">
                <FormControl fullWidth size="small">
                  <Select value={destinationDuty} displayEmpty onChange={(event) => { setDestinationDuty(event.target.value); setActingSICId(""); }}>
                    <MenuItem value="" disabled>Select shift</MenuItem>
                    {SHIFT_OPTIONS.map((duty) => <MenuItem key={duty} value={duty}>{duty}</MenuItem>)}
                  </Select>
                </FormControl>
              </Field>
            </Grid>
          )}

          {sourceSICMoved && (
            <Grid item xs={12}>
              <Alert severity="warning" sx={{ mb: 1, fontWeight: 800 }}>
                {first?.name || firstId} is the SIC for {first?.groupName}. Select an Acting SIC because this SIC is being placed on another date or duty.
              </Alert>
              <Field label="Acting SIC for the original duty" helper={`Candidates rostered in ${first?.groupName || "the affected group"} on ${dayjs(date).format("DD MMM YYYY")}.`}>
                <FormControl fullWidth size="small">
                  <Select value={actingSICId} displayEmpty onChange={(event) => setActingSICId(event.target.value)}>
                    <MenuItem value="">Assign Acting SIC later</MenuItem>
                    {actingSICCandidates.map((item) => <MenuItem key={item.employeeId} value={item.employeeId}>{employeeLabel(item)}</MenuItem>)}
                  </Select>
                </FormControl>
              </Field>
            </Grid>
          )}

          {mode === "cross_date" && (
            <Grid item xs={12}>
              <Field
                label="Link to a leave vacancy (optional)"
                helper={`Only leave vacancies on ${destinationDate ? dayjs(destinationDate).format("DD MMM YYYY") : "the selected destination date"} are shown. Linking records this employee as the leave replacement.`}
              >
                <FormControl fullWidth size="small">
                  <Select
                    value={leaveId}
                    displayEmpty
                    onChange={(event) => {
                      const nextLeaveId = event.target.value;
                      const leave = leavesForDestinationDate.find((item) => item.id === nextLeaveId);
                      setLeaveId(nextLeaveId);
                      setVacancyReplacementId("");
                      if (leave?.date) {
                        setDestinationDuty(leave.assignedDuty || destinationDuty);
                      }
                    }}
                  >
                    <MenuItem value="">Do not link this move to a leave</MenuItem>
                    {leavesForDestinationDate.map((leave) => (
                      <MenuItem key={leave.id} value={leave.id}>
                        {dayjs(leave.date).format("DD MMM YYYY")} · {leave.name} ({leave.employeeId}) · {leave.assignedDuty || "Duty"} · {leave.groupName || "No group"}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Field>
            </Grid>
          )}

          {mode === "cross_date" && leaveId && destinationDate !== date && (
            <Grid item xs={12}>
              <Field
                label="Replacement for the vacated source duty (optional)"
                helper={`${first?.assignedDuty || "Source duty"} on ${dayjs(date).format("DD MMM YYYY")} will become vacant. Leave blank to assign somebody later.`}
              >
                <FormControl fullWidth size="small">
                  <Select value={vacancyReplacementId} displayEmpty onChange={(event) => setVacancyReplacementId(event.target.value)}>
                    <MenuItem value="">Keep source duty vacant / replacement pending</MenuItem>
                    {employees.filter((item) => item.employeeId !== firstId && !item.onLeave).map((item) => (
                      <MenuItem key={item.employeeId} value={item.employeeId}>{employeeLabel(item)}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Field>
            </Grid>
          )}

          <Grid item xs={12} md={mode === "additional" ? 9 : 9.5}>
            <Field label={mode === "single" ? "Reason for leave replacement reassignment" : mode === "additional" ? "Reason for deploying additional manpower" : mode === "vacancy" ? "Reason for assigning additional manpower" : mode === "cross_date" ? "Reason for moving duty across dates" : mode === "balance" ? (balanceAction === "defer" ? "Reason for giving OFF / deferring duty" : "Reason for settling deferred duty") : "Reason for manpower exchange"}>
              <input value={reason} onChange={(event) => setReason(event.target.value)} placeholder={mode === "additional" ? "Enter operational reason (e.g. Special event coverage, peak grid support, surge staffing)" : "Enter the operational reason"} style={{ width: "100%", height: 40, padding: "0 12px", border: "1px solid #CBD5E1", borderRadius: 8, color: "#0F172A", background: "#FFFFFF", fontWeight: 650, boxSizing: "border-box" }} />
            </Field>
          </Grid>
          <Grid item xs={12} md={mode === "additional" ? 3 : 2.5} sx={{ display: "flex", alignItems: "flex-end" }}>
            <Button
              fullWidth
              variant="contained"
              disabled={
                loading ||
                !firstId ||
                (mode === "single"
                  ? !leaveId
                  : mode === "additional"
                  ? !destinationDuty
                  : mode === "exchange"
                  ? (!secondId || !isShiftPerson(first) || !isShiftPerson(second))
                  : mode === "vacancy"
                  ? !secondId
                  : mode === "balance"
                  ? (balanceAction === "settle" && (!debitId || !destinationDuty))
                  : (!destinationAssignment || !destinationDuty))
              }
              onClick={save}
              sx={{ minHeight: 40, background: "#0057B7", fontWeight: 900 }}
            >
              {mode === "single"
                ? "Replace duty"
                : mode === "additional"
                ? (leaveId ? "Deploy leave replacement" : "Deploy additional manpower")
                : mode === "vacancy"
                ? "Fill vacant duty"
                : mode === "cross_date"
                ? (destinationDate === date ? "Assign duty" : "Move duty")
                : mode === "balance"
                ? (balanceAction === "defer" ? "Give OFF + debit" : "Assign + settle")
                : "Exchange duties"}
            </Button>
          </Grid>
        </Grid>

        {(first || second || selectedLeave || destinationAssignment) && (
          <Box sx={{ mt: 2, p: 1.4, borderRadius: 2, border: "1px solid #BAE6FD", background: "#F0F9FF", color: "#0F172A" }}>
            {first && <Typography sx={{ fontSize: 12, fontWeight: 800 }}>{mode === "additional" ? "Additional Manpower: " : "First: "}{employeeLabel(first)}</Typography>}
            {mode === "additional" && (
              <Typography sx={{ mt: .3, fontSize: 12, fontWeight: 800, color: "#0057B7" }}>
                Target Shift: <strong>{destinationDuty || "Morning"}</strong> on {dayjs(date).format("DD MMM YYYY")}
                {selectedLeave ? ` · Linked to approved leave for ${selectedLeave.name}` : " · Direct additional manpower deployment"}
              </Typography>
            )}
            {second && <Typography sx={{ fontSize: 12, fontWeight: 800 }}>Exchange with{mode === "exchange" && secondDate && secondDate !== date ? ` (${dayjs(secondDate).format("DD MMM YYYY")})` : ""}: {employeeLabel(second)}</Typography>}
            {selectedLeave && <Typography sx={{ fontSize: 12, fontWeight: 800 }}>Leave duty: {selectedLeave.name} · {selectedLeave.assignedDuty || "-"} · {selectedLeave.groupName}</Typography>}
            {mode === "balance" && first && (
              <>
                <Typography sx={{ mt: .4, fontSize: 12, fontWeight: 800 }}>
                  Outstanding duty balance: {employeeDebits.length}
                </Typography>
                {balanceAction === "defer" ? (
                  <Chip sx={{ mt: 1, background: "#FEF3C7", color: "#92400E", fontWeight: 900 }} size="small" label={`${first.assignedDuty || "Duty"} will become OFF; outstanding balance +1`} />
                ) : selectedDebit ? (
                  <Chip sx={{ mt: 1, background: "#DCFCE7", color: "#166534", fontWeight: 900 }} size="small" label={`${selectedDebit.owedDuty} debit from ${dayjs(selectedDebit.sourceDate).format("DD MMM YYYY")} will be settled; no C-OFF`} />
                ) : (
                  <Chip sx={{ mt: 1, background: "#E2E8F0", color: "#475569", fontWeight: 900 }} size="small" label={employeeDebits.length ? "Select a debit to settle" : "No outstanding debit for this employee"} />
                )}
              </>
            )}
            {mode === "cross_date" && destinationAssignment && (
              <>
                <Typography sx={{ mt: .4, fontSize: 12, fontWeight: 800 }}>
                  {destinationDate === date ? "Single assignment" : "Destination"}: {dayjs(destinationDate).format("DD MMM YYYY")} · currently {destinationAssignment.assignedDuty || "No duty"} · will become {destinationDuty || first?.assignedDuty || "-"} · {destinationAssignment.groupName || "No group"}
                </Typography>
                {["OFF", "O1", "O2"].includes(String(destinationAssignment.assignedDuty || "").toUpperCase()) && first && (
                  ["OFF", "O1", "O2"].includes(String(first.assignedDuty || "").toUpperCase()) ? (
                    <Chip sx={{ mt: 1, background: "#DCFCE7", color: "#166534", fontWeight: 900 }} size="small" label={destinationDate === date ? "C-OFF will be registered for this additional OFF-day duty" : "C-OFF will be registered: source and destination are both OFF"} />
                  ) : (
                    <Chip sx={{ mt: 1, background: "#FEF3C7", color: "#92400E", fontWeight: 900 }} size="small" label="No C-OFF: an existing working duty is being shifted to this OFF day" />
                  )
                )}
              </>
            )}
          </Box>
        )}

        {canManage && mode === "balance" && (
          <>
            <Typography sx={{ mt: 2.5, mb: 1, color: "#0F172A", fontWeight: 900 }}>Outstanding deferred duties ({dutyDebits.length})</Typography>
            <TableContainer sx={{ maxHeight: 240, border: "1px solid #F1D38A", borderRadius: 2 }}>
              <Table size="small" stickyHeader>
                <TableHead><TableRow><TableCell>Employee</TableCell><TableCell>Original date</TableCell><TableCell>Duty owed</TableCell><TableCell>Group</TableCell><TableCell>Reason</TableCell></TableRow></TableHead>
                <TableBody>
                  {dutyDebits.map((item) => <TableRow key={item.id} hover selected={item.id === debitId}>
                    <TableCell><strong>{item.employeeName || item.employeeId}</strong><br /><Typography variant="caption">{item.employeeId}</Typography></TableCell>
                    <TableCell>{dayjs(item.sourceDate).format("DD MMM YYYY")}</TableCell>
                    <TableCell><Chip size="small" color="warning" variant="outlined" label={item.owedDuty || "Duty"} sx={{ fontWeight: 850 }} /></TableCell>
                    <TableCell>{item.groupName || "-"}</TableCell>
                    <TableCell>{item.reason || "-"}</TableCell>
                  </TableRow>)}
                  {!dutyDebits.length && <TableRow><TableCell colSpan={5} align="center">No outstanding duty debit.</TableCell></TableRow>}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        )}

        {(exchangeRequests.length > 0 || focusApprovals) && (
          <>
            <Stack id="duty-exchange-approvals" direction="row" spacing={1} alignItems="center" sx={{ mt: 2.5, mb: 1, scrollMarginTop: 16 }}>
              <Typography sx={{ color: "#0F172A", fontWeight: 900 }}>Duty exchange approvals</Typography>
              <Chip size="small" color="warning" label={`${exchangeRequests.filter((item) => item.canAct).length} awaiting your action`} />
            </Stack>
            <TableContainer sx={{ maxHeight: 300, border: "1px solid #BFDBFE", borderRadius: 2 }}>
              <Table size="small" stickyHeader>
                <TableHead><TableRow>
                  <TableCell>Date</TableCell><TableCell>Requested exchange</TableCell><TableCell>Current stage</TableCell><TableCell>Approval progress</TableCell><TableCell align="right">Action</TableCell>
                </TableRow></TableHead>
                <TableBody>
                  {exchangeRequests.map((request) => {
                    const firstPerson = request.firstEmployee || {};
                    const secondPerson = request.secondEmployee || {};
                    const sicDone = (request.sicApprovals || []).filter((item) => item.status === "Approved").length;
                    const sicTotal = (request.sicApprovals || []).length;
                    return (
                      <TableRow id={`duty-exchange-request-${request.id}`} key={request.id} hover sx={String(request.id) === String(initialRequestId) ? { background: "#FFF7D6", outline: "2px solid #F59E0B", outlineOffset: -2 } : undefined}>
                        <TableCell>{dayjs(request.date).format("DD MMM YYYY")}</TableCell>
                        <TableCell>
                          <strong>{firstPerson.name || firstPerson.employeeId}</strong> ({firstPerson.assignedDuty || "-"}, {firstPerson.groupName || "-"})
                          <br /><Typography variant="caption">with {secondPerson.name || secondPerson.employeeId} ({secondPerson.assignedDuty || "-"}, {secondPerson.groupName || "-"})</Typography>
                          <br /><Typography variant="caption" color="text.secondary">{request.reason}</Typography>
                        </TableCell>
                        <TableCell><Chip size="small" color={request.stage === "dic" ? "warning" : "info"} label={request.stage === "other_employee" ? "Other employee" : request.stage === "sic" ? "SIC approval" : "Final DIC / RO"} /></TableCell>
                        <TableCell>
                          <Typography variant="caption" display="block" sx={{ fontWeight: 800 }}>
                            1. Colleague: <span style={{ color: request.stage === "other_employee" ? "#D97706" : "#16A34A" }}>{request.stage === "other_employee" ? "Pending" : "Approved"}</span>
                          </Typography>
                          <Typography variant="caption" display="block" sx={{ fontWeight: 800 }}>
                            2. SIC: <span style={{ color: request.stage === "sic" ? "#D97706" : (request.stage === "dic" || request.stage === "complete") ? "#16A34A" : "#64748B" }}>{request.stage === "sic" ? `Pending (${sicDone}/${sicTotal})` : (request.stage === "dic" || request.stage === "complete") ? `Approved (${sicDone}/${sicTotal})` : "Awaiting Colleague"}</span>
                          </Typography>
                          <Typography variant="caption" display="block" sx={{ fontWeight: 800 }}>
                            3. DIC / RO: <span style={{ color: request.stage === "dic" ? "#D97706" : request.stage === "complete" ? "#16A34A" : "#64748B" }}>{request.stage === "dic" ? "Pending Approval" : request.stage === "complete" ? "Approved" : "Awaiting Stages"}</span>
                          </Typography>
                          <Button size="small" variant="text" onClick={() => setViewingExchange(request)} sx={{ textTransform: "none", fontSize: 10.5, fontWeight: 900, p: 0, mt: 0.3 }}>
                            View Sections & Status →
                          </Button>
                        </TableCell>
                        <TableCell align="right">
                          {(request.canAct || isDICOrReportingOfficer) ? (
                            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: .75 }}>
                              <Button
                                size="small"
                                color="success"
                                variant="contained"
                                onClick={() => decideExchange(request, "approve")}
                                sx={{ textTransform: "none", fontWeight: 900, whiteSpace: "nowrap" }}
                              >
                                {isDICOrReportingOfficer ? "Approve (as DIC / RO)" : "Approve"}
                              </Button>
                              <Button
                                size="small"
                                color="error"
                                variant="outlined"
                                onClick={() => decideExchange(request, "reject")}
                                sx={{ textTransform: "none", fontWeight: 900 }}
                              >
                                Reject
                              </Button>
                            </Box>
                          ) : (
                            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                              <Typography variant="caption" color="text.secondary">
                                Awaiting {request.stage === "other_employee" ? "colleague acceptance" : request.stage === "sic" ? "Shift In-Charge" : "DIC / RO approval"}
                              </Typography>
                              <Button size="small" variant="text" onClick={() => setViewingExchange(request)} sx={{ textTransform: "none", fontSize: 10.5, fontWeight: 900, p: 0 }}>
                                View Details
                              </Button>
                            </Box>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                  {!exchangeRequests.length && <TableRow><TableCell colSpan={5} align="center">{requestsLoaded ? "No pending exchange requests in your scope." : "Loading exchange requests..."}</TableCell></TableRow>}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        )}

        {canManage && (
          <>
            <Typography sx={{ mt: 2.5, mb: 1, color: "#0F172A", fontWeight: 900 }}>Recent duty changes</Typography>
            <TableContainer sx={{ maxHeight: 320, minHeight: history.length ? 120 : 72, border: "1px solid #E2E8F0", borderRadius: 2 }}>
              <Table size="small" stickyHeader>
                <TableHead><TableRow><TableCell>Date</TableCell><TableCell>Event</TableCell><TableCell>Employee</TableCell><TableCell>Previous</TableCell><TableCell>Changed to</TableCell><TableCell>Reason</TableCell><TableCell>Changed by</TableCell></TableRow></TableHead>
                <TableBody>
                  {history.map((item) => {
                    const isSIC = Boolean(item.updated?.isActingSIC) || String(item.source || "").toLowerCase().includes("sic");
                    const isReplacement = Boolean(item.updated?.replacementDuty) || String(item.source || "").toLowerCase().includes("replacement");
                    const isDutyDebit = Boolean(item.dutyDebitCreated);
                    const isDutySettlement = Boolean(item.dutyDebitSettled);
                    return (
                      <TableRow key={item._id} hover>
                        <TableCell>{dayjs(item.date).format("DD MMM YYYY")}</TableCell>
                        <TableCell><Chip size="small" variant="outlined" color={isDutyDebit ? "warning" : isDutySettlement ? "success" : isSIC ? "warning" : isReplacement ? "info" : "default"} label={isDutyDebit ? "Duty debit +1" : isDutySettlement ? "Duty debit -1" : isSIC ? "Acting SIC" : isReplacement ? "Replacement duty" : "Duty change"} sx={{ fontWeight: 850 }} /></TableCell>
                        <TableCell><strong>{item.employeeName || item.employeeId}</strong><br /><Typography variant="caption">{item.employeeId}</Typography></TableCell>
                        <TableCell>{item.previous?.assignedDuty || "-"} · {item.previous?.groupName || "-"}</TableCell>
                        <TableCell>{item.updated?.assignedDuty || "-"} · {item.updated?.groupName || "-"}{isSIC && <><br /><Typography variant="caption" fontWeight={850} color="warning.main">Acting SIC allocated</Typography></>}{isReplacement && <><br /><Typography variant="caption" fontWeight={850} color="info.main">Replacement allocated{item.replacedEmployeeName ? ` for ${item.replacedEmployeeName}` : ""}</Typography></>}{item.compOffAwarded && <><br /><Chip size="small" label="C-OFF awarded" sx={{ mt: .5, height: 20, background: "#DCFCE7", color: "#166534", fontWeight: 850 }} /></>}</TableCell>
                        <TableCell>{item.reason || "-"}</TableCell>
                        <TableCell>{item.changedByName || item.changedBy || "-"}</TableCell>
                      </TableRow>
                    );
                  })}
                  {!history.length && <TableRow><TableCell colSpan={7} align="center">No duty changes recorded in this period.</TableCell></TableRow>}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        )}
      </Box>

      {/* Duty Exchange Request Stage Breakdown Popup */}
      <Dialog
        open={Boolean(viewingExchange)}
        onClose={() => setViewingExchange(null)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", color: "#0F172A", fontWeight: 900 }}>
          Duty Exchange Approval Sections
          <IconButton onClick={() => setViewingExchange(null)} size="small"><X size={18} /></IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ p: 2.5 }}>
          {viewingExchange && (
            <Stack spacing={2}>
              <Box sx={{ p: 1.5, borderRadius: 2, background: "#F8FAFC", border: "1px solid #E2E8F0" }}>
                <Typography sx={{ fontSize: 12, fontWeight: 900, color: "#64748B", textTransform: "uppercase" }}>
                  Exchange Details · {dayjs(viewingExchange.date).format("DD MMM YYYY")}
                </Typography>
                <Typography sx={{ mt: 0.5, fontSize: 14, fontWeight: 900, color: "#0F172A" }}>
                  {viewingExchange.firstEmployee?.name || viewingExchange.firstEmployee?.employeeId} ({viewingExchange.firstEmployee?.assignedDuty || "-"}, {viewingExchange.firstEmployee?.groupName || "-"})
                  <br />
                  <span style={{ color: "#0057B7" }}>⇄ Swapping with: </span>
                  {viewingExchange.secondEmployee?.name || viewingExchange.secondEmployee?.employeeId} ({viewingExchange.secondEmployee?.assignedDuty || "-"}, {viewingExchange.secondEmployee?.groupName || "-"})
                </Typography>
                <Typography sx={{ mt: 0.5, fontSize: 12, color: "#475569" }}>
                  <strong>Operational Reason:</strong> {viewingExchange.reason || "Mutual shift exchange"}
                </Typography>
              </Box>

              <Typography sx={{ fontSize: 13, fontWeight: 950, color: "#0F172A", textTransform: "uppercase" }}>
                Section-wise Approval Status
              </Typography>

              {/* Section 1: Colleague Acceptance */}
              <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2, borderColor: viewingExchange.stage === "other_employee" ? "#FCD34D" : "#86EFAC", background: viewingExchange.stage === "other_employee" ? "#FFFBEB" : "#F0FDF4" }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography sx={{ fontSize: 12, fontWeight: 900, color: "#0F172A" }}>
                      Section 1: Colleague Acceptance
                    </Typography>
                    <Typography sx={{ fontSize: 11, color: "#64748B" }}>
                      Colleague: {viewingExchange.secondEmployee?.name || viewingExchange.secondEmployee?.employeeId}
                    </Typography>
                  </Box>
                  <Chip
                    size="small"
                    label={viewingExchange.stage === "other_employee" ? "Pending Acceptance" : "Approved"}
                    color={viewingExchange.stage === "other_employee" ? "warning" : "success"}
                    sx={{ fontWeight: 900 }}
                  />
                </Stack>
                <Typography sx={{ mt: 0.5, fontSize: 11, color: viewingExchange.stage === "other_employee" ? "#B45309" : "#15803D" }}>
                  {viewingExchange.stage === "other_employee"
                    ? "⏳ Pending mutual confirmation from the exchange colleague."
                    : "✓ Colleague has accepted the exchange request."}
                </Typography>
              </Paper>

              {/* Section 2: Shift In-Charge (SIC) Approval */}
              <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2, borderColor: viewingExchange.stage === "sic" ? "#FCD34D" : ["dic", "complete"].includes(viewingExchange.stage) ? "#86EFAC" : "#E2E8F0", background: viewingExchange.stage === "sic" ? "#FFFBEB" : ["dic", "complete"].includes(viewingExchange.stage) ? "#F0FDF4" : "#F8FAFC" }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography sx={{ fontSize: 12, fontWeight: 900, color: "#0F172A" }}>
                      Section 2: Shift In-Charge (SIC) Approval
                    </Typography>
                    <Typography sx={{ fontSize: 11, color: "#64748B" }}>
                      Affected groups: {Array.from(new Set([viewingExchange.firstEmployee?.groupName, viewingExchange.secondEmployee?.groupName].filter(Boolean))).join(", ") || "Concerned Groups"}
                    </Typography>
                  </Box>
                  <Chip
                    size="small"
                    label={viewingExchange.stage === "sic" ? "Pending SIC" : ["dic", "complete"].includes(viewingExchange.stage) ? "SIC Approved" : "Awaiting Colleague"}
                    color={viewingExchange.stage === "sic" ? "warning" : ["dic", "complete"].includes(viewingExchange.stage) ? "success" : "default"}
                    sx={{ fontWeight: 900 }}
                  />
                </Stack>
                {(viewingExchange.sicApprovals || []).length > 0 && (
                  <Stack spacing={0.5} sx={{ mt: 1 }}>
                    {viewingExchange.sicApprovals.map((entry, idx) => (
                      <Box key={idx} sx={{ p: 0.8, borderRadius: 1, bgcolor: "#FFFFFF", border: "1px solid #E2E8F0", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11 }}>
                        <span>{entry.groupName || `Group ${idx + 1}`} SIC:</span>
                        <Chip size="small" label={entry.status || "Pending"} color={entry.status === "Approved" ? "success" : "warning"} sx={{ height: 20, fontSize: 10, fontWeight: 800 }} />
                      </Box>
                    ))}
                  </Stack>
                )}
                <Typography sx={{ mt: 0.5, fontSize: 11, color: viewingExchange.stage === "sic" ? "#B45309" : ["dic", "complete"].includes(viewingExchange.stage) ? "#15803D" : "#64748B" }}>
                  {viewingExchange.stage === "sic"
                    ? "⏳ Awaiting Shift In-Charge recommendation for shift staffing."
                    : ["dic", "complete"].includes(viewingExchange.stage)
                    ? "✓ Both Shift In-Charges have approved this exchange."
                    : "Awaiting colleague acceptance prior to SIC review."}
                </Typography>
              </Paper>

              {/* Section 3: DIC / Reporting Officer Approval */}
              <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2, borderColor: viewingExchange.stage === "dic" ? "#FCD34D" : viewingExchange.stage === "complete" ? "#86EFAC" : "#E2E8F0", background: viewingExchange.stage === "dic" ? "#FFFBEB" : viewingExchange.stage === "complete" ? "#F0FDF4" : "#F8FAFC" }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography sx={{ fontSize: 12, fontWeight: 900, color: "#0F172A" }}>
                      Section 3: Department In-Charge (DIC) / Reporting Officer
                    </Typography>
                    <Typography sx={{ fontSize: 11, color: "#64748B" }}>
                      Final approving authority & roster application
                    </Typography>
                  </Box>
                  <Chip
                    size="small"
                    label={viewingExchange.stage === "dic" ? "Pending DIC / RO" : viewingExchange.stage === "complete" ? "Finally Approved" : "Awaiting Stages"}
                    color={viewingExchange.stage === "dic" ? "warning" : viewingExchange.stage === "complete" ? "success" : "default"}
                    sx={{ fontWeight: 900 }}
                  />
                </Stack>
                <Typography sx={{ mt: 0.5, fontSize: 11, color: viewingExchange.stage === "dic" ? "#B45309" : viewingExchange.stage === "complete" ? "#15803D" : "#64748B" }}>
                  {viewingExchange.stage === "dic"
                    ? "⏳ Ready for DIC / Reporting Officer final approval and roster exchange."
                    : viewingExchange.stage === "complete"
                    ? "✓ Final approval granted by DIC / Reporting Officer."
                    : "Will unlock once colleague and SIC approvals are recorded."}
                </Typography>
              </Paper>

              {/* Action Buttons inside Popup */}
              {(viewingExchange.canAct || isDICOrReportingOfficer) && (
                <Stack direction="row" spacing={1} justifyContent="flex-end" sx={{ pt: 1 }}>
                  <Button
                    variant="contained"
                    color="success"
                    disabled={loading}
                    onClick={async () => {
                      const req = viewingExchange;
                      setViewingExchange(null);
                      await decideExchange(req, "approve");
                    }}
                    sx={{ textTransform: "none", fontWeight: 900 }}
                  >
                    {isDICOrReportingOfficer ? "Approve (as DIC / RO)" : "Approve Exchange"}
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    disabled={loading}
                    onClick={async () => {
                      const req = viewingExchange;
                      setViewingExchange(null);
                      await decideExchange(req, "reject");
                    }}
                    sx={{ textTransform: "none", fontWeight: 900 }}
                  >
                    Reject
                  </Button>
                </Stack>
              )}
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 2.5, py: 1.5 }}>
          <Button onClick={() => setViewingExchange(null)} sx={{ textTransform: "none", fontWeight: 800 }}>Close</Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}
