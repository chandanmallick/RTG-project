import { useEffect, useMemo, useRef, useState } from "react";
import html2canvas from "html2canvas";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Calendar, Download, FileSpreadsheet, Layers, Plus, RefreshCw, Sun, Moon, TrendingUp, Trash2, Zap } from "lucide-react";

import CalendarInput from "../ui/CalendarInput";
import API from "../../services/api";
import { CHART_COLORS, CHART_GRID_PROPS, CHART_TOOLTIP_PROPS } from "../../theme/chartTheme";

const fmtMW = (val) => (val == null ? "-" : `${Number(val).toLocaleString("en-IN", { maximumFractionDigits: 0 })} MW`);
const fmtMU = (val) => (val == null ? "-" : `${Number(val).toLocaleString("en-IN", { maximumFractionDigits: 2 })} MU`);
const fmtPct = (val) => (val == null ? "-" : `${val > 0 ? "+" : ""}${Number(val).toFixed(2)}%`);

const PRESET_WINDOWS = [
  { label: "Summer (Apr–Jun)", start: "04-01", end: "06-30" },
  { label: "Monsoon (Jul–Sep)", start: "07-01", end: "09-30" },
  { label: "Post-Monsoon (Oct–Nov)", start: "10-01", end: "11-30" },
  { label: "Winter (Dec–Feb)", start: "12-01", end: "02-28" },
  { label: "Full Year", start: "01-01", end: "12-31" },
];

const METRIC_OPTIONS = [
  { value: "max_demand", label: "Max Demand (All Day)" },
  { value: "max_solar_demand", label: "Max Solar Demand (09:00–17:00)" },
  { value: "max_non_solar_demand", label: "Max Non-Solar Demand" },
];

