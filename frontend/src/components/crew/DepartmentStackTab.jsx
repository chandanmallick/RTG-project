import React, { useCallback, useEffect, useRef, useState } from "react";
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
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Switch,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { BarChart3, Calendar, Download, Mail, Pencil, Plus, RefreshCw, Save, Shield, Trash2, Upload, Users } from "lucide-react";
import api from "../../crewLegacy/api";

const todayIso = () => new Date().toISOString().slice(0, 10);

const DEPT_SEQUENCE_DEFAULT = [
  "System Operation",
  "Market Operation",
  "SCADA",
  "Communication",
  "Contracts",
  "Other",
];

// Shared highlighted tab bar style (identical to Alphabetical tabs)
const getHomogeneousTabsSx = (accentColor, activeBg) => ({
  px: 1.25,
  minHeight: 40,
  borderBottom: "1px solid #E2E8F0",
  bgcolor: "#F8FAFC",
  "& .MuiTab-root": {
    textTransform: "none",
    fontWeight: 600,
    fontSize: "0.82rem",
    minHeight: 40,
    py: 0.5,
    px: 1.5,
    borderRadius: "0 !important",
    color: "#64748B !important",
    bgcolor: "transparent !important",
    boxShadow: "none !important",
    borderBottom: "3px solid transparent",
    transition: "all 0.15s ease",
    "&.Mui-selected": {
      color: `${accentColor} !important`,
      fontWeight: 800,
      bgcolor: `${activeBg} !important`,
      borderBottom: `3px solid ${accentColor}`,
    },
    "&:hover:not(.Mui-selected)": {
      color: "#1E293B !important",
      bgcolor: "#F1F5F9 !important",
    },
  },
});

