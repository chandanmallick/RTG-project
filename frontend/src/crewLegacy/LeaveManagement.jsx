import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import dayjs from "dayjs";
import DatePickerImport from "react-multi-date-picker";
const DatePicker = DatePickerImport?.default || DatePickerImport;
import {
  Alert,
  Autocomplete,
  Box,
  Button,
  Checkbox,
  Chip,
  CircularProgress,
  Collapse,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  InputLabel,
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
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { CalendarDays, CheckCircle2, ChevronDown, ChevronUp, ClipboardList, GraduationCap, GripVertical, Plane, RefreshCw, Send, ShieldCheck, User } from "lucide-react";
import TravelOffManager from "../components/crew/TravelOffManager";
import api from "./api";
import DutyReassignmentPanel from "../components/crew/DutyReassignmentPanel";
import groupLeaveApplications from "../components/crew/groupLeaveApplications";
import LeaveTracking from "../components/crew/LeaveTracking";
import { HalfDutyDeclarationWidget } from "../components/crew/DutyNotifications";
import LeaveBlockedPeriods from "../components/crew/LeaveBlockedPeriods";
import WorkflowHeader from "../components/crew/WorkflowHeader";
import UrgencyChip, { computeUrgencyTag } from "../components/crew/UrgencyChip";
import UrgencyPromptDialog from "../components/crew/UrgencyPromptDialog";

const employeeIdOf = (employee) => String(employee?.employeeId || employee?.userId || "").trim();
const statusColor = (status) => ({
  Approved: "success",
  Forwarded: "info",
  Rejected: "error",
  Withdrawn: "default",
  Cancelled: "default",
  Applied: "warning",
  Pending: "warning",
}[status] || "default");

const stationLeaveLabel = (record = {}) => {
  if (record.stationLeaveOnly) return "Station Leave";
  const leaveType = record.leaveType || "Leave";
  return record.stationLeave ? `${leaveType} + Station Leave` : leaveType;
};

const compactDutyStyle = (duty = {}, employeeType = "Shift") => {
  const leave = String(duty.leaveStatus || "").toLowerCase();
  const shift = String(duty.shift || "").toUpperCase();
  const activeLeave = leave && !["rejected", "cancelled", "canceled", "withdrawn"].includes(leave);
  if (duty.isHoliday && employeeType === "Non-shift") return { bg: "#E9D5FF", color: "#581C87", border: "#A855F7" };
  if (leave === "approved") return { bg: "#FEE2E2", color: "#B91C1C", border: "#F87171" };
  if (activeLeave) return { bg: "#FFEDD5", color: "#C2410C", border: "#FB923C" };
  if (duty.trainingName || shift.includes("TRAINING") || shift.includes("TOUR")) return { bg: "#F3E8FF", color: "#6B21A8", border: "#C4B5FD" };
  if (["MORNING", "M1", "M2"].includes(shift)) return { bg: "#DCFCE7", color: "#14532D", border: "#86EFAC" };
  if (["EVENING", "E1", "E2"].includes(shift)) return { bg: "#FEF3C7", color: "#78350F", border: "#FCD34D" };
  if (["NIGHT", "N1", "N2"].includes(shift)) return { bg: "#DBEAFE", color: "#1E3A8A", border: "#93C5FD" };
  if (["OFF", "O1", "O2"].includes(shift)) return { bg: "#E5E7EB", color: "#111827", border: "#9CA3AF" };
  return { bg: "#F8FAFC", color: "#000", border: "#D6DEE8" };
};

function StatusChip({ value }) {
  return <Chip size="small" label={value === "Forwarded" ? "Approved & Forwarded" : value || "Pending"} color={statusColor(value)} variant="outlined" sx={{ fontWeight: 800 }} />;
}

function ReplacementFlag({ required, assigned, title }) {
  if (!required && !assigned) return null;
  const green = Boolean(assigned);
  return (
    <Tooltip title={title || (green ? "Replacement assigned" : "Replacement required and awaiting assignment")} arrow>
      <Box sx={{
        width: 22, height: 22, borderRadius: .9, display: "grid", placeItems: "center",
        color: "#FFFFFF", background: green ? "#15803D" : "#D97706", fontSize: 10, fontWeight: 950,
        boxShadow: green ? "0 0 0 3px #DCFCE7" : "0 0 0 3px #FEF3C7",
        animation: green ? "none" : "replacementPulse 1.05s ease-in-out infinite",
        "@keyframes replacementPulse": { "0%,100%": { opacity: 1, transform: "scale(1)" }, "50%": { opacity: .42, transform: "scale(.86)" } },
      }}>R</Box>
    </Tooltip>
  );
}

function SectionTitle({ icon: Icon, title, subtitle, count }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1.5 }}>
      <Box sx={{ width: 34, height: 34, borderRadius: 2, display: "grid", placeItems: "center", color: "#0057B7", background: "#E8F1FB" }}><Icon size={18} /></Box>
      <Box sx={{ flex: 1 }}>
        <Typography sx={{ fontSize: 16, fontWeight: 900, color: "#0F172A" }}>{title}</Typography>
        {subtitle && <Typography sx={{ fontSize: 11.5, color: "#64748B", fontWeight: 650 }}>{subtitle}</Typography>}
      </Box>
      {count !== undefined && <Chip label={count} size="small" sx={{ fontWeight: 900, color: "#0057B7", background: "#E8F1FB" }} />}
    </Box>
  );
}

