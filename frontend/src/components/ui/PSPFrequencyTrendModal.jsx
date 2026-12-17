import { useState } from "react";
import { RefreshCw, X } from "lucide-react";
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
import CalendarInput from "./CalendarInput";

const formatDate = (dateStr) => {
  if (!dateStr) return "-";
  const dt = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(dt.getTime())) return dateStr;
  return dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

const formatMetric = (value, decimals = 2) => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return "-";
  return parsed.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
};

const METRIC_MODES = [
  { id: "freq", label: "Max / Min / Avg (Hz)", decimals: 2 },
  { id: "fvi", label: "FVI", decimals: 4 },
  { id: "sd", label: "Standard Deviation (SD)", decimals: 4 },
];

export default function PSPFrequencyTrendModal({
  open,
  onClose,
  data,
  loading,
  error,
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  onLoad,
}) {
  const [metricMode, setMetricMode] = useState("freq");

  if (!open) return null;

  const activeMode = METRIC_MODES.find((m) => m.id === metricMode) || METRIC_MODES[0];
  const activeSeries =
    metricMode === "fvi"
      ? [{ key: "fvi", label: "FVI (Frequency Variation Index)", color: "#7C3AED" }]
      : metricMode === "sd"
        ? [{ key: "standard_deviation", label: "Standard Deviation (SD)", color: "#D97706" }]
        : data?.series || [];

  return (
    <div
      className="modal fade show d-block"
      style={{ backgroundColor: "rgba(15, 23, 42, 0.45)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div className="modal-dialog modal-xl modal-dialog-centered" onClick={(event) => event.stopPropagation()}>
        <div className="modal-content theme-glass-card border-0 p-3" style={{ borderRadius: "18px" }}>
          <div className="modal-header border-0 pb-2 d-flex justify-content-between align-items-start">
            <div>
              <h5 className="modal-title fw-bold text-dark mb-0">Frequency Max/Min Historical Trend</h5>
              <p className="small text-muted mb-0">Source: pspFrequencyProfileMaxMin.MAX_FREQ / MIN_FREQ.</p>
            </div>
            <button type="button" className="btn btn-sm theme-btn-outline" onClick={onClose}>
              <X size={16} />
            </button>
          </div>

          <div className="modal-body pt-2">
            <div className="d-flex align-items-end gap-2 flex-wrap mb-3">
              <div style={{ minWidth: "240px" }}>
                <label className="form-label small fw-bold text-secondary mb-1">Date Range</label>
                <CalendarInput
                  mode="range"
                  className="form-control theme-input"
                  value={startDate}
                  endValue={endDate}
                  onRangeChange={(start, end) => {
                    onStartDateChange(start);
                    onEndDateChange(end);
                  }}
                />
              </div>
              <button type="button" className="btn theme-btn-primary d-flex align-items-center gap-2" onClick={onLoad} disabled={loading}>
                <RefreshCw size={14} className={loading ? "animate-spin-custom" : ""} />
                <span>Load Trend</span>
              </button>
              <div className="btn-group ms-auto" role="group" aria-label="Frequency metric selector">
                {METRIC_MODES.map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    className={`btn btn-sm ${metricMode === mode.id ? "theme-btn-primary" : "theme-btn-outline"}`}
                    onClick={() => setMetricMode(mode.id)}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-3 border bg-white p-2" style={{ height: "420px" }}>
              {loading ? (
                <div className="d-flex align-items-center justify-content-center h-100">
                  <div className="spinner-border text-success spinner-border-sm me-2" role="status"></div>
                  <span className="small fw-bold text-secondary">Loading frequency trend...</span>
                </div>
              ) : error ? (
                <div className="alert alert-warning mb-0">{error}</div>
              ) : !data?.data?.length ? (
                <div className="d-flex align-items-center justify-content-center h-100 text-muted fw-semibold">
                  No frequency trend data found for selected range.
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.data} margin={{ top: 12, right: 20, left: 0, bottom: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="date" tickFormatter={formatDate} tick={{ fontSize: 11 }} />
                    <YAxis
                      domain={metricMode === "freq" ? ["dataMin - 0.05", "dataMax + 0.05"] : ["auto", "auto"]}
                      tick={{ fontSize: 11 }}
                    />
                    <Tooltip
                      labelFormatter={formatDate}
                      formatter={(value, name) => [formatMetric(value, activeMode.decimals), name]}
                    />
                    <Legend />
                    {activeSeries.map((series) => (
                      <Line
                        key={series.key}
                        type="monotone"
                        dataKey={series.key}
                        name={series.label}
                        stroke={series.color}
                        strokeWidth={2.2}
                        dot={data.data.length <= 180 ? { r: 2 } : false}
                        connectNulls
                      />
                    ))}
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
