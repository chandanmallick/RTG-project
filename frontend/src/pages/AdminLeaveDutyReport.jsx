import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import {
  CalendarDays,
  Download,
  RefreshCw,
  Repeat2,
  ShieldAlert,
  UserCog,
  X,
} from "lucide-react";
import AppShell from "../components/layout/AppShell";
import api from "../crewLegacy/api";

const todayIso = () => new Date().toISOString().slice(0, 10);
const yearStartIso = () => `${new Date().getFullYear()}-01-01`;

const formatDate = (value) => {
  if (!value) return "—";
  const parsed = new Date(`${String(value).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return String(value);
  return parsed.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

const csvEscape = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;

const formatBreakupText = (breakup = {}) =>
  Object.entries(breakup)
    .map(([k, v]) => `${k}: ${v}`)
    .join("; ");

const SECTIONS = {
  special: {
    title: "Leave During Special Events",
    color: "#B45309",
    tint: "#FEF3C7",
    icon: ShieldAlert,
    subtitle: "Leaves overlapping marked special events (Durga Puja, Diwali, etc.)",
  },
  other: {
    title: "Leave During Other Period",
    color: "#0057B7",
    tint: "#EAF3FC",
    icon: CalendarDays,
    subtitle: "Leaves outside special marked events",
  },
  extra: {
    title: "Double / Off-Day / Holiday Duty",
    color: "#0F766E",
    tint: "#E5F4F0",
    icon: Repeat2,
    subtitle: "Off-day, double, weekend or holiday duty for others",
  },
  admin: {
    title: "Duty Change by Admin",
    color: "#6D28D9",
    tint: "#F3E8FF",
    icon: UserCog,
    subtitle: "Admin/authority duty changes to Night (excl. own exchanges & acting SIC)",
  },
};

function KpiCard({ title, count, subtitle, color, tint, icon: Icon, active, onClick }) {
  return (
    <Paper
      elevation={0}
      onClick={onClick}
      sx={{
        p: 2,
        minWidth: 0,
        borderRadius: 3,
        cursor: "pointer",
        background: tint,
        border: active ? `2px solid ${color}` : `1px solid ${color}33`,
        boxShadow: "none",
        transition: "transform 0.12s ease, border-color 0.12s ease",
        "&:hover": { transform: "translateY(-1px)" },
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
        <Typography sx={{ fontWeight: 900, color: "#0F172A" }}>{title}</Typography>
        <Icon size={19} color={color} />
      </Stack>
      <Typography sx={{ mt: 1, fontSize: 28, fontWeight: 950, color, lineHeight: 1 }}>
        {count ?? 0}
      </Typography>
      <Typography sx={{ mt: 0.6, fontSize: 11.5, color: "#475569", fontWeight: 750 }}>
        {subtitle}
      </Typography>
    </Paper>
  );
}

function CountPill({ count, color, tint, onClick, tooltip }) {
  if (!count) {
    return (
      <Typography sx={{ fontSize: 13, color: "#94A3B8", fontWeight: 600 }}>0</Typography>
    );
  }
  return (
    <Chip
      size="small"
      label={count}
      title={tooltip || "Click to view breakup & details"}
      onClick={onClick}
      sx={{
        minWidth: 38,
        fontWeight: 900,
        fontSize: 13,
        cursor: "pointer",
        bgcolor: tint,
        color,
        border: `1px solid ${color}44`,
        "&:hover": { bgcolor: tint, filter: "brightness(0.95)", transform: "scale(1.04)" },
      }}
    />
  );
}

export default function AdminLeaveDutyReport({ embedded = false, refreshTrigger = 0 }) {
  const [startDate, setStartDate] = useState(yearStartIso);
  const [endDate, setEndDate] = useState(todayIso);
  const [department, setDepartment] = useState("All");
  const [leaveStatus, setLeaveStatus] = useState("Active");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [detailModal, setDetailModal] = useState(null); // { emp, section: 'special'|'other'|'total'|'extra'|'admin' }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [report, setReport] = useState({
    departments: [],
    specialEvents: [],
    summary: {
      employeeCount: 0,
      specialEventLeaveCount: 0,
      otherPeriodLeaveCount: 0,
      totalLeaveCount: 0,
      extraDutyCount: 0,
      adminDutyChangeCount: 0,
    },
    employeeRows: [],
  });

  const loadReport = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/admin/leave-duty-report", {
        params: {
          startDate,
          endDate,
          department: department !== "All" ? department : undefined,
          leaveStatus,
        },
      });
      setReport(data || {});
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to load Leave & Duty Segregation Report");
    } finally {
      setLoading(false);
    }
  }, [startDate, endDate, department, leaveStatus]);

  useEffect(() => {
    loadReport();
  }, [loadReport, refreshTrigger]);

  const filteredEmployees = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (report.employeeRows || []).filter((emp) => {
      if (categoryFilter === "special" && !emp.specialEventLeaveCount) return false;
      if (categoryFilter === "other" && !emp.otherPeriodLeaveCount) return false;
      if (categoryFilter === "extra" && !emp.extraDutyCount) return false;
      if (categoryFilter === "admin" && !emp.adminDutyChangeCount) return false;
      if (!q) return true;
      const hay = [
        emp.employeeId,
        emp.employeeName,
        emp.designation,
        emp.department,
        emp.groupName,
        ...Object.keys(emp.specialEventBreakup || {}),
        ...Object.keys(emp.otherPeriodBreakup || {}),
        ...Object.keys(emp.extraDutyBreakup || {}),
        ...Object.keys(emp.adminDutyChangeBreakup || {}),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [report.employeeRows, categoryFilter, search]);

  const handleExportCsv = () => {
    const headers = [
      "Employee ID",
      "Employee Name",
      "Designation",
      "Department",
      "Leave During Special Events",
      "Special Event Breakup",
      "Leave During Other Period",
      "Other Leave Breakup",
      "Total Leaves",
      "Double / Off-Day / Holiday Duty",
      "Extra Duty Breakup",
      "Duty Change by Admin",
      "Admin Duty Change Breakup",
    ];
    const rows = filteredEmployees.map((emp) => [
      emp.employeeId,
      emp.employeeName,
      emp.designation,
      emp.department,
      emp.specialEventLeaveCount,
      formatBreakupText(emp.specialEventBreakup),
      emp.otherPeriodLeaveCount,
      formatBreakupText(emp.otherPeriodBreakup),
      emp.totalLeaveCount,
      emp.extraDutyCount,
      formatBreakupText(emp.extraDutyBreakup),
      emp.adminDutyChangeCount,
      formatBreakupText(emp.adminDutyChangeBreakup),
    ]);
    const csvContent = [headers.map(csvEscape).join(","), ...rows.map((r) => r.map(csvEscape).join(","))].join("\r\n");
    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `leave_duty_segregation_${startDate}_${endDate}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const toggleCategory = (key) => {
    setCategoryFilter((prev) => (prev === key ? "all" : key));
  };

  const summary = report.summary || {};

  const modalData = useMemo(() => {
    if (!detailModal) return null;
    const { emp, section } = detailModal;
    if (section === "special") {
      return {
        title: `Leave During Special Events · ${emp.employeeName}`,
        subtitle: `${emp.employeeId}${emp.department ? ` • ${emp.department}` : ""} • ${emp.specialEventLeaveCount} leave day(s)`,
        breakup: emp.specialEventBreakup || {},
        color: SECTIONS.special.color,
        tint: SECTIONS.special.tint,
        kind: "leave",
        rows: emp.specialEventLeaves || [],
      };
    }
    if (section === "other") {
      return {
        title: `Leave During Other Period · ${emp.employeeName}`,
        subtitle: `${emp.employeeId}${emp.department ? ` • ${emp.department}` : ""} • ${emp.otherPeriodLeaveCount} leave day(s)`,
        breakup: emp.otherPeriodBreakup || {},
        color: SECTIONS.other.color,
        tint: SECTIONS.other.tint,
        kind: "leave",
        rows: emp.otherPeriodLeaves || [],
      };
    }
    if (section === "total") {
      const combinedBreakup = {
        ...(emp.specialEventLeaveCount ? { "Special Events": emp.specialEventLeaveCount } : {}),
        ...(emp.otherPeriodLeaveCount ? { "Other Period": emp.otherPeriodLeaveCount } : {}),
      };
      const allLeaves = [...(emp.specialEventLeaves || []), ...(emp.otherPeriodLeaves || [])].sort((a, b) =>
        String(b.date || "").localeCompare(String(a.date || "")),
      );
      return {
        title: `All Leaves Breakup · ${emp.employeeName}`,
        subtitle: `${emp.employeeId}${emp.department ? ` • ${emp.department}` : ""} • ${emp.totalLeaveCount} total leave day(s)`,
        breakup: combinedBreakup,
        color: "#0F172A",
        tint: "#F1F5F9",
        kind: "leave",
        rows: allLeaves,
      };
    }
    if (section === "extra") {
      return {
        title: `Double / Off-Day / Holiday Duty · ${emp.employeeName}`,
        subtitle: `${emp.employeeId}${emp.department ? ` • ${emp.department}` : ""} • ${emp.extraDutyCount} duty record(s)`,
        breakup: emp.extraDutyBreakup || {},
        color: SECTIONS.extra.color,
        tint: SECTIONS.extra.tint,
        kind: "extra",
        rows: emp.extraDuties || [],
      };
    }
    return {
      title: `Duty Change by Admin · ${emp.employeeName}`,
      subtitle: `${emp.employeeId}${emp.department ? ` • ${emp.department}` : ""} • ${emp.adminDutyChangeCount} Night change(s) (excl. own exchanges & acting SIC)`,
      breakup: emp.adminDutyChangeBreakup || {},
      color: SECTIONS.admin.color,
      tint: SECTIONS.admin.tint,
      kind: "admin",
      rows: emp.adminDutyChanges || [],
    };
  }, [detailModal]);

  const content = (
    <Stack spacing={2}>
      {!embedded && (
        <Box>
          <Typography sx={{ fontSize: 22, fontWeight: 950, color: "#0F172A" }}>
            Leave &amp; Duty Segregation Report
          </Typography>
          <Typography sx={{ fontSize: 12.5, color: "#64748B", mt: 0.3 }}>
            Consolidated employee-wise table of special-event leaves, regular leaves, extra/off-day/holiday duties, and admin duty changes (excluding own exchanges).
          </Typography>
        </Box>
      )}

      {/* Filters */}
      <Paper elevation={0} sx={{ p: 2, borderRadius: 3, border: "1px solid #E2E8F0" }}>
        <Stack direction={{ xs: "column", md: "row" }} gap={1.5} alignItems={{ md: "center" }}>
          <TextField
            label="From Date"
            type="date"
            size="small"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            sx={{ minWidth: 155 }}
          />
          <TextField
            label="To Date"
            type="date"
            size="small"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            sx={{ minWidth: 155 }}
          />
          <TextField
            select
            label="Department"
            size="small"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            sx={{ minWidth: 190 }}
          >
            <MenuItem value="All">All Departments</MenuItem>
            {(report.departments || []).map((dept) => (
              <MenuItem key={dept} value={dept}>{dept}</MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Leave Status"
            size="small"
            value={leaveStatus}
            onChange={(e) => setLeaveStatus(e.target.value)}
            sx={{ minWidth: 170 }}
          >
            <MenuItem value="Active">Active (Approved + Applied)</MenuItem>
            <MenuItem value="Approved">Approved Only</MenuItem>
            <MenuItem value="Applied">Applied Only</MenuItem>
            <MenuItem value="All">All (Incl. Cancelled/Rejected)</MenuItem>
          </TextField>
          <TextField
            label="Search employee, department, event..."
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ flex: 1, minWidth: 210 }}
          />
          <Button
            variant="outlined"
            startIcon={<RefreshCw size={15} />}
            onClick={loadReport}
            disabled={loading}
            sx={{ textTransform: "none", fontWeight: 850, whiteSpace: "nowrap" }}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            startIcon={<Download size={15} />}
            onClick={handleExportCsv}
            disabled={loading}
            sx={{ textTransform: "none", fontWeight: 850, whiteSpace: "nowrap", bgcolor: "#03624C", "&:hover": { bgcolor: "#024D3C" } }}
          >
            Export CSV
          </Button>
        </Stack>
      </Paper>

      {error && <Alert severity="error">{error}</Alert>}

      {/* KPI Cards (click to filter table to that category) */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }, gap: 2 }}>
        <KpiCard
          title={SECTIONS.special.title}
          count={summary.specialEventLeaveCount}
          subtitle={`${SECTIONS.special.subtitle}${categoryFilter === "special" ? " • Filtered" : ""}`}
          color={SECTIONS.special.color}
          tint={SECTIONS.special.tint}
          icon={SECTIONS.special.icon}
          active={categoryFilter === "special"}
          onClick={() => toggleCategory("special")}
        />
        <KpiCard
          title={SECTIONS.other.title}
          count={summary.otherPeriodLeaveCount}
          subtitle={`${SECTIONS.other.subtitle}${categoryFilter === "other" ? " • Filtered" : ""}`}
          color={SECTIONS.other.color}
          tint={SECTIONS.other.tint}
          icon={SECTIONS.other.icon}
          active={categoryFilter === "other"}
          onClick={() => toggleCategory("other")}
        />
        <KpiCard
          title={SECTIONS.extra.title}
          count={summary.extraDutyCount}
          subtitle={`${SECTIONS.extra.subtitle}${categoryFilter === "extra" ? " • Filtered" : ""}`}
          color={SECTIONS.extra.color}
          tint={SECTIONS.extra.tint}
          icon={SECTIONS.extra.icon}
          active={categoryFilter === "extra"}
          onClick={() => toggleCategory("extra")}
        />
        <KpiCard
          title={SECTIONS.admin.title}
          count={summary.adminDutyChangeCount}
          subtitle={`${SECTIONS.admin.subtitle}${categoryFilter === "admin" ? " • Filtered" : ""}`}
          color={SECTIONS.admin.color}
          tint={SECTIONS.admin.tint}
          icon={SECTIONS.admin.icon}
          active={categoryFilter === "admin"}
          onClick={() => toggleCategory("admin")}
        />
      </Box>

      {/* Active Special Marked Events strip */}
      {(report.specialEvents || []).length > 0 && (
        <Paper elevation={0} sx={{ p: 1.5, borderRadius: 2.5, border: "1px solid #FDE68A", bgcolor: "#FFFBEB" }}>
          <Stack direction="row" flexWrap="wrap" alignItems="center" gap={1}>
            <Typography sx={{ fontSize: 12.5, fontWeight: 850, color: "#92400E", mr: 0.5 }}>
              Special Marked Events in Range:
            </Typography>
            {report.specialEvents.map((ev) => (
              <Chip
                key={ev.id}
                size="small"
                label={`${ev.title} (${formatDate(ev.startDate)} – ${formatDate(ev.endDate)})${ev.leaveBlocked ? " • Blocked" : ""}${ev.negativeMarking === false ? " • Crunch Period: No" : ""}`}
                sx={{
                  bgcolor:
                    ev.negativeMarking === false
                      ? "#F1F5F9"
                      : ev.leaveBlocked
                      ? "#FEE2E2"
                      : "#FEF3C7",
                  color: ev.negativeMarking === false ? "#475569" : "#78350F",
                  fontWeight: 750,
                  border: ev.negativeMarking === false ? "1px dashed #94A3B8" : undefined,
                }}
              />
            ))}
          </Stack>
        </Paper>
      )}

      {/* Single Employee-wise Consolidated Table */}
      <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #E2E8F0", overflow: "hidden" }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ sm: "center" }}
          sx={{ px: 2, py: 1.5, borderBottom: "1px solid #E2E8F0", bgcolor: "#F8FAFC" }}
          spacing={1}
        >
          <Box>
            <Typography sx={{ fontWeight: 950, color: "#0F172A" }}>
              Employee-wise Leave &amp; Duty Summary ({filteredEmployees.length} employees)
            </Typography>
            <Typography sx={{ fontSize: 12, color: "#64748B" }}>
              Click any count badge to view the period/category breakup and detailed records for that employee.
            </Typography>
          </Box>
          {categoryFilter !== "all" && (
            <Button size="small" onClick={() => setCategoryFilter("all")} sx={{ textTransform: "none", fontWeight: 800 }}>
              Show all employees
            </Button>
          )}
        </Stack>

        {loading ? (
          <Box sx={{ p: 6, textAlign: "center" }}>
            <CircularProgress size={28} />
          </Box>
        ) : (
          <TableContainer sx={{ maxHeight: 600 }}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 900 }}>Employee</TableCell>
                  <TableCell sx={{ fontWeight: 900 }}>Department</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 900, color: SECTIONS.special.color }}>
                    Leave During Special Events
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: 900, color: SECTIONS.other.color }}>
                    Leave During Other Period
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: 900 }}>Total Leaves</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 900, color: SECTIONS.extra.color }}>
                    Double / Off-Day / Holiday Duty
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: 900, color: SECTIONS.admin.color }}>
                    Duty Change by Admin
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredEmployees.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 5, color: "#64748B" }}>
                      No matching employee leave or duty records found for the selected range.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredEmployees.map((emp) => (
                    <TableRow key={emp.employeeId} hover>
                      <TableCell>
                        <Typography sx={{ fontSize: 13, fontWeight: 800, color: "#0F172A" }}>
                          {emp.employeeName}
                        </Typography>
                        <Typography sx={{ fontSize: 11.5, color: "#64748B" }}>
                          {emp.employeeId}
                          {emp.designation ? ` • ${emp.designation}` : ""}
                          {emp.groupName ? ` • ${emp.groupName}` : ""}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ fontSize: 12.5 }}>{emp.department || "—"}</TableCell>
                      <TableCell align="center">
                        <CountPill
                          count={emp.specialEventLeaveCount}
                          color={SECTIONS.special.color}
                          tint={SECTIONS.special.tint}
                          tooltip={formatBreakupText(emp.specialEventBreakup)}
                          onClick={() => setDetailModal({ emp, section: "special" })}
                        />
                      </TableCell>
                      <TableCell align="center">
                        <CountPill
                          count={emp.otherPeriodLeaveCount}
                          color={SECTIONS.other.color}
                          tint={SECTIONS.other.tint}
                          tooltip={formatBreakupText(emp.otherPeriodBreakup)}
                          onClick={() => setDetailModal({ emp, section: "other" })}
                        />
                      </TableCell>
                      <TableCell align="center">
                        <CountPill
                          count={emp.totalLeaveCount}
                          color="#0F172A"
                          tint="#F1F5F9"
                          onClick={() => setDetailModal({ emp, section: "total" })}
                        />
                      </TableCell>
                      <TableCell align="center">
                        <CountPill
                          count={emp.extraDutyCount}
                          color={SECTIONS.extra.color}
                          tint={SECTIONS.extra.tint}
                          tooltip={formatBreakupText(emp.extraDutyBreakup)}
                          onClick={() => setDetailModal({ emp, section: "extra" })}
                        />
                      </TableCell>
                      <TableCell align="center">
                        <CountPill
                          count={emp.adminDutyChangeCount}
                          color={SECTIONS.admin.color}
                          tint={SECTIONS.admin.tint}
                          tooltip={formatBreakupText(emp.adminDutyChangeBreakup)}
                          onClick={() => setDetailModal({ emp, section: "admin" })}
                        />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {/* Drill-down Breakup Dialog */}
      <Dialog open={Boolean(modalData)} onClose={() => setDetailModal(null)} fullWidth maxWidth="lg">
        {modalData && (
          <>
            <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", pb: 1 }}>
              <Box>
                <Typography sx={{ fontWeight: 950, fontSize: 17, color: "#0F172A" }}>{modalData.title}</Typography>
                <Typography sx={{ fontSize: 12, color: "#64748B", mt: 0.2 }}>{modalData.subtitle}</Typography>
              </Box>
              <IconButton onClick={() => setDetailModal(null)}>
                <X size={19} />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers>
              <Stack spacing={1.5}>
                {Object.keys(modalData.breakup).length > 0 && (
                  <Stack direction="row" flexWrap="wrap" gap={0.8} alignItems="center">
                    <Typography sx={{ fontSize: 12, fontWeight: 850, color: "#475569", mr: 0.5 }}>
                      Breakup:
                    </Typography>
                    {Object.entries(modalData.breakup).map(([label, count]) => (
                      <Chip
                        key={label}
                        size="small"
                        label={`${label}: ${count}`}
                        sx={{ bgcolor: modalData.tint, color: modalData.color, fontWeight: 850 }}
                      />
                    ))}
                  </Stack>
                )}

                <TableContainer sx={{ maxHeight: 440, border: "1px solid #E2E8F0", borderRadius: 2 }}>
                  {modalData.kind === "leave" && (
                    <Table stickyHeader size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 900 }}>Date</TableCell>
                          <TableCell sx={{ fontWeight: 900 }}>Leave Type</TableCell>
                          <TableCell sx={{ fontWeight: 900 }}>Period / Special Event</TableCell>
                          <TableCell sx={{ fontWeight: 900 }}>Status</TableCell>
                          <TableCell sx={{ fontWeight: 900 }}>Replacement</TableCell>
                          <TableCell sx={{ fontWeight: 900 }}>Reason</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {modalData.rows.map((row) => (
                          <TableRow key={row.id} hover>
                            <TableCell sx={{ whiteSpace: "nowrap", fontWeight: 700 }}>{formatDate(row.date)}</TableCell>
                            <TableCell><Chip size="small" label={row.leaveType || "—"} /></TableCell>
                            <TableCell>
                              {(row.specialEvents || []).length > 0 ? (
                                <Stack direction="row" flexWrap="wrap" gap={0.5}>
                                  {row.specialEvents.map((ev) => (
                                    <Chip key={ev} size="small" label={ev} sx={{ bgcolor: "#FEF3C7", color: "#92400E", fontWeight: 750 }} />
                                  ))}
                                </Stack>
                              ) : row.holidayName ? (
                                <Chip size="small" label={`Holiday: ${row.holidayName}`} variant="outlined" />
                              ) : row.isWeekend ? (
                                <Chip size="small" label="Weekend" variant="outlined" />
                              ) : (
                                "Other Period"
                              )}
                            </TableCell>
                            <TableCell>
                              <Chip size="small" label={row.finalStatus} color={row.finalStatus === "Approved" ? "success" : "warning"} variant="outlined" />
                            </TableCell>
                            <TableCell>{row.replacementName || "—"}</TableCell>
                            <TableCell sx={{ maxWidth: 280 }}>{row.reason || "—"}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}

                  {modalData.kind === "extra" && (
                    <Table stickyHeader size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 900 }}>Date</TableCell>
                          <TableCell sx={{ fontWeight: 900 }}>Category</TableCell>
                          <TableCell sx={{ fontWeight: 900 }}>Duty Transition</TableCell>
                          <TableCell sx={{ fontWeight: 900 }}>Worked For</TableCell>
                          <TableCell sx={{ fontWeight: 900 }}>C-OFF Status</TableCell>
                          <TableCell sx={{ fontWeight: 900 }}>Source / Reason</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {modalData.rows.map((row) => (
                          <TableRow key={row.id} hover>
                            <TableCell sx={{ whiteSpace: "nowrap", fontWeight: 700 }}>{formatDate(row.date)}</TableCell>
                            <TableCell><Chip size="small" label={row.category} sx={{ bgcolor: "#E5F4F0", color: "#0F766E", fontWeight: 750 }} /></TableCell>
                            <TableCell sx={{ whiteSpace: "nowrap" }}>
                              {row.previousDuty || row.assignedDuty ? `${row.previousDuty || "—"} → ${row.assignedDuty || "—"}` : "—"}
                            </TableCell>
                            <TableCell>{row.forEmployee || "—"}</TableCell>
                            <TableCell><Chip size="small" label={row.compOffStatus || "—"} variant="outlined" /></TableCell>
                            <TableCell sx={{ maxWidth: 280 }}>
                              <Typography sx={{ fontSize: 12.5, fontWeight: 750 }}>{row.source}</Typography>
                              {row.reason && <Typography sx={{ fontSize: 11.5, color: "#64748B" }}>{row.reason}</Typography>}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}

                  {modalData.kind === "admin" && (
                    <Table stickyHeader size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 900 }}>Duty Date</TableCell>
                          <TableCell sx={{ fontWeight: 900 }}>Duty Change</TableCell>
                          <TableCell sx={{ fontWeight: 900 }}>Changed By (Admin)</TableCell>
                          <TableCell sx={{ fontWeight: 900 }}>Source</TableCell>
                          <TableCell sx={{ fontWeight: 900 }}>Reason</TableCell>
                          <TableCell sx={{ fontWeight: 900 }}>Changed On</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {modalData.rows.map((row) => (
                          <TableRow key={row.id} hover>
                            <TableCell sx={{ whiteSpace: "nowrap", fontWeight: 700 }}>{formatDate(row.date)}</TableCell>
                            <TableCell sx={{ whiteSpace: "nowrap", fontWeight: 700 }}>
                              {row.previousDuty} → {row.updatedDuty}
                            </TableCell>
                            <TableCell>
                              <Typography sx={{ fontSize: 12.5, fontWeight: 750 }}>{row.changedByName}</Typography>
                              <Typography sx={{ fontSize: 11.5, color: "#64748B" }}>{row.changedBy}</Typography>
                            </TableCell>
                            <TableCell><Chip size="small" label={row.source} sx={{ bgcolor: "#F3E8FF", color: "#6D28D9", fontWeight: 750 }} /></TableCell>
                            <TableCell sx={{ maxWidth: 280 }}>{row.reason || "—"}</TableCell>
                            <TableCell sx={{ whiteSpace: "nowrap", fontSize: 12, color: "#475569" }}>{row.changedOn || "—"}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </TableContainer>
              </Stack>
            </DialogContent>
          </>
        )}
      </Dialog>
    </Stack>
  );

  if (embedded) return content;

  return (
    <AppShell>
      <Box sx={{ p: { xs: 2, md: 3 }, maxWidth: 1480, mx: "auto" }}>{content}</Box>
    </AppShell>
  );
}
