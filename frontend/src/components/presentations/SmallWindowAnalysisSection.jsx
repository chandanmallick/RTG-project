import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip as ReTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Activity, Download, FileDown, RefreshCw } from "lucide-react";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";

const isoDaysAgo = (days) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
};

const triggerPptDownload = (data, filename) => {
  const blob = new Blob([data], {
    type: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
};

function TotalBarLabel({ x, y, width, value }) {
  if (!value || value < 0.1) return null;
  return (
    <text x={x + width / 2} y={y - 6} fill="#0F172A" fontSize={9} fontWeight={800} textAnchor="middle">
      {Number(value).toFixed(1)}%
    </text>
  );
}

function InnerBandLabel({ x, y, width, height, value, fillColor }) {
  if (!value || height < 14 || width < 14) return null;
  return (
    <text x={x + width / 2} y={y + height / 2 + 3} fill={fillColor || "#1E293B"} fontSize={8.2} fontWeight={800} textAnchor="middle">
      {Number(value).toFixed(1)}
    </text>
  );
}

export default function SmallWindowAnalysisSection({ customLogo = null }) {
  const [subSlide, setSubSlide] = useState(0);
  const [startDate, setStartDate] = useState(() => isoDaysAgo(30));
  const [endDate, setEndDate] = useState(() => isoDaysAgo(1));
  const [freqMode, setFreqMode] = useState("low");
  const [customTitle, setCustomTitle] = useState("");
  const [customSubtitle, setCustomSubtitle] = useState("Frequency Profile");

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const fetchWindowData = useCallback(
    async (opts = {}) => {
      const s = opts.startDate ?? startDate;
      const e = opts.endDate ?? endDate;
      const m = opts.mode ?? freqMode;
      const refresh = Boolean(opts.refresh);
      if (!s || !e) return;
      setLoading(true);
      setError("");
      try {
        const res = await axios.get(`${API_BASE}/ppt/small-window/data`, {
          params: { start_date: s, end_date: e, mode: m, refresh },
        });
        if (res.data?.success) {
          setData(res.data);
          setCustomTitle(res.data.title_slide1 || (m === "high" ? "High Frequency Event" : "Low Frequency Event"));
        } else {
          setError("Could not compute Small Window Analysis.");
        }
      } catch (err) {
        setError(err?.response?.data?.detail || "Curve frequency data is unavailable for this date range.");
      } finally {
        setLoading(false);
      }
    },
    [startDate, endDate, freqMode]
  );

  useEffect(() => {
    fetchWindowData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyPreset = (s, e) => {
    setStartDate(s);
    setEndDate(e);
    fetchWindowData({ startDate: s, endDate: e });
  };

  const handleDownload = async (slideChoice) => {
    if (!data) return;
    setDownloading(true);
    setError("");
    setNotice("");
    try {
      const payload = {
        ...data,
        title_slide1: customTitle || data.title_slide1,
        subtitle_slide1: customSubtitle || data.subtitle_slide1,
      };
      const res = await axios.post(
        `${API_BASE}/ppt/small-window/generate`,
        {
          start_date: data.start_date,
          end_date: data.end_date,
          mode: freqMode,
          slide_choice: slideChoice,
          custom_logo_base64: customLogo || undefined,
          data: payload,
        },
        { responseType: "blob" }
      );
      const tag = freqMode === "high" ? "High_Freq" : "Low_Freq";
      const part = slideChoice === "band" ? "Slide1_Bands" : slideChoice === "diurnal" ? "Slide2_Diurnal" : "2Slide_Deck";
      triggerPptDownload(res.data, `Small_Window_${tag}_${part}_${data.start_date}_${data.end_date}.pptx`);
      setNotice(`Exported ${part.replace(/_/g, " ")} successfully.`);
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to generate Small Window PPTX.");
    } finally {
      setDownloading(false);
    }
  };

  const bands = data?.bands || [];
  const rows = data?.daily_rows || [];
  const kpis = data?.kpis || {};
  const monthTransitions = data?.month_transitions || [];

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", xl: "minmax(0, 1fr) 310px" },
        gap: 2.5,
        alignItems: "start",
      }}
    >
      {/* LEFT: Presentation Desk */}
      <Paper elevation={0} sx={{ p: { xs: 1.5, sm: 2.5, md: 3 }, borderRadius: 3, border: "1px solid #DCE5E2", bgcolor: "#E9EEF2" }}>
        {error && <Alert severity="error" sx={{ mb: 1.5, borderRadius: 2 }}>{error}</Alert>}
        {notice && <Alert severity="success" onClose={() => setNotice("")} sx={{ mb: 1.5, borderRadius: 2 }}>{notice}</Alert>}

        <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ sm: "center" }} justifyContent="space-between" spacing={1} sx={{ mb: 1.5 }}>
          <Tabs
            value={subSlide}
            onChange={(_, v) => setSubSlide(v)}
            sx={{
              minHeight: 36,
              bgcolor: "#DCE3E9",
              borderRadius: 2,
              p: 0.4,
              "& .MuiTabs-indicator": { display: "none" },
              "& .MuiTab-root": {
                minHeight: 28,
                py: 0.5,
                px: 1.6,
                textTransform: "none",
                fontWeight: 700,
                fontSize: 12,
                borderRadius: 1.5,
                color: "#334155",
                "&.Mui-selected": { bgcolor: "#FFFFFF", color: "#133B5C", fontWeight: 900, boxShadow: "0 1px 4px rgba(15,23,42,0.14)" },
              },
            }}
          >
            <Tab label="Slide 1 · Frequency Band Share" />
            <Tab label="Slide 2 · 24-Hr Diurnal Curve" />
          </Tabs>

          <Stack direction="row" spacing={0.8} alignItems="center">
            <Activity size={14} color="#00A859" />
            <Typography sx={{ fontSize: 11, fontWeight: 700, color: "#475569", letterSpacing: "0.04em", textTransform: "uppercase" }}>
              16:9 · {subSlide === 0 ? "Stacked Column" : "Diurnal P10–P90"}
            </Typography>
          </Stack>
        </Stack>

        {/* 16:9 White Slide Canvas */}
        <Box
          sx={{
            position: "relative",
            width: "100%",
            aspectRatio: "16 / 9",
            bgcolor: "#FFFFFF",
            borderRadius: "6px",
            overflow: "hidden",
            boxShadow: "0 18px 48px rgba(15, 23, 42, 0.14), 0 2px 6px rgba(15, 23, 42, 0.08)",
            border: "1px solid #CBD5E1",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box sx={{ px: 3, pt: 1.6, pb: 0.8 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
              <Box>
                <Typography sx={{ fontSize: { xs: 16, md: 24 }, fontWeight: 900, color: "#133B5C", lineHeight: 1.1 }}>
                  {subSlide === 0
                    ? customTitle || data?.title_slide1 || (freqMode === "high" ? "High Frequency Event" : "Low Frequency Event")
                    : "Average Daily Frequency Profile"}
                </Typography>
                <Typography sx={{ fontSize: { xs: 10, md: 13 }, fontWeight: 800, color: "#00A859", mt: 0.25 }}>
                  {subSlide === 0
                    ? customSubtitle || "Frequency Profile"
                    : `24-Hour Diurnal Distribution · ${data?.start_date || startDate} – ${data?.end_date || endDate}`}
                </Typography>
              </Box>
              <Box component="img" src={customLogo || `${API_BASE}/ppt/logo`} alt="GRID-INDIA" onError={(e) => { e.currentTarget.style.display = "none"; }} sx={{ height: { xs: 28, md: 42 }, objectFit: "contain" }} />
            </Stack>
            <Box sx={{ mt: 0.8, position: "relative", height: 3, bgcolor: "#F27A24", borderRadius: 1 }}>
              <Box sx={{ position: "absolute", left: 0, top: -1.5, width: 90, height: 6, bgcolor: "#00A859", borderRadius: 1 }} />
            </Box>
          </Box>

          <Box sx={{ flex: 1, px: 2.5, pb: 1.5, minHeight: 0, position: "relative" }}>
            {loading && (
              <Stack alignItems="center" justifyContent="center" sx={{ position: "absolute", inset: 0, bgcolor: "rgba(255,255,255,0.78)", zIndex: 10 }}>
                <CircularProgress size={32} />
                <Typography sx={{ mt: 1, fontSize: 12.5, fontWeight: 700, color: "#475569" }}>Loading curve frequency &amp; solar profile…</Typography>
              </Stack>
            )}

            {subSlide === 0 ? (
              <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <Typography sx={{ textAlign: "center", fontSize: { xs: 11, md: 14 }, fontWeight: 800, color: "#0F172A", mb: 0.5 }}>
                  {data?.chart_title_slide1 || "Daily share of time by frequency band"}
                </Typography>
                <Box sx={{ flex: 1, minHeight: 0 }}>
                  {rows.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={rows} margin={{ top: 22, right: 16, left: 6, bottom: 26 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                        <XAxis dataKey="label" angle={-75} textAnchor="end" interval={0} height={44} tick={{ fontSize: rows.length > 28 ? 8.5 : 10, fill: "#1E293B", fontWeight: 700 }} />
                        <YAxis tick={{ fontSize: 10, fill: "#1E293B", fontWeight: 700 }} label={{ value: "Share of the day (%)", angle: -90, position: "insideLeft", style: { fontSize: 11, fontWeight: 800, fill: "#0F172A" } }} />
                        <Legend verticalAlign="top" height={28} wrapperStyle={{ fontSize: 11.5, fontWeight: 700 }} />
                        <ReTooltip
                          formatter={(val, name) => [`${val}%`, name]}
                          labelFormatter={(lbl, payload) => {
                            const r = payload?.[0]?.payload;
                            return r ? `${r.date} | Total: ${r.total}% | Min: ${r.min_f} Hz | Max: ${r.max_f} Hz` : lbl;
                          }}
                        />
                        {monthTransitions.map((mt) => (
                          <ReferenceLine key={mt.date} x={rows[mt.index]?.label} stroke="#64748B" strokeDasharray="3 3" label={{ value: mt.label, position: "insideTopRight", fill: "#475569", fontSize: 10, fontWeight: 700 }} />
                        ))}
                        {bands.map((b, idx) => (
                          <Bar key={b.key} dataKey={b.key} name={b.label} stackId="freq" fill={b.color} isAnimationActive={false}>
                            <LabelList dataKey={b.key} content={(props) => <InnerBandLabel {...props} fillColor={b.text_color} />} />
                            {idx === bands.length - 1 && <LabelList dataKey="total" content={<TotalBarLabel />} />}
                          </Bar>
                        ))}
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <Stack alignItems="center" justifyContent="center" sx={{ height: "100%", color: "#64748B" }}>
                      <Typography sx={{ fontSize: 13 }}>Select a date range on the right and click <strong>Load Window</strong>.</Typography>
                    </Stack>
                  )}
                </Box>
              </Box>
            ) : (
              <Stack alignItems="center" justifyContent="center" sx={{ height: "100%", width: "100%" }}>
                {data?.diurnal_image_base64 ? (
                  <Box component="img" src={data.diurnal_image_base64} alt="24-Hour Diurnal Frequency Profile" sx={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                ) : (
                  <Typography sx={{ fontSize: 13, color: "#64748B" }}>No diurnal profile available for the selected range.</Typography>
                )}
              </Stack>
            )}
          </Box>
        </Box>

        {/* Compact KPI Strip below Canvas */}
        {data && (
          <Box sx={{ mt: 2, display: "grid", gridTemplateColumns: { xs: "repeat(2,1fr)", md: "repeat(4,1fr)" }, gap: 1.25 }}>
            {[
              ["DAYS ANALYZED", `${data.days_analyzed}`, data.missing_days?.length ? `${data.missing_days.length} missing day(s)` : "Complete curve", "#133B5C"],
              [freqMode === "low" ? "AVG % < 49.90 Hz" : "AVG % > 50.05 Hz", `${kpis.avg_violation_pct ?? 0}%`, "Daily mean outside band", freqMode === "low" ? "#B81D32" : "#1D4ED8"],
              ["PEAK DAY SHARE", `${kpis.peak_day_pct ?? 0}%`, `On ${kpis.peak_day_label || "—"}`, "#E86F38"],
              [freqMode === "low" ? "MIN FREQUENCY" : "MAX FREQUENCY", `${freqMode === "low" ? kpis.abs_min : kpis.abs_max} Hz`, data.has_solar ? "Solar overlay active" : "No solar overlay", "#0F172A"],
            ].map(([lbl, val, sub, color]) => (
              <Paper key={lbl} elevation={0} sx={{ p: 1.25, borderRadius: 2, border: "1px solid #E2E8F0", bgcolor: "#FFFFFF" }}>
                <Typography sx={{ fontSize: 10, fontWeight: 800, color: "#64748B" }}>{lbl}</Typography>
                <Typography sx={{ fontSize: 18, fontWeight: 900, color }}>{val}</Typography>
                <Typography sx={{ fontSize: 10.5, color: "#64748B" }}>{sub}</Typography>
              </Paper>
            ))}
          </Box>
        )}
      </Paper>

      {/* RIGHT: Controls Sidebar (matches Slides 1–8) */}
      <Stack spacing={2}>
        <Paper elevation={0} sx={{ p: 2.25, borderRadius: 3, border: "1px solid #DCE5E2", bgcolor: "#FFFFFF" }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.75 }}>
            <Typography sx={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "#133B5C" }}>
              Window &amp; Band
            </Typography>
            <Chip label="Independent" size="small" sx={{ height: 19, fontSize: 10, fontWeight: 700, bgcolor: "#E6F4F1", color: "#03624C" }} />
          </Stack>
          <Stack spacing={1.5}>
            <TextField
              fullWidth
              size="small"
              type="date"
              label="From Date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              slotProps={{ inputLabel: { shrink: true } }}
            />
            <TextField
              fullWidth
              size="small"
              type="date"
              label="To Date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              slotProps={{ inputLabel: { shrink: true } }}
            />
            <FormControl fullWidth size="small">
              <InputLabel>Frequency Choice</InputLabel>
              <Select
                label="Frequency Choice"
                value={freqMode}
                onChange={(e) => {
                  const m = e.target.value;
                  setFreqMode(m);
                  fetchWindowData({ mode: m });
                }}
              >
                <MenuItem value="low">Low Frequency (&lt; 49.90 Hz)</MenuItem>
                <MenuItem value="high">High Frequency (&gt; 50.05 Hz)</MenuItem>
              </Select>
            </FormControl>

            <Stack direction="row" spacing={0.6} flexWrap="wrap" useFlexGap>
              <Chip size="small" label="Last 14d" onClick={() => applyPreset(isoDaysAgo(14), isoDaysAgo(1))} sx={{ fontWeight: 700, cursor: "pointer" }} />
              <Chip size="small" label="Last 30d" onClick={() => applyPreset(isoDaysAgo(30), isoDaysAgo(1))} sx={{ fontWeight: 700, cursor: "pointer" }} />
              <Chip size="small" label="Sep 01–Oct 08" onClick={() => applyPreset("2026-09-01", "2026-10-08")} sx={{ fontWeight: 700, cursor: "pointer" }} />
            </Stack>

            <Button
              fullWidth
              variant="outlined"
              startIcon={loading ? <CircularProgress size={14} /> : <RefreshCw size={14} />}
              disabled={loading}
              onClick={() => fetchWindowData({ refresh: true })}
              sx={{ textTransform: "none", fontWeight: 800, borderRadius: 2 }}
            >
              Load Window
            </Button>
          </Stack>
        </Paper>

        <Paper elevation={0} sx={{ p: 2.25, borderRadius: 3, border: "1px solid #DCE5E2", bgcolor: "#FFFFFF" }}>
          <Typography sx={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "#133B5C", mb: 1.5 }}>
            Editable Labels
          </Typography>
          <Stack spacing={1.4}>
            <TextField
              fullWidth
              size="small"
              label="Slide 1 Title"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
            />
            <TextField
              fullWidth
              size="small"
              label="Slide 1 Subtitle"
              value={customSubtitle}
              onChange={(e) => setCustomSubtitle(e.target.value)}
            />
          </Stack>
        </Paper>

        <Paper elevation={0} sx={{ p: 2.25, borderRadius: 3, border: "1px solid #DCE5E2", bgcolor: "#FFFFFF" }}>
          <Typography sx={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "#133B5C", mb: 1.5 }}>
            Export PPTX
          </Typography>
          <Stack spacing={1}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<FileDown size={15} />}
              disabled={!data || downloading || loading}
              onClick={() => handleDownload(subSlide === 0 ? "band" : "diurnal")}
              sx={{ textTransform: "none", fontWeight: 800, borderRadius: 2, color: "#133B5C", borderColor: "#133B5C" }}
            >
              Export This Slide
            </Button>
            <Button
              fullWidth
              variant="contained"
              startIcon={downloading ? <CircularProgress size={14} color="inherit" /> : <Download size={15} />}
              disabled={!data || downloading || loading}
              onClick={() => handleDownload("both")}
              sx={{ textTransform: "none", fontWeight: 800, borderRadius: 2, bgcolor: "#03624C", "&:hover": { bgcolor: "#024B3A" } }}
            >
              Export 2-Slide Deck
            </Button>
          </Stack>
        </Paper>
      </Stack>
    </Box>
  );
}