export default function LeaveManagement({ embeddedApproval = false, embeddedApplication = false, initialApprovalDate = "", initialLeaveId = "", initialEmployeeId = "", initialApplicationDates = [], onApprovalChanged, onApplicationChanged } = {}) {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [leaveTypes, setLeaveTypes] = useState([]);
  const [dateRange, setDateRange] = useState(() => {
    if (initialApplicationDates.length) {
      const sortedDates = [...initialApplicationDates].sort();
      return [new Date(`${sortedDates[0]}T00:00:00`), new Date(`${sortedDates[sortedDates.length - 1]}T00:00:00`)];
    }
    const params = new URLSearchParams(window.location.search);
    const from = params.get("from");
    const to = params.get("to") || from;
    return from ? [new Date(`${from}T00:00:00`), new Date(`${to}T00:00:00`)] : [];
  });
  const [rows, setRows] = useState([]);
  const [compOffs, setCompOffs] = useState([]);
  const [reason, setReason] = useState("");
  const [role, setRole] = useState({});
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState(false);
  const [notice, setNotice] = useState(() => new URLSearchParams(window.location.search).get("reviseLeaveId") ? { severity: "info", text: "Select revised dates and submit a new application for approval. Cancel any existing approved dates you no longer need before reusing those dates." } : null);
  const dragFill = useRef(null);
  const [selectedWorkflowIds, setSelectedWorkflowIds] = useState(() => initialLeaveId ? [initialLeaveId] : []);
  const [replacementChoices, setReplacementChoices] = useState({});
  const [completedFrom, setCompletedFrom] = useState(dayjs().subtract(1, "day").format("YYYY-MM-DD"));
  const [completedTo, setCompletedTo] = useState("");
    const [trackingSearch, setTrackingSearch] = useState("");
  const [trackingScope, setTrackingScope] = useState("own");
    const [trackingView, setTrackingView] = useState("table");
  const [workflowView, setWorkflowView] = useState(() => embeddedApproval || new URLSearchParams(window.location.search).get("view") === "calendar" ? "calendar" : "table");
  // One row per continuous application by default; expanding a row reveals the
  // individual dates so an approver can approve/reject day-wise.
  const [expandedWorkflowApp, setExpandedWorkflowApp] = useState("");
  const [pendingClubbed, setPendingClubbed] = useState(true);
  const [approvalRoster, setApprovalRoster] = useState([]);
  const [approvalDates, setApprovalDates] = useState([]);
  const [approvalFrom, setApprovalFrom] = useState(() => initialApprovalDate || new URLSearchParams(window.location.search).get("from") || "");
  const [approvalTo, setApprovalTo] = useState(() => initialApprovalDate || new URLSearchParams(window.location.search).get("to") || "");
  const [calendarRevision, setCalendarRevision] = useState(0);
  const [approvalCalendarLoading, setApprovalCalendarLoading] = useState(false);
  const [approvalCalendarError, setApprovalCalendarError] = useState("");
  const [approvalDepartment, setApprovalDepartment] = useState("");
  const [rejectDialog, setRejectDialog] = useState({ open: false, stage: "sic", leaves: [] });
  const [rejectComment, setRejectComment] = useState("");
  const [approveDialog, setApproveDialog] = useState({ open: false, stage: "sic", leaves: [] });
  const [approveComment, setApproveComment] = useState("");
  const [urgencyPrompt, setUrgencyPrompt] = useState({ open: false, rows: [] });
  const [activeSection] = useState(() => embeddedApplication ? "apply" : new URLSearchParams(window.location.search).get("section") || "apply");
  const [applyPopupOpen, setApplyPopupOpen] = useState(embeddedApplication);
  const [trackingPopupOpen, setTrackingPopupOpen] = useState(() => !embeddedApplication && !embeddedApproval && new URLSearchParams(window.location.search).get("section") === "tracking");
  const [approvedPopupOpen, setApprovedPopupOpen] = useState(false);
  const [approvedPopupLoading, setApprovedPopupLoading] = useState(false);
  const [approvedPopupLeaves, setApprovedPopupLeaves] = useState([]);
  const [approvedCancelDates, setApprovedCancelDates] = useState({});
  const notificationLeaveRef = useMemo(() => new URLSearchParams(window.location.search).get("leaveRef") || "", []);
  const notificationRequestId = useMemo(() => new URLSearchParams(window.location.search).get("requestId") || "", []);
  const [approvedTraining, setApprovedTraining] = useState([]);
  const [pendingTrainingApprovals, setPendingTrainingApprovals] = useState([]);
  const [selectedTrainingApprovalIds, setSelectedTrainingApprovalIds] = useState([]);
  const [trainingOffChoices, setTrainingOffChoices] = useState({});
  const [expandedTrainingApprovalId, setExpandedTrainingApprovalId] = useState("");
  const [delegations, setDelegations] = useState([]);
  const [delegationEmployees, setDelegationEmployees] = useState([]);
  const [delegationForm, setDelegationForm] = useState({ delegateEmployeeId: "", startDate: dayjs().format("YYYY-MM-DD"), endDate: dayjs().format("YYYY-MM-DD"), reason: "" });

  useEffect(() => {
    if (!activeSection || loading) return;
    const targetId = activeSection === "exchange" && notificationRequestId
      ? `duty-exchange-request-${notificationRequestId}`
      : activeSection === "pending" && notificationLeaveRef
        ? `leave-workflow-${notificationLeaveRef}`
        : `leave-workspace-${activeSection}`;
    window.setTimeout(() => document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "center" }), 240);
  }, [activeSection, loading, notificationLeaveRef, notificationRequestId]);

  const loadLeaves = async () => {
    const { data } = await api.get("/leave/list", {
      params: {
        completedFrom: activeSection === "tracking" ? "2000-01-01" : completedFrom || undefined,
        completedTo: completedTo || undefined,
        focusLeaveId: embeddedApproval ? initialLeaveId || undefined : undefined,
        focusEmployeeId: embeddedApproval ? initialEmployeeId || undefined : undefined,
        focusDate: embeddedApproval ? initialApprovalDate || undefined : undefined,
      },
    });
    setLeaves(data || []);
  };
  const loadApprovedLeaveList = async () => {
    setApprovedPopupLoading(true);
    try {
      const { data } = await api.get("/leave/list", { params: { completedFrom: "2000-01-01" } });
      setApprovedPopupLeaves((data || []).filter((leave) => leave.finalStatus === "Approved" && leave.canCancel));
    } catch (error) {
      setNotice({ severity: "error", text: error.response?.data?.detail || "Approved leave could not be loaded." });
      setApprovedPopupLeaves([]);
    } finally {
      setApprovedPopupLoading(false);
    }
  };
  const openApprovedLeaveList = async () => {
    setApprovedPopupOpen(true);
    setApprovedCancelDates({});
    await loadApprovedLeaveList();
  };

  const loadDelegations = async () => {
    try {
      const { data } = await api.get("/leave/delegations");
      setDelegations(data || []);
    } catch { setDelegations([]); }
  };

  const loadDelegationEmployees = async () => {
    try {
      const { data } = await api.get("/leave/delegation-employees");
      setDelegationEmployees(data || []);
    } catch { setDelegationEmployees([]); }
  };

  const loadPage = async () => {
    setLoading(true);
    try {
      if (embeddedApproval) {
        const [roleResult, leaveResult] = await Promise.all([
          api.get("/leave/my-role"),
          api.get("/leave/list", { params: {
            focusLeaveId: initialLeaveId || undefined,
            focusEmployeeId: initialEmployeeId || undefined,
            focusDate: initialApprovalDate || undefined,
          } }),
        ]);
        setRole(roleResult.data || {});
        setLeaves(leaveResult.data || []);
        return;
      }
      if (embeddedApplication) {
        const [employeeResult, typeResult, roleResult] = await Promise.all([
          api.get("/leave/employees"),
          api.get("/leave/leave-types"),
          api.get("/leave/my-role"),
        ]);
        const people = employeeResult.data || [];
        const currentId = initialEmployeeId || new URLSearchParams(window.location.search).get("employeeId") || roleResult.data?.employeeId;
        setEmployees(people);
        setLeaveTypes(typeResult.data || []);
        setRole(roleResult.data || {});
        const requestedEmployee = people.find((item) => employeeIdOf(item) === currentId);
        setSelectedEmployee((current) => current || requestedEmployee || (initialEmployeeId ? null : people[0]) || null);
        return;
      }
      const [employeeResult, typeResult, roleResult, leaveResult] = await Promise.all([
        api.get("/leave/employees"),
        api.get("/leave/leave-types"),
        api.get("/leave/my-role"),
        api.get("/leave/list", { params: {
          completedFrom: activeSection === "tracking" ? "2000-01-01" : completedFrom,
          completedTo: completedTo || undefined,
        } }),
      ]);
      const people = employeeResult.data || [];
      const currentId = initialEmployeeId || new URLSearchParams(window.location.search).get("employeeId") || roleResult.data?.employeeId;
      setEmployees(people);
      setLeaveTypes(typeResult.data || []);
      setRole(roleResult.data || {});
      setLeaves(leaveResult.data || []);
      if (!embeddedApplication) {
        loadDelegations();
        loadDelegationEmployees();
      }
      const requestedEmployee = people.find((item) => employeeIdOf(item) === currentId);
      setSelectedEmployee((current) => current || requestedEmployee || (initialEmployeeId ? null : people[0]) || null);
      if (initialEmployeeId && !requestedEmployee) setNotice({ severity: "warning", text: "You cannot apply leave for the selected employee. Choose an employee available to your account." });
    } catch (error) {
      setNotice({ severity: "error", text: error.response?.data?.detail || "Unable to load leave management." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadPage(); }, []);
  useEffect(() => {
    const refresh = () => { setCalendarRevision(value => value + 1); loadLeaves().catch(() => {}); loadApprovedTraining(); };
    window.addEventListener("crew-workflows-changed", refresh);
    const storageRefresh = event => { if (event.key === "crew-workflows-changed") refresh(); };
    window.addEventListener("storage", storageRefresh);
    return () => { window.removeEventListener("crew-workflows-changed", refresh); window.removeEventListener("storage", storageRefresh); };
  }, [completedFrom, completedTo]);

  const saveDelegation = async () => {
    try {
      setWorking(true);
      await api.post("/leave/delegations", delegationForm);
      setNotice({ severity: "success", text: "Temporary leave-approval delegation saved." });
      setDelegationForm({ delegateEmployeeId: "", startDate: dayjs().format("YYYY-MM-DD"), endDate: dayjs().format("YYYY-MM-DD"), reason: "" });
      await Promise.all([loadDelegations(), loadLeaves()]);
    } catch (error) { setNotice({ severity: "error", text: error.response?.data?.detail || "Unable to save delegation." }); }
    finally { setWorking(false); }
  };

  const revokeDelegation = async (id) => {
    try {
      setWorking(true);
      await api.put(`/leave/delegations/${id}/revoke`);
      setNotice({ severity: "success", text: "Leave-approval delegation revoked." });
      await Promise.all([loadDelegations(), loadLeaves()]);
    } catch (error) { setNotice({ severity: "error", text: error.response?.data?.detail || "Unable to revoke delegation." }); }
    finally { setWorking(false); }
  };
  const loadApprovedTraining = async () => {
    try {
      const { data } = await api.get("/training-assign/my-approved");
      setApprovedTraining(data || []);
    } catch (error) {
      setApprovedTraining([]);
    }
  };
  const loadPendingTrainingApprovals = async () => {
    try {
      const { data } = await api.get("/training-assign/pending");
      const approvable = (data || []).filter((item) => item.canApprove);
      setPendingTrainingApprovals(approvable);
      setSelectedTrainingApprovalIds((current) => current.filter((id) => approvable.some((item) => item.id === id)));
    } catch (error) {
      setPendingTrainingApprovals([]);
    }
  };
  useEffect(() => {
    if (embeddedApproval || embeddedApplication) return;
    loadApprovedTraining();
    loadPendingTrainingApprovals();
  }, [embeddedApproval, embeddedApplication]);
  useEffect(() => {
    const stopDrag = () => { dragFill.current = null; };
    window.addEventListener("pointerup", stopDrag);
    return () => window.removeEventListener("pointerup", stopDrag);
  }, []);

  useEffect(() => {
    const targetId = employeeIdOf(selectedEmployee);
    if (!targetId) { setCompOffs([]); return; }
    api.get("/leave/comp-off/available", { params: { employeeId: targetId } })
      .then(({ data }) => setCompOffs(data || []))
      .catch(() => setCompOffs([]));
  }, [selectedEmployee]);

  const fetchDuty = async () => {
    if (!selectedEmployee || dateRange.length !== 2) {
      setNotice({ severity: "warning", text: "Select an employee and one continuous date range." });
      return;
    }
    // Calendar mode supplies native Date values; the date picker supplies
    // DateObject values. Keep both entry paths compatible.
    const asNativeDate = (value) => (typeof value?.toDate === "function" ? value.toDate() : value);
    const startDateValue = dayjs(asNativeDate(dateRange[0]));
    const endDateValue = dayjs(asNativeDate(dateRange[1]));
    if (!startDateValue.isValid() || !endDateValue.isValid()) {
      setNotice({ severity: "warning", text: "Select a valid continuous date range." });
      return;
    }
    const startDate = startDateValue.format("YYYY-MM-DD");
    const endDate = endDateValue.format("YYYY-MM-DD");
    setWorking(true);
    try {
      const { data } = await api.get("/leave/duty-detailed", { params: { employeeId: employeeIdOf(selectedEmployee), startDate, endDate } });
      const calendarDateSet = new Set(initialApplicationDates);
      setRows((data || []).map((row) => ({
        ...row,
        selected: !row.stationLeaveOnlyAllowed && (!embeddedApplication || calendarDateSet.size === 0 || calendarDateSet.has(row.date)),
        leaveType: "",
        compOffId: "",
        stationLeave: false,
      })));
      if (!data?.length) setNotice({ severity: "warning", text: "No roster or General duty rows exist in this range." });
    } catch (error) {
      setNotice({ severity: "error", text: error.response?.data?.detail || "Duty could not be loaded." });
    } finally {
      setWorking(false);
    }
  };

  const updateRow = (index, patch) => setRows((current) => current.map((row, rowIndex) => rowIndex === index ? { ...row, ...patch } : row));
  useEffect(() => {
    if (embeddedApplication && selectedEmployee && dateRange.length === 2) fetchDuty();
  }, [embeddedApplication, selectedEmployee, dateRange]);
  const setLeaveType = (index, leaveType) => {
    if (rows[index]?.stationLeaveOnlyAllowed) return;
    updateRow(index, { leaveType, compOffId: leaveType === "C-OFF" ? rows[index]?.compOffId || "" : "", selected: true });
  };

  const startFill = (event, index) => {
    const leaveType = rows[index]?.leaveType;
    if (!leaveType || leaveType === "C-OFF" || rows[index]?.stationLeaveOnlyAllowed) return;
    event.preventDefault();
    dragFill.current = { leaveType };
    updateRow(index, { selected: true });
  };
  const continueFill = (index) => {
    if (!dragFill.current || rows[index]?.stationLeaveOnlyAllowed) return;
    updateRow(index, { leaveType: dragFill.current.leaveType, compOffId: "", selected: true });
  };

  const executeSubmit = async (selectedRows) => {
    setWorking(true);
    try {
      const { data } = await api.post("/leave/apply", {
        employeeId: employeeIdOf(selectedEmployee),
        reason: reason.trim(),
        applications: selectedRows.map(({ date, leaveType, compOffId, stationLeave }) => ({ date, leaveType, compOffId: compOffId || null, stationLeave: Boolean(stationLeave) })),
      });
      setNotice({ severity: "success", text: data.message });
      setRows([]);
      setReason("");
      setDateRange([]);
      setUrgencyPrompt({ open: false, rows: [] });
      await loadLeaves();
      onApplicationChanged?.(data);
    } catch (error) {
      setNotice({ severity: "error", text: error.response?.data?.detail || "Leave application failed." });
    } finally {
      setWorking(false);
    }
  };

  const submit = async () => {
    const selectedRows = rows.filter((row) => row.selected);
    if (!selectedRows.length) return setNotice({ severity: "warning", text: "Select at least one duty row." });
    const invalidNonWorkingType = selectedRows.find((row) => row.stationLeaveOnlyAllowed && row.leaveType);
    if (invalidNonWorkingType) return setNotice({ severity: "warning", text: `Remove the leave type from ${invalidNonWorkingType.date}; only Station Leave is allowed.` });
    const missingType = selectedRows.find((row) => !row.stationLeaveOnlyAllowed && !row.leaveType);
    if (missingType) return setNotice({ severity: "warning", text: `Select a leave type for working day ${missingType.date}.` });
    const missingCompOff = selectedRows.find((row) => row.leaveType === "C-OFF" && !row.compOffId);
    if (missingCompOff) return setNotice({ severity: "warning", text: `Select a C-OFF credit for ${missingCompOff.date}.` });
    if (!reason.trim()) return setNotice({ severity: "warning", text: "Enter the reason for leave." });

    const today = dayjs().startOf("day");
    const urgentOrEmergency = selectedRows.filter((r) => {
      const tag = computeUrgencyTag(today, r.date);
      return tag === "Urgent" || tag === "Emergency";
    });

    if (urgentOrEmergency.length > 0) {
      setUrgencyPrompt({ open: true, rows: selectedRows });
      return;
    }

    await executeSubmit(selectedRows);
  };

  const act = async (endpoint, payload, successText) => {
    setWorking(true);
    try {
      const { data } = await api.put(endpoint, payload);
      setNotice({ severity: "success", text: data.message || successText });
      setSelectedWorkflowIds([]);
      await Promise.all([loadLeaves(), selectedEmployee ? api.get("/leave/comp-off/available", { params: { employeeId: employeeIdOf(selectedEmployee) } }).then(({ data: credits }) => setCompOffs(credits || [])) : Promise.resolve()]);
      window.dispatchEvent(new Event("crew-workflows-changed"));
      localStorage.setItem("crew-workflows-changed", String(Date.now()));
      onApprovalChanged?.();
    } catch (error) {
      setNotice({ severity: "error", text: error.response?.data?.detail || "Action could not be completed." });
    } finally {
      setWorking(false);
    }
  };

    const cancelLeave = (leave) => {
    if (!window.confirm(`Cancel leave for ${leave.name} on ${dayjs(leave.date).format("DD MMM YYYY")}?`)) return;
    return act(`/leave/cancel/${leave.id}`, {}, "Leave cancelled.");
  };
  // Cancel a whole continuous application, or only the supplied dates when a
  // multi-day request is trimmed date-wise. The server re-resolves the group,
  // so a single date click never removes the wrong rows.
  const cancelLeaveGroup = async ({ leave, dates = [], scope = "all" } = {}) => {
    if (!leave) return;
    setWorking(true);
    try {
      const { data } = await api.put("/leave/cancel-group", {
        leaveId: leave.id,
        leaveGroupId: leave.leaveGroupId || undefined,
        dates: scope === "dates" ? dates : undefined,
      });
      setNotice({ severity: "success", text: data.message || "Leave cancelled." });
      setSelectedWorkflowIds([]);
      await loadLeaves();
      if (approvedPopupOpen) await loadApprovedLeaveList();
      if (selectedEmployee) {
        try {
          const { data: credits } = await api.get("/leave/comp-off/available", { params: { employeeId: employeeIdOf(selectedEmployee) } });
          setCompOffs(credits || []);
        } catch { /* non-critical refresh */ }
      }
      window.dispatchEvent(new Event("crew-workflows-changed"));
      localStorage.setItem("crew-workflows-changed", String(Date.now()));
      onApprovalChanged?.();
    } catch (error) {
      setNotice({ severity: "error", text: error.response?.data?.detail || "Leave could not be cancelled." });
    } finally {
      setWorking(false);
    }
  };
  const requestTrainingOff = async (training) => {
    const choice = trainingOffChoices[training.id] || { before: false, after: false };
    if (!choice.before && !choice.after) {
      setNotice({ severity: "warning", text: "Select the day before, the day after, or both." });
      return;
    }
    setWorking(true);
    try {
      const { data } = await api.post(`/training-assign/request-adjacent-off/${training.id}`, choice);
      setNotice({ severity: "success", text: data.message || "Training OFF request sent for approval." });
      setTrainingOffChoices((current) => ({ ...current, [training.id]: { before: false, after: false } }));
      await loadApprovedTraining();
    } catch (error) {
      setNotice({ severity: "error", text: error.response?.data?.detail || error.message || "Training OFF request could not be submitted." });
    } finally {
      setWorking(false);
    }
  };
  const approveTrainingFromLeave = async () => {
    if (!selectedTrainingApprovalIds.length) {
      setNotice({ severity: "warning", text: "Select at least one training nomination to approve." });
      return;
    }
    setWorking(true);
    try {
      const { data } = await api.post("/training-assign/approve", { ids: selectedTrainingApprovalIds });
      setNotice({ severity: "success", text: data.message || "Training nominations approved and forwarded." });
      setSelectedTrainingApprovalIds([]);
      await Promise.all([loadPendingTrainingApprovals(), loadApprovedTraining(), loadLeaves()]);
    } catch (error) {
      setNotice({ severity: "error", text: error.response?.data?.detail || error.message || "Training approval could not be completed." });
    } finally {
      setWorking(false);
    }
  };
  const deleteMaster = async (leave) => {
    if (!window.confirm(`Permanently delete this leave master record for ${leave.name} on ${dayjs(leave.date).format("DD MMM YYYY")}? This cannot be undone.`)) return;
    setWorking(true);
    try {
      const { data } = await api.delete(`/leave/master/${leave.id}`);
      setNotice({ severity: "success", text: data.message || "Leave master record deleted." });
      setSelectedWorkflowIds([]);
      await loadLeaves();
    } catch (error) {
      setNotice({ severity: "error", text: error.response?.data?.detail || "Leave master record could not be deleted." });
    } finally {
      setWorking(false);
    }
  };
  const replacementChoice = (leave, stage) => {
    const key = `${stage}:${leave.id}`;
    if (Object.prototype.hasOwnProperty.call(replacementChoices, key)) return replacementChoices[key];
    if (stage === "dic" && typeof leave.dicReplacementRequired === "boolean") return leave.dicReplacementRequired;
    return Boolean(leave.sicReplacementRequired);
  };
  const setReplacementChoice = (leave, stage, checked) => {
    setReplacementChoices((current) => ({ ...current, [`${stage}:${leave.id}`]: checked }));
  };
  const openApproveDialog = (stage, targetLeaves) => {
    setApproveComment("");
    setApproveDialog({ open: true, stage, leaves: targetLeaves });
  };
  const confirmApprove = async () => {
    const targetLeaves = approveDialog.leaves || [];
    if (!targetLeaves.length) return;
    if (!approveComment.trim()) return setNotice({ severity: "warning", text: "Enter remarks before approving leave." });
    const isSicStage = approveDialog.stage === "sic";
    setApproveDialog((current) => ({ ...current, open: false }));
    await act(
      isSicStage ? "/leave/sic-forward-bulk" : "/leave/approve-bulk",
      {
        leaves: targetLeaves.map((leave) => ({ id: leave.id, replacementRequired: replacementChoice(leave, isSicStage ? "sic" : "dic") })),
        comment: approveComment.trim(),
      },
      isSicStage ? "Approved and forwarded to the next configured approver." : "Leave approved.",
    );
  };
  const sicForward = (leave) => openApproveDialog("sic", [leave]);
  const openRejectDialog = (stage, targetLeaves) => {
    setRejectComment("");
    setRejectDialog({ open: true, stage, leaves: targetLeaves });
  };
  const confirmReject = async () => {
    const targetLeaves = rejectDialog.leaves || [];
    if (!targetLeaves.length) return;
    if (!rejectComment.trim()) return setNotice({ severity: "warning", text: "Enter remarks before rejecting leave." });
    const isSicStage = rejectDialog.stage === "sic";
    setRejectDialog((current) => ({ ...current, open: false }));
    await act(
      isSicStage ? "/leave/sic-reject-bulk" : "/leave/reject-bulk",
      { leaveIds: targetLeaves.map((leave) => leave.id), comment: rejectComment.trim() },
      "Leave rejected by the current approver.",
    );
  };
  const sicReject = (leave) => openRejectDialog("sic", [leave]);
  const finalApprove = (leave) => openApproveDialog("dic", [leave]);
  const finalReject = (leave) => openRejectDialog("dic", [leave]);

  const embeddedScopeLeaves = useMemo(() => {
    if (!embeddedApproval) return leaves;
    const target = leaves.find((leave) => String(leave.id) === String(initialLeaveId))
      || leaves.find((leave) => (
        String(leave.employeeId) === String(initialEmployeeId)
        && leave.date === initialApprovalDate
      ));
    if (!target) return [];

    if (target.leaveGroupId) {
      return leaves.filter((leave) => String(leave.leaveGroupId || "") === String(target.leaveGroupId));
    }

    // Compatibility for old applications created before leaveGroupId existed:
    // keep adjacent dates belonging to the same employee and leave selection.
    const sameKind = leaves.filter((leave) => (
      String(leave.employeeId) === String(target.employeeId)
      && Boolean(leave.stationLeaveOnly) === Boolean(target.stationLeaveOnly)
      && String(leave.leaveType || "") === String(target.leaveType || "")
    )).sort((a, b) => String(a.date).localeCompare(String(b.date)));
    const targetIndex = sameKind.findIndex((leave) => String(leave.id) === String(target.id));
    if (targetIndex < 0) return [target];
    let start = targetIndex;
    let end = targetIndex;
    while (start > 0 && dayjs(sameKind[start].date).diff(dayjs(sameKind[start - 1].date), "day") === 1) start -= 1;
    while (end < sameKind.length - 1 && dayjs(sameKind[end + 1].date).diff(dayjs(sameKind[end].date), "day") === 1) end += 1;
    return sameKind.slice(start, end + 1);
  }, [embeddedApproval, leaves, initialApprovalDate, initialEmployeeId, initialLeaveId]);
  const workflowLeaves = embeddedApproval ? embeddedScopeLeaves : leaves;

  useEffect(() => {
    if (!embeddedApproval) return;
    if (!embeddedScopeLeaves.length) return;
    const actionable = embeddedScopeLeaves.filter((l) => l.canSICAct || l.canFinalAct).map((l) => l.id);
    if (actionable.length > 0) {
      setSelectedWorkflowIds((current) => current.length ? current : actionable);
    }
  }, [embeddedApproval, embeddedScopeLeaves]);
  const pending = useMemo(() => workflowLeaves.filter((leave) => !["Approved", "Rejected", "Withdrawn", "Cancelled"].includes(leave.finalStatus)), [workflowLeaves]);
  const completed = useMemo(() => workflowLeaves.filter((leave) => ["Approved", "Rejected", "Withdrawn", "Cancelled"].includes(leave.finalStatus)), [workflowLeaves]);
  const trackedLeaves = useMemo(
    () => {
      const query = trackingSearch.trim().toLowerCase();
      return workflowLeaves
        .filter((leave) => trackingScope === "own" ? String(leave.employeeId || "") === String(role.employeeId || "") : String(leave.employeeId || "") !== String(role.employeeId || ""))
        .filter((leave) => `${leave.name || ""} ${leave.employeeId || ""} ${leave.groupName || ""} ${leave.date || ""} ${leave.finalStatus || ""}`.toLowerCase().includes(query))
        .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    },
    [workflowLeaves, trackingSearch, trackingScope, role.employeeId],
  );
  const ownLeaveCount = useMemo(() => workflowLeaves.filter((leave) => String(leave.employeeId || "") === String(role.employeeId || "")).length, [workflowLeaves, role.employeeId]);
  const subordinateLeaveCount = workflowLeaves.length - ownLeaveCount;
  const selectedWorkflowLeaves = useMemo(
    () => pending.filter((leave) => selectedWorkflowIds.includes(leave.id)),
    [pending, selectedWorkflowIds],
  );
  const selectedSicLeaves = useMemo(
    () => selectedWorkflowLeaves.filter((leave) => leave.canSICAct),
    [selectedWorkflowLeaves],
  );
  const selectedFinalLeaves = useMemo(
    () => selectedWorkflowLeaves.filter((leave) => leave.canFinalAct),
    [selectedWorkflowLeaves],
  );
  const calendarLeaves = pending;
  const calendarOverlayLeaves = workflowLeaves;
  const pendingCalendarRange = useMemo(() => {
    const rangeSource = embeddedApproval ? calendarOverlayLeaves : calendarLeaves;
    const dates = rangeSource.map((leave) => leave.date).filter(Boolean).sort();
    const fallback = initialApprovalDate || dayjs().format("YYYY-MM-DD");
    return { start: dates[0] || fallback, end: dates[dates.length - 1] || dates[0] || fallback };
  }, [calendarLeaves, calendarOverlayLeaves, embeddedApproval, initialApprovalDate]);
  const effectiveApprovalFrom = embeddedApproval ? pendingCalendarRange.start : approvalFrom || pendingCalendarRange.start;
  const effectiveApprovalTo = embeddedApproval ? pendingCalendarRange.end : approvalTo || pendingCalendarRange.end;
  const visibleCalendarLeaves = useMemo(() => calendarLeaves.filter((leave) => (
    (!effectiveApprovalFrom || leave.date >= effectiveApprovalFrom)
    && (!effectiveApprovalTo || leave.date <= effectiveApprovalTo)
    && (!approvalDepartment || (leave.departments || []).includes(approvalDepartment))
  )), [calendarLeaves, effectiveApprovalFrom, effectiveApprovalTo, approvalDepartment]);
  const visibleCalendarOverlayLeaves = useMemo(() => calendarOverlayLeaves.filter((leave) => (
    !approvalDepartment || (leave.departments || []).includes(approvalDepartment)
  )), [calendarOverlayLeaves, approvalDepartment]);
  const calendarDates = useMemo(
    () => Array.from(new Set(calendarLeaves.map((leave) => leave.date).filter(Boolean))).sort(),
    [calendarLeaves],
  );
  const calendarGroups = useMemo(
    () => Array.from(new Set(calendarLeaves.map((leave) => leave.groupName || "Unmapped"))).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })),
    [calendarLeaves],
  );

  useEffect(() => {
    if (workflowView !== "calendar") return;
    let cancelled = false;
    const loadApprovalRoster = async () => {
      setApprovalCalendarLoading(true);
      setApprovalCalendarError("");
      try {
        const start = effectiveApprovalFrom;
        const end = effectiveApprovalTo >= start ? effectiveApprovalTo : start;
        const chunks = [];
        let cursor = dayjs(start);
        const finalDate = dayjs(end);
        while (cursor.isBefore(finalDate) || cursor.isSame(finalDate, "day")) {
          const proposedEnd = cursor.add(44, "day");
          const chunkEnd = proposedEnd.isAfter(finalDate) ? finalDate : proposedEnd;
          chunks.push([cursor.format("YYYY-MM-DD"), chunkEnd.format("YYYY-MM-DD")]);
          cursor = chunkEnd.add(1, "day");
        }
        const responses = await Promise.all(chunks.map(([from, to]) => (
          api.get("/leave/approval-calendar", { params: {
            startDate: from,
            endDate: to,
            employeeId: embeddedApproval ? initialEmployeeId || undefined : undefined,
          } }).then(({ data }) => data || [])
        )));
        if (cancelled) return;

        const groupMap = new Map();
        responses.flat().forEach((group) => {
          if (!groupMap.has(group.groupName)) groupMap.set(group.groupName, { departments: new Set(), employees: new Map() });
          const groupEntry = groupMap.get(group.groupName);
          (group.departments || []).forEach((department) => groupEntry.departments.add(department));
          const employeeMap = groupEntry.employees;
          (group.employees || []).forEach((person) => {
            const key = String(person.employeeId || "");
            const current = employeeMap.get(key) || { ...person, duties: {} };
            current.duties = { ...(current.duties || {}), ...(person.duties || {}) };
            employeeMap.set(key, current);
          });
        });

        const groups = Array.from(groupMap.entries()).map(([groupName, groupEntry]) => ({
          groupName,
          departments: Array.from(groupEntry.departments).sort(),
          employees: Array.from(groupEntry.employees.values()).sort((a, b) => Number(Boolean(b.IsSIC)) - Number(Boolean(a.IsSIC))),
        })).sort((a, b) => a.groupName.localeCompare(b.groupName, undefined, { numeric: true }));

        const dates = [];
        let dateCursor = dayjs(start);
        while (dateCursor.isBefore(finalDate) || dateCursor.isSame(finalDate, "day")) {
          dates.push(dateCursor.format("YYYY-MM-DD"));
          dateCursor = dateCursor.add(1, "day");
        }
        setApprovalRoster(groups);
        setApprovalDates(dates);
      } catch (error) {
        if (!cancelled) {
          setApprovalRoster([]);
          setApprovalDates([]);
          setApprovalCalendarError(error.response?.data?.detail || "Leave calendar could not be loaded.");
        }
      } finally {
        if (!cancelled) setApprovalCalendarLoading(false);
      }
    };
    loadApprovalRoster();
    return () => { cancelled = true; };
  }, [workflowView, effectiveApprovalFrom, effectiveApprovalTo, role, embeddedApproval, initialEmployeeId, calendarRevision]);
  const approvalDepartments = useMemo(() => Array.from(new Set(
    approvalRoster.flatMap((group) => [
      ...(group.departments || []),
      ...(group.employees || []).flatMap((employee) => employee.departments || []),
    ]).filter(Boolean),
  )).sort(), [approvalRoster]);
  const visibleApprovalRoster = useMemo(() => {
    const scopedRoster = embeddedApproval ? approvalRoster.map((group) => ({
      ...group,
      employees: (group.employees || []).filter((employee) => String(employee.employeeId) === String(initialEmployeeId)),
    })).filter((group) => group.employees.length) : approvalRoster;
    if (!approvalDepartment) return scopedRoster;
    return scopedRoster.map((group) => ({
      ...group,
      employees: (group.employees || []).filter((employee) => (employee.departments || []).includes(approvalDepartment)),
    })).filter((group) => group.employees.length);
  }, [approvalRoster, approvalDepartment, embeddedApproval, initialEmployeeId]);
  const approvalHolidayMap = useMemo(() => {
    const result = {};
    approvalRoster.forEach((group) => (group.employees || []).forEach((employee) => Object.entries(employee.duties || {}).forEach(([date, duty]) => {
      if (duty?.isHoliday) result[date] = duty.holidayName || "Holiday";
    })));
    return result;
  }, [approvalRoster]);
  const usedCompOffIds = rows.map((row) => row.compOffId).filter(Boolean);

  // Group the flat date-level leave rows back into the original applications so
  // the tracking screen and tile view can show one row/card per continuous
  // application while still allowing date-wise cancellation.
  const leaveApplications = useMemo(() => groupLeaveApplications(workflowLeaves), [workflowLeaves]);

  const groupRowsForLeave = (leave) => (
    leave?.leaveGroupId
      ? workflowLeaves.filter((row) => String(row.leaveGroupId || "") === String(leave.leaveGroupId))
      : leaveApplications.find((application) => application.rows.some((row) => row.id === leave?.id))?.rows || [leave]
  );

  // Applications limited to the currently tracked scope/search so the grouped
  // table and tile view honour the "My leave / Subordinate leave" filter.
  const trackedApplications = useMemo(() => {
    const trackedIds = new Set(trackedLeaves.map((leave) => leave.id));
    return leaveApplications
      .map((application) => ({ ...application, rows: application.rows.filter((row) => trackedIds.has(row.id)) }))
      .filter((application) => application.rows.length)
      .map((application) => ({
        ...application,
        anchor: application.rows[0],
        finalStatus: application.rows[0].finalStatus,
        startDate: application.rows[0].date,
        endDate: application.rows[application.rows.length - 1].date,
        dayCount: application.rows.length,
        canCancel: application.rows.some((row) => row.canCancel),
      }));
  }, [leaveApplications, trackedLeaves]);

  const approvedApplications = useMemo(() => {
    const groups = new Map();
    approvedPopupLeaves.forEach((leave) => {
      const key = leave.leaveGroupId || `single:${leave.id}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(leave);
    });
    return Array.from(groups.entries()).map(([id, records]) => {
      const rows = [...records].sort((a, b) => String(a.date).localeCompare(String(b.date)));
      return { id, anchor: rows[0], rows };
    }).sort((a, b) => String(b.anchor.date).localeCompare(String(a.anchor.date)));
  }, [approvedPopupLeaves]);

  const toggleApprovedCancelDate = (applicationId, date, checked) => {
    setApprovedCancelDates((current) => {
      const selected = new Set(current[applicationId] || []);
      if (checked) selected.add(date); else selected.delete(date);
      return { ...current, [applicationId]: Array.from(selected) };
    });
  };
  const selectAllApprovedDates = (application, checked) => {
    setApprovedCancelDates((current) => ({ ...current, [application.id]: checked ? application.rows.map((row) => row.date) : [] }));
  };
  const cancelApprovedSelection = async (application, all = false) => {
    const dates = all ? application.rows.map((row) => row.date) : approvedCancelDates[application.id] || [];
    if (!dates.length) return setNotice({ severity: "warning", text: "Select at least one approved date to cancel." });
    const scopeText = all || dates.length === application.rows.length ? "the whole approved leave" : `${dates.length} selected approved date(s)`;
    if (!window.confirm(`Cancel ${scopeText} for ${application.anchor.name}? Approved duties and linked replacement effects will be restored.`)) return;
    await cancelLeaveGroup({ leave: application.anchor, dates, scope: "dates" });
    setApprovedCancelDates((current) => ({ ...current, [application.id]: [] }));
  };

  // Pending applications clubbed into one entry per continuous request so the
  // approval inbox can show a single row that expands into day-wise actions.
  const pendingApplications = useMemo(() => {
    const pendingIds = new Set(pending.map((leave) => leave.id));
    return leaveApplications
      .map((application) => {
        const rows = application.rows.filter((row) => pendingIds.has(row.id));
        return { ...application, rows };
      })
      .filter((application) => application.rows.length)
      .map((application) => ({
        ...application,
        anchor: application.rows[0],
        finalStatus: application.rows[0].finalStatus,
        startDate: application.rows[0].date,
        endDate: application.rows[application.rows.length - 1].date,
        dayCount: application.rows.length,
        canSICAct: application.rows.some((row) => row.canSICAct),
        canFinalAct: application.rows.some((row) => row.canFinalAct),
        canCancel: application.rows.some((row) => row.canCancel),
        isOwner: application.rows.some((row) => row.isOwner),
      }));
  }, [leaveApplications, pending]);

  const compactApprovalProgress = (application) => {
    const row = application.anchor || application.rows?.[0] || {};
    if (row.approvalMode === "Organization") {
      const chain = row.approvalChain || [];
      const approved = chain.filter((step) => step.status === "Approved").length;
      return row.finalStatus === "Approved"
        ? `${chain.length || approved}/${chain.length || approved} approved`
        : `${approved}/${chain.length} approved · ${row.currentApproverLevel ? `Awaiting ${row.currentApproverLevel}` : row.organizationApprovalStatus || "In progress"}`;
    }
    const sicDone = application.rows.every((item) => item.sicApprovalStatus === "Forwarded" || item.deptApprovalStatus === "Approved");
    const finalDone = application.rows.every((item) => item.deptApprovalStatus === "Approved" || item.finalStatus === "Approved");
    return finalDone ? "2/2 approved" : sicDone ? "1/2 approved · Awaiting final authority" : "0/2 approved · Awaiting SIC";
  };

  const toggleApplicationSelection = (application, checked) => {
    const ids = application.rows.filter((row) => row.canSICAct || row.canFinalAct).map((row) => row.id);
    setSelectedWorkflowIds((current) => checked
      ? Array.from(new Set([...current, ...ids]))
      : current.filter((id) => !ids.includes(id)));
  };

  const toggleWorkflowSelection = (leaveId, checked) => {
    setSelectedWorkflowIds((current) => (
      checked
        ? Array.from(new Set([...current, leaveId]))
        : current.filter((item) => item !== leaveId)
    ));
  };
  const toggleAllPendingSelection = (checked) => {
    if (!checked) {
      setSelectedWorkflowIds([]);
      return;
    }
    setSelectedWorkflowIds(pending.filter((leave) => leave.canSICAct || leave.canFinalAct).map((leave) => leave.id));
  };
  const toggleCalendarDate = (date, checked) => {
    const ids = visibleCalendarLeaves.filter((leave) => leave.date === date).map((leave) => leave.id);
    setSelectedWorkflowIds((current) => checked
      ? Array.from(new Set([...current, ...ids]))
      : current.filter((id) => !ids.includes(id)));
  };
  const toggleAllCalendarSelection = (checked) => {
    const ids = visibleCalendarLeaves.map((leave) => leave.id);
    setSelectedWorkflowIds((current) => checked
      ? Array.from(new Set([...current, ...ids]))
      : current.filter((id) => !ids.includes(id)));
  };
  const calendarEmployeeLeaveIds = (employeeId) => visibleCalendarLeaves
    .filter((leave) => String(leave.employeeId) === String(employeeId))
    .map((leave) => leave.id);
  const toggleCalendarEmployee = (employeeId, checked) => {
    const ids = calendarEmployeeLeaveIds(employeeId);
    setSelectedWorkflowIds((current) => checked
      ? Array.from(new Set([...current, ...ids]))
      : current.filter((id) => !ids.includes(id)));
  };
  const sicForwardBulk = () => {
    if (!selectedSicLeaves.length) return setNotice({ severity: "warning", text: "Select one or more SIC-pending leaves first." });
    return openApproveDialog("sic", selectedSicLeaves);
  };
  const sicRejectBulk = () => {
    if (!selectedSicLeaves.length) return setNotice({ severity: "warning", text: "Select one or more SIC-pending leaves first." });
    return openRejectDialog("sic", selectedSicLeaves);
  };
  const finalApproveBulk = () => {
    if (!selectedFinalLeaves.length) return setNotice({ severity: "warning", text: "Select one or more forwarded leaves first." });
    return openApproveDialog("dic", selectedFinalLeaves);
  };
    const finalRejectBulk = () => {
    if (!selectedFinalLeaves.length) return setNotice({ severity: "warning", text: "Select one or more forwarded leaves first." });
    return openRejectDialog("dic", selectedFinalLeaves);
  };
  // Day-wise approval/rejection for a single date row inside a clubbed application.
  const sicForwardOne = (leave) => openApproveDialog("sic", [leave]);
  const finalApproveOne = (leave) => openApproveDialog("dic", [leave]);
  const sicRejectOne = (leave) => openRejectDialog("sic", [leave]);
  const finalRejectOne = (leave) => openRejectDialog("dic", [leave]);
  const refreshCompleted = async () => {
    if (completedFrom && completedTo && completedTo < completedFrom) {
      return setNotice({ severity: "warning", text: "Completed Leave end date cannot be before the start date." });
    }
    setWorking(true);
    try {
      await loadLeaves();
    } catch (error) {
      setNotice({ severity: "error", text: error.response?.data?.detail || "Completed Leave could not be loaded." });
    } finally {
      setWorking(false);
    }
  };

  const workflowCalendar = () => {
    const hasSicActions = calendarLeaves.some((leave) => leave.canSICAct);
    const hasFinalActions = calendarLeaves.some((leave) => leave.canFinalAct);
    return (
      <Box sx={{ display: "grid", gap: 1.2 }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1.5, flexWrap: "wrap" }}>
          <Typography sx={{ color: "#64748B", fontSize: 11.5, fontWeight: 700 }}>
            {role.isSIC && !role.isAdmin && !role.isDeptIC
              ? `${role.groupName || "Your shift"} only · tick leave-date boxes to approve.`
              : "All shift groups · tick leave-date boxes for bulk approval."}
          </Typography>
          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
            {hasSicActions && <>
              <Button size="small" variant="contained" disabled={!selectedSicLeaves.length} startIcon={<Send size={14} />} onClick={sicForwardBulk}>Approve & Forward ({selectedSicLeaves.length})</Button>
              <Button size="small" color="error" variant="outlined" disabled={!selectedSicLeaves.length} onClick={sicRejectBulk}>Reject ({selectedSicLeaves.length})</Button>
            </>}
            {hasFinalActions && <>
              <Button size="small" color="success" variant="contained" disabled={!selectedFinalLeaves.length} startIcon={<CheckCircle2 size={14} />} onClick={finalApproveBulk}>Approve Current Stage ({selectedFinalLeaves.length})</Button>
              <Button size="small" color="error" variant="outlined" disabled={!selectedFinalLeaves.length} onClick={finalRejectBulk}>Reject ({selectedFinalLeaves.length})</Button>
            </>}
          </Stack>
        </Box>

        <TableContainer sx={{ maxHeight: 430, border: "1px solid #CBD5E1", borderRadius: 2, background: "#FFFFFF" }}>
          <Table size="small" stickyHeader sx={{ minWidth: Math.max(760, 150 + calendarDates.length * 180), tableLayout: "fixed" }}>
            <TableHead>
              <TableRow>
                <TableCell sx={{ width: 150, position: "sticky", left: 0, zIndex: 4, background: "#EAF2FF", color: "#0057B7", fontWeight: 950 }}>Shift group</TableCell>
                {calendarDates.map((date) => {
                  const ids = visibleCalendarLeaves.filter((leave) => leave.date === date).map((leave) => leave.id);
                  const selectedCount = ids.filter((id) => selectedWorkflowIds.includes(id)).length;
                  return (
                    <TableCell key={date} align="center" sx={{ width: 180, background: "#EAF2FF", color: "#0F172A", p: .65 }}>
                      <Stack direction="row" justifyContent="center" alignItems="center" spacing={.25}>
                        <Checkbox size="small" checked={ids.length > 0 && selectedCount === ids.length} indeterminate={selectedCount > 0 && selectedCount < ids.length} onChange={(event) => toggleCalendarDate(date, event.target.checked)} />
                        <Box><Typography sx={{ fontSize: 11.5, fontWeight: 950 }}>{dayjs(date).format("DD MMM")}</Typography><Typography sx={{ color: "#64748B", fontSize: 9.5, fontWeight: 750 }}>{dayjs(date).format("ddd")}</Typography></Box>
                      </Stack>
                    </TableCell>
                  );
                })}
              </TableRow>
            </TableHead>
            <TableBody>
              {calendarGroups.map((group) => (
                <TableRow key={group}>
                  <TableCell sx={{ position: "sticky", left: 0, zIndex: 2, background: "#F8FAFC", color: "#0F172A", fontWeight: 950, borderRight: "1px solid #CBD5E1" }}>{group}</TableCell>
                  {calendarDates.map((date) => {
                    const cellLeaves = calendarLeaves.filter((leave) => (leave.groupName || "Unmapped") === group && leave.date === date);
                    return (
                      <TableCell key={`${group}-${date}`} sx={{ p: .55, verticalAlign: "top", background: cellLeaves.length ? "#FFF8FA" : "#FFFFFF" }}>
                        <Stack spacing={.55}>
                          {cellLeaves.map((leave) => {
                            const selected = selectedWorkflowIds.includes(leave.id);
                            const stage = leave.currentApproverLevel || (leave.canSICAct ? "SIC review" : "Final authority");
                            return (
                              <Box key={leave.id} sx={{ p: .65, borderRadius: 1.5, border: `1px solid ${selected ? "#0057B7" : "#FECDD3"}`, background: selected ? "#EAF2FF" : "#FFF1F2", transition: "all .18s ease" }}>
                                <Stack direction="row" alignItems="flex-start" spacing={.35}>
                                  <Checkbox size="small" checked={selected} onChange={(event) => toggleWorkflowSelection(leave.id, event.target.checked)} sx={{ p: .25 }} />
                                  <Box sx={{ minWidth: 0, flex: 1 }}>
                                    <Typography noWrap title={leave.name} sx={{ color: "#0F172A", fontSize: 10.5, fontWeight: 950 }}>{leave.name}</Typography>
                                    <Typography noWrap sx={{ color: "#64748B", fontSize: 9.2, fontWeight: 700 }}>{leave.dutyType || leave.assignedDuty || "-"} · {stationLeaveLabel(leave)} · {stage}</Typography>
                                  </Box>
                                </Stack>
                                <LeaveTracking leave={leave} onCancel={cancelLeave} onCancelGroup={cancelLeaveGroup} groupRows={groupRowsForLeave(leave)} busy={working} />
                                {leave.approvalMode !== "Organization" && <Stack direction="row" alignItems="center" spacing={.15} sx={{ pl: .3, mt: .15 }}>
                                  <Checkbox size="small" checked={replacementChoice(leave, leave.canSICAct ? "sic" : "dic")} onChange={(event) => setReplacementChoice(leave, leave.canSICAct ? "sic" : "dic", event.target.checked)} sx={{ p: .2 }} />
                                  <Typography sx={{ color: "#64748B", fontSize: 8.8, fontWeight: 800 }}>Replacement required</Typography>
                                </Stack>}
                              </Box>
                            );
                          })}
                        </Stack>
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
              {!calendarLeaves.length && <TableRow><TableCell colSpan={Math.max(2, calendarDates.length + 1)} align="center" sx={{ py: 5, color: "#64748B", fontWeight: 750 }}>No leave is awaiting your approval.</TableCell></TableRow>}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    );
  };

  const rosterWorkflowCalendar = () => {
    const hasSicActions = visibleCalendarLeaves.some((leave) => leave.canSICAct);
    const hasFinalActions = visibleCalendarLeaves.some((leave) => leave.canFinalAct);
    const selectedVisibleCount = visibleCalendarLeaves.filter((leave) => selectedWorkflowIds.includes(leave.id)).length;
    const allVisibleSelected = visibleCalendarLeaves.length > 0 && selectedVisibleCount === visibleCalendarLeaves.length;
    const leaveByEmployeeDate = new Map(visibleCalendarOverlayLeaves.map((leave) => [`${leave.employeeId}:${leave.date}`, leave]));
    return (
      <Box sx={{ display: "grid", gap: 1.1 }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, flexWrap: "wrap" }}>
          <Stack direction="row" spacing={.7} useFlexGap flexWrap="wrap" alignItems="center">
            {embeddedApproval ? (
              <Typography sx={{ color: "#0F172A", fontSize: 11.5, fontWeight: 900 }}>
                {embeddedScopeLeaves[0]?.name || initialEmployeeId} · continuous leave from {dayjs(effectiveApprovalFrom).format("DD MMM YYYY")} to {dayjs(effectiveApprovalTo).format("DD MMM YYYY")}
              </Typography>
            ) : <>
              <TextField size="small" type="date" label="From" value={effectiveApprovalFrom} onChange={(event) => { const value = event.target.value; setApprovalFrom(value); if (effectiveApprovalTo < value) setApprovalTo(value); }} InputLabelProps={{ shrink: true }} inputProps={{ max: effectiveApprovalTo || undefined }} sx={{ width: 145 }} />
              <TextField size="small" type="date" label="To" value={effectiveApprovalTo} onChange={(event) => { const value = event.target.value; setApprovalTo(value); if (value < effectiveApprovalFrom) setApprovalFrom(value); }} InputLabelProps={{ shrink: true }} inputProps={{ min: effectiveApprovalFrom || undefined }} sx={{ width: 145 }} />
              <Button size="small" variant="text" onClick={() => { setApprovalFrom(""); setApprovalTo(""); }}>Pending dates</Button>
            </>}
            {!embeddedApproval && role.canViewAll && (
              <FormControl size="small" sx={{ minWidth: 190 }}>
                <InputLabel>Department</InputLabel>
                <Select value={approvalDepartment} label="Department" onChange={(event) => setApprovalDepartment(event.target.value)}>
                  <MenuItem value="">All departments</MenuItem>
                  {approvalDepartments.map((department) => <MenuItem key={department} value={department}>{department}</MenuItem>)}
                </Select>
              </FormControl>
            )}
            <FormControlLabel
              sx={{ ml: .25, mr: 0 }}
              control={<Checkbox size="small" checked={allVisibleSelected} indeterminate={selectedVisibleCount > 0 && !allVisibleSelected} disabled={!visibleCalendarLeaves.length} onChange={(event) => toggleAllCalendarSelection(event.target.checked)} />}
              label={<Typography sx={{ fontSize: 10.8, fontWeight: 900 }}>Select all leaves ({visibleCalendarLeaves.length})</Typography>}
            />
          </Stack>
          <Typography sx={{ color: "#64748B", fontSize: 10.8, fontWeight: 750, display: role.canViewAll ? "none" : "block" }}>
            {role.isSIC && !role.isAdmin && !role.isDeptIC ? `${role.groupName || "Your shift"} · complete crew view` : "All shift groups · complete crew view"}. Tick only highlighted leave cells.
          </Typography>
          <Stack direction="row" spacing={.7} useFlexGap flexWrap="wrap">
            {hasSicActions && <>
              <Button size="small" variant="contained" disabled={!selectedSicLeaves.length} startIcon={<Send size={13} />} onClick={sicForwardBulk}>Approve & Forward ({selectedSicLeaves.length})</Button>
              <Button size="small" color="error" variant="outlined" disabled={!selectedSicLeaves.length} onClick={sicRejectBulk}>Reject ({selectedSicLeaves.length})</Button>
            </>}
            {hasFinalActions && <>
              <Button size="small" color="success" variant="contained" disabled={!selectedFinalLeaves.length} startIcon={<CheckCircle2 size={13} />} onClick={finalApproveBulk}>Approve Current Stage ({selectedFinalLeaves.length})</Button>
              <Button size="small" color="error" variant="outlined" disabled={!selectedFinalLeaves.length} onClick={finalRejectBulk}>Reject ({selectedFinalLeaves.length})</Button>
            </>}
          </Stack>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, flexWrap: "wrap", px: 1, py: .65, borderRadius: 1.5, border: "1px solid #BFDBFE", background: "#F8FBFF" }}>
          <Stack direction="row" alignItems="center" spacing={.25}><Checkbox size="small" disabled sx={{ p: 0, "& .MuiSvgIcon-root": { fontSize: 15 } }} /><Typography sx={{ fontSize: 10, color: "#475569" }}>Tick a leave cell, date heading, or employee checkbox to select visible leave for approval/rejection.</Typography></Stack>
          <Stack direction="row" alignItems="center" spacing={.45}><Box sx={{ width: 17, height: 17, borderRadius: .7, display: "grid", placeItems: "center", color: "#FFF", background: "#D97706", fontSize: 8, fontWeight: 950 }}>R</Box><Typography sx={{ fontSize: 10, color: "#475569" }}>Amber R = replacement required; grey R = not required. DIC may change SIC's choice.</Typography></Stack>
          <Stack direction="row" alignItems="center" spacing={.4}><CheckCircle2 size={15} color="#15803D" strokeWidth={3} /><Typography sx={{ fontSize: 10, color: "#475569" }}>Green tick = leave finally approved.</Typography></Stack>
          <Stack direction="row" alignItems="center" spacing={.4}><Box sx={{ width: 17, height: 17, borderRadius: .7, display: "grid", placeItems: "center", background: "#E9D5FF", border: "1px solid #A855F7", color: "#6B21A8", fontSize: 8, fontWeight: 950 }}>H</Box><Typography sx={{ fontSize: 10, color: "#475569" }}>Purple block = non-shift holiday; purple H = shift holiday with duty continuing.</Typography></Stack>
        </Box>

        {approvalCalendarError && <Alert severity="error">{approvalCalendarError}</Alert>}
        {approvalCalendarLoading ? (
          <Box sx={{ minHeight: 220, display: "grid", placeItems: "center" }}><CircularProgress size={28} /></Box>
        ) : (
          <TableContainer sx={{ maxHeight: "min(68vh, 700px)", border: "1px solid #CBD5E1", borderRadius: 2, background: "#FFFFFF" }}>
            <Table size="small" stickyHeader sx={{ minWidth: Math.max(900, 170 + approvalDates.length * 92), tableLayout: "fixed" }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ width: 170, position: "sticky", left: 0, zIndex: 5, py: .4, background: "#EAF2FF", color: "#0057B7", fontSize: 10.5, fontWeight: 950 }}>Employee</TableCell>
                  {approvalDates.map((date) => {
                    const ids = visibleCalendarLeaves.filter((leave) => leave.date === date).map((leave) => leave.id);
                    const selectedCount = ids.filter((id) => selectedWorkflowIds.includes(id)).length;
                    const holidayName = approvalHolidayMap[date];
                    return <TableCell key={date} title={holidayName || undefined} align="center" sx={{ width: 92, p: .25, background: holidayName ? "#F3E8FF" : "#EAF2FF", borderBottom: holidayName ? "3px solid #A855F7" : undefined }}><Stack direction="row" justifyContent="center" alignItems="center" spacing={0}><Checkbox size="small" disabled={!ids.length} checked={ids.length > 0 && selectedCount === ids.length} indeterminate={selectedCount > 0 && selectedCount < ids.length} onChange={(event) => toggleCalendarDate(date, event.target.checked)} sx={{ p: .2 }} /><Box><Typography sx={{ fontSize: 9.5, fontWeight: 950, color: holidayName ? "#6B21A8" : undefined }}>{dayjs(date).format("DD MMM")}</Typography><Typography sx={{ color: holidayName ? "#7E22CE" : "#64748B", fontSize: 8 }}>{dayjs(date).format("ddd")}{holidayName ? " · Holiday" : ""}</Typography></Box></Stack></TableCell>;
                  })}
                </TableRow>
              </TableHead>
              <TableBody>
                {visibleApprovalRoster.map((group) => <Fragment key={group.groupName}>
                  <TableRow key={`${group.groupName}-heading`}><TableCell colSpan={approvalDates.length + 1} sx={{ position: "sticky", left: 0, zIndex: 2, py: .3, px: 1, background: "#EAF8F3", color: "#03624C", fontSize: 10.5, fontWeight: 950 }}>{group.groupName}</TableCell></TableRow>
                  {(group.employees || []).map((person) => (
                    <TableRow key={`${group.groupName}-${person.employeeId}`} sx={{ height: 31 }}>
                      <TableCell sx={{ position: "sticky", left: 0, zIndex: 2, py: .25, px: .7, background: person.IsSIC ? "#ECFDF5" : "#FFFFFF", borderRight: "1px solid #CBD5E1" }}>
                        <Stack direction="row" alignItems="center" spacing={.25}>
                          <Checkbox
                            size="small"
                            disabled={!calendarEmployeeLeaveIds(person.employeeId).length}
                            checked={calendarEmployeeLeaveIds(person.employeeId).length > 0 && calendarEmployeeLeaveIds(person.employeeId).every((id) => selectedWorkflowIds.includes(id))}
                            indeterminate={calendarEmployeeLeaveIds(person.employeeId).some((id) => selectedWorkflowIds.includes(id)) && !calendarEmployeeLeaveIds(person.employeeId).every((id) => selectedWorkflowIds.includes(id))}
                            onChange={(event) => toggleCalendarEmployee(person.employeeId, event.target.checked)}
                            inputProps={{ "aria-label": `Select all visible leave for ${person.name || person.employeeId}` }}
                            sx={{ p: 0, mr: .15, "& .MuiSvgIcon-root": { fontSize: 14 } }}
                          />
                          <Box sx={{ minWidth: 0 }}><Typography noWrap title={person.name} sx={{ fontSize: 9.7, fontWeight: 950 }}>{person.name || person.employeeId}</Typography><Typography noWrap sx={{ color: "#64748B", fontSize: 7.8 }}>{person.designation || "-"}</Typography></Box>{person.IsSIC && <Chip label="SIC" size="small" sx={{ height: 15, fontSize: 7.5, fontWeight: 950, background: "#D1FAE5", color: "#03624C" }} />}
                        </Stack>
                      </TableCell>
                      {approvalDates.map((date) => {
                        const duty = person.duties?.[date] || { shift: "-" };
                        const palette = compactDutyStyle(duty, person.employeeType);
                        const isHoliday = Boolean(duty.isHoliday);
                        const isNonShiftHoliday = isHoliday && person.employeeType === "Non-shift";
                        const leave = leaveByEmployeeDate.get(`${person.employeeId}:${date}`);
                        const actionable = Boolean(leave?.canSICAct || leave?.canFinalAct);
                        const selected = actionable && selectedWorkflowIds.includes(leave.id);
                        const sicForwarded = leave?.sicApprovalStatus === "Forwarded" || duty.leaveStatus === "Forwarded by SIC";
                        const finallyApproved = leave?.finalStatus === "Approved" || leave?.deptApprovalStatus === "Approved" || duty.leaveStatus === "Approved";
                        const decisions = leave?.replacementDecisionHistory || [];
                        const sicDecision = decisions.find((entry) => entry.stage === "SIC");
                        const dicDecision = decisions.find((entry) => entry.stage === "DIC");
                        const rejection = (leave?.rejectionHistory || []).slice(-1)[0];
                        const replacementStage = leave?.canSICAct ? "sic" : "dic";
                        const replacementChecked = actionable ? replacementChoice(leave, replacementStage) : false;
                        const timeline = leave ? (
                          <Box sx={{ p: .35 }}>
                            <Typography sx={{ fontSize: 11, fontWeight: 950 }}>{leave.name} · {stationLeaveLabel(leave)}</Typography>
                            {leave.urgencyTag && <Typography sx={{ mt: .2, fontSize: 10, color: leave.urgencyTag === "Emergency" ? "#EF4444" : leave.urgencyTag === "Urgent" ? "#F59E0B" : "#10B981", fontWeight: 900 }}>Urgency: {leave.urgencyTag}</Typography>}
                            <Typography sx={{ mt: .45, fontSize: 10 }}>Applied: {leave.createdOn ? dayjs(leave.createdOn).format("DD MMM YYYY, HH:mm") : "Time not recorded"}</Typography>
                            {leave.approvalMode === "Organization" && <Typography sx={{ fontSize: 10 }}>Hierarchy: {(leave.approvalChain || []).map((step) => `${step.level}: ${step.status}`).join(" → ")} · {leave.approvalProgress}</Typography>}
                            <Typography sx={{ fontSize: 10, display: leave.approvalMode === "Organization" ? "none" : "block" }}>SIC: {sicForwarded ? "Approved & Forwarded" : leave.sicApprovalStatus || "Pending"}{sicDecision?.decidedOn ? ` · ${dayjs(sicDecision.decidedOn).format("DD MMM YYYY, HH:mm")}` : ""}</Typography>
                            <Typography sx={{ fontSize: 10, display: leave.approvalMode === "Organization" ? "none" : "block" }}>DIC: {leave.deptApprovalStatus || "Pending"}{dicDecision?.decidedOn ? ` · ${dayjs(dicDecision.decidedOn).format("DD MMM YYYY, HH:mm")}` : ""}</Typography>
                            {rejection && <Typography sx={{ mt: .35, color: "#FCA5A5", fontSize: 10 }}>Rejected by {rejection.rejectedByRole || rejection.stage}: {rejection.comment || "No comment"}{rejection.rejectedOn ? ` · ${dayjs(rejection.rejectedOn).format("DD MMM YYYY, HH:mm")}` : ""}</Typography>}
                          </Box>
                        ) : "";
                        return (
                          <TableCell key={`${person.employeeId}-${date}`} align="center" sx={{ p: .2 }}>
                            <Tooltip title={timeline} arrow placement="top">
                              <Box sx={{ position: "relative", minHeight: 27, px: .18, py: .18, borderRadius: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: .05, backgroundColor: selected ? "#DBEAFE" : palette.bg, backgroundImage: isHoliday && !isNonShiftHoliday ? "linear-gradient(90deg,#A855F7 0 3px,transparent 3px)" : "none", color: palette.color, border: `1px solid ${actionable ? selected ? "#0057B7" : "#EF4444" : isHoliday ? "#A855F7" : palette.border}` }}>
                                {isHoliday && !isNonShiftHoliday && <Tooltip title={`${duty.holidayName || "Holiday"} · shift duty continues`} arrow><Box sx={{ position: "absolute", top: 1, right: 1, width: 12, height: 12, borderRadius: "50%", display: "grid", placeItems: "center", background: "#9333EA", color: "#FFF", fontSize: 6.5, fontWeight: 950 }}>H</Box></Tooltip>}
                                {actionable && <Checkbox size="small" checked={Boolean(selected)} onChange={(event) => toggleWorkflowSelection(leave.id, event.target.checked)} sx={{ p: 0, color: "#DC2626", "&.Mui-checked": { color: "#0057B7" }, "& .MuiSvgIcon-root": { fontSize: 14 } }} />}
                                <Box sx={{ minWidth: 0, flex: 1 }}><Typography sx={{ fontSize: 8.6, lineHeight: 1.05, fontWeight: 950 }}>{isNonShiftHoliday ? "Holiday" : duty.shift || "-"}</Typography>{isNonShiftHoliday && <Typography noWrap title={duty.holidayName} sx={{ maxWidth: 62, mx: "auto", fontSize: 6.5, lineHeight: 1.05, fontWeight: 800 }}>{duty.holidayName}</Typography>}{duty.leaveStatus && <Typography noWrap sx={{ maxWidth: 72, mx: "auto", fontSize: 6.5, lineHeight: 1.05, fontWeight: 900 }}>{stationLeaveLabel(duty)} · {sicForwarded ? "Approved & Forwarded" : duty.leaveStatus}</Typography>}</Box>
                                {finallyApproved && <Tooltip title="Leave finally approved" arrow><CheckCircle2 size={15} color="#15803D" strokeWidth={3} aria-label="Leave finally approved" /></Tooltip>}
                                {leave?.replacementAssigned ? <ReplacementFlag required assigned title={`Replacement assigned: ${leave.replacementEmployee?.name || leave.replacementEmployee?.employeeId || "Employee"}`} /> : actionable ? <Tooltip title={`Replacement required: ${replacementChecked ? "Yes" : "No"}`} arrow><Box component="button" type="button" aria-label="Toggle replacement required" aria-pressed={replacementChecked} onClick={(event) => { event.stopPropagation(); setReplacementChoice(leave, replacementStage, !replacementChecked); }} sx={{ width: 17, minWidth: 17, height: 17, p: 0, borderRadius: .7, border: `1px solid ${replacementChecked ? "#D97706" : "#94A3B8"}`, color: replacementChecked ? "#FFFFFF" : "#64748B", background: replacementChecked ? "#D97706" : "#FFFFFF", fontSize: 8, fontWeight: 950, cursor: "pointer", animation:replacementChecked ? "replacementPulse 1.05s ease-in-out infinite" : "none", "@keyframes replacementPulse": { "0%,100%":{opacity:1}, "50%":{opacity:.4} } }}>R</Box></Tooltip> : <ReplacementFlag required={leave?.replacementRequired} assigned={leave?.replacementAssigned} />}
                              </Box>
                            </Tooltip>
                            {leave && <LeaveTracking leave={leave} onCancel={cancelLeave} onCancelGroup={cancelLeaveGroup} groupRows={groupRowsForLeave(leave)} busy={working} />}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </Fragment>)}
                {!visibleApprovalRoster.length && <TableRow><TableCell colSpan={Math.max(2, approvalDates.length + 1)} align="center" sx={{ py: 5, color: "#64748B" }}>No employee is available in this authorized scope and period.</TableCell></TableRow>}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>
    );
  };

  const workflowTable = (items, completedTable = false) => {
    const selectionEnabled = !completedTable;
    const selectableItems = items.filter((leave) => leave.canSICAct || leave.canFinalAct);
    const hasSicActions = items.some((leave) => leave.canSICAct);
    const hasFinalActions = items.some((leave) => leave.canFinalAct);
    const hasActionColumn = true;
    return (
      <Box sx={{ display: "grid", gap: 1.2 }}>
        {!completedTable && (
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1.5, flexWrap: "wrap" }}>
            <Typography sx={{ fontSize: 12.5, color: "#64748B", fontWeight: 700 }}>
              Select multiple rows to approve and forward, or to finalize them in one step.
            </Typography>
            <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
              {(hasSicActions || hasFinalActions) && (
                <>
                {hasSicActions && (
                  <>
                    <Button size="small" variant="contained" disabled={!selectedSicLeaves.length} startIcon={<Send size={14} />} onClick={sicForwardBulk}>
                      Approve & Forward Selected ({selectedSicLeaves.length})
                    </Button>
                    <Button size="small" color="error" variant="outlined" disabled={!selectedSicLeaves.length} onClick={sicRejectBulk}>
                      Reject Selected
                    </Button>
                  </>
                )}
                {hasFinalActions && (
                  <>
                    <Button size="small" color="success" variant="contained" disabled={!selectedFinalLeaves.length} startIcon={<CheckCircle2 size={14} />} onClick={finalApproveBulk}>
                      Approve Current Stage ({selectedFinalLeaves.length})
                    </Button>
                    <Button size="small" color="error" variant="outlined" disabled={!selectedFinalLeaves.length} onClick={finalRejectBulk}>
                      Reject Selected
                    </Button>
                  </>
                )}
                </>
              )}
            </Stack>
          </Box>
        )}
        <TableContainer sx={{ maxHeight: completedTable ? 360 : 480, border: "1px solid #E2E8F0", borderRadius: 2 }}>
          <Table size="small" stickyHeader>
            <TableHead>
              <TableRow>
                {selectionEnabled && (
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={selectableItems.length > 0 && selectableItems.every((leave) => selectedWorkflowIds.includes(leave.id))}
                      indeterminate={selectableItems.some((leave) => selectedWorkflowIds.includes(leave.id)) && !selectableItems.every((leave) => selectedWorkflowIds.includes(leave.id))}
                      onChange={(event) => toggleAllPendingSelection(event.target.checked)}
                    />
                  </TableCell>
                )}
                <TableCell>Employee</TableCell><TableCell>Date</TableCell><TableCell>Group</TableCell><TableCell>Duty Type</TableCell><TableCell>Other persons on leave</TableCell><TableCell>Leave</TableCell>
                <TableCell>First Approver</TableCell><TableCell>Subsequent / Final Approval</TableCell><TableCell>Replacement</TableCell><TableCell>Final Status</TableCell>{hasActionColumn && <TableCell align="right">Action</TableCell>}
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((leave) => (
                <TableRow id={`leave-workflow-${leave.leaveGroupId || leave.id}`} key={leave.id} hover sx={(leave.leaveGroupId === notificationLeaveRef || leave.id === notificationLeaveRef) ? { background: "#FFF7D6", outline: "2px solid #F59E0B", outlineOffset: -2 } : undefined}>
                  {selectionEnabled && (
                    <TableCell padding="checkbox">
                      <Checkbox disabled={!leave.canSICAct && !leave.canFinalAct} checked={selectedWorkflowIds.includes(leave.id)} onChange={(event) => toggleWorkflowSelection(leave.id, event.target.checked)} />
                    </TableCell>
                  )}
                  <TableCell><Typography sx={{ fontSize: 12.5, fontWeight: 850 }}>{leave.name}</Typography><Typography sx={{ fontSize: 10.5, color: "#64748B" }}>{leave.employeeId}</Typography></TableCell>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>{dayjs(leave.date).format("DD MMM YYYY")}</TableCell>
                  <TableCell>{leave.groupName}</TableCell>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    <Typography sx={{ fontSize: 12, fontWeight: 800, color: "#0F172A" }}>{leave.dutyType || leave.assignedDuty || "-"}</Typography>
                    {leave.assignedDuty && leave.dutyType && leave.assignedDuty !== leave.dutyType && (
                      <Typography sx={{ fontSize: 10.5, color: "#64748B" }}>{leave.assignedDuty}</Typography>
                    )}
                  </TableCell>
                  <TableCell sx={{ minWidth: 170 }}>
                    {leave.othersOnLeave?.length ? (
                      <Stack direction="row" spacing={0.5} useFlexGap flexWrap="wrap">
                        {leave.othersOnLeave.map((person) => (
                          <Chip
                            key={`${leave.id}-${person.employeeId}`}
                            label={`${person.name || person.employeeId}${person.employeeId ? ` (${person.employeeId})` : ""}`}
                            size="small"
                            sx={{ height: 23, color: "#B91C1C", background: "#FFF1F2", border: "1px solid #FECDD3", fontWeight: 800, fontSize: 10.5 }}
                          />
                        ))}
                      </Stack>
                    ) : <Typography sx={{ color: "#94A3B8", fontSize: 11 }}>None</Typography>}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>{leave.stationLeaveOnly ? "Station Leave" : `${leave.leaveType || "-"}${leave.stationLeave ? " + Station Leave" : ""}`}</TableCell>
                  <TableCell>
                    <Stack spacing={.2}>
                      <StatusChip value={leave.approvalMode === "Organization" ? (leave.approvalChain || [])[0]?.status || "Pending" : leave.sicApprovalStatus} />
                      <Typography sx={{ fontSize: 9, color: "#64748B" }}>{leave.approvalMode === "Organization" ? (leave.approvalChain || [])[0]?.level || "Reporting Officer" : "Group SIC / Reporting Officer"}</Typography>
                      <Typography sx={{ fontSize: 9.5, lineHeight: 1.2, color: "#334155", fontWeight: 750 }}>{(leave.firstApproverNames || (leave.approvalChain || [])[0]?.names || []).join(", ") || "Approver not configured"}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Stack spacing={.2}>
                      <StatusChip value={leave.approvalMode === "Organization" ? (leave.finalStatus === "Approved" ? "Approved" : leave.organizationApprovalStatus || "Pending") : leave.deptApprovalStatus} />
                      <Typography sx={{ fontSize: 9, color: "#64748B" }}>{leave.approvalMode === "Organization" ? (leave.currentApproverLevel ? `Awaiting ${leave.currentApproverLevel}` : `Hierarchy ${leave.approvalProgress || ""}`) : "Final approving authority"}</Typography>
                      <Typography sx={{ fontSize: 9.5, lineHeight: 1.2, color: "#334155", fontWeight: 750 }}>{(leave.finalApproverNames || []).join(", ") || (leave.currentApproverNames || []).join(", ") || "Final approver not configured"}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ minWidth: 190 }}>
                    <Stack direction="row" spacing={.8} alignItems="center" sx={{ mb: .35 }}>
                      <ReplacementFlag required={leave.replacementRequired || leave.sicReplacementRequired || (leave.canSICAct && replacementChoice(leave, "sic")) || (leave.canFinalAct && replacementChoice(leave, "dic"))} assigned={leave.replacementAssigned} title={leave.replacementAssigned ? `Replacement assigned: ${leave.replacementEmployee?.name || leave.replacementEmployee?.employeeId || "Employee"}` : "Replacement required; assignment is pending"} />
                      {leave.replacementAssigned && <Typography sx={{fontSize:10.5,color:"#15803D",fontWeight:850}}>{leave.replacementEmployee?.name || leave.replacementEmployee?.employeeId}</Typography>}
                    </Stack>
                    {leave.approvalMode === "Organization" ? <Typography sx={{ fontSize: 10.5, color: "#64748B" }}>Not applicable for non-shift workflow</Typography> : <>{leave.canSICAct && <Stack direction="row" alignItems="center"><Checkbox size="small" checked={replacementChoice(leave, "sic")} onChange={(event) => setReplacementChoice(leave, "sic", event.target.checked)} /><Typography sx={{ fontSize: 11.5, fontWeight: 750 }}>Replacement required</Typography></Stack>}{leave.canFinalAct && <Stack><Typography sx={{ fontSize: 10.5, color: "#64748B" }}>SIC decision: {leave.sicReplacementRequired ? "Required" : "Not required"}</Typography><Stack direction="row" alignItems="center"><Checkbox size="small" checked={replacementChoice(leave, "dic")} onChange={(event) => setReplacementChoice(leave, "dic", event.target.checked)} /><Typography sx={{ fontSize: 11.5, fontWeight: 750 }}>DIC final decision</Typography></Stack></Stack>}</>}
                    {leave.approvalMode !== "Organization" && !leave.canSICAct && !leave.canFinalAct && (
                      completedTable ? (
                        <Stack spacing={0.2}>
                          <Typography sx={{ fontSize: 10.5, color: "#64748B" }}>SIC: {leave.sicReplacementRequired ? "Required" : "Not required"}</Typography>
                          <Typography sx={{ fontSize: 11, color: leave.replacementRequired ? "#B45309" : "#64748B", fontWeight: 800 }}>
                            DIC final: {leave.replacementRequired ? "Required" : "Not required"}
                          </Typography>
                        </Stack>
                      ) : (
                        <Typography sx={{ fontSize: 11, color: leave.replacementRequired ? "#B45309" : "#64748B", fontWeight: 700 }}>{leave.replacementRequired ? "Required" : "Not required"}</Typography>
                      )
                    )}
                  </TableCell>
                  <TableCell><StatusChip value={leave.finalStatus} /></TableCell>
                  {hasActionColumn && <TableCell align="right" sx={{ minWidth: 280 }}>
                    <Stack direction="row" spacing={0.7} justifyContent="flex-end">
                      <LeaveTracking leave={leave} onCancel={cancelLeave} onCancelGroup={cancelLeaveGroup} groupRows={groupRowsForLeave(leave)} busy={working} />
                      {leave.canCancel && <Button disabled={working} size="small" color="warning" variant="outlined" onClick={() => cancelLeave(leave)}>Cancel leave</Button>}
                      {completedTable && leave.isSIC && leave.finalStatus === "Approved" && (
                        <Button
                          size="small"
                          variant="outlined"
                          startIcon={<ShieldCheck size={14} />}
                          onClick={() => {
                            const params = new URLSearchParams({ action: "assign-sic", leaveId: String(leave.id), date: leave.date || "" });
                            window.location.assign(`/crew/replacement?${params.toString()}`);
                          }}
                        >
                          Assign acting SIC
                        </Button>
                      )}
                      {leave.canSICAct && <><Button size="small" variant="contained" startIcon={<Send size={14} />} onClick={() => sicForward(leave)}>{leave.approvalMode === "Organization" ? "Approve as Reporting Officer" : "Approve & Forward"}</Button><Button size="small" color="error" variant="outlined" onClick={() => sicReject(leave)}>Reject</Button></>}
                      {leave.canFinalAct && <><Button size="small" color="success" variant="contained" startIcon={<CheckCircle2 size={14} />} onClick={() => finalApprove(leave)}>{leave.approvalMode === "Organization" && Number(leave.currentApprovalIndex) < (leave.approvalChain || []).length - 1 ? "Approve & Forward" : "Final approve"}</Button><Button size="small" color="error" variant="outlined" onClick={() => finalReject(leave)}>Reject</Button></>}
                      {leave.canDeleteMaster && <Button size="small" color="error" variant="contained" onClick={() => deleteMaster(leave)}>Delete master</Button>}
                      {!leave.canCancel && !leave.canDeleteMaster && !leave.isOwner && !leave.canSICAct && !leave.canFinalAct && <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>Awaiting action</Typography>}
                    </Stack>
                  </TableCell>}
                </TableRow>
              ))}
              {!items.length && <TableRow><TableCell colSpan={completedTable ? (hasActionColumn ? 11 : 10) : 12} align="center" sx={{ py: 4, color: "#94A3B8" }}>No records</TableCell></TableRow>}
            </TableBody>
          </Table>
        </TableContainer>
            </Box>
    );
  };

  // Clubbed approval inbox: one row per continuous application. Clicking a row
  // expands it into day-wise rows with per-date Approve & Forward / Final
  // approve / Reject, so an approver can act on individual dates.
  const workflowApplicationsTable = () => {
    const hasSicActions = pendingApplications.some((app) => app.canSICAct);
    const hasFinalActions = pendingApplications.some((app) => app.canFinalAct);
    return (
      <Box sx={{ display: "grid", gap: 1.2 }}>
        {!embeddedApproval && (
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1.5, flexWrap: "wrap" }}>
            <Typography sx={{ fontSize: 12.5, color: "#64748B", fontWeight: 700 }}>
              Each row is one continuous application. Expand a row for day-wise approval.
            </Typography>
            <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
              {(hasSicActions || hasFinalActions) && (
                <>
                  {hasSicActions && (
                    <>
                      <Button size="small" variant="contained" disabled={!selectedSicLeaves.length} startIcon={<Send size={14} />} onClick={sicForwardBulk}>
                        Approve & Forward Selected ({selectedSicLeaves.length})
                      </Button>
                      <Button size="small" color="error" variant="outlined" disabled={!selectedSicLeaves.length} onClick={sicRejectBulk}>
                        Reject Selected
                      </Button>
                    </>
                  )}
                  {hasFinalActions && (
                    <>
                      <Button size="small" color="success" variant="contained" disabled={!selectedFinalLeaves.length} startIcon={<CheckCircle2 size={14} />} onClick={finalApproveBulk}>
                        Approve Current Stage ({selectedFinalLeaves.length})
                      </Button>
                      <Button size="small" color="error" variant="outlined" disabled={!selectedFinalLeaves.length} onClick={finalRejectBulk}>
                        Reject Selected
                      </Button>
                    </>
                  )}
                </>
              )}
            </Stack>
          </Box>
        )}
        <TableContainer sx={{ maxHeight: 520, border: "1px solid #E2E8F0", borderRadius: 2 }}>
          <Table size="small" stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox" />
                <TableCell sx={{ fontWeight: 900 }}>Employee</TableCell>
                <TableCell sx={{ fontWeight: 900 }}>Application dates</TableCell>
                <TableCell sx={{ fontWeight: 900 }}>Days</TableCell>
                <TableCell sx={{ fontWeight: 900 }}>Group</TableCell>
                <TableCell sx={{ fontWeight: 900 }}>Leave</TableCell>
                <TableCell sx={{ fontWeight: 900 }}>Urgency</TableCell>
                <TableCell sx={{ fontWeight: 900 }}>Other persons on leave</TableCell>
                <TableCell sx={{ fontWeight: 900 }}>Approval progress</TableCell>
                <TableCell sx={{ fontWeight: 900 }}>Final Status</TableCell>
                <TableCell align="right" sx={{ fontWeight: 900, minWidth: 150 }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pendingApplications.map((application) => {
                const expanded = expandedWorkflowApp === application.id;
                const actionable = application.canSICAct || application.canFinalAct;
                return (
                  <Fragment key={application.id}>
                    <TableRow
                      id={`leave-workflow-${application.leaveGroupId || application.anchor.id}`}
                      hover
                      sx={(application.leaveGroupId && application.leaveGroupId === notificationLeaveRef) || application.anchor.id === notificationLeaveRef ? { background: "#FFF7D6", outline: "2px solid #F59E0B", outlineOffset: -2 } : undefined}
                    >
                      <TableCell padding="checkbox">
                        <Stack direction="row" alignItems="center" spacing={.1}>
                          <Checkbox
                            size="small"
                            disabled={!actionable}
                            checked={actionable && application.rows.filter((row) => row.canSICAct || row.canFinalAct).every((row) => selectedWorkflowIds.includes(row.id))}
                            indeterminate={application.rows.some((row) => selectedWorkflowIds.includes(row.id)) && !application.rows.filter((row) => row.canSICAct || row.canFinalAct).every((row) => selectedWorkflowIds.includes(row.id))}
                            onChange={(event) => toggleApplicationSelection(application, event.target.checked)}
                            inputProps={{ "aria-label": `Select all actionable dates for ${application.name}` }}
                          />
                          <Tooltip title={actionable ? (expanded ? "Collapse dates" : "Approve separate dates") : "No action available"} arrow>
                            <span>
                            <Button
                              size="small"
                              disabled={!actionable}
                              onClick={() => setExpandedWorkflowApp((current) => current === application.id ? "" : application.id)}
                              sx={{ minWidth: 0, p: .4, color: "#0057B7", fontWeight: 950 }}
                              aria-label={expanded ? "Collapse application" : "Expand application"}
                            >
                              {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </Button>
                            </span>
                          </Tooltip>
                        </Stack>
                      </TableCell>
                      <TableCell><Typography sx={{ fontSize: 12.5, fontWeight: 850 }}>{application.name}</Typography><Typography sx={{ fontSize: 10.5, color: "#64748B" }}>{application.employeeId}</Typography></TableCell>
                      <TableCell sx={{ whiteSpace: "nowrap" }}>{application.dayCount > 1 ? `${dayjs(application.startDate).format("DD MMM YYYY")} → ${dayjs(application.endDate).format("DD MMM YYYY")}` : dayjs(application.startDate).format("DD MMM YYYY")}</TableCell>
                      <TableCell><Chip size="small" label={application.dayCount} sx={{ fontWeight: 900 }} /></TableCell>
                      <TableCell>{application.groupName}</TableCell>
                      <TableCell sx={{ fontWeight: 800 }}>{application.stationLeaveOnly ? "Station Leave" : `${application.leaveType || "-"}${application.stationLeave ? " + Station Leave" : ""}`}</TableCell>
                      <TableCell><UrgencyChip value={application.urgencyTag || application.anchor?.urgencyTag} /></TableCell>
                      <TableCell sx={{ minWidth: 150 }}>{application.othersOnLeave.length ? <Typography sx={{ fontSize: 10.5, color: "#B45309", fontWeight: 800 }}>{application.othersOnLeave.join(", ")}</Typography> : <Typography sx={{ color: "#94A3B8", fontSize: 11 }}>None</Typography>}</TableCell>
                      <TableCell><Chip size="small" variant="outlined" label={compactApprovalProgress(application)} sx={{ maxWidth: 220, fontWeight: 850, color: "#334155", background: "#F8FAFC" }} /></TableCell>
                      <TableCell><StatusChip value={application.finalStatus} /></TableCell>
                      <TableCell align="right">
                        <Stack direction="row" spacing={.7} justifyContent="flex-end">
                          {application.canSICAct && <Button size="small" variant="contained" onClick={() => openApproveDialog("sic", application.rows.filter((row) => row.canSICAct))}>Approve all</Button>}
                          {application.canFinalAct && <Button size="small" color="success" variant="contained" onClick={() => openApproveDialog("dic", application.rows.filter((row) => row.canFinalAct))}>Approve all</Button>}
                          {actionable && <Button size="small" variant="outlined" onClick={() => setExpandedWorkflowApp((current) => current === application.id ? "" : application.id)}>Separate dates</Button>}
                          <LeaveTracking leave={application.anchor} onCancel={cancelLeave} onCancelGroup={cancelLeaveGroup} groupRows={application.rows} busy={working} />
                          {application.canCancel && <Button size="small" color="warning" variant="outlined" onClick={() => cancelLeaveGroup({ leave: application.anchor, scope: "all" })}>Cancel all</Button>}
                        </Stack>
                      </TableCell>
                    </TableRow>
                    {expanded && application.rows.map((leave) => (
                      <TableRow key={`${application.id}-${leave.id}`} sx={{ background: "#F8FBFF" }}>
                        <TableCell />
                        <TableCell sx={{ pl: 3, color: "#475569", fontSize: 11, fontWeight: 800 }}>{dayjs(leave.date).format("ddd")}</TableCell>
                        <TableCell sx={{ whiteSpace: "nowrap", fontSize: 11.5, fontWeight: 800 }}>{dayjs(leave.date).format("DD MMM YYYY")}</TableCell>
                        <TableCell />
                        <TableCell><Typography sx={{ fontSize: 10.5, color: "#64748B" }}>{leave.groupName}</Typography></TableCell>
                        <TableCell sx={{ fontSize: 11.5 }}>{stationLeaveLabel(leave)}</TableCell>
                        <TableCell><UrgencyChip value={leave.urgencyTag} /></TableCell>
                        <TableCell><StatusChip value={leave.finalStatus} /></TableCell>
                        <TableCell><Typography sx={{ fontSize: 10.5, color: "#64748B" }}>{leave.approvalMode === "Organization" ? leave.currentApproverLevel || "Reporting Officer" : leave.canSICAct ? "SIC review" : "Final authority"}</Typography></TableCell>
                        <TableCell><StatusChip value={leave.canSICAct ? (leave.sicApprovalStatus || "Pending") : (leave.deptApprovalStatus || "Pending")} /></TableCell>
                        <TableCell align="right" sx={{ minWidth: 260 }}>
                          <Stack direction="row" spacing={.6} justifyContent="flex-end" alignItems="center" sx={{ flexWrap: "wrap" }}>
                            {leave.approvalMode !== "Organization" && (
                              <Tooltip title="Replacement required for this date" arrow>
                                <Checkbox size="small" checked={replacementChoice(leave, leave.canSICAct ? "sic" : "dic")} onChange={(event) => setReplacementChoice(leave, leave.canSICAct ? "sic" : "dic", event.target.checked)} sx={{ p: .2 }} />
                              </Tooltip>
                            )}
                            {leave.canSICAct && <>
                              <Button size="small" variant="contained" startIcon={<Send size={13} />} onClick={() => sicForwardOne(leave)}>{leave.approvalMode === "Organization" ? "Approve" : "Approve & Forward"}</Button>
                              <Button size="small" color="error" variant="outlined" onClick={() => sicRejectOne(leave)}>Reject</Button>
                            </>}
                            {leave.canFinalAct && <>
                              <Button size="small" color="success" variant="contained" startIcon={<CheckCircle2 size={13} />} onClick={() => finalApproveOne(leave)}>{leave.approvalMode === "Organization" && Number(leave.currentApprovalIndex) < (leave.approvalChain || []).length - 1 ? "Approve & Forward" : "Final approve"}</Button>
                              <Button size="small" color="error" variant="outlined" onClick={() => finalRejectOne(leave)}>Reject</Button>
                            </>}
                            <LeaveTracking leave={leave} onCancel={cancelLeave} onCancelGroup={cancelLeaveGroup} groupRows={groupRowsForLeave(leave)} busy={working} />
                            {!leave.canSICAct && !leave.canFinalAct && <Typography sx={{ fontSize: 10.5, color: "#94A3B8" }}>Awaiting action</Typography>}
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))}
                  </Fragment>
                );
              })}
              {!pendingApplications.length && <TableRow><TableCell colSpan={11} align="center" sx={{ py: 4, color: "#94A3B8" }}>No leave is awaiting your approval.</TableCell></TableRow>}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    );
  };

  const workflowApplicationTiles = () => (
    <Box sx={{ display: "grid", gap: 1.3, gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", xl: "repeat(3, minmax(0, 1fr))" } }}>
      {pendingApplications.map((application) => {
        const actionableRows = application.rows.filter((row) => row.canSICAct || row.canFinalAct);
        const selectedCount = actionableRows.filter((row) => selectedWorkflowIds.includes(row.id)).length;
        return <Paper key={application.id} variant="outlined" sx={{ p: 1.5, borderRadius: 2.5, borderTop: "5px solid #0057B7", display: "grid", gap: .8 }}>
          <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={1}>
            <Stack direction="row" alignItems="center" spacing={.4} sx={{ minWidth: 0 }}>
              <Checkbox size="small" disabled={!actionableRows.length} checked={actionableRows.length > 0 && selectedCount === actionableRows.length} indeterminate={selectedCount > 0 && selectedCount < actionableRows.length} onChange={(event) => toggleApplicationSelection(application, event.target.checked)} />
              <Box sx={{ minWidth: 0 }}><Typography noWrap sx={{ fontSize: 13.5, fontWeight: 950 }}>{application.name}</Typography><Typography noWrap sx={{ fontSize: 10.5, color: "#64748B" }}>{application.employeeId} · {application.groupName}</Typography></Box>
            </Stack>
            <StatusChip value={application.finalStatus} />
          </Stack>
          <Stack direction="row" spacing={.6} useFlexGap flexWrap="wrap">
            <Chip size="small" label={application.dayCount > 1 ? `${dayjs(application.startDate).format("DD MMM")} → ${dayjs(application.endDate).format("DD MMM YYYY")}` : dayjs(application.startDate).format("DD MMM YYYY")} sx={{ fontWeight: 800 }} />
            <Chip size="small" variant="outlined" label={`${application.dayCount} day(s)`} />
            <Chip size="small" variant="outlined" label={application.stationLeaveOnly ? "Station Leave" : application.leaveType || "Leave"} />
          </Stack>
          <Typography sx={{ fontSize: 10.8, color: "#475569", fontWeight: 850 }}>{compactApprovalProgress(application)}</Typography>
          {application.othersOnLeave.length > 0 && <Typography sx={{ fontSize: 10.3, color: "#B45309", fontWeight: 800 }}>Also on leave: {application.othersOnLeave.join(", ")}</Typography>}
          <Stack direction="row" spacing={.6} useFlexGap flexWrap="wrap">
            {application.canSICAct && <Button size="small" variant="contained" onClick={() => openApproveDialog("sic", application.rows.filter((row) => row.canSICAct))}>Approve all</Button>}
            {application.canFinalAct && <Button size="small" color="success" variant="contained" onClick={() => openApproveDialog("dic", application.rows.filter((row) => row.canFinalAct))}>Approve all</Button>}
            {application.canSICAct && <Button size="small" color="error" variant="outlined" onClick={() => openRejectDialog("sic", application.rows.filter((row) => row.canSICAct))}>Reject all</Button>}
            {application.canFinalAct && <Button size="small" color="error" variant="outlined" onClick={() => openRejectDialog("dic", application.rows.filter((row) => row.canFinalAct))}>Reject all</Button>}
            <Button size="small" variant="text" onClick={() => { setWorkflowView("table"); setExpandedWorkflowApp(application.id); }}>Separate dates</Button>
          </Stack>
        </Paper>;
      })}
      {!pendingApplications.length && <Paper variant="outlined" sx={{ gridColumn: "1 / -1", p: 4, textAlign: "center", color: "#94A3B8" }}>No leave is awaiting your approval.</Paper>}
    </Box>
  );

  const getReplacementSummary = (application) => {
    const anchor = application?.anchor || application;
    const history = anchor?.replacementDecisionHistory || [];
    const latestDecision = history.length > 0 ? history[history.length - 1] : null;
    const isRequired = anchor?.replacement_required === true || anchor?.replacementRequired === true || latestDecision?.required === true;
    const replacementAssigned = anchor?.replacement_employee_name || anchor?.replacementEmployeeName || anchor?.assignedReplacementName;

    if (replacementAssigned) {
      return {
        label: `Cover: ${replacementAssigned}`,
        status: "assigned",
        officer: latestDecision?.decidedByName || latestDecision?.decidedBy || null,
        stage: latestDecision?.stage || null,
        required: true,
      };
    }

    if (latestDecision) {
      return {
        label: latestDecision.required ? "Required" : "Not required",
        status: latestDecision.required ? "required" : "not_required",
        officer: latestDecision.decidedByName || latestDecision.decidedBy || "Approver",
        stage: latestDecision.stage || "Approver",
        required: latestDecision.required,
      };
    }

    if (isRequired) {
      return {
        label: "Required",
        status: "required",
        officer: anchor.deptApprovedByName || anchor.sicApprovedByName || null,
        stage: anchor.deptApprovedByName ? "DIC" : anchor.sicApprovedByName ? "SIC" : null,
        required: true,
      };
    }

    if (["Approved", "Forwarded", "Forwarded by SIC"].includes(anchor?.finalStatus)) {
      return {
        label: "Not required",
        status: "not_required",
        officer: anchor.deptApprovedByName || anchor.sicApprovedByName || null,
        stage: anchor.deptApprovedByName ? "DIC" : anchor.sicApprovedByName ? "SIC" : null,
        required: false,
      };
    }

    return null;
  };

  const groupedTrackingTable = (applications) => (
    <TableContainer sx={{ maxHeight: 520, border: "1px solid #E2E8F0", borderRadius: 2 }}>
      <Table size="small" stickyHeader>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: 900 }}>Employee</TableCell>
            <TableCell sx={{ fontWeight: 900 }}>Application dates</TableCell>
            <TableCell sx={{ fontWeight: 900 }}>Days</TableCell>
            <TableCell sx={{ fontWeight: 900 }}>Leave</TableCell>
            <TableCell sx={{ fontWeight: 900 }}>Urgency</TableCell>
            <TableCell sx={{ fontWeight: 900 }}>Group</TableCell>
            <TableCell sx={{ fontWeight: 900 }}>Status</TableCell>
            <TableCell sx={{ fontWeight: 900 }}>Approval progress</TableCell>
            <TableCell sx={{ fontWeight: 900 }}>Replacement Option</TableCell>
            <TableCell align="right" sx={{ fontWeight: 900, minWidth: 220 }}>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {applications.map((application) => {
            const rep = getReplacementSummary(application);
            return (
              <TableRow key={application.id} hover>
                <TableCell><Typography sx={{ fontSize: 12.5, fontWeight: 850 }}>{application.name}</Typography><Typography sx={{ fontSize: 10.5, color: "#64748B" }}>{application.employeeId}</Typography></TableCell>
                <TableCell sx={{ whiteSpace: "nowrap" }}>{application.dayCount > 1 ? `${dayjs(application.startDate).format("DD MMM YYYY")} → ${dayjs(application.endDate).format("DD MMM YYYY")}` : dayjs(application.startDate).format("DD MMM YYYY")}</TableCell>
                <TableCell><Chip size="small" label={application.dayCount} sx={{ fontWeight: 900 }} /></TableCell>
                <TableCell sx={{ fontWeight: 800 }}>{application.stationLeaveOnly ? "Station Leave" : `${application.leaveType || "-"}${application.stationLeave ? " + Station Leave" : ""}`}</TableCell>
                <TableCell><UrgencyChip value={application.urgencyTag || application.anchor?.urgencyTag} /></TableCell>
                <TableCell>{application.groupName}</TableCell>
                <TableCell><StatusChip value={application.finalStatus} /></TableCell>
                <TableCell><Typography sx={{ fontSize: 11, color: "#64748B", fontWeight: 750 }}>{application.rows.map((row) => `${dayjs(row.date).format("DD MMM")}: ${row.finalStatus}`).join(" · ")}</Typography></TableCell>
                <TableCell sx={{ minWidth: 160 }}>
                  {rep ? (
                    <Box>
                      <Chip
                        size="small"
                        label={rep.label}
                        color={rep.status === "assigned" ? "success" : rep.required ? "warning" : "default"}
                        sx={{ height: 21, fontSize: 10.5, fontWeight: 850 }}
                      />
                      {rep.officer && (
                        <Typography sx={{ fontSize: 10.5, color: "#64748B", fontWeight: 700, mt: 0.3 }}>
                          by {rep.officer}{rep.stage ? ` (${rep.stage})` : ""}
                        </Typography>
                      )}
                    </Box>
                  ) : (
                    <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>-</Typography>
                  )}
                </TableCell>
                <TableCell align="right">
                  <Stack direction="row" spacing={.7} justifyContent="flex-end">
                    <LeaveTracking leave={application.anchor} onCancel={cancelLeave} onCancelGroup={cancelLeaveGroup} groupRows={application.rows} busy={working} />
                    {application.canCancel && <Button size="small" color="warning" variant="outlined" onClick={() => cancelLeaveGroup({ leave: application.anchor, scope: "all" })}>Cancel all</Button>}
                  </Stack>
                </TableCell>
              </TableRow>
            );
          })}
          {!applications.length && <TableRow><TableCell colSpan={10} align="center" sx={{ py: 4, color: "#94A3B8" }}>No leave records</TableCell></TableRow>}
        </TableBody>
      </Table>
    </TableContainer>
  );

  const trackingTiles = (applications) => (
    <Box sx={{ display: "grid", gap: 1.4, gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", lg: "repeat(3, minmax(0, 1fr))" } }}>
      {applications.map((application) => {
        const accent = application.finalStatus === "Approved" ? "#15803D" : application.finalStatus === "Rejected" ? "#DC2626" : application.finalStatus === "Applied" ? "#D97706" : "#0057B7";
        const rep = getReplacementSummary(application);
        return (
          <Paper key={application.id} variant="outlined" sx={{ p: 1.6, borderRadius: 2.5, borderTop: `5px solid ${accent}`, display: "grid", gap: .7 }}>
            <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={1}>
              <Box sx={{ minWidth: 0 }}>
                <Typography noWrap sx={{ fontWeight: 950, fontSize: 13.5 }}>{application.name}</Typography>
                <Typography noWrap sx={{ fontSize: 10.5, color: "#64748B" }}>{application.employeeId} · {application.groupName}</Typography>
              </Box>
              <Stack direction="row" spacing={.6} alignItems="center">
                <UrgencyChip value={application.urgencyTag || application.anchor?.urgencyTag} />
                <StatusChip value={application.finalStatus} />
              </Stack>
            </Stack>
            <Stack direction="row" spacing={.7} useFlexGap flexWrap="wrap">
              <Chip size="small" label={application.dayCount > 1 ? `${dayjs(application.startDate).format("DD MMM")} → ${dayjs(application.endDate).format("DD MMM YYYY")}` : dayjs(application.startDate).format("DD MMM YYYY")} sx={{ fontWeight: 800 }} />
              <Chip size="small" label={`${application.dayCount} day(s)`} variant="outlined" sx={{ fontWeight: 800 }} />
              <Chip size="small" label={application.stationLeaveOnly ? "Station Leave" : `${application.leaveType || "-"}${application.stationLeave ? " + Station Leave" : ""}`} variant="outlined" sx={{ fontWeight: 800 }} />
            </Stack>
            {rep && (
              <Stack direction="row" spacing={0.6} alignItems="center" flexWrap="wrap" sx={{ bgcolor: rep.required ? "#FEF3C725" : "#F8FAFC", p: 0.6, px: 1, borderRadius: 1.5, border: "1px dashed #E2E8F0" }}>
                <Typography sx={{ fontSize: 11, fontWeight: 800, color: rep.required ? "#B45309" : "#475569" }}>
                  Replacement:
                </Typography>
                <Chip
                  size="small"
                  label={rep.label}
                  color={rep.status === "assigned" ? "success" : rep.required ? "warning" : "default"}
                  sx={{ height: 19, fontSize: 10, fontWeight: 850 }}
                />
                {rep.officer && (
                  <Typography sx={{ fontSize: 10.5, color: "#64748B", fontWeight: 700 }}>
                    · by {rep.officer}{rep.stage ? ` (${rep.stage})` : ""}
                  </Typography>
                )}
              </Stack>
            )}
            {application.othersOnLeave.length > 0 && <Typography sx={{ fontSize: 10.5, color: "#B45309", fontWeight: 800 }}>Also on leave: {application.othersOnLeave.join(", ")}</Typography>}
            <Typography sx={{ fontSize: 10.5, color: "#64748B", fontWeight: 700 }}>{application.rows.map((row) => `${dayjs(row.date).format("DD MMM")}: ${row.finalStatus}`).join(" · ")}</Typography>
            <Stack direction="row" spacing={.7} sx={{ mt: .3 }}>
              <LeaveTracking leave={application.anchor} onCancel={cancelLeave} onCancelGroup={cancelLeaveGroup} groupRows={application.rows} busy={working} />
              {application.canCancel && <Button size="small" color="warning" variant="outlined" onClick={() => cancelLeaveGroup({ leave: application.anchor, scope: "all" })}>Cancel all</Button>}
            </Stack>
          </Paper>
        );
      })}
      {!applications.length && <Paper variant="outlined" sx={{ gridColumn: "1 / -1", p: 4, textAlign: "center", color: "#94A3B8" }}>No leave records</Paper>}
    </Box>
  );

  if (loading) return <Box sx={{ minHeight: 420, display: "grid", placeItems: "center" }}><CircularProgress /></Box>;

    if (embeddedApproval) return (
      <Box sx={{ display: "grid", gap: 1.5 }}>
      {notice && <Alert severity={notice.severity} onClose={() => setNotice(null)}>{notice.text}</Alert>}
      <Paper variant="outlined" sx={{ p: { xs: 1, md: 1.5 }, borderColor: "#B8CDEA" }}>
        {rosterWorkflowCalendar()}
      </Paper>
      <Dialog open={rejectDialog.open} onClose={() => setRejectDialog((current) => ({ ...current, open: false }))} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 950 }}>Reject leave at current approval stage</DialogTitle>
        <DialogContent>
          <Typography sx={{ mb: 1.5, color: "#64748B", fontSize: 12 }}>
            {rejectDialog.leaves.length} leave record(s) selected. The comment will be recorded with the rejecting officer and timestamp.
          </Typography>
          <TextField autoFocus required fullWidth multiline minRows={3} label="Rejection remarks" value={rejectComment} onChange={(event) => setRejectComment(event.target.value)} inputProps={{ maxLength: 1000 }} />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setRejectDialog((current) => ({ ...current, open: false }))}>Cancel</Button>
          <Button color="error" variant="contained" onClick={confirmReject}>Reject leave</Button>
        </DialogActions>
      </Dialog>
      <Dialog open={approveDialog.open} onClose={() => setApproveDialog((current) => ({ ...current, open: false }))} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 950 }}>Approve leave at current stage</DialogTitle>
        <DialogContent>
          <Typography sx={{ mb: 1.2, color: "#64748B", fontSize: 12 }}>
            {approveDialog.leaves.length} selected date(s). To approve only particular dates, select or expand those dates before opening this dialog.
          </Typography>
          <Stack direction="row" spacing={.6} useFlexGap flexWrap="wrap" sx={{ mb: 1.5 }}>
            {approveDialog.leaves.map((leave) => <Chip key={leave.id} size="small" label={dayjs(leave.date).format("DD MMM YYYY")} />)}
          </Stack>
          <TextField autoFocus required fullWidth multiline minRows={3} label="Approval remarks" placeholder="Enter remarks for approval..." value={approveComment} onChange={(event) => setApproveComment(event.target.value)} inputProps={{ maxLength: 1000 }} />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setApproveDialog((current) => ({ ...current, open: false }))}>Cancel</Button>
          <Button color="success" variant="contained" disabled={!approveComment.trim()} onClick={confirmApprove}>Approve selected dates</Button>
        </DialogActions>
      </Dialog>
      {working && <Box sx={{ position: "absolute", inset: 0, zIndex: 2, display: "grid", placeItems: "center", background: "rgba(255,255,255,.58)", pointerEvents: "none" }}><CircularProgress /></Box>}
    </Box>
  );

  const leaveSectionMeta = {
    apply: { title: "Apply leave", subtitle: "Select the employee, continuous dates and applicable leave type.", accent: "#0057B7" },
    tracking: { title: "Leave tracking", subtitle: "See leave requests in your authorised scope, their approval stage and cancellation options.", accent: "#0369A1", count: trackedLeaves.length },
    pending: { title: "Leave approval inbox", subtitle: "Review only the leave records awaiting action in your approval scope.", accent: "#17876D", count: pending.length },
    completed: { title: "Leave records", subtitle: "Approved, rejected, cancelled and withdrawn applications.", accent: "#4338CA" },
    delegation: { title: "Approval delegation", subtitle: "Temporarily authorize another officer while the configured approver is unavailable.", accent: "#B45309" },
    exchange: { title: "Duty exchange application", subtitle: "Select the affected duty and send the exchange through its approval route.", accent: "#0369A1" },
    training: { title: "Training approval", subtitle: "Training nominations awaiting action and approved adjacent-OFF requests.", accent: "#7C3AED", count: pendingTrainingApprovals.length },
    travel: { title: "Travel OFF (Training & Sports)", subtitle: "Apply for and track day-before and day-after travel OFF for approved training and sports events.", accent: "#4F46E5" },
  };
    const currentLeaveSection = leaveSectionMeta[activeSection] || leaveSectionMeta.apply;

  // Apply form reused both inside the dedicated Apply-page popup and the
  // calendar's embedded application dialog. Keeping it as one renderer keeps
  // the two entry points visually identical.
    const renderApplyForm = () => (
    <Box sx={{ display: "grid", gap: 2.5 }}>
      {embeddedApplication && <LeaveBlockedPeriods />}
      <Paper sx={{ p: 2.5 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 1, flexWrap: "wrap" }}>
          <SectionTitle icon={User} title="Apply Leave" subtitle={role.isSIC && !role.isAdmin ? `As SIC, you may apply for members of ${role.groupName}.` : "Select one continuous duty-date range."} />
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr auto" }, gap: 1.5, alignItems: "center" }}>
          <Autocomplete options={employees} value={selectedEmployee} disabled={employees.length === 1} onChange={(_, value) => { setSelectedEmployee(value); setRows([]); }} getOptionLabel={(item) => `${item.name || employeeIdOf(item)} — ${item.designation || "Employee"}`} isOptionEqualToValue={(a, b) => employeeIdOf(a) === employeeIdOf(b)} renderInput={(params) => <TextField {...params} label="Employee" helperText={employees.length === 1 ? "Only your own name is available" : "Current group members"} />} />
          <DatePicker
            range
            rangeHover
            portal
            zIndex={1600}
            calendarPosition="bottom-center"
            fixMainPosition
            minDate={role.isAdmin ? undefined : new Date()}
            value={dateRange}
            onChange={(value) => { setDateRange(value || []); setRows([]); }}
            format="DD MMM YYYY"
            numberOfMonths={2}
            showOtherDays
            render={(value, openCalendar) => <TextField fullWidth label="Continuous date range" value={value || ""} onClick={openCalendar} helperText={role.isAdmin ? "Administrators may enter earlier dates" : "Past dates are not allowed"} InputProps={{ readOnly: true }} />}
          />
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
            <Button variant="contained" onClick={fetchDuty} disabled={working} startIcon={<RefreshCw size={16} />} sx={{ minHeight: 48, px: 3 }}>Load duty</Button>
            <HalfDutyDeclarationWidget alwaysShow />
          </Stack>
        </Box>
      </Paper>

      {!!rows.length && <Paper sx={{ p: 2.5 }}>
        <SectionTitle icon={CalendarDays} title="Leave Entry Grid" subtitle="For shift staff, Station Leave-only applies only on OFF. For General duty, it applies on holidays and weekends. Tick it only when required; working-day Station Leave is optional." count={rows.filter((row) => row.selected).length} />
        <TableContainer sx={{ border: "1px solid #CBD5E1", borderRadius: 2, maxHeight: 520 }}><Table size="small" stickyHeader>
          <TableHead><TableRow><TableCell padding="checkbox"><Checkbox checked={rows.some((row) => !row.stationLeaveOnlyAllowed) && rows.filter((row) => !row.stationLeaveOnlyAllowed).every((row) => row.selected)} indeterminate={rows.filter((row) => !row.stationLeaveOnlyAllowed).some((row) => row.selected) && !rows.filter((row) => !row.stationLeaveOnlyAllowed).every((row) => row.selected)} onChange={(event) => setRows((current) => current.map((row) => row.stationLeaveOnlyAllowed ? row : { ...row, selected: event.target.checked }))} /></TableCell><TableCell>Date</TableCell><TableCell>Duty</TableCell><TableCell>Group</TableCell><TableCell>Others on Leave</TableCell><TableCell sx={{ minWidth: 260 }}>Leave Type / C-OFF Credit</TableCell><TableCell sx={{ minWidth: 150 }}>Station Leave</TableCell><TableCell width={48}>Fill</TableCell></TableRow></TableHead>
          <TableBody>{rows.map((row, index) => { const nonShiftHoliday = row.isHoliday && !row.isShiftEmployee; return <TableRow key={row.date} hover onPointerEnter={() => continueFill(index)} title={row.isHoliday ? row.holidayName || "Holiday" : undefined} sx={{ background: nonShiftHoliday ? "#E9D5FF" : row.selected ? "#F8FBFF" : "#fff", boxShadow: row.isHoliday && !nonShiftHoliday ? "inset 4px 0 #A855F7" : undefined }}>
            <TableCell padding="checkbox"><Checkbox disabled={row.stationLeaveOnlyAllowed} checked={row.stationLeaveOnlyAllowed ? Boolean(row.stationLeave) : row.selected} onChange={(event) => updateRow(index, { selected: event.target.checked })} /></TableCell>
            <TableCell sx={{ fontWeight: 850, whiteSpace: "nowrap", color: row.isHoliday ? "#6B21A8" : undefined }}>
              <Stack direction="row" spacing={.7} alignItems="center">
                <span>{dayjs(row.date).format("ddd, DD MMM YYYY")}</span>
                <UrgencyChip value={computeUrgencyTag(dayjs(), row.date)} />
                {row.isHoliday && <Chip size="small" label={nonShiftHoliday ? "Holiday" : "H · duty continues"} sx={{ height: 19, background: "#F3E8FF", color: "#6B21A8", border: "1px solid #A855F7", fontSize: 8.5, fontWeight: 900 }} />}
              </Stack>
            </TableCell><TableCell>{nonShiftHoliday ? "Holiday" : row.assignedDuty || "-"}</TableCell><TableCell>{row.groupName}</TableCell>
            <TableCell>{row.othersOnLeave?.length ? row.othersOnLeave.map((person) => <Chip key={person.employeeId} label={person.name} size="small" color="warning" variant="outlined" sx={{ mr: .5 }} />) : "-"}</TableCell>
            <TableCell><Stack spacing={.8}>{row.stationLeaveOnlyAllowed ? <TextField size="small" fullWidth disabled value="No leave required" helperText="Station Leave only" /> : <FormControl size="small" fullWidth><InputLabel>Leave type</InputLabel><Select value={row.leaveType} label="Leave type" onChange={(event) => setLeaveType(index, event.target.value)}>{leaveTypes.map((type) => <MenuItem key={type.value} value={type.value}>{type.label}</MenuItem>)}</Select></FormControl>}{row.leaveType === "C-OFF" && !row.stationLeaveOnlyAllowed && <FormControl size="small" fullWidth><InputLabel>C-OFF credit</InputLabel><Select value={row.compOffId} label="C-OFF credit" onChange={(event) => updateRow(index, { compOffId: event.target.value })}>{compOffs.filter((credit) => !usedCompOffIds.includes(credit.id) || credit.id === row.compOffId).map((credit) => <MenuItem key={credit.id} value={credit.id}>{dayjs(credit.earnedDate).format("DD MMM YYYY")} · expires {dayjs(credit.expiryDate).format("DD MMM YYYY")}</MenuItem>)}</Select></FormControl>}</Stack></TableCell>
            <TableCell><FormControlLabel control={<Checkbox checked={Boolean(row.stationLeave)} onChange={(event) => { const checked = event.target.checked; updateRow(index, { stationLeave: checked, ...(row.stationLeaveOnlyAllowed ? { selected: checked, leaveType: "", compOffId: "" } : {}) }); }} />} label={row.stationLeaveOnlyAllowed ? "Required" : ""} sx={{ m: 0, "& .MuiFormControlLabel-label": { fontSize: 11, fontWeight: 800, color: "#B45309" } }} /></TableCell>
            <TableCell><Box onPointerDown={(event) => startFill(event, index)} title={row.stationLeaveOnlyAllowed ? "Tick Station Leave to include this non-working day" : row.leaveType === "C-OFF" ? "C-OFF cannot be drag-filled" : "Drag to fill this leave type"} sx={{ width: 30, height: 30, borderRadius: 1.5, display: "grid", placeItems: "center", color: row.leaveType && row.leaveType !== "C-OFF" && !row.stationLeaveOnlyAllowed ? "#fff" : "#94A3B8", background: row.leaveType && row.leaveType !== "C-OFF" && !row.stationLeaveOnlyAllowed ? "#0057B7" : "#E2E8F0", cursor: row.leaveType && row.leaveType !== "C-OFF" && !row.stationLeaveOnlyAllowed ? "ns-resize" : "not-allowed", touchAction: "none" }}><GripVertical size={16} /></Box></TableCell>
          </TableRow>})}</TableBody>
        </Table></TableContainer>
        <TextField fullWidth multiline minRows={2} label="Reason" value={reason} onChange={(event) => setReason(event.target.value)} sx={{ mt: 2 }} />
        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1.5 }}><Button variant="contained" startIcon={<Send size={16} />} onClick={submit} disabled={working}>Submit for approval</Button></Box>
      </Paper>}
      <UrgencyPromptDialog
        open={urgencyPrompt.open}
        onClose={() => setUrgencyPrompt({ open: false, rows: [] })}
        onConfirm={() => executeSubmit(urgencyPrompt.rows)}
        rows={urgencyPrompt.rows}
        reason={reason}
        employeeName={selectedEmployee?.name || employeeIdOf(selectedEmployee)}
        submitting={working}
      />
    </Box>
  );

  // Tracking panel reused inside the popup-only tracking dialog. Content matches
  // the previous inline section but is compact and self-contained.
    const renderTrackingPanel = () => (
    <Box sx={{ display: "grid", gap: 2 }}>
      <SectionTitle icon={ClipboardList} title="Leave requests" subtitle="Track your own leave separately from all leave in your subordinate reporting scope." count={trackedLeaves.length} />
      <Stack direction="row" spacing={1} sx={{ mb: 1.25 }} useFlexGap flexWrap="wrap" alignItems="center">
        <Button size="small" variant={trackingScope === "own" ? "contained" : "outlined"} onClick={() => setTrackingScope("own")} sx={{ textTransform: "none", fontWeight: 900 }}>My leave ({ownLeaveCount})</Button>
        <Button size="small" variant={trackingScope === "subordinates" ? "contained" : "outlined"} onClick={() => setTrackingScope("subordinates")} sx={{ textTransform: "none", fontWeight: 900 }}>Subordinate leave ({subordinateLeaveCount})</Button>
        <Box sx={{ ml: "auto", display: "flex", gap: .6, p: .4, borderRadius: 2, background: "#EEF2FF" }}>
          <Button size="small" variant={trackingView === "table" ? "contained" : "text"} onClick={() => setTrackingView("table")} sx={{ textTransform: "none", fontWeight: 900 }}>Grouped table</Button>
          <Button size="small" variant={trackingView === "tiles" ? "contained" : "text"} onClick={() => setTrackingView("tiles")} sx={{ textTransform: "none", fontWeight: 900 }}>Tile view</Button>
        </Box>
      </Stack>
      <TextField size="small" fullWidth label="Search employee name, ID, group, date or status" value={trackingSearch} onChange={(event) => setTrackingSearch(event.target.value)} sx={{ mb: 1.5 }} />
      {trackingView === "tiles" ? trackingTiles(trackedApplications) : groupedTrackingTable(trackedApplications)}
    </Box>
  );

  return (
    <Box className="ui-kit-page" sx={{ display: "grid", gap: embeddedApplication ? 1.5 : 2.5 }}>
      {!embeddedApplication && <>
        <WorkflowHeader title={currentLeaveSection.title} subtitle={currentLeaveSection.subtitle} accent={currentLeaveSection.accent} count={currentLeaveSection.count} onRefresh={loadLeaves}>
          <Stack direction="row" spacing={0.7} flexWrap="wrap">
            <Button size="small" variant={activeSection === "apply" ? "contained" : "outlined"} onClick={() => window.location.assign("/crew/leave?section=apply")} sx={{ textTransform: "none", fontWeight: 800 }}>Apply</Button>
            <Button size="small" variant={activeSection === "tracking" ? "contained" : "outlined"} onClick={() => window.location.assign("/crew/leave?section=tracking")} sx={{ textTransform: "none", fontWeight: 800 }}>Track Leave</Button>
            <Button size="small" variant={activeSection === "pending" ? "contained" : "outlined"} onClick={() => window.location.assign("/crew/leave?section=pending")} sx={{ textTransform: "none", fontWeight: 800 }}>Inbox {pending.length ? `(${pending.length})` : ""}</Button>
            <Button size="small" variant={activeSection === "travel" ? "contained" : "outlined"} startIcon={<Plane size={14} />} onClick={() => window.location.assign("/crew/leave?section=travel")} sx={{ textTransform: "none", fontWeight: 850 }}>Travel OFF</Button>
            <Button size="small" variant={activeSection === "training" ? "contained" : "outlined"} onClick={() => window.location.assign("/crew/leave?section=training")} sx={{ textTransform: "none", fontWeight: 800 }}>Training</Button>
          </Stack>
        </WorkflowHeader>
        {!embeddedApproval && <Paper variant="outlined" sx={{ px: 1.5, py: 1, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1.5, borderColor: "#86EFAC", background: "#F0FDF4" }}>
          <Box><Typography sx={{ color: "#166534", fontSize: 12.5, fontWeight: 950 }}>Approved leave</Typography><Typography sx={{ color: "#475569", fontSize: 10.5 }}>Open the approved list and cancel a whole application or only selected dates.</Typography></Box>
          <Button color="success" variant="contained" startIcon={<CheckCircle2 size={15} />} onClick={openApprovedLeaveList} sx={{ flexShrink: 0, textTransform: "none", fontWeight: 900 }}>View approved leave</Button>
        </Paper>}
      </>}

      {notice && <Alert severity={notice.severity} onClose={() => setNotice(null)}>{notice.text}</Alert>}

      {activeSection === "apply" && !embeddedApplication && <LeaveBlockedPeriods />}

            <Collapse in={activeSection === "apply"} timeout={420} unmountOnExit>
      <Box id="leave-workspace-apply" sx={{ display: "grid", gap: 2.5, scrollMarginTop: 110 }}>
        {embeddedApplication ? renderApplyForm() : (
          <Paper sx={{ p: 2.5, display: "grid", gap: 1.5 }}>
            <SectionTitle icon={User} title="Apply Leave" subtitle="Open the guided application popup, the same minimal flow used from the duty calendar." />
            <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
              <Button variant="contained" startIcon={<Send size={16} />} onClick={() => { setRows([]); setReason(""); setApplyPopupOpen(true); }} sx={{ textTransform: "none", fontWeight: 900 }}>Apply Leave</Button>
              <Button variant="outlined" startIcon={<ClipboardList size={16} />} onClick={() => setTrackingPopupOpen(true)} sx={{ textTransform: "none", fontWeight: 900 }}>Track Leave</Button>
            </Stack>
          </Paper>
        )}
      </Box>
      </Collapse>

      <Collapse in={activeSection === "tracking"} timeout={420} unmountOnExit>
      <Box id="leave-workspace-tracking" sx={{ display: "grid", gap: 2, scrollMarginTop: 110 }}>
        <Paper sx={{ p: 2.5, display: "grid", gap: 1.5 }}>
          <SectionTitle icon={ClipboardList} title="Leave tracking" subtitle="Open the leave tracking popup for a compact grouped or tile view with cancellation options." count={trackedLeaves.length} />
          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" alignItems="center">
            <Button variant="contained" startIcon={<ClipboardList size={16} />} onClick={() => setTrackingPopupOpen(true)} sx={{ textTransform: "none", fontWeight: 900 }}>Open leave tracking</Button>
            <Typography sx={{ fontSize: 11.5, color: "#64748B", fontWeight: 700 }}>My leave {ownLeaveCount} · Subordinate leave {subordinateLeaveCount}</Typography>
          </Stack>
        </Paper>
      </Box>
      </Collapse>

      <Collapse in={activeSection === "delegation"} timeout={420} unmountOnExit>
      <Box id="leave-workspace-delegation" sx={{ scrollMarginTop: 110 }}>
        <Paper sx={{ p: 2.5 }}>
          <SectionTitle icon={ShieldCheck} title="Temporary Leave-Approval Delegation" subtitle="The configured Reporting Officer/HOD remains the approver. The delegate may act only for the selected dates; every action is retained against the original approver." />
          <Alert severity="info" sx={{ mb: 2 }}>Use this when you are unavailable. A second overlapping delegation is blocked to avoid two people approving the same leave.</Alert>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "2fr 1fr 1fr" }, gap: 1.5 }}>
            <Autocomplete options={delegationEmployees} value={delegationEmployees.find((item) => employeeIdOf(item) === delegationForm.delegateEmployeeId) || null} onChange={(_, value) => setDelegationForm((current) => ({ ...current, delegateEmployeeId: employeeIdOf(value) }))} getOptionLabel={(item) => `${item.name || employeeIdOf(item)} (${employeeIdOf(item)})${item.designation ? ` · ${item.designation}` : ""}`} isOptionEqualToValue={(option, value) => employeeIdOf(option) === employeeIdOf(value)} autoHighlight openOnFocus renderInput={(params) => <TextField {...params} label="Search employee name or ID" placeholder="Start typing a name" helperText={`${delegationEmployees.length} active employees available`} />} />
            <TextField label="From" type="date" value={delegationForm.startDate} onChange={(event) => setDelegationForm((current) => ({ ...current, startDate: event.target.value }))} InputLabelProps={{ shrink: true }} />
            <TextField label="To" type="date" value={delegationForm.endDate} onChange={(event) => setDelegationForm((current) => ({ ...current, endDate: event.target.value }))} InputLabelProps={{ shrink: true }} />
          </Box>
          <TextField fullWidth sx={{ mt: 1.5 }} label="Reason / absence note (optional)" value={delegationForm.reason} onChange={(event) => setDelegationForm((current) => ({ ...current, reason: event.target.value }))} inputProps={{ maxLength: 500 }} />
          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1.5 }}><Button variant="contained" color="warning" onClick={saveDelegation} disabled={working || !delegationForm.delegateEmployeeId}>Save delegation</Button></Box>
          <TableContainer sx={{ mt: 2.5, border: "1px solid #CBD5E1", borderRadius: 2 }}><Table size="small"><TableHead><TableRow><TableCell>Delegated by</TableCell><TableCell>Delegate</TableCell><TableCell>Effective period</TableCell><TableCell>Reason</TableCell><TableCell>Status</TableCell><TableCell /></TableRow></TableHead><TableBody>{delegations.map((item) => <TableRow key={item.id}><TableCell>{item.delegatorName}</TableCell><TableCell>{item.delegateName}</TableCell><TableCell>{dayjs(item.startDate).format("DD MMM YYYY")} to {dayjs(item.endDate).format("DD MMM YYYY")}</TableCell><TableCell>{item.reason || "-"}</TableCell><TableCell><StatusChip value={item.status} /></TableCell><TableCell>{item.delegatorEmployeeId === role.employeeId && item.status === "Active" && <Button size="small" color="error" onClick={() => revokeDelegation(item.id)}>Revoke</Button>}</TableCell></TableRow>)}{!delegations.length && <TableRow><TableCell colSpan={6} align="center" sx={{ py: 3, color: "#94A3B8" }}>No leave-approval delegations.</TableCell></TableRow>}</TableBody></Table></TableContainer>
        </Paper>
      </Box>
      </Collapse>

      <Collapse in={activeSection === "exchange"} timeout={420} unmountOnExit>
      <Box id="leave-workspace-exchange" sx={{ scrollMarginTop: 110 }}>
        <DutyReassignmentPanel initialMode="exchange" initialRequestId={notificationRequestId} onChanged={loadLeaves} />
      </Box>
      </Collapse>

      <Collapse in={activeSection === "travel"} timeout={420} unmountOnExit>
      <Box id="leave-workspace-travel" sx={{ scrollMarginTop: 110 }}>
        <TravelOffManager defaultScope="all" />
      </Box>
      </Collapse>

      <Collapse in={activeSection === "training"} timeout={420} unmountOnExit>
      <Box id="leave-workspace-training" sx={{ scrollMarginTop: 110 }}>
      {!!pendingTrainingApprovals.length && <Paper sx={{ p: 2.5, mb: 2.5, borderColor: "#DDD6FE", background: "#FCFAFF" }}>
        <SectionTitle icon={ShieldCheck} title="Training Approval Inbox" subtitle="Training nominations assigned to you through the reporting hierarchy. Select one or more nominations to approve and forward." count={pendingTrainingApprovals.length} />
        <Alert severity="info" sx={{ mb: 1.5 }}>
          If a shift employee needs a replacement duty or an Acting SIC, use the full Training module to make that assignment before approval.
        </Alert>
        <TableContainer sx={{ border: "1px solid #DDD6FE", borderRadius: 2 }}>
          <Table size="small">
            <TableHead><TableRow sx={{ background: "#F5F3FF" }}>
              <TableCell padding="checkbox"><Checkbox checked={pendingTrainingApprovals.length > 0 && selectedTrainingApprovalIds.length === pendingTrainingApprovals.length} indeterminate={selectedTrainingApprovalIds.length > 0 && selectedTrainingApprovalIds.length < pendingTrainingApprovals.length} onChange={(event) => setSelectedTrainingApprovalIds(event.target.checked ? pendingTrainingApprovals.map((item) => item.id) : [])} /></TableCell>
              <TableCell sx={{ fontWeight: 900 }}>Employee / training days</TableCell>
              <TableCell sx={{ fontWeight: 900 }}>Training</TableCell>
              <TableCell sx={{ fontWeight: 900 }}>Period / location</TableCell>
              <TableCell sx={{ fontWeight: 900 }}>Your approval stage</TableCell>
              <TableCell sx={{ fontWeight: 900 }}>Shift cover</TableCell>
            </TableRow></TableHead>
            <TableBody>
              {pendingTrainingApprovals.map((training) => <Fragment key={training.id}>
              <TableRow hover>
                <TableCell padding="checkbox"><Checkbox checked={selectedTrainingApprovalIds.includes(training.id)} onChange={(event) => setSelectedTrainingApprovalIds((current) => event.target.checked ? [...current, training.id] : current.filter((id) => id !== training.id))} /></TableCell>
                <TableCell><Typography sx={{ fontWeight: 850 }}>{training.employeeName || training.employeeId}</Typography><Typography sx={{ fontSize: 11, color: "#64748B" }}>{training.employeeDesignation || training.employeeId}</Typography><Button size="small" variant="text" sx={{ mt: .2, px: 0, minWidth: 0, fontSize: 10, fontWeight: 900 }} onClick={() => setExpandedTrainingApprovalId((current) => current === training.id ? "" : training.id)}>{expandedTrainingApprovalId === training.id ? "Hide details" : `${training.financialYearTrainingDays || 0} / 7 training days`}</Button></TableCell>
                <TableCell sx={{ fontWeight: 800 }}>{training.trainingName}</TableCell>
                <TableCell><Typography sx={{ fontSize: 12, fontWeight: 750 }}>{dayjs(training.startDate).format("DD MMM YYYY")} to {dayjs(training.endDate).format("DD MMM YYYY")}</Typography><Typography sx={{ fontSize: 11, color: "#64748B" }}>{training.trainingLocation || "Location not specified"}</Typography></TableCell>
                <TableCell><Chip size="small" label={training.currentApproverLevel || "Reporting Officer"} color="warning" variant="outlined" sx={{ fontWeight: 800 }} /></TableCell>
                <TableCell>{training.isShiftEmployee ? <Stack spacing={.35} alignItems="flex-start"><Chip size="small" label={training.groupName || "Shift group"} variant="outlined" /><Typography sx={{ fontSize: 10.5, color: training.replacementRequired ? "#D97706" : "#64748B", fontWeight: 800 }}>{training.replacementRequired ? "Replacement required" : "No replacement marked"}{training.isGroupSIC ? " · SIC" : ""}</Typography></Stack> : <Typography sx={{ fontSize: 12, color: "#64748B" }}>Non-shift employee</Typography>}</TableCell>
              </TableRow>
              {expandedTrainingApprovalId === training.id && <TableRow><TableCell colSpan={6} sx={{ p: 1.2, bgcolor: "#FAFAFF" }}><Box sx={{ display: "grid", gap: .8 }}><Typography sx={{ fontSize: 11, fontWeight: 950, color: "#4C1D95" }}>Training record · {training.financialYear || "Current financial year"}</Typography><Stack direction="row" spacing={.6} useFlexGap flexWrap="wrap">{(training.financialYearTrainingHistory || []).map((item, index) => <Chip key={`${item.trainingName}-${index}`} size="small" label={`${item.trainingName}: ${dayjs(item.startDate).format("DD MMM")}–${dayjs(item.endDate).format("DD MMM")} · ${item.days} day(s)`} sx={{ bgcolor: "#F3E8FF", color: "#6B21A8", fontWeight: 800 }} />)}{!(training.financialYearTrainingHistory || []).length && <Typography sx={{ fontSize: 10.5, color: "#64748B" }}>No approved training in this financial year.</Typography>}</Stack><Typography sx={{ fontSize: 11, fontWeight: 950, color: "#334155" }}>Approval hierarchy</Typography><Stack direction="row" spacing={.6} useFlexGap flexWrap="wrap" alignItems="center">{(training.approvalChain || []).map((step, index) => <Fragment key={`${step.employeeId}-${index}`}><Chip size="small" label={`${step.level || "Approver"}: ${step.name || step.employeeId}`} sx={{ bgcolor: step.status === "Approved" ? "#DCFCE7" : "#FFEDD5", color: step.status === "Approved" ? "#166534" : "#C2410C", border: `1px solid ${step.status === "Approved" ? "#86EFAC" : "#FDBA74"}`, fontWeight: 850 }} />{index < (training.approvalChain || []).length - 1 && <Typography sx={{ color: "#94A3B8", fontWeight: 900 }}>→</Typography>}</Fragment>)}</Stack></Box></TableCell></TableRow>}
              </Fragment>)}
            </TableBody>
          </Table>
        </TableContainer>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1} justifyContent="flex-end" sx={{ mt: 1.5 }}>
          <Button variant="outlined" onClick={() => window.location.assign("/crew/training?section=pending")}>Open detailed training approval</Button>
          <Button color="success" variant="contained" startIcon={<CheckCircle2 size={16} />} onClick={approveTrainingFromLeave} disabled={working || !selectedTrainingApprovalIds.length}>Approve &amp; Forward selected ({selectedTrainingApprovalIds.length})</Button>
        </Stack>
      </Paper>}
      <Paper sx={{ p: 2.5 }}>
        <SectionTitle icon={GraduationCap} title="Approved Training & Adjacent OFF" subtitle="The before/after day is roster OFF, not a leave application. It follows the reporting approval workflow." count={approvedTraining.length} />
        <Alert severity="info" sx={{ mb: 1.5 }}>
          OFF can be requested only after training is finally approved. The approved OFF is written to the duty roster and does not consume a leave balance.
        </Alert>
        <TravelOffManager defaultScope="training" />
        <Box sx={{ display: "none" }}><TableContainer sx={{ border: "1px solid #CBD5E1", borderRadius: 2 }}>
          <Table size="small">
            <TableHead><TableRow sx={{ background: "#F5F3FF" }}>
              <TableCell sx={{ fontWeight: 900 }}>Training</TableCell>
              <TableCell sx={{ fontWeight: 900 }}>Dates</TableCell>
              <TableCell sx={{ fontWeight: 900 }}>Location</TableCell>
              <TableCell sx={{ fontWeight: 900 }}>OFF approval status</TableCell>
              <TableCell sx={{ fontWeight: 900, minWidth: 310 }}>Apply for OFF</TableCell>
            </TableRow></TableHead>
            <TableBody>
              {approvedTraining.map((training) => {
                const request = training.adjacentOffRequest;
                const choice = trainingOffChoices[training.id] || { before: false, after: false };
                const canApply = !request || request.status === "Rejected" || request.status === "Cancelled";
                return <TableRow key={training.id} hover>
                  <TableCell sx={{ fontWeight: 850 }}>{training.trainingName}</TableCell>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>{dayjs(training.startDate).format("DD MMM YYYY")} to {dayjs(training.endDate).format("DD MMM YYYY")}</TableCell>
                  <TableCell>{training.trainingLocation || "Not specified"}</TableCell>
                  <TableCell>{request ? <Stack spacing={.5} alignItems="flex-start"><Chip size="small" color={request.status === "Approved" ? "success" : request.status === "Rejected" ? "error" : "warning"} label={request.status} /><Typography sx={{ fontSize: 10.5, fontWeight: 800 }}>OFF: {[request.adjacentOff?.before && "before", request.adjacentOff?.after && "after"].filter(Boolean).join(" & ")}</Typography></Stack> : <Typography sx={{ color: "#64748B", fontSize: 12 }}>Not applied</Typography>}</TableCell>
                  <TableCell>{canApply && <Stack direction="row" spacing={.7} useFlexGap flexWrap="wrap">
                    <Button size="small" variant={choice.before ? "contained" : "outlined"} onClick={() => setTrainingOffChoices((current) => ({ ...current, [training.id]: { before: !choice.before, after: choice.after } }))}>Before</Button>
                    <Button size="small" variant={choice.after ? "contained" : "outlined"} onClick={() => setTrainingOffChoices((current) => ({ ...current, [training.id]: { before: choice.before, after: !choice.after } }))}>After</Button>
                    <Button size="small" color="success" variant="contained" disabled={!choice.before && !choice.after} onClick={() => requestTrainingOff(training)}>Submit for approval</Button>
                  </Stack>}</TableCell>
                </TableRow>;
              })}
              {!approvedTraining.length && <TableRow><TableCell colSpan={5} align="center" sx={{ py: 4, color: "#94A3B8" }}>No approved training is available for your employee account.</TableCell></TableRow>}
            </TableBody>
          </Table>
        </TableContainer></Box>
        <Box sx={{ mt: 1.5, display: "flex", justifyContent: "flex-end" }}><Button variant="outlined" onClick={() => window.location.assign("/crew/training")}>Open full Training module</Button></Box>
      </Paper>
      </Box>
      </Collapse>

      <Collapse in={activeSection === "pending"} timeout={420} unmountOnExit>
      <Box id="leave-workspace-pending" sx={{ scrollMarginTop: 110 }}>
      <Paper sx={{ p: 2.5 }}>
                <SectionTitle icon={ShieldCheck} title="Pending Leave Workflow" subtitle="SIC sees their shift; reporting officers see mapped subordinates; DIC and administrators retain approval controls." count={pending.length} />
        {(role.isSIC || role.isDeptIC || role.isLeaveAuthority || role.isReportingOfficer || role.isAdmin) && (
          <Stack direction="row" spacing={1} sx={{ mb: 1.5 }} useFlexGap flexWrap="wrap" alignItems="center">
            <Button size="small" variant={workflowView === "table" ? "contained" : "outlined"} onClick={() => setWorkflowView("table")}>Table view</Button>
            <Button size="small" variant={workflowView === "calendar" ? "contained" : "outlined"} startIcon={<CalendarDays size={14} />} onClick={() => setWorkflowView("calendar")}>Leave calendar</Button>
            <Button size="small" variant={workflowView === "tiles" ? "contained" : "outlined"} onClick={() => setWorkflowView("tiles")}>Tile view</Button>
            {workflowView === "table" && (
              <Box sx={{ ml: "auto", display: "flex", gap: .6, p: .4, borderRadius: 2, background: "#EEF2FF" }}>
                <Button size="small" variant={pendingClubbed ? "contained" : "text"} onClick={() => setPendingClubbed(true)} sx={{ textTransform: "none", fontWeight: 900 }}>Clubbed by application</Button>
                <Button size="small" variant={!pendingClubbed ? "contained" : "text"} onClick={() => setPendingClubbed(false)} sx={{ textTransform: "none", fontWeight: 900 }}>Day-wise rows</Button>
              </Box>
            )}
          </Stack>
        )}
        {workflowView === "calendar" && (role.isSIC || role.isDeptIC || role.isLeaveAuthority || role.isReportingOfficer || role.isAdmin)
          ? rosterWorkflowCalendar()
          : workflowView === "tiles"
            ? workflowApplicationTiles()
            : (pendingClubbed ? workflowApplicationsTable() : workflowTable(pending))}
      </Paper>
      </Box>
      </Collapse>

      <Collapse in={activeSection === "completed"} timeout={420} unmountOnExit>
      <Box id="leave-workspace-completed" sx={{ scrollMarginTop: 110 }}>
      <Paper sx={{ p: 2.5 }}>
        <SectionTitle icon={CheckCircle2} title="Completed Leave" subtitle="Approved, rejected, withdrawn, and cancelled applications. Default view starts from yesterday." count={completed.length} />
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.2} alignItems={{ sm: "center" }} sx={{ mb: 1.5 }}>
          <TextField size="small" type="date" label="From date" value={completedFrom} onChange={(event) => setCompletedFrom(event.target.value)} InputLabelProps={{ shrink: true }} />
          <TextField size="small" type="date" label="To date (optional)" value={completedTo} inputProps={{ min: completedFrom || undefined }} onChange={(event) => setCompletedTo(event.target.value)} InputLabelProps={{ shrink: true }} />
          <Button variant="outlined" startIcon={<RefreshCw size={15} />} onClick={refreshCompleted} disabled={working}>Load completed leave</Button>
          <Typography sx={{ fontSize: 11.5, color: "#64748B" }}>{completedTo ? "Showing selected date range" : "Showing from the start date onward"}</Typography>
        </Stack>
        {workflowTable(completed, true)}
      </Paper>
      </Box>
      </Collapse>
      <Dialog open={rejectDialog.open} onClose={() => setRejectDialog((current) => ({ ...current, open: false }))} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 950 }}>Reject leave at current approval stage</DialogTitle>
        <DialogContent>
          <Typography sx={{ mb: 1.5, color: "#64748B", fontSize: 12 }}>
            {rejectDialog.leaves.length} leave record(s) selected. The comment will be recorded with the rejecting officer and timestamp.
          </Typography>
          <TextField autoFocus fullWidth multiline minRows={3} label="Rejection comment (optional)" value={rejectComment} onChange={(event) => setRejectComment(event.target.value)} inputProps={{ maxLength: 1000 }} />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setRejectDialog((current) => ({ ...current, open: false }))}>Cancel</Button>
                    <Button color="error" variant="contained" disabled={!rejectComment.trim()} onClick={confirmReject}>Reject leave</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={approveDialog.open} onClose={() => setApproveDialog((current) => ({ ...current, open: false }))} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 950 }}>Approve leave at current stage</DialogTitle>
        <DialogContent>
          <Typography sx={{ mb: 1.2, color: "#64748B", fontSize: 12 }}>
            {approveDialog.leaves.length} selected date(s). To approve only particular dates, select or expand those dates before opening this dialog.
          </Typography>
          <Stack direction="row" spacing={.6} useFlexGap flexWrap="wrap" sx={{ mb: 1.5 }}>
            {approveDialog.leaves.map((leave) => <Chip key={leave.id} size="small" label={dayjs(leave.date).format("DD MMM YYYY")} />)}
          </Stack>
          <TextField autoFocus required fullWidth multiline minRows={3} label="Approval remarks" value={approveComment} onChange={(event) => setApproveComment(event.target.value)} inputProps={{ maxLength: 1000 }} />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setApproveDialog((current) => ({ ...current, open: false }))}>Cancel</Button>
          <Button color="success" variant="contained" disabled={!approveComment.trim()} onClick={confirmApprove}>Approve selected dates</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={approvedPopupOpen} onClose={() => setApprovedPopupOpen(false)} fullWidth maxWidth="md" PaperProps={{ sx: { maxHeight: "90dvh", borderRadius: 3 } }}>
        <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, borderBottom: "1px solid #E2E8F0" }}>
          <Box><Typography sx={{ fontSize: 18, fontWeight: 950 }}>Approved leave available for cancellation</Typography><Typography sx={{ fontSize: 10.8, color: "#64748B" }}>Only approved leave in your authorised scope is shown.</Typography></Box>
          <Button onClick={() => setApprovedPopupOpen(false)} sx={{ textTransform: "none", fontWeight: 850 }}>Close</Button>
        </DialogTitle>
        <DialogContent sx={{ p: { xs: 1.2, md: 2 }, background: "#F8FAFC" }}>
          {approvedPopupLoading ? <Box sx={{ minHeight: 220, display: "grid", placeItems: "center" }}><CircularProgress /></Box> : <Stack spacing={1.2}>
            {approvedApplications.map((application) => {
              const selected = approvedCancelDates[application.id] || [];
              const allSelected = application.rows.length > 0 && selected.length === application.rows.length;
              return <Paper key={application.id} variant="outlined" sx={{ p: 1.5, borderRadius: 2.5, borderLeft: "5px solid #15803D" }}>
                <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" spacing={1}>
                  <Box><Typography sx={{ fontSize: 13.5, fontWeight: 950 }}>{application.anchor.name} <Typography component="span" sx={{ color: "#64748B", fontSize: 10.5 }}>({application.anchor.employeeId})</Typography></Typography><Typography sx={{ mt: .2, color: "#475569", fontSize: 10.8, fontWeight: 750 }}>{application.anchor.leaveType || "Leave"} · {application.anchor.groupName || "Group not recorded"}</Typography></Box>
                  <Stack direction="row" spacing={.7} useFlexGap flexWrap="wrap">
                    <Button size="small" color="warning" variant="outlined" disabled={!selected.length || working} onClick={() => cancelApprovedSelection(application)}>Cancel selected ({selected.length})</Button>
                    <Button size="small" color="error" variant="contained" disabled={working} onClick={() => cancelApprovedSelection(application, true)}>Cancel whole leave</Button>
                  </Stack>
                </Stack>
                <Stack direction="row" spacing={.6} useFlexGap flexWrap="wrap" sx={{ mt: 1 }}>
                  <FormControlLabel control={<Checkbox size="small" checked={allSelected} indeterminate={selected.length > 0 && !allSelected} onChange={(event) => selectAllApprovedDates(application, event.target.checked)} />} label="All dates" sx={{ mr: .5, "& .MuiFormControlLabel-label": { fontSize: 11, fontWeight: 900 } }} />
                  {application.rows.map((leave) => <FormControlLabel key={leave.id} control={<Checkbox size="small" checked={selected.includes(leave.date)} onChange={(event) => toggleApprovedCancelDate(application.id, leave.date, event.target.checked)} />} label={dayjs(leave.date).format("DD MMM YYYY")} sx={{ m: 0, px: .5, border: "1px solid #D7E3EE", borderRadius: 1.5, background: selected.includes(leave.date) ? "#FEF3C7" : "#FFF", "& .MuiFormControlLabel-label": { fontSize: 10.5, fontWeight: 800 } }} />)}
                </Stack>
              </Paper>;
            })}
            {!approvedApplications.length && <Paper variant="outlined" sx={{ p: 4, textAlign: "center", color: "#64748B" }}>No approved leave is currently available for cancellation in your scope.</Paper>}
          </Stack>}
        </DialogContent>
      </Dialog>

      {/* Apply popup — same minimal flow as the calendar application dialog. */}
      <Dialog open={!embeddedApplication && applyPopupOpen} onClose={() => setApplyPopupOpen(false)} fullWidth maxWidth="lg" PaperProps={{ sx: { maxHeight: "92dvh", borderRadius: 3 } }}>
        <DialogTitle sx={{ px: { xs: 1.5, md: 2.5 }, py: 1.3, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, borderBottom: "1px solid #E2E8F0" }}>
          <Box>
            <Typography sx={{ color: "#0F172A", fontSize: 17, fontWeight: 950 }}>Apply leave</Typography>
            <Typography sx={{ mt: .1, color: "#64748B", fontSize: 10.5 }}>Select the employee and a continuous date range, then load duty.</Typography>
          </Box>
          <Button onClick={() => setApplyPopupOpen(false)} size="small" sx={{ textTransform: "none", fontWeight: 850 }}>Close</Button>
        </DialogTitle>
        <DialogContent sx={{ p: { xs: 1.2, md: 2 }, background: "#F8FAFC" }}>
          {renderApplyForm()}
        </DialogContent>
      </Dialog>

      {/* Tracking popup — compact, popup-only tracking view. */}
      <Dialog open={!embeddedApplication && !embeddedApproval && trackingPopupOpen} onClose={() => setTrackingPopupOpen(false)} fullWidth maxWidth="lg" PaperProps={{ sx: { maxHeight: "92dvh", borderRadius: 3 } }}>
        <DialogTitle sx={{ px: { xs: 1.5, md: 2.5 }, py: 1.3, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, borderBottom: "1px solid #E2E8F0" }}>
          <Box>
            <Typography sx={{ color: "#0F172A", fontSize: 17, fontWeight: 950 }}>Leave tracking</Typography>
            <Typography sx={{ mt: .1, color: "#64748B", fontSize: 10.5 }}>Grouped one-row-per-application view with tile option and date-wise cancellation.</Typography>
          </Box>
          <Button onClick={() => setTrackingPopupOpen(false)} size="small" sx={{ textTransform: "none", fontWeight: 850 }}>Close</Button>
        </DialogTitle>
        <DialogContent sx={{ p: { xs: 1.2, md: 2 }, background: "#F8FAFC" }}>
          {renderTrackingPanel()}
        </DialogContent>
      </Dialog>
      {working && <Box sx={{ position: "fixed", inset: 0, zIndex: 1700, display: "grid", placeItems: "center", background: "rgba(8,16,58,.16)", pointerEvents: "none" }}><CircularProgress /></Box>}
    </Box>
  );
}
