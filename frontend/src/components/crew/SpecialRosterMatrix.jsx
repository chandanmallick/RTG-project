import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Autocomplete,
  Badge,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  FormControlLabel,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  ListItemText,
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
import {
  AlertCircle,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Download,
  MessageCircle,
  ExternalLink,
  GripVertical,
  HelpCircle,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Shield,
  ShieldAlert,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
  Trash2,
  Ban,
  Mail,
  Moon,
  Coffee,
  Umbrella,
  UserCheck,
  UserPlus,
  Users,
  Wand2,
  X,
  Eye,
  LayoutGrid,
} from "lucide-react";
import dayjs from "dayjs";
import api from "../../crewLegacy/api";
import ReplacementSwapModal from "./ReplacementSwapModal";

const SHIFT_CONFIG = {
  Morning: {
    label: "Morning Shift",
    time: "08:30 – 14:30",
    color: "#D97706",
    bg: "#FEF3C7",
    border: "#FDE68A",
    icon: Sunrise,
  },
  Evening: {
    label: "Evening Shift",
    time: "14:30 – 20:30",
    color: "#7C3AED",
    bg: "#EDE9FE",
    border: "#DDD6FE",
    icon: Sunset,
  },
  Night: {
    label: "Night Shift",
    time: "20:30 – 08:30",
    color: "#2563EB",
    bg: "#DBEAFE",
    border: "#BFDBFE",
    icon: Moon,
  },
  General: {
    label: "General / Other",
    time: "09:00 - 17:30",
    color: "#475569",
    bg: "#F1F5F9",
    border: "#E2E8F0",
    icon: Briefcase,
  },
  Off: {
    label: "Available / Rest Pool",
    time: "Off Duty / Rest",
    color: "#059669",
    bg: "#D1FAE5",
    border: "#A7F3D0",
    icon: Coffee,
  },
  Leave: {
    label: "Employees on Leave",
    time: "On Leave",
    color: "#DC2626",
    bg: "#FEE2E2",
    border: "#FECACA",
    icon: Umbrella,
  },
};

// GROUP COLOR SCHEME CONFIGURATION - Specially tailored palettes to distinguish Group types clearly
export const GROUP_COLOR_CONFIG = {
  "Group-1": {
    label: "Group 1",
    tag: "G1",
    accent: "#059669",      // Emerald Green
    cardBg: "#F0FDF4",      // Soft Emerald tint
    borderColor: "#A7F3D0", // Emerald border
    badgeBg: "#DCFCE7",     // Chip background
    badgeText: "#14532D",   // Deep green text
    badgeBorder: "#4ADE80",
    dot: "#10B981",
  },
  "Group-2": {
    label: "Group 2",
    tag: "G2",
    accent: "#2563EB",      // Royal Blue
    cardBg: "#EFF6FF",      // Soft Blue tint
    borderColor: "#BFDBFE", // Blue border
    badgeBg: "#DBEAFE",     // Chip background
    badgeText: "#1E3A8A",   // Deep navy text
    badgeBorder: "#60A5FA",
    dot: "#3B82F6",
  },
  "Group-3": {
    label: "Group 3",
    tag: "G3",
    accent: "#D97706",      // Warm Amber / Golden Orange
    cardBg: "#FFFBEB",      // Soft Amber tint
    borderColor: "#FDE68A", // Amber border
    badgeBg: "#FEF3C7",     // Chip background
    badgeText: "#78350F",   // Deep amber text
    badgeBorder: "#FBBF24",
    dot: "#F59E0B",
  },
  "Group-4": {
    label: "Group 4",
    tag: "G4",
    accent: "#7C3AED",      // Rich Violet / Purple
    cardBg: "#FAF5FF",      // Soft Violet tint
    borderColor: "#DDD6FE", // Violet border
    badgeBg: "#F3E8FF",     // Chip background
    badgeText: "#581C87",   // Deep purple text
    badgeBorder: "#C084FC",
    dot: "#8B5CF6",
  },
  "Group-5": {
    label: "Group 5",
    tag: "G5",
    accent: "#E11D48",      // Crimson / Rose
    cardBg: "#FFF1F2",      // Soft Rose tint
    borderColor: "#FECDD3", // Rose border
    badgeBg: "#FFE4E6",     // Chip background
    badgeText: "#881337",   // Deep rose text
    badgeBorder: "#FB7185",
    dot: "#F43F5E",
  },
  "Group-6": {
    label: "Group 6",
    tag: "G6",
    accent: "#0891B2",      // Cyan / Teal
    cardBg: "#ECFEFF",      // Soft Teal tint
    borderColor: "#A5F3FC", // Cyan border
    badgeBg: "#CFFAFE",     // Chip background
    badgeText: "#164E63",   // Deep cyan text
    badgeBorder: "#22D3EE",
    dot: "#06B6D4",
  },
  "General": {
    label: "General / Other",
    tag: "GEN",
    accent: "#64748B",      // Cool Slate Gray
    cardBg: "#F8FAFC",      // Neutral slate tint
    borderColor: "#E2E8F0", // Slate border
    badgeBg: "#F1F5F9",     // Chip background
    badgeText: "#1E293B",   // Deep slate text
    badgeBorder: "#CBD5E1",
    dot: "#64748B",
  },
};

export function getGroupStyle(groupName) {
  if (!groupName) return GROUP_COLOR_CONFIG["General"];
  const clean = String(groupName).trim();
  if (GROUP_COLOR_CONFIG[clean]) return GROUP_COLOR_CONFIG[clean];

  const lower = clean.toLowerCase();
  if (lower.includes("1") || lower.endsWith(" a") || lower.endsWith("-a")) {
    return GROUP_COLOR_CONFIG["Group-1"];
  }
  if (lower.includes("2") || lower.endsWith(" b") || lower.endsWith("-b")) {
    return GROUP_COLOR_CONFIG["Group-2"];
  }
  if (lower.includes("3") || lower.endsWith(" c") || lower.endsWith("-c")) {
    return GROUP_COLOR_CONFIG["Group-3"];
  }
  if (lower.includes("4") || lower.endsWith(" d") || lower.endsWith("-d")) {
    return GROUP_COLOR_CONFIG["Group-4"];
  }
  if (lower.includes("5") || lower.endsWith(" e") || lower.endsWith("-e")) {
    return GROUP_COLOR_CONFIG["Group-5"];
  }
  if (lower.includes("6") || lower.endsWith(" f") || lower.endsWith("-f")) {
    return GROUP_COLOR_CONFIG["Group-6"];
  }

  // Deterministic fallback based on hash of string
  const paletteList = [
    GROUP_COLOR_CONFIG["Group-1"],
    GROUP_COLOR_CONFIG["Group-2"],
    GROUP_COLOR_CONFIG["Group-3"],
    GROUP_COLOR_CONFIG["Group-4"],
    GROUP_COLOR_CONFIG["Group-5"],
    GROUP_COLOR_CONFIG["Group-6"],
  ];
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash << 5) - hash + clean.charCodeAt(i);
    hash |= 0;
  }
  const idx = Math.abs(hash) % paletteList.length;
  return {
    ...paletteList[idx],
    label: clean,
  };
}

