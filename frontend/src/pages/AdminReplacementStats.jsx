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
  Typography,
} from "@mui/material";
import { RefreshCw, ExternalLink, Award } from "lucide-react";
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
    departmentRejections: [],
  });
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
      sub: `${(data.departmentRejections || []).length} Departments`,
      color: "#BE123C",
      bg: "#FFE4E6",
    },
  ];

  const sourcePieData = [
    { name: "Other Shift Members", value: s.repFromOtherShift || 0 },
    { name: "General Shift Members", value: s.repFromGeneralShift || 0 },
    { name: "Without Replacement", value: s.withoutReplacementShift || 0 },
  ].filter((x) => x.value > 0);

  const otherShiftPieData = (data.otherShiftByShift || [])
    .filter((x) => x.totalCount > 0)
    .map((x) => ({ name: x.shift, value: x.totalCount }));

  const deptCombinedChartData = (() => {
    const map = new Map();
    (data.departmentSupport || []).forEach((d) => {
      map.set(d.department, { department: d.department, support: d.supportCount, rejections: 0 });
    });
    (data.departmentRejections || []).forEach((d) => {
      const cur = map.get(d.department) || { department: d.department, support: 0, rejections: 0 };
      cur.rejections = d.totalCount;
      map.set(d.department, cur);
    });
    return Array.from(map.values()).sort((a, b) => (b.support + b.rejections) - (a.support + a.rejections));
  })();

  const roChartData = (data.reportingOfficerRejections || []).slice(0, 12).map((r) => ({
    name: r.name.length > 16 ? `${r.name.slice(0, 15)}…` : r.name,
    fullName: r.name,
    rejections: r.totalRejections,
    disciplineScore: r.disciplineScore,
  }));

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

          {/* Visual Pie Charts & Plots */}
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <Paper elevation={0} sx={{ p: 2, borderRadius: 3, border: "1px solid #E2E8F0", height: 320 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 900, color: "#0F172A", mb: 1 }}>
                  Absence Coverage &amp; Source Mix
                </Typography>
                {sourcePieData.length === 0 ? (
                  <Box sx={{ height: 250, display: "grid", placeItems: "center", color: "#64748B" }}>No data</Box>
                ) : (
                  <ResponsiveContainer width="100%" height={260}>
                    <PieChart>
                      <Pie data={sourcePieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={48} outerRadius={82} paddingAngle={3} label>
                        {sourcePieData.map((_, i) => (
                          <Cell key={i} fill={SOURCE_COLORS[i % SOURCE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper elevation={0} sx={{ p: 2, borderRadius: 3, border: "1px solid #E2E8F0", height: 320 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 900, color: "#0F172A" }}>
                    Other Shift Members: Shift-Wise Breakup
                  </Typography>
                  <Stack direction="row" spacing={0.5}>
                    {(data.otherShiftByGroup || []).map((g) => (
                      <Chip key={g.groupName} size="small" label={`${g.groupName}: ${g.totalCount}`} sx={{ height: 20, fontSize: 10, fontWeight: 700 }} />
                    ))}
                  </Stack>
                </Stack>
                {otherShiftPieData.length === 0 ? (
                  <Box sx={{ height: 250, display: "grid", placeItems: "center", color: "#64748B" }}>No other-shift replacements</Box>
                ) : (
                  <ResponsiveContainer width="100%" height={260}>
                    <PieChart>
                      <Pie data={otherShiftPieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={84} paddingAngle={3} label>
                        {otherShiftPieData.map((_, i) => (
                          <Cell key={i} fill={SHIFT_COLORS[i % SHIFT_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper elevation={0} sx={{ p: 2, borderRadius: 3, border: "1px solid #E2E8F0", height: 320 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 900, color: "#0F172A", mb: 1 }}>
                  Department Support vs Rejections
                </Typography>
                {deptCombinedChartData.length === 0 ? (
                  <Box sx={{ height: 250, display: "grid", placeItems: "center", color: "#64748B" }}>No department data</Box>
                ) : (
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={deptCombinedChartData} margin={{ top: 8, right: 12, left: -12, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="department" tick={{ fontSize: 10 }} interval={0} angle={-15} textAnchor="end" height={45} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      <Bar dataKey="support" name="Support" fill="#059669" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="rejections" name="Rejections" fill="#E11D48" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </Paper>
            </Grid>
          </Grid>

          {/* Reporting Officer Rejection-Wise Score (Plot + Table) */}
          <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #E2E8F0", overflow: "hidden" }}>
            <Box sx={{ px: 2, py: 1.25, bgcolor: "#FFF1F2", borderBottom: "1px solid #FECDD3" }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 900, color: "#9F1239" }}>
                Reporting Officer Maximum Rejection-Wise Score (All Reporting Officers)
              </Typography>
            </Box>
            <Grid container>
              <Grid item xs={12} lg={5} sx={{ p: 2, borderRight: { lg: "1px solid #E2E8F0" } }}>
                {roChartData.length === 0 ? (
                  <Box sx={{ height: 260, display: "grid", placeItems: "center", color: "#64748B" }}>No reporting officer data</Box>
                ) : (
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={roChartData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis type="number" tick={{ fontSize: 11 }} />
                      <YAxis type="category" dataKey="name" width={115} tick={{ fontSize: 11 }} />
                      <Tooltip formatter={(val, nm) => [val, nm]} labelFormatter={(_, p) => p?.[0]?.payload?.fullName || ""} />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      <Bar dataKey="rejections" name="Total Rejections" fill="#BE123C" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </Grid>
              <Grid item xs={12} lg={7}>
                <TableContainer sx={{ maxHeight: 320 }}>
                  <Table size="small" stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Reporting Officer</TableCell>
                        <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Department</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Duty Denials</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Leave Rej.</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Total Rej.</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Max Rej. Index %</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Discipline Score</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {(data.reportingOfficerRejections || []).map((r) => (
                        <TableRow key={r.officerId} hover>
                          <TableCell sx={{ fontWeight: 700 }}>
                            {r.name} <Typography component="span" variant="caption" color="text.secondary">({r.officerId})</Typography>
                          </TableCell>
                          <TableCell>{r.department}</TableCell>
                          <TableCell align="right">{r.dutyDenials}</TableCell>
                          <TableCell align="right">{r.leaveRejections}</TableCell>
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
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Grid>
            </Grid>
          </Paper>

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

          {/* Department-Wise Support & Department-Wise Rejections */}
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #E2E8F0", overflow: "hidden", height: "100%" }}>
                <Box sx={{ px: 2, py: 1.25, bgcolor: "#ECFDF5", borderBottom: "1px solid #A7F3D0" }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 900, color: "#065F46" }}>
                    Department-Wise Support (General Shift Replacements)
                  </Typography>
                </Box>
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow sx={{ bgcolor: "#F8FAFC" }}>
                        <TableCell sx={{ fontWeight: 800 }}>Department</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800 }}>Leave</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800 }}>Training</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800 }}>Total Support</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800 }}>Members</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800 }}>Share %</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {(data.departmentSupport || []).length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={6} align="center" sx={{ py: 3, color: "#64748B" }}>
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
                            <TableCell align="right">{row.uniqueMembers}</TableCell>
                            <TableCell align="right">{row.sharePct}%</TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #E2E8F0", overflow: "hidden", height: "100%" }}>
                <Box sx={{ px: 2, py: 1.25, bgcolor: "#FFF1F2", borderBottom: "1px solid #FECDD3" }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 900, color: "#9F1239" }}>
                    Department-Wise Rejection / Denial (Click row for details)
                  </Typography>
                </Box>
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow sx={{ bgcolor: "#F8FAFC" }}>
                        <TableCell sx={{ fontWeight: 800 }}>Department</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800 }}>Admin</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800 }}>Officer</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800 }}>Employee</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800 }}>Total Rejections</TableCell>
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
                </TableContainer>
              </Paper>
            </Grid>
          </Grid>

          {/* General Shift Replacement Employee Breakdown */}
          <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #E2E8F0", overflow: "hidden" }}>
            <Box sx={{ px: 2, py: 1.25, bgcolor: "#FFFBEB", borderBottom: "1px solid #FDE68A" }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 900, color: "#92400E" }}>
                General Shift Replacement Breakdown (Click employee for dates)
              </Typography>
            </Box>
            <TableContainer sx={{ maxHeight: 420 }}>
              <Table size="small" stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>#</TableCell>
                    <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Employee</TableCell>
                    <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Department</TableCell>
                    <TableCell sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Designation</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Leave</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Training</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800, bgcolor: "#F8FAFC" }}>Total Support</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {(data.generalShiftReplacements || []).length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} align="center" sx={{ py: 3, color: "#64748B" }}>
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
                        <TableCell sx={{ fontWeight: 700 }}>
                          {row.name} <Typography component="span" variant="caption" color="text.secondary">({row.employeeId})</Typography>
                        </TableCell>
                        <TableCell>{row.department}</TableCell>
                        <TableCell>{row.designation}</TableCell>
                        <TableCell align="right">{row.leaveCount}</TableCell>
                        <TableCell align="right">{row.trainingCount}</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 900, color: "#B45309" }}>{row.totalCount}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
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