export default function AllIndiaDemandSection() {
  const exportRef = useRef(null);
  const [coverage, setCoverage] = useState(null);
  const [mode, setMode] = useState("range_compare");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);

  // Mode 1: Date Range Compare
  const [ranges, setRanges] = useState([
    { id: "r-1", label: "Dec 2026", start_date: "2026-12-01", end_date: "2026-12-17" },
    { id: "r-2", label: "Dec 2025", start_date: "2025-12-01", end_date: "2025-12-17" },
  ]);
  const [rangeMetric, setRangeMetric] = useState("max_demand");

  // Mode 2: Across-Year Compare
  const [crossStart, setCrossStart] = useState("04-01");
  const [crossEnd, setCrossEnd] = useState("06-30");
  const [selectedYears, setSelectedYears] = useState([2021, 2022, 2023, 2024, 2025, 2026]);
  const [crossMetric, setCrossMetric] = useState("max_demand");

  // Mode 3: 15-Min Blockwise Curve
  const [profileDates, setProfileDates] = useState(["2026-12-17", "2025-12-17", "2024-05-30"]);
  const [newProfileDate, setNewProfileDate] = useState("2026-12-10");

  useEffect(() => {
    API.getMisAllIndiaDemandCoverage()
      .then((res) => {
        if (res?.success) setCoverage(res);
      })
      .catch(() => {});
  }, []);

  const runAnalysis = async (targetMode = mode) => {
    setLoading(true);
    setError("");
    try {
      const payload =
        targetMode === "range_compare"
          ? {
              mode: "range_compare",
              ranges: ranges.map(({ label, start_date, end_date }) => ({ label, start_date, end_date })),
            }
          : targetMode === "cross_year"
          ? {
              mode: "cross_year",
              cross_year_start: crossStart,
              cross_year_end: crossEnd,
              years: selectedYears,
            }
          : {
              mode: "block_profile",
              profile_dates: profileDates,
            };
      const res = await API.analyzeMisAllIndiaDemand(payload);
      if (!res?.success) {
        setError(res?.message || "Failed to load All India demand analysis.");
      } else {
        setData(res);
      }
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Error fetching All India demand data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runAnalysis(mode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const primarySummary = useMemo(() => {
    if (mode === "range_compare") return data?.range_summaries?.[0] || null;
    if (mode === "cross_year") {
      const list = data?.yearly_summaries || [];
      return list[list.length - 1] || null;
    }
    return data?.summaries?.[0] || null;
  }, [data, mode]);

  const toggleYear = (yr) => {
    setSelectedYears((prev) =>
      prev.includes(yr) ? (prev.length > 1 ? prev.filter((y) => y !== yr) : prev) : [...prev, yr].sort((a, b) => a - b)
    );
  };

  const addRange = () => {
    setRanges((prev) => [
      ...prev,
      {
        id: `r-${Date.now()}`,
        label: `Range ${prev.length + 1}`,
        start_date: "2024-12-01",
        end_date: "2024-12-17",
      },
    ]);
  };

  const updateRange = (id, key, value) => {
    setRanges((prev) => prev.map((r) => (r.id === id ? { ...r, [key]: value } : r)));
  };

  const removeRange = (id) => {
    setRanges((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const addProfileDate = () => {
    if (newProfileDate && !profileDates.includes(newProfileDate)) {
      setProfileDates((prev) => [...prev, newProfileDate].sort());
    }
  };

  const isSingleRange = mode === "range_compare" && (data?.series_meta?.length || 0) === 1;

  const downloadPng = async () => {
    if (!exportRef.current) return;
    const canvas = await html2canvas(exportRef.current, { backgroundColor: "#ffffff", scale: 2 });
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `All_India_Demand_${mode}_${new Date().toISOString().slice(0, 10)}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const escapeHtml = (v) =>
    String(v ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  const buildHtmlTable = (title, headers, rows) => `
    <h3>${escapeHtml(title)}</h3>
    <table border="1" cellspacing="0" cellpadding="4">
      <thead><tr>${headers.map((h) => `<th style="background:#1e3a8a;color:#fff;">${escapeHtml(h)}</th>`).join("")}</tr></thead>
      <tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table><br/>`;

  const downloadExcel = () => {
    if (!data) return;
    let html = "";
    if (mode === "range_compare") {
      html += buildHtmlTable(
        "All India Demand - Range Summary",
        ["Range", "Start", "End", "Days", "Max Demand (MW)", "Max Date", "Max Time", "Max Solar 09-17h (MW)", "Solar Date", "Solar Time", "Max Non-Solar (MW)", "Non-Solar Date", "Non-Solar Time", "Total Energy (MU)"],
        (data.range_summaries || []).map((r) => [
          r.label, r.start_date, r.end_date, r.days_with_data, r.max_demand ?? "", r.max_demand_date ?? "", r.max_demand_time ?? "",
          r.max_solar_demand ?? "", r.max_solar_date ?? "", r.max_solar_time ?? "", r.max_non_solar_demand ?? "", r.max_non_solar_date ?? "", r.max_non_solar_time ?? "", r.total_energy_mu ?? "",
        ])
      );
      if (isSingleRange) {
        html += buildHtmlTable(
          "Daily All India Demand",
          ["Date", "Max Demand (MW)", "Max Time", "Max Solar (MW)", "Solar Time", "Max Non-Solar (MW)", "Non-Solar Time", "Min Demand (MW)", "Avg Demand (MW)", "Energy (MU)"],
          (data.daily_rows || []).map((d) => [
            d.date, d.max_demand ?? "", d.max_demand_time ?? "", d.max_solar_demand ?? "", d.max_solar_time ?? "",
            d.max_non_solar_demand ?? "", d.max_non_solar_time ?? "", d.min_demand ?? "", d.avg_demand ?? "", d.energy_mu ?? "",
          ])
        );
      } else {
        const meta = data.series_meta || [];
        const headers = ["Day", ...meta.flatMap((s) => [`${s.label} Date`, `${s.label} Max (MW)`, `${s.label} Solar (MW)`, `${s.label} Non-Solar (MW)`])];
        html += buildHtmlTable(
          "Date Range Comparison (Aligned by Day)",
          headers,
          (data.compare_chart_rows || []).map((row) => [
            row.day_label,
            ...meta.flatMap((s) => [row[`${s.key}_date`] ?? "", row[`${s.key}_max`] ?? "", row[`${s.key}_solar`] ?? "", row[`${s.key}_non_solar`] ?? ""]),
          ])
        );
      }
    } else if (mode === "cross_year") {
      html += buildHtmlTable(
        `All India Demand Across Years (${data.window})`,
        ["Year", "Days", "Max Demand (MW)", "Peak Date", "Peak Time", "YoY %", "Max Solar 09-17h (MW)", "Solar Date", "Solar Time", "Max Non-Solar (MW)", "Non-Solar Date", "Non-Solar Time", "Avg Daily Max (MW)"],
        (data.yearly_summaries || []).map((y) => [
          y.year, y.days_with_data, y.max_demand ?? "", y.max_demand_date ?? "", y.max_demand_time ?? "", y.yoy_max_pct ?? "",
          y.max_solar_demand ?? "", y.max_solar_date ?? "", y.max_solar_time ?? "", y.max_non_solar_demand ?? "", y.max_non_solar_date ?? "", y.max_non_solar_time ?? "", y.avg_daily_max ?? "",
        ])
      );
      const yrs = data.years || [];
      html += buildHtmlTable(
        `Daily Overlay (${data.window})`,
        ["MM-DD", ...yrs.map((yr) => `${yr} (${crossMetric})`)],
        (data.cross_year_chart_rows || []).map((row) => [row.mm_dd, ...yrs.map((yr) => row[`y${yr}_${crossMetric}`] ?? "")])
      );
    } else if (mode === "block_profile") {
      const dates = data.dates || [];
      html += buildHtmlTable(
        "15-Min Blockwise All India Demand (MW)",
        ["Block", "Time", "Window", ...dates],
        (data.block_rows || []).map((r) => [r.block, r.time, r.is_solar ? "Solar (09-17h)" : "Non-Solar", ...dates.map((d) => r[d] ?? "")])
      );
    }
    const blob = new Blob([`<html><head><meta charset="utf-8"/></head><body>${html}</body></html>`], {
      type: "application/vnd.ms-excel;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `All_India_Demand_${mode}_${new Date().toISOString().slice(0, 10)}.xls`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: 14, overflow: "hidden" }}>
      {/* Attractive Gradient Header */}
      <div
        className="card-header border-0 text-white d-flex flex-wrap justify-content-between align-items-center gap-2 py-3 px-4"
        style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #0284c7 100%)" }}
      >
        <div>
          <div className="d-flex align-items-center gap-2">
            <Zap size={18} className="text-warning" />
            <h2 className="h6 fw-bold mb-0 text-white">All India 15-Min Demand Analytics (Max, Solar &amp; Non-Solar)</h2>
          </div>
          <div className="small opacity-75 mt-1">
            Solar Window: 09:00–17:00 hrs (Blocks 37–68) • Non-Solar: Remaining Blocks
            {coverage?.min_date && (
              <span className="ms-2 badge bg-light text-dark fw-semibold">
                DB Coverage: {coverage.min_date} to {coverage.max_date}
              </span>
            )}
          </div>
        </div>

        {/* Mode Switcher Pills + Export Buttons */}
        <div className="d-flex flex-wrap align-items-center gap-2">
          <div className="btn-group bg-white bg-opacity-10 p-1 rounded-3">
            {[
              { id: "range_compare", label: "Date Range Compare", icon: Calendar },
              { id: "cross_year", label: "Across-Year Compare", icon: Layers },
              { id: "block_profile", label: "15-Min Block Curve", icon: TrendingUp },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                className={`btn btn-sm d-flex align-items-center gap-1 border-0 rounded-2 px-3 ${
                  mode === id ? "btn-light text-primary fw-bold shadow-sm" : "btn-link text-white text-decoration-none"
                }`}
              >
                <Icon size={14} />
                <span>{label}</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-sm btn-success d-flex align-items-center gap-1 px-2"
            disabled={!data}
            onClick={downloadExcel}
            title="Download Excel (.xls)"
          >
            <FileSpreadsheet size={14} />
            <span>Excel</span>
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-light d-flex align-items-center gap-1 px-2"
            disabled={!data}
            onClick={downloadPng}
            title="Download Chart & KPIs as PNG"
          >
            <Download size={14} />
            <span>PNG</span>
          </button>
        </div>
      </div>

      <div className="card-body p-4 bg-white">
        {/* Controls Bar */}
        {mode === "range_compare" && (
          <div className="p-3 rounded-3 bg-light border mb-3">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
              <span className="small fw-bold text-secondary text-uppercase">Date Ranges to Compare</span>
              <div className="d-flex align-items-center gap-2">
                <select
                  className="form-select form-select-sm"
                  style={{ width: 240 }}
                  value={rangeMetric}
                  onChange={(e) => setRangeMetric(e.target.value)}
                >
                  {METRIC_OPTIONS.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
                <button type="button" className="btn btn-sm btn-outline-primary d-flex align-items-center gap-1" onClick={addRange}>
                  <Plus size={14} /> Add Range
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-primary d-flex align-items-center gap-1 px-3"
                  disabled={loading}
                  onClick={() => runAnalysis("range_compare")}
                >
                  <RefreshCw size={14} className={loading ? "spin" : ""} />
                  <span>{loading ? "Loading..." : "Analyze"}</span>
                </button>
              </div>
            </div>
            <div className="row g-2">
              {ranges.map((r, idx) => (
                <div key={r.id} className="col-md-6 col-xl-4">
                  <div className="d-flex align-items-center gap-2 bg-white p-2 rounded border">
                    <span
                      className="rounded-circle flex-shrink-0"
                      style={{ width: 10, height: 10, background: CHART_COLORS[idx % CHART_COLORS.length] }}
                    />
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      style={{ maxWidth: 110 }}
                      value={r.label}
                      placeholder="Label"
                      onChange={(e) => updateRange(r.id, "label", e.target.value)}
                    />
                    <CalendarInput value={r.start_date} onChange={(val) => updateRange(r.id, "start_date", val)} />
                    <span className="small text-muted">to</span>
                    <CalendarInput value={r.end_date} onChange={(val) => updateRange(r.id, "end_date", val)} />
                    {ranges.length > 1 && (
                      <button type="button" className="btn btn-sm btn-link text-danger p-1" onClick={() => removeRange(r.id)}>
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {mode === "cross_year" && (
          <div className="p-3 rounded-3 bg-light border mb-3">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
              <div className="d-flex flex-wrap align-items-center gap-2">
                <span className="small fw-bold text-secondary">Window (MM-DD):</span>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  style={{ width: 78 }}
                  value={crossStart}
                  onChange={(e) => setCrossStart(e.target.value)}
                  placeholder="MM-DD"
                />
                <span className="small text-muted">to</span>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  style={{ width: 78 }}
                  value={crossEnd}
                  onChange={(e) => setCrossEnd(e.target.value)}
                  placeholder="MM-DD"
                />
                {PRESET_WINDOWS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    className={`btn btn-xs btn-sm py-0 px-2 ${
                      crossStart === p.start && crossEnd === p.end ? "btn-primary" : "btn-outline-secondary"
                    }`}
                    onClick={() => {
                      setCrossStart(p.start);
                      setCrossEnd(p.end);
                    }}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <div className="d-flex align-items-center gap-2">
                <select
                  className="form-select form-select-sm"
                  style={{ width: 230 }}
                  value={crossMetric}
                  onChange={(e) => setCrossMetric(e.target.value)}
                >
                  {METRIC_OPTIONS.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="btn btn-sm btn-primary d-flex align-items-center gap-1 px-3"
                  disabled={loading}
                  onClick={() => runAnalysis("cross_year")}
                >
                  <RefreshCw size={14} className={loading ? "spin" : ""} />
                  <span>{loading ? "Comparing..." : "Compare Years"}</span>
                </button>
              </div>
            </div>
            <div className="d-flex flex-wrap align-items-center gap-1 mt-2">
              <span className="small fw-semibold text-secondary me-1">Years:</span>
              {(coverage?.years || [2015, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]).map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => toggleYear(yr)}
                  className={`btn btn-sm py-0 px-2 rounded-pill ${
                    selectedYears.includes(yr) ? "btn-dark text-white" : "btn-outline-secondary"
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>
          </div>
        )}

        {mode === "block_profile" && (
          <div className="p-3 rounded-3 bg-light border mb-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div className="d-flex flex-wrap align-items-center gap-2">
              <span className="small fw-bold text-secondary">Selected Dates:</span>
              {profileDates.map((d, idx) => (
                <span
                  key={d}
                  className="badge d-inline-flex align-items-center gap-2 py-2 px-3 text-white"
                  style={{ background: CHART_COLORS[idx % CHART_COLORS.length] }}
                >
                  {d}
                  {profileDates.length > 1 && (
                    <button
                      type="button"
                      className="btn-close btn-close-white"
                      style={{ fontSize: "0.55rem" }}
                      onClick={() => setProfileDates((prev) => prev.filter((x) => x !== d))}
                    />
                  )}
                </span>
              ))}
              <CalendarInput value={newProfileDate} onChange={setNewProfileDate} />
              <button type="button" className="btn btn-sm btn-outline-primary" onClick={addProfileDate}>
                + Add Date
              </button>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-primary d-flex align-items-center gap-1 px-3"
              disabled={loading}
              onClick={() => runAnalysis("block_profile")}
            >
              <RefreshCw size={14} className={loading ? "spin" : ""} />
              <span>{loading ? "Plotting..." : "Plot 96 Blocks"}</span>
            </button>
          </div>
        )}

        {error && <div className="alert alert-danger py-2 small">{error}</div>}

        <div ref={exportRef}>
        {/* KPI Cards */}
        {primarySummary && (
          <div className="row g-3 mb-4">
            <div className="col-md-3">
              <div className="p-3 rounded-3 border h-100" style={{ background: "linear-gradient(135deg, #eff6ff, #dbeafe)" }}>
                <div className="small fw-bold text-primary d-flex align-items-center gap-1">
                  <Zap size={14} /> Peak Max Demand
                </div>
                <div className="fs-4 fw-bold text-dark mt-1">{fmtMW(primarySummary.max_demand)}</div>
                <div className="small text-muted">
                  {primarySummary.max_demand_date || "-"} • {primarySummary.max_demand_time || "-"} hrs
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3 rounded-3 border h-100" style={{ background: "linear-gradient(135deg, #fefce8, #fef08a)" }}>
                <div className="small fw-bold text-warning-emphasis d-flex align-items-center gap-1">
                  <Sun size={14} /> Max Solar Demand (09–17h)
                </div>
                <div className="fs-4 fw-bold text-dark mt-1">{fmtMW(primarySummary.max_solar_demand)}</div>
                <div className="small text-muted">
                  {primarySummary.max_solar_date || "-"} • {primarySummary.max_solar_time || "-"} hrs
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3 rounded-3 border h-100" style={{ background: "linear-gradient(135deg, #f5f3ff, #ede9fe)" }}>
                <div className="small fw-bold text-purple d-flex align-items-center gap-1" style={{ color: "#6d28d9" }}>
                  <Moon size={14} /> Max Non-Solar Demand
                </div>
                <div className="fs-4 fw-bold text-dark mt-1">{fmtMW(primarySummary.max_non_solar_demand)}</div>
                <div className="small text-muted">
                  {primarySummary.max_non_solar_date || "-"} • {primarySummary.max_non_solar_time || "-"} hrs
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3 rounded-3 border h-100" style={{ background: "linear-gradient(135deg, #ecfdf5, #d1fae5)" }}>
                <div className="small fw-bold text-success d-flex align-items-center gap-1">
                  <TrendingUp size={14} /> Avg Daily Energy / Max
                </div>
                <div className="fs-4 fw-bold text-dark mt-1">{fmtMU(primarySummary.avg_daily_energy_mu)}</div>
                <div className="small text-muted">
                  Avg Max: {fmtMW(primarySummary.avg_daily_max)} ({primarySummary.days_with_data || 0} days)
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Charts */}
        {mode === "range_compare" && data?.mode === "range_compare" && (
          <>
            <div className="border rounded-3 p-3 mb-4 bg-white">
              <div className="fw-bold small text-dark mb-2">
                {isSingleRange
                  ? "Daily Max Demand vs Solar Peak (09:00–17:00) vs Non-Solar Peak (MW)"
                  : `Range Overlay Comparison — ${METRIC_OPTIONS.find((m) => m.value === rangeMetric)?.label}`}
              </div>
              <div style={{ width: "100%", height: 340 }}>
                <ResponsiveContainer>
                  {isSingleRange ? (
                    <ComposedChart data={data.daily_rows || []}>
                      <CartesianGrid {...CHART_GRID_PROPS} />
                      <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} domain={["auto", "auto"]} />
                      <Tooltip {...CHART_TOOLTIP_PROPS} formatter={(v) => fmtMW(v)} />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="max_demand"
                        name="Max Demand"
                        stroke="#1d4ed8"
                        fill="#bfdbfe"
                        fillOpacity={0.35}
                        strokeWidth={2.5}
                      />
                      <Line
                        type="monotone"
                        dataKey="max_solar_demand"
                        name="Solar Max (09-17h)"
                        stroke="#d97706"
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="max_non_solar_demand"
                        name="Non-Solar Max"
                        stroke="#7c3aed"
                        strokeWidth={2}
                        dot={false}
                      />
                    </ComposedChart>
                  ) : (
                    <LineChart data={data.compare_chart_rows || []}>
                      <CartesianGrid {...CHART_GRID_PROPS} />
                      <XAxis dataKey="day_label" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} domain={["auto", "auto"]} />
                      <Tooltip {...CHART_TOOLTIP_PROPS} formatter={(v) => fmtMW(v)} />
                      <Legend />
                      {(data.series_meta || []).map((s, idx) => {
                        const fieldSuffix =
                          rangeMetric === "max_solar_demand"
                            ? "solar"
                            : rangeMetric === "max_non_solar_demand"
                            ? "non_solar"
                            : "max";
                        return (
                          <Line
                            key={s.key}
                            type="monotone"
                            dataKey={`${s.key}_${fieldSuffix}`}
                            name={s.label}
                            stroke={CHART_COLORS[idx % CHART_COLORS.length]}
                            strokeWidth={2.4}
                            dot={false}
                          />
                        );
                      })}
                    </LineChart>
                  )}
                </ResponsiveContainer>
              </div>
            </div>

            <div className="table-responsive">
              <table className="table table-sm table-bordered table-hover align-middle mb-0 small">
                <thead className="table-light">
                  <tr>
                    <th>Range</th>
                    <th>Period</th>
                    <th className="text-end">Days</th>
                    <th className="text-end">Max Demand (MW)</th>
                    <th>Max Date &amp; Time</th>
                    <th className="text-end">Max Solar 09–17h (MW)</th>
                    <th>Solar Date &amp; Time</th>
                    <th className="text-end">Max Non-Solar (MW)</th>
                    <th>Non-Solar Date &amp; Time</th>
                    <th className="text-end">Total Energy (MU)</th>
                  </tr>
                </thead>
                <tbody>
                  {(data.range_summaries || []).map((r) => (
                    <tr key={r.label}>
                      <td className="fw-bold">{r.label}</td>
                      <td>
                        {r.start_date} to {r.end_date}
                      </td>
                      <td className="text-end">{r.days_with_data}</td>
                      <td className="text-end fw-bold text-primary">{fmtMW(r.max_demand)}</td>
                      <td>
                        {r.max_demand_date || "-"} ({r.max_demand_time || "-"})
                      </td>
                      <td className="text-end fw-bold text-warning-emphasis">{fmtMW(r.max_solar_demand)}</td>
                      <td>
                        {r.max_solar_date || "-"} ({r.max_solar_time || "-"})
                      </td>
                      <td className="text-end fw-bold" style={{ color: "#6d28d9" }}>
                        {fmtMW(r.max_non_solar_demand)}
                      </td>
                      <td>
                        {r.max_non_solar_date || "-"} ({r.max_non_solar_time || "-"})
                      </td>
                      <td className="text-end">{fmtMU(r.total_energy_mu)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {mode === "cross_year" && data?.mode === "cross_year" && (
          <>
            <div className="row g-3 mb-4">
              <div className="col-lg-6">
                <div className="border rounded-3 p-3 bg-white h-100">
                  <div className="fw-bold small text-dark mb-2">
                    Peak Demand Across Years ({data.window})
                  </div>
                  <div style={{ width: "100%", height: 320 }}>
                    <ResponsiveContainer>
                      <BarChart data={data.yearly_summaries || []}>
                        <CartesianGrid {...CHART_GRID_PROPS} />
                        <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} domain={["auto", "auto"]} />
                        <Tooltip {...CHART_TOOLTIP_PROPS} formatter={(v) => fmtMW(v)} />
                        <Legend />
                        <Bar dataKey="max_demand" name="Max Demand" fill="#1d4ed8" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="max_solar_demand" name="Max Solar (09–17h)" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="max_non_solar_demand" name="Max Non-Solar" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="border rounded-3 p-3 bg-white h-100">
                  <div className="fw-bold small text-dark mb-2">
                    Day-by-Day Seasonal Overlay — {METRIC_OPTIONS.find((m) => m.value === crossMetric)?.label}
                  </div>
                  <div style={{ width: "100%", height: 320 }}>
                    <ResponsiveContainer>
                      <LineChart data={data.cross_year_chart_rows || []}>
                        <CartesianGrid {...CHART_GRID_PROPS} />
                        <XAxis dataKey="mm_dd" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} domain={["auto", "auto"]} />
                        <Tooltip {...CHART_TOOLTIP_PROPS} formatter={(v) => fmtMW(v)} />
                        <Legend />
                        {(data.years || []).map((yr, idx) => (
                          <Line
                            key={yr}
                            type="monotone"
                            dataKey={`y${yr}_${crossMetric}`}
                            name={String(yr)}
                            stroke={CHART_COLORS[idx % CHART_COLORS.length]}
                            strokeWidth={2}
                            dot={false}
                          />
                        ))}
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>

            <div className="table-responsive">
              <table className="table table-sm table-bordered table-hover align-middle mb-0 small">
                <thead className="table-light">
                  <tr>
                    <th>Year</th>
                    <th className="text-end">Days</th>
                    <th className="text-end">Max Demand (MW)</th>
                    <th>Peak Date &amp; Time</th>
                    <th className="text-end">YoY %</th>
                    <th className="text-end">Max Solar 09–17h (MW)</th>
                    <th>Solar Peak Date &amp; Time</th>
                    <th className="text-end">Max Non-Solar (MW)</th>
                    <th>Non-Solar Date &amp; Time</th>
                    <th className="text-end">Avg Daily Max</th>
                  </tr>
                </thead>
                <tbody>
                  {(data.yearly_summaries || []).map((y) => (
                    <tr key={y.year}>
                      <td className="fw-bold">{y.year}</td>
                      <td className="text-end">{y.days_with_data}</td>
                      <td className="text-end fw-bold text-primary">{fmtMW(y.max_demand)}</td>
                      <td>
                        {y.max_demand_date || "-"} ({y.max_demand_time || "-"})
                      </td>
                      <td className={`text-end fw-semibold ${y.yoy_max_pct > 0 ? "text-success" : y.yoy_max_pct < 0 ? "text-danger" : ""}`}>
                        {fmtPct(y.yoy_max_pct)}
                      </td>
                      <td className="text-end fw-bold text-warning-emphasis">{fmtMW(y.max_solar_demand)}</td>
                      <td>
                        {y.max_solar_date || "-"} ({y.max_solar_time || "-"})
                      </td>
                      <td className="text-end fw-bold" style={{ color: "#6d28d9" }}>
                        {fmtMW(y.max_non_solar_demand)}
                      </td>
                      <td>
                        {y.max_non_solar_date || "-"} ({y.max_non_solar_time || "-"})
                      </td>
                      <td className="text-end">{fmtMW(y.avg_daily_max)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {mode === "block_profile" && data?.mode === "block_profile" && (
          <div className="border rounded-3 p-3 bg-white">
            <div className="fw-bold small text-dark mb-2">
              15-Min Blockwise All India Demand Profile (Shaded Band = Solar Window 09:00–17:00)
            </div>
            <div style={{ width: "100%", height: 360 }}>
              <ResponsiveContainer>
                <LineChart data={data.block_rows || []}>
                  <CartesianGrid {...CHART_GRID_PROPS} />
                  <ReferenceArea x1="09:15" x2="17:00" fill="#fef08a" fillOpacity={0.35} />
                  <XAxis dataKey="time" tick={{ fontSize: 10 }} interval={3} />
                  <YAxis tick={{ fontSize: 11 }} domain={["auto", "auto"]} />
                  <Tooltip {...CHART_TOOLTIP_PROPS} formatter={(v) => fmtMW(v)} />
                  <Legend />
                  {(data.dates || []).map((d, idx) => (
                    <Line
                      key={d}
                      type="monotone"
                      dataKey={d}
                      name={d}
                      stroke={CHART_COLORS[idx % CHART_COLORS.length]}
                      strokeWidth={2.4}
                      dot={false}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}

