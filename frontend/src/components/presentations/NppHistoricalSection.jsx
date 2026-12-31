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
  TextField,
  Typography,
} from "@mui/material";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as ReTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Download, RefreshCw } from "lucide-react";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";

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

export default function NppHistoricalSection({ customLogo = null }) {
  const [startYear, setStartYear] = useState(1947);
  const [endYear, setEndYear] = useState(2026);
  const [capChartType, setCapChartType] = useState("area");
  const [consChartType, setConsChartType] = useState("area");
  const [slideTitle, setSlideTitle] = useState("India Power Sector Evolution — Snapshot & Growth");

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadData = useCallback(
    async (s = startYear, e = endYear) => {
      setLoading(true);
      setError("");
      try {
        const res = await axios.get(`${API_BASE}/ppt/npp-overview/data`, {
          params: { start_year: s, end_year: e },
        });
        if (res.data?.success) setData(res.data);
      } catch (err) {
        setError(err?.response?.data?.detail || "Could not load NPP/CEA data.");
      } finally {
        setLoading(false);
      }
    },
    [startYear, endYear]
  );

  useEffect(() => {
    loadData(1947, 2026);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyRange = (s, e) => {
    setStartYear(s);
    setEndYear(e);
    loadData(s, e);
  };

  const handleDownload = async () => {
    if (!data) return;
    setDownloading(true);
    setError("");
    setNotice("");
    try {
      const res = await axios.post(
        `${API_BASE}/ppt/npp-overview/generate`,
        {
          start_year: data.start_year,
          end_year: data.end_year,
          cap_chart_type: capChartType,
          cons_chart_type: consChartType,
          custom_logo_base64: customLogo || undefined,
          data,
        },
        { responseType: "blob" }
      );
      triggerPptDownload(res.data, `India_Power_Sector_Snapshot_${data.start_year}_${data.end_year}.pptx`);
      setNotice("Exported editable Slide 9 (.pptx).");
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to generate Slide 9 PPTX.");
    } finally {
      setDownloading(false);
    }
  };

  const capRows = data?.capacity_series || [];
  const consRows = data?.consumption_series || [];
  const capMeta = data?.capacity_meta || [];
  const consMeta = data?.consumption_meta || [];
  const genPie = data?.gen_pie || [];
  const sectorPie = data?.sector_pie || [];
  const k = data?.kpis || {};
  const perfLbl = k.perf_period_label || "Latest";

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", xl: "minmax(0, 1fr) 310px" },
        gap: 2.5,
        alignItems: "start",
      }}
    >
      {/* LEFT: Sacrosanct True 16:9 White Slide Canvas (matches Slides 1–8) */}
      <Box>
        {error && <Alert severity="error" sx={{ mb: 1.5, borderRadius: 2 }}>{error}</Alert>}
        {notice && <Alert severity="success" onClose={() => setNotice("")} sx={{ mb: 1.5, borderRadius: 2 }}>{notice}</Alert>}

        <Box
          sx={{
            position: "relative",
            width: "100%",
            aspectRatio: "16 / 9",
            bgcolor: "#FFFFFF",
            borderRadius: "6px",
            overflow: "hidden",
            boxShadow: "0 18px 48px rgba(15, 23, 42, 0.16), 0 2px 6px rgba(15, 23, 42, 0.08)",
            border: "1px solid #CBD5E1",
            fontFamily: "'Calibri', 'Inter', 'Segoe UI', Arial, sans-serif",
            display: "flex",
            flexDirection: "column",
            px: "2.3%",
            pt: "1.6%",
            pb: "4.6%",
            boxSizing: "border-box",
          }}
        >
          {/* Shared Header Band (identical to Slides 1–8) */}
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", pb: "0.85%", flexShrink: 0 }}>
            <Typography
              sx={{
                fontWeight: 800,
                color: "#133B5C",
                lineHeight: 1.1,
                fontSize: { xs: 14, sm: 20, md: 24, lg: 28 },
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {slideTitle}
            </Typography>
            <Box
              component="img"
              src={customLogo || `${API_BASE}/ppt/logo`}
              alt="GRID-INDIA Logo"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
              sx={{ height: { xs: 20, sm: 28, md: 36, lg: 44 }, maxWidth: "18%", objectFit: "contain", flexShrink: 0 }}
            />
          </Box>

          {/* Shared Orange/Green Accent Rule (identical to Slides 1–8) */}
          <Box sx={{ position: "relative", width: "100%", height: 3, bgcolor: "#F27A24", mb: "1.4%", flexShrink: 0 }}>
            <Box sx={{ position: "absolute", left: 0, top: -1.5, height: 6, width: "10.5%", bgcolor: "#00A859" }} />
          </Box>

          {/* Compact 6 KPI Tiles (incl. All-India PLF & Peak Demand) */}
          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: "0.9%", mb: "1.0%", flexShrink: 0 }}>
            {[
              ["INSTALLED CAPACITY", `${(k.cap_end_gw || 0).toLocaleString("en-IN")} GW`, `${k.cap_start_label || "—"}→${k.cap_end_label || "—"} (×${k.cap_multiple || 0})`, "#1D70B8"],
              ["RES SHARE", `${k.res_share_pct || 0}%`, `Latest (${k.cap_end_label || "—"})`, "#00A859"],
              ["CONSUMPTION", `${(k.cons_end_bu || 0).toLocaleString("en-IN")} BU`, `FY ${k.cons_end_label || "—"}`, "#E86A24"],
              ["TRANS. ≥220 kV", `${(k.trans_end_lakh_ckm || 0).toFixed(2)}L ckm`, `+${k.trans_growth_pct || 0}% since 2014`, "#0E8A7D"],
              ["ALL-INDIA PLF", `${(k.plf_pct || 0).toFixed(2)}%`, `CEA · ${perfLbl}`, "#7C3AED"],
              ["PEAK DEMAND MET", `${(k.peak_demand_gw || 0).toFixed(1)} GW`, `CEA · ${perfLbl}`, "#133B5C"],
            ].map(([lbl, val, sub, color]) => (
              <Box
                key={lbl}
                sx={{
                  px: "6%",
                  py: "4.5%",
                  bgcolor: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  borderTop: `3px solid ${color}`,
                  borderRadius: "3px",
                  minWidth: 0,
                }}
              >
                <Typography sx={{ fontSize: { xs: 5.5, sm: 6.8, md: 7.5, lg: 8.2 }, fontWeight: 800, color: "#64748B", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {lbl}
                </Typography>
                <Typography sx={{ fontSize: { xs: 9, sm: 12, md: 13.5, lg: 15.5 }, fontWeight: 900, color, lineHeight: 1.15, whiteSpace: "nowrap" }}>
                  {val}
                </Typography>
                <Typography sx={{ fontSize: { xs: 5.5, sm: 6.5, md: 7.2, lg: 7.8 }, color: "#64748B", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {sub}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* 2-Row Grid: Tall Area/Bar Curves (1.85fr) + Compact Pie Charts (1fr) */}
          <Box
            sx={{
              flex: 1,
              minHeight: 0,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gridTemplateRows: "1.85fr 1fr",
              columnGap: "1.6%",
              rowGap: "1.8%",
            }}
          >
            {/* Top-Left: Installed Capacity (GW) */}
            <Box sx={{ border: "1px solid #E2E8F0", borderRadius: "4px", p: "0.8%", display: "flex", flexDirection: "column", minHeight: 0 }}>
              <Typography sx={{ fontSize: { xs: 6.5, sm: 8, md: 9, lg: 9.8 }, fontWeight: 800, color: "#1F3A4D", textAlign: "center", flexShrink: 0 }}>
                INSTALLED CAPACITY BY SOURCE (GW) — {capChartType === "bar" ? "BAR" : "AREA"}
              </Typography>
              <Box sx={{ flex: 1, minHeight: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                  {capChartType === "bar" ? (
                    <BarChart data={capRows} margin={{ top: 2, right: 6, left: -16, bottom: 2 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="label" tick={{ fontSize: 7.5, fontWeight: 700 }} interval="preserveStartEnd" />
                      <YAxis tick={{ fontSize: 7.5, fontWeight: 700 }} />
                      <Legend verticalAlign="top" height={18} wrapperStyle={{ fontSize: 8.5, fontWeight: 700 }} />
                      <ReTooltip formatter={(v, n) => [`${v} GW`, n]} />
                      {capMeta.map((m) => (
                        <Bar key={m.key} dataKey={m.key} name={m.label} stackId="cap" fill={m.color} isAnimationActive={false} />
                      ))}
                    </BarChart>
                  ) : (
                    <AreaChart data={capRows} margin={{ top: 2, right: 6, left: -16, bottom: 2 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="label" tick={{ fontSize: 7.5, fontWeight: 700 }} interval="preserveStartEnd" />
                      <YAxis tick={{ fontSize: 7.5, fontWeight: 700 }} />
                      <Legend verticalAlign="top" height={18} wrapperStyle={{ fontSize: 8.5, fontWeight: 700 }} />
                      <ReTooltip formatter={(v, n) => [`${v} GW`, n]} />
                      {capMeta.map((m) => (
                        <Area key={m.key} type="monotone" dataKey={m.key} name={m.label} stackId="cap" stroke={m.color} fill={m.color} fillOpacity={0.85} isAnimationActive={false} />
                      ))}
                    </AreaChart>
                  )}
                </ResponsiveContainer>
              </Box>
            </Box>

            {/* Top-Right: Sector-Wise Energy Consumption (BU) — Area / Bar Curve Restored */}
            <Box sx={{ border: "1px solid #E2E8F0", borderRadius: "4px", p: "0.8%", display: "flex", flexDirection: "column", minHeight: 0 }}>
              <Typography sx={{ fontSize: { xs: 6.5, sm: 8, md: 9, lg: 9.8 }, fontWeight: 800, color: "#1F3A4D", textAlign: "center", flexShrink: 0 }}>
                SECTOR-WISE ENERGY CONSUMPTION (BU) — {consChartType === "bar" ? "BAR" : "AREA"}
              </Typography>
              <Box sx={{ flex: 1, minHeight: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                  {consChartType === "bar" ? (
                    <BarChart data={consRows} margin={{ top: 2, right: 6, left: -16, bottom: 2 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="label" tick={{ fontSize: 7.2, fontWeight: 700 }} interval="preserveStartEnd" />
                      <YAxis tick={{ fontSize: 7.5, fontWeight: 700 }} />
                      <Legend verticalAlign="top" height={18} wrapperStyle={{ fontSize: 8.2, fontWeight: 700 }} />
                      <ReTooltip formatter={(v, n) => [`${v} BU`, n]} />
                      {consMeta.map((m) => (
                        <Bar key={m.key} dataKey={m.key} name={m.label} stackId="cons" fill={m.color} isAnimationActive={false} />
                      ))}
                    </BarChart>
                  ) : (
                    <AreaChart data={consRows} margin={{ top: 2, right: 6, left: -16, bottom: 2 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="label" tick={{ fontSize: 7.2, fontWeight: 700 }} interval="preserveStartEnd" />
                      <YAxis tick={{ fontSize: 7.5, fontWeight: 700 }} />
                      <Legend verticalAlign="top" height={18} wrapperStyle={{ fontSize: 8.2, fontWeight: 700 }} />
                      <ReTooltip formatter={(v, n) => [`${v} BU`, n]} />
                      {consMeta.map((m) => (
                        <Area key={m.key} type="monotone" dataKey={m.key} name={m.label} stackId="cons" stroke={m.color} fill={m.color} fillOpacity={0.85} isAnimationActive={false} />
                      ))}
                    </AreaChart>
                  )}
                </ResponsiveContainer>
              </Box>
            </Box>

            {/* Bottom-Left: Conventional vs RE Generation Pie (BU) */}
            <Box sx={{ border: "1px solid #E2E8F0", borderRadius: "4px", p: "0.8%", display: "flex", flexDirection: "column", minHeight: 0 }}>
              <Typography sx={{ fontSize: { xs: 6.5, sm: 8, md: 9, lg: 9.8 }, fontWeight: 800, color: "#1F3A4D", textAlign: "center", flexShrink: 0 }}>
                CONVENTIONAL vs RE GENERATION ({perfLbl} · {(k.total_gen_bu || 0).toFixed(2)} BU)
              </Typography>
              <Box sx={{ flex: 1, minHeight: 0, display: "flex", alignItems: "center" }}>
                <Box sx={{ width: "54%", height: "100%" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={genPie}
                        dataKey="value"
                        nameKey="name"
                        innerRadius="48%"
                        outerRadius="86%"
                        paddingAngle={1.5}
                        isAnimationActive={false}
                      >
                        {genPie.map((s) => (
                          <Cell key={s.name} fill={s.color} />
                        ))}
                      </Pie>
                      <ReTooltip formatter={(v, n) => [`${v} BU`, n]} />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
                <Stack spacing={0.8} sx={{ width: "46%", pr: 1 }}>
                  {genPie.map((s) => (
                    <Stack key={s.name} direction="row" spacing={0.8} alignItems="center" justifyContent="space-between">
                      <Stack direction="row" spacing={0.6} alignItems="center" sx={{ minWidth: 0 }}>
                        <Box sx={{ width: 9, height: 9, borderRadius: "2px", bgcolor: s.color, flexShrink: 0 }} />
                        <Typography sx={{ fontSize: { xs: 6.8, sm: 8.2, md: 9.2, lg: 10 }, fontWeight: 700, color: "#1E293B", whiteSpace: "nowrap" }}>
                          {s.name}
                        </Typography>
                      </Stack>
                      <Typography sx={{ fontSize: { xs: 6.8, sm: 8.2, md: 9, lg: 9.8 }, fontWeight: 800, color: s.color, whiteSpace: "nowrap" }}>
                        {s.value} BU ({s.pct}%)
                      </Typography>
                    </Stack>
                  ))}
                  {k.energy_supplied_bu > 0 && (
                    <Typography sx={{ fontSize: { xs: 6.2, sm: 7.4, md: 8.2, lg: 8.8 }, color: "#64748B", pt: 0.4, borderTop: "1px dashed #CBD5E1" }}>
                      Energy Supplied: <strong>{k.energy_supplied_bu} BU</strong> · RE Cap Add: <strong>{Number(data?.performance?.renewable_cap_add_mw || 0).toLocaleString("en-IN")} MW</strong>
                    </Typography>
                  )}
                </Stack>
              </Box>
            </Box>

            {/* Bottom-Right: Sector Consumption Pie Breakup (Latest FY, BU) */}
            <Box sx={{ border: "1px solid #E2E8F0", borderRadius: "4px", p: "0.8%", display: "flex", flexDirection: "column", minHeight: 0 }}>
              <Typography sx={{ fontSize: { xs: 6.5, sm: 8, md: 9, lg: 9.8 }, fontWeight: 800, color: "#1F3A4D", textAlign: "center", flexShrink: 0 }}>
                SECTOR CONSUMPTION BREAKUP ({k.cons_end_label || "—"} · {(k.cons_end_bu || 0).toLocaleString("en-IN")} BU)
              </Typography>
              <Box sx={{ flex: 1, minHeight: 0, display: "flex", alignItems: "center" }}>
                <Box sx={{ width: "52%", height: "100%" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={sectorPie}
                        dataKey="value"
                        nameKey="name"
                        innerRadius="48%"
                        outerRadius="86%"
                        paddingAngle={1.2}
                        isAnimationActive={false}
                      >
                        {sectorPie.map((s) => (
                          <Cell key={s.name} fill={s.color} />
                        ))}
                      </Pie>
                      <ReTooltip formatter={(v, n) => [`${v} BU`, n]} />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
                <Stack spacing={0.35} sx={{ width: "48%", pr: 0.75 }}>
                  {sectorPie.map((s) => (
                    <Stack key={s.name} direction="row" spacing={0.6} alignItems="center" justifyContent="space-between">
                      <Stack direction="row" spacing={0.5} alignItems="center" sx={{ minWidth: 0 }}>
                        <Box sx={{ width: 8, height: 8, borderRadius: "2px", bgcolor: s.color, flexShrink: 0 }} />
                        <Typography sx={{ fontSize: { xs: 6.2, sm: 7.6, md: 8.4, lg: 9.2 }, fontWeight: 700, color: "#1E293B", whiteSpace: "nowrap" }}>
                          {s.name}
                        </Typography>
                      </Stack>
                      <Typography sx={{ fontSize: { xs: 6.2, sm: 7.4, md: 8.2, lg: 9 }, fontWeight: 700, color: "#475569", whiteSpace: "nowrap" }}>
                        {s.value} BU ({s.pct}%)
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Box>
            </Box>
          </Box>

          {/* Shared Bottom Navy Footer Pill + Right Green Accent (identical to Slides 1–8) */}
          <Box sx={{ position: "absolute", bottom: 0, left: 0, width: "36.8%", height: "4.6%", bgcolor: "#0A2540", borderTopRightRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Typography sx={{ color: "#F27A24", fontWeight: 700, fontSize: { xs: 7, sm: 8.5, md: 10, lg: 11 } }}>
              Overview of Indian Grid
            </Typography>
          </Box>
          <Box sx={{ position: "absolute", bottom: 0, right: 0, width: "20%", height: "0.7%", bgcolor: "#00A859" }} />
        </Box>
      </Box>

      {/* RIGHT: Controls Sidebar (matches Slides 1–8) */}
      <Stack spacing={2}>
        <Paper elevation={0} sx={{ p: 2.25, borderRadius: 3, border: "1px solid #DCE5E2", bgcolor: "#FFFFFF" }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.75 }}>
            <Typography sx={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "#133B5C" }}>
              Slide 9 Period
            </Typography>
            <Chip label="Independent" size="small" sx={{ height: 19, fontSize: 10, fontWeight: 700, bgcolor: "#E6F4F1", color: "#03624C" }} />
          </Stack>
          <Stack spacing={1.5}>
            <TextField
              fullWidth
              size="small"
              type="number"
              label="From Year"
              value={startYear}
              onChange={(e) => setStartYear(Number(e.target.value) || 1947)}
              slotProps={{ htmlInput: { min: 1947, max: 2026 } }}
            />
            <TextField
              fullWidth
              size="small"
              type="number"
              label="To Year"
              value={endYear}
              onChange={(e) => setEndYear(Number(e.target.value) || 2026)}
              slotProps={{ htmlInput: { min: 1947, max: 2026 } }}
            />
            <Stack direction="row" spacing={0.6} flexWrap="wrap" useFlexGap>
              <Chip size="small" label="1947–2026" onClick={() => applyRange(1947, 2026)} sx={{ fontWeight: 700, cursor: "pointer" }} />
              <Chip size="small" label="2000–2026" onClick={() => applyRange(2000, 2026)} sx={{ fontWeight: 700, cursor: "pointer" }} />
              <Chip size="small" label="2014–2026" onClick={() => applyRange(2014, 2026)} sx={{ fontWeight: 700, cursor: "pointer" }} />
            </Stack>
            <Button
              fullWidth
              variant="outlined"
              startIcon={loading ? <CircularProgress size={14} /> : <RefreshCw size={14} />}
              onClick={() => loadData(startYear, endYear)}
              sx={{ textTransform: "none", fontWeight: 800, borderRadius: 2 }}
            >
              Apply Range
            </Button>
          </Stack>
        </Paper>

        <Paper elevation={0} sx={{ p: 2.25, borderRadius: 3, border: "1px solid #DCE5E2", bgcolor: "#FFFFFF" }}>
          <Typography sx={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "#133B5C", mb: 1.5 }}>
            Chart Style &amp; Title
          </Typography>
          <Stack spacing={1.5}>
            <FormControl fullWidth size="small">
              <InputLabel>Installed Capacity Chart</InputLabel>
              <Select label="Installed Capacity Chart" value={capChartType} onChange={(e) => setCapChartType(e.target.value)}>
                <MenuItem value="area">Stacked Area Curve</MenuItem>
                <MenuItem value="bar">Stacked Bar Chart</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth size="small">
              <InputLabel>Sector Consumption Chart</InputLabel>
              <Select label="Sector Consumption Chart" value={consChartType} onChange={(e) => setConsChartType(e.target.value)}>
                <MenuItem value="area">Stacked Area Curve</MenuItem>
                <MenuItem value="bar">Stacked Bar Chart</MenuItem>
              </Select>
            </FormControl>
            <TextField
              fullWidth
              size="small"
              label="Slide Title"
              value={slideTitle}
              onChange={(e) => setSlideTitle(e.target.value)}
            />
          </Stack>
        </Paper>

        <Paper elevation={0} sx={{ p: 2.25, borderRadius: 3, border: "1px solid #DCE5E2", bgcolor: "#FFFFFF" }}>
          <Typography sx={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "#133B5C", mb: 1.5 }}>
            Export Slide
          </Typography>
          <Button
            fullWidth
            variant="contained"
            startIcon={downloading ? <CircularProgress size={14} color="inherit" /> : <Download size={15} />}
            disabled={!data || downloading}
            onClick={handleDownload}
            sx={{ textTransform: "none", fontWeight: 800, borderRadius: 2, bgcolor: "#03624C", "&:hover": { bgcolor: "#024B3A" } }}
          >
            Export Editable Slide (.pptx)
          </Button>
        </Paper>
      </Stack>
    </Box>
  );
}
