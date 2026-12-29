import React, { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Chip,
  FormControlLabel,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import api from "./api";

export default function HistoricalBackfillCard() {
  const [xlsxFile, setXlsxFile] = useState(null);
  const [groupCutoff, setGroupCutoff] = useState("2026-06-01");
  const [recordCutoff, setRecordCutoff] = useState("2026-09-01");
  const [overwriteGroups, setOverwriteGroups] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);

  const buildForm = () => {
    const fd = new FormData();
    fd.append("file", xlsxFile);
    fd.append("group_cutoff", groupCutoff);
    fd.append("record_cutoff", recordCutoff);
    if (overwriteGroups) fd.append("overwrite_groups", "true");
    return fd;
  };

  const handlePreview = async () => {
    if (!xlsxFile) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await api.post("/admin/historical-backfill/preview", buildForm(), {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setPreview(res.data);
    } catch (err) {
      setError(err?.response?.data?.detail || err.message || "Preview failed");
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!xlsxFile) return;
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/admin/historical-backfill/apply", buildForm(), {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(res.data);
    } catch (err) {
      setError(err?.response?.data?.detail || err.message || "Backfill apply failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Upload an Excel workbook with <b>1_Group_Date_Long</b> (and optionally{" "}
        <b>5_Replacement_Log</b>) to backfill historical shift groups, daily duties,
        leaves, trainings, tours, and replacements in idempotent mode without touching
        existing live records on or after the cutoff dates.
      </Typography>

      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center" sx={{ mb: 2 }}>
        <Button variant="outlined" component="label">
          {xlsxFile ? xlsxFile.name : "Choose Excel (.xlsx)"}
          <input
            type="file"
            hidden
            accept=".xlsx"
            onChange={(e) => {
              setXlsxFile(e.target.files?.[0] || null);
              setPreview(null);
              setResult(null);
              setError("");
            }}
          />
        </Button>

        <TextField
          label="Group Cutoff (before)"
          type="date"
          size="small"
          value={groupCutoff}
          onChange={(e) => setGroupCutoff(e.target.value)}
          InputLabelProps={{ shrink: true }}
        />

        <TextField
          label="Duty/Leave Cutoff (before)"
          type="date"
          size="small"
          value={recordCutoff}
          onChange={(e) => setRecordCutoff(e.target.value)}
          InputLabelProps={{ shrink: true }}
        />

        <FormControlLabel
          control={
            <Checkbox
              size="small"
              checked={overwriteGroups}
              onChange={(e) => setOverwriteGroups(e.target.checked)}
            />
          }
          label="Overwrite existing group spans"
        />

        <Button
          variant="contained"
          color="primary"
          disabled={!xlsxFile || loading}
          onClick={handlePreview}
        >
          {loading ? "Working..." : "Preview"}
        </Button>

        <Button
          variant="contained"
          color="success"
          disabled={!xlsxFile || !preview || loading}
          onClick={handleApply}
        >
          Apply Backfill
        </Button>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {preview && (
        <Box sx={{ mb: 2 }}>
          <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 1.5 }}>
            <Chip label={`Group Spans: ${preview.group_history_spans}`} color="primary" size="small" />
            <Chip label={`Daily Rows: ${preview.daily_duty_rows}`} size="small" />
            <Chip label={`Leaves: ${preview.leave_rows}`} color="warning" size="small" />
            <Chip label={`Training: ${preview.training_rows}`} color="info" size="small" />
            <Chip label={`Tours: ${preview.tour_rows}`} size="small" />
            <Chip label={`Replacements: ${preview.replacement_rows}`} color="secondary" size="small" />
            <Chip
              label={`Unmatched Names: ${preview.unmatched_names?.length || 0}`}
              color={preview.unmatched_names?.length ? "error" : "success"}
              size="small"
            />
          </Stack>

          {preview.unmatched_names?.length > 0 && (
            <Alert severity="warning" sx={{ mb: 1.5 }}>
              Unmatched names: {preview.unmatched_names.join(", ")}
            </Alert>
          )}

          {preview.group_spans_preview?.length > 0 && (
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell><b>Group</b></TableCell>
                  <TableCell><b>Start Date</b></TableCell>
                  <TableCell><b>End Date</b></TableCell>
                  <TableCell><b>SIC</b></TableCell>
                  <TableCell align="right"><b>Members</b></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {preview.group_spans_preview.map((g, idx) => (
                  <TableRow key={`${g.groupName}-${g.startDate}-${idx}`}>
                    <TableCell>{g.groupName}</TableCell>
                    <TableCell>{g.startDate}</TableCell>
                    <TableCell>{g.endDate}</TableCell>
                    <TableCell>{g.sic || "-"}</TableCell>
                    <TableCell align="right">{g.memberCount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Box>
      )}

      {result && (
        <Alert severity="success">
          Backfill complete — Groups upserted: <b>{result.group_history_upserted}</b>, Daily inserted:{" "}
          <b>{result.daily_inserted}</b>, Daily updated: <b>{result.daily_updated}</b>, Leaves inserted:{" "}
          <b>{result.leaves_inserted}</b>, Leaves updated: <b>{result.leaves_updated}</b>, Replacements
          daily created: <b>{result.replacements_daily_upserted}</b>, Cross-shift linked:{" "}
          <b>{result.replacements_linked}</b>.
        </Alert>
      )}
    </Box>
  );
}

