import { useState } from "react";
import { Alert, Button, CircularProgress, Paper, Stack, Typography } from "@mui/material";
import CalendarInput from "../../../components/ui/CalendarInput";
import API from "../../../services/api";
import LongPeriodPlotsView from "./LongPeriodPlotsView";

const yesterdayIso = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
};

export default function LongPeriodAnalysis() {
  const [startDate, setStartDate] = useState(yesterdayIso);
  const [endDate, setEndDate] = useState(yesterdayIso);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [plotData, setPlotData] = useState(null);

  const runAnalysis = async () => {
    setBusy(true);
    setError("");
    try {
      const res = await API.runLongPeriodPlot({
        start_date: startDate,
        end_date: endDate || startDate,
      });
      setPlotData(res);
    } catch (err) {
      setError(err?.response?.data?.detail || err.message || "Long period frequency analysis failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Paper
        elevation={0}
        sx={{
          p: 2,
          border: "1px solid #BFE2D9",
          borderRadius: 3,
          background: "linear-gradient(180deg,#EDF8F4,#FFFFFF 140px)",
        }}
      >
        <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" alignItems={{ md: "center" }} gap={1.5}>
          <div>
            <Typography sx={{ fontSize: 20, fontWeight: 900, color: "#0F2F4F" }}>
              Long-Period Frequency Analysis
            </Typography>
            <Typography sx={{ fontSize: 12, color: "#64748B", mt: 0.25 }}>
              1-minute interval plots: Curve Frequency, RTG Generator DC / Schedule / 55% DC &amp; ER_WEB SCADA Actual, WBES State Schedule &amp; Curve Raw Actual, and CRMS Messages.
            </Typography>
          </div>
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
            <CalendarInput
              mode="range"
              value={startDate}
              endValue={endDate}
              onChange={(val) => {
                setStartDate(val);
                setEndDate(val);
              }}
              onRangeChange={(from, to) => {
                setStartDate(from);
                setEndDate(to);
              }}
              disabled={busy}
            />
            <Button
              variant="contained"
              disabled={busy || !startDate || !endDate}
              onClick={runAnalysis}
              sx={{ bgcolor: "#03624C", "&:hover": { bgcolor: "#024D3C" }, textTransform: "none", fontWeight: 850 }}
            >
              {busy ? "Loading..." : "Load Analysis"}
            </Button>
          </Stack>
        </Stack>

        {busy && (
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 2 }}>
            <CircularProgress size={18} />
            <Typography sx={{ fontSize: 12.5, color: "#03624C", fontWeight: 700 }}>
              Fetching Curve Frequency &amp; Raw Actuals, RTG Schedule/DC, ER_WEB SCADA, WBES Schedules, and CRMS Messages (1-min)...
            </Typography>
          </Stack>
        )}
        {error && <Alert severity="error" sx={{ mt: 1.5 }}>{error}</Alert>}
      </Paper>

      <LongPeriodPlotsView data={plotData} />
    </>
  );
}
