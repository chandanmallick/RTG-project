import React, { useEffect, useState } from "react";
import api from "./api";
import dayjs from "dayjs";

import {
  Alert,
  Box,
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  TextField,
  TableContainer,
  MenuItem,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  IconButton,
  Checkbox,
  FormControlLabel,
  Grid,
  FormControl,
  InputLabel,
  Select,
  Collapse,
  Switch,
  Stack
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import { Mail, RefreshCw, AlertCircle, ExternalLink } from "lucide-react";
import DutyReassignmentPanel from "../components/crew/DutyReassignmentPanel";
import WorkflowHeader from "../components/crew/WorkflowHeader";
import ReplacementRosterPanel from "../components/crew/ReplacementRosterPanel";
import SpecialRosterMatrix from "../components/crew/SpecialRosterMatrix";

export default function ReplacementManagement({ initialWorkflow } = {}) {

  const [pendingLeaves, setPendingLeaves] = useState([]);
  const [assignedReplacements, setAssignedReplacements] = useState([]);
  const [decisionAudit, setDecisionAudit] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [selectedLeave, setSelectedLeave] = useState(null);

  const [dialogOpen, setDialogOpen] = useState(false);

  const [history, setHistory] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [employeeId, setEmployeeId] = useState("");

  const [selectedMode, setSelectedMode] = useState("normal");
  const [overrideCategory, setOverrideCategory] = useState(false);
  const [assignError, setAssignError] = useState("");
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const [sicDialogOpen, setSicDialogOpen] = useState(false);
  const [selectedSIC, setSelectedSIC] = useState("");
  const [sicCandidates, setSicCandidates] = useState([]);
  const [sicScope, setSicScope] = useState("shift");
  const [actingSICShift, setActingSICShift] = useState("Evening");

  const [pendingSIC, setPendingSIC] = useState([]);
  const [sicExchangeContext, setSicExchangeContext] = useState(null);
  const [halfDuty, setHalfDuty] = useState(false);
  const [candidateFilter, setCandidateFilter] = useState("auto");
  const [candidateHistory, setCandidateHistory] = useState({ open: false, employee: null, rows: [], loading: false, error: "" });
  const [switchDate, setSwitchDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [switchOptions, setSwitchOptions] = useState([]);
  const [switchEmployeeId, setSwitchEmployeeId] = useState("");
  const [switchDuty, setSwitchDuty] = useState("");
  const [switchGroup, setSwitchGroup] = useState("");
  const [switchReason, setSwitchReason] = useState("");
  const [switchLeaveId, setSwitchLeaveId] = useState("");
  const [switchMode, setSwitchMode] = useState("normal");
  const [switchHistory, setSwitchHistory] = useState([]);
  const [switchNotice, setSwitchNotice] = useState(null);
  const [switchSaving, setSwitchSaving] = useState(false);
  const [canSwitchDuty, setCanSwitchDuty] = useState(true);
  const [historyVisible, setHistoryVisible] = useState(false);
  const [showOlderAssignments, setShowOlderAssignments] = useState(false);
  const [futureLeaveOnly, setFutureLeaveOnly] = useState(true);
  const [requiredReplacementOnly, setRequiredReplacementOnly] = useState(true);
  const [adminCancelDialog, setAdminCancelDialog] = useState({
    open: false,
    row: null,
    reason: "",
    submitting: false,
    error: "",
  });

  const openAdminCancelDialog = (row) => {
    setAdminCancelDialog({
      open: true,
      row,
      reason: "",
      submitting: false,
      error: "",
    });
  };

  const submitAdminCancelWithRemarks = async () => {
    const row = adminCancelDialog.row;
    const trimmed = String(adminCancelDialog.reason || "").trim();
    if (!row || !trimmed) return;
    setAdminCancelDialog((prev) => ({ ...prev, submitting: true, error: "" }));
    try {
      const targetId = row.id || row.leaveId || "by-employee";
      await api.put(`/replacement/notifications/deny/${targetId}`, {
        reason: trimmed,
        employeeId: row.employeeId,
        date: row.date,
      });
      setAdminCancelDialog({ open: false, row: null, reason: "", submitting: false, error: "" });
      await Promise.all([
        fetchPendingLeaves(),
        fetchPendingSIC(),
        fetchAssignedReplacements(),
        fetchDecisionAudit(),
      ]);
      setSwitchNotice({
        severity: "success",
        text: `Duty for ${row.employeeName || row.employeeId} on ${row.date} cancelled/denied with remarks. Revocation mail triggered and denial logged.`,
      });
    } catch (err) {
      setAdminCancelDialog((prev) => ({
        ...prev,
        submitting: false,
        error: err.response?.data?.detail || "Failed to cancel/deny duty assignment.",
      }));
    }
  };
  const [triggeringMailKey, setTriggeringMailKey] = useState(null);
  const [historyStatusFilter, setHistoryStatusFilter] = useState("ALL");

  const handleTriggerCancellationMail = async (item) => {
    const key = item.id || `${item.employeeId}-${item.date}`;
    setTriggeringMailKey(key);
    try {
      const res = await api.post("/replacement/trigger-cancellation-mail", {
        notificationId: item.id,
        employeeId: item.employeeId,
        date: item.date,
        shift: item.assignedDuty,
        reason: item.reason,
      });
      setSwitchNotice({
        severity: "success",
        text: res.data?.message || `Cancellation notification email sent for ${item.employeeName || item.employeeId}.`,
      });
      await fetchDecisionAudit();
    } catch (err) {
      setSwitchNotice({
        severity: "error",
        text: err.response?.data?.detail || `Failed to send cancellation email for ${item.employeeName || item.employeeId}.`,
      });
    } finally {
      setTriggeringMailKey(null);
    }
  };

  const handleTriggerDutyMail = async (item) => {
    const key = item.id || `${item.employeeId}-${item.date}`;
    setTriggeringMailKey(key);
    try {
      const res = await api.post("/replacement/trigger-duty-mail", {
        notificationId: item.id,
        employeeId: item.employeeId,
        date: item.date,
        shift: item.assignedDuty,
      });
      setSwitchNotice({
        severity: "success",
        text: res.data?.message || `Duty notification email sent to ${item.employeeName || item.employeeId}.`,
      });
      await fetchDecisionAudit();
    } catch (err) {
      setSwitchNotice({
        severity: "error",
        text: err.response?.data?.detail || `Failed to send duty email to ${item.employeeName || item.employeeId}.`,
      });
    } finally {
      setTriggeringMailKey(null);
    }
  };

  const sicShortcutHandled = React.useRef(false);
  const [activeWorkflow, setActiveWorkflow] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get("tab") || params.get("section");
    if (["duty", "matrix", "leave", "board", "sic", "roster"].includes(tabParam)) return tabParam;
    if (["history", "audit"].includes(tabParam)) return "board";
    if (["duty", "matrix", "leave", "board", "sic", "roster"].includes(initialWorkflow)) return initialWorkflow;
    if (params.get("action") === "assign-sic") return "sic";
    if (params.get("action") === "leave") return "leave";
    if (params.get("action") === "review") return "roster";
    return "duty";
  });

  useEffect(() => {
    if (!activeWorkflow) return;
    window.setTimeout(() => document.getElementById(`replacement-workflow-${activeWorkflow}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 220);
  }, [activeWorkflow]);

  useEffect(() => {
    fetchPendingLeaves();
    fetchAssignedReplacements();
    fetchDecisionAudit();
    fetchPendingSIC();
  }, []);

  // ===============================
  // FETCH DATA
  // ===============================

  const fetchPendingLeaves = async () => {
    try {
      const res = await api.get("/replacement/pending");
      const rows = res.data || [];
      setPendingLeaves(rows);
      const params = new URLSearchParams(window.location.search);
      if (params.get("action") === "leave" && !selectedLeave) {
        const target = rows.find((leave) => leave.date === params.get("date") && String(leave.employeeId || "") === String(params.get("employeeId") || ""));
        if (target) {
          setActiveWorkflow("leave");
          openCandidateDialog(target);
        }
      }
    } catch (err) {
      console.error(err);
      alert("Failed to load replacement data");
    }
  };

  const fetchHistory = async () => {
    try {
      const params = {};
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;
      if (employeeId) params.employeeId = employeeId;

      const res = await api.get("/replacement/history", { params });
      setHistory(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Failed to load replacement history");
    }
  };

  // ===============================
  // OPEN REPLACEMENT
  // ===============================

  const loadCandidates = async (leave, filterValue = candidateFilter) => {
    const res = await api.get(`/replacement/candidates/${leave.id}`, {
      params: { roleFilter: filterValue }
    });
    setCandidates(res.data || []);
  };

  const openCandidateHistory = async (candidate) => {
    setCandidateHistory({ open: true, employee: candidate, rows: [], loading: true, error: "" });
    try {
      const res = await api.get("/replacement/history", { params: { employeeId: candidate.employeeId } });
      setCandidateHistory((current) => ({ ...current, rows: res.data || [], loading: false }));
    } catch (err) {
      setCandidateHistory((current) => ({ ...current, loading: false, error: err.response?.data?.detail || "Replacement-duty history could not be loaded." }));
    }
  };

  const fetchDutySwitchOptions = async () => {
    try {
      const [optionResult, historyResult] = await Promise.all([
        api.get("/replacement/duty-switch/options", { params: { date: switchDate } }),
        api.get("/replacement/duty-switch/history", { params: { startDate: dayjs(switchDate).subtract(30, "day").format("YYYY-MM-DD"), endDate: switchDate } }),
      ]);
      setSwitchOptions(optionResult.data || []);
      setSwitchHistory(historyResult.data || []);
      setCanSwitchDuty(true);
      setSwitchNotice(null);
    } catch (err) {
      setSwitchOptions([]);
      setSwitchHistory([]);
      setCanSwitchDuty(false);
      if (err.response?.status !== 403) {
        setSwitchNotice({ severity: "error", text: err.response?.data?.detail || "Duty-switch data could not be loaded." });
      }
    }
  };

  const selectedSwitchEmployee = switchOptions.find((item) => item.employeeId === switchEmployeeId);
  const selectedSwitchLeave = pendingLeaves.find((item) => item.id === switchLeaveId);
  const dutyChoices = [...new Set([
    ...switchOptions.map((item) => item.assignedDuty),
    "M1", "M2", "E1", "E2", "N1", "N2", "O1", "O2",
  ].filter(Boolean))];
  const groupChoices = [...new Set(switchOptions.map((item) => item.groupName).filter(Boolean))];
  const leavesForSwitchDate = pendingLeaves.filter((item) => item.date === switchDate);

  const saveDutySwitch = async () => {
    if (!switchEmployeeId || !switchReason.trim()) {
      setSwitchNotice({ severity: "warning", text: "Select an employee and enter the reason." });
      return;
    }
    if (!switchLeaveId && !switchDuty) {
      setSwitchNotice({ severity: "warning", text: "Select the new duty or link an approved leave." });
      return;
    }
    setSwitchSaving(true);
    try {
      if (switchLeaveId) {
        await api.put(`/replacement/assign/${switchLeaveId}`, {
          replacementEmployeeId: switchEmployeeId,
          mode: switchMode,
          halfDuty: false,
          overrideCategory: true,
          reason: switchReason.trim(),
        });
      } else if (switchMode === "double") {
        await api.put("/replacement/duty-switch/additional-manpower", {
          date: switchDate,
          employeeId: switchEmployeeId,
          assignedDuty: switchDuty,
          groupName: switchGroup || selectedSwitchEmployee?.groupName,
          mode: "double",
          reason: switchReason.trim(),
        });
      } else {
        await api.put("/replacement/duty-switch", {
          date: switchDate,
          employeeId: switchEmployeeId,
          assignedDuty: switchDuty,
          groupName: switchGroup || selectedSwitchEmployee?.groupName,
          reason: switchReason.trim(),
        });
      }
      setSwitchNotice({
        severity: "success",
        text: switchLeaveId
          ? (switchMode === "double" ? "Leave replacement assigned as C-OFF Double Duty." : "Leave replacement and duty switch assigned.")
          : (switchMode === "double" ? "Additional duty assigned with C-OFF Double Duty." : "Duty changed and recorded."),
      });
      setSwitchEmployeeId("");
      setSwitchDuty("");
      setSwitchGroup("");
      setSwitchReason("");
      setSwitchLeaveId("");
      setSwitchMode("normal");
      await Promise.all([fetchDutySwitchOptions(), fetchPendingLeaves(), fetchAssignedReplacements(), fetchDecisionAudit()]);
    } catch (err) {
      setSwitchNotice({ severity: "error", text: err.response?.data?.detail || "Duty change could not be saved." });
    } finally {
      setSwitchSaving(false);
    }
  };

  const fetchAssignedReplacements = async () => {
    try {
      const res = await api.get("/replacement/assigned");
      setAssignedReplacements(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteReplacementAssignment = async (assignment) => {
    const reason = window.prompt(
      `Reason for deleting the replacement assignment of ${assignment.replacement?.name || assignment.replacement?.employeeId || "this employee"}:`,
      "Operational requirement changed",
    );
    if (reason === null) return;
    if (!reason.trim()) {
      alert("Enter a reason before deleting the assignment.");
      return;
    }
    if (!window.confirm("Delete this replacement assignment and restore the employee's original duty?")) return;
    try {
      await api.delete(`/replacement/assign/${assignment.id}`, { data: { reason: reason.trim() } });
      await Promise.all([fetchPendingLeaves(), fetchAssignedReplacements(), fetchDecisionAudit(), fetchDutySwitchOptions()]);
    } catch (err) {
      alert(err.response?.data?.detail || "Replacement assignment could not be deleted.");
    }
  };

  const fetchDecisionAudit = async () => {
    try {
      const params = {};
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;
      if (employeeId) params.employeeId = employeeId;
      const res = await api.get("/replacement/assignment-audit", { params });
      setDecisionAudit(res.data || []);
    } catch (err) {
      console.error("Failed to load replacement decision audit", err);
    }
  };

  const openCandidateDialog = async (leave) => {
    try {
      const defaultFilter = leave.isSIC ? "sic" : "shift_engineer";
      setCandidateFilter(defaultFilter);
      setSelectedMode("normal");
      setOverrideCategory(false);
      setAssignError("");
      setSelectedLeave(leave);
      await loadCandidates(leave, defaultFilter);
      setSelectedCandidate(null);
      setSelectedSIC("");

      setDialogOpen(true);

    } catch (err) {
      console.error(err);
      alert("Failed to load candidates");
    }
  };

  const handleCandidateFilterChange = async (value) => {
    setCandidateFilter(value);
    if (!selectedLeave) return;
    try {
      await loadCandidates(selectedLeave, value);
    } catch (err) {
      console.error(err);
      alert("Failed to refresh candidates");
    }
  };

  // ===============================
  // ASSIGN REPLACEMENT
  // ===============================

  const assignReplacement = async (employeeId) => {
    setAssignError("");
    try {

      await api.put(`/replacement/assign/${selectedLeave.id}`, {
        replacementEmployeeId: employeeId,
        mode: selectedMode,
        halfDuty: halfDuty,
        overrideCategory: overrideCategory || selectedMode === "double",
      });

      const selected = candidates.find(c => c.employeeId === employeeId);
      setSelectedCandidate(selected);

      setDialogOpen(false);
      await Promise.all([
        fetchPendingLeaves(),
        fetchPendingSIC(),
        fetchAssignedReplacements(),
        fetchDecisionAudit(),
      ]);
      setSwitchNotice({
        severity: "success",
        text: selectedMode === "double"
          ? `C-OFF Double Duty assigned to ${selected?.name || employeeId}. C-OFF credit & coverage updated.`
          : `Replacement assigned to ${selected?.name || employeeId}. It is now visible in the assigned coverage board.`,
      });

      if (selectedLeave?.isSIC) {
        await openSICDialog(selectedLeave, "Replacement workflow");
      }

    } catch (err) {
      console.error(err);
      const detail = err.response?.data?.detail || "Assignment failed";
      setAssignError(detail);
    }
  };

  // ===============================
  // MANUAL SIC BUTTON
  // ===============================

  const openSICDialog = async (leave, source = "Direct acting-SIC assignment", scope = "shift") => {
    try {

      setSelectedLeave({ ...leave, sicAssignmentSource: source });

      setSicScope(scope);
      setActingSICShift(leave?.actingSIC?.shift || leave?.assignedDuty || "Evening");
      const res = await api.get(`/replacement/sic-candidates/${leave.id}`, { params: { scope } });
      setSicCandidates(res.data || []);

      setSelectedSIC((res.data || []).some(candidate => candidate.employeeId === leave.actingSIC?.employeeId) ? leave.actingSIC.employeeId : "");
      setSicDialogOpen(true);

    } catch (err) {
      console.error(err);
      alert("Failed to load SIC candidates");
    }
  };

  // ===============================
  // ASSIGN SIC
  // ===============================

  const assignSIC = async () => {
    if (!selectedLeave?.id || !selectedSIC) {
      setSwitchNotice({ severity: "warning", text: "Select an acting SIC employee before saving." });
      return;
    }
    try {

      await api.put(`/replacement/assign-sic/${selectedLeave.id}`, {
        sicEmployeeId: selectedSIC,
        scope: sicScope,
        actingSICShift,
        source: selectedLeave.sicAssignmentSource || "Direct acting-SIC assignment",
      });

      setSicDialogOpen(false);
      await Promise.all([fetchPendingLeaves(), fetchPendingSIC(), fetchDecisionAudit(), fetchAssignedReplacements()]);
      setSwitchNotice({ severity: "success", text: `Acting SIC assigned to ${selectedSIC}.` });

    } catch (err) {
      console.error(err);
      setSwitchNotice({ severity: "error", text: err.response?.data?.detail || "SIC assignment failed. Refresh the pending SIC list and try again." });
    }
  };

  const fetchPendingSIC = async () => {
    try {
      const res = await api.get("/replacement/pending-sic");
      setPendingSIC(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (sicShortcutHandled.current || !pendingSIC.length) return;

    const params = new URLSearchParams(window.location.search);
    if (params.get("action") !== "assign-sic") return;

    const leaveId = params.get("leaveId");
    const leaveDate = params.get("date");
    const target = pendingSIC.find((leave) => (
      (leaveId && String(leave.id) === String(leaveId))
      || (!leaveId && leaveDate && leave.date === leaveDate)
    ));

    if (!target) return;
    sicShortcutHandled.current = true;
    openSICDialog(target, "Completed-leave SIC coverage action");
  }, [pendingSIC]);

  const openSICExchange = (leave) => {
    setSicExchangeContext({ leave, token: Date.now() });
    setActiveWorkflow("duty");
    window.setTimeout(() => {
      document.getElementById("replacement-workflow-duty")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 220);
  };

  // ===============================
  // FILTERS
  // ===============================

  const orderedCandidates = [...candidates].sort((left, right) => {
    const leftOrder = Number(left.serialNo ?? Number.MAX_SAFE_INTEGER);
    const rightOrder = Number(right.serialNo ?? Number.MAX_SAFE_INTEGER);
    if (leftOrder !== rightOrder) return leftOrder - rightOrder;
    return String(left.name || "").localeCompare(String(right.name || ""));
  });

  const assignedByLeaveId = new Map(assignedReplacements.map((item) => [String(item.id), item]));
  const auditedLeaveIds = new Set(decisionAudit.map((item) => String(item.leaveId || "")).filter(Boolean));
  const filteredAssignedReplacements = assignedReplacements.filter((item) => (
    (!startDate || String(item.date || "") >= startDate)
    && (!endDate || String(item.date || "") <= endDate)
    && (!employeeId || String(item.replacement?.employeeId || "").includes(employeeId.trim()))
  ));
  const mergedReplacementRows = [
    ...decisionAudit.map((audit) => ({
      ...audit,
      rowKey: `audit-${audit.id}`,
      currentAssignment: assignedByLeaveId.get(String(audit.leaveId || "")) || null,
    })),
    ...filteredAssignedReplacements
      .filter((item) => !auditedLeaveIds.has(String(item.id)))
      .map((item) => ({
        rowKey: `assigned-${item.id}`,
        leaveId: item.id,
        date: item.date,
        groupName: item.groupName,
        assignedDuty: item.assignedDuty,
        assignmentMode: item.replacement?.mode,
        employeeId: item.replacement?.employeeId,
        employeeName: item.replacement?.name,
        replacedEmployeeId: item.employeeId,
        replacedEmployeeName: item.name,
        leaveType: item.leaveType,
        status: item.notificationStatus,
        reason: item.notificationReason,
        autoAccepted: item.notificationAutoAccepted,
        mailDelivery: item.mailDelivery,
        decisionHistory: item.decisionHistory || [],
        controllerNames: [],
        currentAssignment: item,
      })),
  ];
  const visibleReplacementRows = showOlderAssignments
    ? mergedReplacementRows
    : mergedReplacementRows.filter((item) => !item.date || item.date >= dayjs().format("YYYY-MM-DD"));

  const statusFilteredReplacementRows = visibleReplacementRows.filter((item) => {
    if (historyStatusFilter === "DENIED") return item.status === "Denied" || item.status === "Cancelled";
    if (historyStatusFilter === "AUTO") return Boolean(item.autoAccepted);
    if (historyStatusFilter === "ACCEPTED") return item.status === "Accepted";
    if (historyStatusFilter === "PENDING") return item.status === "Pending" || !item.status;
    if (historyStatusFilter === "MAIL_FAILED") {
      return (
        item.mailDelivery?.status === "failed" ||
        item.cancellationMailDelivery?.status === "failed"
      );
    }
    return true;
  });

  const countDenied = visibleReplacementRows.filter((r) => r.status === "Denied" || r.status === "Cancelled").length;
  const countAuto = visibleReplacementRows.filter((r) => r.autoAccepted).length;
  const countAccepted = visibleReplacementRows.filter((r) => r.status === "Accepted").length;
  const countPending = visibleReplacementRows.filter((r) => r.status === "Pending" || !r.status).length;
  const countMailFailed = visibleReplacementRows.filter((r) => r.mailDelivery?.status === "failed" || r.cancellationMailDelivery?.status === "failed").length;
  const visiblePendingLeaves = pendingLeaves.filter((item) => (
    (!futureLeaveOnly || String(item.date || "") >= dayjs().format("YYYY-MM-DD"))
    && (!requiredReplacementOnly || item.replacementRequired)
  ));


  const sourceLabel = (source) => ({
    replacement: "Replacement tagged",
    shift: "Same shift",
    otherShift: "Other shift",
    organization: "Organization",
  }[source] || "Eligible");

  // ===============================
  // UI
  // ===============================

  return (
    <Box sx={{ p: 3 }}>

      <Box sx={{ mb: 2 }}><WorkflowHeader title="Manpower coverage" subtitle="One guided window for replacement, additional manpower, exchange and duty reallocation." accent="#0057B7">
        <Button onClick={() => { setHistoryVisible((value) => !value); if (!historyVisible) fetchHistory(); }} size="small" sx={{ color: "#4338CA", border: "1px solid #C7D2FE", background: "#FFF", textTransform: "none", fontWeight: 850 }}>{historyVisible ? "Hide history" : "View history"}</Button>
      </WorkflowHeader></Box>

      {/* Workflow Navigation Bar */}
      <Paper elevation={0} sx={{ mb: 2.5, p: 0.8, borderRadius: 3, border: "1px solid #D8E4F0", bgcolor: "#F8FAFC" }}>
        <Stack direction="row" spacing={1} flexWrap="wrap">
          {[
            { id: "duty", label: "Duty Assignment", badge: null, icon: "🔁" },
            { id: "matrix", label: "Drag & Drop Grid", badge: "Special Roster", icon: "⚡" },
            { id: "roster", label: "Replacement Roster & Matrix", badge: "Sequential D-5", icon: "✨" },
            { id: "leave", label: "Leave Replacements", badge: pendingLeaves.length, icon: "📋" },
            { id: "board", label: "Duty & Decision History", badge: assignedReplacements.length, icon: "📜" },
            { id: "sic", label: "SIC Coverage", badge: pendingSIC.length, icon: "🛡️" },
            { id: "events", label: "Special Event Coverage", badge: "Event Roster", icon: "⭐", link: "/crew/special-events" },
          ].map((tab) => {
            const isActive = activeWorkflow === tab.id;
            return (
              <Button
                key={tab.id}
                onClick={() => {
                  if (tab.link) {
                    window.location.assign(tab.link);
                    return;
                  }
                  setActiveWorkflow(tab.id);
                }}
                sx={{
                  px: 2,
                  py: 0.9,
                  borderRadius: 2.2,
                  textTransform: "none",
                  fontWeight: isActive ? 850 : 700,
                  fontSize: "0.88rem",
                  bgcolor: isActive ? "#0057B7" : "transparent",
                  color: isActive ? "#FFFFFF" : "#475569",
                  boxShadow: isActive ? "0 4px 12px rgba(0, 87, 183, 0.25)" : "none",
                  "&:hover": {
                    bgcolor: isActive ? "#004899" : "#EDF2F7",
                    color: isActive ? "#FFFFFF" : "#1E293B",
                  },
                }}
              >
                <Stack direction="row" spacing={0.8} alignItems="center">
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                  {tab.badge !== null && tab.badge !== undefined && (
                    <Chip
                      size="small"
                      label={tab.badge}
                      sx={{
                        height: 20,
                        fontSize: 10.5,
                        fontWeight: 800,
                        bgcolor: isActive ? "rgba(255, 255, 255, 0.25)" : "#E2E8F0",
                        color: isActive ? "#FFFFFF" : "#334155",
                      }}
                    />
                  )}
                </Stack>
              </Button>
            );
          })}
        </Stack>
      </Paper>

      {/* ################# Sequential Roster & Matrix Section ################### */}
      <Collapse in={activeWorkflow === "roster"} timeout={420} unmountOnExit>
        <Box id="replacement-workflow-roster" sx={{ scrollMarginTop: 110 }}>
          <ReplacementRosterPanel
            onRefreshReplacements={() => {
              fetchPendingLeaves();
              fetchAssignedReplacements();
              fetchDecisionAudit();
            }}
          />
        </Box>
      </Collapse>

      {/* ################# Drag & Drop Grid Section (Special Roster Matrix) ################### */}
      <Collapse in={activeWorkflow === "matrix"} timeout={420} unmountOnExit>
        <Box id="replacement-workflow-matrix" sx={{ scrollMarginTop: 110, mb: 3 }}>
          <SpecialRosterMatrix />
        </Box>
      </Collapse>

      <Collapse in={activeWorkflow === "duty"} timeout={420} unmountOnExit>
        <Box id="replacement-workflow-duty" sx={{ scrollMarginTop: 110 }}>
          <DutyReassignmentPanel
            key={sicExchangeContext?.token || new URLSearchParams(window.location.search).get("date") || "default-duty-reassignment"}
            initialDate={sicExchangeContext?.leave?.date || new URLSearchParams(window.location.search).get("date")}
            initialMode={sicExchangeContext?.leave ? "exchange" : (new URLSearchParams(window.location.search).get("mode") || "additional")}
            initialEmployeeId={new URLSearchParams(window.location.search).get("employeeId") || ""}
            initialLeave={sicExchangeContext?.leave || null}
            onChanged={async () => {
              fetchPendingLeaves();
              fetchAssignedReplacements();
              fetchDecisionAudit();
              fetchPendingSIC();
              if (sicExchangeContext?.leave) {
                const leave = sicExchangeContext.leave;
                setSicExchangeContext(null);
                await openSICDialog(leave, "Duty exchange workflow");
              }
            }}
          />
        </Box>
      </Collapse>

      {false && canSwitchDuty && (
        <Accordion
          defaultExpanded
          sx={{ borderRadius: 3, boxShadow: "0 4px 20px rgba(0,0,0,0.08)", overflow: "hidden", mb: 3 }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            sx={{ background: "linear-gradient(90deg,#08103A,#0057B7)", color: "white", px: 3 }}
          >
            <Box>
              <Typography variant="h6" fontWeight={700}>Duty Switching & Reassignment</Typography>
              <Typography variant="caption">For Leave Approving Authority and administrators. Every change is recorded.</Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails sx={{ p: 2.5 }}>
            {switchNotice && <Alert severity={switchNotice.severity} onClose={() => setSwitchNotice(null)} sx={{ mb: 2 }}>{switchNotice.text}</Alert>}
            <Grid container spacing={2}>
              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  size="small"
                  type="date"
                  label="Duty date"
                  InputLabelProps={{ shrink: true }}
                  value={switchDate}
                  onChange={(event) => {
                    setSwitchDate(event.target.value);
                    setSwitchEmployeeId("");
                    setSwitchLeaveId("");
                    setSwitchDuty("");
                  }}
                />
              </Grid>
              <Grid item xs={12} md={5}>
                <FormControl fullWidth size="small">
                  <InputLabel>Employee to reassign</InputLabel>
                  <Select
                    label="Employee to reassign"
                    value={switchEmployeeId}
                    onChange={(event) => {
                      const employee = switchOptions.find((item) => item.employeeId === event.target.value);
                      setSwitchEmployeeId(event.target.value);
                      setSwitchGroup(employee?.groupName || "");
                    }}
                  >
                    {switchOptions.map((item) => (
                      <MenuItem key={item.employeeId} value={item.employeeId} disabled={item.onLeave}>
                        {item.name || item.employeeId} ({item.employeeId}) · {item.assignedDuty || "No duty"} · {item.groupName || "No group"}{item.onLeave ? " · On leave" : ""}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={4}>
                <FormControl fullWidth size="small">
                  <InputLabel>Link approved leave (optional)</InputLabel>
                  <Select
                    label="Link approved leave (optional)"
                    value={switchLeaveId}
                    onChange={(event) => {
                      const leave = pendingLeaves.find((item) => item.id === event.target.value);
                      setSwitchLeaveId(event.target.value);
                      if (leave) {
                        setSwitchDuty(leave.assignedDuty || "");
                        setSwitchGroup(leave.groupName || "");
                      }
                    }}
                  >
                    <MenuItem value="">Manual duty change only</MenuItem>
                    {leavesForSwitchDate.map((leave) => (
                      <MenuItem key={leave.id} value={leave.id}>
                        Replace {leave.name} · {leave.assignedDuty || "Duty"} · {leave.groupName}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={3}>
                <FormControl fullWidth size="small" disabled={Boolean(switchLeaveId)}>
                  <InputLabel>New duty</InputLabel>
                  <Select label="New duty" value={switchDuty} onChange={(event) => setSwitchDuty(event.target.value)}>
                    {dutyChoices.map((duty) => <MenuItem key={duty} value={duty}>{duty}</MenuItem>)}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={3}>
                <FormControl fullWidth size="small" disabled={Boolean(switchLeaveId)}>
                  <InputLabel>New group</InputLabel>
                  <Select label="New group" value={switchGroup} onChange={(event) => setSwitchGroup(event.target.value)}>
                    {groupChoices.map((group) => <MenuItem key={group} value={group}>{group}</MenuItem>)}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Duty mode</InputLabel>
                  <Select label="Duty mode" value={switchMode} onChange={(event) => setSwitchMode(event.target.value)}>
                    <MenuItem value="normal">Normal Duty Reassignment</MenuItem>
                    <MenuItem value="double">C-OFF Double Duty (Additional Duty)</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={3}>
                <TextField fullWidth size="small" label="Reason for duty change" value={switchReason} onChange={(event) => setSwitchReason(event.target.value)} />
              </Grid>
              <Grid item xs={12} md={2}>
                <Button fullWidth variant="contained" disabled={switchSaving || !switchEmployeeId} onClick={saveDutySwitch} sx={{ height: 40, background: switchMode === "double" ? "#7b1fa2" : "#0057B7", fontWeight: 800 }}>
                  {switchSaving ? "Saving..." : switchLeaveId ? (switchMode === "double" ? "Assign Double Duty" : "Assign replacement") : (switchMode === "double" ? "Add Double Duty" : "Change duty")}
                </Button>
              </Grid>
            </Grid>

            {selectedSwitchEmployee && (
              <Alert severity="info" sx={{ mt: 2 }}>
                Current assignment: <strong>{selectedSwitchEmployee.assignedDuty || "-"}</strong> in <strong>{selectedSwitchEmployee.groupName || "-"}</strong>.
                {selectedSwitchLeave && <> The selected leave duty <strong>{selectedSwitchLeave.assignedDuty || "-"}</strong> will be assigned and the employee’s previous duty will be retained in the audit.</>}
              </Alert>
            )}

            <Typography sx={{ mt: 2.5, mb: 1, fontWeight: 900, color: "#0F172A" }}>Recent duty changes</Typography>
            <TableContainer sx={{ maxHeight: 280, border: "1px solid #E2E8F0", borderRadius: 2 }}>
              <Table size="small" stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Employee</TableCell>
                    <TableCell>Previous</TableCell>
                    <TableCell>Changed to</TableCell>
                    <TableCell>Reason</TableCell>
                    <TableCell>Changed by</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {switchHistory.map((item) => (
                    <TableRow key={item._id} hover>
                      <TableCell sx={{ whiteSpace: "nowrap" }}>{dayjs(item.date).format("DD MMM YYYY")}</TableCell>
                      <TableCell><Typography variant="body2" fontWeight={800}>{item.employeeName || item.employeeId}</Typography><Typography variant="caption">{item.employeeId}</Typography></TableCell>
                      <TableCell>{item.previous?.assignedDuty || "-"} · {item.previous?.groupName || "-"}</TableCell>
                      <TableCell>{item.updated?.assignedDuty || "-"} · {item.updated?.groupName || "-"}</TableCell>
                      <TableCell>{item.reason || "-"}</TableCell>
                      <TableCell><Typography variant="body2">{item.changedByName || item.changedBy}</Typography><Typography variant="caption">{item.changedOn ? dayjs(item.changedOn).format("DD MMM HH:mm") : ""}</Typography></TableCell>
                    </TableRow>
                  ))}
                  {!switchHistory.length && <TableRow><TableCell colSpan={6} align="center">No duty changes recorded in this period.</TableCell></TableRow>}
                </TableBody>
              </Table>
            </TableContainer>
          </AccordionDetails>
        </Accordion>
      )}

      {/* ========================= */}
      {/* PENDING LEAVES */}
      {/* ========================= */}

      <Collapse in={activeWorkflow === "leave"} timeout={420} unmountOnExit>
        <Box id="replacement-workflow-leave" sx={{ scrollMarginTop: 110 }}>
          <Accordion
            defaultExpanded
            sx={{
              borderRadius: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              overflow: "hidden",
              mb: 3
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              sx={{
                background: "linear-gradient(90deg,#2e7d32,#66bb6a)",
                color: "white",
                px: 3
              }}
            >
              <Typography variant="h6" fontWeight={600}>
                Leaves Requiring Replacement
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              <Paper elevation={0} sx={{ p: 2 }}>

                <Box sx={{ mb: 1.4, px: 1.2, py: .7, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, flexWrap: "wrap", borderRadius: 2, background: "#F4FAF5", border: "1px solid #D5E8D8" }}>
                  <Typography sx={{ fontSize: 11, color: "#475569", fontWeight: 800 }}>{visiblePendingLeaves.length} of {pendingLeaves.length} approved leave duties shown</Typography>
                  <Stack direction="row" spacing={1.5} useFlexGap flexWrap="wrap">
                    <FormControlLabel control={<Switch size="small" checked={futureLeaveOnly} onChange={(event) => setFutureLeaveOnly(event.target.checked)} />} label="Future leave only" sx={{ m: 0, "& .MuiFormControlLabel-label": { fontSize: 11, fontWeight: 850 } }} />
                    <FormControlLabel control={<Switch size="small" checked={requiredReplacementOnly} onChange={(event) => setRequiredReplacementOnly(event.target.checked)} />} label="Required replacement only" sx={{ m: 0, "& .MuiFormControlLabel-label": { fontSize: 11, fontWeight: 850 } }} />
                  </Stack>
                </Box>

                <TableContainer sx={{ maxHeight: 380, minHeight: visiblePendingLeaves.length ? 150 : 72, border: "1px solid #D7E3F4", borderRadius: 2 }}>
                  <Table size="small" stickyHeader>

                    <TableHead>
                      <TableRow sx={{ background: "#1b5e20" }}>
                        <TableCell sx={{ color: "white" }}>Employee</TableCell>
                        <TableCell sx={{ color: "white" }}>Group</TableCell>
                        <TableCell sx={{ color: "white" }}>Date</TableCell>
                        <TableCell sx={{ color: "white" }}>Leave Type</TableCell>
                        <TableCell sx={{ color: "white" }}>Replacement required</TableCell>
                        <TableCell sx={{ color: "white" }}>Action</TableCell>
                      </TableRow>
                    </TableHead>

                    <TableBody>

                      {visiblePendingLeaves.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={6} align="center">
                            No approved leave matches the selected filters
                          </TableCell>
                        </TableRow>
                      )}

                      {visiblePendingLeaves.map((l) => (
                        <TableRow key={l.id} hover>

                          <TableCell>{l.name}</TableCell>
                          <TableCell>{l.groupName}</TableCell>
                          <TableCell>{dayjs(l.date).format("DD MMM YYYY")}</TableCell>
                          <TableCell>{l.leaveType}</TableCell>

                          <TableCell>
                            <Chip label={l.replacementRequired ? "R · Mandatory" : "Optional"} size="small" color={l.replacementRequired ? "error" : "default"} variant={l.replacementRequired ? "filled" : "outlined"} />
                          </TableCell>

                          <TableCell>

                            <Button
                              size="small"
                              variant="contained"
                              sx={{ background: "#6a1b9a" }}
                              onClick={() => openCandidateDialog(l)}
                            >
                              Assign
                            </Button>

                            {l.isSIC && (
                              <Button
                                size="small"
                                variant="outlined"
                                color="warning"
                                sx={{ ml: 1 }}
                                onClick={() => openSICDialog(l)}
                              >
                                Acting SIC
                              </Button>
                            )}

                          </TableCell>

                        </TableRow>
                      ))}

                    </TableBody>
                  </Table>
                </TableContainer>

              </Paper>
            </AccordionDetails>
          </Accordion>

        </Box>
      </Collapse>

      <Collapse in={activeWorkflow === "board"} timeout={420} unmountOnExit>
        <Box id="replacement-workflow-board" sx={{ scrollMarginTop: 110 }}>
          <Accordion
            defaultExpanded
            sx={{ borderRadius: 3, boxShadow: "0 4px 20px rgba(0,0,0,0.08)", overflow: "hidden", mb: 3 }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              sx={{ background: "linear-gradient(90deg,#08103A,#0057B7)", color: "white", px: 3 }}
            >
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", pr: 2 }}>
                <Typography variant="h6" fontWeight={700}>Replacement Duties &amp; Decision History Board</Typography>
                <Chip size="small" label={`${visibleReplacementRows.length} Total Assignments`} sx={{ bgcolor: "rgba(255,255,255,0.25)", color: "#FFFFFF", fontWeight: 800 }} />
              </Box>
            </AccordionSummary>
            <AccordionDetails>
              {/* Central History Navigation Banner */}
              <Paper
                elevation={0}
                sx={{
                  p: 1.5,
                  mb: 2,
                  borderRadius: 2.5,
                  bgcolor: "#F0F7FF",
                  border: "1px solid #BAE6FD",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 1.5,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#0369A1" }}>
                    📍 Portal History Tracking Locations:
                  </Typography>
                  <Typography variant="caption" sx={{ color: "#475569" }}>
                    View complete records across duty allocations, rejections, mail delivery, and shift roles.
                  </Typography>
                </Box>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  <Button
                    size="small"
                    variant="outlined"
                    component="a"
                    href="/crew/reports?tab=replacement-pool"
                    sx={{ textTransform: "none", fontWeight: 700, fontSize: "0.78rem", bgcolor: "#fff", borderColor: "#7DD3FC", color: "#0284C7" }}
                  >
                    📋 Employee Rejection Matrix &amp; Pool History
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    component="a"
                    href="/crew/reports?tab=detail"
                    sx={{ textTransform: "none", fontWeight: 700, fontSize: "0.78rem", bgcolor: "#fff", borderColor: "#93C5FD", color: "#1D4ED8" }}
                  >
                    📊 Comprehensive Activity Log (Leaves/Duties)
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    component="a"
                    href="/crew/shift-history"
                    sx={{ textTransform: "none", fontWeight: 700, fontSize: "0.78rem", bgcolor: "#fff", borderColor: "#C7D2FE", color: "#4338CA" }}
                  >
                    🔄 Shift History Admin
                  </Button>
                </Stack>
              </Paper>

              <Box sx={{ display: "flex", gap: 1, mb: 1.5, flexWrap: "wrap", alignItems: "center" }}>
                <TextField type="date" size="small" label="From" InputLabelProps={{ shrink: true }} value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                <TextField type="date" size="small" label="To" InputLabelProps={{ shrink: true }} value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                <TextField size="small" label="Replacement employee ID" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} />
                <Button variant="contained" onClick={fetchDecisionAudit} sx={{ textTransform: "none", fontWeight: 800 }}>Refresh Board</Button>
              </Box>

              {/* Quick Status Filter Tabs */}
              <Box sx={{ mb: 1.5, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, flexWrap: "wrap" }}>
                <Stack direction="row" spacing={0.8} flexWrap="wrap" alignItems="center">
                  <Typography variant="caption" sx={{ fontWeight: 800, color: "#64748B", mr: 0.5 }}>Quick Filter:</Typography>
                  <Chip
                    size="small"
                    label={`All (${visibleReplacementRows.length})`}
                    color={historyStatusFilter === "ALL" ? "primary" : "default"}
                    onClick={() => setHistoryStatusFilter("ALL")}
                    sx={{ fontWeight: 800, cursor: "pointer" }}
                  />
                  <Chip
                    size="small"
                    label={`Denied / Cancelled (${countDenied})`}
                    color={historyStatusFilter === "DENIED" ? "error" : "default"}
                    onClick={() => setHistoryStatusFilter("DENIED")}
                    sx={{ fontWeight: 800, cursor: "pointer" }}
                  />
                  <Chip
                    size="small"
                    label={`Auto-accepted (${countAuto})`}
                    color={historyStatusFilter === "AUTO" ? "success" : "default"}
                    onClick={() => setHistoryStatusFilter("AUTO")}
                    sx={{ fontWeight: 800, cursor: "pointer" }}
                  />
                  <Chip
                    size="small"
                    label={`Accepted (${countAccepted})`}
                    color={historyStatusFilter === "ACCEPTED" ? "success" : "default"}
                    onClick={() => setHistoryStatusFilter("ACCEPTED")}
                    sx={{ fontWeight: 800, cursor: "pointer" }}
                  />
                  <Chip
                    size="small"
                    label={`Pending (${countPending})`}
                    color={historyStatusFilter === "PENDING" ? "warning" : "default"}
                    onClick={() => setHistoryStatusFilter("PENDING")}
                    sx={{ fontWeight: 800, cursor: "pointer" }}
                  />
                  {countMailFailed > 0 && (
                    <Chip
                      size="small"
                      label={`Mail Issues (${countMailFailed})`}
                      color={historyStatusFilter === "MAIL_FAILED" ? "error" : "default"}
                      onClick={() => setHistoryStatusFilter("MAIL_FAILED")}
                      sx={{ fontWeight: 900, cursor: "pointer", border: "1px solid #EF4444" }}
                    />
                  )}
                </Stack>
                <Button size="small" variant="outlined" onClick={() => setShowOlderAssignments((value) => !value)} sx={{ textTransform: "none", fontWeight: 850 }}>
                  {showOlderAssignments ? "Hide older assignments" : "Show older assignments"}
                </Button>
              </Box>

              <TableContainer sx={{ maxHeight: 560, minHeight: statusFilteredReplacementRows.length ? 180 : 72, border: "1px solid #D7E3F4", borderRadius: 2 }}>
                <Table size="small" stickyHeader>
                  <TableHead>
                    <TableRow sx={{ background: "#EAF2FF" }}>
                      <TableCell><strong>Date / Duty</strong></TableCell>
                      <TableCell><strong>Replacement Employee</strong></TableCell>
                      <TableCell><strong>Replaced Employee</strong></TableCell>
                      <TableCell><strong>Reporting Officer(s)</strong></TableCell>
                      <TableCell><strong>Decision &amp; Mail Status</strong></TableCell>
                      <TableCell><strong>Decision Audit</strong></TableCell>
                      <TableCell align="right"><strong>Action</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {statusFilteredReplacementRows.map((item) => {
                      const isDeniedOrCancelled = item.status === "Denied" || item.status === "Cancelled";
                      const shownStatus = item.status === "Denied" ? "Declined / Denied" : item.status === "Cancelled" ? "Cancelled" : item.status;
                      const statusColor = isDeniedOrCancelled ? "error" : item.status === "Accepted" ? "success" : item.status === "Pending" ? "warning" : "default";
                      const current = item.currentAssignment;
                      const isCurrentReplacement = current && String(current.replacement?.employeeId || "") === String(item.employeeId || "");
                      const mailInfo = isDeniedOrCancelled
                        ? (item.cancellationMailDelivery || item.mailDelivery)
                        : item.mailDelivery;
                      const mailIsFailed = mailInfo?.status === "failed";
                      const isSendingMail = triggeringMailKey === (item.id || `${item.employeeId}-${item.date}`);

                      return (
                        <TableRow key={item.rowKey} hover sx={isDeniedOrCancelled ? { bgcolor: "#FFF5F5" } : {}}>
                          <TableCell>
                            <Typography variant="body2" fontWeight={800}>{item.date ? dayjs(item.date).format("DD MMM YYYY") : "-"}</Typography>
                            <Typography variant="caption">{item.assignedDuty || "-"} · {item.assignmentMode || "normal"}</Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" fontWeight={700}>{item.employeeName || "-"}</Typography>
                            <Typography variant="caption" color="text.secondary">{item.employeeId || "-"}</Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">{item.replacedEmployeeName || "-"}</Typography>
                            <Typography variant="caption" color="text.secondary">{item.groupName || "-"} · {item.leaveType || "-"}</Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="caption">{(item.controllerNames || []).join(", ") || "Not mapped"}</Typography>
                          </TableCell>
                          <TableCell sx={{ minWidth: 200 }}>
                            <Chip size="small" label={shownStatus || "Pending"} color={statusColor} sx={{ fontWeight: 800 }} />
                            {item.autoAccepted && <Typography display="block" variant="caption" color="success.main" fontWeight={800}>Auto-accepted at cutoff</Typography>}
                            {item.reason && (
                              <Typography display="block" variant="caption" color="error.main" sx={{ mt: 0.3, fontWeight: 700 }}>
                                Remarks: {item.reason}
                              </Typography>
                            )}

                            {/* Mail Delivery Status and Resend Button */}
                            <Box sx={{ mt: 0.8, p: 0.8, bgcolor: isDeniedOrCancelled ? "#FEF2F2" : "#F8FAFC", borderRadius: 1.5, border: "1px solid", borderColor: isDeniedOrCancelled ? "#FECACA" : "#E2E8F0" }}>
                              {mailInfo?.status ? (
                                <>
                                  <Typography
                                    display="block"
                                    variant="caption"
                                    fontWeight={800}
                                    color={mailInfo.status === "sent" ? "success.main" : mailIsFailed ? "error.main" : "text.secondary"}
                                  >
                                    {isDeniedOrCancelled ? "Revocation Mail" : "Duty Mail"}: {mailInfo.status} ({mailInfo.recipientCount || 0} recipients)
                                  </Typography>
                                  {mailIsFailed && mailInfo.error && (
                                    <Typography display="block" variant="caption" color="error.main" sx={{ maxWidth: 220, fontSize: "0.7rem", lineHeight: 1.2, mt: 0.2 }}>
                                      ⚠️ {mailInfo.error}
                                    </Typography>
                                  )}
                                </>
                              ) : (
                                <Typography display="block" variant="caption" color="text.secondary" fontWeight={700}>
                                  Mail: Not recorded
                                </Typography>
                              )}

                              <Button
                                size="small"
                                color={mailIsFailed ? "error" : isDeniedOrCancelled ? "secondary" : "primary"}
                                variant={mailIsFailed ? "contained" : "outlined"}
                                onClick={() => isDeniedOrCancelled ? handleTriggerCancellationMail(item) : handleTriggerDutyMail(item)}
                                disabled={isSendingMail}
                                startIcon={<Mail size={12} />}
                                sx={{ mt: 0.6, textTransform: "none", fontSize: "0.72rem", py: 0.2, px: 0.8, fontWeight: 800 }}
                              >
                                {isSendingMail
                                  ? "Sending..."
                                  : mailIsFailed
                                    ? (isDeniedOrCancelled ? "Retry Revocation Mail" : "Retry Duty Mail")
                                    : (isDeniedOrCancelled ? "Resend Revocation Mail" : "Resend Duty Mail")}
                              </Button>
                            </Box>
                          </TableCell>
                          <TableCell sx={{ minWidth: 260 }}>
                            {(item.decisionHistory || []).length ? (item.decisionHistory || []).map((entry, index) => (
                              <Typography key={`${item.rowKey}-${index}`} variant="caption" display="block" sx={{ mb: .35 }}>
                                <strong>{entry.action === "Denied" ? "Declined / Denied" : entry.action}</strong> by {entry.actedByName || entry.actedBy || "-"} ({entry.actorRole || "-"})
                                {entry.actedAt ? ` · ${dayjs(entry.actedAt).format("DD MMM YYYY HH:mm")}` : ""}
                                {entry.reason ? ` · "${entry.reason}"` : ""}
                              </Typography>
                            )) : <Typography variant="caption" color="text.secondary">Awaiting employee decision</Typography>}
                          </TableCell>
                          <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                            {isCurrentReplacement ? (
                              <Box sx={{ display: "flex", justifyContent: "flex-end", gap: .75 }}>
                                {current.isSIC && <Button size="small" color="warning" variant="contained" onClick={() => openSICDialog(current, "Assigned replacement board")}>{current.actingSIC?.employeeId ? "Change acting SIC" : "Assign acting SIC"}</Button>}
                                {current.canChange !== false && (
                                  <Button size="small" variant="outlined" onClick={() => openCandidateDialog(current)}>
                                    Change assignment
                                  </Button>
                                )}
                                {["Pending", "Accepted", ""].includes(String(item.status || "")) && (
                                  <Button
                                    size="small"
                                    color="warning"
                                    variant="contained"
                                    onClick={() => openAdminCancelDialog(item)}
                                    sx={{ textTransform: "none", fontWeight: 800 }}
                                  >
                                    Cancel / Deny (Remarks)
                                  </Button>
                                )}
                                <Button size="small" color="error" variant="outlined" onClick={() => deleteReplacementAssignment(current)}>
                                  Delete
                                </Button>
                              </Box>
                            ) : isDeniedOrCancelled ? (
                              <Box sx={{ display: "flex", justifyContent: "flex-end", gap: .75 }}>
                                <Button
                                  size="small"
                                  color="secondary"
                                  variant="outlined"
                                  onClick={() => handleTriggerCancellationMail(item)}
                                  disabled={isSendingMail}
                                  sx={{ textTransform: "none", fontWeight: 700, fontSize: "0.75rem" }}
                                >
                                  Resend Mail
                                </Button>
                              </Box>
                            ) : ["Pending", "Accepted"].includes(String(item.status || "")) && (item.id || item.leaveId) ? (
                              <Button
                                size="small"
                                color="warning"
                                variant="contained"
                                onClick={() => openAdminCancelDialog(item)}
                                sx={{ textTransform: "none", fontWeight: 800 }}
                              >
                                Cancel / Deny (Remarks)
                              </Button>
                            ) : (
                              <Typography variant="caption" color="text.secondary">{current ? "Previous assignment" : "Audit record"}</Typography>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                    {!statusFilteredReplacementRows.length && (
                      <TableRow>
                        <TableCell colSpan={7} align="center" sx={{ py: 3, color: "#64748B" }}>
                          No replacement records found for the selected filter.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </AccordionDetails>
          </Accordion>
        </Box>
      </Collapse>

      {/* ################# SIC Section ################### */}


      <Collapse in={activeWorkflow === "sic" || (["leave", "board"].includes(activeWorkflow) && pendingSIC.length > 0)} timeout={420} unmountOnExit>
        <Box id="replacement-workflow-sic" sx={{ scrollMarginTop: 110 }}>
          <Accordion
            defaultExpanded
            sx={{
              borderRadius: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              overflow: "hidden",
              mb: 3
            }}
          >

            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              sx={{
                background: "linear-gradient(90deg,#ef6c00,#ffb74d)",
                color: "white",
                px: 3
              }}
            >

              <Typography variant="h6" fontWeight={600}>
                SIC Assignment Pending
              </Typography>

            </AccordionSummary>

            <AccordionDetails>

              <Paper elevation={0} sx={{ p: 2 }}>

                <TableContainer sx={{ maxHeight: 380, minHeight: pendingSIC.length ? 150 : 72, border: "1px solid #D7E3F4", borderRadius: 2 }}>

                  <Table size="small" stickyHeader>

                    <TableHead>
                      <TableRow sx={{ background: "#e65100" }}>
                        <TableCell sx={{ color: "white" }}>Employee</TableCell>
                        <TableCell sx={{ color: "white" }}>Group</TableCell>
                        <TableCell sx={{ color: "white" }}>Date</TableCell>
                        <TableCell sx={{ color: "white" }}>Leave Type</TableCell>
                        <TableCell sx={{ color: "white" }}>Manpower replacement</TableCell>
                        <TableCell sx={{ color: "white" }}>SIC coverage action</TableCell>
                      </TableRow>
                    </TableHead>

                    <TableBody>

                      {pendingSIC.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={6} align="center">
                            No SIC assignment pending
                          </TableCell>
                        </TableRow>
                      )}

                      {pendingSIC.map((l) => (

                        <TableRow key={l.id} hover>

                          <TableCell>{l.name}</TableCell>
                          <TableCell>{l.groupName}</TableCell>
                          <TableCell>
                            {dayjs(l.date).format("DD MMM YYYY")}
                          </TableCell>
                          <TableCell>{l.leaveType}</TableCell>

                          <TableCell>
                            {l.replacementAssigned ? (
                              <Chip
                                size="small"
                                color="success"
                                label={`Assigned: ${l.replacement?.name || l.replacement?.employeeId || "Replacement"}`}
                              />
                            ) : (
                              <Button
                                variant="outlined"
                                size="small"
                                onClick={() => openCandidateDialog(l)}
                              >
                                Assign replacement
                              </Button>
                            )}
                          </TableCell>

                          <TableCell>
                            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                              <Button
                                variant="contained"
                                size="small"
                                color="warning"
                                onClick={() => openSICDialog(l, "Same-shift acting-SIC assignment")}
                              >
                                Assign from this shift
                              </Button>
                              <Button
                                variant="outlined"
                                size="small"
                                onClick={() => openSICExchange(l)}
                              >
                                Use duty exchange
                              </Button>
                            </Box>

                          </TableCell>

                        </TableRow>

                      ))}

                    </TableBody>

                  </Table>

                </TableContainer>

              </Paper>

            </AccordionDetails>

          </Accordion>
        </Box>
      </Collapse>

      {/* ========================= */}
      {/* HISTORY */}
      {/* ========================= */}

      <Collapse in={historyVisible} unmountOnExit>
        <Accordion
          defaultExpanded
          sx={{
            borderRadius: 3,
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            overflow: "hidden",
            mb: 3
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            sx={{
              background: "linear-gradient(90deg,#004d40,#26a69a)",
              color: "white",
              px: 3
            }}
          >
            <Typography variant="h6" fontWeight={600}>
              Replacement History
            </Typography>
          </AccordionSummary>

          <AccordionDetails>

            <Paper elevation={0} sx={{ p: 2 }}>

              <Box sx={{ display: "flex", gap: 2, mb: 2 }}>

                <TextField type="date" size="small" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                <TextField type="date" size="small" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                <TextField size="small" label="Employee ID" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} />

                <Button variant="contained" onClick={fetchHistory}>
                  Search
                </Button>

              </Box>

              <Table size="small">

                <TableHead>
                  <TableRow sx={{ background: "#004d40" }}>
                    <TableCell sx={{ color: "white" }}>Date</TableCell>
                    <TableCell sx={{ color: "white" }}>Replacement Employee</TableCell>
                    <TableCell sx={{ color: "white" }}>Replaced Employee</TableCell>
                    <TableCell sx={{ color: "white" }}>Group</TableCell>
                    <TableCell sx={{ color: "white" }}>Leave Type</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>

                  {history.map((h, i) => (
                    <TableRow key={i}>
                      <TableCell>{dayjs(h.date).format("DD MMM YYYY")}</TableCell>
                      <TableCell>{h.employeeName}</TableCell>
                      <TableCell>{h.replacedEmployee}</TableCell>
                      <TableCell>{h.groupName}</TableCell>
                      <TableCell>{h.leaveType}</TableCell>
                    </TableRow>
                  ))}

                </TableBody>

              </Table>

            </Paper>

          </AccordionDetails>
        </Accordion>
      </Collapse>

      {/* ========================= */}
      {/* REPLACEMENT DIALOG */}
      {/* ========================= */}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} fullWidth maxWidth="lg">

        <DialogTitle sx={{ background: "linear-gradient(90deg,#4a148c,#7b1fa2)", color: "#fff" }}>Smart Replacement Selection</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          {assignError && (
            <Alert severity="error" onClose={() => setAssignError("")} sx={{ mb: 2 }}>
              {assignError}
            </Alert>
          )}
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: { xs: "stretch", md: "center" }, flexDirection: { xs: "column", md: "row" }, gap: 2, mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Candidates use current Organization Master reporting and verified shift history. Past groups establish experience only; they do not control current reporting.
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems={{ xs: "stretch", sm: "center" }}>
              <FormControl size="small" sx={{ minWidth: 230 }}>
                <InputLabel>Assignment mode</InputLabel>
                <Select
                  value={selectedMode}
                  label="Assignment mode"
                  onChange={(e) => {
                    const val = e.target.value;
                    setSelectedMode(val);
                    if (val === "double") setOverrideCategory(true);
                  }}
                >
                  <MenuItem value="normal">Normal Replacement</MenuItem>
                  <MenuItem value="double">C-OFF Double Duty (Additional Duty)</MenuItem>
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 200 }}>
                <InputLabel>Candidate filter</InputLabel>
                <Select
                  value={candidateFilter}
                  label="Candidate filter"
                  onChange={(e) => handleCandidateFilterChange(e.target.value)}
                >
                  <MenuItem value="all">All employee</MenuItem>
                  <MenuItem value="sic">Only SIC</MenuItem>
                  <MenuItem value="shift_engineer">Only Shift Engineer</MenuItem>
                </Select>
              </FormControl>
              <FormControlLabel
                control={<Checkbox size="small" checked={overrideCategory} onChange={(e) => setOverrideCategory(e.target.checked)} />}
                label={<Typography sx={{ fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}>Allow cross-category swap</Typography>}
              />
            </Stack>
          </Box>
          {selectedMode === "double" && (
            <Alert severity="info" sx={{ mb: 1.5 }}>
              <strong>C-OFF Double Duty</strong> keeps the employee&apos;s existing rostered shift, adds this duty as an additional duty, awards 1 C-OFF credit, and allows cross-category assignment (e.g. Shift Engineer covering an SIC leave).
            </Alert>
          )}

          <Typography variant="subtitle2" sx={{ mb: 1 }}>
            Candidate selection order · required duty: {candidates[0]?.requiredDuty || "-"}
          </Typography>
          <TableContainer sx={{ border: "1px solid #CBD5E1", borderRadius: 2, maxHeight: "62vh" }}>
            <Table size="small" stickyHeader sx={{ minWidth: 1280 }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 900 }}>Order</TableCell>
                  <TableCell sx={{ fontWeight: 900, minWidth: 180 }}>Employee</TableCell>
                  <TableCell sx={{ fontWeight: 900 }}>Candidate pool</TableCell>
                  <TableCell sx={{ fontWeight: 900, minWidth: 220 }}>Current unit / reporting line</TableCell>
                  <TableCell sx={{ fontWeight: 900 }}>Duty on date</TableCell>
                  <TableCell sx={{ fontWeight: 900 }}>Next day</TableCell>
                  <TableCell sx={{ fontWeight: 900 }}>Last matching duty</TableCell>
                  <TableCell sx={{ fontWeight: 900 }}>Days since</TableCell>
                  <TableCell sx={{ fontWeight: 900 }}>This month</TableCell>
                  <TableCell sx={{ fontWeight: 900 }}>Denied</TableCell>
                  <TableCell sx={{ fontWeight: 900, textAlign: "right" }}>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {orderedCandidates.map((candidate) => {
                  const unit = [
                    ...(candidate.organization?.departments || []),
                    ...(candidate.organization?.verticals || []),
                    ...(candidate.organization?.sections || []),
                  ].filter(Boolean).join(" · ") || "Organization Master";
                  const hasMatchingDuty = Boolean(candidate.lastMatchingDutyDate);
                  const displayedDutyDate = candidate.lastMatchingDutyDate || candidate.lastDutyDate;
                  const lastDuty = displayedDutyDate ? dayjs(displayedDutyDate).format("DD MMM YYYY") : "Never recorded";
                  const dutyAge = hasMatchingDuty ? candidate.daysSinceMatchingDuty : candidate.daysSinceLastDuty;
                  return <TableRow key={candidate.employeeId} hover sx={{ "&:hover": { background: "#F5FAFF" } }}>
                    <TableCell><Chip size="small" label={candidate.serialNo || "-"} sx={{ fontWeight: 900, background: "#E8F1FF", color: "#0057B7" }} /></TableCell>
                    <TableCell><Button variant="text" onClick={() => openCandidateHistory(candidate)} sx={{ minWidth: 0, p: 0, justifyContent: "flex-start", textTransform: "none", fontSize: 12.5, fontWeight: 900 }}>{candidate.name}</Button><Typography sx={{ fontSize: 11, color: "#64748B" }}>{candidate.designation || "-"} · {candidate.employeeId}</Typography><Typography sx={{ fontSize: 9.8, color: "#2563EB" }}>Click for replacement history</Typography></TableCell>
                    <TableCell><Chip size="small" label={sourceLabel(candidate.source)} color={candidate.source === "replacement" ? "success" : candidate.source === "otherShift" ? "warning" : "default"} variant="outlined" />{candidate.eligibility && <Typography sx={{ mt: .4, fontSize: 10.5, color: "#0057B7", fontWeight: 800 }}>{candidate.eligibility}</Typography>}</TableCell>
                    <TableCell><Typography sx={{ fontSize: 11.5, fontWeight: 750 }}>{unit}</Typography><Typography sx={{ mt: .35, fontSize: 10.5, color: "#64748B" }}>{(candidate.authorityNames || []).join(" → ") || "No reporting line recorded"}</Typography></TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>{candidate.assignedDuty || "-"}</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>{candidate.nextDayDuty || "-"}</TableCell>
                    <TableCell sx={{ whiteSpace: "nowrap" }}>{lastDuty}{displayedDutyDate && <Typography sx={{ fontSize: 10.5, color: hasMatchingDuty ? "#15803D" : "#B45309", fontWeight: 750 }}>{hasMatchingDuty ? `${candidate.requiredDuty} · matching` : `${candidate.lastDutyType || "Shift"} · latest duty`}</Typography>}</TableCell>
                    <TableCell>{dutyAge ?? "-"}</TableCell>
                    <TableCell sx={{ whiteSpace: "nowrap" }}>{candidate.replacementCountMonth ?? 0}{candidate.replacementMonthlyTarget ? ` / ${candidate.replacementMonthlyTarget}` : ""}{candidate.replacementMonthlyTarget && <Typography sx={{ fontSize: 10, color: candidate.replacementMonthlyRemaining ? "#B45309" : "#15803D", fontWeight: 750 }}>{candidate.replacementMonthlyRemaining ? `${candidate.replacementMonthlyRemaining} remaining` : "Monthly target met"}</Typography>}</TableCell>
                    <TableCell>{candidate.denialCount ?? candidate.denialCount90Days ?? 0}</TableCell>
                    <TableCell align="right">{candidate.conflictReason && <Typography sx={{ mb: .5, fontSize: 10.5, color: "#B91C1C", fontWeight: 800 }}>{candidate.conflictReason}</Typography>}<Button size="small" variant="contained" disabled={candidate.hasConflict} onClick={() => assignReplacement(candidate.employeeId)} sx={{ whiteSpace: "nowrap" }}>Assign</Button></TableCell>
                  </TableRow>;
                })}
                {!orderedCandidates.length && <TableRow><TableCell colSpan={11} align="center" sx={{ py: 4, color: "#64748B" }}>No eligible candidates match the selected filter.</TableCell></TableRow>}
              </TableBody>
            </Table>
          </TableContainer>
        </DialogContent>


        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Close</Button>
        </DialogActions>

      </Dialog>

      <Dialog open={candidateHistory.open} onClose={() => setCandidateHistory((current) => ({ ...current, open: false }))} fullWidth maxWidth="md">
        <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontWeight: 900 }}>
          Replacement duty history · {candidateHistory.employee?.name || "Employee"}
          <IconButton onClick={() => setCandidateHistory((current) => ({ ...current, open: false }))}><span aria-hidden>×</span></IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {candidateHistory.loading ? <Box sx={{ py: 5, textAlign: "center" }}>Loading replacement duties…</Box> : candidateHistory.error ? <Alert severity="error">{candidateHistory.error}</Alert> : (
            <TableContainer sx={{ border: "1px solid #CBD5E1", borderRadius: 2, maxHeight: "58vh" }}>
              <Table size="small" stickyHeader>
                <TableHead><TableRow><TableCell sx={{ fontWeight: 900 }}>Date</TableCell><TableCell sx={{ fontWeight: 900 }}>Duty</TableCell><TableCell sx={{ fontWeight: 900 }}>Group</TableCell><TableCell sx={{ fontWeight: 900 }}>Replaced employee</TableCell><TableCell sx={{ fontWeight: 900 }}>Leave</TableCell></TableRow></TableHead>
                <TableBody>
                  {!candidateHistory.rows.length && <TableRow><TableCell colSpan={5} align="center" sx={{ py: 4, color: "#64748B" }}>No replacement duty recorded.</TableCell></TableRow>}
                  {candidateHistory.rows.map((item, index) => <TableRow key={`${item.date}-${index}`}><TableCell>{item.date ? dayjs(item.date).format("DD MMM YYYY") : "-"}</TableCell><TableCell sx={{ fontWeight: 800 }}>{item.assignedDuty || "-"}</TableCell><TableCell>{item.groupName || "-"}</TableCell><TableCell>{item.replacedEmployee || "-"}</TableCell><TableCell>{item.leaveType || "-"}</TableCell></TableRow>)}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </DialogContent>
        <DialogActions><Button onClick={() => setCandidateHistory((current) => ({ ...current, open: false }))}>Close</Button></DialogActions>
      </Dialog>

      {/* ========================= */}
      {/* SIC DIALOG */}
      {/* ========================= */}

      <Dialog open={sicDialogOpen} onClose={() => setSicDialogOpen(false)} fullWidth maxWidth="xs">

        <DialogTitle sx={{ background: "#ff9800", color: "white" }}>
          Assign Temporary SIC
        </DialogTitle>

        <DialogContent sx={{ mt: 2 }}>

          <Alert severity="info" sx={{ mb: 2 }}>Choose from this shift or the entire fleet on {selectedLeave?.date ? dayjs(selectedLeave.date).format("DD MMM YYYY") : "the leave date"}. You can assign acting SIC with or without replacement duty; the replacement employee can be a different person. Fleet selection designates SIC without changing the employee roster duty; use duty exchange when cover must be moved.</Alert>
          <TextField select fullWidth size="small" label="Candidate scope" value={sicScope} onChange={(e) => openSICDialog(selectedLeave, selectedLeave.sicAssignmentSource, e.target.value)}><MenuItem value="shift">This group and shift</MenuItem><MenuItem value="fleet">Entire fleet (not on leave)</MenuItem></TextField>
          <TextField
            select
            fullWidth
            size="small"
            label="Shift for Acting SIC"
            value={actingSICShift}
            onChange={(e) => setActingSICShift(e.target.value)}
            sx={{ mt: 2 }}
          >
            <MenuItem value="Morning">Morning shift only</MenuItem>
            <MenuItem value="Evening">Evening shift only</MenuItem>
            <MenuItem value="Night">Night shift only</MenuItem>
            <MenuItem value="All">All shifts (Both)</MenuItem>
          </TextField>
          <TextField
            select
            fullWidth
            size="small"
            label="Select SIC"
            value={selectedSIC}
            onChange={(e) => setSelectedSIC(e.target.value)}
            sx={{ mt: 2 }}
          >

            {sicCandidates.length === 0 && (
              <MenuItem disabled>No available staff for this date and scope</MenuItem>
            )}

            {sicCandidates.map(s => (
              <MenuItem key={s.employeeId} value={s.employeeId}>
                {s.name || s.employeeId} ({s.employeeId}) {s.designation ? ` - ${s.designation}` : ""} | {s.groupName || "No group"} | {s.assignedDuty || "No duty"}
              </MenuItem>
            ))}

          </TextField>

        </DialogContent>

        <DialogActions>

          <Button onClick={() => setSicDialogOpen(false)}>Skip</Button>

          <Button
            variant="contained"
            color="warning"
            onClick={assignSIC}
            disabled={!selectedSIC}
          >
            Assign SIC
          </Button>

        </DialogActions>

      </Dialog>

      {/* Admin Cancel / Deny with Remarks Dialog (supports Auto-Accepted duties) */}
      <Dialog
        open={adminCancelDialog.open}
        onClose={() => !adminCancelDialog.submitting && setAdminCancelDialog((prev) => ({ ...prev, open: false }))}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle sx={{ fontWeight: 900, color: "#9A3412" }}>
          Cancel / Deny Replacement Duty with Remarks
        </DialogTitle>
        <DialogContent dividers>
          {adminCancelDialog.row && (
            <Box sx={{ mb: 2, p: 1.5, borderRadius: 2, bgcolor: "#FFF7ED", border: "1px solid #FED7AA" }}>
              <Typography variant="body2" fontWeight={800}>
                {adminCancelDialog.row.employeeName || adminCancelDialog.row.employeeId} ({adminCancelDialog.row.employeeId})
              </Typography>
              <Typography variant="caption" display="block" color="text.secondary">
                Duty: <strong>{adminCancelDialog.row.assignedDuty || "-"}</strong> on{" "}
                <strong>{adminCancelDialog.row.date ? dayjs(adminCancelDialog.row.date).format("DD-MMM-YYYY") : "-"}</strong>
                {adminCancelDialog.row.replacedEmployeeName ? ` · In place of ${adminCancelDialog.row.replacedEmployeeName}` : ""}
              </Typography>
              {adminCancelDialog.row.autoAccepted && (
                <Chip size="small" label="Auto-accepted at cutoff — Admin override enabled" color="warning" sx={{ mt: 0.8, fontWeight: 800, fontSize: 10 }} />
              )}
            </Box>
          )}
          {adminCancelDialog.error && (
            <Alert severity="error" sx={{ mb: 1.5 }}>{adminCancelDialog.error}</Alert>
          )}
          <TextField
            autoFocus
            fullWidth
            multiline
            minRows={3}
            required
            label="Cancellation / Denial Remarks"
            placeholder="e.g., Parallel SAT in progress in SCADA/EMS and Infra"
            value={adminCancelDialog.reason}
            onChange={(e) => setAdminCancelDialog((prev) => ({ ...prev, reason: e.target.value }))}
          />
          <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
            This will mark the duty as Denied with your remarks, log it in the Sequential Duty Pool record, release the duty slot, and send a revocation email.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            disabled={adminCancelDialog.submitting}
            onClick={() => setAdminCancelDialog((prev) => ({ ...prev, open: false }))}
          >
            Close
          </Button>
          <Button
            variant="contained"
            color="error"
            disabled={!adminCancelDialog.reason.trim() || adminCancelDialog.submitting}
            onClick={submitAdminCancelWithRemarks}
          >
            {adminCancelDialog.submitting ? "Processing..." : "Confirm Cancel / Deny"}
          </Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
}
