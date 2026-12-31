import { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Collapse,
  Divider,
  FormControl,
  FormControlLabel,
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
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  LabelList,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip as ReTooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import {
  CheckCircle2,
  Database,
  Download,
  Edit3,
  FileDown,
  Image as ImageIcon,
  Layers,
  Presentation,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Upload,
} from "lucide-react";

import AppShell from "../components/layout/AppShell";
import SmallWindowAnalysisSection from "../components/presentations/SmallWindowAnalysisSection";
import NppHistoricalSection from "../components/presentations/NppHistoricalSection";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";

const CATEGORY_META = {
  DEMAND: { main: "#1D70B8", bar: "#2B78C5", tint: "#E8F2FC" },
  GENERATION: { main: "#E86A24", bar: "#E86A24", tint: "#FDECE4" },
  NETWORK: { main: "#0E8A7D", bar: "#0E8A7D", tint: "#E6F5F2" },
  "PEAK DEMAND (MW)": { main: "#1D70B8", bar: "#2B78C5", tint: "#E8F2FC" },
  "MAX DAILY ENERGY": { main: "#E86A24", bar: "#E86A24", tint: "#FDECE4" },
};

const groupRowsByCategory = (rows = []) => {
  const groups = [];
  let i = 0;
  while (i < rows.length) {
    const cat = String(rows[i].category || "DEMAND").toUpperCase();
    const start = i;
    while (i < rows.length && String(rows[i].category || "").toUpperCase() === cat) {
      i += 1;
    }
    groups.push({ category: cat, rows: rows.slice(start, i), startIndex: start });
  }
  return groups;
};

const triggerBlobDownload = (data, filename) => {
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

export default function Presentations() {
  const mapInputRef = useRef(null);
  const logoInputRef = useRef(null);

  const [studioSection, setStudioSection] = useState("overview"); // "overview" | "small-window"
  const [activeSlide, setActiveSlide] = useState(0); // 0..7 (consecutive All-India first!)
  const [slidePeriods, setSlidePeriods] = useState({
    0: { baseFy: "2016-17", currentFy: "2026-27", useAllTimePeaks: true },
    1: { startYear: 2017, endYear: 2026, diurnalMode: "avg", diurnalPreset: "decade3", diurnalYearA: 2016, diurnalYearB: 2026 }, // AI Demand + Diurnal
    2: { startYear: 2017, endYear: 2026, genStartYear: 2021 }, // AI RE & BESS
    3: { baseFy: "2016-17", currentFy: "2026-27", demandYears: 7 }, // ER Grid
    4: { baseFy: "2016-17", currentFy: "2026-27" }, // ER Capacity
    5: { currentFy: "2025-26" }, // Cross-Border
    6: { startDate: "2011-01-01", granularity: "daily" }, // Frequency
    7: { currentFy: "2026-27", years: 7 }, // ER States
  });
  const [freqVisible, setFreqVisible] = useState({
    max_freq: true,
    avg_freq: true,
    min_freq: true,
  });
  const [availableFys, setAvailableFys] = useState(["2016-17", "2017-18", "2025-26", "2026-27"]);

  const [slide1Data, setSlide1Data] = useState(null);
  const [slideAiDemandData, setSlideAiDemandData] = useState(null);
  const [slideAiReData, setSlideAiReData] = useState(null);
  const [slide2Data, setSlide2Data] = useState(null);
  const [slide3Data, setSlide3Data] = useState(null);
  const [slide4Data, setSlide4Data] = useState(null);
  const [slide5Data, setSlide5Data] = useState(null);
  const [slide6Data, setSlide6Data] = useState(null);

  const [customMap1, setCustomMap1] = useState(null);
  const [customMap1Name, setCustomMap1Name] = useState("");
  const [customMap2, setCustomMap2] = useState(null);
  const [customMap2Name, setCustomMap2Name] = useState("");
  const [customLogo, setCustomLogo] = useState(null);
  const [customLogoName, setCustomLogoName] = useState("");

  const [showEditor, setShowEditor] = useState(false);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const resolveDiurnalYears = (p) => {
    const eYr = p?.endYear || 2026;
    const preset = p?.diurnalPreset || "decade3";
    if (preset === "current") return String(eYr);
    if (preset === "pair_decade") return `${Math.max(2011, eYr - 10)},${eYr}`;
    if (preset === "last3") return [eYr - 2, eYr - 1, eYr].filter((y) => y >= 2011).join(",");
    if (preset === "last5") return [eYr - 4, eYr - 3, eYr - 2, eYr - 1, eYr].filter((y) => y >= 2011).join(",");
    if (preset === "custom2") return `${p?.diurnalYearA || 2016},${p?.diurnalYearB || 2026}`;
    return [eYr - 10, eYr - 5, eYr].filter((y) => y >= 2011).join(",");
  };

  const fetchSlide = async (idx, override = {}) => {
    const p = { ...(slidePeriods[idx] || {}), ...override };
    setLoading(true);
    setError("");
    try {
      if (idx === 0) {
        const { data } = await axios.get(`${API_BASE}/ppt/decade-comparison/data`, {
          params: { base_fy: p.baseFy, current_fy: p.currentFy, use_all_time_peaks: Boolean(p.useAllTimePeaks) },
        });
        if (data?.success) {
          setSlide1Data(data);
          if (Array.isArray(data.available_fys) && data.available_fys.length > 0) setAvailableFys(data.available_fys);
        }
      } else if (idx === 1) {
        const sYr = Math.min(p.startYear || 2017, p.endYear || 2026);
        const eYr = Math.max(p.startYear || 2017, p.endYear || 2026);
        const { data } = await axios.get(`${API_BASE}/ppt/all-india-demand/data`, {
          params: {
            start_year: sYr,
            end_year: eYr,
            diurnal_years: resolveDiurnalYears(p),
            diurnal_mode: p.diurnalMode || "avg",
          },
        });
        if (data?.success) setSlideAiDemandData(data);
      } else if (idx === 2) {
        const sYr = Math.min(p.startYear || 2017, p.endYear || 2026);
        const eYr = Math.max(p.startYear || 2017, p.endYear || 2026);
        const { data } = await axios.get(`${API_BASE}/ppt/all-india-re-bess/data`, {
          params: { start_year: sYr, end_year: eYr, gen_start_year: p.genStartYear || 2021 },
        });
        if (data?.success) setSlideAiReData(data);
      } else if (idx === 3) {
        const { data } = await axios.get(`${API_BASE}/ppt/er-decade-comparison/data`, {
          params: { base_fy: p.baseFy, current_fy: p.currentFy, demand_years: p.demandYears || 7 },
        });
        if (data?.success) setSlide2Data(data);
      } else if (idx === 4) {
        const { data } = await axios.get(`${API_BASE}/ppt/er-ic/data`, {
          params: { base_fy: p.baseFy, current_fy: p.currentFy },
        });
        if (data?.success) setSlide3Data(data);
      } else if (idx === 5) {
        const { data } = await axios.get(`${API_BASE}/ppt/cross-border/data`, {
          params: { current_fy: p.currentFy },
        });
        if (data?.success) setSlide4Data(data);
      } else if (idx === 6) {
        const { data } = await axios.get(`${API_BASE}/ppt/frequency-trend/data`, {
          params: { start_date: p.startDate || "2011-01-01", granularity: p.granularity || "daily" },
        });
        if (data?.success) setSlide5Data(data);
      } else {
        const { data } = await axios.get(`${API_BASE}/ppt/er-states-demand/data`, {
          params: { current_fy: p.currentFy || "2026-27", years: p.years || 7 },
        });
        if (data?.success) setSlide6Data(data);
      }
    } catch (err) {
      setError(err?.response?.data?.detail || err?.message || `Could not load Slide ${idx + 1} data.`);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllSlides = async (periods = slidePeriods) => {
    setLoading(true);
    setError("");
    setNotice("");
    try {
      const [res1, resAiDem, resAiRe, res2, res3, res4, res5, res6] = await Promise.all([
        axios.get(`${API_BASE}/ppt/decade-comparison/data`, {
          params: { base_fy: periods[0].baseFy, current_fy: periods[0].currentFy, use_all_time_peaks: periods[0].useAllTimePeaks },
        }),
        axios.get(`${API_BASE}/ppt/all-india-demand/data`, {
          params: {
            start_year: periods[1].startYear,
            end_year: periods[1].endYear,
            diurnal_years: resolveDiurnalYears(periods[1]),
            diurnal_mode: periods[1].diurnalMode || "avg",
          },
        }),
        axios.get(`${API_BASE}/ppt/all-india-re-bess/data`, {
          params: { start_year: periods[2].startYear, end_year: periods[2].endYear, gen_start_year: periods[2].genStartYear },
        }),
        axios.get(`${API_BASE}/ppt/er-decade-comparison/data`, {
          params: { base_fy: periods[3].baseFy, current_fy: periods[3].currentFy, demand_years: periods[3].demandYears },
        }),
        axios.get(`${API_BASE}/ppt/er-ic/data`, {
          params: { base_fy: periods[4].baseFy, current_fy: periods[4].currentFy },
        }),
        axios.get(`${API_BASE}/ppt/cross-border/data`, {
          params: { current_fy: periods[5].currentFy },
        }),
        axios.get(`${API_BASE}/ppt/frequency-trend/data`, {
          params: { start_date: periods[6].startDate, granularity: periods[6].granularity },
        }),
        axios.get(`${API_BASE}/ppt/er-states-demand/data`, {
          params: { current_fy: periods[7].currentFy, years: periods[7].years },
        }),
      ]);
      if (res1?.data?.success) {
        setSlide1Data(res1.data);
        if (Array.isArray(res1.data.available_fys) && res1.data.available_fys.length > 0) setAvailableFys(res1.data.available_fys);
      }
      if (resAiDem?.data?.success) setSlideAiDemandData(resAiDem.data);
      if (resAiRe?.data?.success) setSlideAiReData(resAiRe.data);
      if (res2?.data?.success) setSlide2Data(res2.data);
      if (res3?.data?.success) setSlide3Data(res3.data);
      if (res4?.data?.success) setSlide4Data(res4.data);
      if (res5?.data?.success) setSlide5Data(res5.data);
      if (res6?.data?.success) setSlide6Data(res6.data);
    } catch (err) {
      setError(err?.response?.data?.detail || err?.message || "Could not load presentation data.");
    } finally {
      setLoading(false);
    }
  };

  const updateActivePeriod = (patch) => {
    setSlidePeriods((prev) => ({
      ...prev,
      [activeSlide]: { ...prev[activeSlide], ...patch },
    }));
    fetchSlide(activeSlide, patch);
  };

  useEffect(() => {
    fetchAllSlides(slidePeriods);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentSlideData =
    activeSlide === 0
      ? slide1Data
      : activeSlide === 1
      ? slideAiDemandData
      : activeSlide === 2
      ? slideAiReData
      : activeSlide === 3
      ? slide2Data
      : activeSlide === 4
      ? slide3Data
      : activeSlide === 5
      ? slide4Data
      : activeSlide === 6
      ? slide5Data
      : slide6Data;
  const setCurrentSlideData =
    activeSlide === 0
      ? setSlide1Data
      : activeSlide === 1
      ? setSlideAiDemandData
      : activeSlide === 2
      ? setSlideAiReData
      : activeSlide === 3
      ? setSlide2Data
      : activeSlide === 4
      ? setSlide3Data
      : activeSlide === 5
      ? setSlide4Data
      : activeSlide === 6
      ? setSlide5Data
      : setSlide6Data;

  const handleMapUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      if (activeSlide === 0) {
        setCustomMap1(dataUrl);
        setCustomMap1Name(file.name);
      } else {
        setCustomMap2(dataUrl);
        setCustomMap2Name(file.name);
      }
      setNotice(`Slide ${activeSlide + 1} map updated: ${file.name}`);
    };
    reader.readAsDataURL(file);
  };

  const handleLogoUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCustomLogo(String(reader.result || ""));
      setCustomLogoName(file.name);
      setNotice(`Logo updated for all slides: ${file.name}`);
    };
    reader.readAsDataURL(file);
  };

  const updateRowField = (index, field, value) => {
    setCurrentSlideData((prev) => {
      if (!prev) return prev;
      const nextRows = [...prev.rows];
      nextRows[index] = { ...nextRows[index], [field]: value };
      return { ...prev, rows: nextRows };
    });
  };

  const buildPayload = (data, mapDataUrl) => ({
    title: data.title,
    constituent_header: data.constituent_header || "Constituent",
    base_fy_label: data.base_fy_label,
    current_fy_label: data.current_fy_label,
    growth_label: data.growth_label,
    caption_line_1: data.caption_line_1 || "",
    caption_line_2: data.caption_line_2 || "",
    footer_label: data.footer_label || "Overview of Eastern Region",
    source_note: data.source_note || "",
    custom_map_base64: mapDataUrl || null,
    custom_logo_base64: customLogo || null,
    demand_5y: data.demand_5y || null,
    energy_pattern: data.energy_pattern || null,
    current_fy_short: data.current_fy_short || null,
    last_fy_short: data.last_fy_short || null,
    rows: data.rows,
  });

  const handleDownloadActiveSlide = async () => {
    if (!currentSlideData) return;
    setGenerating(true);
    setError("");
    setNotice("");
    try {
      const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      if (activeSlide === 0) {
        const res = await axios.post(
          `${API_BASE}/ppt/decade-comparison/generate`,
          buildPayload(slide1Data, customMap1),
          { responseType: "blob" }
        );
        triggerBlobDownload(res.data, `Indian_Grid_One_Decade_Apart_${stamp}.pptx`);
        setNotice("Slide 1 (Indian Grid) exported as editable .pptx!");
      } else if (activeSlide === 1) {
        const res = await axios.post(
          `${API_BASE}/ppt/all-india-demand/generate`,
          { ...slideAiDemandData, custom_logo_base64: customLogo || null },
          { responseType: "blob" }
        );
        triggerBlobDownload(res.data, `All_India_Max_Demand_${stamp}.pptx`);
        setNotice("Slide 2 (All-India Max Demand) exported as editable .pptx!");
      } else if (activeSlide === 2) {
        const res = await axios.post(
          `${API_BASE}/ppt/all-india-re-bess/generate`,
          { ...slideAiReData, custom_logo_base64: customLogo || null },
          { responseType: "blob" }
        );
        triggerBlobDownload(res.data, `All_India_RE_BESS_${stamp}.pptx`);
        setNotice("Slide 3 (All-India RE & BESS) exported as editable .pptx!");
      } else if (activeSlide === 3) {
        const res = await axios.post(
          `${API_BASE}/ppt/er-decade-comparison/generate`,
          buildPayload(slide2Data, customMap2),
          { responseType: "blob" }
        );
        triggerBlobDownload(res.data, `ER_Grid_One_Decade_Apart_${stamp}.pptx`);
        setNotice("Slide 4 (Eastern Region Grid) exported as editable .pptx!");
      } else if (activeSlide === 4) {
        const res = await axios.post(
          `${API_BASE}/ppt/er-ic/generate`,
          { ...slide3Data, custom_map_base64: customMap2 || null, custom_logo_base64: customLogo || null },
          { responseType: "blob" }
        );
        triggerBlobDownload(res.data, `ER_Installed_Capacity_${stamp}.pptx`);
        setNotice("Slide 5 (ER Installed Capacity + 2 Native Charts) exported as editable .pptx!");
      } else if (activeSlide === 5) {
        const res = await axios.post(
          `${API_BASE}/ppt/cross-border/generate`,
          { ...slide4Data, custom_logo_base64: customLogo || null },
          { responseType: "blob" }
        );
        triggerBlobDownload(res.data, `ER_Cross_Border_Exchange_${stamp}.pptx`);
        setNotice("Slide 6 (Cross-Border Power Exchange) exported as editable .pptx!");
      } else if (activeSlide === 6) {
        const visibleList = Object.entries(freqVisible).filter(([, on]) => on).map(([k]) => k);
        const res = await axios.post(
          `${API_BASE}/ppt/frequency-trend/generate`,
          {
            ...slide5Data,
            granularity: slidePeriods[6]?.granularity || "daily",
            visible_series: visibleList.length ? visibleList : ["max_freq", "avg_freq", "min_freq"],
            custom_logo_base64: customLogo || null,
          },
          { responseType: "blob" }
        );
        triggerBlobDownload(res.data, `Frequency_MaxMin_Scatter_${stamp}.pptx`);
        setNotice("Slide 7 (Frequency Scatter Plot) exported as editable .pptx!");
      } else {
        const res = await axios.post(
          `${API_BASE}/ppt/er-states-demand/generate`,
          { ...slide6Data, custom_logo_base64: customLogo || null },
          { responseType: "blob" }
        );
        triggerBlobDownload(res.data, `ER_States_Max_Demand_Growth_${stamp}.pptx`);
        setNotice("Slide 8 (ER States 3×2 Demand & Growth) exported as editable .pptx!");
      }
    } catch (err) {
      setError(err?.response?.data?.detail || err?.message || "Failed to generate PPTX.");
    } finally {
      setGenerating(false);
    }
  };

  const handleDownloadFullDeck = async () => {
    if (!slide1Data || !slide2Data) return;
    setGenerating(true);
    setError("");
    setNotice("");
    try {
      const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      const res = await axios.post(
        `${API_BASE}/ppt/deck/generate`,
        {
          slide1: buildPayload(slide1Data, customMap1),
          slide_ai_demand: slideAiDemandData ? { ...slideAiDemandData, custom_logo_base64: customLogo || null } : null,
          slide_ai_re: slideAiReData ? { ...slideAiReData, custom_logo_base64: customLogo || null } : null,
          slide2: buildPayload(slide2Data, customMap2),
          slide3: slide3Data ? { ...slide3Data, custom_map_base64: customMap2 || null, custom_logo_base64: customLogo || null } : null,
          slide4: slide4Data ? { ...slide4Data, custom_logo_base64: customLogo || null } : null,
          slide5: slide5Data
            ? {
                ...slide5Data,
                granularity: slidePeriods[6]?.granularity || "daily",
                visible_series: Object.entries(freqVisible).filter(([, on]) => on).map(([k]) => k),
                custom_logo_base64: customLogo || null,
              }
            : null,
          slide6: slide6Data ? { ...slide6Data, custom_logo_base64: customLogo || null } : null,
          slide_npp: {
            start_year: 1947,
            end_year: 2026,
            cap_chart_type: "area",
            cons_chart_type: "area",
            custom_logo_base64: customLogo || null,
          },
        },
        { responseType: "blob" }
      );
      triggerBlobDownload(res.data, `GRID_INDIA_One_Decade_Apart_Deck_${stamp}.pptx`);
      setNotice("Full 9-slide editable deck (.pptx) generated and downloaded!");
    } catch (err) {
      setError(err?.response?.data?.detail || err?.message || "Failed to generate full deck.");
    } finally {
      setGenerating(false);
    }
  };

  const s1Groups = useMemo(() => groupRowsByCategory(slide1Data?.rows || []), [slide1Data]);
  const s2Groups = useMemo(() => groupRowsByCategory(slide2Data?.rows || []), [slide2Data]);

  const s1MaxRatio = useMemo(() => {
    const vals = (slide1Data?.rows || [])
      .filter((r) => (r.bar_kind || "ratio") === "ratio" && Number(r.growth_ratio) > 0)
      .map((r) => Number(r.growth_ratio));
    return Math.max(4.4, ...vals);
  }, [slide1Data]);

  const s2MaxRatio = useMemo(() => {
    const vals = (slide2Data?.rows || [])
      .filter((r) => Number(r.growth_ratio) > 0)
      .map((r) => Number(r.growth_ratio));
    return Math.max(2.6, ...vals);
  }, [slide2Data]);

  const logoSrc = customLogo || "/logo.png";
  const map1Src = customMap1 || `${API_BASE}/ppt/decade-comparison/default-map`;
  const map2Src = customMap2 || `${API_BASE}/ppt/er-decade-comparison/default-map`;

  const activeCustomMap = activeSlide === 0 ? customMap1 : customMap2;
  const activeCustomMapName = activeSlide === 0 ? customMap1Name : customMap2Name;

  return (
    <AppShell>
      <Box sx={{ minHeight: "100vh", bgcolor: "#F3F6F5", px: { xs: 2, md: 3.5 }, py: 3 }}>
        <Box sx={{ maxWidth: 1480, mx: "auto" }}>
          <input
            ref={mapInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            style={{ display: "none" }}
            onChange={(e) => handleMapUpload(e.target.files?.[0])}
          />
          <input
            ref={logoInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            style={{ display: "none" }}
            onChange={(e) => handleLogoUpload(e.target.files?.[0])}
          />

          {/* ── Top Studio Header ───────────────────────────────────────────── */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, md: 2.5 },
              mb: 2.5,
              borderRadius: 3,
              border: "1px solid #DCE5E2",
              background: "linear-gradient(135deg, #FFFFFF 0%, #F7FBFA 100%)",
              display: "flex",
              flexDirection: { xs: "column", lg: "row" },
              alignItems: { xs: "flex-start", lg: "center" },
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Stack direction="row" spacing={2} alignItems="center">
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2.5,
                  bgcolor: "#E6F4F1",
                  color: "#03624C",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  border: "1px solid #CBE7DF",
                }}
              >
                <Presentation size={24} strokeWidth={2.2} />
              </Box>
              <Box>
                <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                  <Typography variant="h6" sx={{ fontWeight: 800, color: "#133B5C", lineHeight: 1.2 }}>
                    PowerPoint Presentation Studio
                  </Typography>
                  <Chip
                  label={studioSection === "overview" ? "9 Slides · Native Editable PPTX" : "2 Slides · Frequency & Diurnal"}
                  size="small"
                  sx={{ height: 22, fontSize: 11, fontWeight: 700, bgcolor: "#E8F2FC", color: "#1D70B8" }}
                />
                </Stack>
              </Box>
            </Stack>

            <Stack direction="row" spacing={1.25} flexWrap="wrap" useFlexGap alignItems="center">
              <Stack
                direction="row"
                spacing={0.5}
                sx={{
                  bgcolor: "#F1F5F9",
                  p: 0.45,
                  borderRadius: 2.5,
                  border: "1px solid #CBD5E1",
                }}
              >
                <Button
                  size="small"
                  variant={studioSection === "overview" ? "contained" : "text"}
                  onClick={() => setStudioSection("overview")}
                  sx={{
                    textTransform: "none",
                    fontWeight: 800,
                    fontSize: 12.5,
                    borderRadius: 2,
                    px: 1.8,
                    whiteSpace: "nowrap",
                    bgcolor: studioSection === "overview" ? "#133B5C" : "transparent",
                    color: studioSection === "overview" ? "#FFFFFF" : "#475569",
                    boxShadow: "none",
                    "&:hover": {
                      bgcolor: studioSection === "overview" ? "#0F2F4A" : "#E2E8F0",
                    },
                  }}
                >
                  Grid Overview Deck (9 Slides)
                </Button>
                <Button
                  size="small"
                  variant={studioSection === "small-window" ? "contained" : "text"}
                  onClick={() => setStudioSection("small-window")}
                  sx={{
                    textTransform: "none",
                    fontWeight: 800,
                    fontSize: 12.5,
                    borderRadius: 2,
                    px: 1.8,
                    whiteSpace: "nowrap",
                    bgcolor: studioSection === "small-window" ? "#0E8A7D" : "transparent",
                    color: studioSection === "small-window" ? "#FFFFFF" : "#475569",
                    boxShadow: "none",
                    "&:hover": {
                      bgcolor: studioSection === "small-window" ? "#0B6E63" : "#E2E8F0",
                    },
                  }}
                >
                  Small Window Analysis (2 Slides)
                </Button>
              </Stack>

              {studioSection === "overview" && (
              <>
              <Button
                variant="outlined"
                onClick={() => fetchAllSlides(slidePeriods)}
                disabled={loading}
                startIcon={<RefreshCw size={15} />}
                sx={{
                  textTransform: "none",
                  fontWeight: 700,
                  fontSize: 13,
                  borderRadius: 2,
                  borderColor: "#CBD5E1",
                  color: "#334155",
                  bgcolor: "#FFFFFF",
                  whiteSpace: "nowrap",
                }}
              >
                Refresh
              </Button>

              <Button
                variant="contained"
                onClick={handleDownloadFullDeck}
                disabled={generating || !slide1Data || !slide2Data}
                startIcon={generating ? <CircularProgress size={16} color="inherit" /> : <Download size={16} />}
                sx={{
                  textTransform: "none",
                  fontWeight: 700,
                  fontSize: 13.5,
                  borderRadius: 2,
                  bgcolor: "#03624C",
                  color: "#FFFFFF",
                  px: 2.4,
                  whiteSpace: "nowrap",
                  boxShadow: "0 4px 14px rgba(3,98,76,0.28)",
                  "&:hover": { bgcolor: "#024B3A" },
                }}
              >
                {generating ? "Generating..." : "Download Full Deck (9 Slides)"}
              </Button>
              </>
              )}
            </Stack>
          </Paper>

          {activeSlide === 3 && slide2Data?.meta?.base_days === 0 && (
            <Alert severity="warning" sx={{ mb: 2, borderRadius: 2 }}>
              <strong>rtg_db.psp_data</strong> demand/energy begins on <strong>2020-01-01</strong> — so <strong>{slide2Data?.base_fy_label}</strong> has no daily demand rows. Select <strong>FY 2016-17</strong> (verified baseline) or <strong>FY 2019-20 onwards</strong> for Slide 4. For <strong>FY 2017-18</strong> Installed Capacity, switch to <strong>Slide 5 · ER Capacity</strong>.
            </Alert>
          )}
          {error && (
            <Alert severity="error" onClose={() => setError("")} sx={{ mb: 2, borderRadius: 2 }}>
              {error}
            </Alert>
          )}
          {notice && (
            <Alert severity="success" icon={<CheckCircle2 size={18} />} onClose={() => setNotice("")} sx={{ mb: 2, borderRadius: 2 }}>
              {notice}
            </Alert>
          )}

          {studioSection === "small-window" ? (
            <SmallWindowAnalysisSection customLogo={customLogo} />
          ) : (
          <>
          {/* ── Main Studio Grid ────────────────────────────────────────────── */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: activeSlide === 8 ? "1fr" : { xs: "1fr", xl: "minmax(0, 1fr) 310px" },
              gap: 2.5,
              alignItems: "start",
            }}
          >
            {/* LEFT: Presentation Desk */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 1.5, sm: 2.5, md: 3 },
                borderRadius: 3,
                border: "1px solid #DCE5E2",
                bgcolor: "#E9EEF2",
              }}
            >
              {/* Slide Switcher Tabs */}
              <Stack
                direction={{ xs: "column", sm: "row" }}
                alignItems={{ xs: "flex-start", sm: "center" }}
                justifyContent="space-between"
                spacing={1}
                sx={{ mb: 1.5 }}
              >
                <Tabs
                  value={activeSlide}
                  onChange={(_, v) => setActiveSlide(v)}
                  variant="scrollable"
                  scrollButtons="auto"
                  sx={{
                    minHeight: 36,
                    bgcolor: "#DCE3E9",
                    borderRadius: 2,
                    p: 0.4,
                    maxWidth: "100%",
                    "& .MuiTabs-indicator": { display: "none" },
                    "& .MuiTab-root": {
                      minHeight: 30,
                      py: 0.5,
                      px: 1.4,
                      borderRadius: 1.5,
                      textTransform: "none",
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#334155 !important",
                      opacity: 1,
                      "&.Mui-selected": {
                        bgcolor: "#FFFFFF",
                        color: "#133B5C !important",
                        boxShadow: "0 1px 4px rgba(15,23,42,0.14)",
                      },
                    },
                  }}
                >
                  <Tab label="1 · Indian Grid" />
                  <Tab label="2 · AI Demand" />
                  <Tab label="3 · AI RE & BESS" />
                  <Tab label="4 · ER Grid" />
                  <Tab label="5 · ER Capacity" />
                  <Tab label="6 · Cross-Border" />
                  <Tab label="7 · Frequency" />
                  <Tab label="8 · ER States" />
                  <Tab label="9 · NPP Historical" />
                </Tabs>

                <Stack direction="row" spacing={0.8} alignItems="center">
                  <Sparkles size={14} color="#E86A24" />
                  <Typography sx={{ fontSize: 11, fontWeight: 700, color: "#475569", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                    16:9 · 13.333&quot; × 7.5&quot;
                  </Typography>
                </Stack>
              </Stack>

              {activeSlide === 8 ? (
                <NppHistoricalSection customLogo={customLogo} />
              ) : (
              <>
              {/* True 16:9 White Slide Canvas */}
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
                  pt: "1.8%",
                  pb: "4.6%",
                  boxSizing: "border-box",
                }}
              >
                {/* Shared Header Band */}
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
                    {currentSlideData?.title ||
                      (activeSlide === 0 ? "Indian Grid - One decade apart" : "Eastern Region Grid - One decade apart")}
                  </Typography>
                  <Box
                    component="img"
                    src={logoSrc}
                    alt="GRID-INDIA Logo"
                    sx={{ height: { xs: 20, sm: 28, md: 36, lg: 44 }, maxWidth: "18%", objectFit: "contain", flexShrink: 0 }}
                  />
                </Box>

                {/* Shared Orange/Green Accent Rule */}
                <Box sx={{ position: "relative", width: "100%", height: 3, bgcolor: "#F27A24", mb: "1.6%", flexShrink: 0 }}>
                  <Box sx={{ position: "absolute", left: 0, top: -1.5, height: 6, width: "10.5%", bgcolor: "#00A859" }} />
                </Box>

                {/* SLIDE 1 CONTENT */}
                {activeSlide === 0 && (
                  <Box sx={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "36% minmax(0, 1fr)", columnGap: "2.2%" }}>
                    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", minHeight: 0 }}>
                      <Box sx={{ flex: 1, minHeight: 0, width: "100%", display: "flex", alignItems: "center", justifyContent: "center", p: 0.5 }}>
                        <Box component="img" src={map1Src} alt="India Transmission Network Map" sx={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                      </Box>
                      <Box sx={{ textAlign: "center", pt: "1.5%", flexShrink: 0 }}>
                        <Typography sx={{ fontWeight: 700, color: "#1F3A4D", lineHeight: 1.25, fontSize: { xs: 9, sm: 11.5, md: 13.5, lg: 15 } }}>
                          {slide1Data?.caption_line_1 || "1.4 billion people · 3.2 million km²"}
                        </Typography>
                        <Typography sx={{ fontWeight: 400, color: "#64748B", lineHeight: 1.25, fontSize: { xs: 8, sm: 10, md: 11.5, lg: 13 } }}>
                          {slide1Data?.caption_line_2 || "one synchronous grid"}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", flexDirection: "column", minHeight: 0, pr: "0.8%" }}>
                      <Box
                        sx={{
                          display: "grid",
                          gridTemplateColumns: "24px 8px minmax(0, 2.25fr) minmax(0, 0.96fr) minmax(0, 1.02fr) minmax(0, 1.55fr)",
                          alignItems: "end",
                          pb: "0.8%",
                          borderBottom: "1px solid #CBD5E1",
                          flexShrink: 0,
                        }}
                      >
                        <Box /><Box /><Box />
                        <Typography sx={{ textAlign: "center", fontWeight: 700, color: "#64748B", fontSize: { xs: 7.5, sm: 9.5, md: 11, lg: 12 } }}>
                          {slide1Data?.base_fy_label || "FY 2016-17"}
                        </Typography>
                        <Typography sx={{ textAlign: "center", fontWeight: 800, color: "#133B5C", fontSize: { xs: 7.5, sm: 10, md: 11.5, lg: 12.5 } }}>
                          {slide1Data?.current_fy_label || "Today"}
                        </Typography>
                        <Typography sx={{ textAlign: "left", pl: 1, fontWeight: 700, color: "#64748B", fontSize: { xs: 7.5, sm: 9.5, md: 11, lg: 12 } }}>
                          {slide1Data?.growth_label || "Growth"}
                        </Typography>
                      </Box>

                      <Box sx={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1.8%", pt: "1.4%" }}>
                        {s1Groups.map((group) => {
                          const palette = CATEGORY_META[group.category] || CATEGORY_META.DEMAND;
                          return (
                            <Box key={group.category} sx={{ display: "flex", alignItems: "stretch", minHeight: 0, gap: "8px", flex: group.rows.length }}>
                              <Box sx={{ width: 24, flexShrink: 0, bgcolor: palette.main, borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                                <Box component="span" sx={{ color: "#FFFFFF", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.12em", whiteSpace: "nowrap", writingMode: "vertical-rl", transform: "rotate(180deg)", fontSize: { xs: 6, sm: 7.5, md: 8.5 }, lineHeight: 1 }}>
                                  {group.category}
                                </Box>
                              </Box>
                              <Box sx={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
                                {group.rows.map((r, rIdx) => {
                                  const isText = r.bar_kind === "text";
                                  const barPct = Math.min(70, Math.max(18, ((Number(r.growth_ratio) || 0) / s1MaxRatio) * 70));
                                  return (
                                    <Box
                                      key={r.id || rIdx}
                                      sx={{
                                        flex: 1,
                                        minHeight: 0,
                                        display: "grid",
                                        gridTemplateColumns: "minmax(0, 2.25fr) minmax(0, 0.96fr) minmax(0, 1.02fr) minmax(0, 1.55fr)",
                                        alignItems: "center",
                                        px: 1,
                                        bgcolor: r.highlight ? r.highlight_color || palette.tint : "transparent",
                                        borderBottom: rIdx < group.rows.length - 1 ? "1px solid #E2E8F0" : "none",
                                      }}
                                    >
                                      <Typography sx={{ color: "#1F3A4D", fontWeight: 500, pr: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontSize: { xs: 7.5, sm: 9.5, md: 11.2, lg: 12.2 } }}>
                                        {r.label}
                                      </Typography>
                                      <Typography sx={{ textAlign: "center", color: "#64748B", fontWeight: 500, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", fontSize: { xs: 7.5, sm: 9.5, md: 11.2, lg: 12.2 } }}>
                                        {r.base_value}
                                      </Typography>
                                      <Typography sx={{ textAlign: "center", color: palette.main, fontWeight: 800, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", fontSize: { xs: 8, sm: 10, md: 11.6, lg: 12.8 } }}>
                                        {r.current_value}
                                      </Typography>
                                      <Box sx={{ pl: 1 }}>
                                        {isText ? (
                                          <Typography sx={{ textAlign: "center", color: r.bar_color || palette.main, fontWeight: 800, whiteSpace: "nowrap", fontSize: { xs: 7, sm: 8.5, md: 10, lg: 11 } }}>
                                            {r.growth_label}
                                          </Typography>
                                        ) : (
                                          <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                                            <Box sx={{ width: `${barPct}%`, height: { xs: 8, sm: 11, md: 13.5, lg: 16 }, borderRadius: "3px", bgcolor: r.bar_color || palette.bar, flexShrink: 0 }} />
                                            <Typography sx={{ color: "#1E293B", fontWeight: 800, whiteSpace: "nowrap", fontSize: { xs: 7.2, sm: 9, md: 10.5, lg: 11.5 } }}>
                                              {r.growth_label}
                                            </Typography>
                                          </Box>
                                        )}
                                      </Box>
                                    </Box>
                                  );
                                })}
                              </Box>
                            </Box>
                          );
                        })}
                      </Box>
                    </Box>
                  </Box>
                )}

                {/* SLIDE 2 CONTENT: ER GRID — SHIFTED TO SLIDE 4 (activeSlide === 3) */}
                {activeSlide === 3 && (
                  <Box sx={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "42% minmax(0, 1fr)", columnGap: "1.8%" }}>
                    {/* Left: 2 Wider Live Analytical Plots (Last N Yr Max Demand + Daily Energy Pattern) */}
                    <Box sx={{ display: "flex", flexDirection: "column", gap: "2.8%", minHeight: 0 }}>
                      {/* Plot 1: Last N Years ER Max Demand (MW vs YoY Growth %) */}
                      <Box sx={{ flex: 1, minHeight: 0, borderRadius: "6px", border: "1px solid #E2E8F0", bgcolor: "#F8FAFC", p: 0.75, display: "flex", flexDirection: "column" }}>
                        <Typography sx={{ textAlign: "center", fontWeight: 800, color: "#133B5C", fontSize: { xs: 7.5, sm: 8.6, md: 9.8, lg: 10.6 }, mb: 0.25, flexShrink: 0 }}>
                          Last {(slide2Data?.demand_5y || []).length || slidePeriods[3]?.demandYears || 7} Yr ER Max Demand (MW vs YoY %)
                        </Typography>
                        <Box sx={{ flex: 1, minHeight: 0, width: "100%" }}>
                          <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={slide2Data?.demand_5y || []} margin={{ top: 6, right: 4, left: -10, bottom: 0 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                              <XAxis dataKey="fy" tick={{ fontSize: 9, fill: "#475569", fontWeight: 600 }} />
                              <YAxis yAxisId="mw" tick={{ fontSize: 8.5, fill: "#1D70B8" }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} domain={["auto", "auto"]} />
                              <YAxis yAxisId="pct" orientation="right" tick={{ fontSize: 8.5, fill: "#E86A24" }} tickFormatter={(v) => `${v}%`} />
                              <ReTooltip />
                              <Bar yAxisId="mw" dataKey="max_demand_mw" name="Max Demand (MW)" fill="#1D70B8" radius={[3, 3, 0, 0]} barSize={22} />
                              <Line yAxisId="pct" type="monotone" dataKey="growth_pct" name="YoY Growth (%)" stroke="#E86A24" strokeWidth={2.2} dot={{ r: 3, fill: "#E86A24" }} />
                            </ComposedChart>
                          </ResponsiveContainer>
                        </Box>
                      </Box>

                      {/* Plot 2: ER Daily Energy Consumption (MU) vs Daily Maximum Demand met (MW) — 2 Axes */}
                      <Box sx={{ flex: 1, minHeight: 0, borderRadius: "6px", border: "1px solid #E2E8F0", bgcolor: "#F8FAFC", p: 0.75, display: "flex", flexDirection: "column" }}>
                        <Typography sx={{ textAlign: "center", fontWeight: 800, color: "#133B5C", fontSize: { xs: 6.8, sm: 7.8, md: 8.8, lg: 9.6 }, mb: 0.25, flexShrink: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          ER Daily Energy Consumption Vs Daily Maximum Demand met
                        </Typography>
                        <Box sx={{ flex: 1, minHeight: 0, width: "100%" }}>
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={(slide2Data?.energy_pattern || []).filter((d) => d.current_fy_mu != null || d.current_fy_demand_mw != null)} margin={{ top: 10, right: 12, left: 2, bottom: 0 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                              <XAxis dataKey="month" tick={{ fontSize: 8.2, fill: "#475569" }} interval={28} />
                              <YAxis
                                yAxisId="mu"
                                width={42}
                                tick={{ fontSize: 8, fill: "#E86A24" }}
                                domain={["auto", "auto"]}
                                tickFormatter={(v) => `${Math.round(v)}`}
                                label={{ value: "(MU)", position: "insideTopLeft", offset: -10, style: { fontSize: 8, fontWeight: 700, fill: "#E86A24" } }}
                              />
                              <YAxis
                                yAxisId="mw"
                                orientation="right"
                                width={50}
                                tick={{ fontSize: 8, fill: "#1D70B8" }}
                                domain={["auto", "auto"]}
                                tickFormatter={(v) => `${Math.round(v).toLocaleString()}`}
                                label={{ value: "(MW)", position: "insideTopRight", offset: -10, style: { fontSize: 8, fontWeight: 700, fill: "#1D70B8" } }}
                              />
                              <ReTooltip />
                              <Legend wrapperStyle={{ fontSize: 9.0, fontWeight: 700, paddingTop: 2 }} />
                              <Line yAxisId="mu" type="monotone" dataKey="current_fy_mu" name="Daily Energy (MU)" stroke="#E86A24" strokeWidth={1.8} dot={false} connectNulls />
                              <Line yAxisId="mw" type="monotone" dataKey="current_fy_demand_mw" name="Max Demand (MW)" stroke="#1D70B8" strokeWidth={1.7} dot={false} connectNulls />
                            </LineChart>
                          </ResponsiveContainer>
                        </Box>
                      </Box>
                    </Box>

                    {/* Right: ER & States Comparison Matrix */}
                    <Box sx={{ display: "flex", flexDirection: "column", minHeight: 0, pr: "0.6%" }}>
                      <Box
                        sx={{
                          display: "grid",
                          gridTemplateColumns: "26px 8px minmax(0, 1.45fr) minmax(0, 0.98fr) minmax(0, 1.12fr) minmax(0, 2.2fr)",
                          alignItems: "end",
                          pb: "0.7%",
                          borderBottom: "1px solid #CBD5E1",
                          flexShrink: 0,
                        }}
                      >
                        <Box /><Box />
                        <Typography sx={{ pl: 1, fontWeight: 700, color: "#64748B", fontSize: { xs: 7, sm: 9, md: 10.2, lg: 11 } }}>
                          {slide2Data?.constituent_header || "Constituent"}
                        </Typography>
                        <Typography sx={{ textAlign: "center", fontWeight: 700, color: "#64748B", fontSize: { xs: 7, sm: 9, md: 10.2, lg: 11 } }}>
                          {slide2Data?.base_fy_label || "FY 2016-17"}
                        </Typography>
                        <Typography sx={{ textAlign: "center", fontWeight: 800, color: "#133B5C", fontSize: { xs: 7, sm: 9, md: 10.2, lg: 11 } }}>
                          {slide2Data?.current_fy_label || "Today (FY 26-27)"}
                        </Typography>
                        <Typography sx={{ pl: 1, fontWeight: 700, color: "#64748B", fontSize: { xs: 7, sm: 9, md: 10.2, lg: 11 } }}>
                          {slide2Data?.growth_label || "Growth (× / %)"}
                        </Typography>
                      </Box>

                      <Box sx={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "3.2%", pt: "1.4%" }}>
                        {s2Groups.map((group) => {
                          const palette = CATEGORY_META[group.category] || CATEGORY_META["PEAK DEMAND (MW)"];
                          return (
                            <Box key={group.category} sx={{ display: "flex", alignItems: "stretch", minHeight: 0, gap: "8px", flex: group.rows.length }}>
                              {/* Rotated Vertical Category Rail */}
                              <Box sx={{ width: 26, flexShrink: 0, bgcolor: palette.main, borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                                <Box component="span" sx={{ color: "#FFFFFF", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.09em", whiteSpace: "nowrap", writingMode: "vertical-rl", transform: "rotate(180deg)", fontSize: { xs: 5.5, sm: 6.8, md: 7.8, lg: 8.5 }, lineHeight: 1 }}>
                                  {group.category}
                                </Box>
                              </Box>

                              <Box sx={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
                                {group.rows.map((r, rIdx) => {
                                  const isRegion = Boolean(r.is_region || r.highlight);
                                  const barPct = Math.min(58, Math.max(12, ((Number(r.growth_ratio) || 0) / s2MaxRatio) * 58));
                                  const rowBg = isRegion
                                    ? r.highlight_color || palette.tint
                                    : r.alt_bg
                                    ? "#F8FAFC"
                                    : "transparent";

                                  return (
                                    <Box
                                      key={r.id || rIdx}
                                      sx={{
                                        flex: 1,
                                        minHeight: 0,
                                        display: "grid",
                                        gridTemplateColumns: "minmax(0, 1.45fr) minmax(0, 0.98fr) minmax(0, 1.12fr) minmax(0, 2.2fr)",
                                        alignItems: "center",
                                        px: 1,
                                        bgcolor: rowBg,
                                        borderBottom: rIdx < group.rows.length - 1 ? "1px solid #E2E8F0" : "none",
                                      }}
                                    >
                                      <Typography sx={{ color: isRegion ? "#133B5C" : "#1F3A4D", fontWeight: isRegion ? 800 : 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontSize: { xs: 7, sm: 8.8, md: 10, lg: 10.8 } }}>
                                        {r.label}
                                      </Typography>
                                      <Typography sx={{ textAlign: "center", color: "#64748B", fontWeight: isRegion ? 700 : 500, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", fontSize: { xs: 7, sm: 8.8, md: 10, lg: 10.8 } }}>
                                        {r.base_value}
                                      </Typography>
                                      <Typography sx={{ textAlign: "center", color: palette.main, fontWeight: 800, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", fontSize: { xs: 7.2, sm: 9, md: 10.2, lg: 11 } }}>
                                        {r.current_value}
                                      </Typography>
                                      <Box sx={{ pl: 1, display: "flex", alignItems: "center", gap: 0.65 }}>
                                        <Box sx={{ width: `${barPct}%`, height: { xs: 7, sm: 9.5, md: 11.5, lg: 13.5 }, borderRadius: "2.5px", bgcolor: r.bar_color || palette.bar, flexShrink: 0 }} />
                                        <Typography sx={{ color: "#1E293B", fontWeight: 800, whiteSpace: "nowrap", fontSize: { xs: 6.8, sm: 8.2, md: 9.4, lg: 10.2 } }}>
                                          {r.growth_label}
                                        </Typography>
                                        {r.growth_pct_label && (
                                          <Typography sx={{ color: r.is_negative ? "#B91C1C" : "#64748B", fontWeight: 600, whiteSpace: "nowrap", fontSize: { xs: 6.2, sm: 7.4, md: 8.4, lg: 9 } }}>
                                            {r.growth_pct_label}
                                          </Typography>
                                        )}
                                      </Box>
                                    </Box>
                                  );
                                })}
                              </Box>
                            </Box>
                          );
                        })}
                      </Box>
                    </Box>
                  </Box>
                )}

                {/* SLIDE 5 CONTENT: ER CAPACITY (activeSlide === 4) */}
                {activeSlide === 4 && slide3Data && (
                  <Box sx={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "29% minmax(0, 1fr)", columnGap: "2.0%" }}>
                    {/* Left: ER Generation Map (shifted from Slide 2) */}
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: 0, p: 0.25 }}>
                      <Box component="img" src={map2Src} alt="Eastern Region Generation Map" sx={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                    </Box>

                    {/* Right: Table Top + 2 Doughnut/Pie Charts Bottom */}
                    <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "2.2%", minHeight: 0 }}>
                      {/* Top Table */}
                      <Box sx={{ display: "flex", flexDirection: "column", minHeight: 0, flex: "0 0 56%" }}>
                        <Box
                          sx={{
                            display: "grid",
                            gridTemplateColumns: "minmax(0, 2.05fr) minmax(0, 1.15fr) minmax(0, 1.2fr) minmax(0, 2.15fr)",
                            alignItems: "end",
                            pb: "0.5%",
                            borderBottom: "1px solid #CBD5E1",
                            flexShrink: 0,
                          }}
                        >
                          <Typography sx={{ pl: 0.75, fontWeight: 700, color: "#64748B", fontSize: { xs: 6.8, sm: 8.2, md: 9, lg: 9.8 } }}>
                            Category / Sector
                          </Typography>
                          <Typography sx={{ textAlign: "center", fontWeight: 700, color: "#64748B", fontSize: { xs: 6.5, sm: 7.8, md: 8.6, lg: 9.2 } }}>
                            {slide3Data.base_fy_label}
                          </Typography>
                          <Typography sx={{ textAlign: "center", fontWeight: 800, color: "#133B5C", fontSize: { xs: 6.5, sm: 7.8, md: 8.6, lg: 9.2 } }}>
                            {slide3Data.current_fy_label}
                          </Typography>
                          <Typography sx={{ pl: 0.75, fontWeight: 700, color: "#64748B", fontSize: { xs: 6.8, sm: 8.2, md: 9, lg: 9.8 } }}>
                            {slide3Data.growth_label || "Growth (× / %)"}
                          </Typography>
                        </Box>

                        <Box sx={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                          {(slide3Data.rows || []).map((r, rIdx) => {
                            const isEmph = Boolean(r.is_subtotal || r.is_grand_total);
                            const rowBg = isEmph ? r.highlight_color || "#E6F5F2" : r.alt_bg ? "#F8FAFC" : "transparent";
                            const maxR = Math.max(2.0, ...(slide3Data.rows || []).map((x) => Number(x.growth_ratio) || 0));
                            const barPct = Math.min(54, Math.max(10, ((Number(r.growth_ratio) || 0) / maxR) * 54));

                            return (
                              <Box
                                key={r.id || rIdx}
                                sx={{
                                  flex: 1,
                                  minHeight: 0,
                                  display: "grid",
                                  gridTemplateColumns: "minmax(0, 2.05fr) minmax(0, 1.15fr) minmax(0, 1.2fr) minmax(0, 2.15fr)",
                                  alignItems: "center",
                                  px: 0.75,
                                  bgcolor: rowBg,
                                  borderBottom: rIdx < slide3Data.rows.length - 1 ? "1px solid #E2E8F0" : "none",
                                }}
                              >
                                <Typography sx={{ color: isEmph ? "#133B5C" : "#1F3A4D", fontWeight: isEmph ? 800 : 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontSize: { xs: 6.6, sm: 8, md: 9, lg: 9.8 } }}>
                                  {r.label}
                                </Typography>
                                <Typography sx={{ textAlign: "center", color: "#64748B", fontWeight: isEmph ? 700 : 500, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", fontSize: { xs: 6.6, sm: 8, md: 9, lg: 9.6 } }}>
                                  {r.base_value}
                                </Typography>
                                <Typography sx={{ textAlign: "center", color: r.bar_color || "#133B5C", fontWeight: 800, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", fontSize: { xs: 6.8, sm: 8.2, md: 9.2, lg: 9.8 } }}>
                                  {r.current_value}
                                </Typography>
                                <Box sx={{ pl: 0.75, display: "flex", alignItems: "center", gap: 0.5 }}>
                                  <Box sx={{ width: `${barPct}%`, height: { xs: 6.5, sm: 8.5, md: 10.5, lg: 12 }, borderRadius: "2.5px", bgcolor: r.bar_color || "#0E8A7D", flexShrink: 0 }} />
                                  <Typography sx={{ color: "#1E293B", fontWeight: 800, whiteSpace: "nowrap", fontSize: { xs: 6.4, sm: 7.6, md: 8.6, lg: 9.4 } }}>
                                    {r.growth_label}
                                  </Typography>
                                  {r.growth_pct_label && (
                                    <Typography sx={{ color: r.is_negative ? "#B91C1C" : "#64748B", fontWeight: 600, whiteSpace: "nowrap", fontSize: { xs: 6, sm: 7, md: 7.8, lg: 8.4 } }}>
                                      {r.growth_pct_label}
                                    </Typography>
                                  )}
                                </Box>
                              </Box>
                            );
                          })}
                        </Box>
                      </Box>

                      {/* Bottom Two Doughnut / Pie Charts (Fixed vibrant slice colors!) */}
                      <Box sx={{ flex: "1 1 40%", minHeight: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.0%" }}>
                        {[
                          { title: slide3Data.category_pie_title, data: (slide3Data.category_pie || []).map((d) => ({ ...d, fill: d.color })) },
                          { title: slide3Data.sector_pie_title, data: (slide3Data.sector_pie || []).map((d) => ({ ...d, fill: d.color })) },
                        ].map((chartCfg) => {
                          const total = chartCfg.data.reduce((s, d) => s + (Number(d.value) || 0), 0) || 1;
                          return (
                            <Box
                              key={chartCfg.title}
                              sx={{
                                borderRadius: "6px",
                                border: "1px solid #E2E8F0",
                                bgcolor: "#F8FAFC",
                                px: 1,
                                py: 0.6,
                                display: "flex",
                                flexDirection: "column",
                                minHeight: 0,
                              }}
                            >
                              <Typography sx={{ textAlign: "center", fontWeight: 800, color: "#133B5C", fontSize: { xs: 7, sm: 8.4, md: 9.5, lg: 10.2 }, mb: 0.2, flexShrink: 0 }}>
                                {chartCfg.title}
                              </Typography>
                              <Box sx={{ flex: 1, minHeight: 0, width: "100%" }}>
                                <ResponsiveContainer width="100%" height="100%">
                                  <PieChart>
                                    <Pie
                                      data={chartCfg.data}
                                      dataKey="value"
                                      nameKey="name"
                                      cx="36%"
                                      cy="50%"
                                      innerRadius="40%"
                                      outerRadius="80%"
                                      paddingAngle={2}
                                      label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                                      labelLine={false}
                                    >
                                      {chartCfg.data.map((entry, idx) => (
                                        <Cell key={entry.name || idx} fill={entry.color || "#1D70B8"} stroke="#FFFFFF" strokeWidth={1.5} />
                                      ))}
                                    </Pie>
                                    <ReTooltip formatter={(v) => [`${Number(v).toLocaleString()} MW (${((v / total) * 100).toFixed(1)}%)`, "Capacity"]} />
                                    <Legend
                                      layout="vertical"
                                      align="right"
                                      verticalAlign="middle"
                                      wrapperStyle={{ fontSize: 9.5, fontWeight: 700, lineHeight: "17px" }}
                                      formatter={(value, entry) => `${value}: ${Number(entry.payload.value).toLocaleString()} MW`}
                                    />
                                  </PieChart>
                                </ResponsiveContainer>
                              </Box>
                            </Box>
                          );
                        })}
                      </Box>
                    </Box>
                  </Box>
                )}

                {/* SLIDE 6 CONTENT: CROSS-BORDER (activeSlide === 5) */}
                {activeSlide === 5 && slide4Data && (
                  <Box sx={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "35% minmax(0, 1fr)", columnGap: "2.2%" }}>
                    {/* Left: Colorful Neighbouring Countries Map Card */}
                    <Box
                      sx={{
                        borderRadius: "8px",
                        border: "1px solid #E2E8F0",
                        bgcolor: "#FFFFFF",
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column",
                        minHeight: 0,
                      }}
                    >
                      <Box sx={{ bgcolor: "#0A2540", py: "2.4%", px: 1.5, textAlign: "center", flexShrink: 0 }}>
                        <Typography sx={{ color: "#FFFFFF", fontWeight: 700, fontSize: { xs: 8, sm: 9.8, md: 11, lg: 12 } }}>
                          {slide4Data.map_card_title || "Eastern Region and neighbouring countries"}
                        </Typography>
                      </Box>
                      <Box sx={{ flex: 1, minHeight: 0, display: "flex", alignItems: "center", justifyContent: "center", p: 1 }}>
                        <Box
                          component="img"
                          src={`${API_BASE}/ppt/cross-border/default-map`}
                          alt="ER Cross-Border Map"
                          sx={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                        />
                      </Box>
                    </Box>

                    {/* Right: KPI Strip + Expanded Quarterly Schedule Chart + Tripartite Agreement */}
                    <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "2.4%", minHeight: 0 }}>
                      {/* KPI Cards */}
                      <Box sx={{ borderRadius: "8px", border: "1px solid #E2E8F0", bgcolor: "#FFFFFF", p: 1.1, flexShrink: 0 }}>
                        <Typography sx={{ fontWeight: 800, color: "#133B5C", fontSize: { xs: 7, sm: 8.2, md: 9.2, lg: 10 }, letterSpacing: "0.04em", mb: 0.7 }}>
                          {slide4Data.kpi_section_title || "NET CROSS-BORDER EXCHANGE"}
                        </Typography>
                        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1.2 }}>
                          {(slide4Data.kpis || []).map((k) => (
                            <Box
                              key={k.country}
                              sx={{
                                borderRadius: "6px",
                                bgcolor: "#F1F5F9",
                                border: "1px solid #E2E8F0",
                                borderLeft: `4px solid ${k.color || "#1D70B8"}`,
                                px: 1.2,
                                py: 0.7,
                              }}
                            >
                              <Typography sx={{ fontSize: { xs: 6.5, sm: 7.5, md: 8.2, lg: 8.8 }, fontWeight: 700, color: "#64748B" }}>
                                {k.country}
                              </Typography>
                              <Box sx={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", mt: 0.2 }}>
                                <Typography sx={{ fontWeight: 800, color: "#133B5C", fontSize: { xs: 9.5, sm: 12, md: 14, lg: 16 }, fontVariantNumeric: "tabular-nums" }}>
                                  {k.value_label}
                                </Typography>
                                <Typography sx={{ fontWeight: 800, color: k.color || "#1D70B8", fontSize: { xs: 6, sm: 7, md: 7.8, lg: 8.4 } }}>
                                  {k.direction}
                                </Typography>
                              </Box>
                            </Box>
                          ))}
                        </Box>
                      </Box>

                      {/* Main Expanded Quarterly Grouped Bar Chart */}
                      <Box sx={{ flex: 1, minHeight: 0, borderRadius: "8px", border: "1px solid #E2E8F0", bgcolor: "#FFFFFF", p: 1, display: "flex", flexDirection: "column" }}>
                        <Typography sx={{ textAlign: "center", fontWeight: 800, color: "#133B5C", fontSize: { xs: 7.2, sm: 8.4, md: 9.5, lg: 10.4 }, mb: 0.3, flexShrink: 0 }}>
                          {slide4Data.chart_title || "CROSS-BORDER SCHEDULE PROFILE WITH EASTERN REGION"}
                        </Typography>
                        <Box sx={{ flex: 1, minHeight: 0, width: "100%" }}>
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={slide4Data.quarterly || []} margin={{ top: 6, right: 10, left: -6, bottom: 0 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                              <XAxis dataKey="quarter" tick={{ fontSize: 9, fill: "#334155", fontWeight: 700 }} />
                              <YAxis tick={{ fontSize: 8.2, fill: "#475569" }} tickFormatter={(v) => `${Math.round(v)}`} />
                              <ReferenceLine y={0} stroke="#64748B" strokeWidth={1} />
                              <ReTooltip formatter={(v) => [`${Number(v).toLocaleString()} MU`, ""]} />
                              <Legend wrapperStyle={{ fontSize: 8.5, fontWeight: 700, paddingTop: 2 }} />
                              <Bar dataKey="nepal_inj" name="Nepal Inj (+)" fill="#F59E0B" radius={[2, 2, 0, 0]} />
                              <Bar dataKey="nepal_drawl" name="Nepal Drawl (-)" fill="#B45309" radius={[0, 0, 2, 2]} />
                              <Bar dataKey="bhutan_inj" name="Bhutan Inj (+)" fill="#10B981" radius={[2, 2, 0, 0]} />
                              <Bar dataKey="bhutan_drawl" name="Bhutan Drawl (-)" fill="#047857" radius={[0, 0, 2, 2]} />
                              <Bar dataKey="bd_drawl" name="Bangladesh Export (-)" fill="#2563EB" radius={[0, 0, 2, 2]} />
                            </BarChart>
                          </ResponsiveContainer>
                        </Box>
                      </Box>

                      {/* Bottom Full-Width Tripartite Agreement Card */}
                      <Box sx={{ borderRadius: "8px", border: "1px solid #E2E8F0", bgcolor: "#F8FAFC", overflow: "hidden", flexShrink: 0 }}>
                        <Box sx={{ bgcolor: "#0E8A7D", px: 1.8, py: 0.55 }}>
                          <Typography sx={{ color: "#FFFFFF", fontWeight: 800, fontSize: { xs: 8, sm: 9.5, md: 10.5, lg: 11.5 } }}>
                            {slide4Data.agreement_title || "Tripartite agreement"}
                          </Typography>
                        </Box>
                        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, px: 1.8, py: 1 }}>
                          <Box sx={{ borderLeft: "3px solid #0E8A7D", pl: 1.2 }}>
                            <Typography sx={{ color: "#1F3A4D", fontSize: { xs: 6.8, sm: 8, md: 9, lg: 9.8 }, lineHeight: 1.35 }}>
                              {slide4Data.agreement_line_1}
                            </Typography>
                          </Box>
                          <Box sx={{ borderLeft: "3px solid #1D70B8", pl: 1.2 }}>
                            <Typography sx={{ color: "#1F3A4D", fontSize: { xs: 6.8, sm: 8, md: 9, lg: 9.8 }, lineHeight: 1.35 }}>
                              {slide4Data.agreement_line_2}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                )}

                {/* SLIDE 7 CONTENT: FREQUENCY SCATTER (activeSlide === 6) */}
                {activeSlide === 6 && slide5Data && (
                  <Box sx={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "2.6%" }}>
                    {/* Top 4 KPI Summary Cards */}
                    <Box sx={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1.5, flexShrink: 0 }}>
                      {(slide5Data.kpis || []).map((k) => (
                        <Box
                          key={k.label}
                          sx={{
                            borderRadius: "8px",
                            bgcolor: "#F8FAFC",
                            border: "1px solid #E2E8F0",
                            borderLeft: `4px solid ${k.color || "#1D70B8"}`,
                            px: 1.4,
                            py: 0.9,
                          }}
                        >
                          <Typography sx={{ fontSize: { xs: 6.5, sm: 7.4, md: 8.2, lg: 8.8 }, fontWeight: 700, color: "#64748B", letterSpacing: "0.04em" }}>
                            {k.label}
                          </Typography>
                          <Typography sx={{ fontWeight: 800, color: "#133B5C", fontSize: { xs: 10, sm: 13, md: 15.5, lg: 18 }, lineHeight: 1.2, mt: 0.25, fontVariantNumeric: "tabular-nums" }}>
                            {k.value}
                          </Typography>
                          <Typography sx={{ fontSize: { xs: 6.5, sm: 7.5, md: 8.2, lg: 8.8 }, fontWeight: 700, color: k.color || "#1D70B8", mt: 0.2 }}>
                            {k.sub}
                          </Typography>
                        </Box>
                      ))}
                    </Box>

                    {/* Main Full-Width Historical Frequency Chart (Daily Scatter or Monthly/Yearly Line) */}
                    <Box sx={{ flex: 1, minHeight: 0, borderRadius: "8px", border: "1px solid #E2E8F0", bgcolor: "#FFFFFF", p: 1.25, display: "flex", flexDirection: "column" }}>
                      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 0.4, flexShrink: 0, gap: 1 }}>
                        <Typography sx={{ fontWeight: 800, color: "#133B5C", fontSize: { xs: 7.5, sm: 9, md: 10.2, lg: 11.2 }, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {slide5Data.chart_title || "DAILY FREQUENCY MAX / AVG / MIN SCATTER (2011–2026)"}
                        </Typography>
                        <Stack direction="row" spacing={0.6} sx={{ flexShrink: 0 }}>
                          {[
                            { key: "max_freq", label: "Max", color: "#E86A24" },
                            { key: "avg_freq", label: "Avg", color: "#0E8A7D" },
                            { key: "min_freq", label: "Min", color: "#1D70B8" },
                          ].map((s) => {
                            const on = Boolean(freqVisible[s.key]);
                            return (
                              <Chip
                                key={s.key}
                                label={s.label}
                                size="small"
                                onClick={() => setFreqVisible((prev) => ({ ...prev, [s.key]: !prev[s.key] }))}
                                sx={{
                                  height: 20,
                                  fontSize: 9.5,
                                  fontWeight: 800,
                                  cursor: "pointer",
                                  bgcolor: on ? s.color : "#F1F5F9",
                                  color: on ? "#FFFFFF" : "#64748B",
                                  border: `1px solid ${on ? s.color : "#CBD5E1"}`,
                                  "&:hover": { opacity: 0.9 },
                                }}
                              />
                            );
                          })}
                        </Stack>
                      </Stack>
                      <Box sx={{ flex: 1, minHeight: 0, width: "100%" }}>
                        <ResponsiveContainer width="100%" height="100%">
                          {(slidePeriods[6]?.granularity || "daily") === "daily" ? (
                            <ScatterChart margin={{ top: 8, right: 16, left: -2, bottom: 2 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                              <XAxis
                                type="number"
                                dataKey="x"
                                name="Year"
                                domain={[
                                  Math.floor((slide5Data.series?.[0]?.x) || 2011),
                                  Math.ceil((slide5Data.series?.[slide5Data.series.length - 1]?.x) || 2027),
                                ]}
                                tickCount={17}
                                tickFormatter={(v) => String(Math.round(v))}
                                tick={{ fontSize: 8.5, fill: "#475569", fontWeight: 600 }}
                              />
                              <YAxis
                                type="number"
                                domain={[48.5, 51.5]}
                                tick={{ fontSize: 8.5, fill: "#475569" }}
                                tickFormatter={(v) => Number(v).toFixed(2)}
                                label={{ value: "Hz", angle: -90, position: "insideLeft", offset: 10, style: { fontSize: 9, fontWeight: 700, fill: "#133B5C" } }}
                              />
                              <ZAxis range={[6, 6]} />
                              <ReferenceLine y={50.05} stroke="#D97706" strokeDasharray="4 4" strokeWidth={1} />
                              <ReferenceLine y={49.90} stroke="#DC2626" strokeDasharray="4 4" strokeWidth={1} />
                              <ReTooltip
                                cursor={{ strokeDasharray: "3 3" }}
                                content={({ active, payload }) => {
                                  if (!active || !payload?.length) return null;
                                  const row = payload[0]?.payload;
                                  if (!row) return null;
                                  return (
                                    <Box sx={{ bgcolor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 1.5, p: 1, boxShadow: "0 4px 12px rgba(15,23,42,0.12)" }}>
                                      <Typography sx={{ fontSize: 11, fontWeight: 800, color: "#133B5C", mb: 0.3 }}>{row.label}</Typography>
                                      {freqVisible.max_freq && row.max_freq != null && <Typography sx={{ fontSize: 10.5, color: "#E86A24", fontWeight: 700 }}>Max: {Number(row.max_freq).toFixed(2)} Hz</Typography>}
                                      {freqVisible.avg_freq && row.avg_freq != null && <Typography sx={{ fontSize: 10.5, color: "#0E8A7D", fontWeight: 700 }}>Avg: {Number(row.avg_freq).toFixed(3)} Hz</Typography>}
                                      {freqVisible.min_freq && row.min_freq != null && <Typography sx={{ fontSize: 10.5, color: "#1D70B8", fontWeight: 700 }}>Min: {Number(row.min_freq).toFixed(2)} Hz</Typography>}
                                    </Box>
                                  );
                                }}
                              />
                              <Legend wrapperStyle={{ fontSize: 10, fontWeight: 700, paddingTop: 2 }} />
                              {freqVisible.max_freq && (
                                <Scatter name="Max Freq (Hz)" data={(slide5Data.series || []).filter((p) => p.max_freq != null)} dataKey="max_freq" fill="#E86A24" isAnimationActive={false} />
                              )}
                              {freqVisible.avg_freq && (
                                <Scatter name="Avg Freq (Hz)" data={(slide5Data.series || []).filter((p) => p.avg_freq != null)} dataKey="avg_freq" fill="#0E8A7D" isAnimationActive={false} />
                              )}
                              {freqVisible.min_freq && (
                                <Scatter name="Min Freq (Hz)" data={(slide5Data.series || []).filter((p) => p.min_freq != null)} dataKey="min_freq" fill="#1D70B8" isAnimationActive={false} />
                              )}
                            </ScatterChart>
                          ) : (
                            <LineChart data={slide5Data.series || []} margin={{ top: 8, right: 16, left: -2, bottom: 2 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                              <XAxis
                                dataKey="label"
                                tick={{ fontSize: 8.5, fill: "#475569", fontWeight: 600 }}
                                interval={(slide5Data.series || []).length > 36 ? Math.floor((slide5Data.series || []).length / 14) : 0}
                              />
                              <YAxis
                                domain={["auto", "auto"]}
                                tick={{ fontSize: 8.5, fill: "#475569" }}
                                tickFormatter={(v) => Number(v).toFixed(2)}
                                label={{ value: "Hz", angle: -90, position: "insideLeft", offset: 10, style: { fontSize: 9, fontWeight: 700, fill: "#133B5C" } }}
                              />
                              <ReferenceLine y={50.05} stroke="#D97706" strokeDasharray="4 4" strokeWidth={1} />
                              <ReferenceLine y={49.90} stroke="#DC2626" strokeDasharray="4 4" strokeWidth={1} />
                              <ReTooltip formatter={(v) => [`${Number(v).toFixed(2)} Hz`, ""]} />
                              <Legend wrapperStyle={{ fontSize: 10, fontWeight: 700, paddingTop: 2 }} />
                              {freqVisible.max_freq && <Line type="monotone" dataKey="max_freq" name="Max Freq (Hz)" stroke="#E86A24" strokeWidth={1.9} dot={false} connectNulls />}
                              {freqVisible.avg_freq && <Line type="monotone" dataKey="avg_freq" name="Avg Freq (Hz)" stroke="#0E8A7D" strokeWidth={2.2} dot={false} connectNulls />}
                              {freqVisible.min_freq && <Line type="monotone" dataKey="min_freq" name="Min Freq (Hz)" stroke="#1D70B8" strokeWidth={1.9} dot={false} connectNulls />}
                            </LineChart>
                          )}
                        </ResponsiveContainer>
                      </Box>
                    </Box>
                  </Box>
                )}

                {/* SLIDE 8 CONTENT: ER STATES 3×2 (activeSlide === 7) */}
                {activeSlide === 7 && slide6Data && (
                  <Box
                    sx={{
                      flex: 1,
                      minHeight: 0,
                      display: "grid",
                      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                      gridTemplateRows: "repeat(2, minmax(0, 1fr))",
                      gap: "2.2%",
                    }}
                  >
                    {(slide6Data.states || []).slice(0, 6).map((st) => {
                      const sRows = st.series || [];
                      const maxMw = Math.max(0, ...sRows.map((p) => Number(p.max_demand_mw || 0)));
                      // Show in GW ONLY when peak crosses 10,000 MW; otherwise keep MW
                      const useGw = maxMw > 10000;
                      const unitLabel = useGw ? "GW" : "MW";
                      const gVals = sRows.map((p) => Number(p.growth_pct || 0));
                      const minG = gVals.length ? Math.min(...gVals) : 0;
                      const maxG = gVals.length ? Math.max(...gVals) : 10;
                      const spanG = Math.max(12, maxG - minG);
                      const secMin = Math.floor((minG - spanG * 0.45) / 5) * 5;
                      const secMax = (Math.floor((maxG + spanG * 0.95) / 5) + 1) * 5;
                      return (
                      <Box
                        key={st.key}
                        sx={{
                          borderRadius: "6px",
                          border: "1px solid #E2E8F0",
                          borderTop: `4px solid ${st.color || "#1D70B8"}`,
                          bgcolor: "#F8FAFC",
                          p: 0.85,
                          display: "flex",
                          flexDirection: "column",
                          minHeight: 0,
                        }}
                      >
                        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 0.2, flexShrink: 0, gap: 0.5 }}>
                          <Typography sx={{ fontWeight: 800, color: "#133B5C", fontSize: { xs: 8, sm: 9.5, md: 10.6, lg: 11.4 }, whiteSpace: "nowrap" }}>
                            {st.name} <Box component="span" sx={{ fontWeight: 700, color: "#64748B", fontSize: "0.85em" }}>({unitLabel})</Box>
                          </Typography>
                          <Typography
                            sx={{
                              fontWeight: 800,
                              color: st.color || "#1D70B8",
                              fontSize: { xs: 6.8, sm: 7.8, md: 8.6, lg: 9.2 },
                              fontVariantNumeric: "tabular-nums",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {useGw
                              ? `${(Number(st.latest_mw || 0) / 1000).toFixed(2)} GW`
                              : `${Number(st.latest_mw || 0).toLocaleString()} MW`}{" "}
                            ({Number(st.latest_growth_pct || 0) >= 0 ? "+" : ""}
                            {Number(st.latest_growth_pct || 0).toFixed(1)}%)
                          </Typography>
                        </Stack>
                        <Box sx={{ flex: 1, minHeight: 0, width: "100%" }}>
                          <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={sRows} margin={{ top: 10, right: 4, left: 2, bottom: 4 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                              <XAxis
                                dataKey="fy"
                                axisLine={{ stroke: "#CBD5E1" }}
                                tickLine={false}
                                interval={0}
                                height={32}
                                tick={({ x, y, payload, index }) => {
                                  const pt = sRows[index] || {};
                                  const showYoy = pt.has_yoy !== false && !(pt.has_yoy == null && Number(pt.growth_pct) === 0);
                                  const g = Number(pt.growth_pct || 0);
                                  const gColor = g >= 0 ? "#059669" : "#DC2626";
                                  return (
                                    <g transform={`translate(${x},${y})`}>
                                      <text x={0} y={11} textAnchor="middle" fill="#1E293B" fontSize={7.4} fontWeight={700}>
                                        {payload.value}
                                      </text>
                                      <text x={0} y={23} textAnchor="middle" fill={showYoy ? gColor : "#94A3B8"} fontSize={6.8} fontWeight={800}>
                                        {showYoy ? `${g >= 0 ? "+" : ""}${g.toFixed(1)}%` : "—"}
                                      </text>
                                    </g>
                                  );
                                }}
                              />
                              <YAxis
                                yAxisId="mw"
                                width={useGw ? 24 : 34}
                                tick={{ fontSize: 6.8, fill: st.color || "#1D70B8", fontWeight: 700 }}
                                axisLine={{ stroke: "#CBD5E1" }}
                                tickLine={false}
                                domain={[0, (max) => Math.ceil((max || 100) * 1.18)]}
                                tickFormatter={(v) => (useGw ? `${(v / 1000).toFixed(0)}` : `${Math.round(v).toLocaleString()}`)}
                              />
                              <YAxis
                                yAxisId="pct"
                                orientation="right"
                                width={28}
                                tick={{ fontSize: 6.8, fill: "#475569", fontWeight: 700 }}
                                axisLine={{ stroke: "#CBD5E1" }}
                                tickLine={false}
                                domain={[secMin, secMax]}
                                tickFormatter={(v) => `${Math.round(v)}%`}
                              />
                              <ReTooltip
                                formatter={(value, name) =>
                                  name === "Max Demand"
                                    ? [
                                        useGw
                                          ? `${(Number(value) / 1000).toFixed(2)} GW (${Number(value).toLocaleString()} MW)`
                                          : `${Number(value).toLocaleString()} MW`,
                                        name,
                                      ]
                                    : [`${Number(value) >= 0 ? "+" : ""}${Number(value).toFixed(1)}%`, name]
                                }
                              />
                              <Bar
                                yAxisId="mw"
                                dataKey="max_demand_mw"
                                name="Max Demand"
                                fill={st.color || "#1D70B8"}
                                radius={[3, 3, 0, 0]}
                                maxBarSize={28}
                                isAnimationActive={false}
                              >
                                <LabelList
                                  dataKey="max_demand_mw"
                                  position="insideTop"
                                  offset={4}
                                  formatter={(v) => {
                                    const n = Number(v || 0);
                                    return useGw ? (n / 1000).toFixed(1) : `${Math.round(n)}`;
                                  }}
                                  style={{ fill: "#FFFFFF", fontSize: useGw ? 7.6 : 6.4, fontWeight: 800 }}
                                />
                              </Bar>
                              <Line
                                yAxisId="pct"
                                type="monotone"
                                dataKey="growth_pct"
                                name="YoY Growth (%)"
                                stroke="#0F172A"
                                strokeWidth={1.45}
                                strokeOpacity={0.85}
                                dot={{ r: 2.3, fill: "#0F172A", stroke: "#FFFFFF", strokeWidth: 0.8 }}
                                activeDot={{ r: 3.8 }}
                                isAnimationActive={false}
                              >
                                <LabelList
                                  dataKey="growth_pct"
                                  position="top"
                                  offset={6}
                                  content={({ x, y, value, index }) => {
                                    const pt = sRows[index] || {};
                                    if (pt.has_yoy === false) return null;
                                    const g = Number(value ?? 0);
                                    if (pt.has_yoy == null && g === 0) return null;
                                    const lbl = `${g >= 0 ? "+" : ""}${g.toFixed(1)}%`;
                                    const clr = g >= 0 ? "#047857" : "#DC2626";
                                    return (
                                      <text
                                        x={x}
                                        y={y - 6}
                                        textAnchor="middle"
                                        fill={clr}
                                        fontSize={6.8}
                                        fontWeight={800}
                                        style={{
                                          paintOrder: "stroke",
                                          stroke: "#FFFFFF",
                                          strokeWidth: 3,
                                          strokeLinejoin: "round",
                                        }}
                                      >
                                        {lbl}
                                      </text>
                                    );
                                  }}
                                />
                              </Line>
                            </ComposedChart>
                          </ResponsiveContainer>
                        </Box>
                      </Box>
                      );
                    })}
                  </Box>
                )}

                {/* SLIDE 2 CONTENT: ALL-INDIA MAX DEMAND ONLY (RIGHT HALF BLANK) */}
                {activeSlide === 1 && slideAiDemandData && (() => {
                  const demRows = slideAiDemandData.demand_series || [];
                  const gVals = demRows.map((p) => Number(p.growth_pct || 0));
                  const minG = gVals.length ? Math.min(...gVals) : 0;
                  const maxG = gVals.length ? Math.max(...gVals) : 10;
                  const spanG = Math.max(10, maxG - minG);
                  const secMin = Math.floor((minG - spanG * 0.45) / 5) * 5;
                  const secMax = (Math.floor((maxG + spanG * 0.90) / 5) + 1) * 5;

                  return (
                    <Box sx={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.4%" }}>
                      <Box
                        sx={{
                          borderRadius: "8px",
                          border: "1px solid #E2E8F0",
                          borderTop: "4px solid #00B050",
                          bgcolor: "#FFFFFF",
                          p: 1.25,
                          display: "flex",
                          flexDirection: "column",
                          minHeight: 0,
                        }}
                      >
                        <Typography sx={{ textAlign: "center", fontWeight: 800, color: "#133B5C", fontSize: { xs: 8, sm: 9.8, md: 11, lg: 12 }, mb: 0.6, flexShrink: 0 }}>
                          {slideAiDemandData.demand_chart_title || "ALL INDIA MAXIMUM DEMAND MET (GW) & YoY GROWTH (%)"}
                        </Typography>
                        <Box sx={{ flex: 1, minHeight: 0, width: "100%" }}>
                          <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={demRows} margin={{ top: 14, right: 8, left: 0, bottom: 2 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                              <XAxis dataKey="label" tick={{ fontSize: 9, fill: "#1E293B", fontWeight: 700 }} axisLine={{ stroke: "#CBD5E1" }} tickLine={false} />
                              <YAxis
                                yAxisId="gw"
                                width={34}
                                tick={{ fontSize: 8.5, fill: "#00B050", fontWeight: 700 }}
                                axisLine={{ stroke: "#CBD5E1" }}
                                tickLine={false}
                                domain={[0, (max) => Math.ceil((max || 100) * 1.18)]}
                                tickFormatter={(v) => `${Math.round(v)}`}
                              />
                              <YAxis
                                yAxisId="pct"
                                orientation="right"
                                width={34}
                                tick={{ fontSize: 8.5, fill: "#475569", fontWeight: 700 }}
                                axisLine={{ stroke: "#CBD5E1" }}
                                tickLine={false}
                                domain={[secMin, secMax]}
                                tickFormatter={(v) => `${Math.round(v)}%`}
                              />
                              <ReTooltip
                                formatter={(value, name) =>
                                  name === "Max Demand (GW)"
                                    ? [`${Number(value).toFixed(1)} GW`, name]
                                    : [`${Number(value) >= 0 ? "+" : ""}${Number(value).toFixed(1)}%`, name]
                                }
                              />
                              <Bar yAxisId="gw" dataKey="max_demand_gw" name="Max Demand (GW)" radius={[3, 3, 0, 0]} maxBarSize={36} isAnimationActive={false}>
                                {demRows.map((entry, idx) => (
                                  <Cell key={entry.year || idx} fill={entry.is_partial ? "#92D050" : "#00B050"} />
                                ))}
                                <LabelList
                                  dataKey="max_demand_gw"
                                  position="insideTop"
                                  offset={6}
                                  formatter={(v) => `${Number(v || 0).toFixed(0)}`}
                                  style={{ fill: "#FFFFFF", fontSize: 9, fontWeight: 800 }}
                                />
                              </Bar>
                              <Line
                                yAxisId="pct"
                                type="monotone"
                                dataKey="growth_pct"
                                name="YoY Growth (%)"
                                stroke="#0F172A"
                                strokeWidth={1.8}
                                dot={{ r: 3, fill: "#0F172A", stroke: "#FFFFFF", strokeWidth: 1 }}
                                isAnimationActive={false}
                              >
                                <LabelList
                                  dataKey="growth_pct"
                                  content={({ x, y, value, index }) => {
                                    const pt = demRows[index] || {};
                                    if (pt.has_yoy === false) return null;
                                    const g = Number(value ?? 0);
                                    const clr = g >= 0 ? "#047857" : "#DC2626";
                                    return (
                                      <text
                                        x={x}
                                        y={y - 7}
                                        textAnchor="middle"
                                        fill={clr}
                                        fontSize={8.2}
                                        fontWeight={800}
                                        style={{ paintOrder: "stroke", stroke: "#FFFFFF", strokeWidth: 3, strokeLinejoin: "round" }}
                                      >
                                        {`${g >= 0 ? "+" : ""}${g.toFixed(1)}%`}
                                      </text>
                                    );
                                  }}
                                />
                              </Line>
                            </ComposedChart>
                          </ResponsiveContainer>
                        </Box>
                      </Box>
                      {/* Right half: All-India 24-Hr Diurnal Demand Curve (GW) */}
                      <Box
                        sx={{
                          borderRadius: "8px",
                          border: "1px solid #E2E8F0",
                          borderTop: "4px solid #1D70B8",
                          bgcolor: "#FFFFFF",
                          p: 1.25,
                          display: "flex",
                          flexDirection: "column",
                          minHeight: 0,
                        }}
                      >
                        <Typography sx={{ textAlign: "center", fontWeight: 800, color: "#133B5C", fontSize: { xs: 8, sm: 9.6, md: 10.6, lg: 11.4 }, mb: 0.4, flexShrink: 0 }}>
                          {slideAiDemandData.diurnal_chart_title || "DIURNAL DEMAND CURVE (GW)"}
                        </Typography>
                        <Box sx={{ flex: 1, minHeight: 0, width: "100%" }}>
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={slideAiDemandData.diurnal_rows || []} margin={{ top: 8, right: 12, left: 0, bottom: 2 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                              <XAxis
                                dataKey="time"
                                interval={7}
                                tick={{ fontSize: 8.2, fill: "#334155", fontWeight: 700 }}
                                axisLine={{ stroke: "#CBD5E1" }}
                                tickLine={false}
                              />
                              <YAxis
                                width={34}
                                tick={{ fontSize: 8.5, fill: "#133B5C", fontWeight: 700 }}
                                axisLine={{ stroke: "#CBD5E1" }}
                                tickLine={false}
                                domain={["auto", "auto"]}
                                tickFormatter={(v) => `${Math.round(v)}`}
                              />
                              <Legend verticalAlign="top" wrapperStyle={{ fontSize: 9.5, fontWeight: 700, paddingBottom: 4 }} />
                              <ReTooltip formatter={(v, name) => [`${Number(v).toFixed(1)} GW`, name]} />
                              {(slideAiDemandData.diurnal_meta || []).map((m, i, arr) => (
                                <Line
                                  key={m.year}
                                  type="monotone"
                                  dataKey={`y_${m.year}`}
                                  name={m.label || String(m.year)}
                                  stroke={m.color || "#1D70B8"}
                                  strokeWidth={i === arr.length - 1 ? 2.4 : 1.7}
                                  dot={false}
                                  connectNulls
                                  isAnimationActive={false}
                                />
                              ))}
                            </LineChart>
                          </ResponsiveContainer>
                        </Box>
                      </Box>
                    </Box>
                  );
                })()}

                {/* SLIDE 3 CONTENT: ALL-INDIA RE (IC STACKED + MAX SOLAR/WIND GEN + QUARTERLY BESS) */}
                {activeSlide === 2 && slideAiReData && (
                  <Box sx={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.4%" }}>
                    {/* Left Card: Solar & Wind Installed Capacity (GW) Stacked */}
                    <Box
                      sx={{
                        borderRadius: "8px",
                        border: "1px solid #E2E8F0",
                        borderTop: "4px solid #FCD34D",
                        bgcolor: "#FFFFFF",
                        p: 1.25,
                        display: "flex",
                        flexDirection: "column",
                        minHeight: 0,
                      }}
                    >
                      <Typography sx={{ textAlign: "center", fontWeight: 800, color: "#133B5C", fontSize: { xs: 8, sm: 9.8, md: 11, lg: 11.8 }, mb: 0.4, flexShrink: 0 }}>
                        {slideAiReData.capacity_chart_title || "SOLAR & WIND INSTALLED CAPACITY (GW)"}
                      </Typography>
                      <Box sx={{ flex: 1, minHeight: 0, width: "100%" }}>
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={slideAiReData.capacity_series || []} margin={{ top: 6, right: 12, left: 0, bottom: 2 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                            <XAxis dataKey="label" tick={{ fontSize: 8.8, fill: "#1E293B", fontWeight: 700 }} axisLine={{ stroke: "#CBD5E1" }} tickLine={false} />
                            <YAxis
                              width={34}
                              tick={{ fontSize: 8.5, fill: "#334155", fontWeight: 700 }}
                              axisLine={{ stroke: "#CBD5E1" }}
                              tickLine={false}
                              domain={[0, (max) => Math.ceil((max || 100) * 1.12)]}
                              tickFormatter={(v) => `${Math.round(v)}`}
                            />
                            <Legend verticalAlign="top" wrapperStyle={{ fontSize: 10, fontWeight: 700, paddingBottom: 4 }} />
                            <ReTooltip formatter={(v, name) => [`${Number(v).toFixed(1)} GW`, name]} />
                            <Bar dataKey="solar_gw" stackId="re" name="Solar (GW)" fill="#FCD34D" maxBarSize={38} isAnimationActive={false}>
                              <LabelList dataKey="solar_gw" position="center" formatter={(v) => (Number(v) >= 6 ? `${Math.round(Number(v))}` : "")} style={{ fill: "#0F172A", fontSize: 9, fontWeight: 800 }} />
                            </Bar>
                            <Bar dataKey="wind_gw" stackId="re" name="Wind (GW)" fill="#6EE7B7" radius={[3, 3, 0, 0]} maxBarSize={38} isAnimationActive={false}>
                              <LabelList dataKey="wind_gw" position="center" formatter={(v) => (Number(v) >= 6 ? `${Math.round(Number(v))}` : "")} style={{ fill: "#0F172A", fontSize: 9, fontWeight: 800 }} />
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </Box>
                    </Box>

                    {/* Right Stack: Top = Max Solar & Wind Gen (GW), Bottom = Quarterly Max BESS Despatch (MW) */}
                    <Box sx={{ display: "flex", flexDirection: "column", gap: "3.2%", minHeight: 0 }}>
                      <Box
                        sx={{
                          flex: 1,
                          minHeight: 0,
                          borderRadius: "8px",
                          border: "1px solid #E2E8F0",
                          borderTop: "4px solid #F59E0B",
                          bgcolor: "#FFFFFF",
                          p: 1,
                          display: "flex",
                          flexDirection: "column",
                        }}
                      >
                        <Typography sx={{ textAlign: "center", fontWeight: 800, color: "#133B5C", fontSize: { xs: 7.5, sm: 9, md: 10.2, lg: 10.8 }, mb: 0.25, flexShrink: 0 }}>
                          {slideAiReData.gen_chart_title || "MAX SOLAR & WIND GENERATION (GW)"}
                        </Typography>
                        <Box sx={{ flex: 1, minHeight: 0, width: "100%" }}>
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={slideAiReData.re_gen_series || []} margin={{ top: 14, right: 18, left: 0, bottom: 2 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                              <XAxis dataKey="label" tick={{ fontSize: 9, fill: "#1E293B", fontWeight: 700 }} axisLine={{ stroke: "#CBD5E1" }} tickLine={false} padding={{ left: 24, right: 24 }} />
                              <YAxis width={34} tick={{ fontSize: 8.2, fill: "#334155", fontWeight: 700 }} axisLine={{ stroke: "#CBD5E1" }} tickLine={false} domain={[0, (max) => Math.ceil((max || 20) * 1.25)]} />
                              <Legend verticalAlign="top" wrapperStyle={{ fontSize: 9.5, fontWeight: 700, paddingBottom: 2 }} />
                              <ReTooltip
                                content={({ active, payload }) => {
                                  if (!active || !payload?.length) return null;
                                  const row = payload[0]?.payload || {};
                                  return (
                                    <Box sx={{ bgcolor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 1.5, p: 1, boxShadow: "0 4px 12px rgba(15,23,42,0.12)" }}>
                                      <Typography sx={{ fontSize: 11, fontWeight: 800, color: "#133B5C", mb: 0.3 }}>{row.year}</Typography>
                                      <Typography sx={{ fontSize: 10.5, fontWeight: 700, color: "#B45309" }}>
                                        Solar: {Number(row.max_solar_gw || 0).toFixed(1)} GW ({row.max_solar_date || "—"})
                                      </Typography>
                                      <Typography sx={{ fontSize: 10.5, fontWeight: 700, color: "#047857" }}>
                                        Wind: {Number(row.max_wind_gw || 0).toFixed(1)} GW ({row.max_wind_date || "—"})
                                      </Typography>
                                    </Box>
                                  );
                                }}
                              />
                              <Line type="monotone" dataKey="max_solar_gw" name="Max Solar (GW)" stroke="#F59E0B" strokeWidth={2.5} dot={{ r: 4, fill: "#F59E0B", stroke: "#FFFFFF", strokeWidth: 1.5 }} activeDot={{ r: 6 }} isAnimationActive={false}>
                                <LabelList dataKey="max_solar_gw" position="top" offset={8} formatter={(v) => `${Number(v).toFixed(1)}`} style={{ fill: "#B45309", fontSize: 9, fontWeight: 800 }} />
                              </Line>
                              <Line type="monotone" dataKey="max_wind_gw" name="Max Wind (GW)" stroke="#10B981" strokeWidth={2.5} dot={{ r: 4, fill: "#10B981", stroke: "#FFFFFF", strokeWidth: 1.5 }} activeDot={{ r: 6 }} isAnimationActive={false}>
                                <LabelList dataKey="max_wind_gw" position="top" offset={8} formatter={(v) => `${Number(v).toFixed(1)}`} style={{ fill: "#047857", fontSize: 9, fontWeight: 800 }} />
                              </Line>
                            </LineChart>
                          </ResponsiveContainer>
                        </Box>
                        {(slideAiReData.re_gen_series || []).length > 0 && (() => {
                          const gs = slideAiReData.re_gen_series;
                          const solP = gs.reduce((a, b) => (Number(b.max_solar_gw) > Number(a.max_solar_gw) ? b : a), gs[0]);
                          const wndP = gs.reduce((a, b) => (Number(b.max_wind_gw) > Number(a.max_wind_gw) ? b : a), gs[0]);
                          return (
                            <Typography sx={{ textAlign: "center", fontSize: { xs: 6.5, sm: 7.4, md: 8.2 }, fontWeight: 700, color: "#334155", mt: 0.25, flexShrink: 0 }}>
                              Solar Peak: <Box component="span" sx={{ color: "#B45309" }}>{Number(solP.max_solar_gw).toFixed(1)} GW</Box> ({solP.max_solar_date || "—"}) &nbsp;·&nbsp; Wind Peak: <Box component="span" sx={{ color: "#047857" }}>{Number(wndP.max_wind_gw).toFixed(1)} GW</Box> ({wndP.max_wind_date || "—"})
                            </Typography>
                          );
                        })()}
                      </Box>

                      <Box
                        sx={{
                          flex: 1,
                          minHeight: 0,
                          borderRadius: "8px",
                          border: "1px solid #E2E8F0",
                          borderTop: "4px solid #0E8A7D",
                          bgcolor: "#FFFFFF",
                          p: 1,
                          display: "flex",
                          flexDirection: "column",
                        }}
                      >
                        <Typography sx={{ textAlign: "center", fontWeight: 800, color: "#133B5C", fontSize: { xs: 7.5, sm: 9, md: 10.2, lg: 10.8 }, mb: 0.25, flexShrink: 0 }}>
                          {slideAiReData.bess_chart_title || "QUARTERLY MAX BESS DESPATCH (MW)"}
                        </Typography>
                        <Box sx={{ flex: 1, minHeight: 0, width: "100%" }}>
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={slideAiReData.bess_quarterly || []} margin={{ top: 14, right: 12, left: 6, bottom: 8 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                              <XAxis
                                dataKey="quarter"
                                axisLine={{ stroke: "#CBD5E1" }}
                                tickLine={false}
                                interval={0}
                                height={30}
                                tick={({ x, y, payload, index }) => {
                                  const pt = (slideAiReData.bess_quarterly || [])[index] || {};
                                  return (
                                    <g transform={`translate(${x},${y})`}>
                                      <text x={0} y={11} textAnchor="middle" fill="#1E293B" fontSize={8.5} fontWeight={700}>{payload.value}</text>
                                      <text x={0} y={22} textAnchor="middle" fill={pt.has_qoq ? "#047857" : "#94A3B8"} fontSize={7.8} fontWeight={800}>
                                        {pt.has_qoq ? `${Number(pt.qoq_pct) >= 0 ? "+" : ""}${Number(pt.qoq_pct).toFixed(1)}%` : "Base"}
                                      </text>
                                    </g>
                                  );
                                }}
                              />
                              <YAxis width={40} tick={{ fontSize: 8.2, fill: "#334155", fontWeight: 700 }} axisLine={{ stroke: "#CBD5E1" }} tickLine={false} domain={[0, (max) => Math.ceil((max || 1000) * 1.25)]} tickFormatter={(v) => `${Math.round(v).toLocaleString()}`} />
                              <ReTooltip formatter={(v) => [`${Number(v).toLocaleString()} MW`, "Max BESS Despatch"]} />
                              <Bar dataKey="max_bess_mw" name="Max BESS Despatch (MW)" radius={[3, 3, 0, 0]} maxBarSize={52} isAnimationActive={false}>
                                {(slideAiReData.bess_quarterly || []).map((entry, idx, arr) => (
                                  <Cell key={entry.quarter || idx} fill={idx === arr.length - 1 ? "#0284C7" : "#0E8A7D"} />
                                ))}
                                <LabelList dataKey="max_bess_mw" position="top" offset={4} formatter={(v) => `${Number(v).toLocaleString()} MW`} style={{ fill: "#133B5C", fontSize: 8.8, fontWeight: 800 }} />
                              </Bar>
                            </BarChart>
                          </ResponsiveContainer>
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                )}

                {/* Shared Bottom Navy Footer Pill */}
                <Box sx={{ position: "absolute", bottom: 0, left: 0, width: "36.8%", height: "4.6%", bgcolor: "#0A2540", borderTopRightRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Typography sx={{ color: "#F27A24", fontWeight: 700, fontSize: { xs: 7, sm: 8.5, md: 10, lg: 11 } }}>
                    {currentSlideData?.footer_label || "Overview of Eastern Region"}
                  </Typography>
                </Box>
                <Box sx={{ position: "absolute", bottom: 0, right: 0, width: "20%", height: "0.7%", bgcolor: "#00A859" }} />
              </Box>
              </>
              )}
            </Paper>

            {/* RIGHT: Sleek Controls Sidebar */}
            {activeSlide !== 8 && (
            <Stack spacing={2}>
              <Paper elevation={0} sx={{ p: 2.25, borderRadius: 3, border: "1px solid #DCE5E2", bgcolor: "#FFFFFF" }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.75 }}>
                  <Typography sx={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "#133B5C" }}>
                    Slide {activeSlide + 1} Period
                  </Typography>
                  <Chip
                    label={`Independent`}
                    size="small"
                    sx={{ height: 19, fontSize: 10, fontWeight: 700, bgcolor: "#E6F4F1", color: "#03624C" }}
                  />
                </Stack>
                <Stack spacing={1.75}>
                  {/* Base FY: Indian Grid (0), ER Grid (3), ER Capacity (4) */}
                  {(activeSlide === 0 || activeSlide === 3 || activeSlide === 4) && (
                    <FormControl fullWidth size="small">
                      <InputLabel>Base Financial Year</InputLabel>
                      <Select
                        label="Base Financial Year"
                        value={slidePeriods[activeSlide]?.baseFy || "2016-17"}
                        onChange={(e) => updateActivePeriod({ baseFy: e.target.value })}
                      >
                        {availableFys.map((fy) => (
                          <MenuItem key={fy} value={fy}>FY {fy}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  )}

                  {/* Compare/End FY: Indian Grid (0), ER Grid (3), ER Capacity (4), Cross-Border (5), ER States (7) */}
                  {(activeSlide === 0 || activeSlide === 3 || activeSlide === 4 || activeSlide === 5 || activeSlide === 7) && (
                    <FormControl fullWidth size="small">
                      <InputLabel>{activeSlide === 5 ? "Exchange Financial Year" : activeSlide === 7 ? "End Financial Year" : "Compare Financial Year"}</InputLabel>
                      <Select
                        label={activeSlide === 5 ? "Exchange Financial Year" : activeSlide === 7 ? "End Financial Year" : "Compare Financial Year"}
                        value={slidePeriods[activeSlide]?.currentFy || (activeSlide === 5 ? "2025-26" : "2026-27")}
                        onChange={(e) => updateActivePeriod({ currentFy: e.target.value })}
                      >
                        {availableFys.map((fy) => (
                          <MenuItem key={fy} value={fy}>FY {fy}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  )}

                  {/* Slide 2: All-India Demand Year Range + Diurnal Comparison */}
                  {activeSlide === 1 && (
                    <>
                      <FormControl fullWidth size="small">
                        <InputLabel>Start Year</InputLabel>
                        <Select
                          label="Start Year"
                          value={slidePeriods[1]?.startYear || 2017}
                          onChange={(e) => updateActivePeriod({ startYear: Number(e.target.value) })}
                        >
                          {Array.from({ length: 16 }, (_, i) => 2011 + i).map((y) => (
                            <MenuItem key={y} value={y}>{y}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                      <FormControl fullWidth size="small">
                        <InputLabel>End Year</InputLabel>
                        <Select
                          label="End Year"
                          value={slidePeriods[1]?.endYear || 2026}
                          onChange={(e) => updateActivePeriod({ endYear: Number(e.target.value) })}
                        >
                          {Array.from({ length: 16 }, (_, i) => 2011 + i).map((y) => (
                            <MenuItem key={y} value={y}>{y}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                      <Divider />
                      <FormControl fullWidth size="small">
                        <InputLabel>Diurnal Profile</InputLabel>
                        <Select
                          label="Diurnal Profile"
                          value={slidePeriods[1]?.diurnalMode || "avg"}
                          onChange={(e) => updateActivePeriod({ diurnalMode: e.target.value })}
                        >
                          <MenuItem value="avg">Average Day</MenuItem>
                          <MenuItem value="peak">Peak Demand Day</MenuItem>
                        </Select>
                      </FormControl>
                      <FormControl fullWidth size="small">
                        <InputLabel>Diurnal Years</InputLabel>
                        <Select
                          label="Diurnal Years"
                          value={slidePeriods[1]?.diurnalPreset || "decade3"}
                          onChange={(e) => updateActivePeriod({ diurnalPreset: e.target.value })}
                        >
                          <MenuItem value="current">Current Year Only</MenuItem>
                          <MenuItem value="pair_decade">10-Year Pair (e.g. 2016 vs 2026)</MenuItem>
                          <MenuItem value="decade3">3 Milestones (2016 / 2021 / 2026)</MenuItem>
                          <MenuItem value="last3">Last 3 Years</MenuItem>
                          <MenuItem value="last5">Last 5 Years</MenuItem>
                          <MenuItem value="custom2">Custom 2 Years</MenuItem>
                        </Select>
                      </FormControl>
                      {slidePeriods[1]?.diurnalPreset === "custom2" && (
                        <Stack direction="row" spacing={1}>
                          <FormControl fullWidth size="small">
                            <InputLabel>Year A</InputLabel>
                            <Select
                              label="Year A"
                              value={slidePeriods[1]?.diurnalYearA || 2016}
                              onChange={(e) => updateActivePeriod({ diurnalYearA: Number(e.target.value) })}
                            >
                              {Array.from({ length: 16 }, (_, i) => 2011 + i).map((y) => (
                                <MenuItem key={y} value={y}>{y}</MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                          <FormControl fullWidth size="small">
                            <InputLabel>Year B</InputLabel>
                            <Select
                              label="Year B"
                              value={slidePeriods[1]?.diurnalYearB || 2026}
                              onChange={(e) => updateActivePeriod({ diurnalYearB: Number(e.target.value) })}
                            >
                              {Array.from({ length: 16 }, (_, i) => 2011 + i).map((y) => (
                                <MenuItem key={y} value={y}>{y}</MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </Stack>
                      )}
                    </>
                  )}

                  {/* Slide 3: All-India RE & BESS Year Range + Gen Start Year */}
                  {activeSlide === 2 && (
                    <>
                      <FormControl fullWidth size="small">
                        <InputLabel>RE Capacity Start Year</InputLabel>
                        <Select
                          label="RE Capacity Start Year"
                          value={slidePeriods[2]?.startYear || 2017}
                          onChange={(e) => updateActivePeriod({ startYear: Number(e.target.value) })}
                        >
                          {Array.from({ length: 10 }, (_, i) => 2017 + i).map((y) => (
                            <MenuItem key={y} value={y}>{y}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                      <FormControl fullWidth size="small">
                        <InputLabel>End Year</InputLabel>
                        <Select
                          label="End Year"
                          value={slidePeriods[2]?.endYear || 2026}
                          onChange={(e) => updateActivePeriod({ endYear: Number(e.target.value) })}
                        >
                          {Array.from({ length: 10 }, (_, i) => 2017 + i).map((y) => (
                            <MenuItem key={y} value={y}>{y}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                      <FormControl fullWidth size="small">
                        <InputLabel>Solar/Wind Gen From</InputLabel>
                        <Select
                          label="Solar/Wind Gen From"
                          value={slidePeriods[2]?.genStartYear || 2021}
                          onChange={(e) => updateActivePeriod({ genStartYear: Number(e.target.value) })}
                        >
                          {[2021, 2022, 2023, 2024, 2025, 2026].map((y) => (
                            <MenuItem key={y} value={y}>{y}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                      {slideAiReData?.meta?.nldc_earliest_date && (
                        <Typography sx={{ fontSize: 10.5, color: "#64748B", lineHeight: 1.35 }}>
                          NLDC 15-min Solar/Wind/BESS data in DB starts <strong>{slideAiReData.meta.nldc_earliest_date}</strong> (through <strong>{slideAiReData.meta.nldc_latest_date}</strong>).
                        </Typography>
                      )}
                    </>
                  )}

                  {/* Slide 8: ER States No. of Years */}
                  {activeSlide === 7 && (
                    <FormControl fullWidth size="small">
                      <InputLabel>No. of Years</InputLabel>
                      <Select
                        label="No. of Years"
                        value={slidePeriods[7]?.years || 7}
                        onChange={(e) => updateActivePeriod({ years: Number(e.target.value) })}
                      >
                        {[4, 5, 6, 7, 8, 10].map((y) => (
                          <MenuItem key={y} value={y}>Last {y} Years</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  )}

                  {/* Slide 7: Frequency Scatter Controls */}
                  {activeSlide === 6 && (
                    <>
                      <TextField
                        label="Start Date"
                        type="date"
                        size="small"
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                        value={slidePeriods[6]?.startDate || "2011-01-01"}
                        onChange={(e) => updateActivePeriod({ startDate: e.target.value })}
                      />
                      <FormControl fullWidth size="small">
                        <InputLabel>Plot View</InputLabel>
                        <Select
                          label="Plot View"
                          value={slidePeriods[6]?.granularity || "daily"}
                          onChange={(e) => updateActivePeriod({ granularity: e.target.value })}
                        >
                          <MenuItem value="daily">Daily Scatter Plot</MenuItem>
                          <MenuItem value="monthly">Monthly Trend</MenuItem>
                          <MenuItem value="yearly">Yearly Trend</MenuItem>
                        </Select>
                      </FormControl>
                      <Box>
                        <Typography sx={{ fontSize: 11, fontWeight: 700, color: "#475569", mb: 0.75 }}>
                          Scatter / Series Toggle
                        </Typography>
                        <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                          {[
                            { key: "max_freq", label: "Daily Max", color: "#E86A24" },
                            { key: "avg_freq", label: "Daily Avg", color: "#0E8A7D" },
                            { key: "min_freq", label: "Daily Min", color: "#1D70B8" },
                          ].map((s) => {
                            const on = Boolean(freqVisible[s.key]);
                            return (
                              <Chip
                                key={s.key}
                                label={s.label}
                                size="small"
                                onClick={() => setFreqVisible((prev) => ({ ...prev, [s.key]: !prev[s.key] }))}
                                sx={{
                                  fontWeight: 700,
                                  fontSize: 11,
                                  cursor: "pointer",
                                  bgcolor: on ? s.color : "#F1F5F9",
                                  color: on ? "#FFFFFF" : "#475569",
                                  border: `1px solid ${on ? s.color : "#CBD5E1"}`,
                                }}
                              />
                            );
                          })}
                        </Stack>
                      </Box>
                    </>
                  )}

                  {/* Slide 4: ER Grid Demand Growth Years */}
                  {activeSlide === 3 && (
                    <FormControl fullWidth size="small">
                      <InputLabel>Demand Growth Years</InputLabel>
                      <Select
                        label="Demand Growth Years"
                        value={slidePeriods[3]?.demandYears || 7}
                        onChange={(e) => updateActivePeriod({ demandYears: Number(e.target.value) })}
                      >
                        {[4, 5, 6, 7, 8, 10].map((y) => (
                          <MenuItem key={y} value={y}>Last {y} Years</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  )}

                  {/* Slide 1: Indian Grid All-Time Peak toggle */}
                  {activeSlide === 0 && (
                    <FormControlLabel
                      control={
                        <Switch
                          size="small"
                          checked={Boolean(slidePeriods[0]?.useAllTimePeaks)}
                          onChange={(e) => updateActivePeriod({ useAllTimePeaks: e.target.checked })}
                          sx={{
                            "& .MuiSwitch-switchBase.Mui-checked": { color: "#03624C" },
                            "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: "#03624C" },
                          }}
                        />
                      }
                      label={<Typography sx={{ fontSize: 12.5, fontWeight: 600, color: "#334155" }}>All-Time Highest peaks</Typography>}
                      sx={{ ml: -0.5 }}
                    />
                  )}
                </Stack>
              </Paper>

              <Paper elevation={0} sx={{ p: 2.25, borderRadius: 3, border: "1px solid #DCE5E2", bgcolor: "#FFFFFF" }}>
                <Typography sx={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "#133B5C", mb: 1.5 }}>
                  Slide {activeSlide + 1} Assets
                </Typography>
                <Stack spacing={1.25}>
                  <Stack direction="row" spacing={1}>
                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={() => mapInputRef.current?.click()}
                      startIcon={<Upload size={14} />}
                      sx={{ textTransform: "none", fontWeight: 600, fontSize: 12.5, borderRadius: 2, borderColor: "#CBD5E1", color: "#1D70B8", justifyContent: "flex-start", px: 1.5 }}
                    >
                      {activeCustomMap ? activeCustomMapName.slice(0, 18) : `Swap Slide ${activeSlide + 1} Map`}
                    </Button>
                    {activeCustomMap && (
                      <Tooltip title="Reset map">
                        <Button
                          variant="outlined"
                          onClick={() => {
                            if (activeSlide === 0) { setCustomMap1(null); setCustomMap1Name(""); }
                            else { setCustomMap2(null); setCustomMap2Name(""); }
                          }}
                          sx={{ minWidth: 36, px: 0.75, borderRadius: 2, borderColor: "#CBD5E1" }}
                        >
                          <RotateCcw size={14} />
                        </Button>
                      </Tooltip>
                    )}
                  </Stack>

                  <Stack direction="row" spacing={1}>
                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={() => logoInputRef.current?.click()}
                      startIcon={<ImageIcon size={14} />}
                      sx={{ textTransform: "none", fontWeight: 600, fontSize: 12.5, borderRadius: 2, borderColor: "#CBD5E1", color: "#03624C", justifyContent: "flex-start", px: 1.5 }}
                    >
                      {customLogo ? customLogoName.slice(0, 18) : "Swap Logo (All Slides)"}
                    </Button>
                    {customLogo && (
                      <Tooltip title="Reset logo">
                        <Button
                          variant="outlined"
                          onClick={() => { setCustomLogo(null); setCustomLogoName(""); }}
                          sx={{ minWidth: 36, px: 0.75, borderRadius: 2, borderColor: "#CBD5E1" }}
                        >
                          <RotateCcw size={14} />
                        </Button>
                      </Tooltip>
                    )}
                  </Stack>
                </Stack>
              </Paper>

              <Paper elevation={0} sx={{ p: 2.25, borderRadius: 3, border: "1px solid #DCE5E2", bgcolor: "#FFFFFF" }}>
                <Typography sx={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "#133B5C", mb: 1.5 }}>
                  Data &amp; Export
                </Typography>
                <Stack spacing={1.25}>
                  <Box sx={{ p: 1.25, borderRadius: 2, bgcolor: "#F0F7FD", border: "1px solid #D6E7F8" }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Database size={14} color="#1D70B8" />
                      <Typography sx={{ fontSize: 11.5, fontWeight: 700, color: "#1D70B8" }}>Slide 1 · Live MongoDB</Typography>
                    </Stack>
                    <Typography sx={{ fontSize: 11, color: "#475569", mt: 0.4 }}>
                      Demand: <strong>{slide1Data?.meta?.demand_latest_date || "—"}</strong> · IC: <strong>{slide1Data?.meta?.ic_current_date || "—"}</strong>
                    </Typography>
                  </Box>

                  <Box sx={{ p: 1.25, borderRadius: 2, bgcolor: "#FFF5EF", border: "1px solid #F9DBC9" }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Layers size={14} color="#E86A24" />
                      <Typography sx={{ fontSize: 11.5, fontWeight: 700, color: "#E86A24" }}>Slide 2 · Live psp_data</Typography>
                    </Stack>
                    <Typography sx={{ fontSize: 11, color: "#475569", mt: 0.4 }}>
                      Base: <strong>{slide2Data?.meta?.base_latest_date || "—"}</strong> · Curr: <strong>{slide2Data?.meta?.current_latest_date || "—"}</strong>
                    </Typography>
                  </Box>

                  <Divider sx={{ my: 0.25 }} />

                  <Button
                    fullWidth
                    variant={showEditor ? "contained" : "outlined"}
                    onClick={() => setShowEditor((v) => !v)}
                    startIcon={<Edit3 size={15} />}
                    sx={{
                      textTransform: "none",
                      fontWeight: 700,
                      fontSize: 13,
                      borderRadius: 2,
                      whiteSpace: "nowrap",
                      ...(showEditor
                        ? { bgcolor: "#133B5C", color: "#FFFFFF", "&:hover": { bgcolor: "#0D2B44" } }
                        : { borderColor: "#CBD5E1", color: "#334155", bgcolor: "#FFFFFF" }),
                    }}
                  >
                    {showEditor ? "Hide Editor" : "Edit Slide"}
                  </Button>

                  <Button
                    fullWidth
                    variant="contained"
                    onClick={handleDownloadActiveSlide}
                    disabled={generating || !currentSlideData}
                    startIcon={<FileDown size={15} />}
                    sx={{
                      textTransform: "none",
                      fontWeight: 700,
                      fontSize: 13,
                      borderRadius: 2,
                      whiteSpace: "nowrap",
                      bgcolor: "#133B5C",
                      color: "#FFFFFF",
                      "&:hover": { bgcolor: "#0D2B44" },
                    }}
                  >
                    Export Slide {activeSlide + 1} Only (.pptx)
                  </Button>
                </Stack>
              </Paper>
            </Stack>
            )}
          </Box>

          {/* ── Collapsible Active Slide Editor ─────────────────────────────── */}
          <Collapse in={showEditor && Boolean(currentSlideData)}>
            <Paper elevation={0} sx={{ mt: 2.5, p: 2.5, borderRadius: 3, border: "1px solid #DCE5E2", bgcolor: "#FFFFFF" }}>
              <Typography sx={{ fontSize: 14, fontWeight: 800, color: "#133B5C", mb: 0.5 }}>
                Edit Slide {activeSlide + 1} Content
              </Typography>
              <Typography sx={{ fontSize: 12.5, color: "#64748B", mb: 2 }}>
                Every edit updates the live 16:9 preview immediately and exports directly to PowerPoint.
              </Typography>

              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 1.75, mb: 2.5 }}>
                <TextField label="Slide Title" size="small" value={currentSlideData?.title || ""} onChange={(e) => setCurrentSlideData({ ...currentSlideData, title: e.target.value })} />
                <TextField label="Footer Pill Label" size="small" value={currentSlideData?.footer_label || ""} onChange={(e) => setCurrentSlideData({ ...currentSlideData, footer_label: e.target.value })} />
                <TextField label="Today Header" size="small" value={currentSlideData?.current_fy_label || ""} onChange={(e) => setCurrentSlideData({ ...currentSlideData, current_fy_label: e.target.value })} />
              </Box>

              <Divider sx={{ mb: 2 }} />

              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ bgcolor: "#F8FAFC" }}>
                      <TableCell sx={{ fontWeight: 800, fontSize: 11.5, color: "#475569" }}>Section</TableCell>
                      <TableCell sx={{ fontWeight: 800, fontSize: 11.5, color: "#475569" }}>Label</TableCell>
                      <TableCell sx={{ fontWeight: 800, fontSize: 11.5, color: "#475569" }}>{currentSlideData?.base_fy_label}</TableCell>
                      <TableCell sx={{ fontWeight: 800, fontSize: 11.5, color: "#133B5C" }}>{currentSlideData?.current_fy_label}</TableCell>
                      <TableCell sx={{ fontWeight: 800, fontSize: 11.5, color: "#475569" }}>Growth</TableCell>
                      {activeSlide === 3 && <TableCell sx={{ fontWeight: 800, fontSize: 11.5, color: "#475569" }}>% Delta</TableCell>}
                      <TableCell sx={{ fontWeight: 800, fontSize: 11.5, color: "#475569", width: 100 }}>Ratio</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {(currentSlideData?.rows || []).map((r, i) => (
                      <TableRow key={r.id || i} hover>
                        <TableCell>
                          <Chip
                            label={r.category}
                            size="small"
                            sx={{
                              height: 20,
                              fontSize: 9.5,
                              fontWeight: 800,
                              bgcolor: (CATEGORY_META[r.category] || CATEGORY_META.DEMAND).tint,
                              color: (CATEGORY_META[r.category] || CATEGORY_META.DEMAND).main,
                            }}
                          />
                        </TableCell>
                        <TableCell><TextField fullWidth size="small" value={r.label} onChange={(e) => updateRowField(i, "label", e.target.value)} /></TableCell>
                        <TableCell><TextField fullWidth size="small" value={r.base_value} onChange={(e) => updateRowField(i, "base_value", e.target.value)} /></TableCell>
                        <TableCell><TextField fullWidth size="small" value={r.current_value} onChange={(e) => updateRowField(i, "current_value", e.target.value)} /></TableCell>
                        <TableCell><TextField fullWidth size="small" value={r.growth_label} onChange={(e) => updateRowField(i, "growth_label", e.target.value)} /></TableCell>
                        {activeSlide === 3 && (
                          <TableCell><TextField fullWidth size="small" value={r.growth_pct_label || ""} onChange={(e) => updateRowField(i, "growth_pct_label", e.target.value)} /></TableCell>
                        )}
                        <TableCell>
                          <TextField
                            fullWidth
                            size="small"
                            type="number"
                            inputProps={{ step: "0.05" }}
                            value={r.growth_ratio ?? ""}
                            disabled={r.bar_kind === "text"}
                            onChange={(e) => updateRowField(i, "growth_ratio", parseFloat(e.target.value) || 0)}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Collapse>
          </>
          )}
        </Box>
      </Box>
    </AppShell>
  );
}
