import { useEffect, useMemo, useRef, useState } from "react";
import html2canvas from "html2canvas";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  CloudSun,
  Database,
  Download,
  FileSpreadsheet,
  RefreshCw,
  Save,
  Trash2,
} from "lucide-react";

import AppShell from "../components/layout/AppShell";
import CalendarInput from "../components/ui/CalendarInput";
import API from "../services/api";
import { CHART_GRID_PROPS, CHART_TOOLTIP_PROPS } from "../theme/chartTheme";

const toCompactDate = (iso) => String(iso || "").replace(/-/g, "");
const fmtTemp = (v) => (v == null || v === -999 ? "-" : `${Number(v).toFixed(2)} °C`);
const cleanNum = (v) => (v == null || v === -999 || Number.isNaN(Number(v)) ? null : Number(v));

const SERIES_CONFIG = [
  { key: "t2m_max", label: "Max Temp (T2M_MAX)", color: "#DC2626" },
  { key: "t2m", label: "Avg Temp (T2M)", color: "#03624C" },
  { key: "t2m_min", label: "Min Temp (T2M_MIN)", color: "#0284C7" },
  { key: "t2mdew", label: "Dew Point (T2MDEW)", color: "#D97706" },
];

export default function WeatherData() {
  const chartRef = useRef(null);
  const [activeTab, setActiveTab] = useState("historical_nasa");
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState("Kolkata");
  const [latitude, setLatitude] = useState("22.5726");
  const [longitude, setLongitude] = useState("88.3639");
  const [startDate, setStartDate] = useState("2025-11-01");
  const [endDate, setEndDate] = useState("2025-12-31");

  const [records, setRecords] = useState([]);
  const [dataSource, setDataSource] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [savedDatasets, setSavedDatasets] = useState([]);
  const [selectedCities, setSelectedCities] = useState(["Kolkata"]);
  const [bulkUpdating, setBulkUpdating] = useState(false);
  const [bulkProgress, setBulkProgress] = useState("");

  const loadSavedSummary = async () => {
    try {
      const res = await API.getSavedWeatherSummary();
      if (res?.success) setSavedDatasets(res.datasets || []);
    } catch {
      // ignore silently on initial load
    }
  };

  useEffect(() => {
    API.getWeatherCities()
      .then((res) => {
        if (res?.success && Array.isArray(res.cities)) {
          setCities(res.cities);
        }
      })
      .catch(() => {});
    loadSavedSummary();
  }, []);

  const handleCityChange = (name) => {
    setSelectedCity(name);
    const match = cities.find((c) => c.name === name);
    if (match) {
      setLatitude(String(match.latitude));
      setLongitude(String(match.longitude));
    }
  };

  const normalizeRecords = (raw) =>
    (raw || [])
      .map((r) => ({
        ...r,
        t2m: cleanNum(r.t2m),
        t2m_max: cleanNum(r.t2m_max),
        t2m_min: cleanNum(r.t2m_min),
        t2m_range: cleanNum(r.t2m_range),
        t2mdew: cleanNum(r.t2mdew),
        t2mwet: cleanNum(r.t2mwet),
        ts: cleanNum(r.ts),
      }))
      .filter((r) => r.date);

  const handleFetchNasa = async (forceRefresh = false) => {
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const lat = Number(latitude);
      const lon = Number(longitude);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
        throw new Error("Enter valid latitude and longitude values.");
      }
      const res = await API.getNasaPowerWeather({
        latitude: lat,
        longitude: lon,
        start: toCompactDate(startDate),
        end: toCompactDate(endDate),
        cityName: selectedCity || "Custom Location",
        refresh: forceRefresh,
      });
      if (!res?.success) {
        throw new Error(res?.message || "Failed to fetch NASA POWER data.");
      }
      const norm = normalizeRecords(res.daily_records);
      setRecords(norm);
      setDataSource(res.source || "nasa_power_live");
      setMessage(`Fetched ${norm.length} daily records for ${selectedCity} (${startDate} to ${endDate}).`);
    } catch (err) {
      setError(err?.response?.data?.detail || err?.message || "Failed to fetch from NASA POWER API.");
    } finally {
      setLoading(false);
    }
  };

  const handleLoadFromDb = async (override) => {
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const params = override
        ? { city_key: override.city_key }
        : {
            city_name: selectedCity,
            latitude: Number(latitude),
            longitude: Number(longitude),
            start: startDate,
            end: endDate,
          };
      if (override) {
        setSelectedCity(override.city_name);
        setLatitude(String(override.latitude));
        setLongitude(String(override.longitude));
        setStartDate(override.min_date);
        setEndDate(override.max_date);
      }
      const res = await API.getSavedWeatherRecords(params);
      if (!res?.success) throw new Error(res?.message || "Failed to load saved records.");
      const norm = normalizeRecords(res.daily_records);
      setRecords(norm);
      setDataSource("mongodb_saved");
      setMessage(`Loaded ${norm.length} saved records from database.`);
    } catch (err) {
      setError(err?.message || "Failed to load saved data from database.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToDb = async () => {
    if (!records.length) return;
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const res = await API.saveWeatherDataset({
        city_name: selectedCity || "Custom Location",
        latitude: Number(latitude),
        longitude: Number(longitude),
        records,
        source: dataSource || "nasa_power_live",
      });
      if (!res?.success) throw new Error(res?.message || "Failed to save weather records.");
      setMessage(`Saved ${res.saved_count} records for ${res.city_name} (${res.start_date} to ${res.end_date}) to MongoDB.`);
      await loadSavedSummary();
    } catch (err) {
      setError(err?.message || "Failed to save records to database.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteDataset = async (ds) => {
    setError("");
    setMessage("");
    try {
      const res = await API.deleteSavedWeatherRecords({ city_key: ds.city_key });
      if (!res?.success) throw new Error(res?.message || "Delete failed.");
      setMessage(`Deleted ${res.deleted_count} saved records for ${ds.city_name}.`);
      await loadSavedSummary();
    } catch (err) {
      setError(err?.message || "Failed to delete dataset.");
    }
  };

  const toggleCitySelection = (name) => {
    setSelectedCities((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    );
  };

  const getDMinus2Iso = () => {
    const dt = new Date();
    dt.setDate(dt.getDate() - 2);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  };

  const runBulkFetchAndSave = async (targetEnd) => {
    const targets = cities.filter((c) => selectedCities.includes(c.name));
    if (!targets.length) {
      setError("Select at least one city to update.");
      return;
    }
    setBulkUpdating(true);
    setError("");
    setMessage("");
    let liveCount = 0;
    let fallbackCount = 0;
    let failCount = 0;
    let lastLoaded = null;

    try {
      for (let i = 0; i < targets.length; i += 1) {
        const city = targets[i];
        setBulkProgress(`Updating ${i + 1}/${targets.length}: ${city.name} (${startDate} to ${targetEnd})...`);
        try {
          const res = await API.getNasaPowerWeather({
            latitude: Number(city.latitude),
            longitude: Number(city.longitude),
            start: toCompactDate(startDate),
            end: toCompactDate(targetEnd),
            cityName: city.name,
            refresh: false,
          });
          if (!res?.success) {
            failCount += 1;
            continue;
          }
          const norm = normalizeRecords(res.daily_records);
          if (!norm.length) {
            failCount += 1;
            continue;
          }
          const src = res.source || "nasa_power_live";
          await API.saveWeatherDataset({
            city_name: city.name,
            latitude: Number(city.latitude),
            longitude: Number(city.longitude),
            records: norm,
            source: src,
          });
          if (src === "nasa_power_live") liveCount += 1;
          else fallbackCount += 1;
          lastLoaded = { city, norm, src };
        } catch {
          failCount += 1;
        }
      }
      setEndDate(targetEnd);
      if (lastLoaded) {
        setSelectedCity(lastLoaded.city.name);
        setLatitude(String(lastLoaded.city.latitude));
        setLongitude(String(lastLoaded.city.longitude));
        setRecords(lastLoaded.norm);
        setDataSource(lastLoaded.src);
      }
      await loadSavedSummary();
      setMessage(
        `Processed ${targets.length} cities (${startDate} to ${targetEnd}): ${liveCount} live NASA, ${fallbackCount} fallback_climatic_model, ${failCount} failed.`
      );
    } finally {
      setBulkUpdating(false);
      setBulkProgress("");
    }
  };

  const handleMakeUpToDate = async () => runBulkFetchAndSave(getDMinus2Iso());

  const summary = useMemo(() => {
    if (!records.length) return null;
    const valid = (k) => records.map((r) => r[k]).filter((v) => v != null);
    const avg = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null);
    const t2m = valid("t2m");
    const tmax = valid("t2m_max");
    const tmin = valid("t2m_min");
    const trng = valid("t2m_range");
    return {
      days: records.length,
      avgT2m: avg(t2m),
      maxT2m: tmax.length ? Math.max(...tmax) : null,
      minT2m: tmin.length ? Math.min(...tmin) : null,
      avgRange: avg(trng),
    };
  }, [records]);

  const exportCsv = () => {
    if (!records.length) return;
    const headers = ["Date", "T2M", "T2M_MAX", "T2M_MIN", "T2M_RANGE", "T2MDEW", "T2MWET", "TS"];
    const rows = records.map((r) => [
      r.date, r.t2m ?? "", r.t2m_max ?? "", r.t2m_min ?? "", r.t2m_range ?? "", r.t2mdew ?? "", r.t2mwet ?? "", r.ts ?? "",
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `NASA_Weather_${selectedCity}_${startDate}_${endDate}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportPng = async () => {
    if (!chartRef.current) return;
    const canvas = await html2canvas(chartRef.current, { backgroundColor: "#ffffff", scale: 2 });
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `NASA_Weather_${selectedCity}_${startDate}_${endDate}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AppShell>
      <div className="container-fluid px-3 py-3">
        {/* Compact Portal Header */}
        <div
          className="rounded-4 text-white mb-3 shadow-sm"
          style={{
            background: "linear-gradient(135deg, #022726 0%, #03624C 70%, #0B7A5D 100%)",
            padding: "12px 18px",
          }}
        >
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
            <div>
              <div
                className="badge rounded-pill fw-bold text-dark mb-1"
                style={{ backgroundColor: "#00DF81", fontSize: "0.66rem", letterSpacing: "0.05em" }}
              >
                ANALYSIS MODULE
              </div>
              <h1 className="fw-bold mb-0 d-flex align-items-center gap-2" style={{ fontSize: "1.15rem" }}>
                <CloudSun size={18} />
                <span>Weather Data</span>
              </h1>
              <p className="mb-0" style={{ color: "#D1FAE5", fontSize: "0.78rem" }}>
                On-the-fly NASA POWER daily temperature fetch with persistent MongoDB archive.
              </p>
            </div>
            <div className="d-flex gap-2">
              <button
                type="button"
                className={`btn btn-sm fw-semibold ${activeTab === "historical_nasa" ? "btn-light text-dark" : "btn-outline-light"}`}
                onClick={() => setActiveTab("historical_nasa")}
                style={{ fontSize: "0.75rem" }}
              >
                Historical NASA
              </button>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="theme-glass-card p-3 mb-3">
          <div className="row g-2 align-items-end">
            <div className="col-md-2 col-sm-6">
              <label className="form-label small fw-bold text-secondary mb-1">City</label>
              <select
                className="form-select form-select-sm"
                value={selectedCity}
                onChange={(e) => handleCityChange(e.target.value)}
              >
                {cities.length === 0 && <option value="Kolkata">Kolkata</option>}
                {cities.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name} ({c.state})
                  </option>
                ))}
                <option value="Custom Location">Custom Coordinates</option>
              </select>
            </div>
            <div className="col-md-1 col-6">
              <label className="form-label small fw-bold text-secondary mb-1">Lat</label>
              <input
                type="number"
                step="0.0001"
                className="form-control form-control-sm"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
              />
            </div>
            <div className="col-md-1 col-6">
              <label className="form-label small fw-bold text-secondary mb-1">Lon</label>
              <input
                type="number"
                step="0.0001"
                className="form-control form-control-sm"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
              />
            </div>
            <div className="col-md-2 col-6">
              <label className="form-label small fw-bold text-secondary mb-1">From Date</label>
              <CalendarInput value={startDate} onChange={setStartDate} />
            </div>
            <div className="col-md-2 col-6">
              <label className="form-label small fw-bold text-secondary mb-1">To Date</label>
              <CalendarInput value={endDate} onChange={setEndDate} />
            </div>
            <div className="col-md-4 d-flex flex-wrap gap-2 justify-content-md-end">
              <button
                type="button"
                className="btn btn-sm theme-btn-primary d-flex align-items-center gap-1"
                disabled={loading || bulkUpdating}
                onClick={() => (selectedCities.length > 1 ? runBulkFetchAndSave(endDate) : handleFetchNasa(false))}
              >
                <RefreshCw size={13} />
                <span>
                  {loading || bulkUpdating
                    ? "Fetching..."
                    : selectedCities.length > 1
                    ? `Fetch & Save (${selectedCities.length})`
                    : "Fetch NASA"}
                </span>
              </button>
              <button
                type="button"
                className="btn btn-sm theme-btn-outline d-flex align-items-center gap-1"
                disabled={loading}
                onClick={() => handleLoadFromDb()}
              >
                <Database size={13} />
                <span>Load DB</span>
              </button>
              <button
                type="button"
                className="btn btn-sm btn-success d-flex align-items-center gap-1"
                disabled={saving || !records.length}
                onClick={handleSaveToDb}
              >
                <Save size={13} />
                <span>{saving ? "Saving..." : "Save to DB"}</span>
              </button>
              <button
                type="button"
                className="btn btn-sm btn-dark d-flex align-items-center gap-1"
                disabled={bulkUpdating || !selectedCities.length}
                onClick={handleMakeUpToDate}
                title="Fetch selected cities from From Date up to D-2 and save to database"
              >
                <RefreshCw size={13} />
                <span>{bulkUpdating ? "Updating..." : "Make Up to Date (D-2)"}</span>
              </button>
            </div>
          </div>

          {/* Multi-City Selection Strip */}
          {cities.length > 0 && (
            <div className="mt-2 pt-2 border-top">
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-1">
                <span className="small fw-bold text-secondary" style={{ fontSize: "0.72rem" }}>
                  Multi-City Selection ({selectedCities.length} selected)
                </span>
                <div className="d-flex gap-2">
                  <button
                    type="button"
                    className="btn btn-link btn-sm p-0 text-decoration-none"
                    style={{ fontSize: "0.7rem" }}
                    onClick={() => setSelectedCities(cities.filter((c) => c.state !== "Reference Coordinates").map((c) => c.name))}
                  >
                    Select All ER Cities
                  </button>
                  <button
                    type="button"
                    className="btn btn-link btn-sm p-0 text-decoration-none text-secondary"
                    style={{ fontSize: "0.7rem" }}
                    onClick={() => setSelectedCities([])}
                  >
                    Clear
                  </button>
                </div>
              </div>
              <div className="d-flex flex-wrap gap-1">
                {cities.filter((c) => c.state !== "Reference Coordinates").map((c) => {
                  const active = selectedCities.includes(c.name);
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => toggleCitySelection(c.name)}
                      className={`btn btn-sm py-0 px-2 rounded-pill ${active ? "theme-btn-primary" : "theme-btn-outline"}`}
                      style={{ fontSize: "0.69rem" }}
                    >
                      {c.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {bulkProgress && <div className="alert alert-info py-2 px-3 small mt-2 mb-0">{bulkProgress}</div>}
          {error && <div className="alert alert-danger py-2 px-3 small mt-2 mb-0">{error}</div>}
          {message && <div className="alert alert-success py-2 px-3 small mt-2 mb-0">{message}</div>}
        </div>

        {/* Summary KPI Strip */}
        {summary && (
          <div className="row g-2 mb-3">
            {[
              { label: "Valid Days", value: summary.days, sub: dataSource || "nasa_power_live" },
              { label: "Avg Temp (T2M)", value: fmtTemp(summary.avgT2m), sub: `${selectedCity}` },
              { label: "Peak Max (T2M_MAX)", value: fmtTemp(summary.maxT2m), sub: `${startDate} to ${endDate}` },
              { label: "Lowest Min (T2M_MIN)", value: fmtTemp(summary.minT2m), sub: `${latitude}, ${longitude}` },
              { label: "Avg Range (T2M_RANGE)", value: fmtTemp(summary.avgRange), sub: "Daily spread" },
            ].map((k) => (
              <div key={k.label} className="col-6 col-md">
                <div className="theme-glass-card p-2 px-3 h-100">
                  <div className="small text-muted fw-semibold" style={{ fontSize: "0.7rem" }}>{k.label}</div>
                  <div className="fw-bold text-dark" style={{ fontSize: "1.05rem" }}>{k.value}</div>
                  <div className="text-secondary" style={{ fontSize: "0.66rem" }}>{k.sub}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Chart */}
        {records.length > 0 && (
          <div className="theme-glass-card p-3 mb-3" ref={chartRef}>
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
              <div>
                <h2 className="h6 fw-bold mb-0 text-dark">
                  Historical Temperature Profile — {selectedCity} ({latitude}, {longitude})
                </h2>
                <div className="small text-muted" style={{ fontSize: "0.72rem" }}>
                  Source: {dataSource || "nasa_power_live"} • {startDate} to {endDate}
                </div>
              </div>
              <div className="d-flex gap-2">
                <button type="button" className="btn btn-sm theme-btn-outline d-flex align-items-center gap-1" onClick={exportCsv}>
                  <FileSpreadsheet size={13} />
                  <span>CSV</span>
                </button>
                <button type="button" className="btn btn-sm theme-btn-outline d-flex align-items-center gap-1" onClick={exportPng}>
                  <Download size={13} />
                  <span>PNG</span>
                </button>
              </div>
            </div>
            <div style={{ width: "100%", height: 320 }}>
              <ResponsiveContainer>
                <LineChart data={records}>
                  <CartesianGrid {...CHART_GRID_PROPS} />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} unit="°C" domain={["auto", "auto"]} />
                  <Tooltip {...CHART_TOOLTIP_PROPS} formatter={(v) => fmtTemp(v)} />
                  <Legend wrapperStyle={{ fontSize: "0.75rem" }} />
                  {SERIES_CONFIG.map((s) => (
                    <Line
                      key={s.key}
                      type="monotone"
                      dataKey={s.key}
                      name={s.label}
                      stroke={s.color}
                      strokeWidth={2}
                      dot={false}
                      connectNulls
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Daily Data Table */}
        {records.length > 0 && (
          <div className="theme-glass-card p-3 mb-3">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <h2 className="h6 fw-bold mb-0 text-dark">Daily Temperature Data ({records.length} rows)</h2>
            </div>
            <div className="table-responsive" style={{ maxHeight: "340px", overflow: "auto" }}>
              <table className="table table-hover align-middle theme-table mb-0 small">
                <thead style={{ position: "sticky", top: 0, zIndex: 2 }}>
                  <tr>
                    <th>Date</th>
                    <th className="text-end">T2M (°C)</th>
                    <th className="text-end">T2M_MAX (°C)</th>
                    <th className="text-end">T2M_MIN (°C)</th>
                    <th className="text-end">Range (°C)</th>
                    <th className="text-end">Dew Pt (°C)</th>
                    <th className="text-end">Wet Bulb (°C)</th>
                    <th className="text-end">Skin Temp (°C)</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((r) => (
                    <tr key={r.date}>
                      <td className="fw-semibold">{r.date}</td>
                      <td className="text-end fw-bold">{r.t2m ?? "-"}</td>
                      <td className="text-end text-danger fw-semibold">{r.t2m_max ?? "-"}</td>
                      <td className="text-end text-primary fw-semibold">{r.t2m_min ?? "-"}</td>
                      <td className="text-end">{r.t2m_range ?? "-"}</td>
                      <td className="text-end">{r.t2mdew ?? "-"}</td>
                      <td className="text-end">{r.t2mwet ?? "-"}</td>
                      <td className="text-end">{r.ts ?? "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Saved Datasets Archive */}
        <div className="theme-glass-card p-3">
          <div className="d-flex align-items-center justify-content-between mb-2">
            <h2 className="h6 fw-bold mb-0 text-dark d-flex align-items-center gap-2">
              <Database size={15} className="text-success" />
              <span>Saved Datasets in Database</span>
            </h2>
            <button type="button" className="btn btn-sm theme-btn-outline" onClick={loadSavedSummary} style={{ fontSize: "0.72rem" }}>
              Refresh
            </button>
          </div>
          <div className="table-responsive">
            <table className="table table-hover align-middle theme-table mb-0 small">
              <thead>
                <tr>
                  <th>City</th>
                  <th>Coordinates</th>
                  <th>Date Range</th>
                  <th className="text-end">Days</th>
                  <th>Source</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {savedDatasets.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center text-muted py-3">
                      No weather datasets saved yet. Fetch data from NASA POWER and click &ldquo;Save to DB&rdquo;.
                    </td>
                  </tr>
                ) : (
                  savedDatasets.map((ds) => (
                    <tr key={ds.city_key}>
                      <td className="fw-bold text-dark">{ds.city_name}</td>
                      <td className="text-secondary">{ds.latitude}, {ds.longitude}</td>
                      <td>{ds.min_date} to {ds.max_date}</td>
                      <td className="text-end fw-semibold">{ds.day_count}</td>
                      <td className="text-secondary">{ds.source || "-"}</td>
                      <td className="text-end">
                        <div className="d-inline-flex gap-1">
                          <button
                            type="button"
                            className="btn btn-sm theme-btn-outline py-0 px-2"
                            style={{ fontSize: "0.7rem" }}
                            onClick={() => handleLoadFromDb(ds)}
                          >
                            Load
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger py-0 px-2"
                            style={{ fontSize: "0.7rem" }}
                            onClick={() => handleDeleteDataset(ds)}
                            title="Delete saved dataset"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