export default function DepartmentStackTab({ isAdmin = false, onLogicSaved = null }) {
  // Symmetric with Alphabetical: 0 = Duty & Stats, 1 = SIC Stack, 2 = Shift Engineer Stack, 3 = Effective Date & Rules
  const [subTab, setSubTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [savingLogic, setSavingLogic] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const fileInputRef = useRef(null);

  const [asOfDate, setAsOfDate] = useState(todayIso());
  const [showAllPeriods, setShowAllPeriods] = useState(true);

  const [canManageStack, setCanManageStack] = useState(isAdmin);
  const [effectiveDate, setEffectiveDate] = useState(todayIso());
  const [deptSequence, setDeptSequence] = useState(DEPT_SEQUENCE_DEFAULT);
  const [logicHistory, setLogicHistory] = useState([]);
  const [logicNote, setLogicNote] = useState("");
  const [activeLogic, setActiveLogic] = useState("alphabetical");

  const [entries, setEntries] = useState([]);
  const [sicEntries, setSicEntries] = useState([]);
  const [nonSicEntries, setNonSicEntries] = useState([]);
  const [sicActiveCycle, setSicActiveCycle] = useState([]);
  const [nonSicActiveCycle, setNonSicActiveCycle] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [form, setForm] = useState({
    employeeId: "",
    name: "",
    department: "System Operation",
    designation: "",
    poolType: "SIC",
    isEmergency: false,
    startDate: todayIso(),
    endDate: `${new Date().getFullYear()}-12-31`,
    stackOrder: 1,
    isActive: true,
    notes: "",
  });
  const [sendingMailId, setSendingMailId] = useState("");
  const [rejDialog, setRejDialog] = useState({ open: false, row: null });
  const [matrixSearch, setMatrixSearch] = useState("");
  const [matrixPoolFilter, setMatrixPoolFilter] = useState("ALL");
  const [matrixSort, setMatrixSort] = useState("order");

  const loadData = useCallback(async (dt = asOfDate, incAll = showAllPeriods) => {
    setLoading(true);
    setError("");
    try {
      const [stackRes, empRes] = await Promise.all([
        api.get("/replacement/department-stack", {
          params: { asOfDate: dt, includeAll: incAll },
        }),
        api.get("/leave/employees").catch(() => ({ data: [] })),
      ]);
      const payload = stackRes.data || {};
      const lc = payload.logicConfig || {};
      setActiveLogic(lc.allocationLogic || "alphabetical");
      setEffectiveDate(lc.logicEffectiveDate || todayIso());
      setDeptSequence(lc.departmentSequence || DEPT_SEQUENCE_DEFAULT);
      setLogicHistory(lc.logicHistory || []);
      setCanManageStack(Boolean(payload.canManageStack || isAdmin));
      setEntries(payload.entries || []);
      setSicEntries(payload.sicEntries || []);
      setNonSicEntries(payload.nonSicEntries || []);
      setSicActiveCycle(payload.sicActiveCycle || []);
      setNonSicActiveCycle(payload.nonSicActiveCycle || []);
      const empList = Array.isArray(empRes.data) ? empRes.data : empRes.data?.employees || [];
      setEmployees(empList);
    } catch (err) {
      setError(err?.response?.data?.detail || "Could not load department stack.");
    } finally {
      setLoading(false);
    }
  }, [asOfDate, showAllPeriods, isAdmin]);

  useEffect(() => {
    loadData(asOfDate, showAllPeriods);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSaveEffectiveDate = async () => {
    setSavingLogic(true);
    setError("");
    setNotice("");
    try {
      const res = await api.put("/replacement/logic-config", {
        allocationLogic: activeLogic,
        logicEffectiveDate: effectiveDate,
        departmentSequence: deptSequence,
        note: logicNote,
      });
      setLogicHistory(res.data?.logicHistory || []);
      setLogicNote("");
      setNotice(`Saved effective date: ${effectiveDate}.`);
      if (onLogicSaved) onLogicSaved(res.data);
      loadData(asOfDate, showAllPeriods);
    } catch (err) {
      setError(err?.response?.data?.detail || "Only administrators can update logic settings.");
    } finally {
      setSavingLogic(false);
    }
  };

  const downloadTemplate = () => {
    const csv = [
      "employeeId,name,department,designation,poolType,startDate,endDate,stackOrder,notes",
      "00313,Example Name,System Operation,Engineer,SIC,2027-01-01,2027-03-31,1,Q1 nomination",
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "department_stack_template.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleUploadFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    setNotice("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await api.post("/replacement/department-stack/upload", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setNotice(res.data?.message || `Uploaded ${res.data?.inserted || 0} entries.`);
      loadData(asOfDate, showAllPeriods);
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to upload stack file.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const openAddDialog = (defaultPool = "SIC", isEmergency = false) => {
    setEditingEntry(null);
    setForm({
      employeeId: "",
      name: "",
      department: "System Operation",
      designation: "",
      poolType: defaultPool,
      isEmergency: Boolean(isEmergency),
      startDate: asOfDate,
      endDate: `${new Date().getFullYear()}-12-31`,
      stackOrder: (defaultPool === "SIC" ? sicEntries.length : nonSicEntries.length) + 1,
      isActive: true,
      notes: "",
    });
    setDialogOpen(true);
  };

  const openEditDialog = (row) => {
    setEditingEntry(row);
    setForm({
      employeeId: row.employeeId,
      name: row.name,
      department: row.department,
      designation: row.designation,
      poolType: row.poolType,
      isEmergency: Boolean(row.isEmergency),
      startDate: row.startDate,
      endDate: row.endDate,
      stackOrder: row.stackOrder,
      isActive: row.isActive,
      notes: row.notes || "",
    });
    setDialogOpen(true);
  };

  const handleEmployeePick = (eid) => {
    const emp = employees.find((e) => String(e.userId || e.employeeId) === String(eid));
    setForm((prev) => ({
      ...prev,
      employeeId: eid,
      name: emp?.name || eid,
      department: emp?.department || prev.department,
      designation: emp?.designation || "",
    }));
  };

  const handleSaveEntry = async () => {
    setError("");
    setNotice("");
    try {
      if (editingEntry?.id) {
        await api.put(`/replacement/department-stack/${editingEntry.id}`, form);
        setNotice(`Updated ${form.name}.`);
      } else {
        await api.post("/replacement/department-stack", form);
        setNotice(`Added ${form.name} to ${form.poolType} stack.`);
      }
      setDialogOpen(false);
      loadData(asOfDate, showAllPeriods);
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to save stack entry.");
    }
  };

  const handleDeleteEntry = async (row) => {
    if (!window.confirm(`Remove ${row.name} (${row.startDate} → ${row.endDate})?`)) return;
    try {
      await api.delete(`/replacement/department-stack/${row.id}`);
      setNotice(`Removed ${row.name}.`);
      loadData(asOfDate, showAllPeriods);
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to delete entry.");
    }
  };

  const handleSendExclusionMail = async (row) => {
    setSendingMailId(row.id);
    setError("");
    setNotice("");
    try {
      const res = await api.post(`/replacement/department-stack/${row.id}/send-exclusion-mail`);
      setNotice(`Red alert mail sent to ${(res.data?.to || []).join(", ")}.`);
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to send alert mail.");
    } finally {
      setSendingMailId("");
    }
  };

  const excludedCount = entries.filter((e) => e.isExcludedRed).length;

  const _renderRowsTable = (subset, emptyText, defaultPoolKey, isEmerg = false) => (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 2,
        border: isEmerg ? "1px solid #FCD34D" : "1px solid #E2E8F0",
        overflow: "hidden",
      }}
    >
      {isEmerg && (
        <Box
          sx={{
            px: 1.5,
            py: 0.65,
            bgcolor: "#FFFBEB",
            borderBottom: "1px solid #FDE68A",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography sx={{ fontWeight: 900, fontSize: 12, color: "#92400E" }}>
            Emergency Pool ({subset.length}) — Placed below Regular Stack
          </Typography>
          {canManageStack && (
            <Button
              size="small"
              variant="outlined"
              startIcon={<Plus size={12} />}
              onClick={() => openAddDialog(defaultPoolKey, true)}
              sx={{
                textTransform: "none",
                fontWeight: 800,
                fontSize: 11,
                py: 0.15,
                borderColor: "#D97706",
                color: "#B45309",
                bgcolor: "#FFFFFF",
              }}
            >
              Add Emergency
            </Button>
          )}
        </Box>
      )}
      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ bgcolor: isEmerg ? "#FEFCE8" : "#F8FAFC" }}>
              <TableCell sx={{ fontWeight: 800, py: 0.55, fontSize: 11.5, width: 52 }}>Seq</TableCell>
              <TableCell sx={{ fontWeight: 800, py: 0.55, fontSize: 11.5 }}>Employee</TableCell>
              <TableCell sx={{ fontWeight: 800, py: 0.55, fontSize: 11.5 }}>Department</TableCell>
              <TableCell sx={{ fontWeight: 800, py: 0.55, fontSize: 11.5 }}>Period (YES)</TableCell>
              <TableCell sx={{ fontWeight: 800, py: 0.55, fontSize: 11.5 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 800, py: 0.55, fontSize: 11.5 }}>Duty Rejection (Click)</TableCell>
              {canManageStack && <TableCell align="right" sx={{ fontWeight: 800, py: 0.55, fontSize: 11.5 }}>Actions</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={canManageStack ? 7 : 6} align="center" sx={{ py: 3 }}><CircularProgress size={20} /></TableCell></TableRow>
            ) : subset.length === 0 ? (
              <TableRow>
                <TableCell colSpan={canManageStack ? 7 : 6} align="center" sx={{ py: 2.5, fontSize: 12, color: "#64748B" }}>
                  {emptyText}
                </TableCell>
              </TableRow>
            ) : (
              subset.map((row, idx) => (
                <TableRow key={`${defaultPoolKey}-${isEmerg ? "em" : "rg"}-${row.id}`} hover sx={{ bgcolor: row.isExcludedRed ? "#FEF2F2" : undefined }}>
                  <TableCell sx={{ py: 0.45, fontSize: 12, fontWeight: 900, color: row.isExcludedRed ? "#B91C1C" : isEmerg ? "#B45309" : "#133B5C" }}>
                    {isEmerg ? `E${idx + 1}` : `#${idx + 1}`}
                  </TableCell>
                  <TableCell sx={{ py: 0.45, fontSize: 12, fontWeight: 700, color: row.isExcludedRed ? "#B91C1C" : "#0F172A" }}>
                    {row.name} <Typography component="span" sx={{ fontSize: 10.5, color: "#64748B" }}>({row.employeeId})</Typography>
                    {isEmerg && (
                      <Chip size="small" label="EMG" sx={{ ml: 0.6, height: 16, fontSize: 9, fontWeight: 900, bgcolor: "#FEF3C7", color: "#B45309" }} />
                    )}
                  </TableCell>
                  <TableCell sx={{ py: 0.45, fontSize: 12, color: "#475569" }}>{row.department}</TableCell>
                  <TableCell sx={{ py: 0.45, fontSize: 11.5, fontWeight: 600 }}>{row.startDate} → {row.endDate}</TableCell>
                  <TableCell sx={{ py: 0.45 }}>
                    <Chip size="small" label={row.inActivePeriod ? "Active" : row.isActive ? "Out of Date" : "Off"} color={row.inActivePeriod ? "success" : "default"} sx={{ height: 19, fontSize: 10, fontWeight: 700 }} />
                  </TableCell>
                  <TableCell sx={{ py: 0.45 }}>
                    <Chip
                      size="small"
                      clickable
                      onClick={() => setRejDialog({ open: true, row })}
                      label={row.cooldownStatus}
                      color={row.isExcludedRed ? "error" : row.rejectionCount > 0 ? "warning" : "success"}
                      variant={row.isExcludedRed ? "filled" : "outlined"}
                      sx={{ height: 20, fontSize: 10, fontWeight: 800, cursor: "pointer" }}
                    />
                  </TableCell>
                  {canManageStack && (
                    <TableCell align="right" sx={{ py: 0.25 }}>
                      {isAdmin && row.isExcludedRed && (
                        <Tooltip title="Send Red Exclusion Mail to HOD & Person">
                          <span>
                            <IconButton size="small" color="error" disabled={sendingMailId === row.id} onClick={() => handleSendExclusionMail(row)}>
                              <Mail size={14} />
                            </IconButton>
                          </span>
                        </Tooltip>
                      )}
                      <IconButton size="small" onClick={() => openEditDialog(row)}><Pencil size={14} /></IconButton>
                      <IconButton size="small" color="error" onClick={() => handleDeleteEntry(row)}><Trash2 size={14} /></IconButton>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );

  const renderPoolTable = (rows, poolLabel, defaultPoolKey) => {
    const regularRows = rows.filter((r) => !r.isEmergency);
    const emergencyRows = rows.filter((r) => Boolean(r.isEmergency));
    return (
      <Stack spacing={1.25}>
        <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} spacing={1}>
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
            <TextField
              size="small"
              type="date"
              label="Effective On"
              value={asOfDate}
              onChange={(e) => {
                setAsOfDate(e.target.value);
                loadData(e.target.value, showAllPeriods);
              }}
              InputLabelProps={{ shrink: true }}
              sx={{ minWidth: 155 }}
            />
            <Stack direction="row" alignItems="center" spacing={0.25}>
              <Switch
                size="small"
                checked={showAllPeriods}
                onChange={(e) => {
                  setShowAllPeriods(e.target.checked);
                  loadData(asOfDate, e.target.checked);
                }}
              />
              <Typography sx={{ fontSize: 11.5, fontWeight: 700, color: "#475569" }}>All periods</Typography>
            </Stack>
            <Button size="small" variant="outlined" startIcon={<RefreshCw size={13} />} onClick={() => loadData(asOfDate, showAllPeriods)} sx={{ textTransform: "none", fontWeight: 700, py: 0.35 }}>
              Refresh
            </Button>
          </Stack>

          {canManageStack && (
            <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
              <Button size="small" variant="outlined" startIcon={<Download size={13} />} onClick={downloadTemplate} sx={{ textTransform: "none", fontWeight: 700, py: 0.35 }}>
                Template
              </Button>
              <Button
                size="small"
                variant="outlined"
                startIcon={uploading ? <CircularProgress size={13} /> : <Upload size={13} />}
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                sx={{ textTransform: "none", fontWeight: 700, py: 0.35 }}
              >
                Upload
              </Button>
              <Button
                size="small"
                variant="contained"
                startIcon={<Plus size={14} />}
                onClick={() => openAddDialog(defaultPoolKey, false)}
                sx={{ textTransform: "none", fontWeight: 800, bgcolor: "#03624C", "&:hover": { bgcolor: "#024B3A" }, py: 0.4 }}
              >
                Add {poolLabel}
              </Button>
            </Stack>
          )}
        </Stack>

        <Alert severity="info" sx={{ py: 0.25, fontSize: 11.5, borderRadius: 1.5 }}>
          <strong>Duty Rejection Rule:</strong> Click any candidate&apos;s rejection chip to view exact dates/reasons. After the <strong>3rd rejection</strong> in a cycle, the person is <strong>red-marked &amp; excluded</strong> (auto email to HOD &amp; person) and returns after the <strong>4th iteration</strong>.
        </Alert>

        {_renderRowsTable(
          regularRows,
          `No regular ${poolLabel} stack entries yet. ${canManageStack ? `Use "Add ${poolLabel}" or "Upload" (Admin & HOD access).` : ""}`,
          defaultPoolKey,
          false
        )}

        {_renderRowsTable(
          emergencyRows,
          `No ${poolLabel} emergency pool members registered. Use "Add Emergency" to place backup persons below the regular stack.`,
          defaultPoolKey,
          true
        )}
      </Stack>
    );
  };

  return (
    <Box>
      <input ref={fileInputRef} type="file" accept=".csv,.xlsx,.xls" style={{ display: "none" }} onChange={handleUploadFile} />

      {/* Symmetric, Highlighted Sub-Tabs (Matches Alphabetical Tab Bar 1:1) */}
      <Tabs
        value={subTab}
        onChange={(_, v) => setSubTab(v)}
        variant="scrollable"
        scrollButtons="auto"
        TabIndicatorProps={{ style: { display: "none" } }}
        sx={getHomogeneousTabsSx("#03624C", "#ECFDF5")}
      >
        <Tab icon={<BarChart3 size={15} />} iconPosition="start" label="Duty & Rejection Matrix" />
        <Tab
          icon={<Users size={15} />}
          iconPosition="start"
          label={
            <Stack direction="row" spacing={0.6} alignItems="center">
              <span>SIC Pool</span>
              <Chip size="small" label={sicEntries.length} sx={{ height: 18, fontSize: 10.5, fontWeight: 800 }} />
            </Stack>
          }
        />
        <Tab
          icon={<Shield size={15} />}
          iconPosition="start"
          label={
            <Stack direction="row" spacing={0.6} alignItems="center">
              <span>Shift Engineer Pool</span>
              <Chip size="small" label={nonSicEntries.length} sx={{ height: 18, fontSize: 10.5, fontWeight: 800 }} />
            </Stack>
          }
        />
        <Tab
          icon={<Calendar size={15} />}
          iconPosition="start"
          label={
            <Stack direction="row" spacing={0.6} alignItems="center">
              <span>Exclusion</span>
              {excludedCount > 0 && <Chip size="small" color="error" label={excludedCount} sx={{ height: 18, fontSize: 10.5, fontWeight: 800 }} />}
            </Stack>
          }
        />
      </Tabs>

      <Box sx={{ p: 1.5 }}>
        {error && <Alert severity="error" onClose={() => setError("")} sx={{ mb: 1.25, py: 0.25, borderRadius: 1.5 }}>{error}</Alert>}
        {notice && <Alert severity="success" onClose={() => setNotice("")} sx={{ mb: 1.25, py: 0.25, borderRadius: 1.5 }}>{notice}</Alert>}

        {/* TAB 0: DUTY & REJECTION MATRIX (Homogeneous with Alphabetical) */}
        {subTab === 0 && (() => {
          const allMatrixRows = (entries || [])
            .filter((r) => {
              if (matrixPoolFilter === "SIC") return r.poolType === "SIC" || r.poolType === "Both";
              if (matrixPoolFilter === "Shift Engineer") return r.poolType === "Shift Engineer" || r.poolType === "Both";
              return true;
            })
            .filter((r) => {
              const q = matrixSearch.trim().toLowerCase();
              if (!q) return true;
              return (
                String(r.name || "").toLowerCase().includes(q) ||
                String(r.employeeId || "").toLowerCase().includes(q) ||
                String(r.department || "").toLowerCase().includes(q) ||
                String(r.designation || "").toLowerCase().includes(q)
              );
            })
            .sort((a, b) => {
              if (matrixSort === "name") return String(a.name || "").localeCompare(String(b.name || ""));
              if (matrixSort === "rejections") return Number(b.rejectionCount || 0) - Number(a.rejectionCount || 0);
              return Number(a.stackOrder || 0) - Number(b.stackOrder || 0);
            });

          return (
            <Box sx={{ p: 0.5 }}>
              {/* Clean Single-Row Toolbar matching Alphabetical */}
              <Stack
                direction={{ xs: "column", lg: "row" }}
                spacing={1.25}
                justifyContent="space-between"
                alignItems={{ xs: "stretch", lg: "center" }}
                sx={{ mb: 1.5 }}
              >
                <Stack direction={{ xs: "column", sm: "row" }} spacing={1} alignItems={{ sm: "center" }} flexWrap="wrap" useFlexGap>
                  <TextField
                    size="small"
                    placeholder="Search..."
                    value={matrixSearch}
                    onChange={(e) => setMatrixSearch(e.target.value)}
                    sx={{
                      minWidth: 200,
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 999,
                        bgcolor: "#F8FAFC",
                        fontSize: 13,
                        height: 34,
                      },
                    }}
                  />

                  <Box
                    sx={{
                      display: "inline-flex",
                      p: 0.3,
                      borderRadius: 999,
                      bgcolor: "#F1F5F9",
                      border: "1px solid #E2E8F0",
                    }}
                  >
                    {[
                      { key: "ALL", label: "ALL" },
                      { key: "SIC", label: "SIC" },
                      { key: "Shift Engineer", label: "Shift Engineer" },
                    ].map((opt) => {
                      const active = matrixPoolFilter === opt.key;
                      return (
                        <Button
                          key={opt.key}
                          size="small"
                          onClick={() => setMatrixPoolFilter(opt.key)}
                          sx={{
                            textTransform: "none",
                            fontWeight: active ? 800 : 600,
                            fontSize: 12,
                            borderRadius: 999,
                            px: 1.4,
                            py: 0.25,
                            minWidth: 0,
                            whiteSpace: "nowrap",
                            bgcolor: active ? "#03624C" : "transparent",
                            color: active ? "#FFFFFF" : "#475569",
                            "&:hover": { bgcolor: active ? "#03624C" : "#E2E8F0" },
                          }}
                        >
                          {opt.label}
                        </Button>
                      );
                    })}
                  </Box>

                  <FormControl size="small" sx={{ minWidth: 155 }}>
                    <Select
                      value={matrixSort}
                      onChange={(e) => setMatrixSort(e.target.value)}
                      sx={{
                        height: 34,
                        borderRadius: 999,
                        bgcolor: "#F8FAFC",
                        fontSize: 12,
                        fontWeight: 700,
                        "& .MuiOutlinedInput-notchedOutline": { borderColor: "#E2E8F0" },
                      }}
                    >
                      <MenuItem value="order" sx={{ fontSize: 12.5 }}>Sort: Cycle Order</MenuItem>
                      <MenuItem value="name" sx={{ fontSize: 12.5 }}>Sort: Name (A–Z)</MenuItem>
                      <MenuItem value="rejections" sx={{ fontSize: 12.5 }}>Sort: Rejections</MenuItem>
                    </Select>
                  </FormControl>

                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => loadData(asOfDate, showAllPeriods)}
                    startIcon={<RefreshCw size={13} />}
                    disabled={loading}
                    sx={{
                      textTransform: "none",
                      fontWeight: 700,
                      fontSize: 12,
                      borderRadius: 999,
                      height: 34,
                      px: 1.75,
                      borderColor: "#CBD5E1",
                      color: "#1E293B",
                    }}
                  >
                    Refresh
                  </Button>
                </Stack>

                <Chip
                  size="small"
                  label={`Effective period: ${effectiveDate || "—"} to --`}
                  sx={{
                    fontWeight: 700,
                    fontSize: 11.5,
                    height: 30,
                    px: 0.75,
                    borderRadius: 999,
                    bgcolor: "#ECFDF5",
                    color: "#047857",
                    border: "1px solid #A7F3D0",
                    alignSelf: { xs: "flex-start", lg: "center" },
                  }}
                />
              </Stack>

              {/* Policy Banner matching Alphabetical */}
              <Paper
                elevation={0}
                sx={{
                  p: 1.75,
                  mb: 1.75,
                  borderRadius: 2,
                  bgcolor: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  borderLeft: "4px solid #03624C",
                }}
              >
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.4 }} flexWrap="wrap" useFlexGap>
                  <Typography sx={{ fontWeight: 800, fontSize: 13, color: "#0F172A" }}>
                    Sequential Allocation Denial &amp; Deferral Policy
                  </Typography>
                  <Chip
                    size="small"
                    label="Active Policy: 4 Iterations Cooldown"
                    sx={{ fontWeight: 800, height: 20, fontSize: 10.5, bgcolor: "#ECFDF5", color: "#03624C" }}
                  />
                </Stack>
                <Typography sx={{ color: "#475569", fontSize: 12, lineHeight: 1.45 }}>
                  <strong>Open Allocation Rule:</strong> Stack order follows <strong>{deptSequence.join(" → ")}</strong>. When an assigned replacement duty is denied, the candidate enters a <strong>4-iteration cooldown</strong>. After the <strong>3rd rejection</strong> in a cycle, the person is <strong>red-marked &amp; excluded</strong> (auto email to HOD &amp; employee) and re-enters after 4 iterations.
                </Typography>
              </Paper>

              {/* Clean Cycle Matrix Table */}
              <TableContainer
                sx={{
                  border: "1px solid #E2E8F0",
                  borderRadius: 2,
                  maxHeight: 540,
                  overflowX: "auto",
                }}
              >
                <Table stickyHeader size="small">
                  <TableHead>
                    <TableRow sx={{ "& th": { bgcolor: "#F1F5F9", fontWeight: 800, color: "#334155", py: 1.2, fontSize: 12 } }}>
                      <TableCell width="50" align="center">#</TableCell>
                      <TableCell sx={{ minWidth: 200 }}>Employee</TableCell>
                      <TableCell sx={{ minWidth: 115 }}>Pool</TableCell>
                      <TableCell align="center" sx={{ minWidth: 110 }}>Cycle 1</TableCell>
                      <TableCell align="center" sx={{ minWidth: 110 }}>Cycle 2</TableCell>
                      <TableCell align="center" sx={{ minWidth: 110 }}>Cycle 3</TableCell>
                      <TableCell align="center" sx={{ minWidth: 120 }}>Effective Period</TableCell>
                      <TableCell align="center" sx={{ minWidth: 100 }}>Rejections</TableCell>
                      <TableCell align="center" sx={{ minWidth: 110 }}>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {allMatrixRows.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={9} align="center" sx={{ py: 5, color: "#64748B", fontSize: 13 }}>
                          {loading ? <CircularProgress size={22} /> : "No stack entries found. Add nominations in SIC Pool or Shift Engineer Pool."}
                        </TableCell>
                      </TableRow>
                    ) : (
                      allMatrixRows.map((row, idx) => (
                        <TableRow
                          key={row.id || idx}
                          hover
                          sx={{
                            bgcolor: row.isExcludedRed ? "#FEF2F2" : row.isEmergency ? "#FFFBEB" : "inherit",
                          }}
                        >
                          <TableCell align="center" sx={{ fontWeight: 700, color: "#64748B", fontSize: 12 }}>
                            {idx + 1}
                          </TableCell>
                          <TableCell>
                            <Typography sx={{ fontWeight: 800, fontSize: 12.5, color: row.isExcludedRed ? "#B91C1C" : "#0F172A" }}>
                              {row.name}
                            </Typography>
                            <Typography sx={{ fontSize: 11, color: "#64748B" }}>
                              {row.employeeId}{row.designation ? ` · ${row.designation}` : ""}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              size="small"
                              label={row.poolType}
                              sx={{
                                height: 22,
                                fontSize: 11,
                                fontWeight: 700,
                                bgcolor: row.poolType === "SIC" ? "#EFF6FF" : "#ECFDF5",
                                color: row.poolType === "SIC" ? "#1D4ED8" : "#047857",
                              }}
                            />
                          </TableCell>
                          <TableCell align="center" sx={{ fontSize: 11.5, color: "#475569" }}>
                            {row.cycle1 || (row.stackOrder ? `#${row.stackOrder}` : "—")}
                          </TableCell>
                          <TableCell align="center" sx={{ fontSize: 11.5, color: "#94A3B8" }}>
                            {row.cycle2 || "—"}
                          </TableCell>
                          <TableCell align="center" sx={{ fontSize: 11.5, color: "#94A3B8" }}>
                            {row.cycle3 || "—"}
                          </TableCell>
                          <TableCell align="center" sx={{ fontSize: 11, color: "#475569", whiteSpace: "nowrap" }}>
                            {row.startDate || "—"} → {row.endDate || "--"}
                          </TableCell>
                          <TableCell align="center">
                            <Chip
                              size="small"
                              label={row.rejectionCount || 0}
                              color={(row.rejectionCount || 0) >= 3 ? "error" : (row.rejectionCount || 0) > 0 ? "warning" : "default"}
                              onClick={() => setRejDialog({ open: true, row })}
                              sx={{ height: 22, fontSize: 11, fontWeight: 800, cursor: "pointer" }}
                            />
                          </TableCell>
                          <TableCell align="center">
                            {row.isExcludedRed ? (
                              <Chip size="small" color="error" label="Excluded" sx={{ height: 20, fontSize: 10.5, fontWeight: 800 }} />
                            ) : row.isEmergency ? (
                              <Chip size="small" color="warning" label="Emergency" sx={{ height: 20, fontSize: 10.5, fontWeight: 800 }} />
                            ) : (
                              <Chip size="small" color="success" variant="outlined" label="Active" sx={{ height: 20, fontSize: 10.5, fontWeight: 700 }} />
                            )}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          );
        })()}

        {/* TAB 1: SIC STACK */}
        {subTab === 1 && renderPoolTable(sicEntries, "SIC", "SIC")}

        {/* TAB 2: SHIFT ENGINEER STACK */}
        {subTab === 2 && renderPoolTable(nonSicEntries, "Shift Engineer", "Shift Engineer")}

        {/* TAB 3: EFFECTIVE DATE & RULES */}
        {subTab === 3 && (
          <Stack spacing={1.25}>
            <Paper elevation={0} sx={{ p: 1.5, borderRadius: 2, border: "1px solid #E2E8F0", bgcolor: "#F8FAFC" }}>
              <Stack direction={{ xs: "column", md: "row" }} spacing={1.25} alignItems={{ md: "center" }} flexWrap="wrap" useFlexGap sx={{ pt: 0.25 }}>
                <TextField
                  size="small"
                  type="date"
                  label="Shared Effective Date"
                  value={effectiveDate}
                  disabled={!isAdmin}
                  onChange={(e) => setEffectiveDate(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  sx={{ bgcolor: "#FFFFFF", minWidth: 185 }}
                />
                <TextField
                  size="small"
                  label="Note (Optional)"
                  value={logicNote}
                  disabled={!isAdmin}
                  onChange={(e) => setLogicNote(e.target.value)}
                  sx={{ bgcolor: "#FFFFFF", flex: 1, minWidth: 180 }}
                />
                {isAdmin && (
                  <Button
                    size="small"
                    variant="contained"
                    startIcon={savingLogic ? <CircularProgress size={13} color="inherit" /> : <Save size={14} />}
                    disabled={savingLogic}
                    onClick={handleSaveEffectiveDate}
                    sx={{ textTransform: "none", fontWeight: 800, bgcolor: "#03624C", "&:hover": { bgcolor: "#024B3A" }, py: 0.65 }}
                  >
                    Save Date
                  </Button>
                )}
              </Stack>
              <Typography sx={{ fontSize: 11.5, color: "#475569", mt: 1 }}>
                Stack sequence: <strong>{deptSequence.join(" → ")}</strong>. After <strong>3rd rejection</strong>, employee is <strong>excluded &amp; red-marked</strong>, mail goes to <strong>HOD &amp; employee</strong>, and they return after the <strong>4th iteration</strong>.
              </Typography>
            </Paper>

            {logicHistory.length > 0 && (
              <Paper elevation={0} sx={{ borderRadius: 2, border: "1px solid #E2E8F0", overflow: "hidden" }}>
                <TableContainer sx={{ maxHeight: 190 }}>
                  <Table size="small" stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 800, py: 0.5, fontSize: 11.5 }}>Changed At</TableCell>
                        <TableCell sx={{ fontWeight: 800, py: 0.5, fontSize: 11.5 }}>Logic</TableCell>
                        <TableCell sx={{ fontWeight: 800, py: 0.5, fontSize: 11.5 }}>Effective Date</TableCell>
                        <TableCell sx={{ fontWeight: 800, py: 0.5, fontSize: 11.5 }}>By</TableCell>
                        <TableCell sx={{ fontWeight: 800, py: 0.5, fontSize: 11.5 }}>Note</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {logicHistory.map((h, i) => (
                        <TableRow key={i}>
                          <TableCell sx={{ py: 0.4, fontSize: 11.5 }}>{h.changedAt}</TableCell>
                          <TableCell sx={{ py: 0.4, fontSize: 11.5, fontWeight: 700 }}>{h.logic === "department_stack" ? "Dept Stack" : "Alphabetical"}</TableCell>
                          <TableCell sx={{ py: 0.4, fontSize: 11.5 }}>{h.effectiveDate}</TableCell>
                          <TableCell sx={{ py: 0.4, fontSize: 11.5 }}>{h.changedByName || h.changedBy}</TableCell>
                          <TableCell sx={{ py: 0.4, fontSize: 11.5 }}>{h.note || "-"}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            )}
          </Stack>
        )}
      </Box>

      {/* Add / Edit Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 900, py: 1.5 }}>
          {editingEntry ? "Edit Stack Entry" : "Add Person to Stack"}
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={1.5} sx={{ pt: 0.5 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Select Employee</InputLabel>
              <Select label="Select Employee" value={form.employeeId} onChange={(e) => handleEmployeePick(e.target.value)}>
                {employees.map((e) => {
                  const id = String(e.userId || e.employeeId);
                  return <MenuItem key={id} value={id}>{e.name} ({id}) — {e.department || "-"}</MenuItem>;
                })}
              </Select>
            </FormControl>
            <Stack direction="row" spacing={1.5}>
              <FormControl fullWidth size="small">
                <InputLabel>Department</InputLabel>
                <Select label="Department" value={form.department} onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}>
                  {DEPT_SEQUENCE_DEFAULT.map((d) => <MenuItem key={d} value={d}>{d}</MenuItem>)}
                </Select>
              </FormControl>
              <FormControl fullWidth size="small">
                <InputLabel>Pool</InputLabel>
                <Select label="Pool" value={form.poolType} onChange={(e) => setForm((p) => ({ ...p, poolType: e.target.value }))}>
                  <MenuItem value="SIC">SIC</MenuItem>
                  <MenuItem value="Shift Engineer">Shift Engineer</MenuItem>
                  <MenuItem value="Both">Both (SIC &amp; Shift Eng.)</MenuItem>
                </Select>
              </FormControl>
            </Stack>
            <Stack direction="row" spacing={1.5}>
              <TextField fullWidth size="small" type="date" label="From Date" value={form.startDate} onChange={(e) => setForm((p) => ({ ...p, startDate: e.target.value }))} InputLabelProps={{ shrink: true }} />
              <TextField fullWidth size="small" type="date" label="To Date" value={form.endDate} onChange={(e) => setForm((p) => ({ ...p, endDate: e.target.value }))} InputLabelProps={{ shrink: true }} />
            </Stack>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <TextField size="small" type="number" label="Stack Order" value={form.stackOrder} onChange={(e) => setForm((p) => ({ ...p, stackOrder: Number(e.target.value) || 1 }))} sx={{ width: 130 }} />
              <Stack direction="row" alignItems="center" spacing={0.5}>
                <Switch size="small" checked={form.isActive} onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))} />
                <Typography variant="body2" sx={{ fontWeight: 700 }}>Active</Typography>
              </Stack>
              <Stack direction="row" alignItems="center" spacing={0.5}>
                <Switch size="small" color="warning" checked={Boolean(form.isEmergency)} onChange={(e) => setForm((p) => ({ ...p, isEmergency: e.target.checked }))} />
                <Typography variant="body2" sx={{ fontWeight: 800, color: "#B45309" }}>Emergency Pool</Typography>
              </Stack>
            </Stack>
            <TextField fullWidth size="small" label="Notes" value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ py: 1 }}>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveEntry} disabled={!form.employeeId}>
            {editingEntry ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Duty Rejection Details Dialog */}
      <Dialog open={rejDialog.open} onClose={() => setRejDialog({ open: false, row: null })} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 900, py: 1.5, color: rejDialog.row?.isExcludedRed ? "#B91C1C" : "#0F172A" }}>
          Duty Rejection History · {rejDialog.row?.name} ({rejDialog.row?.employeeId})
        </DialogTitle>
        <DialogContent dividers>
          {rejDialog.row && (
            <Stack spacing={1.25}>
              <Chip
                label={rejDialog.row.cooldownStatus}
                color={rejDialog.row.isExcludedRed ? "error" : rejDialog.row.rejectionCount > 0 ? "warning" : "success"}
                sx={{ alignSelf: "flex-start", fontWeight: 800 }}
              />
              {(rejDialog.row.rejectionItems || []).length === 0 ? (
                <Typography sx={{ fontSize: 13, color: "#64748B", py: 1 }}>
                  No rejections recorded in the current cycle.
                </Typography>
              ) : (
                <TableContainer component={Paper} elevation={0} sx={{ border: "1px solid #E2E8F0" }}>
                  <Table size="small">
                    <TableHead>
                      <TableRow sx={{ bgcolor: "#F8FAFC" }}>
                        <TableCell sx={{ fontWeight: 800 }}>Date</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Shift</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Reason</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {(rejDialog.row.rejectionItems || []).map((it, idx) => (
                        <TableRow key={idx}>
                          <TableCell>{it.date || "-"}</TableCell>
                          <TableCell>{it.shift || "-"}</TableCell>
                          <TableCell>{it.reason || "-"}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ py: 1 }}>
          {isAdmin && rejDialog.row?.isExcludedRed && (
            <Button
              color="error"
              variant="outlined"
              startIcon={<Mail size={14} />}
              disabled={sendingMailId === rejDialog.row?.id}
              onClick={() => handleSendExclusionMail(rejDialog.row)}
              sx={{ textTransform: "none", fontWeight: 800 }}
            >
              Send Red Alert Mail (HOD &amp; Person)
            </Button>
          )}
          <Button onClick={() => setRejDialog({ open: false, row: null })}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
