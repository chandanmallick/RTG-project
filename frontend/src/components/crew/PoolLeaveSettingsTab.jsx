import React, { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Stack,
  Switch,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { Save, Settings, ShieldCheck } from "lucide-react";
import api from "../../crewLegacy/api";

const todayIso = () => new Date().toISOString().slice(0, 10);

export default function PoolLeaveSettingsTab() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Replacement logic settings
  const [allocationLogic, setAllocationLogic] = useState("alphabetical");
  const [logicEffectiveDate, setLogicEffectiveDate] = useState(todayIso());
  const [logicNote, setLogicNote] = useState("");

  // Allocation & Execution Mode settings
  const [autoMode, setAutoMode] = useState(false); // true = Auto Live (07:00 scheduler), false = Manual
  const [liveDuty, setLiveDuty] = useState(true); // true = Live Duty, false = Test Basis
  const [noticeDays, setNoticeDays] = useState(5);
  const [longDurationThreshold, setLongDurationThreshold] = useState(3);

  // Leave approval restriction settings
  const [restrictMultipleLeave, setRestrictMultipleLeave] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [logicRes, rosterRes, leaveRuleRes] = await Promise.all([
        api.get("/replacement/logic-config"),
        api.get("/replacement/roster/config"),
        api.get("/admin/settings/group-leave-rule").catch(() => ({ data: {} })),
      ]);

      const lc = logicRes.data || {};
      setAllocationLogic(lc.allocationLogic === "department_stack" ? "department_stack" : "alphabetical");
      setLogicEffectiveDate(lc.logicEffectiveDate || todayIso());

      const rc = rosterRes.data || {};
      setAutoMode(Boolean(rc.autoSchedulerEnabled && !rc.isPaused));
      setLiveDuty(!rc.testMode);
      setNoticeDays(Number(rc.allocationDaysNotice ?? 5));
      setLongDurationThreshold(Number(rc.longDurationThreshold ?? 3));

      const lr = leaveRuleRes.data || {};
      setRestrictMultipleLeave(Boolean(lr.restrictToOnePerGroup ?? lr.enabled ?? false));
    } catch (err) {
      setError(err?.response?.data?.detail || "Could not load pool & leave settings.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleSaveAll = async () => {
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await Promise.all([
        api.put("/replacement/logic-config", {
          allocationLogic,
          logicEffectiveDate,
          note: logicNote,
        }),
        api.put("/replacement/roster/config", {
          autoSchedulerEnabled: autoMode,
          isPaused: !autoMode,
          testMode: !liveDuty,
          allocationDaysNotice: Math.max(0, Number(noticeDays) || 0),
          longDurationThreshold: Math.max(2, Number(longDurationThreshold) || 3),
        }),
        api
          .put("/admin/settings/group-leave-rule", {
            enabled: restrictMultipleLeave,
            restrictToOnePerGroup: restrictMultipleLeave,
          })
          .catch(() => null),
      ]);
      setLogicNote("");
      setNotice("All Replacement Pool & Leave Policy settings saved.");
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to save settings (Admin access required).");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ py: 6, display: "grid", placeItems: "center" }}>
        <CircularProgress size={28} />
      </Box>
    );
  }

  return (
    <Stack spacing={2}>
      {error && <Alert severity="error" onClose={() => setError("")} sx={{ borderRadius: 2 }}>{error}</Alert>}
      {notice && <Alert severity="success" onClose={() => setNotice("")} sx={{ borderRadius: 2 }}>{notice}</Alert>}

      {/* 1. Replacement Pool Logic */}
      <Paper elevation={0} sx={{ p: 2, borderRadius: 2.5, border: "1px solid #CBD5E1", bgcolor: "#FFFFFF" }}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
          <Settings size={17} color="#133B5C" />
          <Typography sx={{ fontWeight: 900, fontSize: 14, color: "#133B5C" }}>
            1. Replacement Pool Logic &amp; Effective Date
          </Typography>
        </Stack>
        <Stack direction={{ xs: "column", md: "row" }} spacing={1.5} alignItems={{ md: "center" }} flexWrap="wrap" useFlexGap>
          <ToggleButtonGroup
            size="small"
            exclusive
            value={allocationLogic}
            onChange={(_, v) => v && setAllocationLogic(v)}
          >
            <ToggleButton value="alphabetical" sx={{ textTransform: "none", fontWeight: 800, px: 2 }}>
              Alphabetical (Old Logic)
            </ToggleButton>
            <ToggleButton value="department_stack" sx={{ textTransform: "none", fontWeight: 800, px: 2 }}>
              Department Stack (New Logic)
            </ToggleButton>
          </ToggleButtonGroup>

          <TextField
            size="small"
            type="date"
            label="Shared Effective Date"
            value={logicEffectiveDate}
            onChange={(e) => setLogicEffectiveDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            sx={{ minWidth: 185 }}
          />
          <TextField
            size="small"
            label="Change Note (Optional)"
            value={logicNote}
            onChange={(e) => setLogicNote(e.target.value)}
            sx={{ flex: 1, minWidth: 180 }}
          />
        </Stack>
      </Paper>

      {/* 2. Allocation Mode: Manual vs Auto Live */}
      <Paper elevation={0} sx={{ p: 2, borderRadius: 2.5, border: "1px solid #CBD5E1", bgcolor: "#FFFFFF" }}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
          <ShieldCheck size={17} color="#03624C" />
          <Typography sx={{ fontWeight: 900, fontSize: 14, color: "#03624C" }}>
            2. Allocation Mode (Manual / Auto Live) &amp; Execution
          </Typography>
        </Stack>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 1.5 }}>
          <Paper elevation={0} sx={{ p: 1.5, borderRadius: 2, border: "1px solid #E2E8F0", bgcolor: "#F8FAFC" }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography sx={{ fontSize: 12.5, fontWeight: 800, color: "#0F172A" }}>Auto Allocation</Typography>
                <Typography sx={{ fontSize: 11, color: "#64748B" }}>
                  {autoMode ? "Auto Live (Daily 07:00)" : "Manual Allocation Only"}
                </Typography>
              </Box>
              <Switch checked={autoMode} onChange={(e) => setAutoMode(e.target.checked)} color="success" />
            </Stack>
          </Paper>

          <Paper elevation={0} sx={{ p: 1.5, borderRadius: 2, border: "1px solid #E2E8F0", bgcolor: "#F8FAFC" }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography sx={{ fontSize: 12.5, fontWeight: 800, color: "#0F172A" }}>Execution Mode</Typography>
                <Typography sx={{ fontSize: 11, color: "#64748B" }}>
                  {liveDuty ? "Live Duty (Real Emails)" : "Test Basis (Dry Run)"}
                </Typography>
              </Box>
              <Switch checked={liveDuty} onChange={(e) => setLiveDuty(e.target.checked)} color="primary" />
            </Stack>
          </Paper>

          <TextField
            size="small"
            type="number"
            label="Advance Notice Days (D-X)"
            value={noticeDays}
            onChange={(e) => setNoticeDays(Number(e.target.value) || 0)}
            inputProps={{ min: 0, max: 30 }}
            sx={{ alignSelf: "center" }}
          />
        </Box>
      </Paper>

      {/* 3. Leave Approval & Long-Duration Rules */}
      <Paper elevation={0} sx={{ p: 2, borderRadius: 2.5, border: "1px solid #CBD5E1", bgcolor: "#FFFFFF" }}>
        <Typography sx={{ fontWeight: 900, fontSize: 14, color: "#133B5C", mb: 1.5 }}>
          3. Leave Approval &amp; Long-Duration Settings
        </Typography>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 1.5 }}>
          <Paper elevation={0} sx={{ p: 1.5, borderRadius: 2, border: "1px solid #E2E8F0", bgcolor: "#F8FAFC" }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography sx={{ fontSize: 12.5, fontWeight: 800, color: "#0F172A" }}>
                  Group Multiple-Leave Restriction
                </Typography>
                <Typography sx={{ fontSize: 11, color: "#64748B" }}>
                  {restrictMultipleLeave ? "Restricted (Max 1 per group)" : "OFF (Multiple leaves allowed)"}
                </Typography>
              </Box>
              <Switch
                checked={restrictMultipleLeave}
                onChange={(e) => setRestrictMultipleLeave(e.target.checked)}
                color="warning"
              />
            </Stack>
          </Paper>

          <TextField
            size="small"
            type="number"
            label="Long-Duration Leave Block Threshold (Days)"
            value={longDurationThreshold}
            onChange={(e) => setLongDurationThreshold(Number(e.target.value) || 3)}
            inputProps={{ min: 2, max: 30 }}
            helperText="Consecutive leave days ≥ threshold prompt permanent vs sequential replacement"
          />
        </Box>
      </Paper>

      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
          <Chip size="small" label={`Logic: ${allocationLogic === "department_stack" ? "Dept Stack" : "Alphabetical"}`} color="primary" variant="outlined" sx={{ fontWeight: 700 }} />
          <Chip size="small" label={autoMode ? "Mode: Auto Live" : "Mode: Manual"} color={autoMode ? "success" : "default"} variant="outlined" sx={{ fontWeight: 700 }} />
          <Chip size="small" label={liveDuty ? "Live Duty" : "Test Basis"} color={liveDuty ? "success" : "warning"} variant="outlined" sx={{ fontWeight: 700 }} />
        </Stack>
        <Button
          variant="contained"
          startIcon={saving ? <CircularProgress size={15} color="inherit" /> : <Save size={15} />}
          disabled={saving}
          onClick={handleSaveAll}
          sx={{ textTransform: "none", fontWeight: 800, bgcolor: "#03624C", "&:hover": { bgcolor: "#024B3A" }, px: 3 }}
        >
          {saving ? "Saving..." : "Save All Settings"}
        </Button>
      </Stack>
    </Stack>
  );
}

