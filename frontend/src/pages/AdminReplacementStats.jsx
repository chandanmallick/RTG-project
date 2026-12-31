import React, { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  LinearProgress,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { RefreshCw, ExternalLink, Award, Download, Trophy, Clock } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import api from "../crewLegacy/api";

const todayStr = () => new Date().toISOString().slice(0, 10);
const yearStartStr = () => `${new Date().getFullYear()}-01-01`;
const monthStartStr = () => `${todayStr().slice(0, 7)}-01`;
const daysAgoStr = (days) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
};

const SOURCE_COLORS = ["#0F766E", "#D97706", "#94A3B8"];
const SHIFT_COLORS = ["#0284C7", "#F59E0B", "#6D28D9", "#64748B"];
const DEPT_COLORS = ["#0F766E", "#0284C7", "#7C3AED", "#D97706", "#059669", "#DB2777", "#6366F1", "#64748B"];
const REJ_COLORS = ["#E11D48", "#F97316", "#D97706", "#9333EA", "#475569", "#0EA5E9"];

const downloadDepartmentExcel = (departmentSupport = [], startDate = "", endDate = "") => {
  const esc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const header = ["Department", "Leave Support", "Training Support", "Total Support", "General Staff", "Norm. Factor (Duties/Emp.)", "Unique Members", "Share (%)"];
  const rowsHtml = departmentSupport.map((d) =>
    `<tr><td>${esc(d.department)}</td><td>${esc(d.leaveCount)}</td><td>${esc(d.trainingCount)}</td><td>${esc(d.supportCount)}</td><td>${esc(d.totalGeneralStaff ?? 0)}</td><td>${esc(d.normalizedFactor ?? 0)}</td><td>${esc(d.uniqueMembers)}</td><td>${esc(d.sharePct)}%</td></tr>`
  ).join("");
  const html = `<html><head><meta charset="utf-8" /></head><body>` +
    `<h3>Department-Wise Replacement Support (${esc(startDate)} to ${esc(endDate)})</h3>` +
    `<table border="1" cellspacing="0" cellpadding="4"><thead><tr>${header.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rowsHtml}</tbody></table>` +
    `</body></html>`;
  const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `department_wise_support_${startDate || "start"}_to_${endDate || "end"}.xls`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

const downloadLeadTimeExcel = (deptLeadTime = [], startDate = "", endDate = "") => {
  const esc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const header = ["Department", "Total Tracked", "On-Time / Advance (>=0d)", "Post-Facto (<0d)", "Avg Days Before", "Min Days", "Max Days", "Same-Day (0d)", "1-3 Days", "4-7 Days", ">7 Days", ">=3d Advance %"];
  const rowsHtml = deptLeadTime.map((d) =>
    `<tr><td>${esc(d.department)}</td><td>${esc(d.totalReplacements)}</td><td>${esc(d.advanceTracked)}</td><td>${esc(d.postFactoCount)}</td><td>${esc(d.avgDaysBefore)}</td><td>${esc(d.minDaysBefore)}</td><td>${esc(d.maxDaysBefore)}</td><td>${esc(d.sameDayCount)}</td><td>${esc(d.oneToThreeDaysCount)}</td><td>${esc(d.fourToSevenDaysCount)}</td><td>${esc(d.overSevenDaysCount)}</td><td>${esc(d.pctAdvance3Plus)}%</td></tr>`
  ).join("");
  const detailHeader = ["Department", "Duty Date", "Notification Sent On", "Days Before", "Type", "Replacement Employee", "Covered For", "Shift"];
  const detailRows = deptLeadTime.flatMap((d) =>
    (d.items || []).map((it) =>
      `<tr><td>${esc(d.department)}</td><td>${esc(it.date)}</td><td>${esc(it.sentOn)}</td><td>${esc(it.daysBefore)}</td><td>${esc(it.type)}</td><td>${esc(it.employeeName)} (${esc(it.employeeId)})</td><td>${esc(it.forEmployee)}</td><td>${esc(it.shift)}</td></tr>`
    )
  ).join("");
  const html = `<html><head><meta charset="utf-8" /></head><body>` +
    `<h3>Department-Wise Replacement Notification Lead Time (${esc(startDate)} to ${esc(endDate)})</h3>` +
    `<table border="1" cellspacing="0" cellpadding="4"><thead><tr>${header.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rowsHtml}</tbody></table><br/>` +
    `<h4>Individual Notification Log</h4>` +
    `<table border="1" cellspacing="0" cellpadding="4"><thead><tr>${detailHeader.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${detailRows}</tbody></table>` +
    `</body></html>`;
  const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `replacement_notification_lead_time_${startDate || "start"}_to_${endDate || "end"}.xls`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export default function AdminReplacementStats({ embedded = false, refreshTrigger = 0 }) {
  const [startDate, setStartDate] = useState(yearStartStr());
  const [endDate, setEndDate] = useState(todayStr());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [data, setData] = useState({
    summary: {},
    otherShiftByShift: [],
    otherShiftByGroup: [],
    crewManagerScorecard: {},
    reportingOfficerRejections: [],
    generalShiftReplacements: [],
    departmentSupport: [],
    reportingOfficerSupport: [],
    departmentRejections: [],
    shiftWiseLeave: [],
    shiftWiseTraining: [],
    topReplacementLeaderboard: [],
    changedDutyLeaderboard: [],
    leadTimeSummary: {},
    departmentLeadTime: [],
  });
  const [leaderboardView, setLeaderboardView] = useState("general");
  const [supportView, setSupportView] = useState("department");
  const [rejectionView, setRejectionView] = useState("department");
  const [detailModal, setDetailModal] = useState({ open: false, title: "", kind: "", items: [] });
  const [officerOptions, setOfficerOptions] = useState([]);
  const [reassignSavingId, setReassignSavingId] = useState("");

  useEffect(() => {
    api.get("/leave/employees")
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : (res.data?.employees || []);
        setOfficerOptions(
          list.map((e) => ({
            employeeId: String(e.employeeId || e.userId || "").trim(),
            name: String(e.name || e.employeeId || "").trim(),
            department: String(e.department || "-").trim(),
          })).filter((e) => e.employeeId).sort((a, b) => a.name.localeCompare(b.name))
        );
      })
      .catch(() => {});
  }, []);

  const handleReassignOnBehalf = async (denialId, newOfficerId) => {
    if (!denialId) return;
    setReassignSavingId(denialId);
    try {
      await api.put(`/admin/duty-denials/${denialId}/on-behalf`, {
        onBehalfOfEmployeeId: newOfficerId || "",
        isAdminRoutineDelete: !newOfficerId,
      });
      await loadStats(startDate, endDate);
      setDetailModal((prev) => ({ ...prev, open: false }));
    } catch {
      // ignore
    } finally {
      setReassignSavingId("");
    }
  };

  const loadStats = async (s = startDate, e = endDate) => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/admin/replacement-support-stats", {
        params: { startDate: s, endDate: e },
      });
      setData(
        res.data || {
          summary: {},
          otherShiftByShift: [],
          otherShiftByGroup: [],
          crewManagerScorecard: {},
          reportingOfficerRejections: [],
          generalShiftReplacements: [],
          departmentSupport: [],
          departmentRejections: [],
        }
      );
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to load replacement & support statistics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats(startDate, endDate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshTrigger]);

  const s = data.summary || {};
  const mgr = data.crewManagerScorecard || {};

  const shiftBreakupText = (data.otherShiftByShift || [])
    .filter((x) => x.totalCount > 0)
    .map((x) => `${x.shift}: ${x.totalCount}`)
    .join(" · ");

  const kpis = [
    {
      label: "Leave Approved (Shift / All)",
      value: `${s.leaveApprovedShift ?? 0} / ${s.leaveApprovedTotal ?? 0}`,
      sub: `Replacement: ${s.leaveReplacementGiven ?? 0}`,
      color: "#0369A1",
      bg: "#E0F2FE",
    },
    {
      label: "Training Days Approved (Shift / All)",
      value: `${s.trainingApprovedShift ?? 0} / ${s.trainingApprovedTotal ?? 0}`,
      sub: `Replacement: ${s.trainingReplacementGiven ?? 0}`,
      color: "#6D28D9",
      bg: "#EDE9FE",
    },
    {
      label: "Total Replacement Given",
      value: `${s.replacementGivenTotal ?? 0} / ${s.totalApprovedShift ?? 0}`,
      sub: `${s.coveragePctShift ?? 0}% of Shift Absences`,
      color: "#047857",
      bg: "#D1FAE5",
    },
    {
      label: "From Other Shift Members",
      value: s.repFromOtherShift ?? 0,
      sub: shiftBreakupText || `Leave: ${s.leaveRepOtherShift ?? 0} · Training: ${s.trRepOtherShift ?? 0}`,
      color: "#0F766E",
      bg: "#CCFBF1",
    },
    {
      label: "From General Shift Members",
      value: s.repFromGeneralShift ?? 0,
      sub: `Leave: ${s.leaveRepGeneral ?? 0} · Training: ${s.trRepGeneral ?? 0}`,
      color: "#B45309",
      bg: "#FEF3C7",
    },
    {
      label: "Total Duty Rejections",
      value: s.totalRejections ?? 0,
      sub: s.routineAdminDeletes > 0 ? `${(data.departmentRejections || []).length} Depts · ${s.routineAdminDeletes} routine excl.` : `${(data.departmentRejections || []).length} Departments`,
      color: "#BE123C",
      bg: "#FFE4E6",
    },
  ];

  const sourcePieData = [
    { name: "Other Shift Members", value: s.repFromOtherShift || 0 },
    { name: "General Shift Members", value: s.repFromGeneralShift || 0 },
    { name: "Without Replacement", value: s.withoutReplacementShift || 0 },
  ].filter((x) => x.value > 0);

  const deptSupportPieData = (data.departmentSupport || [])
    .filter((x) => x.supportCount > 0)
    .map((x) => ({ name: x.department, value: x.supportCount }));

  const deptRejPieData = (data.departmentRejections || [])
    .filter((x) => x.totalCount > 0)
    .map((x) => ({ name: x.department, value: x.totalCount }));

  const shiftLeavePieData = (data.shiftWiseLeave || [])
    .filter((x) => x.count > 0)
    .map((x) => ({ name: x.shift, value: x.count }));

  const shiftTrainingPieData = (data.shiftWiseTraining || [])
    .filter((x) => x.count > 0)
    .map((x) => ({ name: x.shift, value: x.count }));

  const leaderboardRows = leaderboardView === "changed"
    ? (data.changedDutyLeaderboard || [])
    : (data.topReplacementLeaderboard || []);

  return (
    <Box sx={{ p: embedded ? 0 : 2 }}>
      <Paper elevation={0} sx={{ p: 2, borderRadius: 3, border: "1px solid #E2E8F0", mb: 2 }}>
        <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" alignItems={{ md: "center" }} spacing={1.5}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 900, color: "#0F172A" }}>
              Admin Replacement, Scorecard &amp; Department Support Analytics
            </Typography>
            <Typography variant="body2" sx={{ color: "#64748B" }}>
              Leave &amp; Training vs replacement coverage, shift-wise breakup, Crew Manager &amp; Reporting Officer scorecards, department support &amp; rejections.
            </Typography>
          </Box>
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
            <TextField
              type="date"
              size="small"
              label="From"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              type="date"
              size="small"
              label="To"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
            <Button
              size="small"
              variant="outlined"
              onClick={() => {
                const ms = monthStartStr();
                const td = todayStr();
                setStartDate(ms);
                setEndDate(td);
                loadStats(ms, td);
              }}
            >
              This Month
            </Button>
            <Button
              size="small"
              variant="outlined"
              onClick={() => {
                const d30 = daysAgoStr(29);
                const td = todayStr();
                setStartDate(d30);
                setEndDate(td);
                loadStats(d30, td);
              }}
            >
              Last 30D
            </Button>
            <Button
              size="small"
              variant="outlined"
              onClick={() => {
                const ys = yearStartStr();
                const td = todayStr();
                setStartDate(ys);
                setEndDate(td);
                loadStats(ys, td);
              }}
            >
              YTD
            </Button>
            <Button
              size="small"
              variant="contained"
              startIcon={<RefreshCw size={14} />}
              onClick={() => loadStats(startDate, endDate)}
              disabled={loading}
            >
              Apply
            </Button>
          </Stack>
        </Stack>
      </Paper>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {loading ? (
        <Box sx={{ minHeight: 280, display: "grid", placeItems: "center" }}>
          <CircularProgress />
        </Box>
      ) : (
        <Stack spacing={2}>
          {/* KPI Strip */}
          <Grid container spacing={1.5}>
            {kpis.map((k) => (
              <Grid item xs={12} sm={6} md={4} lg={2} key={k.label}>
                <Paper elevation={0} sx={{ p: 1.75, borderRadius: 2.5, border: "1px solid #E2E8F0", bgcolor: k.bg, height: "100%" }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: k.color, display: "block" }}>
                    {k.label}
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 900, color: "#0F172A", my: 0.4 }}>
                    {k.value}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "#475569", fontWeight: 600 }}>
                    {k.sub}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>

          {/* Visual Pie Charts — Single Row (5 Pies) */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(5, 1fr)" },
              gap: 1.5,
            }}
          >
            <Paper elevation={0} sx={{ p: 1.75, borderRadius: 3, border: "1px solid #E2E8F0", height: 365, minWidth: 0, display: "flex", flexDirection: "column" }}>
              <Typography variant="caption" sx={{ fontWeight: 900, color: "#0F172A", display: "block", mb: 0.5, fontSize: 13.5, lineHeight: 1.25 }}>
                Absence Coverage &amp; Source Mix
              </Typography>
              {sourcePieData.length === 0 ? (
                <Box sx={{ height: 290, display: "grid", placeItems: "center", color: "#64748B", fontSize: 13 }}>No data</Box>
              ) : (
                <ResponsiveContainer width="100%" height={305}>
                  <PieChart>
                    <Pie data={sourcePieData} dataKey="value" nameKey="name" cx="50%" cy="42%" innerRadius={36} outerRadius={66} paddingAngle={2} label={{ fontSize: 12, fontWeight: 700 }}>
                      {sourcePieData.map((_, i) => (
                        <Cell key={i} fill={SOURCE_COLORS[i % SOURCE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend iconSize={11} wrapperStyle={{ fontSize: 12, fontWeight: 600, lineHeight: "18px", paddingTop: "8px" }} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </Paper>

            <Paper elevation={0} sx={{ p: 1.75, borderRadius: 3, border: "1px solid #E2E8F0", height: 365, minWidth: 0, display: "flex", flexDirection: "column" }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }} spacing={0.5}>
                <Typography variant="caption" sx={{ fontWeight: 900, color: "#0F172A", fontSize: 13.5, lineHeight: 1.25, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  Dept-Wise Support
                </Typography>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<Download size={11} />}
                  sx={{ py: 0.1, px: 0.75, minWidth: "auto", fontSize: 11, fontWeight: 700, textTransform: "none" }}
                  disabled={!(data.departmentSupport || []).length}
                  onClick={() => downloadDepartmentExcel(data.departmentSupport || [], startDate, endDate)}
                >
                  Excel
                </Button>
              </Stack>
              {deptSupportPieData.length === 0 ? (
                <Box sx={{ height: 290, display: "grid", placeItems: "center", color: "#64748B", fontSize: 13 }}>No data</Box>
              ) : (
                <ResponsiveContainer width="100%" height={305}>
                  <PieChart>
                    <Pie data={deptSupportPieData} dataKey="value" nameKey="name" cx="50%" cy="42%" innerRadius={36} outerRadius={66} paddingAngle={2} label={{ fontSize: 12, fontWeight: 700 }}>
                      {deptSupportPieData.map((_, i) => (
                        <Cell key={i} fill={DEPT_COLORS[i % DEPT_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend iconSize={11} wrapperStyle={{ fontSize: 12, fontWeight: 600, lineHeight: "18px", paddingTop: "8px" }} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </Paper>

            <Paper elevation={0} sx={{ p: 1.75, borderRadius: 3, border: "1px solid #E2E8F0", height: 365, minWidth: 0, display: "flex", flexDirection: "column" }}>
              <Typography variant="caption" sx={{ fontWeight: 900, color: "#9F1239", display: "block", mb: 0.5, fontSize: 13.5, lineHeight: 1.25 }}>
                Department-Wise Rejections
              </Typography>
              {deptRejPieData.length === 0 ? (
                <Box sx={{ height: 290, display: "grid", placeItems: "center", color: "#64748B", fontSize: 13 }}>No data</Box>
              ) : (
                <ResponsiveContainer width="100%" height={305}>
                  <PieChart>
                    <Pie data={deptRejPieData} dataKey="value" nameKey="name" cx="50%" cy="42%" innerRadius={36} outerRadius={66} paddingAngle={2} label={{ fontSize: 12, fontWeight: 700 }}>
                      {deptRejPieData.map((_, i) => (
                        <Cell key={i} fill={REJ_COLORS[i % REJ_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend iconSize={11} wrapperStyle={{ fontSize: 12, fontWeight: 600, lineHeight: "18px", paddingTop: "8px" }} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </Paper>

            <Paper elevation={0} sx={{ p: 1.75, borderRadius: 3, border: "1px solid #E2E8F0", height: 365, minWidth: 0, display: "flex", flexDirection: "column" }}>
              <Typography variant="caption" sx={{ fontWeight: 900, color: "#0369A1", display: "block", mb: 0.5, fontSize: 13.5, lineHeight: 1.25 }}>
                Shift-Wise Leave Distribution
              </Typography>
              {shiftLeavePieData.length === 0 ? (
                <Box sx={{ height: 290, display: "grid", placeItems: "center", color: "#64748B", fontSize: 13 }}>No data</Box>
              ) : (
                <ResponsiveContainer width="100%" height={305}>
                  <PieChart>
                    <Pie data={shiftLeavePieData} dataKey="value" nameKey="name" cx="50%" cy="42%" innerRadius={36} outerRadius={66} paddingAngle={2} label={{ fontSize: 12, fontWeight: 700 }}>
                      {shiftLeavePieData.map((_, i) => (
                        <Cell key={i} fill={SHIFT_COLORS[i % SHIFT_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend iconSize={11} wrapperStyle={{ fontSize: 12, fontWeight: 600, lineHeight: "18px", paddingTop: "8px" }} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </Paper>

            <Paper elevation={0} sx={{ p: 1.75, borderRadius: 3, border: "1px solid #E2E8F0", height: 365, minWidth: 0, display: "flex", flexDirection: "column" }}>
              <Typography variant="caption" sx={{ fontWeight: 900, color: "#6D28D9", display: "block", mb: 0.5, fontSize: 13.5, lineHeight: 1.25 }}>
                Group-Wise Training Distribution
              </Typography>
              {shiftTrainingPieData.length === 0 ? (
                <Box sx={{ height: 290, display: "grid", placeItems: "center", color: "#64748B", fontSize: 13 }}>No data</Box>
              ) : (
                <ResponsiveContainer width="100%" height={305}>
                  <PieChart>
                    <Pie data={shiftTrainingPieData} dataKey="value" nameKey="name" cx="50%" cy="42%" innerRadius={36} outerRadius={66} paddingAngle={2} label={{ fontSize: 12, fontWeight: 700 }}>
                      {shiftTrainingPieData.map((_, i) => (
                        <Cell key={i} fill={SHIFT_COLORS[i % SHIFT_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend iconSize={11} wrapperStyle={{ fontSize: 12, fontWeight: 600, lineHeight: "18px", paddingTop: "8px" }} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </Paper>
          </Box>

          {/* 3 Tables in Same Row: Leaderboard | Support | Rejections */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", lg: "repeat(3, 1fr)" },
              gap: 1.5,
              alignItems: "stretch",
            }}
          >
            <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #FDE68A", overflow: "hidden", height: 440, display: "flex", flexDirection: "column", minWidth: 0 }}>
                <Box sx={{ px: 2, py: 1.25, bgcolor: "#FFFBEB", borderBottom: "1px solid #FDE68A" }}>
                  <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} spacing={1}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Trophy size={16} color="#B45309" />
                      <Typography variant="subtitle2" sx={{ fontWeight: 900, color: "#92400E" }}>
                        {leaderboardView === "changed"
                          ? "Changed Duty Leaderboard (Shift Group)"
                          : "Top Replacement Duty Leaderboard (General Shift)"}
                      </Typography>
                    </Stack>
                    <ToggleButtonGroup
                      size="small"
                      exclusive
                      value={leaderboardView}
                      onChange={(_, val) => val && setLeaderboardView(val)}
                      sx={{ "& .MuiToggleButton-root": { py: 0.2, px: 1, fontSize: 11, fontWeight: 700, textTransform: "none" } }}
                    >
                      <ToggleButton value="general">General Shift</ToggleButton>
                      <ToggleButton value="changed">Changed Duty</ToggleButton>
                    </ToggleButtonGroup>
                  </Stack>
                </Box>
                <TableContainer sx={{ flex: 1 }}>
                  <Table size="small" stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC", width: 52 }}>Rank</TableCell>
                        <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Employee</TableCell>
                        <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Department</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Total</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Leave</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Training</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {leaderboardRows.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={6} align="center" sx={{ py: 4, color: "#64748B" }}>
                            No replacement duties recorded in this period.
                          </TableCell>
                        </TableRow>
                      ) : (
                        leaderboardRows.map((row, idx) => (
                          <TableRow key={row.employeeId} hover>
                            <TableCell sx={{ fontWeight: 900, color: idx === 0 ? "#B45309" : idx === 1 ? "#475569" : idx === 2 ? "#92400E" : "#64748B" }}>
                              {idx === 0 ? "🥇 1" : idx === 1 ? "🥈 2" : idx === 2 ? "🥉 3" : idx + 1}
                            </TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>
                              {row.name} <Typography component="span" variant="caption" color="text.secondary">({row.employeeId})</Typography>
                            </TableCell>
                            <TableCell>{row.department}</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 900, color: "#047857" }}>{row.totalCount}</TableCell>
                            <TableCell align="right">{row.leaveCount}</TableCell>
                            <TableCell align="right">{row.trainingCount}</TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #E2E8F0", overflow: "hidden", height: 440, display: "flex", flexDirection: "column", minWidth: 0 }}>
                <Box sx={{ px: 2, py: 1.25, bgcolor: "#ECFDF5", borderBottom: "1px solid #A7F3D0" }}>
                  <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} spacing={1}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 900, color: "#065F46" }}>
                      {supportView === "department"
                        ? "Department-Wise Support (General Shift)"
                        : supportView === "ro"
                        ? "Reporting Officer-Wise Support (Click row)"
                        : "Person-Wise Support (Click row for dates)"}
                    </Typography>
                    <ToggleButtonGroup
                      size="small"
                      exclusive
                      value={supportView}
                      onChange={(_, val) => val && setSupportView(val)}
                      sx={{ "& .MuiToggleButton-root": { py: 0.25, px: 1, fontSize: 11, fontWeight: 700, textTransform: "none" } }}
                    >
                      <ToggleButton value="department">Department</ToggleButton>
                      <ToggleButton value="ro">Reporting Officer</ToggleButton>
                      <ToggleButton value="person">Person</ToggleButton>
                    </ToggleButtonGroup>
                  </Stack>
                </Box>
                <TableContainer sx={{ maxHeight: 420, flex: 1 }}>
                  {supportView === "department" && (
                    <Table size="small" stickyHeader>
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Department</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Leave</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Training</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Total</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Gen. Staff</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Norm. (Duty/Emp)</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Share %</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {(data.departmentSupport || []).length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={7} align="center" sx={{ py: 3, color: "#64748B" }}>
                              No general shift support recorded in this period.
                            </TableCell>
                          </TableRow>
                        ) : (
                          (data.departmentSupport || []).map((row) => (
                            <TableRow key={row.department} hover>
                              <TableCell sx={{ fontWeight: 700 }}>{row.department}</TableCell>
                              <TableCell align="right">{row.leaveCount}</TableCell>
                              <TableCell align="right">{row.trainingCount}</TableCell>
                              <TableCell align="right" sx={{ fontWeight: 900, color: "#047857" }}>{row.supportCount}</TableCell>
                              <TableCell align="right">{row.totalGeneralStaff ?? 0}</TableCell>
                              <TableCell align="right">
                                <Chip
                                  size="small"
                                  label={`${row.normalizedFactor ?? 0}x`}
                                  color="success"
                                  variant="outlined"
                                  sx={{ height: 20, fontSize: 10, fontWeight: 800 }}
                                />
                              </TableCell>
                              <TableCell align="right">{row.sharePct}%</TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  )}

                  {supportView === "ro" && (
                    <Table size="small" stickyHeader>
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Reporting Officer</TableCell>
                          <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Department</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Leave</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Training</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Total</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Members</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Share %</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {(data.reportingOfficerSupport || []).length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={7} align="center" sx={{ py: 3, color: "#64748B" }}>
                              No reporting officer support recorded in this period.
                            </TableCell>
                          </TableRow>
                        ) : (
                          (data.reportingOfficerSupport || []).map((row) => (
                            <TableRow
                              key={`${row.officerId}-${row.name}`}
                              hover
                              sx={{ cursor: "pointer" }}
                              onClick={() => setDetailModal({
                                open: true,
                                title: `${row.name} (${row.officerId}) — Team General Shift Support (${row.supportCount})`,
                                kind: "support",
                                items: row.items || [],
                              })}
                            >
                              <TableCell sx={{ fontWeight: 700, color: "#065F46" }}>
                                {row.name} <Typography component="span" variant="caption" color="text.secondary">({row.officerId})</Typography>
                              </TableCell>
                              <TableCell>{row.department}</TableCell>
                              <TableCell align="right">{row.leaveCount}</TableCell>
                              <TableCell align="right">{row.trainingCount}</TableCell>
                              <TableCell align="right" sx={{ fontWeight: 900, color: "#047857" }}>{row.supportCount}</TableCell>
                              <TableCell align="right">{row.uniqueMembers}</TableCell>
                              <TableCell align="right">{row.sharePct}%</TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  )}

                  {supportView === "person" && (
                    <Table size="small" stickyHeader>
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>#</TableCell>
                          <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Employee</TableCell>
                          <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Department</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Leave</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Training</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Total</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {(data.generalShiftReplacements || []).length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={6} align="center" sx={{ py: 3, color: "#64748B" }}>
                              No general shift replacements in this period.
                            </TableCell>
                          </TableRow>
                        ) : (
                          (data.generalShiftReplacements || []).map((row, idx) => (
                            <TableRow
                              key={row.employeeId}
                              hover
                              sx={{ cursor: "pointer" }}
                              onClick={() => setDetailModal({
                                open: true,
                                title: `${row.name} (${row.employeeId}) — General Shift Replacements (${row.totalCount})`,
                                kind: "support",
                                items: row.items || [],
                              })}
                            >
                              <TableCell>{idx + 1}</TableCell>
                              <TableCell sx={{ fontWeight: 700, color: "#065F46" }}>
                                {row.name} <Typography component="span" variant="caption" color="text.secondary">({row.employeeId})</Typography>
                              </TableCell>
                              <TableCell>{row.department}</TableCell>
                              <TableCell align="right">{row.leaveCount}</TableCell>
                              <TableCell align="right">{row.trainingCount}</TableCell>
                              <TableCell align="right" sx={{ fontWeight: 900, color: "#B45309" }}>{row.totalCount}</TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  )}
                </TableContainer>
              </Paper>
            <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #E2E8F0", overflow: "hidden", height: 440, display: "flex", flexDirection: "column", minWidth: 0 }}>
                <Box sx={{ px: 2, py: 1.25, bgcolor: "#FFF1F2", borderBottom: "1px solid #FECDD3" }}>
                  <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} spacing={1}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 900, color: "#9F1239" }}>
                      {rejectionView === "ro"
                        ? "Reporting Officer Rejection-Wise Score (All ROs)"
                        : "Department-Wise Rejection / Denial (Click row for details)"}
                    </Typography>
                    <ToggleButtonGroup
                      size="small"
                      exclusive
                      value={rejectionView}
                      onChange={(_, val) => val && setRejectionView(val)}
                      sx={{ "& .MuiToggleButton-root": { py: 0.25, px: 1, fontSize: 11, fontWeight: 700, textTransform: "none" } }}
                    >
                      <ToggleButton value="ro">Reporting Officer</ToggleButton>
                      <ToggleButton value="department">Department Wise</ToggleButton>
                    </ToggleButtonGroup>
                  </Stack>
                </Box>
                <TableContainer sx={{ maxHeight: 420, flex: 1 }}>
                  {rejectionView === "ro" ? (
                    <Table size="small" stickyHeader>
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Reporting Officer</TableCell>
                          <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Department</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Duty Denials</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Total Rej.</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Max Rej. %</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Score</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {(data.reportingOfficerRejections || []).length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={6} align="center" sx={{ py: 3, color: "#64748B" }}>
                              No reporting officer rejection data in this period.
                            </TableCell>
                          </TableRow>
                        ) : (
                          (data.reportingOfficerRejections || []).map((r) => (
                            <TableRow
                              key={r.officerId}
                              hover
                              sx={{ cursor: (r.items || []).length > 0 ? "pointer" : "default" }}
                              onClick={() => {
                                if ((r.items || []).length > 0) {
                                  setDetailModal({
                                    open: true,
                                    title: `${r.name} (${r.officerId}) — Duty Rejections / Denials (${r.totalRejections})`,
                                    kind: "rejection",
                                    items: r.items || [],
                                  });
                                }
                              }}
                            >
                              <TableCell sx={{ fontWeight: 700, color: (r.items || []).length > 0 ? "#9F1239" : "inherit" }}>
                                {r.name} <Typography component="span" variant="caption" color="text.secondary">({r.officerId})</Typography>
                              </TableCell>
                              <TableCell>{r.department}</TableCell>
                              <TableCell align="right">{r.dutyDenials}</TableCell>
                              <TableCell align="right" sx={{ fontWeight: 900, color: r.totalRejections > 0 ? "#BE123C" : "#047857" }}>
                                {r.totalRejections}
                              </TableCell>
                              <TableCell align="right">
                                <Chip
                                  size="small"
                                  label={`${r.rejectionIntensityPct}%`}
                                  color={r.rejectionIntensityPct >= 50 ? "error" : r.rejectionIntensityPct > 0 ? "warning" : "default"}
                                  variant="outlined"
                                />
                              </TableCell>
                              <TableCell align="right" sx={{ fontWeight: 800 }}>{r.disciplineScore}</TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  ) : (
                    <Table size="small" stickyHeader>
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Department</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Admin</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Officer</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Employee</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Total Rejections</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {(data.departmentRejections || []).length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={5} align="center" sx={{ py: 3, color: "#64748B" }}>
                              No duty rejections/denials recorded in this period.
                            </TableCell>
                          </TableRow>
                        ) : (
                          (data.departmentRejections || []).map((row) => (
                            <TableRow
                              key={row.department}
                              hover
                              sx={{ cursor: "pointer" }}
                              onClick={() => setDetailModal({
                                open: true,
                                title: `${row.department} — Duty Rejections / Denials (${row.totalCount})`,
                                kind: "rejection",
                                items: row.items || [],
                              })}
                            >
                              <TableCell sx={{ fontWeight: 700, color: "#9F1239" }}>{row.department}</TableCell>
                              <TableCell align="right">{row.adminDenials}</TableCell>
                              <TableCell align="right">{row.officerDenials}</TableCell>
                              <TableCell align="right">{row.employeeDenials}</TableCell>
                              <TableCell align="right" sx={{ fontWeight: 900, color: "#BE123C" }}>{row.totalCount}</TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  )}
                </TableContainer>
              </Paper>
          </Box>

          {/* Leave & Training vs Replacement Comparison */}
          <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #E2E8F0", overflow: "hidden" }}>
            <Box sx={{ px: 2, py: 1.25, bgcolor: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 900, color: "#0F172A" }}>
                Approved Leave &amp; Training vs Replacement Coverage Breakup
              </Typography>
            </Box>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ bgcolor: "#F1F5F9" }}>
                    <TableCell sx={{ fontWeight: 800 }}>Category</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800 }}>Approved (Shift Group)</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800 }}>Approved (All Staff)</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800 }}>Replacement Given</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800 }}>From Other Shift</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800 }}>From General Shift</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800 }}>Without Replacement (Shift)</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>Approved Leave Days</TableCell>
                    <TableCell align="right">{s.leaveApprovedShift ?? 0}</TableCell>
                    <TableCell align="right">{s.leaveApprovedTotal ?? 0}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800, color: "#047857" }}>{s.leaveReplacementGiven ?? 0}</TableCell>
                    <TableCell align="right">{s.leaveRepOtherShift ?? 0}</TableCell>
                    <TableCell align="right">{s.leaveRepGeneral ?? 0}</TableCell>
                    <TableCell align="right">{Math.max(0, (s.leaveApprovedShift ?? 0) - (s.leaveReplacementGiven ?? 0))}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>Approved Training Days</TableCell>
                    <TableCell align="right">{s.trainingApprovedShift ?? 0}</TableCell>
                    <TableCell align="right">{s.trainingApprovedTotal ?? 0}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800, color: "#047857" }}>{s.trainingReplacementGiven ?? 0}</TableCell>
                    <TableCell align="right">{s.trRepOtherShift ?? 0}</TableCell>
                    <TableCell align="right">{s.trRepGeneral ?? 0}</TableCell>
                    <TableCell align="right">{Math.max(0, (s.trainingApprovedShift ?? 0) - (s.trainingReplacementGiven ?? 0))}</TableCell>
                  </TableRow>
                  <TableRow sx={{ bgcolor: "#F8FAFC" }}>
                    <TableCell sx={{ fontWeight: 900 }}>Total (Leave + Training)</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 900 }}>{s.totalApprovedShift ?? 0}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 900 }}>{s.totalApprovedAll ?? 0}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 900, color: "#047857" }}>{s.replacementGivenTotal ?? 0}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 900 }}>{s.repFromOtherShift ?? 0}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 900 }}>{s.repFromGeneralShift ?? 0}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 900 }}>{s.withoutReplacementShift ?? 0}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>

          {/* Crew Manager Scorecard */}
          <Paper elevation={0} sx={{ p: 2, borderRadius: 3, border: "1px solid #BFDBFE", bgcolor: "#F8FAFC" }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
              <Award size={18} color="#1D4ED8" />
              <Typography variant="subtitle1" sx={{ fontWeight: 900, color: "#1E3A8A" }}>
                Crew Manager Performance Scorecard
              </Typography>
            </Stack>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <Paper elevation={0} sx={{ p: 1.75, borderRadius: 2.5, border: "1px solid #DBEAFE", bgcolor: "#EFF6FF" }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: "#1D4ED8" }}>
                    Overall Crew Manager Score (0–100)
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 900, color: "#1E3A8A", my: 0.5 }}>
                    {mgr.overallScore ?? 0} <Typography component="span" variant="body2" color="text.secondary">/ 100</Typography>
                  </Typography>
                  <LinearProgress variant="determinate" value={Math.min(100, mgr.overallScore || 0)} sx={{ height: 8, borderRadius: 4, mb: 0.75 }} />
                  <Typography variant="caption" color="text.secondary">
                    60% Less Deployment Score + 40% Other-Dept Deployment Score
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper elevation={0} sx={{ p: 1.75, borderRadius: 2.5, border: "1px solid #A7F3D0", bgcolor: "#ECFDF5" }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: "#047857" }}>
                    Less Deployment Against Leaves Score
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 900, color: "#065F46", my: 0.5 }}>
                    {mgr.lessDeploymentScore ?? 0} <Typography component="span" variant="body2" color="text.secondary">/ 100</Typography>
                  </Typography>
                  <LinearProgress color="success" variant="determinate" value={Math.min(100, mgr.lessDeploymentScore || 0)} sx={{ height: 8, borderRadius: 4, mb: 0.75 }} />
                  <Typography variant="caption" color="text.secondary">
                    {mgr.replacementGivenTotal ?? 0} deployed across {mgr.totalShiftAbsences ?? 0} shift absences ({mgr.deploymentRatioPct ?? 0}% ratio)
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper elevation={0} sx={{ p: 1.75, borderRadius: 2.5, border: "1px solid #FDE68A", bgcolor: "#FFFBEB" }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: "#B45309" }}>
                    Other-Department Deployment Score
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 900, color: "#92400E", my: 0.5 }}>
                    {mgr.otherDeptScore ?? 0} <Typography component="span" variant="body2" color="text.secondary">/ 100</Typography>
                  </Typography>
                  <LinearProgress color="warning" variant="determinate" value={Math.min(100, mgr.otherDeptScore || 0)} sx={{ height: 8, borderRadius: 4, mb: 0.75 }} />
                  <Typography variant="caption" color="text.secondary">
                    Other Depts: {mgr.otherDeptDeployments ?? 0} ({mgr.otherDeptSharePct ?? 0}%) · SO General: {mgr.soGeneralDeployments ?? 0}
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Paper>

          {/* Department-Wise Replacement Notification Lead Time */}
          <Paper elevation={0} sx={{ p: 2, borderRadius: 3, border: "1px solid #99F6E4", bgcolor: "#F0FDFA" }}>
            <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} spacing={1} sx={{ mb: 1.5 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Clock size={18} color="#0F766E" />
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 900, color: "#134E4A", lineHeight: 1.2 }}>
                    Department-Wise Replacement Notification Lead Time
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    How many days before the duty date replacement notifications were sent (click any department row for exact dates)
                  </Typography>
                </Box>
              </Stack>
              <Button
                size="small"
                variant="outlined"
                startIcon={<Download size={13} />}
                disabled={!(data.departmentLeadTime || []).length}
                onClick={() => downloadLeadTimeExcel(data.departmentLeadTime || [], startDate, endDate)}
                sx={{ textTransform: "none", fontWeight: 800, borderColor: "#0F766E", color: "#0F766E", bgcolor: "#FFFFFF" }}
              >
                Export Excel
              </Button>
            </Stack>

            {/* 4 Compact Summary KPIs */}
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }, gap: 1.25, mb: 1.75 }}>
              <Paper elevation={0} sx={{ p: 1.25, borderRadius: 2, bgcolor: "#FFFFFF", border: "1px solid #CCFBF1", borderTop: "3px solid #0F766E" }}>
                <Typography sx={{ fontSize: 10.5, fontWeight: 800, color: "#64748B", textTransform: "uppercase" }}>
                  Avg. Notice Sent
                </Typography>
                <Typography sx={{ fontSize: 22, fontWeight: 900, color: "#0F766E", lineHeight: 1.2 }}>
                  {(data.leadTimeSummary?.avgDaysBefore ?? 0)} <Typography component="span" variant="caption" sx={{ fontWeight: 700, color: "#475569" }}>days before</Typography>
                </Typography>
                <Typography sx={{ fontSize: 11, color: "#64748B" }}>
                  {data.leadTimeSummary?.advanceTracked ?? 0} advance / same-day tracked
                </Typography>
              </Paper>

              <Paper elevation={0} sx={{ p: 1.25, borderRadius: 2, bgcolor: "#FFFFFF", border: "1px solid #CCFBF1", borderTop: "3px solid #0284C7" }}>
                <Typography sx={{ fontSize: 10.5, fontWeight: 800, color: "#64748B", textTransform: "uppercase" }}>
                  ≥ 3 Days Advance
                </Typography>
                <Typography sx={{ fontSize: 22, fontWeight: 900, color: "#0284C7", lineHeight: 1.2 }}>
                  {data.leadTimeSummary?.pctAdvance3Plus ?? 0}%
                </Typography>
                <Typography sx={{ fontSize: 11, color: "#64748B" }}>
                  Max: {data.leadTimeSummary?.maxDaysBefore ?? 0}d · &gt;7d: {data.leadTimeSummary?.overSevenDaysCount ?? 0}
                </Typography>
              </Paper>

              <Paper elevation={0} sx={{ p: 1.25, borderRadius: 2, bgcolor: "#FFFFFF", border: "1px solid #CCFBF1", borderTop: "3px solid #D97706" }}>
                <Typography sx={{ fontSize: 10.5, fontWeight: 800, color: "#64748B", textTransform: "uppercase" }}>
                  Same-Day Notice (0d)
                </Typography>
                <Typography sx={{ fontSize: 22, fontWeight: 900, color: "#D97706", lineHeight: 1.2 }}>
                  {data.leadTimeSummary?.sameDayCount ?? 0}
                </Typography>
                <Typography sx={{ fontSize: 11, color: "#64748B" }}>
                  Sent on the duty date itself
                </Typography>
              </Paper>

              <Paper elevation={0} sx={{ p: 1.25, borderRadius: 2, bgcolor: "#FFFFFF", border: "1px solid #FECACA", borderTop: "3px solid #DC2626" }}>
                <Typography sx={{ fontSize: 10.5, fontWeight: 800, color: "#64748B", textTransform: "uppercase" }}>
                  Post-Facto / Backfill (&lt;0d)
                </Typography>
                <Typography sx={{ fontSize: 22, fontWeight: 900, color: "#DC2626", lineHeight: 1.2 }}>
                  {data.leadTimeSummary?.postFactoCount ?? 0}
                </Typography>
                <Typography sx={{ fontSize: 11, color: "#64748B" }}>
                  Recorded after duty date (excl. from avg)
                </Typography>
              </Paper>
            </Box>

            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1fr 1.65fr" }, gap: 1.5, alignItems: "stretch" }}>
              {/* Bar Chart: Avg Days Before by Department */}
              <Paper elevation={0} sx={{ p: 1.5, borderRadius: 2.5, bgcolor: "#FFFFFF", border: "1px solid #CCFBF1", minHeight: 260 }}>
                <Typography variant="caption" sx={{ fontWeight: 900, color: "#134E4A", display: "block", mb: 0.75, fontSize: 12.5 }}>
                  Average Days Before Duty (by Department)
                </Typography>
                {(data.departmentLeadTime || []).filter((d) => (d.advanceTracked || 0) > 0).length === 0 ? (
                  <Box sx={{ height: 210, display: "grid", placeItems: "center", color: "#64748B", fontSize: 13 }}>No lead-time data</Box>
                ) : (
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart
                      data={(data.departmentLeadTime || []).filter((d) => (d.advanceTracked || 0) > 0)}
                      margin={{ top: 10, right: 12, left: -12, bottom: 20 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="department" tick={{ fontSize: 10, fontWeight: 700 }} interval={0} angle={-15} textAnchor="end" height={42} />
                      <YAxis tick={{ fontSize: 10, fontWeight: 700 }} />
                      <Tooltip formatter={(v) => [`${v} days before`, "Avg. Notice"]} />
                      <Bar dataKey="avgDaysBefore" name="Avg Days Before" fill="#0F766E" radius={[4, 4, 0, 0]} maxBarSize={44} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </Paper>

              {/* Clickable Department-Wise Lead Time Table */}
              <Paper elevation={0} sx={{ borderRadius: 2.5, bgcolor: "#FFFFFF", border: "1px solid #CCFBF1", overflow: "hidden" }}>
                <TableContainer sx={{ maxHeight: 290 }}>
                  <Table size="small" stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Department</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Tracked</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Avg Days</TableCell>
                        <TableCell align="center" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Min / Max</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>0d</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>1–3d</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>4–7d</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>&gt;7d</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>&lt;0d</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>≥3d %</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {(data.departmentLeadTime || []).length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={10} align="center" sx={{ py: 4, color: "#64748B" }}>
                            No replacement notifications found in this period.
                          </TableCell>
                        </TableRow>
                      ) : (
                        (data.departmentLeadTime || []).map((row) => (
                          <TableRow
                            key={row.department}
                            hover
                            sx={{ cursor: "pointer" }}
                            onClick={() =>
                              setDetailModal({
                                open: true,
                                kind: "leadtime",
                                title: `${row.department} — Notification Lead Time (${row.totalReplacements} records)`,
                                items: row.items || [],
                              })
                            }
                          >
                            <TableCell sx={{ fontWeight: 700, color: "#0F172A" }}>{row.department}</TableCell>
                            <TableCell align="right">{row.totalReplacements}</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 900, color: "#0F766E" }}>
                              {row.advanceTracked > 0 ? `${row.avgDaysBefore}d` : "—"}
                            </TableCell>
                            <TableCell align="center" sx={{ fontSize: 12, color: "#475569" }}>
                              {row.advanceTracked > 0 ? `${row.minDaysBefore}d / ${row.maxDaysBefore}d` : "—"}
                            </TableCell>
                            <TableCell align="right" sx={{ color: row.sameDayCount > 0 ? "#B45309" : "#94A3B8", fontWeight: row.sameDayCount > 0 ? 700 : 400 }}>{row.sameDayCount}</TableCell>
                            <TableCell align="right">{row.oneToThreeDaysCount}</TableCell>
                            <TableCell align="right">{row.fourToSevenDaysCount}</TableCell>
                            <TableCell align="right" sx={{ color: "#047857", fontWeight: row.overSevenDaysCount > 0 ? 700 : 400 }}>{row.overSevenDaysCount}</TableCell>
                            <TableCell align="right" sx={{ color: row.postFactoCount > 0 ? "#DC2626" : "#94A3B8", fontWeight: row.postFactoCount > 0 ? 700 : 400 }}>{row.postFactoCount}</TableCell>
                            <TableCell align="right">
                              <Chip
                                size="small"
                                label={`${row.pctAdvance3Plus}%`}
                                color={row.pctAdvance3Plus >= 50 ? "success" : "warning"}
                                variant="outlined"
                                sx={{ height: 20, fontSize: 10.5, fontWeight: 700 }}
                              />
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Box>
          </Paper>

        </Stack>
      )}

      {/* Detail Drilldown Dialog */}
      <Dialog open={detailModal.open} onClose={() => setDetailModal((p) => ({ ...p, open: false }))} fullWidth maxWidth="md">
        <DialogTitle sx={{ fontWeight: 900 }}>{detailModal.title}</DialogTitle>
        <DialogContent dividers>
          <Table size="small">
            <TableHead>
              {detailModal.kind === "rejection" ? (
                <TableRow>
                  <TableCell sx={{ fontWeight: 800 }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Employee</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Shift</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Status / Role</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Denied / On Behalf Of</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Reason</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Proof</TableCell>
                </TableRow>
              ) : detailModal.kind === "leadtime" ? (
                <TableRow>
                  <TableCell sx={{ fontWeight: 800 }}>Duty Date</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Notified On</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 800 }}>Days Before</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Type</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Replacement Employee</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Covered For</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Shift</TableCell>
                </TableRow>
              ) : (
                <TableRow>
                  <TableCell sx={{ fontWeight: 800 }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Type</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Shift</TableCell>
                  <TableCell sx={{ fontWeight: 800 }}>Covered For</TableCell>
                </TableRow>
              )}
            </TableHead>
            <TableBody>
              {(detailModal.items || []).map((it, idx) =>
                detailModal.kind === "rejection" ? (
                  <TableRow key={`${it.id || idx}`}>
                    <TableCell>{it.date}</TableCell>
                    <TableCell>{it.employeeName} ({it.employeeId})</TableCell>
                    <TableCell>{it.shift}</TableCell>
                    <TableCell>
                      <Chip size="small" label={it.status} color="error" variant="outlined" />
                    </TableCell>
                    <TableCell>
                      <Stack spacing={0.5}>
                        <Typography variant="caption" sx={{ fontWeight: 700 }}>
                          {it.isAdminRoutineDelete ? "Routine Admin Delete" : `${it.deniedByName || it.deniedBy}`}
                        </Typography>
                        {it.id && (
                          <TextField
                            select
                            SelectProps={{ native: true }}
                            size="small"
                            disabled={reassignSavingId === it.id}
                            value={it.isAdminRoutineDelete ? "" : (it.deniedBy || "")}
                            onChange={(e) => handleReassignOnBehalf(it.id, e.target.value)}
                            sx={{ minWidth: 165 }}
                          >
                            <option value="">-- Routine Admin Delete --</option>
                            {officerOptions.map((o) => (
                              <option key={o.employeeId} value={o.employeeId}>
                                {o.name} ({o.employeeId})
                              </option>
                            ))}
                          </TextField>
                        )}
                      </Stack>
                    </TableCell>
                    <TableCell>{it.reason}</TableCell>
                    <TableCell>
                      {it.proofUrl ? (
                        <Button
                          size="small"
                          href={it.proofUrl}
                          target="_blank"
                          rel="noreferrer"
                          endIcon={<ExternalLink size={12} />}
                        >
                          View
                        </Button>
                      ) : (
                        "-"
                      )}
                    </TableCell>
                  </TableRow>
                ) : detailModal.kind === "leadtime" ? (
                  <TableRow key={idx} hover>
                    <TableCell>{it.date}</TableCell>
                    <TableCell>{it.sentOn}</TableCell>
                    <TableCell align="right">
                      <Chip
                        size="small"
                        label={it.daysBefore < 0 ? `${it.daysBefore}d (Post)` : `${it.daysBefore}d`}
                        color={it.daysBefore < 0 ? "error" : it.daysBefore === 0 ? "warning" : it.daysBefore >= 3 ? "success" : "info"}
                        variant="outlined"
                        sx={{ height: 20, fontSize: 10.5, fontWeight: 800 }}
                      />
                    </TableCell>
                    <TableCell>{it.type}</TableCell>
                    <TableCell>{it.employeeName} ({it.employeeId})</TableCell>
                    <TableCell>{it.forEmployee}</TableCell>
                    <TableCell>{it.shift}</TableCell>
                  </TableRow>
                ) : (
                  <TableRow key={idx}>
                    <TableCell>{it.date}</TableCell>
                    <TableCell>{it.type}</TableCell>
                    <TableCell>{it.shift}</TableCell>
                    <TableCell>{it.forEmployee}</TableCell>
                  </TableRow>
                )
              )}
            </TableBody>
          </Table>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailModal((p) => ({ ...p, open: false }))}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