export default function SpecialRosterMatrix({
  eventId = null,
  initialStartDate = null,
  initialEndDate = null,
  onEventChange,
}) {
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState(eventId || "");
  const [startDate, setStartDate] = useState(
    initialStartDate || dayjs().format("YYYY-MM-DD")
  );
  const [endDate, setEndDate] = useState(
    initialEndDate || dayjs().add(6, "day").format("YYYY-MM-DD")
  );

  const [loading, setLoading] = useState(false);
  const [matrixData, setMatrixData] = useState({
    dates: [],
    dayNames: {},
    grid: {},
    replacementRequirements: [],
    departments: [],
  });

  const [selectedGroupFilter, setSelectedGroupFilter] = useState("all");
  const [syncingGoogleSheet, setSyncingGoogleSheet] = useState(false);

  const handleSyncGoogleSheet = async () => {
    setSyncingGoogleSheet(true);
    try {
      const d = dayjs(startDate || new Date());
      const res = await api.post("/google-sheet/sync-month", {
        year: d.year(),
        month: d.month() + 1,
      });
      setNotice({
        severity: "success",
        text: res.data?.message || "Google Sheet updated successfully!",
      });
    } catch (err) {
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Google Sheet sync failed.",
      });
    } finally {
      setSyncingGoogleSheet(false);
    }
  };

  const [exportingExcel, setExportingExcel] = useState(false);

  const handleExportExcel = async () => {
    setExportingExcel(true);
    try {
      const response = await api.get("/special-events/matrix/export-excel", {
        params: {
          startDate,
          endDate,
          eventId: selectedEventId || undefined,
          groupFilter: selectedGroupFilter !== "all" ? selectedGroupFilter : undefined,
        },
        responseType: "blob",
      });
      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Duty_Matrix_${startDate}_to_${endDate}.xlsx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      setNotice({
        severity: "success",
        text: `Excel downloaded successfully for ${startDate} to ${endDate}!`,
      });
    } catch (err) {
      console.error("Failed to export Excel:", err);
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Failed to download Excel file.",
      });
    } finally {
      setExportingExcel(false);
    }
  };

  // Compute active groups present in matrix data for legend and filter
  const presentGroups = useMemo(() => {
    const map = {};
    if (!matrixData.grid) return [];
    Object.values(matrixData.grid).forEach((dayShifts) => {
      Object.values(dayShifts || {}).forEach((list) => {
        (list || []).forEach((person) => {
          const g = (person.groupName && String(person.groupName).trim()) || "General";
          map[g] = (map[g] || 0) + 1;
        });
      });
    });
    return Object.entries(map)
      .map(([name, count]) => ({
        name,
        count,
        style: getGroupStyle(name),
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [matrixData.grid]);

  const [notice, setNotice] = useState(null);
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOverCell, setDragOverCell] = useState(null);

  // Quick Add Person Dialog state
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [addSlot, setAddSlot] = useState({ date: "", shift: "Morning" });
  const [addEmployeeId, setAddEmployeeId] = useState("");
  const [addEmployeeName, setAddEmployeeName] = useState("");
  const [addSelectedDept, setAddSelectedDept] = useState("");
  const [addAvailableDepts, setAddAvailableDepts] = useState([]);
  const [addReason, setAddReason] = useState("");
  const [addSearchQuery, setAddSearchQuery] = useState("");
  const [candidateOptions, setCandidateOptions] = useState([]);
  const [candidateLoading, setCandidateLoading] = useState(false);
  const [addSaving, setAddSaving] = useState(false);

  // Deploy Replacement Dialog state (Connects to existing replacement module & C-OFF database)
  const [deployModalOpen, setDeployModalOpen] = useState(false);
  const [deployCandidate, setDeployCandidate] = useState(null);
  const [deployLeave, setDeployLeave] = useState(null);
  const [deploySlot, setDeploySlot] = useState({ date: "", shift: "Morning" });
  const [deployMode, setDeployMode] = useState("double"); // Default double duty awards C-OFF credit
  const [deployHalfDuty, setDeployHalfDuty] = useState(false);
  const [deployReason, setDeployReason] = useState("");
  const [deploySaving, setDeploySaving] = useState(false);
  const [deployCandidateOptions, setDeployCandidateOptions] = useState([]);
  const [deployCandidateLoading, setDeployCandidateLoading] = useState(false);

  // Temporary Acting SIC Assignment Modal state (for SIC on leave)
  const [sicDialogOpen, setSicDialogOpen] = useState(false);
  const [selectedSicLeave, setSelectedSicLeave] = useState(null);
  const [sicCandidates, setSicCandidates] = useState([]);
  const [sicCandidatesLoading, setSicCandidatesLoading] = useState(false);
  const [selectedSIC, setSelectedSIC] = useState("");
  const [sicScope, setSicScope] = useState("shift");
  const [actingSICShift, setActingSICShift] = useState("Evening");
  const [sicSaving, setSicSaving] = useState(false);

  // Temporary Acting SIC Assignment Modal state for SIC-less shift or after SIC dragged
  const [shiftSicModalOpen, setShiftSicModalOpen] = useState(false);
  const [shiftSicTarget, setShiftSicTarget] = useState({ date: "", shift: "", groupName: "", movedSIC: null });
  const [shiftSicCandidates, setShiftSicCandidates] = useState([]);
  const [shiftSicSelectedEmpId, setShiftSicSelectedEmpId] = useState("");
  const [shiftSicReason, setShiftSicReason] = useState("");
  const [shiftSicSaving, setShiftSicSaving] = useState(false);

  // Replacement Duty Swapping Modal state
  const [swapModalOpen, setSwapModalOpen] = useState(false);
  const [swapInitialAssignment, setSwapInitialAssignment] = useState(null);

  const handleOpenSwapModal = (assignment = null) => {
    setSwapInitialAssignment(assignment);
    setSwapModalOpen(true);
  };

  const openShiftSicModal = (dateStr, shiftKey, candidates = [], movedSIC = null) => {
    let list = Array.isArray(candidates) && candidates.length > 0 ? [...candidates] : [];
    if (list.length === 0) {
      list = (matrixData.grid?.[dateStr]?.[shiftKey] || []).filter((p) => !p.onLeave);
    }

    // Always include any replacement employees on duty in this shift
    const shiftLeaves = (matrixData.grid?.[dateStr]?.["Leave"] || []).filter((l) => {
      const normDuty = (l.assignedDuty || "").toUpperCase();
      const sk = (shiftKey || "").toLowerCase();
      return (
        (sk === "morning" && ["MORNING", "M1", "M2"].includes(normDuty)) ||
        (sk === "evening" && ["EVENING", "E1", "E2"].includes(normDuty)) ||
        (sk === "night" && ["NIGHT", "N1", "N2"].includes(normDuty))
      );
    });

    shiftLeaves.forEach((l) => {
      if ((l.replacementAssigned || l.replacement?.name) && l.replacement?.employeeId) {
        const repId = String(l.replacement.employeeId);
        if (!list.some((c) => String(c.employeeId) === repId)) {
          const rawMatch = (matrixData.grid?.[dateStr]?.[shiftKey] || []).find((p) => String(p.employeeId) === repId);
          list.push({
            employeeId: repId,
            name: l.replacement.name || rawMatch?.name || repId,
            designation: rawMatch?.designation || l.replacement.designation || "Replacement Staff",
            groupName: rawMatch?.groupName || l.replacement.groupName || l.groupName || "",
            isReplacement: true,
          });
        }
      }
    });

    const primaryGroup = list.find((c) => c.groupName)?.groupName || "";
    const existingActing = list.find((c) => c.isActingSIC);
    setShiftSicTarget({ date: dateStr, shift: shiftKey, groupName: primaryGroup, movedSIC });
    setShiftSicCandidates(list);
    setShiftSicSelectedEmpId(existingActing?.employeeId || "");
    setShiftSicReason(
      movedSIC
        ? `Acting SIC assigned because ${movedSIC.name || "regular SIC"} was moved to ${movedSIC.targetShift || "another shift"}`
        : `Acting SIC assigned for ${shiftKey} Shift`
    );
    setShiftSicModalOpen(true);
  };

  const handleSaveShiftActingSic = async () => {
    if (!shiftSicSelectedEmpId) {
      setNotice({ severity: "warning", text: "Please select an employee to assign as Acting SIC." });
      return;
    }
    setShiftSicSaving(true);
    try {
      await api.put("/replacement/duty-switch/acting-sic", {
        date: shiftSicTarget.date,
        shift: shiftSicTarget.shift,
        groupName: shiftSicTarget.groupName,
        movedSICEmployeeId: shiftSicTarget.movedSIC?.employeeId || "",
        actingSICEmployeeId: shiftSicSelectedEmpId,
        reason: shiftSicReason || `Designated Acting SIC for ${shiftSicTarget.shift} Shift`,
      });
      setNotice({
        severity: "success",
        text: `Acting Shift In-Charge assigned successfully for ${shiftSicTarget.shift} on ${dayjs(shiftSicTarget.date).format("DD-MMM-YYYY")}!`,
      });
      setShiftSicModalOpen(false);
      await loadMatrix();
    } catch (err) {
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Failed to assign Acting SIC.",
      });
    } finally {
      setShiftSicSaving(false);
    }
  };

  const handleClearActingSic = async (dateStr, employeeId, shiftKey) => {
    if (!window.confirm("Remove Acting SIC designation for this shift?")) return;
    setLoading(true);
    try {
      await api.put("/replacement/duty-switch/acting-sic", {
        date: dateStr,
        actingSICEmployeeId: employeeId,
        shift: shiftKey,
        clear: true,
      });
      setNotice({
        severity: "success",
        text: "Acting SIC removed successfully.",
      });
      await loadMatrix();
    } catch (err) {
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Failed to remove Acting SIC.",
      });
    } finally {
      setLoading(false);
    }
  };

  const [triggeringMail, setTriggeringMail] = useState(false);

  const handleTriggerDutyMail = async (dateStr, employeeId, employeeName, shiftKey) => {
    setTriggeringMail(true);
    try {
      const res = await api.post("/replacement/trigger-duty-mail", {
        employeeId,
        date: dateStr,
        shift: shiftKey,
      });
      setNotice({
        severity: "success",
        text: res.data?.message || `Duty notification email sent to ${employeeName || employeeId}.`,
      });
    } catch (err) {
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || `Failed to trigger email to ${employeeName || employeeId}.`,
      });
    } finally {
      setTriggeringMail(false);
    }
  };

  const handleTriggerCancellationMail = async (dateStr, employeeId, employeeName, shiftKey, reason) => {
    setTriggeringMail(true);
    try {
      const res = await api.post("/replacement/trigger-cancellation-mail", {
        employeeId,
        date: dateStr,
        shift: shiftKey,
        reason: reason || "Duty assignment revoked by Administrator",
      });
      setNotice({
        severity: "success",
        text: res.data?.message || `Cancellation notification email sent for ${employeeName || employeeId}.`,
      });
    } catch (err) {
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || `Failed to trigger cancellation email for ${employeeName || employeeId}.`,
      });
    } finally {
      setTriggeringMail(false);
    }
  };

  const [onBehalfOptions, setOnBehalfOptions] = useState([]);
  useEffect(() => {
    api.get("/leave/employees")
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : (res.data?.employees || []);
        setOnBehalfOptions(
          list.map((e) => ({
            employeeId: String(e.employeeId || e.userId || "").trim(),
            name: String(e.name || e.employeeId || "").trim(),
            department: String(e.department || "-").trim(),
            designation: String(e.designation || "").trim(),
          })).filter((e) => e.employeeId)
        );
      })
      .catch(() => {});
  }, []);

  const [cancelDenyDialog, setCancelDenyDialog] = useState({
    open: false,
    dateStr: "",
    employeeId: "",
    employeeName: "",
    shiftKey: "",
    onBehalfOf: null,
    reason: "",
    submitting: false,
  });

  const handleOpenCancelDenyDialog = (dateStr, employeeId, employeeName, shiftKey) => {
    setCancelDenyDialog({
      open: true,
      dateStr,
      employeeId,
      employeeName,
      shiftKey,
      onBehalfOf: null,
      reason: "",
      submitting: false,
    });
  };

  const handleConfirmCancelDenyWithRemarks = async () => {
    const trimmed = String(cancelDenyDialog.reason || "").trim();
    if (!trimmed) return;
    setCancelDenyDialog((prev) => ({ ...prev, submitting: true }));
    try {
      await api.put("/replacement/notifications/deny/by-employee", {
        employeeId: cancelDenyDialog.employeeId,
        date: cancelDenyDialog.dateStr,
        reason: trimmed,
        onBehalfOfEmployeeId: cancelDenyDialog.onBehalfOf?.employeeId || "",
      });
      setNotice({
        severity: "success",
        text: `Duty for ${cancelDenyDialog.employeeName || cancelDenyDialog.employeeId} on ${cancelDenyDialog.dateStr} cancelled/denied with remarks. Denial logged & revocation mail sent.`,
      });
      setCancelDenyDialog({ open: false, dateStr: "", employeeId: "", employeeName: "", shiftKey: "", onBehalfOf: null, reason: "", submitting: false });
      await loadMatrix();
    } catch (err) {
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Failed to cancel/deny duty with remarks.",
      });
      setCancelDenyDialog((prev) => ({ ...prev, submitting: false }));
    }
  };

  const [upcomingWaDialog, setUpcomingWaDialog] = useState({
    open: false,
    days: 14,
    loading: false,
    items: [],
    copied: false,
  });

  const loadUpcomingReplacements = async (daysVal = 14) => {
    setUpcomingWaDialog((prev) => ({ ...prev, open: true, days: daysVal, loading: true, copied: false }));
    try {
      const { data } = await api.get("/special-events/upcoming-replacements", { params: { days: daysVal } });
      setUpcomingWaDialog((prev) => ({ ...prev, loading: false, items: data?.items || [] }));
    } catch {
      setUpcomingWaDialog((prev) => ({ ...prev, loading: false, items: [] }));
    }
  };

  const upcomingWhatsAppText = useMemo(() => {
    const items = upcomingWaDialog.items || [];
    if (!items.length) return "No upcoming replacement duties found.";
    const lines = ["*COMPASS - Upcoming Replacement Duties*", ""];
    let lastDate = "";
    items.forEach((it) => {
      if (it.date !== lastDate) {
        if (lastDate) lines.push("");
        lines.push(`*${it.dayLabel}*`);
        lastDate = it.date;
      }
      const grp = it.groupName ? ` [${it.groupName}]` : "";
      const role = it.isActingSIC ? " (Acting SIC)" : "";
      const inPlace = it.inPlaceOf ? ` -> In place of *${it.inPlaceOf}*` : "";
      lines.push(`• *${it.shift}*: *${it.employeeName}*${role}${grp}${inPlace}`);
    });
    return lines.join("\n");
  }, [upcomingWaDialog.items]);

  const [changeDateDialog, setChangeDateDialog] = useState({
    open: false,
    leaveId: "",
    employeeId: "",
    employeeName: "",
    oldDate: "",
    newDate: "",
    newShift: "",
    targetKey: "",
    reason: "",
    submitting: false,
  });

  const [changeDateTargetOptions, setChangeDateTargetOptions] = useState([]);
  useEffect(() => {
    if (!changeDateDialog.open || !changeDateDialog.newDate) {
      setChangeDateTargetOptions([]);
      return;
    }
    let cancelled = false;
    api
      .get("/special-events/daily-assignment/target-slots", {
        params: { date: changeDateDialog.newDate },
      })
      .then((res) => {
        if (!cancelled) {
          setChangeDateTargetOptions(res.data?.slots || []);
        }
      })
      .catch(() => {
        if (!cancelled) setChangeDateTargetOptions([]);
      });
    return () => {
      cancelled = true;
    };
  }, [changeDateDialog.open, changeDateDialog.newDate]);

  const handleOpenChangeDateDialog = (dateStr, employeeId, employeeName, shiftKey, leaveId = "") => {
    setChangeDateDialog({
      open: true,
      leaveId: leaveId ? String(leaveId) : "",
      employeeId: employeeId || "",
      employeeName: employeeName || "",
      oldDate: dateStr || "",
      newDate: dateStr || "",
      newShift: shiftKey || "",
      targetKey: "",
      reason: "",
      submitting: false,
    });
  };

  const handleConfirmChangeDate = async () => {
    if (!changeDateDialog.newDate) return;
    setChangeDateDialog((prev) => ({ ...prev, submitting: true }));
    const pickedTarget = changeDateTargetOptions.find((o) => o.key === changeDateDialog.targetKey) || null;
    try {
      const { data } = await api.post("/special-events/daily-assignment/change-date", {
        leaveId: changeDateDialog.leaveId || undefined,
        employeeId: changeDateDialog.employeeId,
        oldDate: changeDateDialog.oldDate,
        newDate: changeDateDialog.newDate,
        newShift: changeDateDialog.newShift,
        targetLeaveId: pickedTarget?.leaveId || undefined,
        targetEmployeeId: pickedTarget?.employeeId || undefined,
        targetEmployeeName: pickedTarget?.employeeName || undefined,
        targetGroupName: pickedTarget?.groupName || undefined,
        reason: changeDateDialog.reason,
      });
      setNotice({
        severity: "success",
        text: data?.message || `Duty date updated to ${changeDateDialog.newDate} (no rejection logged).`,
      });
      setChangeDateDialog({
        open: false,
        employeeId: "",
        employeeName: "",
        oldDate: "",
        newDate: "",
        newShift: "",
        reason: "",
        submitting: false,
      });
      await loadMatrix();
    } catch (err) {
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Failed to change duty date.",
      });
      setChangeDateDialog((prev) => ({ ...prev, submitting: false }));
    }
  };

  const [deleteDutyDialog, setDeleteDutyDialog] = useState({
    open: false,
    leaveId: "",
    dateStr: "",
    employeeId: "",
    employeeName: "",
    shiftKey: "",
    onBehalfOf: null,
    isAdminRoutineDelete: false,
    permanentNoRecord: false,
    reason: "",
    file: null,
    previewUrl: "",
    submitting: false,
  });

  const handleDeleteDutyAssignment = (dateStr, employeeId, employeeName, shiftKey, leaveId = "") => {
    setDeleteDutyDialog({
      open: true,
      leaveId: leaveId ? String(leaveId) : "",
      dateStr: dateStr || "",
      employeeId: employeeId || "",
      employeeName: employeeName || "",
      shiftKey: shiftKey || "",
      onBehalfOf: null,
      isAdminRoutineDelete: false,
      permanentNoRecord: false,
      reason: "",
      file: null,
      previewUrl: "",
      submitting: false,
    });
  };

  const handleDeleteDutyFileSelect = (file) => {
    if (!file) return;
    if (deleteDutyDialog.previewUrl) {
      URL.revokeObjectURL(deleteDutyDialog.previewUrl);
    }
    const isImage = file.type && file.type.startsWith("image/");
    setDeleteDutyDialog((prev) => ({
      ...prev,
      file,
      previewUrl: isImage ? URL.createObjectURL(file) : "",
    }));
  };

  const handleDeleteDutyPaste = (e) => {
    const items = e.clipboardData?.items || [];
    for (let i = 0; i < items.length; i += 1) {
      const item = items[i];
      if (item.type && item.type.startsWith("image/")) {
        const blob = item.getAsFile();
        if (blob) {
          const ext = blob.type.split("/")[1] || "png";
          const pastedFile = new File([blob], `mail_snapshot_${Date.now()}.${ext}`, { type: blob.type });
          handleDeleteDutyFileSelect(pastedFile);
          e.preventDefault();
          break;
        }
      }
    }
  };

  const handleCloseDeleteDutyDialog = () => {
    if (deleteDutyDialog.submitting) return;
    if (deleteDutyDialog.previewUrl) {
      URL.revokeObjectURL(deleteDutyDialog.previewUrl);
    }
    setDeleteDutyDialog({
      open: false,
      leaveId: "",
      dateStr: "",
      employeeId: "",
      employeeName: "",
      shiftKey: "",
      onBehalfOf: null,
      isAdminRoutineDelete: false,
      permanentNoRecord: false,
      reason: "",
      file: null,
      previewUrl: "",
      submitting: false,
    });
  };

  const handleConfirmDeleteDutyAssignment = async () => {
    setDeleteDutyDialog((prev) => ({ ...prev, submitting: true }));
    try {
      const fd = new FormData();
      fd.append("date", deleteDutyDialog.dateStr);
      fd.append("employeeId", deleteDutyDialog.employeeId);
      fd.append("shift", deleteDutyDialog.shiftKey || "");
      fd.append("reason", String(deleteDutyDialog.reason || "").trim());
      fd.append("onBehalfOfEmployeeId", deleteDutyDialog.isAdminRoutineDelete ? "" : (deleteDutyDialog.onBehalfOf?.employeeId || ""));
      fd.append("isAdminRoutineDelete", deleteDutyDialog.isAdminRoutineDelete ? "true" : "false");
      fd.append("permanentNoRecord", deleteDutyDialog.permanentNoRecord ? "true" : "false");
      if (deleteDutyDialog.file) {
        fd.append("file", deleteDutyDialog.file);
      }
      const validLeaveId =
        deleteDutyDialog.leaveId &&
        deleteDutyDialog.leaveId !== "undefined" &&
        deleteDutyDialog.leaveId !== "null";
      let deleteResp = null;
      if (validLeaveId) {
        try {
          const r = await api.post(`/replacement/assign/${deleteDutyDialog.leaveId}/delete-with-proof`, fd, {
            headers: { "Content-Type": "multipart/form-data" },
          });
          deleteResp = r.data;
        } catch (primaryErr) {
          if (deleteDutyDialog.dateStr && deleteDutyDialog.employeeId) {
            const r = await api.post("/special-events/daily-assignment/delete-with-proof", fd, {
              headers: { "Content-Type": "multipart/form-data" },
            });
            deleteResp = r.data;
          } else {
            throw primaryErr;
          }
        }
      } else {
        const r = await api.post("/special-events/daily-assignment/delete-with-proof", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        deleteResp = r.data;
      }
      setNotice({
        severity: "success",
        text: deleteDutyDialog.permanentNoRecord
          ? `Duty assignment for ${deleteDutyDialog.employeeName || deleteDutyDialog.employeeId} on ${deleteDutyDialog.dateStr} permanently deleted (no record kept).`
          : deleteDutyDialog.isAdminRoutineDelete
          ? `Duty assignment for ${deleteDutyDialog.employeeName || deleteDutyDialog.employeeId} on ${deleteDutyDialog.dateStr} removed (not counted as rejection).`
          : `Duty assignment for ${deleteDutyDialog.employeeName || deleteDutyDialog.employeeId} on ${deleteDutyDialog.dateStr} deleted (Denied by Admin).`,
      });
      if (deleteResp?.threeRejectionAlert) {
        setThreeRejectionAlertModal({
          employeeName: deleteResp.violatorName || deleteResp.releasedEmployeeName || deleteDutyDialog.employeeName || deleteDutyDialog.employeeId,
          employeeId: deleteResp.violatorId || deleteResp.releasedEmployeeId || deleteDutyDialog.employeeId,
          count: deleteResp.cycleRejectionCount || 3,
          items: deleteResp.cycleRejections || [],
          message: deleteResp.alertMessage,
        });
      }
      handleCloseDeleteDutyDialog();
      await loadMatrix();
    } catch (err) {
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Failed to delete duty assignment.",
      });
      setDeleteDutyDialog((prev) => ({ ...prev, submitting: false }));
    }
  };

  // Sequential Allocation from Created Pools & Multi-Department Dialog state
  const [sequentialDialogOpen, setSequentialDialogOpen] = useState(false);
  const [seqStartDate, setSeqStartDate] = useState(startDate);
  const [seqEndDate, setSeqEndDate] = useState(endDate);
  const [seqLeaveScope, setSeqLeaveScope] = useState("mandatory"); // "mandatory" or "all"
  const [sourcePool, setSourcePool] = useState("all_pools");
  const [sourceDepartments, setSourceDepartments] = useState([]);
  const [allocationType, setAllocationType] = useState("leave");
  const [surgePerShift, setSurgePerShift] = useState(1);
  const [seqTargetShifts, setSeqTargetShifts] = useState(["Morning", "Evening", "Night"]);
  const [maxDuties, setMaxDuties] = useState(2);
  const [previewOnly, setPreviewOnly] = useState(true);
  const [seqRunning, setSeqRunning] = useState(false);
  const [seqResults, setSeqResults] = useState(null);
  const [simExcludedIds, setSimExcludedIds] = useState([]);
  const [simSkippedList, setSimSkippedList] = useState([]);
  const [simOverrides, setSimOverrides] = useState({});
  const [swapSourceRow, setSwapSourceRow] = useState(null);
  const [rejectionDetailModal, setRejectionDetailModal] = useState(null);
  const [threeRejectionAlertModal, setThreeRejectionAlertModal] = useState(null);

  // Simulation View States: "calendar" | "members" | "table"
  const [simResultView, setSimResultView] = useState("calendar");
  const [simulatedMatrixPreview, setSimulatedMatrixPreview] = useState(false);
  const [memberFilterGroup, setMemberFilterGroup] = useState("ALL");
  const [memberSearchQuery, setMemberSearchQuery] = useState("");
  const [onlySimulatedMembers, setOnlySimulatedMembers] = useState(false);

  // Extract all team members across the roster grid + simulation allocations
  const allTeamMembers = useMemo(() => {
    const map = new Map();
    if (matrixData?.grid) {
      Object.values(matrixData.grid).forEach((dayShifts) => {
        Object.values(dayShifts || {}).forEach((list) => {
          (list || []).forEach((p) => {
            const eid = String(p.employeeId || "").trim();
            if (eid && !map.has(eid)) {
              map.set(eid, {
                employeeId: eid,
                name: p.name || eid,
                designation: p.designation || "Staff",
                groupName: p.groupName || "General",
              });
            }
          });
        });
      });
    }
    if (seqResults?.allocations) {
      seqResults.allocations.forEach((a) => {
        const eid = String(a.allocatedEmployeeId || "").trim();
        if (eid && !map.has(eid)) {
          map.set(eid, {
            employeeId: eid,
            name: a.allocatedEmployeeName || eid,
            designation: a.allocatedDesignation || "Staff",
            groupName: a.allocatedGroupName || "Pool",
          });
        }
      });
    }
    return Array.from(map.values()).sort((a, b) => {
      const gA = (a.groupName || "").toLowerCase();
      const gB = (b.groupName || "").toLowerCase();
      if (gA !== gB) return gA.localeCompare(gB);
      return (a.name || "").localeCompare(b.name || "");
    });
  }, [matrixData?.grid, seqResults?.allocations]);

  // Lookup member's baseline duty on a date
  const getMemberDutyOnDate = (employeeId, dateStr) => {
    const eid = String(employeeId || "").trim();
    const dayData = matrixData.grid?.[dateStr];
    if (!dayData) return null;

    for (const sh of ["Morning", "Evening", "Night"]) {
      const found = (dayData[sh] || []).find((p) => String(p.employeeId).trim() === eid);
      if (found) {
        return {
          type: "shift",
          shift: sh,
          groupName: found.groupName,
          isSIC: found.isSIC,
          replacementDuty: found.replacementDuty,
        };
      }
    }

    const leaveFound = (dayData["Leave"] || []).find((l) => String(l.employeeId).trim() === eid);
    if (leaveFound) {
      return {
        type: "leave",
        leaveType: leaveFound.leaveType || "Leave",
        groupName: leaveFound.groupName,
      };
    }

    const offFound = (dayData["Off"] || []).find((p) => String(p.employeeId).trim() === eid);
    if (offFound) {
      return {
        type: "off",
        groupName: offFound.groupName,
      };
    }

    const genFound = (dayData["General"] || []).find((p) => String(p.employeeId).trim() === eid);
    if (genFound) {
      return {
        type: "general",
        groupName: genFound.groupName,
      };
    }

    return null;
  };

  // Effective grid with simulation overlay when previewing on full matrix
  const effectiveGrid = useMemo(() => {
    if (!simulatedMatrixPreview || !seqResults?.allocations?.length) {
      return matrixData.grid;
    }
    const cloned = JSON.parse(JSON.stringify(matrixData.grid || {}));

    seqResults.allocations.forEach((alloc) => {
      const dt = alloc.date;
      const sh = alloc.shift;
      if (!cloned[dt]) cloned[dt] = {};
      if (!cloned[dt][sh]) cloned[dt][sh] = [];
      if (!cloned[dt]["Leave"]) cloned[dt]["Leave"] = [];

      const matchingLeave = cloned[dt]["Leave"].find(
        (l) =>
          String(l.employeeId) === String(alloc.absenteeEmployeeId) ||
          (alloc.absenteeName && l.name && l.name.toLowerCase() === alloc.absenteeName.toLowerCase())
      );
      if (matchingLeave) {
        matchingLeave.replacement = {
          employeeId: alloc.allocatedEmployeeId,
          name: alloc.allocatedEmployeeName,
          designation: alloc.allocatedDesignation,
          groupName: alloc.allocatedGroupName,
          isSimulated: true,
        };
        matchingLeave.replacementAssigned = true;
        matchingLeave.isSimulatedReplacement = true;
      } else {
        const alreadyInShift = cloned[dt][sh].some(
          (p) => String(p.employeeId) === String(alloc.allocatedEmployeeId)
        );
        if (!alreadyInShift) {
          cloned[dt][sh].push({
            employeeId: alloc.allocatedEmployeeId,
            name: alloc.allocatedEmployeeName,
            designation: alloc.allocatedDesignation,
            groupName: alloc.allocatedGroupName || "Pool",
            replacementDuty: true,
            isSimulated: true,
            replacementFor: {
              employeeId: alloc.absenteeEmployeeId,
              name: alloc.absenteeName,
            },
            reason: alloc.reason || "Simulated sequential replacement",
          });
        }
      }
    });

    return cloned;
  }, [matrixData.grid, simulatedMatrixPreview, seqResults]);

  const activeGrid = (simulatedMatrixPreview && effectiveGrid) ? effectiveGrid : matrixData.grid;

  // Reusable commit simulation function
  const handleCommitSimulation = async () => {
    if (!seqResults || seqRunning) return;
    setSeqRunning(true);
    try {
      const { data } = await api.post("/special-events/sequential-allocate", {
        startDate: seqStartDate || startDate,
        endDate: seqEndDate || endDate,
        eventId: selectedEventId || undefined,
        sourcePool,
        sourceDepartments,
        targetShifts: seqTargetShifts,
        maxDutiesPerPerson: Number(maxDuties) || 2,
        previewOnly: false,
        allocationType,
        leaveScope: seqLeaveScope,
        surgePerShift: Number(surgePerShift) || 1,
        excludedEmployeeIds: simExcludedIds,
        skippedCandidates: simSkippedList,
        manualOverrides: simOverrides,
      });
      setSeqResults(data);
      if (data.deniedDuties) {
        setDeniedDutiesList(data.deniedDuties);
      }
      setSimulatedMatrixPreview(false);
      setNotice({
        severity: "success",
        text: `Sequential allocation committed! ${data.allocatedCount} duties confirmed.`,
      });
      await loadMatrix();
    } catch (err) {
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Commit failed.",
      });
    } finally {
      setSeqRunning(false);
    }
  };
  const [deniedDutiesList, setDeniedDutiesList] = useState([]);
  const [loadingDenied, setLoadingDenied] = useState(false);

  // Load denied duties when sequential dialog opens or dates change
  useEffect(() => {
    if (!sequentialDialogOpen) return;
    let isMounted = true;
    setLoadingDenied(true);
    api
      .get("/special-events/denied-duties", {
        params: {
          startDate: seqStartDate || startDate,
          endDate: seqEndDate || endDate,
        },
      })
      .then((res) => {
        if (isMounted && res.data?.deniedDuties) {
          setDeniedDutiesList(res.data.deniedDuties);
        }
      })
      .catch(() => { })
      .finally(() => {
        if (isMounted) setLoadingDenied(false);
      });
    return () => {
      isMounted = false;
    };
  }, [sequentialDialogOpen, seqStartDate, seqEndDate, startDate, endDate]);

  // Load events list (filter out past events for manpower management)
  useEffect(() => {
    api
      .get("/special-events")
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : [];
        const todayStr = dayjs().format("YYYY-MM-DD");
        const activeList = list.filter((ev) => !ev.endDate || ev.endDate >= todayStr);
        setEvents(activeList);
        if (eventId && !selectedEventId) {
          setSelectedEventId(eventId);
        }
      })
      .catch(() => { });
  }, [eventId]);

  // Load Matrix Data
  const loadMatrix = async (overrideStart, overrideEnd, overrideEventId) => {
    setLoading(true);
    setNotice(null);
    const s = overrideStart || startDate;
    const e = overrideEnd || endDate;
    const evId = overrideEventId !== undefined ? overrideEventId : selectedEventId;

    try {
      const { data } = await api.get("/special-events/matrix", {
        params: {
          startDate: s,
          endDate: e,
          eventId: evId || undefined,
        },
      });
      setMatrixData(data || { dates: [], dayNames: {}, grid: {}, replacementRequirements: [], departments: [] });
      if (data?.event) {
        if (!overrideStart && data.event.startDate) setStartDate(data.event.startDate);
        if (!overrideEnd && data.event.endDate) setEndDate(data.event.endDate);
      }
    } catch (err) {
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Could not load duty matrix.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let changed = false;
    let s = startDate;
    let e = endDate;
    if (initialStartDate && initialStartDate !== startDate) {
      setStartDate(initialStartDate);
      s = initialStartDate;
      changed = true;
    }
    if (initialEndDate && initialEndDate !== endDate) {
      setEndDate(initialEndDate);
      e = initialEndDate;
      changed = true;
    }
    if (changed) {
      loadMatrix(s, e, selectedEventId);
    }
  }, [initialStartDate, initialEndDate]);

  useEffect(() => {
    loadMatrix();
  }, [selectedEventId]);

  // When event selection changes
  const handleEventSelect = (newEvId) => {
    setSelectedEventId(newEvId);
    onEventChange?.(newEvId);
    const found = events.find((ev) => ev.id === newEvId);
    if (found) {
      setStartDate(found.startDate);
      setEndDate(found.endDate);
      loadMatrix(found.startDate, found.endDate, newEvId);
    } else {
      loadMatrix(startDate, endDate, newEvId);
    }
  };

  // Date Shifts Navigation (Prev / Next 7 days)
  const shiftDates = (days) => {
    const nextStart = dayjs(startDate).add(days, "day").format("YYYY-MM-DD");
    const nextEnd = dayjs(endDate).add(days, "day").format("YYYY-MM-DD");
    setStartDate(nextStart);
    setEndDate(nextEnd);
    loadMatrix(nextStart, nextEnd, selectedEventId);
  };

  // Drag and Drop Handlers
  const handleDragStart = (e, person, sourceDuty, date) => {
    const dragPayload = {
      employeeId: person.employeeId,
      name: person.name,
      designation: person.designation,
      sourceDuty,
      date,
      groupName: person.groupName || "",
      isReplacement: Boolean(person.isReplacement || person.replacementDuty),
      leaveId: person.leaveId || "",
    };
    setDraggedItem(dragPayload);
    e.dataTransfer.setData("text/plain", JSON.stringify(dragPayload));
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e, date, targetShift) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (
      !dragOverCell ||
      dragOverCell.date !== date ||
      dragOverCell.shift !== targetShift
    ) {
      setDragOverCell({ date, shift: targetShift });
    }
  };

  const handleDragLeave = () => {
    setDragOverCell(null);
  };

  const handleDrop = async (e, targetDate, targetShift, targetPerson = null) => {
    e.preventDefault();
    setDragOverCell(null);

    let payload = draggedItem;
    if (!payload) {
      try {
        payload = JSON.parse(e.dataTransfer.getData("text/plain"));
      } catch {
        return;
      }
    }
    if (!payload || !payload.employeeId) return;

    // Cross-date move (e.g., 03-Jan -> 02-Jan or 01-Jan -> 02-Jan): move cleanly via change-date API (no rejection)
    if (payload.date !== targetDate) {
      // If dropped onto an uncovered leave card on another date, open Deploy Replacement modal
      if (targetPerson && targetPerson.onLeave && !targetPerson.replacementAssigned) {
        const leaveRec =
          (matrixData.grid?.[targetDate]?.["Leave"] || []).find(
            (l) => l.employeeId === targetPerson.employeeId
          ) ||
          (matrixData.replacementRequirements || []).find(
            (r) => r.employeeId === targetPerson.employeeId && r.date === targetDate
          ) ||
          targetPerson;
        openDeployReplacementModal(payload, leaveRec, targetDate, targetPerson.assignedDuty || targetShift);
        setDraggedItem(null);
        return;
      }
      setLoading(true);
      try {
        await api.post("/special-events/daily-assignment/change-date", {
          employeeId: payload.employeeId,
          oldDate: payload.date,
          newDate: targetDate,
          newShift: targetShift === "Off" ? "OFF" : targetShift,
          reason: `Moved via Drag & Drop from ${payload.date} (${payload.sourceDuty}) to ${targetDate} (${targetShift})`,
        });
        setNotice({
          severity: "success",
          text: `Moved ${payload.name} from ${payload.date} (${payload.sourceDuty}) to ${targetDate} (${targetShift}).`,
        });
        await loadMatrix();
      } catch (err) {
        setNotice({
          severity: "error",
          text: err.response?.data?.detail || `Could not move ${payload.name} from ${payload.date} to ${targetDate}.`,
        });
      } finally {
        setLoading(false);
        setDraggedItem(null);
      }
      return;
    }

    // Same shift check
    if (payload.sourceDuty === targetShift && !targetPerson) {
      return;
    }

    // Dropping onto an employee who is on Leave -> Deploy as Replacement!
    if (targetPerson && targetPerson.onLeave) {
      const leaveRec =
        (matrixData.grid?.[targetDate]?.["Leave"] || []).find(
          (l) => l.employeeId === targetPerson.employeeId
        ) ||
        (matrixData.replacementRequirements || []).find(
          (r) => r.employeeId === targetPerson.employeeId && r.date === targetDate
        ) ||
        targetPerson;
      openDeployReplacementModal(payload, leaveRec, targetDate, targetPerson.assignedDuty || targetShift);
      return;
    }

    // Dropping directly into Leave row (empty space)
    if (targetShift === "Leave") {
      setNotice({
        severity: "info",
        text: "To deploy a replacement for an employee on leave, drop candidate directly onto the 'Replacement Place' slot in the shift or onto the employee on leave.",
      });
      return;
    }

    // Dropping onto another person on the same date = Mutual Shift Exchange!
    if (targetPerson && targetPerson.employeeId !== payload.employeeId) {
      setLoading(true);
      try {
        await api.put("/replacement/duty-switch/exchange", {
          date: targetDate,
          firstEmployeeId: payload.employeeId,
          secondEmployeeId: targetPerson.employeeId,
          reason: `Mutual shift swap via Drag & Drop Matrix (${payload.sourceDuty} ⇄ ${targetShift})`,
        });
        setNotice({
          severity: "success",
          text: `Successfully exchanged duties between ${payload.name} (${payload.sourceDuty}) and ${targetPerson.name} (${targetShift})!`,
        });
        await loadMatrix();
      } catch (err) {
        setNotice({
          severity: "error",
          text: err.response?.data?.detail || "Could not execute duty exchange.",
        });
      } finally {
        setLoading(false);
        setDraggedItem(null);
      }
      return;
    }

    // Regular Drag & Drop between shifts on the same day
    const isPayloadSIC = Boolean(payload.isSIC || payload.isActingSIC);
    const sourceShift = payload.sourceDuty;

    setLoading(true);
    try {
      await api.put("/replacement/duty-switch", {
        date: targetDate,
        employeeId: payload.employeeId,
        assignedDuty: targetShift === "Off" ? "OFF" : targetShift,
        reason: `Drag & drop matrix rearrangement from ${payload.sourceDuty} to ${targetShift}`,
      });
      setNotice({
        severity: "success",
        text: `Moved ${payload.name} to ${targetShift} on ${targetDate}. Reflected in exchange module!`,
      });
      await loadMatrix();

      // If SIC itself was dragged to another shift, offer to assign Acting SIC to previous shift
      if (isPayloadSIC && sourceShift !== targetShift) {
        const remainingInPrevShift = (matrixData.grid?.[targetDate]?.[sourceShift] || []).filter(
          (p) => p.employeeId !== payload.employeeId && !p.onLeave
        );
        openShiftSicModal(targetDate, sourceShift, remainingInPrevShift, { ...payload, targetShift });
      }
    } catch (err) {
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Could not rearrange duty shift.",
      });
    } finally {
      setLoading(false);
      setDraggedItem(null);
    }
  };

  const handleSetOff = async (dateStr, person, currentShift) => {
    if (!person?.employeeId) return;
    if (!window.confirm(`Give OFF to ${person.name || person.employeeId} on ${dayjs(dateStr).format("DD-MMM-YYYY")} and remove ${currentShift} duty?`)) return;
    setLoading(true);
    try {
      await api.put("/replacement/duty-switch", {
        date: dateStr,
        employeeId: person.employeeId,
        assignedDuty: "OFF",
        reason: `Set OFF / removed ${currentShift} duty via Special Roster Matrix`,
      });
      setNotice({
        severity: "success",
        text: `${person.name || person.employeeId} set to OFF on ${dayjs(dateStr).format("DD-MMM-YYYY")}.`,
      });
      await loadMatrix();
    } catch (err) {
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Failed to set employee OFF.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRestoreDuty = async (dateStr, person) => {
    if (!person?.employeeId || !person?.previousDuty) return;
    if (!window.confirm(`Restore ${person.name || person.employeeId} back to ${person.previousDuty} on ${dayjs(dateStr).format("DD-MMM-YYYY")}?`)) return;
    setLoading(true);
    try {
      await api.put("/replacement/duty-switch", {
        date: dateStr,
        employeeId: person.employeeId,
        assignedDuty: person.previousDuty,
        groupName: person.previousGroup || person.groupName || undefined,
        reason: `Restored previous duty (${person.previousDuty}) from OFF via Special Roster Matrix`,
      });
      setNotice({
        severity: "success",
        text: `Restored ${person.name || person.employeeId} to ${person.previousDuty} on ${dayjs(dateStr).format("DD-MMM-YYYY")}.`,
      });
      await loadMatrix();
    } catch (err) {
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Failed to restore previous duty.",
      });
    } finally {
      setLoading(false);
    }
  };

  // Open Deploy Replacement Modal
  const openDeployReplacementModal = async (candidate, leaveItem, dateStr, shiftKey) => {
    setDeployCandidate(candidate || null);
    setDeployLeave(leaveItem || null);
    setDeploySlot({ date: dateStr, shift: shiftKey });

    // USER REQUIREMENT: C-OFF generation logic to be there if off day replacement or general shift or added pool
    const isFromGeneral = candidate && (
      candidate.sourceDuty === "General" ||
      candidate.assignedDuty === "General" ||
      String(candidate.groupName || "").toLowerCase() === "general"
    );
    const isFromOff = candidate && (
      candidate.sourceDuty === "Off" ||
      candidate.assignedDuty === "Off" ||
      String(candidate.sourceDuty || "").toLowerCase().includes("off") ||
      String(candidate.sourceDuty || "").toLowerCase().includes("rest")
    );
    const calculatedMode = (!candidate || isFromGeneral || isFromOff) ? "double" : "normal";
    setDeployMode(calculatedMode);
    setDeployHalfDuty(false);
    setDeployReason(
      candidate
        ? `Replacement deployed for ${leaveItem?.name || "leave"} (${shiftKey}) via Drag & Drop Special Roster (${calculatedMode === "double" ? "Off-Day / Double Duty (Awards C-OFF in DB)" : "Single Duty Reassignment"})`
        : `Replacement deployed for ${leaveItem?.name || "leave"} (${shiftKey})`
    );
    setDeployModalOpen(true);

    // Load available candidates for date
    setDeployCandidateLoading(true);
    try {
      const { data } = await api.get("/special-events/candidates", {
        params: { date: dateStr },
      });
      setDeployCandidateOptions(data?.candidates || []);
    } catch {
      setDeployCandidateOptions([]);
    } finally {
      setDeployCandidateLoading(false);
    }
  };

  // Submit Deploy Replacement to Existing Replacement Feature & Database
  const handleDeploySubmit = async () => {
    if (!deployCandidate || !deployCandidate.employeeId) {
      setNotice({ severity: "error", text: "Please select a replacement candidate." });
      return;
    }
    const leaveId = deployLeave?.leaveId || deployLeave?._id || deployLeave?.id;
    if (!leaveId) {
      setNotice({ severity: "error", text: "Leave request identifier not found." });
      return;
    }

    setDeploySaving(true);
    try {
      await api.put(`/replacement/assign/${leaveId}`, {
        replacementEmployeeId: deployCandidate.employeeId,
        date: deploySlot.date,
        mode: deployMode,
        halfDuty: deployHalfDuty,
        assignedDuty: deploySlot.shift,
        overrideCategory: true,
        reason: deployReason || `Replacement duty for ${deployLeave.name} (${deploySlot.shift})`,
        autoApprove: true,
      });

      // If this was a Single Duty Reassignment ("normal") dragged from ANOTHER date's shift,
      // clear/remove the source date so the person is MOVED instead of duplicated across both dates!
      const srcDate = String(deployCandidate.date || "").trim();
      const srcShift = String(deployCandidate.sourceDuty || "").trim();
      const isShiftSource = ["Morning", "Evening", "Night"].includes(srcShift);
      let movedFromMsg = "";
      if (deployMode === "normal" && srcDate && srcDate !== deploySlot.date && isShiftSource) {
        try {
          if (deployCandidate.isReplacement && deployCandidate.leaveId) {
            const fd = new FormData();
            fd.append("date", srcDate);
            fd.append("employeeId", deployCandidate.employeeId);
            fd.append("shift", srcShift);
            fd.append("reason", `Moved replacement duty to ${deploySlot.date} (${deploySlot.shift})`);
            fd.append("isAdminRoutineDelete", "true");
            fd.append("permanentNoRecord", "true");
            await api.post(`/replacement/assign/${deployCandidate.leaveId}/delete-with-proof`, fd, {
              headers: { "Content-Type": "multipart/form-data" },
            });
          } else {
            await api.put("/replacement/duty-switch", {
              date: srcDate,
              employeeId: deployCandidate.employeeId,
              assignedDuty: "OFF",
              reason: `Reassigned to replacement duty for ${deployLeave.name} on ${deploySlot.date} (${deploySlot.shift})`,
            });
          }
          movedFromMsg = ` Cleared ${srcDate} (${srcShift} → OFF).`;
        } catch (clearErr) {
          console.error("Failed to clear source date after replacement move:", clearErr);
          movedFromMsg = ` Warning: Could not auto-clear ${srcDate} (${clearErr.response?.data?.detail || clearErr.message}).`;
        }
      }

      setNotice({
        severity: movedFromMsg.includes("Warning:") ? "warning" : "success",
        text: `Successfully deployed ${deployCandidate.name || deployCandidate.employeeId} as replacement for ${deployLeave.name} on ${deploySlot.date}.${movedFromMsg}`,
      });
      setDeployModalOpen(false);
      await loadMatrix();
      if (deployLeave?.isSIC) {
        openAssignSicDialog(deployLeave);
      }
    } catch (err) {
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Failed to deploy replacement.",
      });
    } finally {
      setDeploySaving(false);
    }
  };

  // Open Assign Acting SIC Modal (for SIC on leave)
  const openAssignSicDialog = async (leaveItem, scope = "shift") => {
    setSelectedSicLeave(leaveItem);
    setSicScope(scope);
    setActingSICShift(leaveItem?.actingSIC?.shift || leaveItem?.assignedDuty || "Evening");
    setSelectedSIC(leaveItem?.actingSIC?.employeeId || "");
    setSicDialogOpen(true);
    setSicCandidatesLoading(true);
    try {
      const leaveId = leaveItem?.leaveId || leaveItem?.id || leaveItem?._id;
      if (!leaveId) return;
      const res = await api.get(`/replacement/sic-candidates/${leaveId}`, { params: { scope } });
      const list = Array.isArray(res.data) ? res.data : [];
      setSicCandidates(list);
    } catch (err) {
      setNotice({ severity: "error", text: err.response?.data?.detail || "Failed to load SIC candidates." });
      setSicCandidates([]);
    } finally {
      setSicCandidatesLoading(false);
    }
  };

  // Submit Acting SIC assignment
  const handleSaveActingSIC = async () => {
    const leaveId = selectedSicLeave?.leaveId || selectedSicLeave?.id || selectedSicLeave?._id;
    if (!leaveId || !selectedSIC) {
      setNotice({ severity: "warning", text: "Please select an acting SIC candidate." });
      return;
    }
    setSicSaving(true);
    try {
      await api.put(`/replacement/assign-sic/${leaveId}`, {
        sicEmployeeId: selectedSIC,
        scope: sicScope,
        actingSICShift,
        source: "Special Event Matrix Drag & Drop SIC assignment",
      });
      setNotice({
        severity: "success",
        text: `Acting Shift In-Charge assigned successfully to ${selectedSIC}.`,
      });
      setSicDialogOpen(false);
      await loadMatrix();
    } catch (err) {
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Failed to assign acting SIC.",
      });
    } finally {
      setSicSaving(false);
    }
  };

  // Release / Remove an existing replacement assignment via Deny by Admin dialog
  const handleReleaseReplacement = (leaveId, empName, dateStr, empId, shiftKey = "Replacement") => {
    handleDeleteDutyAssignment(dateStr, empId, empName, shiftKey, leaveId);
  };

  // Handle drop directly on a Replacement Place Slot
  const handleDropOnReplacement = (e, leaveReq, dateStr, shiftKey) => {
    let payload = draggedItem;
    if (!payload) {
      try {
        payload = JSON.parse(e.dataTransfer.getData("text/plain"));
      } catch {
        return;
      }
    }
    if (!payload || !payload.employeeId) return;
    openDeployReplacementModal(payload, leaveReq, dateStr, shiftKey);
  };

  // Open Quick Add Dialog
  const openAddPersonDialog = async (date, shift) => {
    setAddSlot({ date, shift });
    setAddEmployeeId("");
    setAddEmployeeName("");
    setAddSelectedDept("");
    setAddReason(`Special roster assignment: ${shift}`);
    setAddDialogOpen(true);
    setCandidateLoading(true);
    try {
      const { data } = await api.get("/special-events/candidates", {
        params: { date },
      });
      setCandidateOptions(data?.candidates || []);
      setAddAvailableDepts(data?.departments || []);
    } catch {
      setCandidateOptions([]);
      setAddAvailableDepts([]);
    } finally {
      setCandidateLoading(false);
    }
  };

  const handleDeptFilterChange = async (dept) => {
    setAddSelectedDept(dept);
    setCandidateLoading(true);
    try {
      const { data } = await api.get("/special-events/candidates", {
        params: { date: addSlot.date, department: dept || undefined },
      });
      setCandidateOptions(data?.candidates || []);
    } catch {
      setCandidateOptions([]);
    } finally {
      setCandidateLoading(false);
    }
  };

  // Submit Quick Add Person / Deploy Candidate to Shift
  const handleAddPersonSubmit = async (overrideId, overrideName) => {
    const targetId = overrideId || addEmployeeId;
    const targetName = overrideName || addEmployeeName || targetId;
    if (!targetId) return;
    setAddSaving(true);
    try {
      await api.put("/replacement/duty-switch/additional-manpower", {
        date: addSlot.date,
        employeeId: targetId,
        assignedDuty: addSlot.shift,
        reason: addReason || `Added to ${addSlot.shift} via candidate dashboard`,
        eventId: selectedEventId || undefined,
        mode: "double",
      });
      setNotice({
        severity: "success",
        text: `Successfully added ${targetName} to ${addSlot.shift} on ${addSlot.date}!`,
      });
      setAddDialogOpen(false);
      await loadMatrix();
    } catch (err) {
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Failed to add person to shift.",
      });
    } finally {
      setAddSaving(false);
    }
  };

  // Run Sequential Allocation from Created Pools & Multi-Department
  const handleRunSequentialAllocation = async (customExcluded = null, customOverrides = null, customSkipped = null) => {
    if (sourcePool === "departments" && (!sourceDepartments || sourceDepartments.length === 0)) {
      setNotice({
        severity: "error",
        text: "Please select at least one source department when using Department Manpower Pools.",
      });
      return;
    }
    const useExcluded = Array.isArray(customExcluded) ? customExcluded : simExcludedIds;
    const useOverrides = customOverrides && typeof customOverrides === "object" ? customOverrides : simOverrides;
    const useSkipped = Array.isArray(customSkipped) ? customSkipped : simSkippedList;
    setSeqRunning(true);
    setSeqResults(null);
    try {
      const { data } = await api.post("/special-events/sequential-allocate", {
        startDate: seqStartDate || startDate,
        endDate: seqEndDate || endDate,
        eventId: selectedEventId || undefined,
        sourcePool,
        sourceDepartments,
        targetShifts: seqTargetShifts,
        maxDutiesPerPerson: Number(maxDuties) || 2,
        previewOnly: Boolean(previewOnly),
        allocationType,
        leaveScope: seqLeaveScope,
        surgePerShift: Number(surgePerShift) || 1,
        excludedEmployeeIds: useExcluded,
        skippedCandidates: useSkipped,
        manualOverrides: useOverrides,
      });
      setSeqResults(data);
      if (data.deniedDuties) {
        setDeniedDutiesList(data.deniedDuties);
      }
      if (!previewOnly) {
        const poolLabel = data.sourcePool === "departments"
          ? (data.sourceDepartments?.length ? data.sourceDepartments.join(", ") : "Selected Departments")
          : data.sourcePool;
        setNotice({
          severity: "success",
          text: `Sequential allocation committed! ${data.allocatedCount} duties filled from ${poolLabel}.`,
        });
        await loadMatrix();
      }
    } catch (err) {
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Sequential allocation failed.",
      });
    } finally {
      setSeqRunning(false);
    }
  };

  // Commit or Accept Special Duty Roster for the event
  const handleCommitEventRoster = async () => {
    if (!selectedEventId) {
      setNotice({ severity: "warning", text: "Please select an event from the dropdown to accept and commit its special roster." });
      return;
    }
    const isCurrentlyCommitted = Boolean(matrixData.event?.rosterCommitted);
    const actionLabel = isCurrentlyCommitted ? "reopen for draft edits" : "accept and commit";
    const confirmed = window.confirm(
      `Do you want to ${actionLabel} the special duty roster for "${matrixData.event?.title || "this event"}"?`
    );
    if (!confirmed) return;

    try {
      const { data } = await api.put(`/special-events/${selectedEventId}/commit-roster`, {
        commit: !isCurrentlyCommitted,
      });
      setNotice({ severity: "success", text: data.message });
      await loadMatrix();
      window.dispatchEvent(new Event("crew-special-events-changed"));
    } catch (err) {
      setNotice({ severity: "error", text: err.response?.data?.detail || "Could not update roster commit status." });
    }
  };

  // Uncovered requirements count
  const uncoveredCount = useMemo(() => {
    return (matrixData.replacementRequirements || []).filter(
      (r) => r.status === "Uncovered"
    ).length;
  }, [matrixData]);

  // Render individual person card
  const renderPersonCard = (person, dateStr, shiftKey) => {
    const personGroup = (person.groupName && String(person.groupName).trim()) || "General";
    const grp = getGroupStyle(personGroup);
    const isGroupMatch = selectedGroupFilter === "all" || selectedGroupFilter === personGroup;
    const isCurrentDrag =
      draggedItem &&
      draggedItem.employeeId === person.employeeId &&
      draggedItem.date === dateStr;

    return (
      <Paper
        key={`person-${person.employeeId}-${dateStr}`}
        draggable={!person.onLeave}
        onDragStart={(e) =>
          handleDragStart(e, person, shiftKey, dateStr)
        }
        onDragOver={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onDrop={(e) => {
          e.stopPropagation();
          handleDrop(e, dateStr, shiftKey, person);
        }}
        elevation={0}
        sx={{
          p: 0.55,
          mb: 0.35,
          borderRadius: 1.5,
          border: "1px solid",
          borderColor: person.isSimulated
            ? "#8B5CF6"
            : person.onLeave
              ? "#FCA5A5"
              : person.replacementDuty
                ? "#86EFAC"
                : (grp.borderColor || "#CBD5E1"),
          borderLeft: `4px solid ${person.isSimulated ? "#7C3AED" : (person.onLeave ? "#DC2626" : grp.accent)}`,
          bgcolor: person.isSimulated
            ? "#FAF5FF"
            : person.onLeave
              ? "#FEF2F2"
              : person.replacementDuty
                ? "#F0FDF4"
                : (grp.cardBg || "#FFFFFF"),
          cursor: person.onLeave ? "default" : "grab",
          opacity: isCurrentDrag ? 0.35 : (!isGroupMatch ? 0.22 : 1),
          transform: !isGroupMatch ? "none" : (selectedGroupFilter !== "all" ? "scale(1.02)" : "none"),
          boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
          transition: "all 0.15s ease",
          "&:hover": {
            transform: person.onLeave ? "none" : "translateY(-1px)",
            borderColor: grp.accent,
          },
        }}
      >
        <Stack direction="row" alignItems="center" spacing={0.4}>
          {!person.onLeave && (
            <GripVertical
              size={11}
              color={grp.accent}
              style={{ flexShrink: 0 }}
            />
          )}
          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
            {/* Name & Compact Group / SIC Tag (No designation shown per user request) */}
            <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={0.4}>
              <Typography
                fontSize={11}
                fontWeight={person.isSIC || person.isActingSIC ? 950 : 800}
                color={person.onLeave ? "#991B1B" : "#0F172A"}
                sx={{ lineHeight: 1.15 }}
                noWrap
              >
                {person.name}
              </Typography>
              <Stack direction="row" spacing={0.3} alignItems="center">
                {person.isSimulated && (
                  <Chip
                    size="small"
                    label="⚡ Simulated"
                    sx={{
                      height: 15,
                      fontSize: "0.58rem",
                      fontWeight: 950,
                      bgcolor: "#EDE9FE",
                      color: "#6D28D9",
                      border: "1px solid #C4B5FD",
                      px: 0.1,
                      "& .MuiChip-label": { px: 0.4 },
                    }}
                  />
                )}
                {person.isSIC && (
                  <Chip
                    size="small"
                    label="SIC"
                    sx={{
                      height: 15,
                      fontSize: "0.58rem",
                      fontWeight: 950,
                      bgcolor: "#DBEAFE",
                      color: "#1E40AF",
                      px: 0.1,
                      "& .MuiChip-label": { px: 0.4 },
                    }}
                  />
                )}
                {person.isActingSIC && (
                  <Tooltip title="Designated Acting SIC. Click to change or remove.">
                    <Chip
                      size="small"
                      label="Acting SIC"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleClearActingSic(dateStr, person.employeeId, shiftKey);
                      }}
                      onDelete={(e) => {
                        e.stopPropagation();
                        handleClearActingSic(dateStr, person.employeeId, shiftKey);
                      }}
                      sx={{
                        height: 15,
                        fontSize: "0.58rem",
                        fontWeight: 950,
                        bgcolor: "#FEF3C7",
                        color: "#92400E",
                        border: "1px solid #FCD34D",
                        cursor: "pointer",
                        px: 0.1,
                        "& .MuiChip-label": { px: 0.4 },
                        "& .MuiChip-deleteIcon": { fontSize: 10, color: "#92400E", ml: -0.2, mr: 0.1 },
                      }}
                    />
                  </Tooltip>
                )}
                {!person.isSIC && !person.isActingSIC && !person.onLeave && (
                  <Tooltip title="Assign as Acting SIC for this shift">
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        openShiftSicModal(dateStr, shiftKey, [person], null);
                      }}
                      sx={{
                        p: 0.1,
                        color: "#94A3B8",
                        "&:hover": { color: "#D97706", bgcolor: "#FEF3C7" },
                      }}
                    >
                      <Shield size={11} />
                    </IconButton>
                  </Tooltip>
                )}
                <Tooltip title={`Swap replacement duty of ${person.name} with another`}>
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenSwapModal({
                        date: dateStr,
                        shift: shiftKey,
                        groupName: person.groupName,
                        replacementEmployeeId: person.employeeId,
                        replacementEmployeeName: person.name,
                        replacementDesignation: person.designation,
                        absenteeId: person.replacementFor?.employeeId,
                        absenteeName: person.replacementFor?.name,
                        absenceType: "Duty Replacement",
                        isSIC: Boolean(person.isSIC),
                      });
                    }}
                    sx={{
                      p: 0.15,
                      color: "#4338CA",
                      bgcolor: "#EEF2FF",
                      border: "1px solid #C7D2FE",
                      borderRadius: 1,
                      "&:hover": { bgcolor: "#E0E7FF" },
                    }}
                  >
                    <ArrowLeftRight size={10} />
                  </IconButton>
                </Tooltip>
                {!person.onLeave && shiftKey !== "Off" && (
                  <Tooltip title={`Give OFF / Remove ${person.name} from ${shiftKey} shift`}>
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSetOff(dateStr, person, shiftKey);
                      }}
                      sx={{
                        p: 0.15,
                        color: "#B45309",
                        bgcolor: "#FFFBEB",
                        border: "1px solid #FDE68A",
                        borderRadius: 1,
                        "&:hover": { bgcolor: "#FEF3C7" },
                      }}
                    >
                      <Coffee size={10} />
                    </IconButton>
                  </Tooltip>
                )}
                {!person.onLeave && shiftKey === "Off" && person.previousDuty && person.previousDuty.toUpperCase() !== "OFF" && (
                  <Tooltip title={`Restore ${person.name} back to ${person.previousDuty}`}>
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRestoreDuty(dateStr, person);
                      }}
                      sx={{
                        p: 0.15,
                        color: "#047857",
                        bgcolor: "#ECFDF5",
                        border: "1px solid #A7F3D0",
                        borderRadius: 1,
                        "&:hover": { bgcolor: "#D1FAE5" },
                      }}
                    >
                      <RotateCcw size={10} />
                    </IconButton>
                  </Tooltip>
                )}
                {!person.onLeave && !person.replacementDuty && !person.additionalManpower && (person.hasDutySwitch || person.isActingSIC) && (
                  <Tooltip title={`Revert / delete ${person.name}'s switched duty`}>
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteDutyAssignment(dateStr, person.employeeId, person.name, shiftKey);
                      }}
                      sx={{
                        p: 0.15,
                        color: "#DC2626",
                        bgcolor: "#FEE2E2",
                        border: "1px solid #FCA5A5",
                        borderRadius: 1,
                        "&:hover": { bgcolor: "#FECACA", color: "#991B1B" },
                      }}
                    >
                      <Trash2 size={10} />
                    </IconButton>
                  </Tooltip>
                )}
                <Tooltip title={`Group: ${personGroup}`}>
                  <Chip
                    size="small"
                    label={grp.tag || personGroup}
                    sx={{
                      height: 15,
                      fontSize: "0.58rem",
                      fontWeight: 850,
                      bgcolor: grp.badgeBg,
                      color: grp.badgeText,
                      border: `1px solid ${grp.badgeBorder}`,
                      borderRadius: "3px",
                      flexShrink: 0,
                      px: 0.1,
                      "& .MuiChip-label": { px: 0.4 },
                    }}
                  />
                </Tooltip>
              </Stack>
            </Stack>

            {/* If marked as replacement duty or additional manpower, show chip with delete option! */}
            {(person.replacementDuty || person.additionalManpower) && (
              <Stack direction="row" spacing={0.4} alignItems="center" sx={{ mt: 0.2 }}>
                <Chip
                  size="small"
                  label={person.additionalManpower && !person.replacementDuty ? "Surge Staff" : "Replacement"}
                  onDelete={(e) => {
                    e.stopPropagation();
                    handleDeleteDutyAssignment(dateStr, person.employeeId, person.name, shiftKey);
                  }}
                  sx={{
                    height: 16,
                    fontSize: "0.58rem",
                    fontWeight: 950,
                    bgcolor: "#DCFCE7",
                    color: "#166534",
                    border: "1px solid #86EFAC",
                    animation: "replacementBlink 1.4s ease-in-out infinite",
                    "& .MuiChip-label": { px: 0.4 },
                    "& .MuiChip-deleteIcon": { fontSize: 11, color: "#DC2626", ml: -0.2, mr: 0.1 },
                    "@keyframes replacementBlink": {
                      "0%, 100%": { opacity: 1, backgroundColor: "#DCFCE7", boxShadow: "0 0 6px rgba(34, 197, 94, 0.5)" },
                      "50%": { opacity: 0.4, backgroundColor: "#F0FDF4", boxShadow: "none" },
                    },
                  }}
                />
                <Tooltip title={`Trigger / Resend Duty Notification Email to ${person.name}`}>
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTriggerDutyMail(dateStr, person.employeeId, person.name, shiftKey);
                    }}
                    sx={{
                      p: 0.15,
                      color: "#2563EB",
                      bgcolor: "#EFF6FF",
                      border: "1px solid #BFDBFE",
                      borderRadius: 1,
                      "&:hover": { bgcolor: "#DBEAFE", color: "#1D4ED8" },
                    }}
                  >
                    <Mail size={10} />
                  </IconButton>
                </Tooltip>
                <Tooltip title={`Change duty date for ${person.name} (No rejection logged)`}>
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenChangeDateDialog(dateStr, person.employeeId, person.name, shiftKey);
                    }}
                    sx={{
                      p: 0.15,
                      color: "#0F766E",
                      bgcolor: "#F0FDFA",
                      border: "1px solid #99F6E4",
                      borderRadius: 1,
                      "&:hover": { bgcolor: "#CCFBF1", color: "#115E59" },
                    }}
                  >
                    <Calendar size={10} />
                  </IconButton>
                </Tooltip>
                <Tooltip title={`Admin Cancel / Deny duty with remarks for ${person.name}`}>
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenCancelDenyDialog(dateStr, person.employeeId, person.name, shiftKey);
                    }}
                    sx={{
                      p: 0.15,
                      color: "#B45309",
                      bgcolor: "#FEF3C7",
                      border: "1px solid #FCD34D",
                      borderRadius: 1,
                      "&:hover": { bgcolor: "#FDE68A", color: "#92400E" },
                    }}
                  >
                    <Ban size={10} />
                  </IconButton>
                </Tooltip>
                <Tooltip title={`Remove / delete this duty assignment for ${person.name}`}>
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteDutyAssignment(dateStr, person.employeeId, person.name, shiftKey);
                    }}
                    sx={{
                      p: 0.15,
                      color: "#DC2626",
                      bgcolor: "#FEE2E2",
                      border: "1px solid #FCA5A5",
                      borderRadius: 1,
                      "&:hover": { bgcolor: "#FECACA", color: "#991B1B" },
                    }}
                  >
                    <Trash2 size={10} />
                  </IconButton>
                </Tooltip>
              </Stack>
            )}

            {/* Direct Cover Action for Leave Card in Leave Row */}
            {person.onLeave && (
              <Box sx={{ mt: 0.4, pt: 0.3, borderTop: "1px dashed #FECACA" }}>
                {person.replacementAssigned ? (
                  <Box
                    sx={{
                      px: 0.4,
                      py: 0.2,
                      borderRadius: 1,
                      bgcolor: "#DCFCE7",
                      border: "1px solid #86EFAC",
                      animation: "replacementBlink 1.4s ease-in-out infinite",
                    }}
                  >
                    <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={0.4}>
                      <Typography fontSize={10} color="#166534" fontWeight={950} noWrap>
                        🔄 Replacement: {person.replacement?.name || "Assigned"}
                      </Typography>
                      <Stack direction="row" spacing={0.2} alignItems="center">
                        {person.replacement?.employeeId && (
                          <Tooltip title={`Change duty date for ${person.replacement?.name} (No rejection logged)`}>
                            <IconButton
                              size="small"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenChangeDateDialog(
                                  dateStr,
                                  person.replacement.employeeId,
                                  person.replacement.name,
                                  shiftKey,
                                  person.leaveId,
                                );
                              }}
                              sx={{ p: 0.2, color: "#0F766E", "&:hover": { bgcolor: "#CCFBF1" } }}
                            >
                              <Calendar size={10} />
                            </IconButton>
                          </Tooltip>
                        )}
                      <Tooltip title="Release replacement">
                        <IconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleReleaseReplacement(person.leaveId, person.name, dateStr, person.employeeId);
                          }}
                          sx={{ p: 0.2, color: "#991B1B", "&:hover": { bgcolor: "#FEE2E2" } }}
                        >
                          <Trash2 size={10} />
                        </IconButton>
                      </Tooltip>
                      </Stack>
                    </Stack>
                  </Box>
                ) : (
                  <Button
                    size="small"
                    startIcon={<UserCheck size={10} />}
                    onClick={(e) => {
                      e.stopPropagation();
                      openDeployReplacementModal(null, person, dateStr, person.assignedDuty || "Morning");
                    }}
                    sx={{
                      fontSize: "0.62rem",
                      py: 0.1,
                      px: 0.5,
                      minHeight: 0,
                      bgcolor: "#FEF3C7",
                      color: "#92400E",
                      border: "1px solid #FCD34D",
                      borderRadius: 1,
                      fontWeight: 850,
                      textTransform: "none",
                      width: "100%",
                      "&:hover": { bgcolor: "#FDE68A" },
                    }}
                  >
                    + Drop / Assign Cover
                  </Button>
                )}
              </Box>
            )}
          </Box>
        </Stack>
      </Paper>
    );
  };

  // Render unified Leave & Replacement Box with Hover Display and Continuous Blinking 'R' for Mandatory Replacement
  const renderUnifiedLeaveCard = (l, dateStr, shiftKey) => {
    const isCovered = Boolean(l.replacementAssigned || l.replacement?.name);
    // USER REQUIREMENT:
    // If SIC on leave and DIC didn't mark for replacement, replacement requirement shouldn't be there!
    // Replacement is mandatory ONLY if replacementRequired is true (and explicitly marked).
    const isMandatory = Boolean(l.replacementRequired && l.replacementMarked !== false);
    const repGroup = (l.replacement?.groupName && String(l.replacement.groupName).trim()) || "General";
    const repGroupStyle = getGroupStyle(repGroup);

    return (
      <Tooltip
        key={`unified-leave-${l.leaveId || l.employeeId}-${dateStr}-${shiftKey}`}
        title={
          isCovered
            ? `Replacement Duty: ${l.replacement?.name || "Assigned"} · For ${l.name} (${l.leaveType || "Leave"})`
            : isMandatory
              ? `Mandatory Replacement Required for ${l.name} (${l.leaveType || "Leave"}) · Drag & Drop or Click to Assign`
              : `Leave: ${l.name} (${l.leaveType || "Leave"}) · Optional Replacement: Drag & Drop or Click to Assign`
        }
        arrow
        placement="top"
      >
        <Paper
          elevation={0}
          onDragOver={(e) => {
            if (!isCovered) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
          onDrop={(e) => {
            if (!isCovered) {
              e.stopPropagation();
              handleDropOnReplacement(e, l, dateStr, shiftKey);
            }
          }}
          onClick={() => {
            if (!isCovered) {
              openDeployReplacementModal(null, l, dateStr, shiftKey);
            }
          }}
          sx={{
            p: 0.65,
            mb: 0.4,
            borderRadius: 1.5,
            border: isCovered
              ? "1px solid #86EFAC"
              : isMandatory
                ? "1.5px solid #FCA5A5"
                : "1px solid #CBD5E1",
            borderLeft: isCovered
              ? "4px solid #16A34A"
              : isMandatory
                ? "4px solid #DC2626"
                : "4px solid #94A3B8",
            bgcolor: isCovered
              ? "#F0FDF4"
              : isMandatory
                ? "#FFF5F5"
                : "#F8FAFC",
            cursor: isCovered ? "default" : "pointer",
            transition: "all 0.15s ease",
            "&:hover": isCovered
              ? {}
              : {
                bgcolor: isMandatory ? "#FEF2F2" : "#FEF3C7",
                borderColor: isMandatory ? "#DC2626" : "#D97706",
                transform: "translateY(-1px)",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              },
          }}
        >
          <Stack spacing={0.35}>
            {/* Header: Leave Person Name + Badges + Blinking R */}
            <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={0.3}>
              <Stack direction="row" alignItems="center" spacing={0.4} sx={{ minWidth: 0, flexGrow: 1 }}>
                <Typography
                  fontSize={11.5}
                  fontWeight={l.isSIC ? 950 : 800}
                  color="#991B1B"
                  sx={{ textDecoration: "line-through", textDecorationColor: "#DC2626" }}
                  noWrap
                >
                  {l.name}
                </Typography>

                {l.isSIC && (
                  <Chip
                    size="small"
                    label="SIC"
                    sx={{
                      height: 15,
                      fontSize: "0.58rem",
                      fontWeight: 950,
                      bgcolor: "#FEE2E2",
                      color: "#991B1B",
                      border: "1px solid #F87171",
                      borderRadius: "3px",
                      px: 0.1,
                      "& .MuiChip-label": { px: 0.3 },
                    }}
                  />
                )}

                <Chip
                  size="small"
                  label={l.leaveType || "Leave"}
                  sx={{
                    height: 15,
                    fontSize: "0.58rem",
                    fontWeight: 850,
                    bgcolor: "#FEE2E2",
                    color: "#991B1B",
                    border: "1px solid #FCA5A5",
                    borderRadius: "3px",
                    px: 0.1,
                    "& .MuiChip-label": { px: 0.4 },
                  }}
                />
              </Stack>

              {/* R Indicator:
                  - If NOT covered and MANDATORY: blinks R continuously!
                  - If NOT covered and NOT mandatory: subtle non-blinking +R
              */}
              {!isCovered && isMandatory && (
                <Chip
                  size="small"
                  label="R"
                  sx={{
                    height: 16,
                    minWidth: 18,
                    fontSize: "0.62rem",
                    fontWeight: 950,
                    bgcolor: "#DC2626",
                    color: "#FFFFFF",
                    borderRadius: "3px",
                    animation: "pulseBlinkR 1.1s ease-in-out infinite",
                    "@keyframes pulseBlinkR": {
                      "0%, 100%": {
                        opacity: 1,
                        backgroundColor: "#DC2626",
                        boxShadow: "0 0 6px rgba(220, 38, 38, 0.7)",
                        transform: "scale(1)",
                      },
                      "50%": {
                        opacity: 0.35,
                        backgroundColor: "#EF4444",
                        boxShadow: "none",
                        transform: "scale(0.92)",
                      },
                    },
                    "& .MuiChip-label": { px: 0.4 },
                  }}
                />
              )}

              {!isCovered && !isMandatory && (
                <Chip
                  size="small"
                  label="+R"
                  sx={{
                    height: 15,
                    minWidth: 18,
                    fontSize: "0.58rem",
                    fontWeight: 850,
                    bgcolor: "#F1F5F9",
                    color: "#475569",
                    border: "1px solid #CBD5E1",
                    borderRadius: "3px",
                    "& .MuiChip-label": { px: 0.3 },
                  }}
                />
              )}
            </Stack>

            {/* When Covered: Sleek Single-Line Replacement Info (Draggable!) */}
            {isCovered && (
              <Box
                draggable={Boolean(l.replacement?.employeeId)}
                onDragStart={(e) => {
                  if (!l.replacement?.employeeId) return;
                  e.stopPropagation();
                  handleDragStart(
                    e,
                    {
                      employeeId: l.replacement.employeeId,
                      name: l.replacement.name,
                      groupName: l.replacement.groupName || "",
                      isReplacement: true,
                      leaveId: l.leaveId,
                    },
                    shiftKey,
                    dateStr
                  );
                }}
                sx={{
                  p: 0.3,
                  borderRadius: 1,
                  bgcolor: "#DCFCE7",
                  border: "1px solid #86EFAC",
                  cursor: l.replacement?.employeeId ? "grab" : "default",
                  "&:active": { cursor: l.replacement?.employeeId ? "grabbing" : "default" },
                }}
              >
                <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={0.3}>
                  <Stack direction="row" alignItems="center" spacing={0.3} sx={{ minWidth: 0 }}>
                    <Chip
                      size="small"
                      label="R"
                      sx={{
                        height: 14,
                        fontSize: "0.56rem",
                        fontWeight: 950,
                        bgcolor: "#16A34A",
                        color: "#FFF",
                        borderRadius: "2px",
                        px: 0.1,
                        "& .MuiChip-label": { px: 0.3 },
                      }}
                    />
                    <Typography fontSize={10.5} fontWeight={900} color="#166534" noWrap>
                      {l.replacement?.name || "Assigned"}
                      {l.isSIC && (
                        <Tooltip title={l.actingSIC?.name ? `Acting SIC: ${l.actingSIC.name}. Click to change.` : "Click to assign Acting SIC"}>
                          <Box
                            component="span"
                            onClick={(e) => {
                              e.stopPropagation();
                              openAssignSicDialog(l);
                            }}
                            sx={{
                              ml: 0.5,
                              color: "#92400E",
                              fontWeight: 950,
                              fontSize: "0.68rem",
                              cursor: "pointer",
                              bgcolor: "#FEF3C7",
                              px: 0.4,
                              py: 0.1,
                              borderRadius: "3px",
                              border: "1px solid #FCD34D",
                              "&:hover": { bgcolor: "#FDE68A", textDecoration: "underline" },
                            }}
                          >
                            {l.actingSIC?.name ? (
                              l.actingSIC.name === l.replacement?.name ? "(Acting SIC)" : `(Acting: ${l.actingSIC.name})`
                            ) : "(Assign Acting SIC)"}
                          </Box>
                        </Tooltip>
                      )}
                    </Typography>
                    <Chip
                      size="small"
                      label={repGroup}
                      sx={{
                        height: 14,
                        fontSize: "0.55rem",
                        fontWeight: 900,
                        bgcolor: repGroupStyle.badgeBg,
                        color: repGroupStyle.badgeText,
                        border: `1px solid ${repGroupStyle.badgeBorder}`,
                        borderRadius: "3px",
                        "& .MuiChip-label": { px: 0.3 },
                      }}
                    />
                  </Stack>
                  <Tooltip title="Swap this replacement duty with another">
                    {l.replacement?.employeeId && (
                      <Tooltip title={`Change duty date for ${l.replacement?.name} (No rejection logged)`}>
                        <IconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenChangeDateDialog(
                              dateStr,
                              l.replacement.employeeId,
                              l.replacement.name,
                              shiftKey,
                              l.leaveId,
                            );
                          }}
                          sx={{
                            p: 0.15,
                            mr: 0.3,
                            color: "#0F766E",
                            bgcolor: "#F0FDFA",
                            "&:hover": { bgcolor: "#CCFBF1" },
                          }}
                        >
                          <Calendar size={10} />
                        </IconButton>
                      </Tooltip>
                    )}
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenSwapModal({
                          date: dateStr,
                          shift: shiftKey,
                          groupName: l.groupName || repGroup,
                          replacementEmployeeId: l.replacement?.employeeId,
                          replacementEmployeeName: l.replacement?.name,
                          replacementDesignation: l.replacement?.designation,
                          absenteeId: l.employeeId,
                          absenteeName: l.name,
                          absenceType: l.leaveType || "Leave",
                          absenceId: l.leaveId,
                          isSIC: Boolean(l.isSIC),
                        });
                      }}
                      sx={{
                        p: 0.15,
                        mr: 0.3,
                        color: "#4338CA",
                        bgcolor: "#EEF2FF",
                        "&:hover": { bgcolor: "#E0E7FF" },
                      }}
                    >
                      <ArrowLeftRight size={10} />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Release replacement">
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleReleaseReplacement(l.leaveId, l.name, dateStr, l.employeeId);
                      }}
                      sx={{
                        p: 0.15,
                        color: "#991B1B",
                        bgcolor: "#FEE2E2",
                        "&:hover": { bgcolor: "#FECACA" },
                      }}
                    >
                      <Trash2 size={10} />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </Box>
            )}

            {/* If SIC is on leave and no replacement assigned yet, show inline assign acting SIC in brackets without extra row */}
            {l.isSIC && !l.replacement?.name && (
              <Box sx={{ mt: 0.2 }}>
                <Button
                  size="small"
                  startIcon={<Shield size={10} />}
                  onClick={(e) => {
                    e.stopPropagation();
                    openAssignSicDialog(l);
                  }}
                  sx={{
                    fontSize: "0.62rem",
                    py: 0.1,
                    px: 0.5,
                    minHeight: 0,
                    bgcolor: "#FEF3C7",
                    color: "#92400E",
                    border: "1px solid #FCD34D",
                    borderRadius: 1,
                    fontWeight: 900,
                    textTransform: "none",
                    "&:hover": { bgcolor: "#FDE68A" },
                  }}
                >
                  {l.actingSIC?.name ? `(${l.actingSIC.name} · Acting SIC)` : "(Assign Acting SIC)"}
                </Button>
              </Box>
            )}
          </Stack>
        </Paper>
      </Tooltip>
    );
  };

  return (
    <Box sx={{ width: "100%", height: "100%", flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
      {/* TOP CONTROL BAR & PERIOD SELECTOR */}
      <Paper
        elevation={0}
        sx={{
          p: 1.5,
          mb: 1.5,
          borderRadius: 3,
          background: "#FFFFFF",
          border: "1px solid #E2E8F0",
          boxShadow: "0 4px 16px rgba(15, 23, 42, 0.04)",
          flexShrink: 0,
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ md: "center" }}
          spacing={2}
          flexWrap="wrap"
        >
          {/* Left: Event Selection or Date Navigator */}
          <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap">
            <FormControl size="small" sx={{ minWidth: 230 }}>
              <InputLabel id="special-matrix-event-select">Special Event Target</InputLabel>
              <Select
                labelId="special-matrix-event-select"
                label="Special Event Target"
                value={selectedEventId}
                onChange={(e) => handleEventSelect(e.target.value)}
              >
                <MenuItem value="">
                  <em>Custom Date Period (No Event Lock)</em>
                </MenuItem>
                {events
                  .filter((ev) => !ev.endDate || ev.endDate >= dayjs().format("YYYY-MM-DD"))
                  .map((ev) => (
                    <MenuItem key={ev.id} value={ev.id}>
                      {ev.title} ({ev.startDate} to {ev.endDate})
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>

            <Stack direction="row" spacing={0.6} alignItems="center">
              <IconButton size="small" onClick={() => shiftDates(-7)} sx={{ border: "1px solid #CBD5E1" }}>
                <ChevronLeft size={16} />
              </IconButton>
              <TextField
                type="date"
                size="small"
                label="From"
                InputLabelProps={{ shrink: true }}
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  loadMatrix(e.target.value, endDate);
                }}
                sx={{ width: 145 }}
              />
              <Typography color="#94A3B8">—</Typography>
              <TextField
                type="date"
                size="small"
                label="Through"
                InputLabelProps={{ shrink: true }}
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  loadMatrix(startDate, e.target.value);
                }}
                sx={{ width: 145 }}
              />
              <IconButton size="small" onClick={() => shiftDates(7)} sx={{ border: "1px solid #CBD5E1" }}>
                <ChevronRight size={16} />
              </IconButton>
            </Stack>

            <Button
              size="small"
              variant="outlined"
              onClick={() => {
                const today = dayjs().format("YYYY-MM-DD");
                const nextWeek = dayjs().add(6, "day").format("YYYY-MM-DD");
                setStartDate(today);
                setEndDate(nextWeek);
                loadMatrix(today, nextWeek);
              }}
              sx={{ textTransform: "none", fontWeight: 800, borderRadius: 2 }}
            >
              Today
            </Button>
          </Stack>

          {/* Right: Actions (Sequential Allocate, Refresh, Guide) */}
          <Stack direction="row" spacing={1.2} alignItems="center" flexWrap="wrap">
            <Button
              variant="contained"
              startIcon={<Wand2 size={16} />}
              onClick={() => {
                setSeqStartDate(startDate);
                setSeqEndDate(endDate);
                setSeqLeaveScope("mandatory");
                setSequentialDialogOpen(true);
                setSeqResults(null);
                if (sourceDepartments.length === 0 && matrixData.departments?.length) {
                  setSourceDepartments([...matrixData.departments]);
                }
              }}
              sx={{
                bgcolor: "#6D28D9",
                color: "#FFF",
                fontWeight: 900,
                borderRadius: 2.5,
                textTransform: "none",
                boxShadow: "0 4px 14px rgba(109, 40, 217, 0.25)",
                "&:hover": { bgcolor: "#5B21B6" },
              }}
            >
              Sequential Roster Pool
            </Button>

            <Button
              variant="contained"
              startIcon={<ArrowLeftRight size={15} />}
              onClick={() => handleOpenSwapModal(null)}
              sx={{
                bgcolor: "#4338CA",
                color: "#FFF",
                fontWeight: 900,
                borderRadius: 2.5,
                textTransform: "none",
                boxShadow: "0 4px 14px rgba(67, 56, 202, 0.25)",
                "&:hover": { bgcolor: "#3730A3" },
              }}
            >
              Swap Replacements
            </Button>

            <Button
              variant="contained"
              startIcon={<MessageCircle size={15} />}
              onClick={() => loadUpcomingReplacements(upcomingWaDialog.days || 14)}
              sx={{
                bgcolor: "#16A34A",
                color: "#FFF",
                fontWeight: 900,
                borderRadius: 2.5,
                textTransform: "none",
                boxShadow: "0 4px 14px rgba(22, 163, 74, 0.25)",
                "&:hover": { bgcolor: "#15803D" },
              }}
            >
              Upcoming Replacements (WhatsApp)
            </Button>

            {selectedEventId && matrixData.event && (
              <Button
                variant={matrixData.event.rosterCommitted ? "outlined" : "contained"}
                startIcon={
                  matrixData.event.rosterCommitted ? (
                    <CheckCircle2 size={16} color="#166534" />
                  ) : (
                    <Sparkles size={16} />
                  )
                }
                onClick={handleCommitEventRoster}
                sx={{
                  bgcolor: matrixData.event.rosterCommitted ? "#F0FDF4" : "#059669",
                  color: matrixData.event.rosterCommitted ? "#166534" : "#FFF",
                  borderColor: matrixData.event.rosterCommitted ? "#86EFAC" : undefined,
                  fontWeight: 900,
                  borderRadius: 2.5,
                  textTransform: "none",
                  boxShadow: matrixData.event.rosterCommitted
                    ? "none"
                    : "0 4px 14px rgba(5, 150, 105, 0.25)",
                  "&:hover": {
                    bgcolor: matrixData.event.rosterCommitted ? "#DCFCE7" : "#047857",
                  },
                }}
              >
                {matrixData.event.rosterCommitted
                  ? "✓ Special Roster Accepted"
                  : "Accept / Commit Roster"}
              </Button>
            )}

            <Button
              variant="outlined"
              startIcon={<RefreshCw size={14} className={loading ? "spin" : ""} />}
              onClick={() => loadMatrix()}
              sx={{
                borderColor: "#CBD5E1",
                color: "#334155",
                fontWeight: 800,
                borderRadius: 2.5,
                textTransform: "none",
              }}
            >
              Refresh
            </Button>

            <Button
              variant="contained"
              startIcon={exportingExcel ? <CircularProgress size={13} color="inherit" /> : <Download size={14} />}
              onClick={handleExportExcel}
              disabled={exportingExcel || loading}
              sx={{
                bgcolor: "#0284C7",
                color: "#FFF",
                fontWeight: 850,
                borderRadius: 2.5,
                textTransform: "none",
                boxShadow: "0 2px 8px rgba(2, 132, 199, 0.25)",
                "&:hover": { bgcolor: "#0369A1" },
              }}
            >
              {exportingExcel ? "Generating Excel..." : "Download Excel"}
            </Button>

            <Button
              variant="outlined"
              startIcon={syncingGoogleSheet ? <CircularProgress size={13} color="inherit" /> : <ExternalLink size={14} />}
              onClick={handleSyncGoogleSheet}
              disabled={syncingGoogleSheet}
              sx={{
                borderColor: "#059669",
                color: "#059669",
                fontWeight: 800,
                borderRadius: 2.5,
                textTransform: "none",
                bgcolor: "#F0FDF4",
                "&:hover": { bgcolor: "#DCFCE7", borderColor: "#047857" },
              }}
            >
              {syncingGoogleSheet ? "Syncing..." : "Sync Google Sheet"}
            </Button>

            <Tooltip title="Drag any employee card to rearrange shifts on that day. Drop onto another employee to swap. Click '+ Add Person' to fill vacancies.">
              <IconButton size="small" sx={{ bgcolor: "#F1F5F9" }}>
                <HelpCircle size={18} color="#64748B" />
              </IconButton>
            </Tooltip>
          </Stack>
        </Stack>

        {/* Global Notifications */}
        {notice && (
          <Alert severity={notice.severity} sx={{ mt: 2 }} onClose={() => setNotice(null)}>
            {notice.text}
          </Alert>
        )}
      </Paper>

      {/* SIMULATION PREVIEW ACTIVE BANNER */}
      {simulatedMatrixPreview && seqResults && (
        <Paper
          elevation={3}
          sx={{
            p: 1.5,
            mb: 2,
            borderRadius: 2.5,
            bgcolor: "#FEF3C7",
            border: "2px solid #F59E0B",
            boxShadow: "0 6px 20px rgba(245, 158, 11, 0.25)",
          }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" spacing={1.5}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: "10px",
                  bgcolor: "#FDE68A",
                  color: "#B45309",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <Sparkles size={22} />
              </Box>
              <Box>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography fontWeight={900} fontSize={14.5} color="#92400E">
                    SIMULATION PREVIEW ACTIVE · {seqResults.allocatedCount} of {seqResults.totalRequirements} Duties Simulated
                  </Typography>
                  <Chip
                    size="small"
                    label="Live Matrix Preview"
                    sx={{ bgcolor: "#F59E0B", color: "#FFF", fontWeight: 900, fontSize: "0.68rem" }}
                  />
                </Stack>
                <Typography variant="caption" color="#B45309" fontWeight={600}>
                  Viewing all team members across shifts with simulated replacement assignments. Unsaved until committed.
                </Typography>
              </Box>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center">
              <Button
                variant="contained"
                onClick={handleCommitSimulation}
                disabled={seqRunning}
                sx={{
                  bgcolor: "#059669 !important",
                  color: "#FFF",
                  fontWeight: 900,
                  textTransform: "none",
                  borderRadius: 2,
                  px: 2,
                  boxShadow: "0 4px 12px rgba(5, 150, 105, 0.3)",
                  "&:hover": { bgcolor: "#047857 !important" },
                }}
              >
                {seqRunning ? "Committing..." : "⚡ Accept & Commit to Live Roster"}
              </Button>
              <Button
                variant="outlined"
                onClick={() => setSequentialDialogOpen(true)}
                sx={{
                  color: "#78350F",
                  borderColor: "#D97706",
                  fontWeight: 800,
                  textTransform: "none",
                  borderRadius: 2,
                  "&:hover": { borderColor: "#B45309", bgcolor: "#FDE68A" },
                }}
              >
                ⚙️ Simulation Details
              </Button>
              <Button
                variant="outlined"
                color="error"
                onClick={() => setSimulatedMatrixPreview(false)}
                sx={{
                  fontWeight: 800,
                  textTransform: "none",
                  borderRadius: 2,
                }}
              >
                ✕ Exit Preview
              </Button>
            </Stack>
          </Stack>
        </Paper>
      )}

      {/* INTERACTIVE DUTY TYPE VS DAYS MATRIX */}
      {/* MAIN DUTY MATRIX TABLE WITH EXPLICIT HORIZONTAL & VERTICAL SCROLLBARS */}
      <Paper
        elevation={0}
        sx={{
          flex: 1,
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
          borderRadius: 3,
          border: "1.5px solid #CBD5E1",
          bgcolor: "#FFFFFF",
          overflow: "hidden",
          boxShadow: "0 6px 24px rgba(15, 23, 42, 0.06)",
        }}
      >
        <TableContainer
          sx={{
            flex: 1,
            minHeight: 0,
            width: "100%",
            overflow: "auto",
            "&::-webkit-scrollbar": { width: 8, height: 10 },
            "&::-webkit-scrollbar-track": { background: "#F1F5F9" },
            "&::-webkit-scrollbar-thumb": { background: "#94A3B8", borderRadius: 4, "&:hover": { background: "#64748B" } },
          }}
        >
          <Table stickyHeader size="small" sx={{ minWidth: Math.max(800, (matrixData.dates || []).length * 155) }}>
            <TableHead sx={{ position: "sticky", top: 0, zIndex: 12 }}>
              <TableRow sx={{ position: "sticky", top: 0, zIndex: 12 }}>
                {/* Fixed Y-Axis Header: Duty Type */}
                <TableCell
                  sx={{
                    width: 140,
                    minWidth: 140,
                    bgcolor: "#0F172A",
                    color: "#FFFFFF",
                    fontWeight: 900,
                    fontSize: 12.5,
                    position: "sticky !important",
                    left: 0,
                    top: 0,
                    zIndex: 25,
                    borderBottom: "2px solid #334155",
                  }}
                >
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Briefcase size={15} />
                    <span>Duty Shift</span>
                  </Stack>
                </TableCell>

                {/* X-Axis Columns: Days (Frozen as header) */}
                {(matrixData.dates || []).map((dateStr) => {
                  const dayName = matrixData.dayNames?.[dateStr] || "";
                  const isWeekend = dayName === "Sun" || dayName === "Sat";
                  const isToday = dateStr === dayjs().format("YYYY-MM-DD");

                  return (
                    <TableCell
                      key={dateStr}
                      align="center"
                      sx={{
                        width: 155,
                        minWidth: 155,
                        position: "sticky !important",
                        top: 0,
                        zIndex: 15,
                        bgcolor: isToday ? "#EDE9FE" : isWeekend ? "#F8FAFC" : "#FFFFFF",
                        borderLeft: "1px solid #E2E8F0",
                        borderBottom: "2px solid #CBD5E1",
                        py: 0.8,
                        boxShadow: "0 2px 4px rgba(0,0,0,0.04)",
                      }}
                    >
                      <Stack spacing={0.3} alignItems="center">
                        <Stack direction="row" spacing={0.6} alignItems="center">
                          <Typography fontSize={13} fontWeight={900} color={isToday ? "#6D28D9" : "#0F172A"}>
                            {dayjs(dateStr).format("DD-MMM-YYYY")}
                          </Typography>
                          {isToday && (
                            <Chip
                              size="small"
                              label="Today"
                              sx={{ height: 16, fontSize: "0.65rem", bgcolor: "#6D28D9", color: "#FFF", fontWeight: 800 }}
                            />
                          )}
                        </Stack>
                        <Typography
                          fontSize={11}
                          fontWeight={850}
                          color={isWeekend ? "#EA580C" : isToday ? "#7C3AED" : "#64748B"}
                        >
                          {dayName}
                        </Typography>
                      </Stack>
                    </TableCell>
                  );
                })}
              </TableRow>
            </TableHead>

            <TableBody>
              {loading && !matrixData.dates.length ? (
                <TableRow>
                  <TableCell colSpan={8} align="center" sx={{ py: 8 }}>
                    <CircularProgress size={32} />
                    <Typography sx={{ mt: 1.5, color: "#64748B", fontWeight: 700 }}>
                      Loading Duty Matrix...
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                ["Morning", "Evening", "Night", "General", "Off", "Leave"].map((shiftKey) => {
                  const conf = SHIFT_CONFIG[shiftKey] || SHIFT_CONFIG.General;
                  const IconComponent = conf.icon;

                  return (
                    <TableRow key={shiftKey} hover sx={{ "&:last-child td, &:last-child th": { borderBottom: 0 } }}>
                      {/* Y-Axis Shift Label Column (Sticky Left) */}
                      <TableCell
                        sx={{
                          position: "sticky",
                          left: 0,
                          zIndex: 5,
                          bgcolor: conf.bg,
                          borderRight: `2px solid ${conf.border}`,
                          borderBottom: "1px solid #CBD5E1",
                          p: 1.5,
                          verticalAlign: "top",
                        }}
                      >
                        <Stack spacing={0.5}>
                          <Stack direction="row" alignItems="center" spacing={1}>
                            <IconComponent size={17} color={conf.color} />
                            <Typography fontWeight={900} fontSize={13} color={conf.color}>
                              {conf.label}
                            </Typography>
                          </Stack>
                          <Typography fontSize={10} color="#64748B" fontWeight={700}>
                            {conf.time}
                          </Typography>
                        </Stack>
                      </TableCell>

                      {/* Day Cells for this Shift */}
                      {(matrixData.dates || []).map((dateStr) => {
                        const rawShiftList = activeGrid?.[dateStr]?.[shiftKey] || [];
                        const isDragTarget =
                          dragOverCell &&
                          dragOverCell.date === dateStr &&
                          dragOverCell.shift === shiftKey;

                        const shiftLeaves = (shiftKey !== "Leave" && shiftKey !== "Off")
                          ? (activeGrid?.[dateStr]?.["Leave"] || []).filter((l) => {
                            // USER REQUIREMENT: Only shift/Control Room person. Remove cover for general shift persons.
                            if (l.isShiftPerson === false) return false;
                            const grp = (l.groupName || "").toLowerCase();
                            if (grp === "general" || grp.startsWith("gen")) return false;
                            const d = (l.assignedDuty || "").toLowerCase();
                            if (d === "general" || d === "gen" || d === "off" || d.includes("off") || d === "rest") return false;

                            const sk = shiftKey.toLowerCase();
                            const normDuty = (l.assignedDuty || "").toUpperCase();
                            const isMatch = (
                              (sk === "morning" && ["MORNING", "M1", "M2"].includes(normDuty)) ||
                              (sk === "evening" && ["EVENING", "E1", "E2"].includes(normDuty)) ||
                              (sk === "night" && ["NIGHT", "N1", "N2"].includes(normDuty))
                            );
                            return isMatch;
                          })
                          : [];

                        // USER REQUIREMENT: If one person given as SIC/leave replacement, their name shouldn't be shown twice!
                        const coveredReplacementEmpIds = new Set(
                          shiftLeaves
                            .filter((l) => (l.replacementAssigned || l.replacement?.name) && l.replacement?.employeeId)
                            .map((l) => String(l.replacement.employeeId))
                        );

                        // Exclude employees already displayed inside the unified leave replacement box from active cards
                        const eligibleActiveList = rawShiftList.filter(
                          (p) => !coveredReplacementEmpIds.has(String(p.employeeId))
                        );

                        // USER REQUIREMENT: SIC name should be on the top!
                        // 1. If regular SIC is on leave, their leave box is at the top with Assign Acting SIC option.
                        const sicLeaves = shiftLeaves.filter((l) => l.isSIC);
                        // 2. Working SIC or designated Acting SIC
                        const activeSics = eligibleActiveList.filter((p) => p.isSIC || p.isActingSIC);
                        // 3. Regular active roster members
                        const regularMembers = eligibleActiveList
                          .filter((p) => !p.isSIC && !p.isActingSIC)
                          .sort((a, b) => (a.groupName || "").localeCompare(b.groupName || ""));
                        // 4. Non-SIC leaves requiring replacement
                        const otherLeaves = shiftLeaves.filter((l) => !l.isSIC);

                        return (
                          <TableCell
                            key={dateStr}
                            onDragOver={(e) => handleDragOver(e, dateStr, shiftKey)}
                            onDragLeave={handleDragLeave}
                            onDrop={(e) => handleDrop(e, dateStr, shiftKey)}
                            sx={{
                              verticalAlign: "top",
                              borderLeft: "1px solid #E2E8F0",
                              borderBottom: "1px solid #CBD5E1",
                              p: 0.75,
                              width: 155,
                              minWidth: 155,
                              bgcolor: isDragTarget ? "#EDE9FE" : "transparent",
                              outline: isDragTarget ? "2px dashed #7C3AED" : "none",
                              transition: "background-color 0.15s, outline 0.15s",
                            }}
                          >
                            <Stack spacing={0.8} sx={{ minHeight: 65 }}>
                              {/* 1. Shift In-Charge at the very top (SIC on leave, Active SIC, or Acting SIC) */}
                              {sicLeaves.map((l) => renderUnifiedLeaveCard(l, dateStr, shiftKey))}
                              {activeSics.map((person) => renderPersonCard(person, dateStr, shiftKey))}

                              {/* If shift is SIC-less (no active SIC and no SIC on leave), show banner at top */}
                              {shiftKey !== "Leave" && shiftKey !== "Off" && activeSics.length === 0 && sicLeaves.length === 0 && eligibleActiveList.length > 0 && (
                                <Box
                                  onClick={() => openShiftSicModal(dateStr, shiftKey, rawShiftList.filter((p) => !p.onLeave), null)}
                                  sx={{
                                    p: 0.7,
                                    border: "1.5px dashed #F59E0B",
                                    borderRadius: "10px",
                                    bgcolor: "#FFFBEB",
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    gap: 0.5,
                                    transition: "all 0.15s ease",
                                    "&:hover": {
                                      bgcolor: "#FEF3C7",
                                      borderColor: "#D97706",
                                      transform: "translateY(-1px)",
                                      boxShadow: "0 2px 8px rgba(245, 158, 11, 0.2)",
                                    },
                                  }}
                                >
                                  <Stack direction="row" alignItems="center" spacing={0.5} sx={{ minWidth: 0 }}>
                                    <ShieldAlert size={14} color="#D97706" style={{ flexShrink: 0 }} />
                                    <Box sx={{ minWidth: 0 }}>
                                      <Typography fontSize={10} fontWeight={900} color="#92400E" sx={{ lineHeight: 1.1 }} noWrap>
                                        No SIC Assigned
                                      </Typography>
                                      <Typography fontSize={8.5} color="#B45309" fontWeight={600} noWrap>
                                        Click to assign SIC
                                      </Typography>
                                    </Box>
                                  </Stack>
                                  <Chip
                                    size="small"
                                    label="+ Assign"
                                    sx={{
                                      height: 18,
                                      fontSize: "0.6rem",
                                      fontWeight: 900,
                                      bgcolor: "#F59E0B",
                                      color: "#FFFFFF",
                                      cursor: "pointer",
                                      flexShrink: 0,
                                      "& .MuiChip-label": { px: 0.4 },
                                    }}
                                  />
                                </Box>
                              )}

                              {/* 2. Regular Shift Members */}
                              {regularMembers.map((person) => renderPersonCard(person, dateStr, shiftKey))}

                              {/* 3. Non-SIC Leave Boxes */}
                              {otherLeaves.map((l) => renderUnifiedLeaveCard(l, dateStr, shiftKey))}

                              {/* Empty slot cue */}
                              {eligibleActiveList.length === 0 && shiftLeaves.length === 0 && (
                                <Box
                                  sx={{
                                    py: 1.2,
                                    textAlign: "center",
                                    color: "#CBD5E1",
                                    fontSize: 11,
                                    border: "1px dashed #E2E8F0",
                                    borderRadius: 1.5,
                                  }}
                                >
                                  Vacant Slot
                                </Box>
                              )}

                              {/* + Add Person Button (Available for regular shifts) */}
                              {shiftKey !== "Leave" && (
                                <Button
                                  size="small"
                                  startIcon={<Plus size={11} />}
                                  onClick={() => openAddPersonDialog(dateStr, shiftKey)}
                                  sx={{
                                    fontSize: "0.68rem",
                                    py: 0.2,
                                    px: 0.8,
                                    minHeight: 0,
                                    border: "1px dashed #CBD5E1",
                                    borderRadius: 1.5,
                                    color: "#64748B",
                                    textTransform: "none",
                                    fontWeight: 800,
                                    "&:hover": {
                                      bgcolor: "#F8FAFC",
                                      borderColor: "#94A3B8",
                                      color: "#0F172A",
                                    },
                                  }}
                                >
                                  + Add Person
                                </Button>
                              )}
                            </Stack>
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* REPLACEMENT & CANDIDATE SELECTION DASHBOARD DIALOG (Image 2) */}
      <Dialog
        open={addDialogOpen}
        onClose={() => !addSaving && setAddDialogOpen(false)}
        fullWidth
        maxWidth="lg"
        slotProps={{
          paper: {
            sx: {
              borderRadius: "24px !important",
              background: "#FAF9FF !important",
              overflow: "hidden",
              boxShadow: "0 24px 80px rgba(15, 23, 42, 0.18)",
            },
          },
        }}
      >
        <DialogTitle
          sx={{
            background: "linear-gradient(105deg, #1E1B4B 0%, #4338CA 60%, #6D28D9 100%)",
            color: "#FFF",
            px: 3,
            py: 2.2,
          }}
        >
          <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} spacing={1.5}>
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: "12px",
                  bgcolor: "rgba(255, 255, 255, 0.15)",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <UserPlus size={22} color="#FFF" />
              </Box>
              <Box>
                <Typography fontWeight={900} fontSize={17} color="#FFF">
                  Replacement Candidate Dashboard — Add to {addSlot.shift}
                </Typography>
                <Typography variant="body2" sx={{ color: "rgba(255, 255, 255, 0.8)", fontSize: "0.8rem" }}>
                  Date: {dayjs(addSlot.date).format("DD-MMM-YYYY")} ({dayjs(addSlot.date).format("dddd")}) · Last duty details & eligibility
                </Typography>
              </Box>
            </Stack>

            <Button
              size="small"
              variant="outlined"
              endIcon={<ExternalLink size={14} />}
              onClick={() => window.open("/crew/replacement?tab=duty", "_blank")}
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.12)",
                color: "#FFF",
                borderColor: "rgba(255, 255, 255, 0.35)",
                textTransform: "none",
                fontWeight: 800,
                fontSize: "0.78rem",
                borderRadius: 2,
                "&:hover": { bgcolor: "rgba(255, 255, 255, 0.22)", borderColor: "#FFF" },
              }}
            >
              Open Full Replacement Dashboard ↗
            </Button>
          </Stack>
        </DialogTitle>

        <DialogContent sx={{ p: { xs: 1.5, md: 3 }, bgcolor: "#F8FAFC" }}>
          {/* Controls: Department Filter, Candidate Search, Reason */}
          <Paper
            elevation={0}
            sx={{
              p: 2,
              mb: 2.5,
              borderRadius: 3,
              border: "1px solid #E2E8F0",
              bgcolor: "#FFFFFF",
            }}
          >
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={4}>
                <FormControl size="small" fullWidth>
                  <InputLabel id="dept-filter-label">Filter by Department / Pool</InputLabel>
                  <Select
                    labelId="dept-filter-label"
                    value={addSelectedDept}
                    label="Filter by Department / Pool"
                    onChange={(e) => handleDeptFilterChange(e.target.value)}
                  >
                    <MenuItem value="">
                      <em>All Available ({candidateOptions.length} candidates)</em>
                    </MenuItem>
                    {addAvailableDepts.map((d) => (
                      <MenuItem key={d} value={d}>
                        {d}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={4}>
                <TextField
                  size="small"
                  fullWidth
                  placeholder="Search by name, ID or designation..."
                  value={addSearchQuery}
                  onChange={(e) => setAddSearchQuery(e.target.value)}
                  InputProps={{
                    startAdornment: <Search size={16} color="#64748B" style={{ marginRight: 8 }} />,
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={4}>
                <TextField
                  size="small"
                  fullWidth
                  label="Assignment Reason"
                  value={addReason}
                  onChange={(e) => setAddReason(e.target.value)}
                />
              </Grid>
            </Grid>
          </Paper>

          {/* CANDIDATE TABLE (Matching Replacement Dashboard with Last Duty, Days Since, Denials) */}
          <TableContainer
            sx={{
              border: "1px solid #CBD5E1",
              borderRadius: 3,
              maxHeight: "52vh",
              bgcolor: "#FFFFFF",
              "&::-webkit-scrollbar": { width: 8, height: 8 },
              "&::-webkit-scrollbar-thumb": { background: "#CBD5E1", borderRadius: 4 },
            }}
          >
            <Table size="small" stickyHeader sx={{ minWidth: 950 }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 900, bgcolor: "#F1F5F9", width: 60 }}>Order</TableCell>
                  <TableCell sx={{ fontWeight: 900, bgcolor: "#F1F5F9", minWidth: 180 }}>Employee</TableCell>
                  <TableCell sx={{ fontWeight: 900, bgcolor: "#F1F5F9" }}>Pool / Department</TableCell>
                  <TableCell sx={{ fontWeight: 900, bgcolor: "#F1F5F9" }}>Duty on Date</TableCell>
                  <TableCell sx={{ fontWeight: 900, bgcolor: "#F1F5F9" }}>Next Day</TableCell>
                  <TableCell sx={{ fontWeight: 900, bgcolor: "#F1F5F9" }}>Last Matching Duty</TableCell>
                  <TableCell sx={{ fontWeight: 900, bgcolor: "#F1F5F9" }}>Days Since</TableCell>
                  <TableCell sx={{ fontWeight: 900, bgcolor: "#F1F5F9" }}>Denials</TableCell>
                  <TableCell sx={{ fontWeight: 900, bgcolor: "#F1F5F9", textAlign: "right" }}>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {candidateLoading ? (
                  <TableRow>
                    <TableCell colSpan={9} align="center" sx={{ py: 6 }}>
                      <CircularProgress size={28} />
                      <Typography sx={{ mt: 1, fontSize: 13, color: "#64748B", fontWeight: 700 }}>
                        Loading candidate roster & duty history...
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  (() => {
                    const filtered = candidateOptions.filter((c) => {
                      if (!addSearchQuery) return true;
                      const q = addSearchQuery.toLowerCase();
                      return (
                        (c.name || "").toLowerCase().includes(q) ||
                        String(c.employeeId || "").toLowerCase().includes(q) ||
                        (c.designation || "").toLowerCase().includes(q) ||
                        (c.department || "").toLowerCase().includes(q)
                      );
                    });

                    if (filtered.length === 0) {
                      return (
                        <TableRow>
                          <TableCell colSpan={9} align="center" sx={{ py: 5, color: "#64748B" }}>
                            No candidates found matching the selected filters.
                          </TableCell>
                        </TableRow>
                      );
                    }

                    return filtered.map((candidate, idx) => {
                      const displayedDate = candidate.lastMatchingDutyDate || candidate.lastDutyDate;
                      const formattedDate = displayedDate ? dayjs(displayedDate).format("DD-MMM-YYYY") : "Never recorded";
                      const isMatching = Boolean(candidate.lastMatchingDutyDate);
                      const daysSince = isMatching ? candidate.daysSinceMatchingDuty : candidate.daysSinceLastDuty;
                      const optGroup = (candidate.groupName && String(candidate.groupName).trim()) || "General";
                      const optGrp = getGroupStyle(optGroup);

                      return (
                        <TableRow
                          key={candidate.employeeId}
                          hover
                          sx={{
                            "&:hover": { bgcolor: "#F8FAFC" },
                            transition: "background-color 0.15s ease",
                          }}
                        >
                          <TableCell>
                            <Chip
                              size="small"
                              label={candidate.serialNo || idx + 1}
                              sx={{
                                fontWeight: 900,
                                bgcolor: "#EEF2FF",
                                color: "#4338CA",
                                height: 22,
                                fontSize: "0.72rem",
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Typography fontSize={13} fontWeight={850} color="#0F172A">
                              {candidate.name || candidate.employeeId}
                            </Typography>
                            <Typography fontSize={11} color="#64748B">
                              {candidate.designation || "Staff"} · Emp ID: {candidate.employeeId}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.6} alignItems="center">
                              <Chip
                                size="small"
                                label={candidate.candidatePool || candidate.department || "General"}
                                sx={{
                                  height: 20,
                                  fontSize: "0.68rem",
                                  fontWeight: 800,
                                  bgcolor: optGrp.badgeBg,
                                  color: optGrp.badgeText,
                                  border: `1px solid ${optGrp.badgeBorder}`,
                                }}
                              />
                            </Stack>
                          </TableCell>
                          <TableCell sx={{ fontWeight: 800, color: candidate.assignedDuty === "Off" ? "#16A34A" : "#334155" }}>
                            {candidate.assignedDuty || "Off"}
                          </TableCell>
                          <TableCell sx={{ fontWeight: 750, color: "#64748B" }}>
                            {candidate.nextDayDuty || "Off"}
                          </TableCell>
                          <TableCell sx={{ whiteSpace: "nowrap" }}>
                            <Typography fontSize={12} fontWeight={800} color="#0F172A">
                              {formattedDate}
                            </Typography>
                            {displayedDate && (
                              <Typography fontSize={10} fontWeight={750} color={isMatching ? "#16A34A" : "#D97706"}>
                                {isMatching ? `${addSlot.shift} · matching` : `${candidate.lastDutyType || "Duty"} · latest`}
                              </Typography>
                            )}
                          </TableCell>
                          <TableCell>
                            <Typography fontSize={12} fontWeight={800} color={daysSince > 10 ? "#16A34A" : "#64748B"}>
                              {daysSince ?? "-"} {daysSince !== null && daysSince !== undefined ? "days" : ""}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              size="small"
                              label={candidate.denialCount || 0}
                              sx={{
                                height: 18,
                                fontSize: "0.68rem",
                                fontWeight: 850,
                                bgcolor: (candidate.denialCount || 0) > 0 ? "#FEE2E2" : "#F1F5F9",
                                color: (candidate.denialCount || 0) > 0 ? "#991B1B" : "#64748B",
                              }}
                            />
                          </TableCell>
                          <TableCell align="right">
                            <Button
                              size="small"
                              variant="contained"
                              disabled={addSaving}
                              onClick={() => handleAddPersonSubmit(candidate.employeeId, candidate.name)}
                              sx={{
                                bgcolor: "#6D28D9",
                                "&:hover": { bgcolor: "#5B21B6" },
                                textTransform: "none",
                                fontWeight: 850,
                                fontSize: "0.75rem",
                                py: 0.35,
                                px: 1.2,
                                borderRadius: 1.8,
                                whiteSpace: "nowrap",
                              }}
                            >
                              Add to Shift
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    });
                  })()
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </DialogContent>

        <DialogActions sx={{ p: 2, bgcolor: "#F1F5F9" }}>
          <Button disabled={addSaving} onClick={() => setAddDialogOpen(false)} sx={{ fontWeight: 800 }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* SEQUENTIAL POOL & MULTI-DEPARTMENT ROSTER ALLOCATION MODAL */}
      <Dialog
        open={sequentialDialogOpen}
        onClose={() => !seqRunning && setSequentialDialogOpen(false)}
        fullWidth
        maxWidth="xl"
        slotProps={{
          paper: { sx: { borderRadius: "22px !important", background: "#FAF9FF !important" } },
        }}
      >
        <DialogTitle sx={{ fontWeight: 900, bgcolor: "#FFFFFF", borderBottom: "1px solid #E2E8F0" }}>
          <Stack direction="row" alignItems="center" spacing={1.2}>
            <Wand2 size={22} color="#6D28D9" />
            <Box>
              <Typography fontWeight={900} fontSize={18} color="#1E1B4B">
                Sequential Manpower Roster from Other Department / Pool
              </Typography>
              <Typography variant="body2" color="#64748B">
                Round-robin sequential allocation from created roster pools with multi-department selection.
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>

        <DialogContent dividers sx={{ p: 2.5 }}>
          <Stack spacing={2.5}>
            {/* Uncovered Slots Overview */}
            <Alert severity={uncoveredCount > 0 ? "warning" : "info"}>
              {uncoveredCount > 0
                ? `Found ${uncoveredCount} duty replacement slots requiring cover between ${startDate} and ${endDate}.`
                : `No pending leave replacement slots marked by SIC/DIC. You can still allocate surge strength.`}
            </Alert>

            {/* Pool, Department & Configuration Form */}
            <Paper elevation={0} sx={{ p: 2.5, borderRadius: 2.5, bgcolor: "#FFFFFF", border: "1px solid #E2E8F0" }}>
              <Grid container spacing={2.5}>
                {/* A. Period Selection (Ask for the period) */}
                <Grid item xs={12} sm={6}>
                  <TextField
                    type="date"
                    size="small"
                    label="Period From"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    value={seqStartDate}
                    onChange={(e) => setSeqStartDate(e.target.value)}
                    helperText="Starting date for sequential allocation"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    type="date"
                    size="small"
                    label="Period Through"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    value={seqEndDate}
                    onChange={(e) => setSeqEndDate(e.target.value)}
                    helperText="Ending date for sequential allocation"
                  />
                </Grid>

                {/* B. Leave Replacement Filter (Ask all leave or mandatory replacement only) */}
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth size="small">
                    <InputLabel id="seq-leave-scope-label">Leave Replacement Filter</InputLabel>
                    <Select
                      labelId="seq-leave-scope-label"
                      label="Leave Replacement Filter"
                      value={seqLeaveScope}
                      onChange={(e) => setSeqLeaveScope(e.target.value)}
                    >
                      <MenuItem value="mandatory">
                        🔥 Mandatory Replacements Only (SIC & Shift Staff)
                      </MenuItem>
                      <MenuItem value="all">
                        📋 All Approved Leaves (Fill All Staff on Leave)
                      </MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                {/* 1. Created Sequential Roster Pool Selector */}
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth size="small">
                    <InputLabel id="seq-source-pool-label">Created Sequential Pool Source</InputLabel>
                    <Select
                      labelId="seq-source-pool-label"
                      label="Created Sequential Pool Source"
                      value={sourcePool}
                      onChange={(e) => setSourcePool(e.target.value)}
                    >
                      {(matrixData.sequentialPools || [
                        { id: "all_pools", name: "All Sequential Pools (SIC from SIC Pool, Rest from Shift Engineer Pool)" },
                        { id: "sic", name: "SIC Pool (Shift-In-Charge Roster)" },
                        { id: "shift_engineer", name: "Shift Engineer Pool" },
                        { id: "departments", name: "Department Manpower Pools" },
                      ]).map((pool) => (
                        <MenuItem key={pool.id} value={pool.id}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ width: "100%" }}>
                            <Typography fontSize={13.5} fontWeight={700}>
                              {pool.name}
                            </Typography>
                            {pool.count > 0 && (
                              <Chip
                                size="small"
                                label={`${pool.count} members`}
                                sx={{ fontSize: 11, height: 20, bgcolor: "#EDE9FE", color: "#6D28D9", fontWeight: 800 }}
                              />
                            )}
                          </Stack>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* 2. Source Departments: ALWAYS MULTI-SELECT */}
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth size="small">
                    <InputLabel id="seq-source-depts-label">Source Departments (Multi-Select Always)</InputLabel>
                    <Select
                      labelId="seq-source-depts-label"
                      label="Source Departments (Multi-Select Always)"
                      multiple
                      value={sourceDepartments}
                      onChange={(e) => {
                        const v = e.target.value;
                        setSourceDepartments(typeof v === "string" ? v.split(",") : v);
                      }}
                      renderValue={(selected) => {
                        const totalAvailable = (matrixData.departments || []).length;
                        if (selected.length === 0) {
                          return <span style={{ color: "#94A3B8" }}>All Departments (No filter)</span>;
                        }
                        if (selected.length === totalAvailable && totalAvailable > 1) {
                          return `All Departments (${selected.length})`;
                        }
                        return selected.join(", ");
                      }}
                    >
                      {(matrixData.departments || []).map((dept) => (
                        <MenuItem key={dept} value={dept}>
                          <Checkbox checked={sourceDepartments.includes(dept)} size="small" />
                          <ListItemText primary={dept} primaryTypographyProps={{ fontSize: 13, fontWeight: 600 }} />
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  {/* Multi-Department Action Controls */}
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.8 }}>
                    <Button
                      size="small"
                      onClick={() => setSourceDepartments([...(matrixData.departments || [])])}
                      sx={{ fontSize: 11, p: "1px 6px", minWidth: 0, textTransform: "none", fontWeight: 700 }}
                    >
                      Select All
                    </Button>
                    <Typography color="#CBD5E1">|</Typography>
                    <Button
                      size="small"
                      onClick={() => setSourceDepartments([])}
                      sx={{ fontSize: 11, p: "1px 6px", minWidth: 0, textTransform: "none", fontWeight: 700, color: "#64748B" }}
                    >
                      Clear
                    </Button>
                    <Typography variant="caption" color="#94A3B8" sx={{ ml: "auto" }}>
                      {sourceDepartments.length} of {(matrixData.departments || []).length} depts selected
                    </Typography>
                  </Stack>
                </Grid>

                {/* Quick Department Toggle Chips */}
                {(matrixData.departments || []).length > 0 && (
                  <Grid item xs={12}>
                    <Box sx={{ p: 1.2, borderRadius: 2, bgcolor: "#F8FAFC", border: "1px dashed #CBD5E1" }}>
                      <Typography fontSize={11.5} fontWeight={750} color="#475569" sx={{ mb: 0.8 }}>
                        Quick Department Selector:
                      </Typography>
                      <Stack direction="row" spacing={0.8} flexWrap="wrap" useFlexGap>
                        {(matrixData.departments || []).map((dept) => {
                          const isSelected = sourceDepartments.includes(dept);
                          return (
                            <Chip
                              key={dept}
                              size="small"
                              label={dept}
                              clickable
                              onClick={() => {
                                setSourceDepartments((prev) =>
                                  isSelected ? prev.filter((d) => d !== dept) : [...prev, dept]
                                );
                              }}
                              sx={{
                                fontWeight: 750,
                                fontSize: 11.5,
                                bgcolor: isSelected ? "#EDE9FE" : "#FFFFFF",
                                color: isSelected ? "#6D28D9" : "#64748B",
                                border: isSelected ? "1.5px solid #A78BFA" : "1px solid #E2E8F0",
                                "&:hover": {
                                  bgcolor: isSelected ? "#DDD6FE" : "#F1F5F9",
                                },
                              }}
                            />
                          );
                        })}
                      </Stack>
                    </Box>
                  </Grid>
                )}

                {/* 3. Allocation Target */}
                <Grid item xs={12} sm={12}>
                  <FormControl fullWidth size="small">
                    <InputLabel id="seq-allocation-type-label">Allocation Target</InputLabel>
                    <Select
                      labelId="seq-allocation-type-label"
                      label="Allocation Target"
                      value="leave"
                      disabled
                    >
                      <MenuItem value="leave">
                        📋 Marked Replacements Only (Leaves, Training & Sports requiring cover)
                      </MenuItem>
                    </Select>
                  </FormControl>
                  <Typography variant="caption" sx={{ color: "#059669", fontWeight: 700, mt: 0.5, display: "block" }}>
                    ✓ Protected mode: Only roster duties with verified replacement requirements will be allocated. Multiple/surge allocations are disabled.
                  </Typography>
                </Grid>

                {/* 5. Max Duties per Person */}
                <Grid item xs={12} sm={4}>
                  <TextField
                    type="number"
                    size="small"
                    label="Max Duties per Person"
                    fullWidth
                    value={maxDuties}
                    onChange={(e) => setMaxDuties(e.target.value)}
                    helperText="Prevents overloading any single individual"
                  />
                </Grid>

                {/* 6. Target Shifts */}
                <Grid item xs={12} sm={4}>
                  <FormControl fullWidth size="small">
                    <InputLabel id="seq-target-shifts-label">Target Shifts</InputLabel>
                    <Select
                      labelId="seq-target-shifts-label"
                      multiple
                      label="Target Shifts"
                      value={seqTargetShifts}
                      onChange={(e) => {
                        const v = e.target.value;
                        setSeqTargetShifts(typeof v === "string" ? v.split(",") : v);
                      }}
                      renderValue={(selected) => selected.join(", ")}
                    >
                      <MenuItem value="Morning">Morning Shift</MenuItem>
                      <MenuItem value="Evening">Evening Shift</MenuItem>
                      <MenuItem value="Night">Night Shift</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                {/* 7. Execution Mode */}
                <Grid item xs={12} sm={4}>
                  <FormControl fullWidth size="small">
                    <InputLabel id="seq-mode-label">Execution Mode</InputLabel>
                    <Select
                      labelId="seq-mode-label"
                      label="Execution Mode"
                      value={previewOnly ? "preview" : "live"}
                      onChange={(e) => setPreviewOnly(e.target.value === "preview")}
                    >
                      <MenuItem value="preview">🔍 Simulation Only (Preview first)</MenuItem>
                      <MenuItem value="live">⚡ Live Allocation (Commit to roster & exchange module)</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </Paper>

            {/* Results Display */}
            {seqResults && (
              <Grid container spacing={2}>
                {/* Main Allocations Multi-View Section */}
                <Grid item xs={12} lg={(seqResults.deniedDuties || deniedDutiesList || []).length > 0 ? 8.5 : 12}>
                  <Box
                    sx={{
                      border: "1.5px solid #E2E8F0",
                      borderRadius: 2.5,
                      bgcolor: "#FFFFFF",
                      overflow: "hidden",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    {/* Header with Title, Mode Badge, Commit Button & Layout Switcher */}
                    <Box sx={{ p: 1.5, bgcolor: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" spacing={1}>
                        <Box>
                          <Typography fontWeight={900} fontSize={14.5} color="#1E293B">
                            Allocation Results · {seqResults.allocatedCount} of {seqResults.totalRequirements} Allocated
                          </Typography>
                          <Typography variant="caption" color="#64748B">
                            Source Pool: <b>{seqResults.sourcePool || sourcePool}</b> | Departments:{" "}
                            <b>
                              {(seqResults.sourceDepartments || sourceDepartments).length > 0
                                ? (seqResults.sourceDepartments || sourceDepartments).join(", ")
                                : "All Departments"}
                            </b>
                          </Typography>
                        </Box>
                        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                          <Chip
                            size="small"
                            label={seqResults.previewOnly ? "Simulation Preview" : "Committed to Live Roster"}
                            sx={{
                              bgcolor: seqResults.previewOnly ? "#FEF3C7" : "#DCFCE7",
                              color: seqResults.previewOnly ? "#B45309" : "#166534",
                              fontWeight: 800,
                            }}
                          />
                          {seqResults.previewOnly && seqResults.allocatedCount > 0 && (
                            <Button
                              size="small"
                              variant="outlined"
                              startIcon={<Eye size={14} />}
                              onClick={() => {
                                setSimulatedMatrixPreview(true);
                                setSequentialDialogOpen(false);
                              }}
                              sx={{
                                bgcolor: "#EFF6FF",
                                color: "#2563EB",
                                borderColor: "#93C5FD",
                                fontWeight: 850,
                                fontSize: 11.5,
                                textTransform: "none",
                                borderRadius: 1.8,
                                py: 0.4,
                                "&:hover": { bgcolor: "#DBEAFE", borderColor: "#60A5FA" },
                              }}
                            >
                              Preview on Duty Matrix
                            </Button>
                          )}
                          {seqResults.previewOnly && seqResults.allocatedCount > 0 && (
                            <Button
                              size="small"
                              variant="contained"
                              disabled={seqRunning}
                              onClick={handleCommitSimulation}
                              sx={{
                                bgcolor: "#059669 !important",
                                color: "#FFF",
                                fontWeight: 850,
                                fontSize: 11.5,
                                textTransform: "none",
                                borderRadius: 1.8,
                                py: 0.4,
                              }}
                            >
                              ⚡ Accept & Commit to Live Roster
                            </Button>
                          )}
                        </Stack>
                      </Stack>

                      {/* View Switcher Controls */}
                      <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" sx={{ mt: 1.2, pt: 1, borderTop: "1px dashed #E2E8F0" }}>
                        <Typography fontSize={11.5} fontWeight={800} color="#475569">
                          Layout View:
                        </Typography>
                        <Box sx={{ bgcolor: "#F1F5F9", p: 0.35, borderRadius: 2, display: "flex", gap: 0.5 }}>
                          <Button
                            size="small"
                            onClick={() => setSimResultView("calendar")}
                            startIcon={<Calendar size={13} />}
                            sx={{
                              textTransform: "none",
                              fontSize: 11.5,
                              fontWeight: 800,
                              borderRadius: 1.5,
                              py: 0.3,
                              px: 1.2,
                              bgcolor: simResultView === "calendar" ? "#6D28D9 !important" : "transparent",
                              color: simResultView === "calendar" ? "#FFF" : "#64748B",
                            }}
                          >
                            Shift Calendar
                          </Button>
                          <Button
                            size="small"
                            onClick={() => setSimResultView("members")}
                            startIcon={<Users size={13} />}
                            sx={{
                              textTransform: "none",
                              fontSize: 11.5,
                              fontWeight: 800,
                              borderRadius: 1.5,
                              py: 0.3,
                              px: 1.2,
                              bgcolor: simResultView === "members" ? "#6D28D9 !important" : "transparent",
                              color: simResultView === "members" ? "#FFF" : "#64748B",
                            }}
                          >
                            All Team Members
                          </Button>
                          <Button
                            size="small"
                            onClick={() => setSimResultView("table")}
                            startIcon={<Clock size={13} />}
                            sx={{
                              textTransform: "none",
                              fontSize: 11.5,
                              fontWeight: 800,
                              borderRadius: 1.5,
                              py: 0.3,
                              px: 1.2,
                              bgcolor: simResultView === "table" ? "#6D28D9 !important" : "transparent",
                              color: simResultView === "table" ? "#FFF" : "#64748B",
                            }}
                          >
                            Detailed List
                          </Button>
                        </Box>
                        {simResultView === "calendar" && (
                          <Typography variant="caption" color="#6D28D9" fontWeight={750} sx={{ ml: 1 }}>
                            🗓️ Date × Shift coverage calendar
                          </Typography>
                        )}
                        {simResultView === "members" && (
                          <Typography variant="caption" color="#6D28D9" fontWeight={750} sx={{ ml: 1 }}>
                            👥 Complete crew member roster with simulated highlights
                          </Typography>
                        )}
                      </Stack>
                    </Box>

                    {/* VIEW 1: SHIFT CALENDAR VIEW (Date × Shift Matrix) */}
                    {simResultView === "calendar" && (() => {
                      const simDates = (matrixData.dates || []).filter(
                        (d) => (!seqStartDate || d >= seqStartDate) && (!seqEndDate || d <= seqEndDate)
                      );
                      const displayDates = simDates.length > 0 ? simDates : (matrixData.dates || []);

                      return (
                        <TableContainer sx={{ flexGrow: 1, maxHeight: 480, overflow: "auto" }}>
                          <Table size="small" stickyHeader>
                            <TableHead>
                              <TableRow sx={{ bgcolor: "#F8FAFC" }}>
                                <TableCell sx={{ fontWeight: 900, color: "#334155", width: 140, bgcolor: "#F8FAFC", position: "sticky", left: 0, zIndex: 3 }}>
                                  Duty / Shift
                                </TableCell>
                                {displayDates.map((d) => (
                                  <TableCell key={d} align="center" sx={{ fontWeight: 800, color: "#1E293B", minWidth: 155, bgcolor: "#F8FAFC" }}>
                                    {dayjs(d).format("DD-MMM")}
                                    <Typography variant="caption" display="block" color="#64748B" fontWeight={700}>
                                      {dayjs(d).format("ddd")}
                                    </Typography>
                                  </TableCell>
                                ))}
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {["Morning", "Evening", "Night"].map((shift) => {
                                const conf = {
                                  Morning: { label: "Morning Shift", time: "08:30 – 14:30", color: "#B45309", bg: "#FEF3C7" },
                                  Evening: { label: "Evening Shift", time: "14:30 – 20:30", color: "#6D28D9", bg: "#EDE9FE" },
                                  Night: { label: "Night Shift", time: "20:30 – 08:30", color: "#1E40AF", bg: "#DBEAFE" },
                                }[shift];
                                return (
                                  <TableRow key={shift} sx={{ "&:hover": { bgcolor: "#F8FAFC" } }}>
                                    <TableCell
                                      sx={{
                                        verticalAlign: "top",
                                        bgcolor: "#FAFAFA",
                                        borderRight: "1px solid #E2E8F0",
                                        position: "sticky",
                                        left: 0,
                                        zIndex: 2,
                                      }}
                                    >
                                      <Typography fontWeight={900} fontSize={12.5} color={conf.color}>
                                        {conf.label}
                                      </Typography>
                                      <Typography variant="caption" color="#64748B" display="block">
                                        {conf.time}
                                      </Typography>
                                    </TableCell>
                                    {displayDates.map((dateStr) => {
                                      const allocs = (seqResults.allocations || []).filter(
                                        (a) => a.date === dateStr && a.shift === shift
                                      );
                                      const unallocs = (seqResults.unallocatedSlots || []).filter(
                                        (u) => u.date === dateStr && (u.shift === shift || u.assignedDuty === shift)
                                      );

                                      return (
                                        <TableCell
                                          key={dateStr}
                                          sx={{
                                            verticalAlign: "top",
                                            borderRight: "1px solid #F1F5F9",
                                            p: 0.8,
                                            minWidth: 155,
                                          }}
                                        >
                                          <Stack spacing={0.8}>
                                            {allocs.map((a, aIdx) => (
                                              <Paper
                                                key={aIdx}
                                                elevation={0}
                                                sx={{
                                                  p: 0.9,
                                                  borderRadius: 1.5,
                                                  bgcolor: "#FAF5FF",
                                                  border: "1.5px solid #DDD6FE",
                                                  borderLeft: "3.5px solid #7C3AED",
                                                }}
                                              >
                                                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.2 }}>
                                                  <Typography fontWeight={900} fontSize={11.5} color="#1E293B" noWrap>
                                                    {a.allocatedEmployeeName}
                                                  </Typography>
                                                  <Chip
                                                    size="small"
                                                    label={a.allocatedGroupName || "Pool"}
                                                    sx={{
                                                      height: 16,
                                                      fontSize: "0.6rem",
                                                      fontWeight: 900,
                                                      bgcolor: "#EDE9FE",
                                                      color: "#6D28D9",
                                                      px: 0.2,
                                                    }}
                                                  />
                                                </Stack>
                                                <Typography variant="caption" display="block" color="#64748B" fontSize={10}>
                                                  ID: {a.allocatedEmployeeId} {a.allocatedDesignation ? `· ${a.allocatedDesignation}` : ""}
                                                </Typography>
                                                <Box sx={{ mt: 0.5, p: 0.5, bgcolor: "#F5F3FF", borderRadius: 1 }}>
                                                  <Typography fontSize={10.5} color="#5B21B6" fontWeight={800} noWrap>
                                                    ⚡ Covers: {a.absenteeName}
                                                  </Typography>
                                                  <Typography variant="caption" color="#7C3AED" fontSize={9.5} display="block">
                                                    ({a.leaveType || a.requirementType || "Absence"})
                                                  </Typography>
                                                </Box>
                                              </Paper>
                                            ))}
                                            {unallocs.map((u, uIdx) => (
                                              <Paper
                                                key={uIdx}
                                                elevation={0}
                                                sx={{
                                                  p: 0.8,
                                                  borderRadius: 1.5,
                                                  bgcolor: "#FEF2F2",
                                                  border: "1px dashed #FCA5A5",
                                                }}
                                              >
                                                <Typography fontSize={10.5} fontWeight={800} color="#DC2626">
                                                  ⚠️ Unallocated Slot
                                                </Typography>
                                                <Typography variant="caption" display="block" color="#991B1B">
                                                  For: {u.absenteeName || u.name} ({u.leaveType || "Leave"})
                                                </Typography>
                                              </Paper>
                                            ))}
                                            {allocs.length === 0 && unallocs.length === 0 && (
                                              <Typography align="center" color="#CBD5E1" fontSize={11} sx={{ py: 1 }}>
                                                —
                                              </Typography>
                                            )}
                                          </Stack>
                                        </TableCell>
                                      );
                                    })}
                                  </TableRow>
                                );
                              })}
                            </TableBody>
                          </Table>
                        </TableContainer>
                      );
                    })()}

                    {/* VIEW 2: ALL TEAM MEMBERS VIEW (Member × Date Matrix) */}
                    {simResultView === "members" && (() => {
                      const simDates = (matrixData.dates || []).filter(
                        (d) => (!seqStartDate || d >= seqStartDate) && (!seqEndDate || d <= seqEndDate)
                      );
                      const displayDates = simDates.length > 0 ? simDates : (matrixData.dates || []);

                      const simulatedEmpIds = new Set(
                        (seqResults.allocations || []).map((a) => String(a.allocatedEmployeeId).trim())
                      );

                      const filteredMembers = allTeamMembers.filter((m) => {
                        if (memberFilterGroup !== "ALL" && m.groupName !== memberFilterGroup) return false;
                        if (onlySimulatedMembers && !simulatedEmpIds.has(String(m.employeeId).trim())) return false;
                        if (memberSearchQuery) {
                          const q = memberSearchQuery.toLowerCase();
                          const n = (m.name || "").toLowerCase();
                          const id = (m.employeeId || "").toLowerCase();
                          return n.includes(q) || id.includes(q);
                        }
                        return true;
                      });

                      return (
                        <Box sx={{ display: "flex", flexDirection: "column", flexGrow: 1, overflow: "hidden" }}>
                          {/* Filter bar */}
                          <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap" sx={{ p: 1.2, bgcolor: "#FAF5FF", borderBottom: "1px solid #EDE9FE" }}>
                            <TextField
                              size="small"
                              placeholder="Search member by name / ID..."
                              value={memberSearchQuery}
                              onChange={(e) => setMemberSearchQuery(e.target.value)}
                              InputProps={{
                                startAdornment: <Search size={14} color="#7C3AED" style={{ marginRight: 6 }} />,
                              }}
                              sx={{ width: 220, bgcolor: "#FFFFFF", "& .MuiInputBase-input": { fontSize: 12, py: 0.6 } }}
                            />
                            <FormControl size="small" sx={{ minWidth: 130, bgcolor: "#FFFFFF" }}>
                              <InputLabel id="dlg-mem-grp-label" sx={{ fontSize: 12 }}>Group</InputLabel>
                              <Select
                                labelId="dlg-mem-grp-label"
                                label="Group"
                                value={memberFilterGroup}
                                onChange={(e) => setMemberFilterGroup(e.target.value)}
                                sx={{ fontSize: 12, height: 32 }}
                              >
                                <MenuItem value="ALL">All Groups</MenuItem>
                                {Array.from(new Set(allTeamMembers.map((m) => m.groupName).filter(Boolean))).map((grp) => (
                                  <MenuItem key={grp} value={grp}>
                                    {grp}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                            <Button
                              size="small"
                              variant={onlySimulatedMembers ? "contained" : "outlined"}
                              onClick={() => setOnlySimulatedMembers((prev) => !prev)}
                              startIcon={<Sparkles size={13} />}
                              sx={{
                                textTransform: "none",
                                fontWeight: 800,
                                fontSize: 11,
                                height: 32,
                                borderRadius: 1.8,
                                bgcolor: onlySimulatedMembers ? "#6D28D9 !important" : "#FFFFFF",
                                color: onlySimulatedMembers ? "#FFF" : "#6D28D9",
                                borderColor: "#C4B5FD",
                              }}
                            >
                              Only Simulated Members ({simulatedEmpIds.size})
                            </Button>
                            <Typography variant="caption" color="#64748B" fontWeight={700} sx={{ ml: "auto" }}>
                              Showing <b>{filteredMembers.length}</b> of {allTeamMembers.length} crew members
                            </Typography>
                          </Stack>

                          {/* Members Table */}
                          <TableContainer sx={{ flexGrow: 1, maxHeight: 440, overflow: "auto" }}>
                            <Table stickyHeader size="small">
                              <TableHead>
                                <TableRow sx={{ bgcolor: "#F8FAFC" }}>
                                  <TableCell sx={{ fontWeight: 900, color: "#334155", width: 180, bgcolor: "#F8FAFC", position: "sticky", left: 0, zIndex: 3 }}>
                                    Team Member
                                  </TableCell>
                                  {displayDates.map((d) => (
                                    <TableCell key={d} align="center" sx={{ fontWeight: 800, color: "#1E293B", minWidth: 130, bgcolor: "#F8FAFC" }}>
                                      {dayjs(d).format("DD-MMM")}
                                      <Typography variant="caption" display="block" color="#64748B">
                                        {dayjs(d).format("ddd")}
                                      </Typography>
                                    </TableCell>
                                  ))}
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {filteredMembers.map((member) => {
                                  const hasAnySim = simulatedEmpIds.has(String(member.employeeId).trim());
                                  return (
                                    <TableRow
                                      key={member.employeeId}
                                      sx={{
                                        bgcolor: hasAnySim ? "#FAF5FF" : "#FFFFFF",
                                        "&:hover": { bgcolor: hasAnySim ? "#F3E8FF" : "#F8FAFC" },
                                      }}
                                    >
                                      <TableCell
                                        sx={{
                                          position: "sticky",
                                          left: 0,
                                          bgcolor: hasAnySim ? "#FAF5FF" : "#FFFFFF",
                                          zIndex: 2,
                                          borderRight: "1px solid #E2E8F0",
                                          p: 0.9,
                                        }}
                                      >
                                        <Stack direction="row" spacing={0.8} alignItems="center">
                                          <Box
                                            sx={{
                                              width: 24,
                                              height: 24,
                                              borderRadius: "50%",
                                              bgcolor: hasAnySim ? "#7C3AED" : "#E2E8F0",
                                              color: hasAnySim ? "#FFF" : "#475569",
                                              display: "grid",
                                              placeItems: "center",
                                              fontSize: 10,
                                              fontWeight: 900,
                                              flexShrink: 0,
                                            }}
                                          >
                                            {member.name ? member.name.charAt(0) : "M"}
                                          </Box>
                                          <Box sx={{ minWidth: 0 }}>
                                            <Typography fontWeight={850} fontSize={11.5} color="#1E293B" noWrap>
                                              {member.name}
                                            </Typography>
                                            <Stack direction="row" spacing={0.5} alignItems="center">
                                              <Typography variant="caption" color="#64748B" fontSize={9.5}>
                                                {member.employeeId}
                                              </Typography>
                                              <Chip
                                                size="small"
                                                label={member.groupName}
                                                sx={{
                                                  height: 14,
                                                  fontSize: "0.55rem",
                                                  fontWeight: 800,
                                                  bgcolor: "#EDE9FE",
                                                  color: "#6D28D9",
                                                  px: 0.1,
                                                }}
                                              />
                                            </Stack>
                                          </Box>
                                        </Stack>
                                      </TableCell>
                                      {displayDates.map((dateStr) => {
                                        const simAlloc = (seqResults.allocations || []).find(
                                          (a) => String(a.allocatedEmployeeId).trim() === String(member.employeeId).trim() && a.date === dateStr
                                        );
                                        if (simAlloc) {
                                          return (
                                            <TableCell
                                              key={dateStr}
                                              align="center"
                                              sx={{
                                                p: 0.5,
                                                bgcolor: "#F5F3FF",
                                                borderRight: "1px solid #DDD6FE",
                                              }}
                                            >
                                              <Box
                                                sx={{
                                                  p: 0.5,
                                                  borderRadius: 1.5,
                                                  bgcolor: "#EDE9FE",
                                                  border: "1.5px solid #8B5CF6",
                                                  boxShadow: "0 1px 3px rgba(139, 92, 246, 0.2)",
                                                }}
                                              >
                                                <Chip
                                                  size="small"
                                                  label={`⚡ ${simAlloc.shift}`}
                                                  sx={{
                                                    height: 17,
                                                    fontSize: "0.62rem",
                                                    fontWeight: 900,
                                                    bgcolor: "#7C3AED",
                                                    color: "#FFFFFF",
                                                    mb: 0.2,
                                                  }}
                                                />
                                                <Typography fontSize={9.5} color="#5B21B6" fontWeight={800} display="block" noWrap>
                                                  For: {simAlloc.absenteeName}
                                                </Typography>
                                                <Typography variant="caption" color="#7C3AED" fontSize={8.5} display="block" noWrap>
                                                  ({simAlloc.leaveType || "Leave"})
                                                </Typography>
                                              </Box>
                                            </TableCell>
                                          );
                                        }

                                        const duty = getMemberDutyOnDate(member.employeeId, dateStr);
                                        if (!duty) {
                                          return (
                                            <TableCell key={dateStr} align="center" sx={{ color: "#CBD5E1", fontSize: 11 }}>
                                              —
                                            </TableCell>
                                          );
                                        }

                                        if (duty.type === "shift") {
                                          const shiftColors = {
                                            Morning: { bg: "#FEF3C7", text: "#92400E" },
                                            Evening: { bg: "#F3E8FF", text: "#6B21A8" },
                                            Night: { bg: "#DBEAFE", text: "#1E40AF" },
                                          }[duty.shift] || { bg: "#F1F5F9", text: "#334155" };
                                          return (
                                            <TableCell key={dateStr} align="center" sx={{ p: 0.5 }}>
                                              <Chip
                                                size="small"
                                                label={duty.shift}
                                                sx={{
                                                  height: 18,
                                                  fontSize: "0.62rem",
                                                  fontWeight: 800,
                                                  bgcolor: shiftColors.bg,
                                                  color: shiftColors.text,
                                                }}
                                              />
                                            </TableCell>
                                          );
                                        }

                                        if (duty.type === "off") {
                                          return (
                                            <TableCell key={dateStr} align="center" sx={{ p: 0.5 }}>
                                              <Chip
                                                size="small"
                                                label="OFF"
                                                sx={{
                                                  height: 17,
                                                  fontSize: "0.6rem",
                                                  fontWeight: 700,
                                                  bgcolor: "#F1F5F9",
                                                  color: "#64748B",
                                                }}
                                              />
                                            </TableCell>
                                          );
                                        }

                                        if (duty.type === "leave") {
                                          return (
                                            <TableCell key={dateStr} align="center" sx={{ p: 0.5 }}>
                                              <Chip
                                                size="small"
                                                label={`Leave (${duty.leaveType})`}
                                                sx={{
                                                  height: 17,
                                                  fontSize: "0.6rem",
                                                  fontWeight: 800,
                                                  bgcolor: "#FEE2E2",
                                                  color: "#DC2626",
                                                }}
                                              />
                                            </TableCell>
                                          );
                                        }

                                        return (
                                          <TableCell key={dateStr} align="center" sx={{ p: 0.5 }}>
                                            <Chip
                                              size="small"
                                              label="General"
                                              sx={{
                                                height: 17,
                                                fontSize: "0.6rem",
                                                fontWeight: 700,
                                                bgcolor: "#F0FDFA",
                                                color: "#0F766E",
                                              }}
                                            />
                                          </TableCell>
                                        );
                                      })}
                                    </TableRow>
                                  );
                                })}
                              </TableBody>
                            </Table>
                          </TableContainer>
                        </Box>
                      );
                    })()}

                    {/* VIEW 3: DETAILED ALLOCATIONS TABLE */}
                    {simResultView === "table" && (
                      <Box sx={{ display: "flex", flexDirection: "column", flexGrow: 1, overflow: "hidden" }}>
                        {seqResults.previewOnly && (simSkippedList.length > 0 || swapSourceRow) && (
                          <Stack direction="row" spacing={0.8} alignItems="center" flexWrap="wrap" sx={{ px: 1.5, py: 0.9, bgcolor: "#FFF7ED", borderBottom: "1px solid #FED7AA" }}>
                            {swapSourceRow && (
                              <Chip
                                size="small"
                                color="info"
                                label={`Swap mode: Select target row to swap with ${swapSourceRow.name} (${swapSourceRow.date} ${swapSourceRow.shift})`}
                                onDelete={() => setSwapSourceRow(null)}
                                sx={{ fontWeight: 800, fontSize: 11 }}
                              />
                            )}
                            {simSkippedList.length > 0 && (
                              <Typography variant="caption" fontWeight={850} color="#9A3412">
                                Skipped (4-iter cooldown):
                              </Typography>
                            )}
                            {simSkippedList.map((sk) => (
                              <Chip
                                key={sk.employeeId}
                                size="small"
                                label={`${sk.name || sk.employeeId} (${sk.employeeId}) · from slot #${sk.skipAfterAllocIndex + 1}`}
                                onDelete={() => {
                                  const nextSk = simSkippedList.filter((item) => item.employeeId !== sk.employeeId);
                                  setSimSkippedList(nextSk);
                                  handleRunSequentialAllocation([], simOverrides, nextSk);
                                }}
                                sx={{ bgcolor: "#FFEDD5", color: "#9A3412", fontWeight: 800, fontSize: 11 }}
                              />
                            ))}
                            {(simSkippedList.length > 0 || Object.keys(simOverrides).length > 0) && (
                              <Button
                                size="small"
                                onClick={() => {
                                  setSimExcludedIds([]);
                                  setSimSkippedList([]);
                                  setSimOverrides({});
                                  setSwapSourceRow(null);
                                  handleRunSequentialAllocation([], {}, []);
                                }}
                                sx={{ textTransform: "none", fontSize: 11, fontWeight: 800, color: "#9A3412", ml: "auto" }}
                              >
                                Reset All
                              </Button>
                            )}
                          </Stack>
                        )}
                      <TableContainer sx={{ flexGrow: 1, maxHeight: 460 }}>
                        {seqResults.allocations?.length > 0 ? (
                          <Table size="small" stickyHeader>
                            <TableHead>
                              <TableRow sx={{ bgcolor: "#F1F5F9" }}>
                                <TableCell sx={{ fontWeight: 900 }}>Date</TableCell>
                                <TableCell sx={{ fontWeight: 900 }}>Shift</TableCell>
                                <TableCell sx={{ fontWeight: 900 }}>Duty / Rejections</TableCell>
                                <TableCell sx={{ fontWeight: 900 }}>Slot Type</TableCell>
                                <TableCell sx={{ fontWeight: 900 }}>Target / Replaced</TableCell>
                                <TableCell sx={{ fontWeight: 900 }}>Allocated Person (Move / Reassign)</TableCell>
                                <TableCell sx={{ fontWeight: 900 }}>Group</TableCell>
                                <TableCell sx={{ fontWeight: 900 }}>Status</TableCell>
                                {seqResults.previewOnly && (
                                  <TableCell sx={{ fontWeight: 900 }} align="center">Action</TableCell>
                                )}
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {seqResults.allocations.map((a, idx) => {
                                const allocGrp = (a.allocatedGroupName && String(a.allocatedGroupName).trim()) || "General";
                                const grp = getGroupStyle(allocGrp);
                                const dutyNum = a.dutyNumber || 1;
                                const rejCnt = Number(a.rejectionCount || 0);
                                const slotKey = a.slotKey || `${a.date}|${a.shift}|${a.applicantId || ""}`;

                                return (
                                  <TableRow key={idx} hover sx={{ bgcolor: a.status === "Allocated" ? "#FAFCFF" : "#FFFBF0" }}>
                                    <TableCell sx={{ fontWeight: 800 }}>{a.date}</TableCell>
                                    <TableCell>
                                      <Chip
                                        size="small"
                                        label={a.shift}
                                        sx={{
                                          height: 20,
                                          fontSize: "0.68rem",
                                          fontWeight: 800,
                                          bgcolor:
                                            a.shift === "Morning"
                                              ? "#FEF3C7"
                                              : a.shift === "Evening"
                                                ? "#EDE9FE"
                                                : "#DBEAFE",
                                          color:
                                            a.shift === "Morning"
                                              ? "#92400E"
                                              : a.shift === "Evening"
                                                ? "#6D28D9"
                                                : "#1E40AF",
                                        }}
                                      />
                                    </TableCell>
                                    <TableCell>
                                      <Stack direction="row" spacing={0.5} alignItems="center" flexWrap="wrap">
                                        <Chip
                                          size="small"
                                          label={`Duty #${dutyNum}`}
                                          sx={{
                                            fontSize: 10.5,
                                            fontWeight: 800,
                                            bgcolor: dutyNum > 1 ? "#FEF3C7" : "#F0F9FF",
                                            color: dutyNum > 1 ? "#B45309" : "#0369A1",
                                            border: dutyNum > 1 ? "1px solid #FCD34D" : "1px solid #BAE6FD",
                                          }}
                                        />
                                        {rejCnt > 0 && (
                                          <Tooltip title="Click to view all rejections in current cycle">
                                            <Chip
                                              size="small"
                                              clickable
                                              onClick={() => setRejectionDetailModal({
                                                name: a.allocatedEmployeeName,
                                                employeeId: a.allocatedEmployeeId,
                                                count: rejCnt,
                                                items: a.cycleRejections || [],
                                              })}
                                              label={`${rejCnt} Rej`}
                                              sx={{
                                                fontSize: 10.5,
                                                fontWeight: 900,
                                                cursor: "pointer",
                                                bgcolor: rejCnt >= 3 ? "#DC2626" : "#FEE2E2",
                                                color: rejCnt >= 3 ? "#FFFFFF" : "#B91C1C",
                                                border: "1px solid #F87171",
                                              }}
                                            />
                                          </Tooltip>
                                        )}
                                      </Stack>
                                    </TableCell>
                                    <TableCell>
                                      <Chip
                                        size="small"
                                        variant="outlined"
                                        label={a.slotType || "Replacement"}
                                        sx={{
                                          fontWeight: 750,
                                          fontSize: 11,
                                          borderColor: a.slotType === "Surge Coverage" ? "#93C5FD" : "#FDE68A",
                                          color: a.slotType === "Surge Coverage" ? "#1D4ED8" : "#B45309",
                                        }}
                                      />
                                    </TableCell>
                                    <TableCell>{a.replacedEmployee || a.absenteeName}</TableCell>
                                    <TableCell sx={{ fontWeight: 850, color: "#6D28D9" }}>
                                      {seqResults.previewOnly && (seqResults.eligibleCandidates || []).length > 0 ? (
                                        <Select
                                          size="small"
                                          value={a.allocatedEmployeeId || ""}
                                          onChange={(e) => {
                                            const nextEmp = e.target.value;
                                            const nextOv = { ...simOverrides, [slotKey]: nextEmp };
                                            setSimOverrides(nextOv);
                                            handleRunSequentialAllocation(simExcludedIds, nextOv, simSkippedList);
                                          }}
                                          sx={{ minWidth: 210, fontSize: 12, fontWeight: 800, bgcolor: "#FFFFFF" }}
                                        >
                                          {(seqResults.eligibleCandidates || []).map((c) => (
                                            <MenuItem key={c.employeeId} value={c.employeeId} sx={{ fontSize: 12 }}>
                                              {c.name} ({c.employeeId}) · D{c.dutyCount}{c.rejectionCount > 0 ? ` · ${c.rejectionCount} Rej` : ""}
                                            </MenuItem>
                                          ))}
                                        </Select>
                                      ) : (
                                        <>
                                          {a.allocatedEmployeeName} ({a.allocatedEmployeeId})
                                          {a.allocatedDesignation && (
                                            <Typography variant="caption" display="block" color="#64748B">
                                              {a.allocatedDesignation}
                                            </Typography>
                                          )}
                                        </>
                                      )}
                                    </TableCell>
                                    <TableCell>
                                      <Chip
                                        size="small"
                                        label={allocGrp}
                                        sx={{
                                          height: 19,
                                          fontSize: "0.68rem",
                                          fontWeight: 900,
                                          bgcolor: grp.badgeBg,
                                          color: grp.badgeText,
                                          border: `1px solid ${grp.badgeBorder}`,
                                          borderRadius: "4px",
                                        }}
                                      />
                                    </TableCell>
                                    <TableCell>
                                      <Chip
                                        size="small"
                                        label={a.isOverridden ? "Moved" : a.status}
                                        sx={{
                                          bgcolor: a.status === "Allocated" ? "#DCFCE7" : (a.isOverridden ? "#DBEAFE" : "#FEF3C7"),
                                          color: a.status === "Allocated" ? "#166534" : (a.isOverridden ? "#1D4ED8" : "#B45309"),
                                          fontWeight: 800,
                                        }}
                                      />
                                    </TableCell>
                                    {seqResults.previewOnly && (
                                      <TableCell align="center">
                                        <Stack direction="row" spacing={0.5} justifyContent="center">
                                          <Button
                                            size="small"
                                            variant={swapSourceRow?.slotKey === slotKey ? "contained" : "outlined"}
                                            color={swapSourceRow && swapSourceRow.slotKey !== slotKey ? "info" : "primary"}
                                            onClick={() => {
                                              const empId = String(a.allocatedEmployeeId || "").trim();
                                              if (!empId) return;
                                              if (!swapSourceRow) {
                                                setSwapSourceRow({
                                                  slotKey,
                                                  employeeId: empId,
                                                  name: a.allocatedEmployeeName,
                                                  date: a.date,
                                                  shift: a.shift,
                                                });
                                              } else if (swapSourceRow.slotKey === slotKey) {
                                                setSwapSourceRow(null);
                                              } else {
                                                const nextOv = {
                                                  ...simOverrides,
                                                  [swapSourceRow.slotKey]: empId,
                                                  [slotKey]: swapSourceRow.employeeId,
                                                };
                                                setSimOverrides(nextOv);
                                                setSwapSourceRow(null);
                                                handleRunSequentialAllocation(simExcludedIds, nextOv, simSkippedList);
                                              }
                                            }}
                                            sx={{ textTransform: "none", fontSize: 11, fontWeight: 800, py: 0.25, px: 0.9 }}
                                          >
                                            {swapSourceRow?.slotKey === slotKey
                                              ? "Cancel"
                                              : swapSourceRow
                                                ? "Swap Here"
                                                : "Swap"}
                                          </Button>
                                          <Button
                                            size="small"
                                            variant="outlined"
                                            color="warning"
                                            onClick={() => {
                                              const empId = String(a.allocatedEmployeeId || "").trim();
                                              if (!empId) return;
                                              const nextSk = [
                                                ...simSkippedList.filter((item) => item.employeeId !== empId),
                                                { employeeId: empId, name: a.allocatedEmployeeName || empId, skipAfterAllocIndex: idx },
                                              ];
                                              const nextOv = { ...simOverrides };
                                              delete nextOv[slotKey];
                                              setSimSkippedList(nextSk);
                                              setSimOverrides(nextOv);
                                              setSwapSourceRow(null);
                                              handleRunSequentialAllocation([], nextOv, nextSk);
                                            }}
                                            sx={{ textTransform: "none", fontSize: 11, fontWeight: 800, py: 0.25, px: 0.9 }}
                                          >
                                            Skip
                                          </Button>
                                        </Stack>
                                      </TableCell>
                                    )}
                                  </TableRow>
                                );
                              })}
                            </TableBody>
                          </Table>
                        ) : (
                          <Box sx={{ p: 3, textAlign: "center", color: "#64748B" }}>
                            No slots were allocated. Check if replacement requirements exist or surge strength is enabled.
                          </Box>
                        )}
                      </TableContainer>
                      </Box>
                    )}

                    {seqResults.unallocatedSlots?.length > 0 && (
                      <Box sx={{ p: 1.5, bgcolor: "#FFFBEB", borderTop: "1px solid #FEF3C7" }}>
                        <Typography fontSize={12} color="#92400E" fontWeight={750}>
                          ⚠️ {seqResults.unallocatedSlots.length} slot(s) could not be allocated: candidate pool exhausted or staff already on duty.
                        </Typography>
                      </Box>
                    )}
                  </Box>
                </Grid>

                {/* Side Panel: Denied / Refused Duties */}
                <Grid item xs={12} lg={3.5}>
                  <Box
                    sx={{
                      border: "1.5px solid #FECACA",
                      borderRadius: 2.5,
                      bgcolor: "#FFFDFD",
                      overflow: "hidden",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <Box sx={{ p: 1.5, bgcolor: "#FEF2F2", borderBottom: "1px solid #FECACA" }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Stack direction="row" spacing={1} alignItems="center">
                          <ShieldAlert size={18} color="#DC2626" />
                          <Typography fontWeight={900} fontSize={13.5} color="#991B1B">
                            Denied / Refused Duties
                          </Typography>
                        </Stack>
                        <Chip
                          size="small"
                          label={`${(seqResults.deniedDuties || deniedDutiesList || []).length} Refusals`}
                          sx={{
                            height: 20,
                            fontSize: "0.68rem",
                            fontWeight: 900,
                            bgcolor: "#DC2626",
                            color: "#FFFFFF",
                          }}
                        />
                      </Stack>
                      <Typography variant="caption" color="#7F1D1D" sx={{ display: "block", mt: 0.3 }}>
                        Staff who declined / refused replacement allocation
                      </Typography>
                    </Box>

                    <Box sx={{ p: 1.5, flexGrow: 1, maxHeight: 460, overflowY: "auto" }}>
                      {(seqResults.deniedDuties || deniedDutiesList || []).length > 0 ? (
                        <Stack spacing={1.2}>
                          {(seqResults.deniedDuties || deniedDutiesList || []).map((denial, dIdx) => (
                            <Paper
                              key={dIdx}
                              elevation={0}
                              sx={{
                                p: 1.4,
                                borderRadius: 2,
                                bgcolor: "#FFFFFF",
                                border: "1px solid #FCA5A5",
                                boxShadow: "0 1px 3px rgba(220, 38, 38, 0.08)",
                              }}
                            >
                              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.6 }}>
                                <Chip
                                  size="small"
                                  label={`${denial.date} · ${denial.shift}`}
                                  sx={{
                                    height: 19,
                                    fontSize: "0.68rem",
                                    fontWeight: 800,
                                    bgcolor: "#FEE2E2",
                                    color: "#991B1B",
                                  }}
                                />
                                <Chip
                                  size="small"
                                  label={denial.isInPeriod ? "In Period" : "Past Record"}
                                  sx={{
                                    height: 18,
                                    fontSize: "0.62rem",
                                    fontWeight: 800,
                                    bgcolor: denial.isInPeriod ? "#DC2626" : "#E2E8F0",
                                    color: denial.isInPeriod ? "#FFFFFF" : "#475569",
                                  }}
                                />
                              </Stack>

                              <Typography fontWeight={850} fontSize={13} color="#1E293B">
                                {denial.employeeName}
                                <Typography component="span" fontSize={11.5} color="#64748B" sx={{ ml: 0.6 }}>
                                  ({denial.employeeId})
                                </Typography>
                              </Typography>

                              <Box
                                sx={{
                                  mt: 0.8,
                                  p: 0.8,
                                  bgcolor: "#FEF2F2",
                                  borderRadius: 1.5,
                                  borderLeft: "3px solid #EF4444",
                                }}
                              >
                                <Typography fontSize={11.5} color="#991B1B" fontStyle="italic">
                                  "{denial.reason || "Duty refused / denied without specific note"}"
                                </Typography>
                              </Box>

                              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 0.8 }}>
                                <Typography variant="caption" color="#94A3B8" fontSize={10.5}>
                                  By: {denial.deniedByRole || "Staff"} ({denial.deniedBy || denial.employeeId})
                                </Typography>
                                {denial.createdAt && (
                                  <Typography variant="caption" color="#94A3B8" fontSize={10.5}>
                                    {denial.createdAt}
                                  </Typography>
                                )}
                              </Stack>
                            </Paper>
                          ))}
                        </Stack>
                      ) : (
                        <Box sx={{ p: 4, textAlign: "center" }}>
                          <CheckCircle2 size={32} color="#10B981" style={{ margin: "0 auto 8px" }} />
                          <Typography fontSize={13} fontWeight={800} color="#065F46">
                            No Refusals on Record
                          </Typography>
                          <Typography variant="caption" color="#64748B" display="block">
                            No duties were denied or declined during this period.
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  </Box>
                </Grid>
              </Grid>)}
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2, bgcolor: "#FFFFFF" }}>
          <Button disabled={seqRunning} onClick={() => setSequentialDialogOpen(false)}>
            Close
          </Button>
          <Button
            variant="contained"
            disabled={seqRunning || (sourcePool === "departments" && sourceDepartments.length === 0)}
            onClick={handleRunSequentialAllocation}
            sx={{
              bgcolor: previewOnly ? "#2563EB !important" : "#6D28D9 !important",
              fontWeight: 850,
              textTransform: "none",
            }}
          >
            {seqRunning
              ? "Running Algorithm..."
              : previewOnly
                ? "Simulate Allocation"
                : "Commit Live Allocation"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* DEPLOY REPLACEMENT & RECORD C-OFF DIALOG */}
      <Dialog
        open={deployModalOpen}
        onClose={() => !deploySaving && setDeployModalOpen(false)}
        fullWidth
        maxWidth="sm"
        slotProps={{
          paper: { sx: { borderRadius: "22px !important", p: 1, background: "#FAF9FF !important" } },
        }}
      >
        <DialogTitle sx={{ fontWeight: 900, pb: 1 }}>
          <Stack direction="row" alignItems="center" spacing={1.2}>
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: "10px",
                bgcolor: "#EDE9FE",
                color: "#6D28D9",
                display: "grid",
                placeItems: "center",
              }}
            >
              <Sparkles size={20} />
            </Box>
            <Box>
              <Typography fontWeight={900} fontSize={17} color="#1E1B4B">
                Deploy Replacement & Credit C-OFF
              </Typography>
              <Typography variant="body2" color="#64748B">
                Integrated with Replacement Module · Records C-OFF in database for employee to avail
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>

        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {/* 1. Target Replaced Person / Leave Info */}
            <Paper
              variant="outlined"
              sx={{
                p: 1.8,
                borderRadius: 3,
                bgcolor: "#FFFBEB",
                borderColor: "#FDE68A",
              }}
            >
              <Stack spacing={1}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography fontSize={11} fontWeight={900} color="#B45309" sx={{ letterSpacing: 0.5 }}>
                    LEAVE DUTY TO BE REPLACED
                  </Typography>
                  <Chip
                    size="small"
                    label={deploySlot.shift}
                    sx={{ fontWeight: 900, bgcolor: "#FEF3C7", color: "#92400E" }}
                  />
                </Stack>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                  <Box>
                    <Typography fontSize={14.5} fontWeight={900} color="#0F172A">
                      {deployLeave?.name || "Leave Applicant"}
                    </Typography>
                    <Typography fontSize={12} color="#64748B" fontWeight={700}>
                      ID: {deployLeave?.employeeId} · {deployLeave?.designation || "Staff"}
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: "right" }}>
                    <Chip
                      size="small"
                      label={deployLeave?.leaveType || "Leave"}
                      sx={{ bgcolor: "#FEE2E2", color: "#991B1B", fontWeight: 800 }}
                    />
                    <Typography fontSize={11} color="#64748B" sx={{ mt: 0.4 }}>
                      Date: {dayjs(deploySlot.date).format("DD-MMM-YYYY")}
                    </Typography>
                  </Box>
                </Stack>
              </Stack>
            </Paper>

            {/* 2. Replacement Candidate Selector */}
            <Paper
              variant="outlined"
              sx={{
                p: 1.8,
                borderRadius: 3,
                bgcolor: "#FFFFFF",
                borderColor: "#E2E8F0",
              }}
            >
              <Stack spacing={1.5}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography fontSize={11} fontWeight={900} color="#475569" sx={{ letterSpacing: 0.5 }}>
                    REPLACEMENT CANDIDATE (DEPLOYED PERSON)
                  </Typography>
                  {deployCandidate && (
                    <Chip
                      size="small"
                      label="Dragged Candidate"
                      sx={{ fontWeight: 850, bgcolor: "#EDE9FE", color: "#6D28D9" }}
                    />
                  )}
                </Stack>

                {deployCandidate ? (
                  <Box sx={{ p: 1.2, bgcolor: "#F8FAFC", borderRadius: 2, border: "1px solid #E2E8F0" }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Box>
                        <Typography fontSize={14} fontWeight={900} color="#0F172A">
                          {deployCandidate.name || deployCandidate.employeeId}
                        </Typography>
                        <Typography fontSize={11.5} color="#64748B">
                          ID: {deployCandidate.employeeId} · Current: {deployCandidate.sourceDuty || "Off / Rest Pool"}
                        </Typography>
                      </Box>
                      <Button
                        size="small"
                        onClick={() => setDeployCandidate(null)}
                        sx={{ fontSize: 11, textTransform: "none", color: "#6D28D9", fontWeight: 800 }}
                      >
                        Change Candidate
                      </Button>
                    </Stack>
                  </Box>
                ) : (
                  <Autocomplete
                    options={deployCandidateOptions}
                    loading={deployCandidateLoading}
                    getOptionLabel={(opt) =>
                      typeof opt === "string"
                        ? opt
                        : `${opt.name || opt.employeeId} (${opt.employeeId}) · ${opt.assignedDuty || "Duty"}`
                    }
                    onChange={(e, val) => {
                      if (val) {
                        setDeployCandidate({
                          employeeId: val.employeeId,
                          name: val.name,
                          designation: val.designation,
                          sourceDuty: val.assignedDuty,
                          groupName: val.groupName,
                        });
                      }
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        size="small"
                        label="Select from Available Candidates on this Date"
                        placeholder="Search employee name or ID"
                      />
                    )}
                  />
                )}
              </Stack>
            </Paper>

            {/* 3. C-OFF Database Creation & Policy Guarantee */}
            <Paper
              variant="outlined"
              sx={{
                p: 1.8,
                borderRadius: 3,
                bgcolor: "#F0FDF4",
                borderColor: "#BBF7D0",
              }}
            >
              <Stack spacing={1}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <CheckCircle2 size={16} color="#16A34A" />
                  <Typography fontSize={12} fontWeight={900} color="#15803D">
                    C-OFF DATABASE RECORD BUILDING
                  </Typography>
                </Stack>
                <Typography fontSize={11.5} color="#166534" sx={{ lineHeight: 1.5 }}>
                  Deploying this replacement creates an official credit in <strong>compensatory_off_collection</strong> with 1-year validity. The employee will immediately see this credit in their <strong>C-OFF Ledger</strong> and can avail it in Leave Management.
                </Typography>
                <FormControl size="small" sx={{ mt: 0.5 }}>
                  <InputLabel>Replacement Mode</InputLabel>
                  <Select
                    value={deployMode}
                    label="Replacement Mode"
                    onChange={(e) => setDeployMode(e.target.value)}
                    sx={{ bgcolor: "#FFFFFF", borderRadius: 2 }}
                  >
                    <MenuItem value="normal">
                      Single Duty / Shift Reassignment (No extra C-OFF)
                    </MenuItem>
                    <MenuItem value="double" sx={{ fontWeight: 800 }}>
                      ⭐ Double Duty (General Shift or Added Pool - Awards 1 C-OFF Credit in Database)
                    </MenuItem>
                  </Select>
                </FormControl>
              </Stack>
            </Paper>

            {/* 4. Notes & Details */}
            <TextField
              size="small"
              label="Reason / Notes"
              fullWidth
              value={deployReason}
              onChange={(e) => setDeployReason(e.target.value)}
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2, bgcolor: "#FFFFFF" }}>
          <Button disabled={deploySaving} onClick={() => setDeployModalOpen(false)} sx={{ fontWeight: 700 }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            disabled={deploySaving || !deployCandidate?.employeeId}
            onClick={handleDeploySubmit}
            sx={{
              bgcolor: "#059669 !important",
              color: "#FFF",
              fontWeight: 900,
              textTransform: "none",
              borderRadius: 2,
              px: 2.5,
              py: 0.8,
              boxShadow: "0 4px 14px rgba(5, 150, 105, 0.35)",
            }}
          >
            {deploySaving ? <CircularProgress size={18} color="inherit" /> : "Deploy Replacement & Create C-OFF"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ASSIGN TEMPORARY / ACTING SIC DIALOG (Like Manual Replacement Module) */}
      <Dialog
        open={sicDialogOpen}
        onClose={() => !sicSaving && setSicDialogOpen(false)}
        fullWidth
        maxWidth="sm"
        slotProps={{
          paper: {
            sx: {
              borderRadius: "22px !important",
              background: "#FAF9FF !important",
              overflow: "hidden",
            },
          },
        }}
      >
        <DialogTitle
          sx={{
            background: "linear-gradient(135deg, #D97706 0%, #B45309 100%)",
            color: "#FFFFFF",
            p: 2.2,
          }}
        >
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Stack direction="row" alignItems="center" spacing={1.2}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: "10px",
                  bgcolor: "rgba(255, 255, 255, 0.2)",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <Shield size={20} color="#FFFFFF" />
              </Box>
              <Box>
                <Typography fontWeight={900} fontSize={17} color="#FFFFFF">
                  Assign Temporary / Acting SIC
                </Typography>
                <Typography fontSize={11.5} sx={{ color: "rgba(255, 255, 255, 0.85)" }}>
                  Shift-In-Charge designation module · Identical to manual workflow
                </Typography>
              </Box>
            </Stack>
            <IconButton
              size="small"
              onClick={() => setSicDialogOpen(false)}
              sx={{ color: "rgba(255, 255, 255, 0.85)", "&:hover": { bgcolor: "rgba(255, 255, 255, 0.15)" } }}
            >
              <X size={18} />
            </IconButton>
          </Stack>
        </DialogTitle>

        <DialogContent sx={{ p: 2.5, bgcolor: "#FAF9FF" }}>
          <Stack spacing={2.2} sx={{ pt: 1 }}>
            {/* Target SIC on Leave Card */}
            <Paper
              variant="outlined"
              sx={{
                p: 1.8,
                borderRadius: 2.5,
                bgcolor: "#FFFBEB",
                borderColor: "#FDE68A",
              }}
            >
              <Stack spacing={0.8}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography fontSize={11} fontWeight={900} color="#B45309" sx={{ letterSpacing: 0.5 }}>
                    REGULAR SHIFT IN-CHARGE ON LEAVE
                  </Typography>
                  <Chip
                    size="small"
                    label="SIC"
                    sx={{
                      height: 18,
                      fontSize: "0.64rem",
                      fontWeight: 950,
                      bgcolor: "#FEE2E2",
                      color: "#991B1B",
                      border: "1px solid #F87171",
                    }}
                  />
                </Stack>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                  <Box>
                    <Typography fontSize={15} fontWeight={900} color="#0F172A">
                      {selectedSicLeave?.name || "Shift In-Charge"}
                    </Typography>
                    <Typography fontSize={12} color="#64748B" fontWeight={700}>
                      ID: {selectedSicLeave?.employeeId} · Group: {selectedSicLeave?.groupName || "N/A"}
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: "right" }}>
                    <Chip
                      size="small"
                      label={selectedSicLeave?.leaveType || "Leave"}
                      sx={{ bgcolor: "#FEE2E2", color: "#991B1B", fontWeight: 800 }}
                    />
                    <Typography fontSize={11} color="#64748B" sx={{ mt: 0.3 }}>
                      Date: {selectedSicLeave?.date ? dayjs(selectedSicLeave.date).format("DD-MMM-YYYY") : "Selected Date"}
                    </Typography>
                  </Box>
                </Stack>
                {selectedSicLeave?.replacement?.name && (
                  <Box sx={{ mt: 0.5, p: 0.8, bgcolor: "#F0FDF4", borderRadius: 1.5, border: "1px solid #BBF7D0" }}>
                    <Typography fontSize={11} color="#166534" fontWeight={800}>
                      ✓ Replacement Deployed: {selectedSicLeave.replacement.name} ({selectedSicLeave.replacement.employeeId})
                    </Typography>
                  </Box>
                )}
              </Stack>
            </Paper>

            {/* Explanation Alert */}
            <Alert severity="info" sx={{ fontSize: 12 }}>
              Choose from this group/shift or the entire fleet on {selectedSicLeave?.date ? dayjs(selectedSicLeave.date).format("DD-MMM-YYYY") : "the leave date"}. You can assign acting SIC with or without replacement duty; the replacement employee can be a different person. Fleet selection designates SIC without changing the employee roster duty.
            </Alert>

            {/* Candidate Scope Selector */}
            <FormControl fullWidth size="small">
              <InputLabel id="sic-scope-label">Candidate Scope</InputLabel>
              <Select
                labelId="sic-scope-label"
                label="Candidate Scope"
                value={sicScope}
                onChange={(e) => openAssignSicDialog(selectedSicLeave, e.target.value)}
                sx={{ bgcolor: "#FFFFFF", borderRadius: 2 }}
              >
                <MenuItem value="shift">This group and shift</MenuItem>
                <MenuItem value="fleet">Entire fleet (not on leave)</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth size="small">
              <InputLabel id="sic-shift-label">Shift for Acting SIC</InputLabel>
              <Select labelId="sic-shift-label" label="Shift for Acting SIC" value={actingSICShift} onChange={(e) => setActingSICShift(e.target.value)} sx={{ bgcolor: "#FFFFFF", borderRadius: 2 }}>
                <MenuItem value="Morning">Morning shift only</MenuItem>
                <MenuItem value="Evening">Evening shift only</MenuItem>
                <MenuItem value="Night">Night shift only</MenuItem>
                <MenuItem value="All">All shifts (Both)</MenuItem>
              </Select>
            </FormControl>

            {/* Acting SIC Candidate Selector */}
            <FormControl fullWidth size="small">
              <InputLabel id="select-sic-label">Select Acting Shift In-Charge</InputLabel>
              <Select
                labelId="select-sic-label"
                label="Select Acting Shift In-Charge"
                value={selectedSIC}
                onChange={(e) => setSelectedSIC(e.target.value)}
                disabled={sicCandidatesLoading}
                sx={{ bgcolor: "#FFFFFF", borderRadius: 2 }}
              >
                {sicCandidates.length === 0 && (
                  <MenuItem disabled>
                    {sicCandidatesLoading ? "Loading candidates..." : "No available staff for this date and scope"}
                  </MenuItem>
                )}
                {sicCandidates.map((s) => (
                  <MenuItem key={s.employeeId} value={s.employeeId}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ width: "100%" }}>
                      <Box>
                        <Typography fontSize={13} fontWeight={800} color="#0F172A">
                          {s.name || s.employeeId} ({s.employeeId})
                        </Typography>
                        <Typography fontSize={11} color="#64748B">
                          {s.designation || "Staff"} · {s.assignedDuty || "Rostered"}
                        </Typography>
                      </Box>
                      <Chip
                        size="small"
                        label={s.groupName || "Fleet"}
                        sx={{ fontSize: "0.65rem", height: 18, fontWeight: 800 }}
                      />
                    </Stack>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2, bgcolor: "#FFFFFF", borderTop: "1px solid #E2E8F0" }}>
          <Button disabled={sicSaving} onClick={() => setSicDialogOpen(false)} sx={{ fontWeight: 700 }}>
            Skip / Close
          </Button>
          <Button
            variant="contained"
            disabled={sicSaving || !selectedSIC}
            onClick={handleSaveActingSIC}
            sx={{
              background: "linear-gradient(135deg, #D97706 0%, #B45309 100%) !important",
              color: "#FFF",
              fontWeight: 900,
              textTransform: "none",
              borderRadius: 2,
              px: 2.5,
              py: 0.8,
              boxShadow: "0 4px 14px rgba(217, 119, 6, 0.35)",
            }}
          >
            {sicSaving ? <CircularProgress size={18} color="inherit" /> : "Assign Acting SIC"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* SHIFT ACTING SIC ASSIGNMENT MODAL (For SIC-less shift or after SIC dragged) */}
      <Dialog
        open={shiftSicModalOpen}
        onClose={() => !shiftSicSaving && setShiftSicModalOpen(false)}
        fullWidth
        maxWidth="sm"
        slotProps={{
          paper: {
            sx: {
              borderRadius: "20px !important",
              overflow: "hidden",
              boxShadow: "0 24px 80px rgba(15, 23, 42, 0.2)",
            },
          },
        }}
      >
        <DialogTitle
          sx={{
            background: "linear-gradient(105deg, #78350F 0%, #D97706 60%, #B45309 100%)",
            color: "#FFF",
            px: 3,
            py: 2,
          }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: "10px",
                  bgcolor: "rgba(255, 255, 255, 0.18)",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <Shield size={20} color="#FFF" />
              </Box>
              <Box>
                <Typography fontSize={16} fontWeight={900} color="#FFF">
                  Assign Shift In-Charge (Acting SIC)
                </Typography>
                <Typography fontSize={11} sx={{ color: "rgba(255, 255, 255, 0.85)", mt: 0.2 }}>
                  {shiftSicTarget.shift} Shift &bull; {shiftSicTarget.date ? dayjs(shiftSicTarget.date).format("DD-MMM-YYYY (ddd)") : ""}
                </Typography>
              </Box>
            </Stack>
            <IconButton onClick={() => setShiftSicModalOpen(false)} sx={{ color: "#FFF" }}>
              <X size={18} />
            </IconButton>
          </Stack>
        </DialogTitle>

        <DialogContent sx={{ p: 3, bgcolor: "#FAFAF9" }}>
          <Stack spacing={2.2} sx={{ mt: 1 }}>
            {shiftSicTarget.movedSIC && (
              <Alert severity="warning" sx={{ fontSize: 12, borderRadius: 2 }}>
                <strong>{shiftSicTarget.movedSIC.name}</strong> was moved to another shift. Please designate an Acting SIC for this {shiftSicTarget.shift} shift.
              </Alert>
            )}

            <FormControl fullWidth size="small">
              <InputLabel id="select-acting-sic-label">Select Employee for Acting SIC *</InputLabel>
              <Select
                labelId="select-acting-sic-label"
                label="Select Employee for Acting SIC *"
                value={shiftSicSelectedEmpId}
                onChange={(e) => setShiftSicSelectedEmpId(e.target.value)}
              >
                {shiftSicCandidates.map((cand) => (
                  <MenuItem key={cand.employeeId} value={cand.employeeId}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ width: "100%" }}>
                      <Box>
                        <Typography fontSize={13} fontWeight={800} color="#0F172A">
                          {cand.name}
                        </Typography>
                        <Typography fontSize={10} color="#64748B">
                          ID: {cand.employeeId} &bull; {cand.designation || "Staff"}
                        </Typography>
                      </Box>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        {cand.isReplacement && (
                          <Chip
                            size="small"
                            label="Replacement"
                            sx={{ height: 18, fontSize: "0.62rem", fontWeight: 800, bgcolor: "#DCFCE7", color: "#166534", border: "1px solid #86EFAC" }}
                          />
                        )}
                        {cand.groupName && (
                          <Chip
                            size="small"
                            label={cand.groupName}
                            sx={{ height: 18, fontSize: "0.65rem", fontWeight: 800 }}
                          />
                        )}
                      </Stack>
                    </Stack>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              label="Reason / Notes"
              fullWidth
              size="small"
              value={shiftSicReason}
              onChange={(e) => setShiftSicReason(e.target.value)}
              placeholder="e.g. Regular SIC moved to another shift"
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2, bgcolor: "#F5F5F4", borderTop: "1px solid #E7E5E4" }}>
          <Button onClick={() => setShiftSicModalOpen(false)} sx={{ color: "#64748B", fontWeight: 700 }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            disabled={!shiftSicSelectedEmpId || shiftSicSaving}
            onClick={handleSaveShiftActingSic}
            sx={{
              bgcolor: "#D97706",
              "&:hover": { bgcolor: "#B45309" },
              fontWeight: 800,
              px: 2.5,
            }}
          >
            {shiftSicSaving ? "Assigning..." : "Confirm Acting SIC"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Admin Cancel / Deny Replacement Duty with Remarks Dialog */}
      <Dialog
        open={cancelDenyDialog.open}
        onClose={() => !cancelDenyDialog.submitting && setCancelDenyDialog((prev) => ({ ...prev, open: false }))}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle sx={{ fontWeight: 900, color: "#9A3412" }}>
          Cancel / Deny Duty with Remarks
        </DialogTitle>
        <DialogContent dividers>
          <Typography variant="body2" sx={{ mb: 1.5, color: "#334155" }}>
            Cancelling / denying <strong>{cancelDenyDialog.shiftKey}</strong> duty on{" "}
            <strong>{cancelDenyDialog.dateStr}</strong> for{" "}
            <strong>{cancelDenyDialog.employeeName || cancelDenyDialog.employeeId}</strong>.
          </Typography>
          <Autocomplete
            size="small"
            options={onBehalfOptions}
            value={cancelDenyDialog.onBehalfOf}
            onChange={(_, val) => setCancelDenyDialog((prev) => ({ ...prev, onBehalfOf: val }))}
            getOptionLabel={(opt) => `${opt.name} (${opt.employeeId}) - ${opt.department}`}
            isOptionEqualToValue={(opt, val) => opt.employeeId === val.employeeId}
            renderInput={(params) => (
              <TextField
                {...params}
                label="On Behalf Of (Reporting Officer / HOD / Employee)"
                placeholder="Select officer on whose behalf this is denied..."
              />
            )}
            sx={{ mb: 1.5 }}
          />
          <TextField
            autoFocus
            fullWidth
            multiline
            minRows={3}
            required
            label="Remarks / Denial Reason"
            placeholder="e.g., Parallel SAT in progress in SCADA/EMS and Infra"
            value={cancelDenyDialog.reason}
            onChange={(e) => setCancelDenyDialog((prev) => ({ ...prev, reason: e.target.value }))}
          />
        </DialogContent>
        <DialogActions>
          <Button
            disabled={cancelDenyDialog.submitting}
            onClick={() => setCancelDenyDialog((prev) => ({ ...prev, open: false }))}
          >
            Close
          </Button>
          <Button
            variant="contained"
            color="error"
            disabled={!cancelDenyDialog.reason.trim() || cancelDenyDialog.submitting}
            onClick={handleConfirmCancelDenyWithRemarks}
          >
            {cancelDenyDialog.submitting ? "Submitting..." : "Confirm Cancel / Deny"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Duty (Deny by Admin) with Remarks & Mail Snapshot / PDF Dialog */}
      <Dialog
        open={deleteDutyDialog.open}
        onClose={handleCloseDeleteDutyDialog}
        onPaste={handleDeleteDutyPaste}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle sx={{ fontWeight: 900, color: "#991B1B" }}>
          Delete Duty (Deny by Admin)
        </DialogTitle>
        <DialogContent dividers>
          <Typography variant="body2" sx={{ mb: 1.5, color: "#334155" }}>
            Removing <strong>{deleteDutyDialog.shiftKey}</strong> duty on{" "}
            <strong>{deleteDutyDialog.dateStr}</strong> for{" "}
            <strong>{deleteDutyDialog.employeeName || deleteDutyDialog.employeeId}</strong>.
            This will mark the duty as <strong>Denied by Admin</strong> and exclude them from this date.
          </Typography>
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                checked={Boolean(deleteDutyDialog.permanentNoRecord)}
                onChange={(e) =>
                  setDeleteDutyDialog((prev) => ({
                    ...prev,
                    permanentNoRecord: e.target.checked,
                    isAdminRoutineDelete: e.target.checked ? true : prev.isAdminRoutineDelete,
                    onBehalfOf: e.target.checked ? null : prev.onBehalfOf,
                  }))
                }
              />
            }
            label={
              <Typography variant="body2" sx={{ fontWeight: 800, color: "#991B1B" }}>
                Permanent delete (no denial / no audit record kept)
              </Typography>
            }
            sx={{
              mb: 0.5,
              px: 1,
              py: 0.35,
              borderRadius: 1.5,
              bgcolor: deleteDutyDialog.permanentNoRecord ? "#FEF2F2" : "transparent",
              border: deleteDutyDialog.permanentNoRecord ? "1px solid #FCA5A5" : "1px solid transparent",
              display: "flex",
            }}
          />
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                disabled={Boolean(deleteDutyDialog.permanentNoRecord)}
                checked={Boolean(deleteDutyDialog.isAdminRoutineDelete)}
                onChange={(e) =>
                  setDeleteDutyDialog((prev) => ({
                    ...prev,
                    isAdminRoutineDelete: e.target.checked,
                    onBehalfOf: e.target.checked ? null : prev.onBehalfOf,
                  }))
                }
              />
            }
            label={
              <Typography variant="body2" sx={{ fontWeight: 700, color: "#0F766E" }}>
                Not a rejection (shifting / dragging / mistake correction)
              </Typography>
            }
            sx={{ mb: 1, display: "flex" }}
          />
          <Autocomplete
            size="small"
            disabled={Boolean(deleteDutyDialog.isAdminRoutineDelete || deleteDutyDialog.permanentNoRecord)}
            options={onBehalfOptions}
            value={deleteDutyDialog.onBehalfOf}
            onChange={(_, val) => setDeleteDutyDialog((prev) => ({ ...prev, onBehalfOf: val }))}
            getOptionLabel={(opt) => `${opt.name} (${opt.employeeId}) - ${opt.department}`}
            isOptionEqualToValue={(opt, val) => opt.employeeId === val.employeeId}
            renderInput={(params) => (
              <TextField
                {...params}
                label="On Behalf Of (Reporting Officer / HOD / Employee)"
                placeholder="Leave blank for routine Admin delete, or select officer..."
              />
            )}
            sx={{ mb: 1.5 }}
          />
          <TextField
            autoFocus
            fullWidth
            multiline
            minRows={3}
            label="Remarks / Denial Reason (Optional)"
            placeholder="e.g., Mail received from HOD / Urgent departmental work (Ctrl+V to paste mail snapshot below)"
            value={deleteDutyDialog.reason}
            onChange={(e) => setDeleteDutyDialog((prev) => ({ ...prev, reason: e.target.value }))}
            sx={{ mb: 2 }}
          />
          <Box
            sx={{
              p: 1.5,
              border: "1px dashed #94A3B8",
              borderRadius: 2,
              bgcolor: "#F8FAFC",
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={1}>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, color: "#1E293B", display: "block" }}>
                  Upload Mail Snapshot or Supporting Document (Image / PDF)
                </Typography>
                <Typography variant="caption" sx={{ color: "#64748B" }}>
                  Optional · PNG, JPG, WEBP, or PDF (max 10 MB) · Tip: Press Ctrl+V to paste a screenshot
                </Typography>
              </Box>
              <Button
                variant="outlined"
                component="label"
                size="small"
                disabled={deleteDutyDialog.submitting}
              >
                {deleteDutyDialog.file ? "Change File" : "Choose File"}
                <input
                  type="file"
                  hidden
                  accept=".png,.jpg,.jpeg,.webp,.pdf,image/png,image/jpeg,image/webp,application/pdf"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleDeleteDutyFileSelect(f);
                    e.target.value = "";
                  }}
                />
              </Button>
            </Stack>
            {deleteDutyDialog.file && (
              <Box sx={{ mt: 1.5 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between" gap={1}>
                  <Chip
                    size="small"
                    color="primary"
                    variant="outlined"
                    label={`${deleteDutyDialog.file.name} (${Math.max(1, Math.round(deleteDutyDialog.file.size / 1024))} KB)`}
                  />
                  <Button
                    size="small"
                    color="error"
                    onClick={() => {
                      if (deleteDutyDialog.previewUrl) {
                        URL.revokeObjectURL(deleteDutyDialog.previewUrl);
                      }
                      setDeleteDutyDialog((prev) => ({ ...prev, file: null, previewUrl: "" }));
                    }}
                  >
                    Remove
                  </Button>
                </Stack>
                {deleteDutyDialog.previewUrl && (
                  <Box
                    component="img"
                    src={deleteDutyDialog.previewUrl}
                    alt="Mail snapshot preview"
                    sx={{
                      mt: 1,
                      maxHeight: 200,
                      maxWidth: "100%",
                      borderRadius: 1,
                      border: "1px solid #CBD5E1",
                      objectFit: "contain",
                    }}
                  />
                )}
              </Box>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button disabled={deleteDutyDialog.submitting} onClick={handleCloseDeleteDutyDialog}>
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            disabled={deleteDutyDialog.submitting}
            onClick={handleConfirmDeleteDutyAssignment}
          >
            {deleteDutyDialog.submitting
              ? "Deleting..."
              : deleteDutyDialog.permanentNoRecord
              ? "Permanent Delete (No Record)"
              : "Confirm Delete (Deny by Admin)"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Cycle Rejections Detail Modal */}
      <Dialog
        open={Boolean(rejectionDetailModal)}
        onClose={() => setRejectionDetailModal(null)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 900, color: "#991B1B" }}>
          Cycle Rejections — {rejectionDetailModal?.name} ({rejectionDetailModal?.employeeId}) · {rejectionDetailModal?.count || 0} Rejection(s)
        </DialogTitle>
        <DialogContent dividers>
          {(rejectionDetailModal?.items || []).length > 0 ? (
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: "#FEF2F2" }}>
                  <TableCell sx={{ fontWeight: 800 }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Duty / Shift</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Denied By</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Reason</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Recorded On</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rejectionDetailModal.items.map((it, rIdx) => (
                  <TableRow key={rIdx}>
                    <TableCell sx={{ fontWeight: 700 }}>{it.date || "-"}</TableCell>
                    <TableCell>{it.duty || "-"}</TableCell>
                    <TableCell>{it.deniedBy || "-"}</TableCell>
                    <TableCell>{it.reason || "-"}</TableCell>
                    <TableCell sx={{ fontSize: 11, color: "#64748B" }}>
                      {it.timestamp ? String(it.timestamp).slice(0, 19).replace("T", " ") : "-"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <Typography variant="body2" color="text.secondary">
              No detailed rejection entries found in current cycle.
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button variant="contained" onClick={() => setRejectionDetailModal(null)}>
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* 3-Rejection Reporting Officer Alert Dialog */}
      <Dialog
        open={Boolean(threeRejectionAlertModal)}
        onClose={() => setThreeRejectionAlertModal(null)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 900, bgcolor: "#FEF2F2", color: "#991B1B" }}>
          3-Rejection Cycle Alert (4-Iteration Cooldown)
        </DialogTitle>
        <DialogContent dividers>
          <Alert severity="warning" sx={{ mb: 2, fontWeight: 700 }}>
            {threeRejectionAlertModal?.message ||
              `${threeRejectionAlertModal?.employeeName} has reached ${threeRejectionAlertModal?.count || 3} rejections in the current cycle and will be deferred for 4 iterations.`}
          </Alert>
          {(threeRejectionAlertModal?.items || []).map((it, i) => (
            <Typography key={i} variant="caption" display="block" sx={{ py: 0.4, borderBottom: "1px solid #F1F5F9" }}>
              <b>{it.date}</b> ({it.duty || "Shift"}) — {it.reason || "No reason"} <i>[{it.deniedBy || "Officer"}]</i>
            </Typography>
          ))}
        </DialogContent>
        <DialogActions>
          <Button variant="contained" color="error" onClick={() => setThreeRejectionAlertModal(null)}>
            Acknowledge
          </Button>
        </DialogActions>
      </Dialog>

      {/* Change Duty Date (No Rejection) Dialog */}
      <Dialog
        open={changeDateDialog.open}
        onClose={() => !changeDateDialog.submitting && setChangeDateDialog((prev) => ({ ...prev, open: false }))}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 900, bgcolor: "#F0FDFA", color: "#115E59" }}>
          Change Assigned Duty Date
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2} sx={{ pt: 0.5 }}>
            <Alert severity="info" sx={{ py: 0.5, fontSize: 12 }}>
              Moves <b>{changeDateDialog.employeeName}</b> ({changeDateDialog.employeeId}) from{" "}
              <b>{changeDateDialog.oldDate}</b> to a new date <b>without recording any rejection</b>.
            </Alert>
            <TextField
              label="New Duty Date"
              type="date"
              size="small"
              fullWidth
              InputLabelProps={{ shrink: true }}
              value={changeDateDialog.newDate}
              onChange={(e) => setChangeDateDialog((prev) => ({ ...prev, newDate: e.target.value, targetKey: "" }))}
            />
            <FormControl size="small" fullWidth>
              <InputLabel>Shift</InputLabel>
              <Select
                label="Shift"
                value={changeDateDialog.newShift}
                onChange={(e) => setChangeDateDialog((prev) => ({ ...prev, newShift: e.target.value }))}
              >
                <MenuItem value="Morning">Morning</MenuItem>
                <MenuItem value="Evening">Evening</MenuItem>
                <MenuItem value="Night">Night</MenuItem>
              </Select>
            </FormControl>
            <FormControl size="small" fullWidth>
              <InputLabel>In Place Of Person (Tag to Leave / Slot)</InputLabel>
              <Select
                label="In Place Of Person (Tag to Leave / Slot)"
                value={changeDateDialog.targetKey}
                onChange={(e) => {
                  const val = e.target.value;
                  const picked = changeDateTargetOptions.find((o) => o.key === val);
                  setChangeDateDialog((prev) => ({
                    ...prev,
                    targetKey: val,
                    newShift: picked?.shift || prev.newShift,
                  }));
                }}
              >
                <MenuItem value="">
                  <em>Unlinked / Standalone Replacement on New Date</em>
                </MenuItem>
                {changeDateTargetOptions.map((opt) => (
                  <MenuItem key={opt.key} value={opt.key}>
                    {opt.employeeName} ({opt.employeeId}) · {opt.shift} · {opt.leaveType}{opt.covered ? " [Covered]" : " [Open]"}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Remarks (Optional)"
              size="small"
              fullWidth
              multiline
              rows={2}
              value={changeDateDialog.reason}
              onChange={(e) => setChangeDateDialog((prev) => ({ ...prev, reason: e.target.value }))}
              placeholder="e.g., Shifted to another day per mutual/operational requirement"
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button
            disabled={changeDateDialog.submitting}
            onClick={() => setChangeDateDialog((prev) => ({ ...prev, open: false }))}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            disabled={changeDateDialog.submitting || !changeDateDialog.newDate}
            onClick={handleConfirmChangeDate}
            sx={{ bgcolor: "#0F766E", "&:hover": { bgcolor: "#115E59" } }}
          >
            {changeDateDialog.submitting ? "Updating..." : "Move Date (No Rejection)"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Upcoming Replacement Duties WhatsApp Modal */}
      <Dialog
        open={upcomingWaDialog.open}
        onClose={() => setUpcomingWaDialog((prev) => ({ ...prev, open: false }))}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 900, bgcolor: "#F0FDF4", color: "#166534", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1 }}>
          <Stack direction="row" spacing={1} alignItems="center">
            <MessageCircle size={18} />
            <span>Upcoming Replacement Duties (WhatsApp)</span>
          </Stack>
          <Stack direction="row" spacing={0.7}>
            {[
              { label: "Next 7 Days", val: 7 },
              { label: "Next 14 Days", val: 14 },
              { label: "All Upcoming", val: 0 },
            ].map((opt) => (
              <Chip
                key={opt.val}
                size="small"
                clickable
                label={opt.label}
                onClick={() => loadUpcomingReplacements(opt.val)}
                sx={{
                  fontWeight: 800,
                  bgcolor: upcomingWaDialog.days === opt.val ? "#16A34A" : "#FFFFFF",
                  color: upcomingWaDialog.days === opt.val ? "#FFFFFF" : "#166534",
                  border: "1px solid #86EFAC",
                }}
              />
            ))}
          </Stack>
        </DialogTitle>
        <DialogContent dividers>
          {upcomingWaDialog.loading ? (
            <Box sx={{ py: 4, textAlign: "center" }}>
              <CircularProgress size={26} />
            </Box>
          ) : (upcomingWaDialog.items || []).length === 0 ? (
            <Alert severity="info">No upcoming replacement duties found for the selected range.</Alert>
          ) : (
            <Grid container spacing={2}>
              <Grid item xs={12} md={7}>
                <TableContainer sx={{ maxHeight: 360, border: "1px solid #E2E8F0", borderRadius: 2 }}>
                  <Table size="small" stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Date</TableCell>
                        <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Shift</TableCell>
                        <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Replacement Person</TableCell>
                        <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>In Place Of</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {upcomingWaDialog.items.map((it, idx) => (
                        <TableRow key={idx} hover>
                          <TableCell sx={{ fontWeight: 700, fontSize: 12 }}>{it.dayLabel}</TableCell>
                          <TableCell>
                            <Chip size="small" label={it.shift} sx={{ fontWeight: 800, fontSize: 11 }} />
                          </TableCell>
                          <TableCell sx={{ fontWeight: 800, color: "#166534", fontSize: 12 }}>
                            {it.employeeName} ({it.employeeId})
                            {it.isActingSIC && (
                              <Chip size="small" label="Acting SIC" sx={{ ml: 0.5, height: 16, fontSize: 9.5, fontWeight: 800, bgcolor: "#FEF3C7", color: "#92400E" }} />
                            )}
                          </TableCell>
                          <TableCell sx={{ fontSize: 12 }}>{it.inPlaceOf || "-"}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Grid>
              <Grid item xs={12} md={5}>
                <Typography variant="caption" fontWeight={800} color="#475569" display="block" sx={{ mb: 0.5 }}>
                  WhatsApp Message Preview ({upcomingWaDialog.items.length} duties):
                </Typography>
                <TextField
                  multiline
                  rows={14}
                  fullWidth
                  size="small"
                  value={upcomingWhatsAppText}
                  InputProps={{ readOnly: true, sx: { fontSize: 12, fontFamily: "monospace", bgcolor: "#F8FAFC" } }}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setUpcomingWaDialog((prev) => ({ ...prev, open: false }))}>
            Close
          </Button>
          <Button
            variant="outlined"
            startIcon={<Copy size={15} />}
            disabled={!upcomingWaDialog.items.length}
            onClick={() => {
              navigator.clipboard.writeText(upcomingWhatsAppText);
              setUpcomingWaDialog((prev) => ({ ...prev, copied: true }));
            }}
          >
            {upcomingWaDialog.copied ? "Copied!" : "Copy Text"}
          </Button>
          <Button
            variant="contained"
            startIcon={<MessageCircle size={15} />}
            disabled={!upcomingWaDialog.items.length}
            onClick={() => {
              window.open(`https://wa.me/?text=${encodeURIComponent(upcomingWhatsAppText)}`, "_blank", "noopener,noreferrer");
            }}
            sx={{ bgcolor: "#16A34A", "&:hover": { bgcolor: "#15803D" } }}
          >
            Send on WhatsApp
          </Button>
        </DialogActions>
      </Dialog>

      {/* Replacement Duty Swapping Modal */}
      <ReplacementSwapModal
        open={swapModalOpen}
        onClose={() => {
          setSwapModalOpen(false);
          setSwapInitialAssignment(null);
        }}
        initialAssignment={swapInitialAssignment}
        onSwapSuccess={() => loadMatrix()}
        startDate={startDate}
        endDate={endDate}
      />
    </Box>
  );
}
