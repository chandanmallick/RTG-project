import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Stack,
  IconButton,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  FormControlLabel,
  Checkbox,
  Alert,
  CircularProgress,
  Paper,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from "@mui/material";
import {
  ArrowLeftRight,
  X,
  Mail,
  History,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Clock,
  Shield,
  User,
  RefreshCw,
  Send,
} from "lucide-react";
import api from "../../crewLegacy/api";

export default function ReplacementSwapModal({
  open,
  onClose,
  initialAssignment = null,
  onSwapSuccess = () => {},
  startDate = "",
  endDate = "",
}) {
  const [tabIndex, setTabIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [activeAssignments, setActiveAssignments] = useState([]);
  
  const [selectedIdA, setSelectedIdA] = useState("");
  const [selectedIdB, setSelectedIdB] = useState("");
  const [reason, setReason] = useState("Operational duty swap between replacement employees");
  const [sendEmail, setSendEmail] = useState(true);
  
  const [notice, setNotice] = useState(null);
  const [swapResult, setSwapResult] = useState(null);

  // History state
  const [historyList, setHistoryList] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [resendingForId, setResendingForId] = useState(null);

  // Fetch active assignments when dialog opens
  useEffect(() => {
    if (open) {
      setNotice(null);
      setSwapResult(null);
      loadActiveAssignments();
      loadHistory();
    }
  }, [open, startDate, endDate]);

  const loadActiveAssignments = async () => {
    setLoading(true);
    try {
      const res = await api.get("/replacement/active-assignments", {
        params: { startDate: startDate || undefined, endDate: endDate || undefined },
      });
      const list = res.data?.activeAssignments || [];
      setActiveAssignments(list);

      // Auto-select initialAssignment if passed
      if (initialAssignment && initialAssignment.replacementEmployeeId) {
        const match = list.find(
          (a) =>
            String(a.replacementEmployeeId) === String(initialAssignment.replacementEmployeeId) &&
            a.date === initialAssignment.date
        );
        if (match) {
          setSelectedIdA(match.id);
        } else if (list.length > 0) {
          // If not in fetched list, synthesize an entry
          const synth = {
            id: `init_${initialAssignment.replacementEmployeeId}_${initialAssignment.date}`,
            ...initialAssignment,
          };
          setActiveAssignments([synth, ...list]);
          setSelectedIdA(synth.id);
        }
      } else if (list.length > 0 && !selectedIdA) {
        setSelectedIdA(list[0].id);
      }
    } catch (err) {
      console.error("Failed to load active replacement assignments:", err);
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Failed to load active replacement duties.",
      });
    } finally {
      setLoading(false);
    }
  };

  const loadHistory = async () => {
    setHistoryLoading(true);
    try {
      const res = await api.get("/replacement/swap/history", { params: { limit: 50 } });
      setHistoryList(res.data?.swaps || []);
    } catch (err) {
      console.error("Failed to load swap history:", err);
    } finally {
      setHistoryLoading(false);
    }
  };

  const assignmentA = activeAssignments.find((a) => a.id === selectedIdA) || null;
  const assignmentB = activeAssignments.find((a) => a.id === selectedIdB) || null;

  // Filter available assignments for B to exclude assignment A's employee
  const availableForB = activeAssignments.filter(
    (a) =>
      a.id !== selectedIdA &&
      (!assignmentA || String(a.replacementEmployeeId) !== String(assignmentA.replacementEmployeeId))
  );

  const handleExecuteSwap = async () => {
    if (!assignmentA || !assignmentB) {
      setNotice({ severity: "warning", text: "Please select two active replacement assignments to swap." });
      return;
    }
    if (String(assignmentA.replacementEmployeeId) === String(assignmentB.replacementEmployeeId)) {
      setNotice({ severity: "warning", text: "Cannot swap an employee with themselves. Select two different officers." });
      return;
    }

    setSubmitting(true);
    setNotice(null);
    try {
      const payload = {
        assignmentA: {
          date: assignmentA.date,
          shift: assignmentA.shift,
          groupName: assignmentA.groupName,
          replacementEmployeeId: assignmentA.replacementEmployeeId,
          replacementEmployeeName: assignmentA.replacementEmployeeName,
          replacementDesignation: assignmentA.replacementDesignation,
          absenteeId: assignmentA.absenteeId,
          absenteeName: assignmentA.absenteeName,
          absenceType: assignmentA.absenceType,
          absenceId: assignmentA.absenceId,
          isSIC: Boolean(assignmentA.isSIC),
          isActingSIC: Boolean(assignmentA.isActingSIC),
        },
        assignmentB: {
          date: assignmentB.date,
          shift: assignmentB.shift,
          groupName: assignmentB.groupName,
          replacementEmployeeId: assignmentB.replacementEmployeeId,
          replacementEmployeeName: assignmentB.replacementEmployeeName,
          replacementDesignation: assignmentB.replacementDesignation,
          absenteeId: assignmentB.absenteeId,
          absenteeName: assignmentB.absenteeName,
          absenceType: assignmentB.absenceType,
          absenceId: assignmentB.absenceId,
          isSIC: Boolean(assignmentB.isSIC),
          isActingSIC: Boolean(assignmentB.isActingSIC),
        },
        reason: reason.trim() || "Operational duty swap between replacement employees",
        sendEmail: Boolean(sendEmail),
      };

      const res = await api.post("/replacement/swap", payload);
      setSwapResult(res.data);
      setNotice({
        severity: "success",
        text: res.data?.message || "Replacement assignments successfully swapped!",
      });
      onSwapSuccess();
      loadActiveAssignments();
      loadHistory();
    } catch (err) {
      console.error("Replacement swap failed:", err);
      setNotice({
        severity: "error",
        text: err.response?.data?.detail || "Failed to execute replacement swap.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendMail = async (swapItem, empKey) => {
    const emp = empKey === "A" ? swapItem.employeeA : swapItem.employeeB;
    const newDuty = empKey === "A" ? swapItem.newAssignmentForA : swapItem.newAssignmentForB;
    const otherEmp = empKey === "A" ? swapItem.employeeB : swapItem.employeeA;
    const oldDate = empKey === "A" ? swapItem.date : swapItem.secondDate;

    setResendingForId(`${swapItem.id}_${empKey}`);
    try {
      const res = await api.post("/replacement/swap/resend-mail", {
        employeeId: emp.employeeId,
        newDate: newDuty?.date,
        newShift: newDuty?.shift,
        newAbsenteeName: newDuty?.replaced,
        newGroup: newDuty?.groupName,
        oldDate: oldDate,
        swappedWithName: otherEmp?.name,
        reason: swapItem.reason,
      });
      alert(res.data?.message || "Email resent successfully!");
      loadHistory();
    } catch (err) {
      alert(err.response?.data?.detail || "Failed to resend email.");
    } finally {
      setResendingForId(null);
    }
  };

  const renderAssignmentCard = (assignment, label, color = "#2563EB") => {
    if (!assignment) {
      return (
        <Paper
          elevation={0}
          sx={{
            p: 2,
            border: "1.5px dashed #CBD5E1",
            borderRadius: 2.5,
            bgcolor: "#F8FAFC",
            textAlign: "center",
            minHeight: 140,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography fontSize={12} color="#64748B" fontWeight={700}>
            Select {label}
          </Typography>
        </Paper>
      );
    }

    return (
      <Paper
        elevation={0}
        sx={{
          p: 1.8,
          border: `1.5px solid ${color}40`,
          borderRadius: 2.5,
          bgcolor: `${color}08`,
          minHeight: 140,
        }}
      >
        <Stack spacing={1}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Chip
              size="small"
              label={label}
              sx={{
                bgcolor: `${color}15`,
                color: color,
                fontWeight: 950,
                fontSize: "0.68rem",
                borderRadius: "4px",
              }}
            />
            {assignment.groupName && (
              <Chip
                size="small"
                label={assignment.groupName}
                sx={{
                  bgcolor: "#F1F5F9",
                  color: "#334155",
                  fontWeight: 800,
                  fontSize: "0.65rem",
                  borderRadius: "4px",
                }}
              />
            )}
          </Stack>

          {/* Replacement Officer */}
          <Box>
            <Typography fontSize={13} fontWeight={950} color="#0F172A">
              {assignment.replacementEmployeeName}
            </Typography>
            <Typography fontSize={11} color="#64748B" fontWeight={600}>
              {assignment.replacementDesignation || "Officer"} • ID: {assignment.replacementEmployeeId}
            </Typography>
          </Box>

          {/* Duty Details */}
          <Stack direction="row" alignItems="center" spacing={1} sx={{ pt: 0.5, borderTop: "1px solid #E2E8F0" }}>
            <Calendar size={13} color="#64748B" />
            <Typography fontSize={11.5} fontWeight={800} color="#334155">
              {assignment.date} ({assignment.shift} Shift)
            </Typography>
          </Stack>

          {/* Replaced Person */}
          <Typography fontSize={11} color="#475569" fontWeight={700}>
            In place of: <strong style={{ color: "#991B1B" }}>{assignment.absenteeName || "Shift Absence"}</strong>{" "}
            <span style={{ fontSize: "10px", color: "#64748B" }}>({assignment.absenceType || "Absence"})</span>
          </Typography>
        </Stack>
      </Paper>
    );
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ p: 2, bgcolor: "#FFFFFF", borderBottom: "1px solid #E2E8F0" }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Stack direction="row" alignItems="center" spacing={1}>
            <Box
              sx={{
                p: 0.8,
                bgcolor: "#EDE9FE",
                color: "#6D28D9",
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ArrowLeftRight size={18} />
            </Box>
            <Box>
              <Typography fontSize={16} fontWeight={950} color="#1E1B4B">
                Swap Replacement Duties
              </Typography>
              <Typography fontSize={11} color="#64748B" fontWeight={600}>
                Exchange assigned replacement duties between two officers with email notifications
              </Typography>
            </Box>
          </Stack>

          <IconButton size="small" onClick={onClose}>
            <X size={18} />
          </IconButton>
        </Stack>

        <Tabs
          value={tabIndex}
          onChange={(_, val) => setTabIndex(val)}
          sx={{
            mt: 1.5,
            minHeight: 36,
            "& .MuiTab-root": {
              minHeight: 36,
              py: 0.5,
              fontSize: "0.8rem",
              fontWeight: 800,
              textTransform: "none",
            },
          }}
        >
          <Tab icon={<ArrowLeftRight size={14} />} iconPosition="start" label="Swap Assignments" />
          <Tab icon={<History size={14} />} iconPosition="start" label={`Swap History (${historyList.length})`} />
        </Tabs>
      </DialogTitle>

      <DialogContent sx={{ p: 2.5, bgcolor: "#F8FAFC" }}>
        {notice && (
          <Alert severity={notice.severity} sx={{ mb: 2, borderRadius: 2 }} onClose={() => setNotice(null)}>
            {notice.text}
          </Alert>
        )}

        {/* TAB 0: SWAP ASSIGNMENTS */}
        {tabIndex === 0 && (
          <Stack spacing={2.5}>
            {loading ? (
              <Box sx={{ py: 6, textAlign: "center" }}>
                <CircularProgress size={30} sx={{ color: "#6D28D9" }} />
                <Typography fontSize={12} color="#64748B" fontWeight={700} sx={{ mt: 1 }}>
                  Loading active replacement duties...
                </Typography>
              </Box>
            ) : activeAssignments.length < 2 ? (
              <Alert severity="info" sx={{ borderRadius: 2 }}>
                At least two active replacement assignments are needed to perform a duty swap. Currently {activeAssignments.length} found in this date window.
              </Alert>
            ) : (
              <>
                {/* 1. SELECTION ROW */}
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", md: "1fr auto 1fr" },
                    gap: 1.5,
                    alignItems: "center",
                  }}
                >
                  {/* Assignment A Selection */}
                  <Stack spacing={1}>
                    <FormControl size="small" fullWidth>
                      <InputLabel id="select-a-label" sx={{ fontSize: "0.82rem", fontWeight: 800 }}>
                        Select Assignment A
                      </InputLabel>
                      <Select
                        labelId="select-a-label"
                        label="Select Assignment A"
                        value={selectedIdA}
                        onChange={(e) => {
                          setSelectedIdA(e.target.value);
                          if (e.target.value === selectedIdB) setSelectedIdB("");
                        }}
                        sx={{ borderRadius: 2, bgcolor: "#FFF", fontSize: "0.82rem", fontWeight: 800 }}
                      >
                        {activeAssignments.map((a) => (
                          <MenuItem key={a.id} value={a.id} sx={{ fontSize: "0.8rem", fontWeight: 700 }}>
                            {a.replacementEmployeeName} • {a.date} ({a.shift}) [for {a.absenteeName}]
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    {renderAssignmentCard(assignmentA, "Assignment A", "#2563EB")}
                  </Stack>

                  {/* Swap Indicator */}
                  <Box sx={{ textAlign: "center", py: { xs: 0.5, md: 0 } }}>
                    <Box
                      sx={{
                        p: 1.2,
                        bgcolor: "#EDE9FE",
                        color: "#6D28D9",
                        borderRadius: "50%",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 2px 8px rgba(109, 40, 217, 0.2)",
                      }}
                    >
                      <ArrowLeftRight size={20} />
                    </Box>
                    <Typography fontSize={9.5} fontWeight={950} color="#6D28D9" sx={{ mt: 0.5 }}>
                      SWAP WITH
                    </Typography>
                  </Box>

                  {/* Assignment B Selection */}
                  <Stack spacing={1}>
                    <FormControl size="small" fullWidth>
                      <InputLabel id="select-b-label" sx={{ fontSize: "0.82rem", fontWeight: 800 }}>
                        Select Assignment B
                      </InputLabel>
                      <Select
                        labelId="select-b-label"
                        label="Select Assignment B"
                        value={selectedIdB}
                        onChange={(e) => setSelectedIdB(e.target.value)}
                        sx={{ borderRadius: 2, bgcolor: "#FFF", fontSize: "0.82rem", fontWeight: 800 }}
                      >
                        {availableForB.map((b) => (
                          <MenuItem key={b.id} value={b.id} sx={{ fontSize: "0.8rem", fontWeight: 700 }}>
                            {b.replacementEmployeeName} • {b.date} ({b.shift}) [for {b.absenteeName}]
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    {renderAssignmentCard(assignmentB, "Assignment B", "#7C3AED")}
                  </Stack>
                </Box>

                {/* 2. LIVE RESULT PREVIEW BOX */}
                {assignmentA && assignmentB && (
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2,
                      bgcolor: "#F0FDF4",
                      border: "1.5px solid #86EFAC",
                      borderRadius: 2.5,
                    }}
                  >
                    <Typography fontSize={11.5} fontWeight={950} color="#166534" sx={{ mb: 1, textTransform: "uppercase" }}>
                      ✓ Preview After Swap Execution:
                    </Typography>
                    <Stack spacing={0.8}>
                      <Typography fontSize={12} fontWeight={800} color="#15803D">
                        • <strong>{assignmentA.replacementEmployeeName}</strong> will perform duty on{" "}
                        <span style={{ textDecoration: "underline" }}>
                          {assignmentB.date} ({assignmentB.shift} Shift)
                        </span>{" "}
                        in place of <strong>{assignmentB.absenteeName}</strong> ({assignmentB.groupName})
                      </Typography>
                      <Typography fontSize={12} fontWeight={800} color="#15803D">
                        • <strong>{assignmentB.replacementEmployeeName}</strong> will perform duty on{" "}
                        <span style={{ textDecoration: "underline" }}>
                          {assignmentA.date} ({assignmentA.shift} Shift)
                        </span>{" "}
                        in place of <strong>{assignmentA.absenteeName}</strong> ({assignmentA.groupName})
                      </Typography>
                    </Stack>
                  </Paper>
                )}

                {/* 3. REASON & MAIL CHECKBOX */}
                <Stack spacing={1.5} sx={{ pt: 1, borderTop: "1px solid #E2E8F0" }}>
                  <TextField
                    size="small"
                    fullWidth
                    label="Swap Reason / Remarks"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Enter operational reason for swap..."
                    sx={{ bgcolor: "#FFF" }}
                  />

                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={sendEmail}
                        onChange={(e) => setSendEmail(e.target.checked)}
                        sx={{ color: "#6D28D9", "&.Mui-checked": { color: "#6D28D9" } }}
                      />
                    }
                    label={
                      <Stack direction="row" alignItems="center" spacing={0.8}>
                        <Mail size={14} color="#6D28D9" />
                        <Typography fontSize={12} fontWeight={800} color="#1E1B4B">
                          Send email notification to both officers and SICs
                        </Typography>
                      </Stack>
                    }
                  />
                  <Typography fontSize={11} color="#64748B" sx={{ pl: 4 }}>
                    Both employees and their reporting officers will receive updated duty assignment emails detailing the new dates and swapped duties.
                  </Typography>
                </Stack>
              </>
            )}
          </Stack>
        )}

        {/* TAB 1: SWAP HISTORY & MAIL STATUS */}
        {tabIndex === 1 && (
          <Stack spacing={2}>
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <Typography fontSize={13} fontWeight={900} color="#0F172A">
                Recent Replacement Duty Swaps
              </Typography>
              <Button
                size="small"
                variant="outlined"
                startIcon={<RefreshCw size={12} className={historyLoading ? "spin" : ""} />}
                onClick={loadHistory}
                sx={{ fontSize: "0.72rem", fontWeight: 800, textTransform: "none" }}
              >
                Refresh History
              </Button>
            </Stack>

            {historyLoading ? (
              <Box sx={{ py: 6, textAlign: "center" }}>
                <CircularProgress size={24} sx={{ color: "#6D28D9" }} />
              </Box>
            ) : historyList.length === 0 ? (
              <Paper elevation={0} sx={{ p: 4, textAlign: "center", borderRadius: 2, bgcolor: "#FFF" }}>
                <Typography fontSize={12} color="#64748B" fontWeight={700}>
                  No replacement duty swaps recorded yet.
                </Typography>
              </Paper>
            ) : (
              <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 2, border: "1px solid #E2E8F0" }}>
                <Table size="small">
                  <TableHead sx={{ bgcolor: "#F1F5F9" }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 900, fontSize: "0.75rem", color: "#475569" }}>Time & Admin</TableCell>
                      <TableCell sx={{ fontWeight: 900, fontSize: "0.75rem", color: "#475569" }}>Officer A (New Duty)</TableCell>
                      <TableCell sx={{ fontWeight: 900, fontSize: "0.75rem", color: "#475569" }}>Officer B (New Duty)</TableCell>
                      <TableCell sx={{ fontWeight: 900, fontSize: "0.75rem", color: "#475569" }}>Reason</TableCell>
                      <TableCell sx={{ fontWeight: 900, fontSize: "0.75rem", color: "#475569" }}>Mail Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {historyList.map((row) => (
                      <TableRow key={row.id} hover>
                        <TableCell sx={{ fontSize: "0.75rem", verticalAlign: "top" }}>
                          <Typography fontSize={11} fontWeight={800} color="#0F172A">
                            {new Date(row.changedOn).toLocaleDateString()}
                          </Typography>
                          <Typography fontSize={10} color="#64748B">
                            {new Date(row.changedOn).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </Typography>
                          <Chip size="small" label={`by ${row.changedBy || "Admin"}`} sx={{ height: 16, fontSize: "0.6rem", mt: 0.5 }} />
                        </TableCell>

                        {/* Officer A */}
                        <TableCell sx={{ fontSize: "0.75rem", verticalAlign: "top" }}>
                          <Typography fontSize={11.5} fontWeight={900} color="#1E40AF">
                            {row.employeeA?.name}
                          </Typography>
                          <Typography fontSize={10.5} color="#334155" fontWeight={700}>
                            {row.newAssignmentForA?.date} ({row.newAssignmentForA?.shift})
                          </Typography>
                          <Typography fontSize={9.5} color="#64748B">
                            for {row.newAssignmentForA?.replaced}
                          </Typography>
                        </TableCell>

                        {/* Officer B */}
                        <TableCell sx={{ fontSize: "0.75rem", verticalAlign: "top" }}>
                          <Typography fontSize={11.5} fontWeight={900} color="#6D28D9">
                            {row.employeeB?.name}
                          </Typography>
                          <Typography fontSize={10.5} color="#334155" fontWeight={700}>
                            {row.newAssignmentForB?.date} ({row.newAssignmentForB?.shift})
                          </Typography>
                          <Typography fontSize={9.5} color="#64748B">
                            for {row.newAssignmentForB?.replaced}
                          </Typography>
                        </TableCell>

                        {/* Reason */}
                        <TableCell sx={{ fontSize: "0.72rem", color: "#475569", maxWidth: 160, verticalAlign: "top" }}>
                          {row.reason}
                        </TableCell>

                        {/* Mail Delivery & Resend */}
                        <TableCell sx={{ fontSize: "0.75rem", verticalAlign: "top" }}>
                          <Stack spacing={0.5}>
                            <Stack direction="row" alignItems="center" spacing={0.5}>
                              <Chip
                                size="small"
                                label={
                                  row.mailDelivery?.employeeA?.status === "sent"
                                    ? "✓ Mail A Sent"
                                    : row.mailDelivery?.employeeA?.status === "skipped"
                                    ? "Mail A Skipped"
                                    : "Mail A Pending/Failed"
                                }
                                sx={{
                                  height: 16,
                                  fontSize: "0.6rem",
                                  fontWeight: 800,
                                  bgcolor: row.mailDelivery?.employeeA?.status === "sent" ? "#DCFCE7" : "#FEE2E2",
                                  color: row.mailDelivery?.employeeA?.status === "sent" ? "#166534" : "#991B1B",
                                }}
                              />
                              <Tooltip title="Resend Mail to Officer A">
                                <IconButton
                                  size="small"
                                  onClick={() => handleResendMail(row, "A")}
                                  disabled={resendingForId === `${row.id}_A`}
                                  sx={{ p: 0.2 }}
                                >
                                  {resendingForId === `${row.id}_A` ? (
                                    <CircularProgress size={10} />
                                  ) : (
                                    <Send size={11} color="#2563EB" />
                                  )}
                                </IconButton>
                              </Tooltip>
                            </Stack>

                            <Stack direction="row" alignItems="center" spacing={0.5}>
                              <Chip
                                size="small"
                                label={
                                  row.mailDelivery?.employeeB?.status === "sent"
                                    ? "✓ Mail B Sent"
                                    : row.mailDelivery?.employeeB?.status === "skipped"
                                    ? "Mail B Skipped"
                                    : "Mail B Pending/Failed"
                                }
                                sx={{
                                  height: 16,
                                  fontSize: "0.6rem",
                                  fontWeight: 800,
                                  bgcolor: row.mailDelivery?.employeeB?.status === "sent" ? "#DCFCE7" : "#FEE2E2",
                                  color: row.mailDelivery?.employeeB?.status === "sent" ? "#166534" : "#991B1B",
                                }}
                              />
                              <Tooltip title="Resend Mail to Officer B">
                                <IconButton
                                  size="small"
                                  onClick={() => handleResendMail(row, "B")}
                                  disabled={resendingForId === `${row.id}_B`}
                                  sx={{ p: 0.2 }}
                                >
                                  {resendingForId === `${row.id}_B` ? (
                                    <CircularProgress size={10} />
                                  ) : (
                                    <Send size={11} color="#6D28D9" />
                                  )}
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Stack>
        )}
      </DialogContent>

      <DialogActions sx={{ p: 2, bgcolor: "#FFFFFF", borderTop: "1px solid #E2E8F0" }}>
        <Button onClick={onClose} sx={{ fontWeight: 800, color: "#64748B", textTransform: "none" }}>
          Close
        </Button>
        {tabIndex === 0 && (
          <Button
            variant="contained"
            onClick={handleExecuteSwap}
            disabled={submitting || !assignmentA || !assignmentB}
            startIcon={submitting ? <CircularProgress size={14} color="inherit" /> : <ArrowLeftRight size={15} />}
            sx={{
              bgcolor: "#6D28D9",
              color: "#FFF",
              fontWeight: 900,
              textTransform: "none",
              borderRadius: 2,
              px: 2.5,
              "&:hover": { bgcolor: "#5B21B6" },
            }}
          >
            {submitting ? "Swapping Duties..." : "Confirm & Swap Duties"}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}

