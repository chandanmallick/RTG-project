import { useEffect, useMemo, useRef, useState } from "react";
import { Activity, AlertTriangle, Calendar, CheckCircle2, ChevronDown, ChevronRight, FileSpreadsheet, RefreshCw, TrendingUp, X } from "lucide-react";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import AppShell from "../components/layout/AppShell";
import CalendarInput from "../components/ui/CalendarInput";
import API from "../services/api";
import { CHART_GRID_PROPS, CHART_TOOLTIP_PROPS } from "../theme/chartTheme";

const todayIso = () => {
  const value = new Date();
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}-${String(value.getDate()).padStart(2, "0")}`;
};
const addDays = (dateStr, days) => {
  const dt = new Date(`${dateStr}T00:00:00`);
  dt.setDate(dt.getDate() + days);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
};

const formatDate = (dateStr) => {
  if (!dateStr) return "-";
  const dt = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(dt.getTime())) return dateStr;
  return dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

const formatValue = (value, unit) => {
  if (value === null || value === undefined || value === "") return "-";
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return "-";
  const decimals = unit === "MU" ? 3 : 0;
  return parsed.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
};

const diffTone = (value) => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || Math.abs(parsed) < 0.001) return { color: "#475569", background: "#F1F5F9" };
  return parsed > 0
    ? { color: "#B45309", background: "#FEF3C7" }
    : { color: "#047857", background: "#D1FAE5" };
};

const renderValueWithDiff = (value, operationalValue, unit, diffMode = "abs") => {
  if (value === null || value === undefined || value === "") return "-";
  const parsedVal = Number(value);
  if (!Number.isFinite(parsedVal)) return "-";

  const valStr = formatValue(parsedVal, unit);

  const parsedOp = Number(operationalValue);
  if (!Number.isFinite(parsedOp)) {
    return valStr;
  }

  const diff = parsedOp - parsedVal;
  const decimals = unit === "MU" ? 3 : 0;
  const tolerance = unit === "MU" ? 0.0005 : 0.5;

  let absStr = "";
  let diffColor = "#64748B";

  if (Math.abs(diff) < tolerance) {
    absStr = decimals === 3 ? "0.000" : "0";
    diffColor = "#64748B";
  } else if (diff > 0) {
    const formatted = Math.abs(diff).toLocaleString("en-IN", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    absStr = `+${formatted}`;
    diffColor = "#15803D"; // Green for increase
  } else {
    const formatted = Math.abs(diff).toLocaleString("en-IN", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    absStr = `-${formatted}`;
    diffColor = "#DC2626"; // Red for decrease
  }

  let pctStr = "-";
  if (Math.abs(parsedVal) >= 0.0001) {
    const pct = (diff / parsedVal) * 100;
    if (Math.abs(pct) < 0.005) {
      pctStr = "0.00%";
    } else if (pct > 0) {
      pctStr = `+${pct.toFixed(2)}%`;
    } else {
      pctStr = `${pct.toFixed(2)}%`;
    }
  }

  const diffStr = diffMode === "pct" ? pctStr : absStr;

  return (
    <span className="text-nowrap">
      <span>{valStr}</span>{" "}
      <span
        style={{
          fontSize: "0.72rem",
          fontWeight: 700,
          color: diffColor,
        }}
        title={`Difference from today (Operational - Reference): ${absStr} ${unit || ""} (${pctStr})`}
      >
        ({diffStr})
      </span>
    </span>
  );
};

const demandGroups = [
  {
    key: "max_demand",
    label: "Max Demand",
    color: "#E0F2FE",
    border: "#0284C7",
    columns: [
      ["time", "Time"],
      ["operational", "PSP"],
      ["yesterday", "Yesterday"],
      ["average_last_7_days", "Avg 7D"],
      ["same_day_last_week", "Last Week"],
      ["same_day_last_year", "Last Year"],
      ["hourly_status", "15min file"],
      ["curve", "Curve"],
      ["diff", "Diff"],
    ],
  },
  {
    key: "peak_demand",
    label: "Peak Demand",
    color: "#FEF3C7",
    border: "#D97706",
    columns: [
      ["operational", "PSP"],
      ["yesterday", "Yesterday"],
      ["average_last_7_days", "Avg 7D"],
      ["same_day_last_week", "Last Week"],
      ["same_day_last_year", "Last Year"],
      ["hourly_status", "15min file"],
      ["curve", "Curve"],
      ["diff", "Diff"],
    ],
  },
  {
    key: "off_peak_demand",
    label: "Off Peak",
    color: "#ECFDF5",
    border: "#059669",
    columns: [
      ["operational", "PSP"],
      ["yesterday", "Yesterday"],
      ["average_last_7_days", "Avg 7D"],
      ["same_day_last_week", "Last Week"],
      ["same_day_last_year", "Last Year"],
      ["hourly_status", "15min file"],
      ["curve", "Curve"],
      ["diff", "Diff"],
    ],
  },
  {
    key: "min_demand",
    label: "Min Demand",
    color: "#F3E8FF",
    border: "#7C3AED",
    columns: [
      ["hourly_api", "15min file"],
      ["curve", "Curve"],
    ],
  },
];

export default function PSPReportChecking() {
  const [dateStr, setDateStr] = useState(addDays(todayIso(), -1));
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [sourceRefreshLoading, setSourceRefreshLoading] = useState(false);
  const [activeTable, setActiveTable] = useState("energy");
  const [shortageTrendOpen, setShortageTrendOpen] = useState(false);
  const [shortageTrendLoading, setShortageTrendLoading] = useState(false);
  const [shortageTrendError, setShortageTrendError] = useState("");
  const [shortageTrend, setShortageTrend] = useState(null);
  const [trendStartDate, setTrendStartDate] = useState(addDays(todayIso(), -14));
  const [trendEndDate, setTrendEndDate] = useState(addDays(todayIso(), -1));
  const [trendState, setTrendState] = useState("ER");
  const [summaryModal, setSummaryModal] = useState(null);
  const [sevenDayChartModal, setSevenDayChartModal] = useState(null);
  const [blockwiseShortageModal, setBlockwiseShortageModal] = useState(null);
  const DEMAND_SHORTAGE_STATES = ["BIHAR", "DVC", "JHARKHAND", "ODISHA", "Railways_ER ISTS", "SIKKIM", "WEST BENGAL"];

  const loadDemandShortageRangePlot = async (targetState, startDt, endDt) => {
    setBlockwiseShortageModal((prev) => ({
      ...(prev || {}),
      mode: "range",
      state: targetState,
      startDate: startDt,
      endDate: endDt,
      loading: true,
      error: "",
    }));
    try {
      const res = await API.getPspDemandShortageRange(targetState, startDt, endDt);
      if (!res?.success) {
        setBlockwiseShortageModal((prev) => ({
          ...(prev || {}),
          loading: false,
          error: res?.message || "Failed to load 15-min Demand & Shortage data.",
          series: [],
        }));
        return;
      }
      setBlockwiseShortageModal((prev) => ({
        ...(prev || {}),
        mode: "range",
        state: res.state || targetState,
        startDate: res.start_date || startDt,
        endDate: res.end_date || endDt,
        loading: false,
        error: "",
        daysFound: res.days_found,
        daysMissing: res.days_missing,
        peakDemandMw: res.peak_demand_mw,
        peakMw: res.peak_shortage_mw,
        nonzeroBlocks: res.nonzero_shortage_blocks,
        series: res.data || [],
      }));
    } catch (err) {
      setBlockwiseShortageModal((prev) => ({
        ...(prev || {}),
        loading: false,
        error: err?.response?.data?.message || err.message || "Failed to load 15-min Demand & Shortage data.",
        series: [],
      }));
    }
  };

  const openDemandShortageRangeModal = (defaultState = "BIHAR") => {
    const endDt = data?.date || dateStr || todayIso();
    const startDt = addDays(endDt, -6);
    loadDemandShortageRangePlot(defaultState, startDt, endDt);
  };
  const [excelCompareOpen, setExcelCompareOpen] = useState(false);
  const [excelCompareLoading, setExcelCompareLoading] = useState(false);
  const [excelCompareError, setExcelCompareError] = useState("");
  const [excelCompareData, setExcelCompareData] = useState(null);
  const [excelCompareSection, setExcelCompareSection] = useState("ALL");
  const [excelCompareMismatchesOnly, setExcelCompareMismatchesOnly] = useState(false);
  const [excelDeepOpen, setExcelDeepOpen] = useState(false);
  const [excelDeepLoading, setExcelDeepLoading] = useState(false);
  const [excelDeepError, setExcelDeepError] = useState("");
  const [excelDeepData, setExcelDeepData] = useState(null);
  const [excelDeepTab, setExcelDeepTab] = useState("3A");
  const [excelDeepMismatchesOnly, setExcelDeepMismatchesOnly] = useState(false);
  const [curveDiffModal, setCurveDiffModal] = useState(null);

  const loadCurveDiffTrend = async (stateName, metricKey, startDt, endDt) => {
    setCurveDiffModal({
      state: stateName,
      metric: metricKey,
      startDate: startDt,
      endDate: endDt,
      tolerancePct: metricKey === "schedule" ? 0.5 : 2.0,
      loading: true,
      error: "",
      rows: [],
    });
    try {
      const res = await API.getPsp2ACurveDiffTrend({
        state: stateName,
        metric: metricKey,
        startDate: startDt,
        endDate: endDt,
      });
      if (!res?.success) throw new Error(res?.message || "Failed to load Curve vs PSP trend.");
      setCurveDiffModal((prev) => ({
        ...prev,
        loading: false,
        tolerancePct: res.tolerance_pct,
        rows: res.rows || [],
      }));
    } catch (err) {
      setCurveDiffModal((prev) => ({
        ...prev,
        loading: false,
        error: err?.response?.data?.message || err?.message || "Error loading trend.",
      }));
    }
  };

  const openCurveDiffModal = (stateName, metricKey) => {
    const endDt = data?.date || dateStr || todayIso();
    const startDt = addDays(endDt, -6);
    loadCurveDiffTrend(stateName, metricKey, startDt, endDt);
  };
  const [highestRecords, setHighestRecords] = useState([]);
  const [diffDisplayMode, setDiffDisplayMode] = useState("abs");
  const detailSectionRef = useRef(null);

  const loadReport = async (nextDate = dateStr, includeCurve = false) => {
    try {
      setLoading(true);
      setError("");
      const [res, ppRes] = await Promise.all([
        API.getPspReportChecking(nextDate, includeCurve),
        API.getPspPowerPosition(nextDate).catch(() => null),
      ]);
      if (!res.success) throw new Error(res.message || "Unable to load report checking data");
      setData(res);
      setHighestRecords(ppRes?.success ? (ppRes.rows || []) : []);
      if (res.tables?.length && activeTable !== "highest_records" && !res.tables.some((table) => table.key === activeTable)) {
        setActiveTable(res.tables[0].key);
      }
    } catch (err) {
      console.error("Error loading PSP report checking:", err);
      setError(err.message || "Unable to load PSP report checking data.");
      setData(null);
      setHighestRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReport(dateStr);
  }, []);

  useEffect(() => {
    setExcelCompareData(null);
    setExcelCompareError("");
    setExcelDeepData(null);
    setExcelDeepError("");
  }, [dateStr]);

  const handleRunExcelDeepCheck = async () => {
    try {
      setExcelDeepOpen(true);
      setExcelDeepLoading(true);
      setExcelDeepError("");
      const res = await API.getPspExcelDeepCheck(dateStr);
      if (!res.success) throw new Error(res.message || "Failed to run PSP Excel deep check");
      if (!res.available) {
        setExcelDeepData(null);
        setExcelDeepError(res.error || "PSP Excel file not found for this date.");
        return;
      }
      setExcelDeepData(res);
    } catch (err) {
      setExcelDeepError(err.message || "Error running on-the-fly Excel deep check.");
      setExcelDeepData(null);
    } finally {
      setExcelDeepLoading(false);
    }
  };

  const handleRunExcelCompare = async () => {
    try {
      setExcelCompareOpen(true);
      setExcelCompareLoading(true);
      setExcelCompareError("");
      const res = await API.getPspExcelCompare(dateStr);
      if (!res.success) throw new Error(res.message || "Failed to compare PSP Excel");
      if (!res.available) {
        setExcelCompareData(null);
        setExcelCompareError(res.error || "PSP Excel file not found for this date.");
        return;
      }
      setExcelCompareData(res);
    } catch (err) {
      setExcelCompareError(err.message || "Error running on-the-fly Excel comparison.");
      setExcelCompareData(null);
    } finally {
      setExcelCompareLoading(false);
    }
  };

  const refreshSourcesAndLoad = async () => {
    try {
      setSourceRefreshLoading(true);
      setError("");
      const res = await API.refreshPspSources(dateStr);
      if (!res.success) {
        const failedKeys = Object.keys(res.failed || {});
        throw new Error(
          failedKeys.length
            ? `Source refresh completed with failures: ${failedKeys.join(", ")}`
            : res.message || "Source refresh failed."
        );
      }
      await loadReport(res.date || dateStr);
    } catch (err) {
      console.error("Error refreshing PSP sources:", err);
      setError(err.message || "Unable to refresh PSP source data.");
      await loadReport(dateStr);
    } finally {
      setSourceRefreshLoading(false);
    }
  };

  const loadShortageTrend = async (
    start = trendStartDate,
    end = trendEndDate,
    state = trendState
  ) => {
    try {
      setShortageTrendLoading(true);
      setShortageTrendError("");
      const res = await API.getPspShortageTrend(start, end, state);
      if (!res.success) throw new Error(res.message || "Unable to load shortage trend");
      setShortageTrend(res);
    } catch (err) {
      console.error("Error loading shortage trend:", err);
      setShortageTrendError(err.message || "Unable to load shortage trend.");
    } finally {
      setShortageTrendLoading(false);
    }
  };

  const openShortageTrend = () => {
    setShortageTrendOpen(true);
    loadShortageTrend();
  };

  const tables = data?.tables || [];
  const table = useMemo(
    () => tables.find((item) => item.key === activeTable) || tables[0],
    [activeTable, tables]
  );
  const showCurveColumns = table?.include_curve_columns !== false;
  const isShortageTable = table?.table_type === "shortage";
  const isShortageCrossCheckTable = table?.table_type === "shortage_crosscheck";
  const isDemandTable = table?.table_type === "demand";
  const isTransnationalTable = table?.table_type === "transnational";
  const isHighestRecordsTable = activeTable === "highest_records";
  const checkSummary = useMemo(() => {
    if (!data) return null;

    const groups = [];
    const addGroup = (key, label, count, detail, severity = "danger", options = {}) => {
      groups.push({ key, label, count, detail, severity, ...options });
    };

    const frequencyTotal = Number(data.frequency_check?.total_band_percent);
    const frequencyOk = Number.isFinite(frequencyTotal) && Math.abs(frequencyTotal - 100) <= 0.05;
    addGroup(
      "frequency_sum",
      "Frequency Sum Check",
      frequencyOk ? 0 : 1,
      Number.isFinite(frequencyTotal)
        ? `FREQ4 + FREQ5 + FREQ7 = ${frequencyTotal.toFixed(2)}%`
        : "Frequency band data not available",
      frequencyOk ? "success" : "danger",
      {
        columns: ["Check", "Value", "Status"],
        rows: [{
          Check: "FREQ4 + FREQ5 + FREQ7",
          Value: Number.isFinite(frequencyTotal) ? `${frequencyTotal.toFixed(2)}%` : "-",
          Status: frequencyOk ? "OK" : "Check",
        }],
      }
    );

    const demandTable = (data.tables || []).find((item) => item.table_type === "demand");
    const demandRows = demandTable?.rows || [];
    const demand15mSections = [
      ["max_demand", "Max Demand"],
      ["peak_demand", "Peak Demand"],
      ["off_peak_demand", "Off Peak"],
    ];
    const demand15mMismatches = [];
    demandRows.forEach((row) => {
      demand15mSections.forEach(([key, label]) => {
        if (row[`${key}_hourly_status`] === false) {
          demand15mMismatches.push({
            state: row.state,
            section: label,
            time: row[`${key}_time`] || "-",
            psp: row[`${key}_operational`],
            file15m: row[`${key}_15m_file`] ?? row[`${key}_hourly_api`],
            reason: row[`${key}_hourly_reason`] || "-",
          });
        }
      });
    });
    const mismatchStates = [...new Set(demand15mMismatches.map((m) => m.state))];
    addGroup(
      "hourly_demand",
      "15-Min Demand Match",
      demand15mMismatches.length,
      demand15mMismatches.length
        ? mismatchStates.slice(0, 4).join(", ")
        : "All 15-min file demand values match within tolerance",
      demand15mMismatches.length ? "danger" : "success",
      {
        tableKey: demandTable?.key,
        columns: ["State", "Section", "Time", "PSP MW", "15min file MW", "Reason"],
        rows: demand15mMismatches.map((item) => ({
          State: item.state,
          Section: item.section,
          Time: item.time,
          "PSP MW": formatValue(item.psp, "MW"),
          "15min file MW": formatValue(item.file15m, "MW"),
          Reason: item.reason,
        })),
      }
    );

    const transnationalTable = (data.tables || []).find((item) => item.table_type === "transnational");
    const transnationalRows = transnationalTable?.rows || [];
    const transnationalFailures = transnationalRows.filter((row) => row.status && row.status !== "OK");
    addGroup(
      "transnational",
      "Transnational Logic",
      transnationalFailures.length,
      transnationalFailures.length
        ? transnationalFailures.map((row) => row.name).slice(0, 4).join(", ")
        : "Day order and schedule checks passed",
      transnationalFailures.length ? "danger" : "success",
      {
        tableKey: transnationalTable?.key,
        columns: ["Name", "Status", "Day Order", "Schedule", "Remarks"],
        rows: transnationalFailures.map((row) => ({
          Name: row.name,
          Status: row.status || "-",
          "Day Order": row.day_order_ok === false ? "Check" : "OK",
          Schedule: row.schedule_actual_ok === false ? "Check" : "OK",
          Remarks: row.remarks || "-",
        })),
      }
    );

    const shortageTable = (data.tables || []).find((item) => item.table_type === "shortage");
    const shortageRows = shortageTable?.rows || [];
    const shortagePositive = shortageRows.filter((row) =>
      ["day_shortage", "max_demand_shortage", "peak_shortage", "off_peak_shortage"].some((key) => Number(row[key]) > 0)
    );
    addGroup(
      "shortage_sign",
      "Shortage Sign",
      shortagePositive.length,
      shortagePositive.length
        ? shortagePositive.map((row) => row.state).slice(0, 4).join(", ")
        : "All shortage values are negative or zero",
      shortagePositive.length ? "danger" : "success",
      {
        tableKey: shortageTable?.key,
        columns: ["State", "Day MU", "Max MW", "Peak MW", "Off Peak MW"],
        rows: shortagePositive.map((row) => ({
          State: row.state,
          "Day MU": formatValue(row.day_shortage, "MU"),
          "Max MW": formatValue(row.max_demand_shortage, "MW"),
          "Peak MW": formatValue(row.peak_shortage, "MW"),
          "Off Peak MW": formatValue(row.off_peak_shortage, "MW"),
        })),
      }
    );

    const curveVarianceRows = [];
    (data.tables || []).forEach((item) => {
      if (item.table_type === "demand") {
        (item.rows || []).forEach((row) => {
          [
            ["max_demand_diff", "Max Demand"],
            ["peak_demand_diff", "Peak Demand"],
            ["off_peak_demand_diff", "Off Peak"],
          ].forEach(([key, label]) => {
            const value = Number(row[key]);
            if (Number.isFinite(value) && Math.abs(value) > 1) {
              curveVarianceRows.push({
                Table: item.title,
                Item: row.state,
                Field: label,
                Difference: formatValue(value, "MW"),
                Unit: "MW",
              });
            }
          });
        });
        return;
      }
      if (item.include_curve_columns === false) return;
      (item.rows || []).forEach((row) => {
        const value = Number(row.difference_operational_vs_curve);
        const tolerance = item.unit === "MU" ? 0.01 : 1;
        if (Number.isFinite(value) && Math.abs(value) > tolerance) {
          curveVarianceRows.push({
            Table: item.title,
            Item: row.state || row.name || "-",
            Field: "Operational - Curve",
            Difference: formatValue(value, item.unit),
            Unit: item.unit || "-",
          });
        }
      });
    });
    addGroup(
      "curve_variance",
      "Curve Variance",
      curveVarianceRows.length,
      data.curve?.available
        ? "Operational and curve-file figures outside tolerance"
        : "Curve file not loaded for variance check",
      curveVarianceRows.length ? "warning" : "success",
      {
        tableKey: demandTable?.key,
        columns: ["Table", "Item", "Field", "Difference", "Unit"],
        rows: curveVarianceRows,
      }
    );

    const violationCount = groups
      .filter((group) => group.severity !== "success")
      .reduce((sum, group) => sum + group.count, 0);

    return { groups, violationCount };
  }, [data]);

  const openSummaryDetails = (group) => {
    setSummaryModal(group);
    if (group.tableKey) setActiveTable(group.tableKey);
  };

  const showSummaryInTable = () => {
    if (summaryModal?.tableKey) setActiveTable(summaryModal.tableKey);
    setSummaryModal(null);
    setTimeout(() => {
      detailSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  return (
    <AppShell>
      <div className="container-fluid theme-page-container ui-kit-page" style={{ padding: "24px" }}>
        <div
          className="theme-glass-card position-relative overflow-hidden border-0 text-white mb-3"
          style={{
            background: "linear-gradient(135deg, #022726 0%, #03624C 55%, #17876D 100%)",
            borderRadius: "18px",
            padding: "18px 22px",
          }}
        >
          <div className="d-flex align-items-center justify-content-between gap-3 flex-wrap position-relative">
            <div>
              <div
                className="badge rounded-pill fw-bold text-dark mb-2"
                style={{ backgroundColor: "#00DF81", fontSize: "0.68rem", letterSpacing: "0.05em" }}
              >
                <Activity size={11} className="me-1 align-text-bottom" />
                PSP REPORT CHECK
              </div>
              <h1 className="fw-bold mb-1" style={{ fontSize: "1.42rem" }}>
                PSP Report Checking
              </h1>
              <p className="mb-0" style={{ color: "#D1FAE5", fontSize: "0.8rem" }}>
                Operational PSP values compared with recent history and 30-second curve file calculations.
              </p>
            </div>
            <div className="d-flex align-items-end gap-2 flex-wrap">
              <div>
                <label className="form-label small fw-bold mb-1" style={{ color: "#D1FAE5" }}>Operational Date</label>
                <CalendarInput className="form-control theme-input" value={dateStr} onChange={setDateStr} style={{ minWidth: "160px" }} />
              </div>
              <button
                className="btn theme-btn-action d-flex align-items-center gap-2"
                onClick={() => loadReport(dateStr)}
                disabled={loading || sourceRefreshLoading}
              >
                <RefreshCw size={14} className={loading ? "animate-spin-custom" : ""} />
                <span>Load Check</span>
              </button>
              <button
                className="btn theme-btn-outline d-flex align-items-center gap-2"
                onClick={refreshSourcesAndLoad}
                disabled={loading || sourceRefreshLoading}
                style={{ backgroundColor: "rgba(255,255,255,0.92)" }}
              >
                <FileSpreadsheet size={14} className={sourceRefreshLoading ? "animate-spin-custom" : ""} />
                <span>Fetch Sources & Recalculate</span>
              </button>
            </div>
          </div>
        </div>

        <div className="theme-glass-card p-3 mb-3">
          <div className="d-flex align-items-start justify-content-between gap-3 flex-wrap mb-3">
            <div>
              <h2 className="h6 fw-bold mb-1 text-dark d-flex align-items-center gap-2">
                {checkSummary?.violationCount ? (
                  <AlertTriangle size={17} className="text-danger" />
                ) : (
                  <CheckCircle2 size={17} className="text-success" />
                )}
                <span>Summary of Violated Figures / Logic</span>
              </h2>
              <p className="small text-muted mb-0" style={{ fontSize: "0.73rem" }}>
                Front summary for PSP report-check exceptions. Detailed tables are available below.
              </p>
            </div>
            <div
              className={`rounded-3 px-3 py-2 fw-bold ${checkSummary?.violationCount ? "text-danger" : "text-success"}`}
              style={{
                backgroundColor: checkSummary?.violationCount ? "#FEE2E2" : "#DCFCE7",
                minWidth: "130px",
                textAlign: "center",
              }}
            >
              <span className="d-block" style={{ fontSize: "1.35rem", lineHeight: 1 }}>
                {checkSummary?.violationCount ?? "-"}
              </span>
              <span className="d-block" style={{ fontSize: "0.68rem" }}>
                Open Items
              </span>
            </div>
          </div>

          <div className="d-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "10px" }}>
            {(checkSummary?.groups || []).map((group) => {
              const tone = group.severity === "success"
                ? { bg: "#F0FDF4", border: "#22C55E", text: "#15803D" }
                : group.severity === "warning"
                  ? { bg: "#FFFBEB", border: "#F59E0B", text: "#B45309" }
                  : { bg: "#FEF2F2", border: "#EF4444", text: "#B91C1C" };
              return (
                <div
                  key={group.key}
                  className="rounded-3 border bg-white p-2"
                  role="button"
                  tabIndex={0}
                  onClick={() => openSummaryDetails(group)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openSummaryDetails(group);
                    }
                  }}
                  style={{
                    borderLeft: `4px solid ${tone.border}`,
                    cursor: "pointer",
                    transition: "transform 0.16s ease, box-shadow 0.16s ease",
                  }}
                  title="Open detail"
                >
                  <div className="d-flex align-items-center justify-content-between gap-2">
                    <span className="fw-bold text-dark" style={{ fontSize: "0.78rem" }}>{group.label}</span>
                    <span
                      className="fw-bold rounded-pill px-2 py-1"
                      style={{ backgroundColor: tone.bg, color: tone.text, fontSize: "0.72rem" }}
                    >
                      {group.count}
                    </span>
                  </div>
                  <div className="text-secondary mt-1 text-truncate" title={group.detail} style={{ fontSize: "0.69rem" }}>
                    {group.detail}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="row g-3 mb-3">
          <div className="col-12 col-lg-8">
            <div className="theme-glass-card p-3 h-100">
              <div className="d-flex align-items-center gap-2 mb-1">
                <Calendar size={16} className="text-success" />
                <h2 className="h6 fw-bold mb-0 text-dark">Comparison Basis</h2>
              </div>
              <div className="row g-2 mt-1">
                {[
                  ["Operational Day", formatDate(data?.date || dateStr)],
                  ["Yesterday (D-2)", formatDate(addDays(data?.date || dateStr, -1))],
                  ["Average Window", "Previous 7 available days"],
                  ["Same Day Last Week", formatDate(addDays(data?.date || dateStr, -7))],
                  ["Same Day Last Year", formatDate(`${Number((data?.date || dateStr).slice(0, 4)) - 1}${(data?.date || dateStr).slice(4)}`)],
                ].map(([label, value]) => (
                  <div key={label} className="col-6 col-md-4 col-xl">
                    <div className="p-2 rounded-3 bg-light border border-light-subtle h-100">
                      <span className="d-block text-muted small fw-bold">{label}</span>
                      <span className="d-block text-dark fw-bold" style={{ fontSize: "0.84rem" }}>{value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-4">
            <div className="theme-glass-card p-3 h-100">
              <div className="d-flex align-items-center gap-2 mb-2">
                <FileSpreadsheet size={16} className={data?.curve?.available ? "text-success" : "text-warning"} />
                <h2 className="h6 fw-bold mb-0 text-dark">Curve File Source</h2>
              </div>
              {data?.curve?.available ? (
                <div className="d-flex align-items-start gap-2">
                  <CheckCircle2 size={16} className="text-success mt-1" />
                  <div>
                    <div className="fw-bold text-dark" style={{ fontSize: "0.82rem" }}>{data.curve.file}</div>
                    <div className="text-secondary" style={{ fontSize: "0.72rem", wordBreak: "break-all" }}>
                      {data.curve.path}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="d-flex align-items-start gap-2">
                  <AlertTriangle size={16} className="text-warning mt-1" />
                  <div className="text-secondary fw-semibold" style={{ fontSize: "0.76rem" }}>
                    {data?.curve?.message || error || "Use Fetch Sources & Recalculate to cache Excel-derived curve values in Mongo."}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="theme-glass-card p-3" ref={detailSectionRef}>
          <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap mb-3">
            <div>
              <h2 className="h6 fw-bold mb-0 text-dark">Report Checking Tables</h2>
              <p className="small text-muted mb-0" style={{ fontSize: "0.73rem" }}>
                {isHighestRecordsTable ? "So far highest Demand met (MW) & Energy met (MU) for ER & each state (source: PSP State-wise Demand & Energy Comparison)." : (table?.source_key || "Curve energy is calculated as sum of 30-second MW samples divided by 120000.")}
              </p>
            </div>
            <div className="d-flex gap-2 flex-wrap align-items-center">
              <div
                className="btn-group btn-group-sm"
                role="group"
                aria-label="Toggle bracket difference display"
                title="Switch bracketed difference between absolute (MW/MU) and percentage (%)"
              >
                <button
                  type="button"
                  className={`btn btn-sm ${diffDisplayMode === "abs" ? "btn-dark text-white fw-bold" : "btn-outline-secondary"}`}
                  onClick={() => setDiffDisplayMode("abs")}
                  style={{ fontSize: "0.72rem", padding: "5px 9px" }}
                >
                  Diff: MW/MU
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${diffDisplayMode === "pct" ? "btn-dark text-white fw-bold" : "btn-outline-secondary"}`}
                  onClick={() => setDiffDisplayMode("pct")}
                  style={{ fontSize: "0.72rem", padding: "5px 9px" }}
                >
                  Diff: %
                </button>
              </div>
              <button
                type="button"
                className="btn btn-sm theme-btn-outline d-flex align-items-center gap-1"
                onClick={openShortageTrend}
                style={{ fontSize: "0.72rem", padding: "5px 10px" }}
              >
                <TrendingUp size={13} />
                <span>Shortage Trend</span>
              </button>
              <button
                type="button"
                className="btn btn-sm theme-btn-outline d-flex align-items-center gap-1"
                onClick={() => openDemandShortageRangeModal("BIHAR")}
                title="Plot 15-min Demand & Shortage from Excel for any state and date range"
                style={{ fontSize: "0.72rem", padding: "5px 10px" }}
              >
                <Activity size={13} />
                <span>15-Min Demand &amp; Shortage Plot</span>
              </button>
              {tables.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className={`btn btn-sm ${!isHighestRecordsTable && item.key === table?.key ? "theme-btn-primary" : "theme-btn-outline"}`}
                  onClick={() => setActiveTable(item.key)}
                  style={{ fontSize: "0.72rem", padding: "5px 10px" }}
                >
                  {item.title}
                </button>
              ))}
              <button
                type="button"
                className={`btn btn-sm ${isHighestRecordsTable ? "theme-btn-primary" : "theme-btn-outline"}`}
                onClick={() => setActiveTable("highest_records")}
                style={{ fontSize: "0.72rem", padding: "5px 10px" }}
              >
                Highest Records (ER &amp; States)
              </button>
            </div>
          </div>

          {loading ? (
            <div className="d-flex align-items-center justify-content-center py-5">
              <div className="spinner-border text-success spinner-border-sm me-2" role="status"></div>
              <span className="small fw-bold text-secondary">Loading PSP checking data...</span>
            </div>
          ) : error ? (
            <div className="alert alert-warning mb-0">{error}</div>
          ) : !isHighestRecordsTable && !table ? (
            <div className="text-center text-muted fw-semibold py-5">No report checking data loaded.</div>
          ) : (
            <div className="table-responsive" style={{ maxHeight: "62vh", overflow: "auto" }}>
              <table className="table table-hover align-middle theme-table mb-0" style={{ minWidth: isHighestRecordsTable ? "1180px" : isShortageTable ? "820px" : isShortageCrossCheckTable ? "880px" : isDemandTable ? "2150px" : isTransnationalTable ? "1280px" : "1180px" }}>
                <thead style={{ position: "sticky", top: 0, zIndex: 2 }}>
                  {isHighestRecordsTable ? (
                    <tr>
                      <th style={{ width: "160px" }}>Constituent</th>
                      <th className="text-end">Operational Demand (MW)</th>
                      <th className="text-end">So Far Highest Demand Met (MW)</th>
                      <th>Highest Demand Date &amp; Time</th>
                      <th className="text-end">Diff vs Highest (MW / %)</th>
                      <th className="text-end">Operational Energy (MU)</th>
                      <th className="text-end">So Far Highest Energy Met (MU)</th>
                      <th>Highest Energy Date</th>
                      <th className="text-end">Diff vs Highest (MU / %)</th>
                    </tr>
                  ) : isDemandTable ? (
                    <>
                      <tr>
                        <th style={{ width: "150px", background: "#F8FAFC" }}>Constituent</th>
                        {demandGroups.map((group) => (
                          <th
                            key={group.key}
                            className="text-center"
                            colSpan={group.columns.length}
                            style={{ background: group.color, borderTop: `3px solid ${group.border}` }}
                          >
                            {group.label}
                          </th>
                        ))}
                      </tr>
                      <tr>
                        <th></th>
                        {demandGroups.flatMap((group) =>
                          group.columns.map(([, label]) => (
                            <th key={`${group.key}-${label}`} className="text-end" style={{ background: group.color }}>
                              {label}
                            </th>
                          ))
                        )}
                      </tr>
                    </>
                  ) : isTransnationalTable ? (
                    <tr>
                      <th>Type</th>
                      <th>Name</th>
                      <th className="text-end">Day Peak</th>
                      <th className="text-end">Day Avg</th>
                      <th className="text-end">Day Min</th>
                      <th className="text-end">Scheduled EX</th>
                      <th className="text-end">Actual EX</th>
                      <th className="text-end">Diff %</th>
                      <th>Day Order</th>
                      <th>Schedule</th>
                      <th>Status</th>
                      <th>Remarks</th>
                    </tr>
                  ) : isShortageTable ? (
                    <tr>
                      {(table.columns || []).map((column) => (
                        <th key={column.key} className={column.key === "state" ? "" : "text-end"} title={column.source || ""}>
                          {column.label}
                        </th>
                      ))}
                    </tr>
                  ) : isShortageCrossCheckTable ? (
                    <tr>
                      <th style={{ width: "180px" }}>Constituent</th>
                      <th className="text-end" title="Report on energy shortage_ERLDC_ddmmyyyy.xlsx">Excel Energy Shortage (MU)</th>
                      <th className="text-end" title="RTG_DB > psp_data > pspstateloaddetailsER > SHORTAGE">PSP Shortage (MU)</th>
                      <th className="text-end">Diff (MU)</th>
                      <th className="text-end" title="DemandAndShortageData_dd_mm_yyyy.xlsx">Peak 15-Min Shortage (MW)</th>
                      <th className="text-center">Status</th>
                    </tr>
                  ) : (
                    <tr>
                      <th style={{ width: "170px" }}>Constituent</th>
                      <th className="text-end">Operational Day</th>
                      <th className="text-end" title={`1 day prior: ${formatDate(addDays(data?.date || dateStr, -1))}`}>Yesterday</th>
                      <th className="text-end">Avg Last 7 Days</th>
                      <th className="text-end">Same Day Last Week</th>
                      <th className="text-end">Same Day Last Year</th>
                      {showCurveColumns && <th className="text-end">Curve File</th>}
                      {showCurveColumns && <th className="text-end">Operational - Curve</th>}
                    </tr>
                  )}
                </thead>
                <tbody>
                  {isHighestRecordsTable ? (
                    highestRecords.length === 0 ? (
                      <tr>
                        <td colSpan={9} className="text-center text-muted py-4">No highest record data available for this date.</td>
                      </tr>
                    ) : (
                      highestRecords.map((row) => (
                        <tr key={row.constituent}>
                          <td className="fw-bold text-dark">{row.constituent}</td>
                          <td className="text-end fw-semibold">
                            {formatValue(row.daily_demand, "MW")}
                            {row.daily_demand_time ? <div className="small text-muted" style={{ fontSize: "0.68rem" }}>{row.daily_demand_time}</div> : null}
                          </td>
                          <td className="text-end fw-bold text-primary">{formatValue(row.all_time_demand, "MW")}</td>
                          <td className="small text-secondary">
                            {formatDate(row.all_time_demand_date)}{row.all_time_demand_time ? ` • ${row.all_time_demand_time}` : ""}
                          </td>
                          <td className="text-end">
                            <span
                              className={`fw-bold rounded-pill px-2 py-1 ${row.demand_break ? "bg-success-subtle text-success" : "bg-light text-secondary"}`}
                              style={{ fontSize: "0.72rem" }}
                            >
                              {row.demand_break ? "NEW HIGH • " : ""}
                              {row.demand_diff_mw > 0 ? "+" : ""}{formatValue(row.demand_diff_mw, "MW")} ({row.demand_diff_pct > 0 ? "+" : ""}{Number(row.demand_diff_pct || 0).toFixed(2)}%)
                            </span>
                          </td>
                          <td className="text-end fw-semibold">{formatValue(row.daily_energy, "MU")}</td>
                          <td className="text-end fw-bold text-success">{formatValue(row.all_time_energy, "MU")}</td>
                          <td className="small text-secondary">{formatDate(row.all_time_energy_date)}</td>
                          <td className="text-end">
                            <span
                              className={`fw-bold rounded-pill px-2 py-1 ${row.energy_break ? "bg-success-subtle text-success" : "bg-light text-secondary"}`}
                              style={{ fontSize: "0.72rem" }}
                            >
                              {row.energy_break ? "NEW HIGH • " : ""}
                              {row.energy_diff_mu > 0 ? "+" : ""}{formatValue(row.energy_diff_mu, "MU")} ({row.energy_diff_pct > 0 ? "+" : ""}{Number(row.energy_diff_pct || 0).toFixed(2)}%)
                            </span>
                          </td>
                        </tr>
                      ))
                    )
                  ) : table.rows.map((row) => {
                    const tone = diffTone(row.difference_operational_vs_curve);
                    if (isDemandTable) {
                      return (
                        <tr key={row.state}>
                          <td className="fw-bold text-dark">{row.state}</td>
                          {demandGroups.flatMap((group) =>
                            group.columns.map(([suffix]) => {
                              if (suffix === "hourly_status") {
                                const status = row[`${group.key}_hourly_status`];
                                const reason = row[`${group.key}_hourly_reason`] || "";
                                const hourlyValue = row[`${group.key}_15m_file`] ?? row[`${group.key}_hourly_api`];
                                if (status === true) {
                                  return (
                                    <td key={`${group.key}-${suffix}`} className="text-center">
                                      <span
                                        className="fw-bold text-success"
                                        style={{ fontSize: "0.88rem", cursor: "help" }}
                                        title={reason}
                                      >
                                        ✓
                                      </span>
                                    </td>
                                  );
                                }
                                if (status === false) {
                                  return (
                                    <td key={`${group.key}-${suffix}`} className="text-end">
                                      <span
                                        className="fw-bold text-danger psp-mismatch-blink"
                                        style={{ fontSize: "0.72rem", cursor: "help" }}
                                        title={reason}
                                      >
                                        {formatValue(hourlyValue, "MW")}
                                      </span>
                                    </td>
                                  );
                                }
                                return (
                                  <td key={`${group.key}-${suffix}`} className="text-center">
                                    <span
                                      className="fw-semibold text-secondary"
                                      style={{ fontSize: "0.72rem", cursor: reason ? "help" : "default" }}
                                      title={reason}
                                    >
                                      -
                                    </span>
                                  </td>
                                );
                              }
                              const value = row[`${group.key}_${suffix}`];
                              if (suffix === "time") {
                                return (
                                  <td key={`${group.key}-${suffix}`} className="text-end text-secondary fw-semibold">
                                    {value || "-"}
                                  </td>
                                );
                              }
                              if (suffix === "hourly_diff") {
                                const tone = diffTone(value);
                                const isMismatch = row[`${group.key}_hourly_status`] === false || (value !== null && value !== undefined && Number(value) >= 0.001);
                                return (
                                  <td key={`${group.key}-${suffix}`} className="text-end">
                                    <span
                                      className={`fw-bold rounded-pill px-2 py-1${isMismatch ? " psp-mismatch-blink" : ""}`}
                                      style={{ color: tone.color, backgroundColor: tone.background, fontSize: "0.72rem" }}
                                    >
                                      {formatValue(value, "MW")}
                                    </span>
                                  </td>
                                );
                              }
                              if (suffix === "diff") {
                                const tone = diffTone(value);
                                const isMismatch = value !== null && value !== undefined && Number(value) >= 0.001;
                                return (
                                  <td key={`${group.key}-${suffix}`} className="text-end">
                                    <span
                                      className={`fw-bold rounded-pill px-2 py-1${isMismatch ? " psp-mismatch-blink" : ""}`}
                                      style={{ color: tone.color, backgroundColor: tone.background, fontSize: "0.72rem" }}
                                    >
                                      {formatValue(value, "MW")}
                                    </span>
                                  </td>
                                );
                              }
                              if (["yesterday", "average_last_7_days", "same_day_last_week", "same_day_last_year"].includes(suffix)) {
                                const operationalValue = row[`${group.key}_operational`];
                                const sevenDaySeries = suffix === "average_last_7_days" ? row[`${group.key}_last_7_days_series`] : null;
                                const canOpenSevenDay = suffix === "average_last_7_days" && Array.isArray(sevenDaySeries) && sevenDaySeries.length > 0;
                                return (
                                  <td
                                    key={`${group.key}-${suffix}`}
                                    className="text-end"
                                    style={canOpenSevenDay ? { cursor: "pointer" } : undefined}
                                    title={canOpenSevenDay ? `Click to view 7-day ${group.label} graph for ${row.state}` : undefined}
                                    onClick={canOpenSevenDay ? () => setSevenDayChartModal({
                                      state: row.state,
                                      metricLabel: group.label,
                                      unit: "MW",
                                      avgValue: value,
                                      operationalValue,
                                      color: group.border || "#0284C7",
                                      series: sevenDaySeries,
                                    }) : undefined}
                                  >
                                    <div className={canOpenSevenDay ? "d-inline-flex align-items-center gap-1 justify-content-end" : undefined}>
                                      {canOpenSevenDay && <TrendingUp size={12} style={{ color: group.border || "#0284C7", flexShrink: 0 }} />}
                                      {renderValueWithDiff(value, operationalValue, "MW", diffDisplayMode)}
                                    </div>
                                  </td>
                                );
                              }
                              return (
                                <td
                                  key={`${group.key}-${suffix}`}
                                  className={suffix === "operational" ? "text-end fw-bold" : "text-end"}
                                  style={suffix === "curve" ? { color: "#03624C", fontWeight: 700 } : undefined}
                                >
                                  {formatValue(value, "MW")}
                                </td>
                              );
                            })
                          )}
                        </tr>
                      );
                    }
                    if (isTransnationalTable) {
                      const dayOk = row.day_order_ok;
                      const schOk = row.schedule_actual_ok;
                      const statusOk = row.status === "OK";
                      const badge = (value) => {
                        if (value === null || value === undefined) return { text: "N/A", cls: "bg-secondary-subtle text-secondary" };
                        return value ? { text: "OK", cls: "bg-success-subtle text-success" } : { text: "CHECK", cls: "bg-warning-subtle text-warning" };
                      };
                      const dayBadge = badge(dayOk);
                      const schBadge = badge(schOk);
                      return (
                        <tr key={`${row.type}-${row.name}`}>
                          <td className="fw-bold text-secondary">{row.type}</td>
                          <td className="fw-bold text-dark">{row.name}</td>
                          <td className="text-end">{formatValue(row.day_peak, "MW")}</td>
                          <td className="text-end">{formatValue(row.day_avg, "MW")}</td>
                          <td className="text-end">{formatValue(row.day_min, "MW")}</td>
                          <td className="text-end">{formatValue(row.scheduled_ex, "MU")}</td>
                          <td className="text-end">{formatValue(row.actual_ex, "MU")}</td>
                          <td className="text-end">{formatValue(row.schedule_actual_diff_percent, "MW")}</td>
                          <td><span className={`fw-bold rounded-pill px-2 py-1 ${dayBadge.cls}`} style={{ fontSize: "0.72rem" }}>{dayBadge.text}</span></td>
                          <td><span className={`fw-bold rounded-pill px-2 py-1 ${schBadge.cls}`} style={{ fontSize: "0.72rem" }}>{schBadge.text}</span></td>
                          <td>
                            <span className={`fw-bold rounded-pill px-2 py-1 ${statusOk ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger"}`} style={{ fontSize: "0.72rem" }}>
                              {row.status}
                            </span>
                          </td>
                          <td className="text-secondary" style={{ fontSize: "0.74rem", minWidth: "260px" }}>{row.remarks}</td>
                        </tr>
                      );
                    }
                    if (isShortageTable) {
                      return (
                        <tr key={row.state}>
                          <td className="fw-bold text-dark">{row.state}</td>
                          <td className="text-end fw-bold">{formatValue(row.day_shortage, "MU")}</td>
                          <td className="text-end fw-bold">{formatValue(row.max_demand_shortage, "MW")}</td>
                          <td className="text-end fw-bold">{formatValue(row.peak_shortage, "MW")}</td>
                          <td className="text-end fw-bold">{formatValue(row.off_peak_shortage, "MW")}</td>
                        </tr>
                      );
                    }
                    if (isShortageCrossCheckTable) {
                      const matched = row.matched !== false;
                      const diffToneSc = diffTone(row.diff_mu);
                      const hasSeries = Array.isArray(row.blockwise_series) && row.blockwise_series.length > 0;
                      const openModal = () => {
                        if (!hasSeries) return;
                        setBlockwiseShortageModal({
                          mode: "single",
                          state: row.state,
                          startDate: data?.date || dateStr,
                          endDate: data?.date || dateStr,
                          excelMu: row.excel_mu,
                          pspShortage: row.psp_shortage,
                          diffMu: row.diff_mu,
                          matched,
                          peakMw: row.peak_block_shortage_mw,
                          series: row.blockwise_series,
                          loading: false,
                          error: "",
                        });
                      };
                      return (
                        <tr key={row.state}>
                          <td className="fw-bold text-dark">{row.state}</td>
                          <td
                            className="text-end"
                            style={hasSeries ? { cursor: "pointer" } : undefined}
                            title={hasSeries ? `Click to view 15-min blockwise shortage & demand plot for ${row.state}` : undefined}
                            onClick={openModal}
                          >
                            <span
                              className={`d-inline-flex align-items-center gap-1 fw-bold rounded-pill px-2 py-1 ${!matched ? "psp-mismatch-blink" : ""}`}
                              style={{
                                color: !matched ? "#B91C1C" : "#03624C",
                                backgroundColor: !matched ? "#FEE2E2" : "#ECFDF5",
                                fontSize: "0.75rem",
                              }}
                            >
                              {hasSeries && <TrendingUp size={12} />}
                              {formatValue(row.excel_mu, "MU")}
                            </span>
                          </td>
                          <td
                            className="text-end fw-bold"
                            style={hasSeries ? { cursor: "pointer" } : undefined}
                            onClick={openModal}
                          >
                            <span className={!matched ? "text-danger psp-mismatch-blink d-inline-block rounded px-1" : "text-dark"}>
                              {formatValue(row.psp_shortage, "MU")}
                            </span>
                          </td>
                          <td className="text-end">
                            <span
                              className={`fw-bold rounded-pill px-2 py-1${!matched ? " psp-mismatch-blink" : ""}`}
                              style={{ color: diffToneSc.color, backgroundColor: diffToneSc.background, fontSize: "0.74rem" }}
                            >
                              {formatValue(row.diff_mu, "MU")}
                            </span>
                          </td>
                          <td className="text-end fw-semibold text-secondary">
                            {formatValue(row.peak_block_shortage_mw, "MW")}
                          </td>
                          <td className="text-center">
                            <span
                              className={`fw-bold rounded-pill px-2 py-1 ${matched ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger psp-mismatch-blink"}`}
                              style={{ fontSize: "0.72rem" }}
                            >
                              {matched ? "Matched" : "Mismatch"}
                            </span>
                          </td>
                        </tr>
                      );
                    }
                    return (
                      <tr key={row.state}>
                        <td className="fw-bold text-dark">{row.state}</td>
                        <td className="text-end fw-bold">{formatValue(row.operational_day, table.unit)}</td>
                        <td className="text-end">{renderValueWithDiff(row.yesterday, row.operational_day, table.unit, diffDisplayMode)}</td>
                        <td
                          className="text-end"
                          style={Array.isArray(row.last_7_days_series) && row.last_7_days_series.length ? { cursor: "pointer" } : undefined}
                          title={Array.isArray(row.last_7_days_series) && row.last_7_days_series.length ? `Click to view 7-day ${table.title} graph for ${row.state}` : undefined}
                          onClick={Array.isArray(row.last_7_days_series) && row.last_7_days_series.length ? () => setSevenDayChartModal({
                            state: row.state,
                            metricLabel: table.title,
                            unit: table.unit,
                            avgValue: row.average_last_7_days,
                            operationalValue: row.operational_day,
                            color: "#03624C",
                            series: row.last_7_days_series,
                          }) : undefined}
                        >
                          <div className="d-inline-flex align-items-center gap-1 justify-content-end">
                            {Array.isArray(row.last_7_days_series) && row.last_7_days_series.length > 0 && (
                              <TrendingUp size={12} style={{ color: "#03624C", flexShrink: 0 }} />
                            )}
                            {renderValueWithDiff(row.average_last_7_days, row.operational_day, table.unit, diffDisplayMode)}
                          </div>
                        </td>
                        <td className="text-end">{renderValueWithDiff(row.same_day_last_week, row.operational_day, table.unit, diffDisplayMode)}</td>
                        <td className="text-end">{renderValueWithDiff(row.same_day_last_year, row.operational_day, table.unit, diffDisplayMode)}</td>
                        {showCurveColumns && (
                          <td className="text-end fw-bold" style={{ color: "#03624C" }}>
                            {formatValue(row.curve_file, table.unit)}
                          </td>
                        )}
                        {showCurveColumns && (
                          <td className="text-end">
                            <span
                              className={`fw-bold rounded-pill px-2 py-1${row.difference_operational_vs_curve !== null && row.difference_operational_vs_curve !== undefined && Number(row.difference_operational_vs_curve) >= 0.001 ? " psp-mismatch-blink" : ""}`}
                              style={{ color: tone.color, backgroundColor: tone.background, fontSize: "0.74rem" }}
                            >
                              {formatValue(row.difference_operational_vs_curve, table.unit)}
                            </span>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* On-the-fly PSP Excel Deep Check (3A Gen, 3A-2A Consistency, 2A Curve/Shortage) */}
        <div className="theme-glass-card p-3 mt-3">
          <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap">
            <button
              type="button"
              className="btn btn-link text-decoration-none p-0 d-flex align-items-center gap-2 text-dark fw-bold"
              onClick={() => setExcelDeepOpen((prev) => !prev)}
            >
              {excelDeepOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
              <Activity size={18} style={{ color: "#1D3C96" }} />
              <span>PSP Excel Deep Check (3A Gen, 3A-2A Consistency &amp; 2A Curve/Shortage) — On-the-Fly</span>
            </button>
            <div className="d-flex align-items-center gap-2">
              {excelDeepData?.file && (
                <span className="badge bg-light text-dark border" style={{ fontSize: "0.72rem" }}>
                  {excelDeepData.file.filename} (R{excelDeepData.file.rev_rank})
                </span>
              )}
              <button
                type="button"
                className="btn btn-sm theme-btn-primary d-flex align-items-center gap-1"
                onClick={handleRunExcelDeepCheck}
                disabled={excelDeepLoading}
                style={{ fontSize: "0.74rem", padding: "5px 12px" }}
              >
                <RefreshCw size={13} className={excelDeepLoading ? "spin" : ""} />
                <span>{excelDeepLoading ? "Checking..." : "Run Excel Deep Check"}</span>
              </button>
            </div>
          </div>

          {excelDeepOpen && (
            <div className="mt-3 pt-3 border-top">
              {!excelDeepData && !excelDeepLoading && !excelDeepError && (
                <div className="text-muted small py-2">
                  Click <strong>Run Excel Deep Check</strong> to validate Section 3A generation rules (with 7-day click trends &amp; CRMS outage capacity on bar), 3A-2A consistency, and 2A Curve/Shortage cross-checks on the fly (nothing is saved).
                </div>
              )}

              {excelDeepLoading && (
                <div className="d-flex align-items-center justify-content-center py-4">
                  <div className="spinner-border text-primary spinner-border-sm me-2" role="status"></div>
                  <span className="small fw-bold text-secondary">Running on-the-fly PSP Excel, Curve &amp; CRMS outage checks...</span>
                </div>
              )}

              {excelDeepError && (
                <div className="alert alert-warning mb-0 py-2 small">{excelDeepError}</div>
              )}

              {excelDeepData && !excelDeepLoading && (
                <>
                  <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap mb-3 p-2 rounded-3 bg-light border">
                    <div className="small text-secondary">
                      <strong>PSP Excel:</strong> {excelDeepData.file?.filename} (R{excelDeepData.file?.rev_rank}){" "}
                      <span className="ms-2"><strong>Curve File:</strong> {excelDeepData.curve_file || "Not Found"}</span>
                      {excelDeepData.curve_error && (
                        <span className="ms-2 text-danger">({excelDeepData.curve_error})</span>
                      )}
                    </div>
                    <label className="form-check form-switch d-flex align-items-center gap-2 mb-0 small fw-semibold" style={{ cursor: "pointer" }}>
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={excelDeepMismatchesOnly}
                        onChange={(e) => setExcelDeepMismatchesOnly(e.target.checked)}
                      />
                      <span>Mismatches Only</span>
                    </label>
                  </div>

                  <div className="d-flex gap-2 flex-wrap mb-3">
                    <button
                      type="button"
                      className={`btn btn-sm ${excelDeepTab === "3A" ? "theme-btn-primary" : "theme-btn-outline"}`}
                      onClick={() => setExcelDeepTab("3A")}
                      style={{ fontSize: "0.73rem", padding: "5px 11px" }}
                    >
                      3A State Entity Gen ({excelDeepData.summary?.["3a_total"] || 0})
                      {(excelDeepData.summary?.["3a_mismatches"] || 0) > 0 && (
                        <span className="badge bg-danger text-white ms-1 psp-mismatch-blink" style={{ fontSize: "0.66rem" }}>
                          {excelDeepData.summary["3a_mismatches"]}
                        </span>
                      )}
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${excelDeepTab === "3A_2A" ? "theme-btn-primary" : "theme-btn-outline"}`}
                      onClick={() => setExcelDeepTab("3A_2A")}
                      style={{ fontSize: "0.73rem", padding: "5px 11px" }}
                    >
                      3A vs 2A Consistency ({excelDeepData.summary?.["3a_2a_total"] || 0})
                      {(excelDeepData.summary?.["3a_2a_mismatches"] || 0) > 0 && (
                        <span className="badge bg-danger text-white ms-1 psp-mismatch-blink" style={{ fontSize: "0.66rem" }}>
                          {excelDeepData.summary["3a_2a_mismatches"]}
                        </span>
                      )}
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${excelDeepTab === "2A_CC" ? "theme-btn-primary" : "theme-btn-outline"}`}
                      onClick={() => setExcelDeepTab("2A_CC")}
                      style={{ fontSize: "0.73rem", padding: "5px 11px" }}
                    >
                      2A Curve &amp; Shortage Cross-Check ({excelDeepData.summary?.["2a_cc_total"] || 0})
                      {(excelDeepData.summary?.["2a_cc_mismatches"] || 0) > 0 && (
                        <span className="badge bg-danger text-white ms-1 psp-mismatch-blink" style={{ fontSize: "0.66rem" }}>
                          {excelDeepData.summary["2a_cc_mismatches"]}
                        </span>
                      )}
                    </button>
                  </div>

                  {excelDeepTab === "3A" && (
                    <div className="table-responsive border rounded-3" style={{ maxHeight: "52vh", overflow: "auto" }}>
                      <table className="table table-bordered table-hover align-middle theme-table mb-0" style={{ minWidth: "1260px", fontSize: "0.75rem" }}>
                        <thead style={{ position: "sticky", top: 0, zIndex: 2 }}>
                          <tr>
                            <th className="text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}>State</th>
                            <th className="text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}>Station</th>
                            <th className="text-end text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}>Inst. Cap</th>
                            <th className="text-end text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)", whiteSpace: "nowrap" }}>Outage (DP / 19h / 03h)</th>
                            <th className="text-end text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)", whiteSpace: "nowrap" }}>Cap on Bar (DP / 19h / 03h)</th>
                            <th className="text-end text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}>19:00 Peak</th>
                            <th className="text-end text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}>03:00 Off-Peak</th>
                            <th className="text-end text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}>Avg MW</th>
                            <th className="text-end text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}>Day Peak (7D)</th>
                            <th className="text-end text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}>Min Gen</th>
                            <th className="text-end text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}>Gross (MU)</th>
                            <th className="text-end text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}>Net (MU) (7D)</th>
                            <th className="text-center text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)", minWidth: "180px" }}>Check Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(excelDeepData.checks_3a || [])
                            .filter((r) => !excelDeepMismatchesOnly || !r.overall_ok)
                            .map((r, idx) => {
                              const hasPeak7d = Array.isArray(r.day_peak_7d_series) && r.day_peak_7d_series.length > 0;
                              const hasNet7d = Array.isArray(r.net_mu_7d_series) && r.net_mu_7d_series.length > 0;
                              return (
                                <tr key={`${r.state}-${r.station}-${idx}`} style={!r.overall_ok ? { backgroundColor: "#FFFBFB" } : undefined}>
                                  <td className="fw-bold text-secondary">{r.state}</td>
                                  <td className="fw-bold text-dark" title={r.raw_name}>{r.station}</td>
                                  <td className="text-end">{formatValue(r.inst_cap, "MW")}</td>
                                  <td className="text-end text-nowrap" style={{ fontSize: "0.74rem" }} title={r.outage_units || "No CRMS outage"}>
                                    {formatValue(r.outage_mw_day_peak ?? r.outage_mw, "MW")} / {formatValue(r.outage_mw_peak ?? r.outage_mw, "MW")} / {formatValue(r.outage_mw_off_peak ?? r.outage_mw, "MW")}
                                  </td>
                                  <td
                                    className="text-end fw-semibold text-nowrap"
                                    style={{ fontSize: "0.74rem" }}
                                    title={`Cap on Bar — Day Peak${r.day_peak_time ? ` (${r.day_peak_time})` : ""}: ${formatValue(r.cap_on_bar_day_peak ?? r.cap_on_bar, "MW")} MW | 19:00 Peak: ${formatValue(r.cap_on_bar_peak ?? r.cap_on_bar, "MW")} MW | 03:00 Off-Peak: ${formatValue(r.cap_on_bar_off_peak ?? r.cap_on_bar, "MW")} MW`}
                                  >
                                    <span className={r.chk_cap_dp === false ? "text-danger fw-bold" : ""}>{formatValue(r.cap_on_bar_day_peak ?? r.cap_on_bar, "MW")}</span>
                                    {" / "}
                                    <span className={r.chk_cap_19 === false ? "text-danger fw-bold" : ""}>{formatValue(r.cap_on_bar_peak ?? r.cap_on_bar, "MW")}</span>
                                    {" / "}
                                    <span className={r.chk_cap_03 === false ? "text-danger fw-bold" : ""}>{formatValue(r.cap_on_bar_off_peak ?? r.cap_on_bar, "MW")}</span>
                                  </td>
                                  <td className="text-end">{formatValue(r.peak_mw, "MW")}</td>
                                  <td className="text-end">{formatValue(r.off_peak_mw, "MW")}</td>
                                  <td className="text-end">{formatValue(r.avg_mw, "MW")}</td>
                                  <td
                                    className="text-end fw-bold"
                                    style={hasPeak7d ? { cursor: "pointer", color: "#0284C7" } : undefined}
                                    title={hasPeak7d ? `Click to view 7-day Day Peak trend for ${r.station}` : undefined}
                                    onClick={hasPeak7d ? () => setSevenDayChartModal({
                                      state: `${r.state} - ${r.station}`,
                                      metricLabel: "Day Peak",
                                      unit: "MW",
                                      avgValue: null,
                                      operationalValue: r.day_peak_mw,
                                      color: "#0284C7",
                                      series: r.day_peak_7d_series,
                                    }) : undefined}
                                  >
                                    <span className="d-inline-flex flex-column align-items-end">
                                      <span className="d-inline-flex align-items-center gap-1">
                                        {hasPeak7d && <TrendingUp size={12} />}
                                        {formatValue(r.day_peak_mw, "MW")}
                                      </span>
                                      {r.day_peak_time && (
                                        <span className="text-muted fw-normal" style={{ fontSize: "0.66rem" }}>{r.day_peak_time}</span>
                                      )}
                                    </span>
                                  </td>
                                  <td className="text-end">{r.min_gen_mw !== null && r.min_gen_mw !== undefined ? formatValue(r.min_gen_mw, "MW") : "-"}</td>
                                  <td className="text-end">{formatValue(r.gross_mu, "MU")}</td>
                                  <td
                                    className="text-end fw-bold"
                                    style={hasNet7d ? { cursor: "pointer", color: "#03624C" } : undefined}
                                    title={hasNet7d ? `Click to view 7-day Day Energy Net trend for ${r.station}` : undefined}
                                    onClick={hasNet7d ? () => setSevenDayChartModal({
                                      state: `${r.state} - ${r.station}`,
                                      metricLabel: "Day Energy Net",
                                      unit: "MU",
                                      avgValue: null,
                                      operationalValue: r.net_mu,
                                      color: "#03624C",
                                      series: r.net_mu_7d_series,
                                    }) : undefined}
                                  >
                                    <span className="d-inline-flex align-items-center gap-1">
                                      {hasNet7d && <TrendingUp size={12} />}
                                      {formatValue(r.net_mu, "MU")}
                                    </span>
                                  </td>
                                  <td className="text-center">
                                    {r.overall_ok ? (
                                      <span className="badge bg-success-subtle text-success" style={{ fontSize: "0.71rem" }}>All Checks OK</span>
                                    ) : (
                                      <span className="badge bg-danger-subtle text-danger psp-mismatch-blink" style={{ fontSize: "0.7rem", whiteSpace: "normal" }}>
                                        {(r.reasons || []).join(" | ")}
                                      </span>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {excelDeepTab === "3A_2A" && (() => {
                    const groups = [
                      { key: "3A Total THERMAL vs 2A Thermal", label: "Thermal" },
                      { key: "3A Total RES vs 2A Renewable", label: "RES" },
                      { key: "3A Total HYDEL vs 2A Hydro", label: "Hydro" },
                      { key: "3A State Total vs 2A Total", label: "State Total" },
                      { key: "2A Total == Sum of Components", label: "2A Component Sum" },
                    ];
                    const byState = new Map();
                    (excelDeepData.checks_3a_2a || []).forEach((r) => {
                      if (!byState.has(r.state)) {
                        byState.set(r.state, { state: r.state, hasMismatch: false, cells: {} });
                      }
                      const entry = byState.get(r.state);
                      entry.cells[r.check_name] = r;
                      if (!r.matched) entry.hasMismatch = true;
                    });
                    const stateRows = Array.from(byState.values())
                      .filter((ent) => !excelDeepMismatchesOnly || ent.hasMismatch)
                      .sort((a, b) => (b.hasMismatch ? 1 : 0) - (a.hasMismatch ? 1 : 0) || a.state.localeCompare(b.state));

                    return (
                      <div className="table-responsive border rounded-3" style={{ maxHeight: "52vh", overflow: "auto" }}>
                        <table className="table table-bordered table-hover align-middle theme-table mb-0" style={{ minWidth: "1520px", fontSize: "0.75rem" }}>
                          <thead style={{ position: "sticky", top: 0, zIndex: 2 }}>
                            <tr>
                              <th
                                className="text-center align-middle text-white fw-bold"
                                style={{ backgroundColor: "#047857", borderColor: "rgba(255,255,255,0.25)", minWidth: "130px" }}
                              />
                              {groups.map((g) => (
                                <th
                                  key={g.key}
                                  colSpan={3}
                                  className="text-center text-white fw-bold"
                                  style={{ backgroundColor: "#047857", borderColor: "rgba(255,255,255,0.25)", padding: "7px 8px" }}
                                >
                                  {g.label}
                                </th>
                              ))}
                            </tr>
                            <tr>
                              <th
                                className="text-center align-middle text-white fw-bold"
                                style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}
                              >
                                State
                              </th>
                              {groups.flatMap((g) => [
                                <th key={`${g.key}-3a`} className="text-end text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}>
                                  3A / Component Sum (MU)
                                </th>,
                                <th key={`${g.key}-2a`} className="text-end text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}>
                                  2A Value (MU)
                                </th>,
                                <th key={`${g.key}-diff`} className="text-center text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}>
                                  Diff (MU)
                                </th>,
                              ])}
                            </tr>
                          </thead>
                          <tbody>
                            {stateRows.map((ent) => (
                              <tr key={ent.state} style={ent.hasMismatch ? { backgroundColor: "#FFFBFB" } : undefined}>
                                <td className="fw-bold text-dark">{ent.state}</td>
                                {groups.flatMap((g) => {
                                  const cell = ent.cells[g.key];
                                  if (!cell) {
                                    return [
                                      <td key={`${ent.state}-${g.key}-3a`} className="text-end text-muted" />,
                                      <td key={`${ent.state}-${g.key}-2a`} className="text-end text-muted" />,
                                      <td key={`${ent.state}-${g.key}-diff`} className="text-center text-muted" />,
                                    ];
                                  }
                                  return [
                                    <td key={`${ent.state}-${g.key}-3a`} className="text-end fw-semibold">
                                      {Number(cell.val_3a).toLocaleString("en-IN", { maximumFractionDigits: 3 })}
                                    </td>,
                                    <td key={`${ent.state}-${g.key}-2a`} className="text-end fw-semibold">
                                      {Number(cell.val_2a).toLocaleString("en-IN", { maximumFractionDigits: 3 })}
                                    </td>,
                                    <td key={`${ent.state}-${g.key}-diff`} className="text-center">
                                      <span
                                        className={`fw-bold rounded px-1 ${cell.matched ? "text-success" : "text-danger bg-danger-subtle psp-mismatch-blink"}`}
                                        style={{ fontSize: "0.72rem" }}
                                      >
                                        {Number(cell.diff).toLocaleString("en-IN", { maximumFractionDigits: 3 })} {cell.matched ? "(Match)" : "(mismatch)"}
                                      </span>
                                    </td>,
                                  ];
                                })}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  })()}

                  {excelDeepTab === "2A_CC" && (
                    <div className="table-responsive border rounded-3" style={{ maxHeight: "52vh", overflow: "auto" }}>
                      <table className="table table-bordered table-hover align-middle theme-table mb-0" style={{ minWidth: "1100px", fontSize: "0.76rem" }}>
                        <thead style={{ position: "sticky", top: 0, zIndex: 2 }}>
                          <tr>
                            <th rowSpan={2} className="text-center align-middle text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}>
                              State
                            </th>
                            <th colSpan={3} className="text-center text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}>
                              Net SCH (MU) vs Curve SCHD&amp;DC
                            </th>
                            <th colSpan={3} className="text-center text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}>
                              Drawal (MU) vs Curve 30SEC (AW5:BC2887)
                            </th>
                            <th colSpan={4} className="text-center text-white fw-bold" style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)" }}>
                              Shortage (-ve) vs Energy Shortage Excel &amp; 15-Min Blocks
                            </th>
                          </tr>
                          <tr>
                            <th className="text-center fw-bold" style={{ backgroundColor: "#F8FAFC", color: "#1E293B" }}>2A Net SCH</th>
                            <th className="text-center fw-bold" style={{ backgroundColor: "#F8FAFC", color: "#1E293B" }}>Curve SCH</th>
                            <th className="text-center fw-bold" style={{ backgroundColor: "#F8FAFC", color: "#1E293B" }}>Diff (±0.5%)</th>
                            <th className="text-center fw-bold" style={{ backgroundColor: "#F8FAFC", color: "#1E293B" }}>2A Drawal</th>
                            <th className="text-center fw-bold" style={{ backgroundColor: "#F8FAFC", color: "#1E293B" }}>Curve Drawal</th>
                            <th className="text-center fw-bold" style={{ backgroundColor: "#F8FAFC", color: "#1E293B" }}>Diff (±2.0%)</th>
                            <th className="text-center fw-bold" style={{ backgroundColor: "#F8FAFC", color: "#1E293B" }}>2A Shortage</th>
                            <th className="text-center fw-bold" style={{ backgroundColor: "#F8FAFC", color: "#1E293B" }}>Excel MU</th>
                            <th className="text-center fw-bold" style={{ backgroundColor: "#F8FAFC", color: "#1E293B" }}>Non-Zero Blocks</th>
                            <th className="text-center fw-bold" style={{ backgroundColor: "#F8FAFC", color: "#1E293B" }}>Reason / Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(excelDeepData.checks_2a_crosscheck || [])
                            .filter((r) => !excelDeepMismatchesOnly || !r.overall_ok)
                            .map((r) => (
                              <tr key={r.state} style={!r.overall_ok ? { backgroundColor: "#FFFBFB" } : undefined}>
                                <td className="fw-bold text-dark">{r.state}</td>
                                <td className="text-end fw-semibold">{formatValue(r.sch_2a, "MU")}</td>
                                <td className="text-end fw-semibold">{formatValue(r.sch_curve, "MU")}</td>
                                <td
                                  className="text-center"
                                  style={{ cursor: "pointer" }}
                                  title={`Click to view Schedule Curve vs PSP difference trend (MU & %) for ${r.state}`}
                                  onClick={() => openCurveDiffModal(r.state, "schedule")}
                                >
                                  <span className={`fw-bold rounded px-1 d-inline-flex align-items-center gap-1 ${r.sch_ok ? "text-success" : "text-danger bg-danger-subtle psp-mismatch-blink"}`}>
                                    <TrendingUp size={11} />
                                    {formatValue(r.sch_diff, "MU")}
                                    {r.sch_err_pct != null ? ` (${r.sch_err_pct}%)` : ""}
                                    {r.sch_ok ? " ✓" : " ✗"}
                                  </span>
                                </td>
                                <td className="text-end fw-semibold">{formatValue(r.drw_2a, "MU")}</td>
                                <td className="text-end fw-semibold">{formatValue(r.drw_curve, "MU")}</td>
                                <td
                                  className="text-center"
                                  style={{ cursor: "pointer" }}
                                  title={`Click to view Drawal Curve vs PSP difference trend (MU & %) for ${r.state}`}
                                  onClick={() => openCurveDiffModal(r.state, "drawal")}
                                >
                                  <span className={`fw-bold rounded px-1 d-inline-flex align-items-center gap-1 ${r.drw_ok ? "text-success" : "text-danger bg-danger-subtle psp-mismatch-blink"}`}>
                                    <TrendingUp size={11} />
                                    {formatValue(r.drw_diff, "MU")}
                                    {r.drw_err_pct != null ? ` (${r.drw_err_pct}%)` : ""}
                                    {r.drw_ok ? " ✓" : " ✗"}
                                  </span>
                                </td>
                                <td className="text-end fw-semibold">{formatValue(r.shortage_2a, "MU")}</td>
                                <td className="text-end fw-semibold">{formatValue(r.shortage_excel_mu, "MU")}</td>
                                <td className="text-center fw-semibold">{r.nonzero_block_count || 0}</td>
                                <td className="text-center">
                                  <span className={`badge ${r.short_ok ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger psp-mismatch-blink"}`} style={{ whiteSpace: "normal" }}>
                                    {r.short_reason}
                                  </span>
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* On-the-fly PSP Excel (Latest Revision) vs API PSP Data Collapsible Section */}
        <div className="theme-glass-card p-3 mt-3">
          <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap">
            <button
              type="button"
              className="btn btn-link text-decoration-none p-0 d-flex align-items-center gap-2 text-dark fw-bold"
              onClick={() => setExcelCompareOpen((prev) => !prev)}
            >
              {excelCompareOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
              <FileSpreadsheet size={18} style={{ color: "#03624C" }} />
              <span>PSP Excel (Latest Revision) vs API Data — On-the-Fly Check</span>
            </button>
            <div className="d-flex align-items-center gap-2">
              {excelCompareData?.file && (
                <span className="badge bg-light text-dark border" style={{ fontSize: "0.72rem" }}>
                  {excelCompareData.file.filename} (R{excelCompareData.file.rev_rank})
                </span>
              )}
              <button
                type="button"
                className="btn btn-sm theme-btn-primary d-flex align-items-center gap-1"
                onClick={handleRunExcelCompare}
                disabled={excelCompareLoading}
                style={{ fontSize: "0.74rem", padding: "5px 12px" }}
              >
                <RefreshCw size={13} className={excelCompareLoading ? "spin" : ""} />
                <span>{excelCompareLoading ? "Comparing..." : "Fetch & Compare Latest PSP Excel"}</span>
              </button>
            </div>
          </div>

          {excelCompareOpen && (
            <div className="mt-3 pt-3 border-top">
              {!excelCompareData && !excelCompareLoading && !excelCompareError && (
                <div className="text-muted small py-2">
                  Click <strong>Fetch &amp; Compare Latest PSP Excel</strong> to parse the latest revised `.xls`/`.xlsx` file on the fly and compare it with API PSP data (nothing is saved).
                </div>
              )}

              {excelCompareLoading && (
                <div className="d-flex align-items-center justify-content-center py-4">
                  <div className="spinner-border text-success spinner-border-sm me-2" role="status"></div>
                  <span className="small fw-bold text-secondary">Reading latest revised PSP Excel &amp; comparing on the fly...</span>
                </div>
              )}

              {excelCompareError && (
                <div className="alert alert-warning mb-0 py-2 small">{excelCompareError}</div>
              )}

              {excelCompareData && !excelCompareLoading && (
                <>
                  <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap mb-3 p-2 rounded-3 bg-light border">
                    <div className="small text-secondary">
                      <strong>File:</strong> {excelCompareData.file?.filename}{" "}
                      <span className="ms-2"><strong>Rev:</strong> R{excelCompareData.file?.rev_rank}</span>{" "}
                      <span className="ms-2"><strong>Modified:</strong> {excelCompareData.file?.mtime}</span>{" "}
                      <span className="ms-2"><strong>Header Date:</strong> {excelCompareData.file?.report_date}</span>{" "}
                      <span className="ms-2"><strong>Grid:</strong> {excelCompareData.file?.nrows}×{excelCompareData.file?.ncols} ({excelCompareData.file?.layout})</span>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <span className="badge bg-success-subtle text-success" style={{ fontSize: "0.74rem" }}>
                        Matched: {(excelCompareData.total_compared || 0) - (excelCompareData.total_mismatches || 0)} / {excelCompareData.total_compared || 0}
                      </span>
                      <span
                        className={`badge ${excelCompareData.total_mismatches ? "bg-danger-subtle text-danger psp-mismatch-blink" : "bg-success-subtle text-success"}`}
                        style={{ fontSize: "0.74rem" }}
                      >
                        Mismatches: {excelCompareData.total_mismatches || 0}
                      </span>
                    </div>
                  </div>

                  <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap mb-2">
                    <div className="d-flex gap-1 flex-wrap">
                      <button
                        type="button"
                        className={`btn btn-sm ${excelCompareSection === "ALL" ? "theme-btn-primary" : "theme-btn-outline"}`}
                        onClick={() => setExcelCompareSection("ALL")}
                        style={{ fontSize: "0.72rem", padding: "4px 10px" }}
                      >
                        All ({excelCompareData.total_compared || 0})
                      </button>
                      {(excelCompareData.sections || []).map((sec) => (
                        <button
                          key={sec.key}
                          type="button"
                          className={`btn btn-sm ${excelCompareSection === sec.key ? "theme-btn-primary" : "theme-btn-outline"}`}
                          onClick={() => setExcelCompareSection(sec.key)}
                          style={{ fontSize: "0.72rem", padding: "4px 10px" }}
                        >
                          {sec.label}{" "}
                          {sec.mismatches > 0 && (
                            <span className="badge bg-danger text-white ms-1 psp-mismatch-blink" style={{ fontSize: "0.65rem" }}>
                              {sec.mismatches}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>

                    <label className="form-check form-switch d-flex align-items-center gap-2 mb-0 small fw-semibold" style={{ cursor: "pointer" }}>
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={excelCompareMismatchesOnly}
                        onChange={(e) => setExcelCompareMismatchesOnly(e.target.checked)}
                      />
                      <span>Mismatches Only</span>
                    </label>
                  </div>

                  {(() => {
                    const allSections = (excelCompareData.sections || [])
                      .filter((sec) => excelCompareSection === "ALL" || sec.key === excelCompareSection)
                      .slice()
                      .sort((a, b) => (b.mismatches > 0 ? 1 : 0) - (a.mismatches > 0 ? 1 : 0));

                    return allSections.map((sec) => {
                      const secRows = (excelCompareData.rows || []).filter((r) => r.section === sec.key);
                      if (!secRows.length) return null;

                      const metricOrder = [];
                      const entityMap = new Map();
                      secRows.forEach((r) => {
                        if (!metricOrder.includes(r.metric)) metricOrder.push(r.metric);
                        if (!entityMap.has(r.entity)) {
                          entityMap.set(r.entity, { section: r.section, entity: r.entity, hasMismatch: false, cells: {} });
                        }
                        const ent = entityMap.get(r.entity);
                        ent.cells[r.metric] = r;
                        if (!r.matched) ent.hasMismatch = true;
                      });

                      const pivotedEntities = Array.from(entityMap.values())
                        .filter((ent) => !excelCompareMismatchesOnly || ent.hasMismatch)
                        .sort((a, b) => (b.hasMismatch ? 1 : 0) - (a.hasMismatch ? 1 : 0));

                      if (!pivotedEntities.length) return null;

                      return (
                        <div key={sec.key} className="mb-3">
                          {excelCompareSection === "ALL" && (
                            <div className="d-flex align-items-center justify-content-between mb-1">
                              <span className="fw-bold text-dark small">{sec.label}</span>
                              {sec.mismatches > 0 ? (
                                <span className="badge bg-danger-subtle text-danger psp-mismatch-blink" style={{ fontSize: "0.7rem" }}>
                                  {sec.mismatches} Mismatch{sec.mismatches > 1 ? "es" : ""}
                                </span>
                              ) : (
                                <span className="badge bg-success-subtle text-success" style={{ fontSize: "0.7rem" }}>
                                  All Matched
                                </span>
                              )}
                            </div>
                          )}
                          <div className="table-responsive border rounded-3" style={{ maxHeight: "52vh", overflow: "auto" }}>
                            <table
                              className="table table-bordered table-hover align-middle theme-table mb-0"
                              style={{ minWidth: `${Math.max(760, 240 + metricOrder.length * 240)}px`, fontSize: "0.76rem" }}
                            >
                              <thead style={{ position: "sticky", top: 0, zIndex: 2 }}>
                                <tr>
                                  <th
                                    rowSpan={2}
                                    className="text-center align-middle fw-bold text-white"
                                    style={{ width: "68px", backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)", padding: "10px 8px" }}
                                  >
                                    Section
                                  </th>
                                  <th
                                    rowSpan={2}
                                    className="text-center align-middle fw-bold text-white"
                                    style={{ minWidth: "170px", backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)", padding: "10px 10px" }}
                                  >
                                    Entity / Station
                                  </th>
                                  {metricOrder.map((m) => (
                                    <th
                                      key={m}
                                      colSpan={3}
                                      className="text-center fw-bold text-white"
                                      style={{ backgroundColor: "#1D3C96", borderColor: "rgba(255,255,255,0.22)", padding: "8px 10px", letterSpacing: "0.02em" }}
                                    >
                                      {m}
                                    </th>
                                  ))}
                                </tr>
                                <tr>
                                  {metricOrder.flatMap((m) => [
                                    <th
                                      key={`${m}-ex`}
                                      className="text-center fw-bold"
                                      style={{ backgroundColor: "#F8FAFC", color: "#1E293B", borderColor: "#CBD5E1", padding: "7px 8px" }}
                                    >
                                      Excel
                                    </th>,
                                    <th
                                      key={`${m}-api`}
                                      className="text-center fw-bold"
                                      style={{ backgroundColor: "#F8FAFC", color: "#1E293B", borderColor: "#CBD5E1", padding: "7px 8px" }}
                                    >
                                      API PSP Data
                                    </th>,
                                    <th
                                      key={`${m}-diff`}
                                      className="text-center fw-bold"
                                      style={{ backgroundColor: "#F8FAFC", color: "#1E293B", borderColor: "#CBD5E1", padding: "7px 8px" }}
                                    >
                                      Diff
                                    </th>,
                                  ])}
                                </tr>
                              </thead>
                              <tbody>
                                {pivotedEntities.map((ent) => (
                                  <tr key={`${ent.section}-${ent.entity}`} style={ent.hasMismatch ? { backgroundColor: "#FFFBFB" } : undefined}>
                                    <td className="text-center fw-bold text-secondary">{ent.section}</td>
                                    <td className="fw-bold text-dark">{ent.entity}</td>
                                    {metricOrder.map((m) => {
                                      const cell = ent.cells[m];
                                      if (!cell) {
                                        return (
                                          <>
                                            <td key={`${ent.entity}-${m}-ex`} className="text-center text-muted">-</td>
                                            <td key={`${ent.entity}-${m}-api`} className="text-center text-muted">-</td>
                                            <td key={`${ent.entity}-${m}-diff`} className="text-center text-muted">-</td>
                                          </>
                                        );
                                      }
                                      const exDisp = typeof cell.excel_val === "number"
                                        ? cell.excel_val.toLocaleString("en-IN", { maximumFractionDigits: 3 })
                                        : (cell.excel_val ?? "-");
                                      const apiDisp = typeof cell.api_val === "number"
                                        ? cell.api_val.toLocaleString("en-IN", { maximumFractionDigits: 3 })
                                        : (cell.api_val ?? "-");
                                      const diffDisp = typeof cell.diff === "number"
                                        ? cell.diff.toLocaleString("en-IN", { maximumFractionDigits: 3 })
                                        : (cell.diff ?? "-");

                                      return (
                                        <>
                                          <td key={`${ent.entity}-${m}-ex`} className="text-end fw-semibold">{exDisp}</td>
                                          <td key={`${ent.entity}-${m}-api`} className="text-end fw-semibold">{apiDisp}</td>
                                          <td key={`${ent.entity}-${m}-diff`} className="text-center">
                                            <span
                                              className={`fw-bold d-inline-block rounded px-1 ${cell.matched ? "text-success" : "text-danger bg-danger-subtle psp-mismatch-blink"}`}
                                              style={{ fontSize: "0.72rem", lineHeight: 1.2 }}
                                            >
                                              {diffDisp} {cell.matched ? "(Match)" : "(Mismatch)"}
                                            </span>
                                          </td>
                                        </>
                                      );
                                    })}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      );
                    });
                  })()}
                </>
              )}
            </div>
          )}
        </div>

        {summaryModal && (
          <div
            className="modal fade show d-block"
            style={{ backgroundColor: "rgba(15, 23, 42, 0.45)", backdropFilter: "blur(4px)" }}
            onClick={() => setSummaryModal(null)}
          >
            <div className="modal-dialog modal-lg modal-dialog-centered" onClick={(event) => event.stopPropagation()}>
              <div className="modal-content theme-glass-card border-0 p-3" style={{ borderRadius: "18px" }}>
                <div className="modal-header border-0 pb-2 d-flex justify-content-between align-items-start">
                  <div>
                    <h5 className="modal-title fw-bold text-dark d-flex align-items-center gap-2">
                      <AlertTriangle
                        size={18}
                        className={summaryModal.severity === "success" ? "text-success" : summaryModal.severity === "warning" ? "text-warning" : "text-danger"}
                      />
                      <span>{summaryModal.label}</span>
                    </h5>
                    <p className="small text-muted mb-0">{summaryModal.detail}</p>
                  </div>
                  <button type="button" className="btn btn-sm theme-btn-outline" onClick={() => setSummaryModal(null)}>
                    <X size={16} />
                  </button>
                </div>

                <div className="modal-body pt-2">
                  <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap mb-2">
                    <span className="fw-bold text-secondary" style={{ fontSize: "0.78rem" }}>
                      {summaryModal.count} item{summaryModal.count === 1 ? "" : "s"}
                    </span>
                    {summaryModal.tableKey && (
                      <button type="button" className="btn btn-sm theme-btn-primary" onClick={showSummaryInTable}>
                        Show in table
                      </button>
                    )}
                  </div>

                  {(summaryModal.rows || []).length ? (
                    <div className="table-responsive rounded-3 border bg-white" style={{ maxHeight: "55vh", overflow: "auto" }}>
                      <table className="table table-hover align-middle theme-table mb-0">
                        <thead style={{ position: "sticky", top: 0, zIndex: 1 }}>
                          <tr>
                            {(summaryModal.columns || []).map((column) => (
                              <th key={column}>{column}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {summaryModal.rows.map((row, index) => (
                            <tr key={`${summaryModal.key}-${index}`}>
                              {(summaryModal.columns || []).map((column) => (
                                <td key={column} className={column === "Difference" || column.includes("MW") || column.includes("MU") ? "text-end" : ""}>
                                  {row[column] ?? "-"}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="rounded-3 border bg-light p-3 text-center text-muted fw-semibold">
                      No open detail rows for this check.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {shortageTrendOpen && (
          <div
            className="modal fade show d-block"
            style={{ backgroundColor: "rgba(15, 23, 42, 0.45)", backdropFilter: "blur(4px)" }}
            onClick={() => setShortageTrendOpen(false)}
          >
            <div className="modal-dialog modal-xl modal-dialog-centered" onClick={(event) => event.stopPropagation()}>
              <div className="modal-content theme-glass-card border-0 p-3" style={{ borderRadius: "18px" }}>
                <div className="modal-header border-0 pb-2 d-flex justify-content-between align-items-start">
                  <div>
                    <h5 className="modal-title fw-bold text-dark d-flex align-items-center gap-2">
                      <TrendingUp size={18} className="text-success" />
                      <span>Shortage Historical Trend</span>
                    </h5>
                    <p className="small text-muted mb-0">
                      Values are normalized as negative from PSP shortage keys.
                    </p>
                  </div>
                  <button type="button" className="btn btn-sm theme-btn-outline" onClick={() => setShortageTrendOpen(false)}>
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
                        value={trendStartDate}
                        endValue={trendEndDate}
                        onRangeChange={(start, end) => {
                          setTrendStartDate(start);
                          setTrendEndDate(end);
                        }}
                      />
                    </div>
                    <div>
                      <label className="form-label small fw-bold text-secondary mb-1">Constituent</label>
                      <select
                        className="form-select theme-input"
                        value={trendState}
                        onChange={(event) => setTrendState(event.target.value)}
                        style={{ minWidth: "170px" }}
                      >
                        {(shortageTrend?.states || ["ER", "BIHAR", "DVC", "JHARKHAND", "ODISHA", "SIKKIM", "WEST BENGAL"]).map((state) => (
                          <option key={state} value={state}>{state}</option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="button"
                      className="btn theme-btn-primary d-flex align-items-center gap-2"
                      onClick={() => loadShortageTrend(trendStartDate, trendEndDate, trendState)}
                      disabled={shortageTrendLoading}
                    >
                      <RefreshCw size={14} className={shortageTrendLoading ? "animate-spin-custom" : ""} />
                      <span>Load Trend</span>
                    </button>
                  </div>

                  <div className="rounded-3 border bg-white p-2" style={{ height: "420px" }}>
                    {shortageTrendLoading ? (
                      <div className="d-flex align-items-center justify-content-center h-100">
                        <div className="spinner-border text-success spinner-border-sm me-2" role="status"></div>
                        <span className="small fw-bold text-secondary">Loading shortage trend...</span>
                      </div>
                    ) : shortageTrendError ? (
                      <div className="alert alert-warning mb-0">{shortageTrendError}</div>
                    ) : !shortageTrend?.data?.length ? (
                      <div className="d-flex align-items-center justify-content-center h-100 text-muted fw-semibold">
                        No shortage trend data found for selected range.
                      </div>
                    ) : (
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={shortageTrend.data} margin={{ top: 12, right: 20, left: 0, bottom: 8 }}>
                          <CartesianGrid {...CHART_GRID_PROPS} />
                          <XAxis dataKey="date" tickFormatter={formatDate} tick={{ fontSize: 11 }} />
                          <YAxis tick={{ fontSize: 11 }} />
                          <Tooltip
                            {...CHART_TOOLTIP_PROPS}
                            labelFormatter={formatDate}
                            formatter={(value, name) => [formatValue(value, name.includes("MU") ? "MU" : "MW"), name]}
                          />
                          <Legend />
                          {(shortageTrend.series || []).map((series) => (
                            <Line
                              key={series.key}
                              type="monotone"
                              dataKey={series.key}
                              name={series.label}
                              stroke={series.color}
                              strokeWidth={2.2}
                              dot={{ r: 2 }}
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
        )}

        {sevenDayChartModal && (
          <div
            className="modal fade show d-block"
            style={{ backgroundColor: "rgba(15, 23, 42, 0.45)", backdropFilter: "blur(4px)" }}
            onClick={() => setSevenDayChartModal(null)}
          >
            <div className="modal-dialog modal-lg modal-dialog-centered" onClick={(event) => event.stopPropagation()}>
              <div className="modal-content theme-glass-card border-0 p-3" style={{ borderRadius: "18px" }}>
                <div className="modal-header border-0 pb-2 d-flex justify-content-between align-items-start">
                  <div>
                    <h5 className="modal-title fw-bold text-dark d-flex align-items-center gap-2">
                      <TrendingUp size={18} style={{ color: sevenDayChartModal.color }} />
                      <span>{sevenDayChartModal.state} — {sevenDayChartModal.metricLabel} (7-Day Trend)</span>
                    </h5>
                    <p className="small text-muted mb-0">
                      7-Day Avg: <strong>{formatValue(sevenDayChartModal.avgValue, sevenDayChartModal.unit)}</strong>
                      {" · "}
                      Operational Day ({formatDate(data?.date || dateStr)}): <strong>{formatValue(sevenDayChartModal.operationalValue, sevenDayChartModal.unit)}</strong>
                    </p>
                  </div>
                  <button type="button" className="btn btn-sm theme-btn-outline" onClick={() => setSevenDayChartModal(null)}>
                    <X size={16} />
                  </button>
                </div>
                <div className="modal-body pt-2">
                  <div className="rounded-3 border bg-white p-2 mb-3" style={{ height: "320px" }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={sevenDayChartModal.series} margin={{ top: 14, right: 24, left: 4, bottom: 8 }}>
                        <CartesianGrid {...CHART_GRID_PROPS} />
                        <XAxis dataKey="date" tickFormatter={formatDate} tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} domain={["auto", "auto"]} />
                        <Tooltip
                          {...CHART_TOOLTIP_PROPS}
                          labelFormatter={formatDate}
                          formatter={(value) => [formatValue(value, sevenDayChartModal.unit), sevenDayChartModal.metricLabel]}
                        />
                        <Legend />
                        {sevenDayChartModal.avgValue !== null && sevenDayChartModal.avgValue !== undefined && (
                          <ReferenceLine
                            y={Number(sevenDayChartModal.avgValue)}
                            stroke="#64748B"
                            strokeDasharray="5 5"
                            label={{ value: `7D Avg (${formatValue(sevenDayChartModal.avgValue, sevenDayChartModal.unit)})`, position: "insideTopRight", fontSize: 10, fill: "#475569" }}
                          />
                        )}
                        {sevenDayChartModal.operationalValue !== null && sevenDayChartModal.operationalValue !== undefined && (
                          <ReferenceLine
                            y={Number(sevenDayChartModal.operationalValue)}
                            stroke="#DC2626"
                            strokeDasharray="3 3"
                            label={{ value: `Op Day (${formatValue(sevenDayChartModal.operationalValue, sevenDayChartModal.unit)})`, position: "insideBottomRight", fontSize: 10, fill: "#DC2626" }}
                          />
                        )}
                        <Line
                          type="monotone"
                          dataKey="value"
                          name={`${sevenDayChartModal.metricLabel} (${sevenDayChartModal.unit})`}
                          stroke={sevenDayChartModal.color}
                          strokeWidth={2.5}
                          dot={{ r: 4 }}
                          activeDot={{ r: 6 }}
                          connectNulls
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="row g-2">
                    {sevenDayChartModal.series.map((pt) => (
                      <div key={pt.date} className="col-6 col-sm-4 col-md">
                        <div className="p-2 rounded-3 bg-light border text-center">
                          <div className="small text-muted fw-bold" style={{ fontSize: "0.7rem" }}>{formatDate(pt.date)}</div>
                          <div className="fw-bold text-dark" style={{ fontSize: "0.8rem" }}>{formatValue(pt.value, sevenDayChartModal.unit)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {blockwiseShortageModal && (
          <div
            className="modal fade show d-block"
            style={{ backgroundColor: "rgba(15, 23, 42, 0.45)", backdropFilter: "blur(4px)" }}
            onClick={() => setBlockwiseShortageModal(null)}
          >
            <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable" onClick={(event) => event.stopPropagation()}>
              <div className="modal-content border-0 shadow-lg" style={{ borderRadius: "16px" }}>
                <div className="modal-header border-0 pb-2">
                  <div>
                    <h5 className="modal-title fw-bold text-dark d-flex align-items-center gap-2">
                      <TrendingUp size={18} style={{ color: "#DC2626" }} />
                      <span>
                        {blockwiseShortageModal.state} - 15-Min Blockwise Shortage &amp; Demand (
                        {blockwiseShortageModal.mode === "range"
                          ? `${formatDate(blockwiseShortageModal.startDate)} to ${formatDate(blockwiseShortageModal.endDate)}`
                          : formatDate(data?.date || dateStr)}
                        )
                      </span>
                    </h5>
                    {blockwiseShortageModal.mode === "range" ? (
                      <p className="small text-muted mb-0">
                        Days Loaded: <strong>{blockwiseShortageModal.daysFound ?? 0}</strong>
                        {blockwiseShortageModal.daysMissing ? ` (${blockwiseShortageModal.daysMissing} missing)` : ""} |{" "}
                        Peak Demand: <strong>{formatValue(blockwiseShortageModal.peakDemandMw, "MW")}</strong> |{" "}
                        Peak 15-Min Shortage: <strong>{formatValue(blockwiseShortageModal.peakMw, "MW")}</strong> |{" "}
                        Non-Zero Shortage Blocks: <strong>{blockwiseShortageModal.nonzeroBlocks ?? 0}</strong>
                      </p>
                    ) : (
                      <p className="small text-muted mb-0">
                        Excel Energy Shortage: <strong>{formatValue(blockwiseShortageModal.excelMu, "MU")}</strong> |{" "}
                        PSP Shortage: <strong>{formatValue(blockwiseShortageModal.pspShortage, "MU")}</strong> |{" "}
                        Peak 15-Min Shortage: <strong>{formatValue(blockwiseShortageModal.peakMw, "MW")}</strong> |{" "}
                        Status: <strong className={blockwiseShortageModal.matched ? "text-success" : "text-danger"}>{blockwiseShortageModal.matched ? "Matched" : "Mismatch"}</strong>
                      </p>
                    )}
                  </div>
                  <button type="button" className="btn btn-sm theme-btn-outline" onClick={() => setBlockwiseShortageModal(null)}>
                    Close
                  </button>
                </div>
                <div className="modal-body pt-2">
                  <div className="d-flex align-items-end gap-2 flex-wrap mb-3">
                    <div style={{ minWidth: "180px" }}>
                      <label className="form-label small fw-bold text-secondary mb-1">State / Constituent</label>
                      <select
                        className="form-select form-select-sm theme-input"
                        value={blockwiseShortageModal.state || "BIHAR"}
                        onChange={(e) => {
                          const nextState = e.target.value;
                          setBlockwiseShortageModal((prev) => ({ ...prev, state: nextState }));
                        }}
                      >
                        {DEMAND_SHORTAGE_STATES.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </div>
                    <div style={{ minWidth: "240px" }}>
                      <label className="form-label small fw-bold text-secondary mb-1">Date Range (Max 31 Days)</label>
                      <CalendarInput
                        mode="range"
                        className="form-control form-control-sm theme-input"
                        value={blockwiseShortageModal.startDate || data?.date || dateStr}
                        endValue={blockwiseShortageModal.endDate || data?.date || dateStr}
                        onRangeChange={(s, e) => {
                          setBlockwiseShortageModal((prev) => ({
                            ...prev,
                            startDate: s,
                            endDate: e || s,
                          }));
                        }}
                      />
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm theme-btn-primary d-inline-flex align-items-center gap-1"
                      disabled={blockwiseShortageModal.loading}
                      onClick={() => loadDemandShortageRangePlot(
                        blockwiseShortageModal.state || "BIHAR",
                        blockwiseShortageModal.startDate || data?.date || dateStr,
                        blockwiseShortageModal.endDate || blockwiseShortageModal.startDate || data?.date || dateStr
                      )}
                    >
                      <RefreshCw size={13} className={blockwiseShortageModal.loading ? "animate-spin-custom" : ""} />
                      <span>Load Range Plot</span>
                    </button>
                  </div>

                  {blockwiseShortageModal.loading ? (
                    <div className="d-flex align-items-center justify-content-center" style={{ height: "360px" }}>
                      <div className="spinner-border text-success spinner-border-sm me-2" role="status"></div>
                      <span className="small fw-bold text-secondary">Loading 15-min Demand &amp; Shortage Excel files...</span>
                    </div>
                  ) : blockwiseShortageModal.error ? (
                    <div className="alert alert-warning mb-0">{blockwiseShortageModal.error}</div>
                  ) : !(blockwiseShortageModal.series || []).length ? (
                    <div className="d-flex align-items-center justify-content-center text-muted fw-semibold" style={{ height: "360px" }}>
                      No 15-min Demand &amp; Shortage Excel data found for selected state and date range.
                    </div>
                  ) : (
                    <div style={{ width: "100%", height: "360px" }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={blockwiseShortageModal.series} margin={{ top: 14, right: 24, left: 4, bottom: 8 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                          <XAxis
                            dataKey={blockwiseShortageModal.mode === "range" ? "timestamp" : "time"}
                            tick={{ fontSize: 10 }}
                            interval={blockwiseShortageModal.mode === "range" ? Math.max(7, Math.floor((blockwiseShortageModal.series || []).length / 12)) : 7}
                          />
                          <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
                          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} />
                          <Tooltip
                            formatter={(value, name) => [formatValue(value, "MW"), name]}
                            labelFormatter={(label) => (blockwiseShortageModal.mode === "range" ? `Date & Block: ${label}` : `Block Time: ${label}`)}
                          />
                          <Legend />
                          <Line
                            yAxisId="left"
                            type="monotone"
                            dataKey="shortage_mw"
                            name="Shortage (MW)"
                            stroke="#DC2626"
                            strokeWidth={2.3}
                            dot={false}
                            activeDot={{ r: 5 }}
                            connectNulls
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="demand_mw"
                            name="Demand (MW)"
                            stroke="#0284C7"
                            strokeWidth={2}
                            dot={false}
                            activeDot={{ r: 5 }}
                            connectNulls
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {curveDiffModal && (
          <div
            className="modal d-block"
            tabIndex="-1"
            style={{ backgroundColor: "rgba(15, 23, 42, 0.55)", zIndex: 1060 }}
            onClick={() => setCurveDiffModal(null)}
          >
            <div
              className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-content border-0 shadow-lg" style={{ borderRadius: 14 }}>
                <div
                  className="modal-header text-white py-2 px-3"
                  style={{ background: "linear-gradient(135deg, #0f172a 0%, #1D3C96 100%)" }}
                >
                  <div>
                    <h5 className="modal-title h6 fw-bold mb-0">
                      Curve vs 2A PSP Difference Trend — {curveDiffModal.state} ({curveDiffModal.metric === "schedule" ? "Schedule ±0.5%" : "Drawal ±2.0%"})
                    </h5>
                    <div className="small opacity-75" style={{ fontSize: "0.7rem" }}>
                      Dual-axis plot of daily difference in MU and % with cushion threshold lines.
                    </div>
                  </div>
                  <button type="button" className="btn-close btn-close-white" onClick={() => setCurveDiffModal(null)} />
                </div>
                <div className="modal-body p-3">
                  <div className="d-flex flex-wrap align-items-end gap-2 mb-3 p-2 rounded bg-light border">
                    <div>
                      <div className="small fw-bold text-secondary mb-1">Metric</div>
                      <div className="btn-group btn-group-sm">
                        <button
                          type="button"
                          className={`btn btn-sm ${curveDiffModal.metric === "schedule" ? "btn-primary fw-bold" : "btn-outline-secondary"}`}
                          onClick={() => loadCurveDiffTrend(curveDiffModal.state, "schedule", curveDiffModal.startDate, curveDiffModal.endDate)}
                        >
                          Schedule (±0.5%)
                        </button>
                        <button
                          type="button"
                          className={`btn btn-sm ${curveDiffModal.metric === "drawal" ? "btn-primary fw-bold" : "btn-outline-secondary"}`}
                          onClick={() => loadCurveDiffTrend(curveDiffModal.state, "drawal", curveDiffModal.startDate, curveDiffModal.endDate)}
                        >
                          Drawal (±2.0%)
                        </button>
                      </div>
                    </div>
                    <div>
                      <div className="small fw-bold text-secondary mb-1">From Date</div>
                      <CalendarInput
                        value={curveDiffModal.startDate}
                        onChange={(v) => setCurveDiffModal((prev) => ({ ...prev, startDate: v }))}
                      />
                    </div>
                    <div>
                      <div className="small fw-bold text-secondary mb-1">To Date</div>
                      <CalendarInput
                        value={curveDiffModal.endDate}
                        onChange={(v) => setCurveDiffModal((prev) => ({ ...prev, endDate: v }))}
                      />
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm theme-btn-primary d-flex align-items-center gap-1"
                      disabled={curveDiffModal.loading}
                      onClick={() => loadCurveDiffTrend(curveDiffModal.state, curveDiffModal.metric, curveDiffModal.startDate, curveDiffModal.endDate)}
                    >
                      <RefreshCw size={13} />
                      <span>{curveDiffModal.loading ? "Loading..." : "Load Trend"}</span>
                    </button>
                  </div>

                  {curveDiffModal.error && <div className="alert alert-danger py-2 small">{curveDiffModal.error}</div>}
                  {curveDiffModal.loading ? (
                    <div className="text-center py-5 text-secondary small fw-bold">
                      <span className="spinner-border spinner-border-sm me-2 text-primary" />
                      Reading PSP Excel &amp; Curve files across date range...
                    </div>
                  ) : (
                    <>
                      <div className="border rounded p-2 mb-3 bg-white" style={{ height: 300 }}>
                        <ResponsiveContainer width="100%" height="100%">
                          <ComposedChart data={curveDiffModal.rows}>
                            <CartesianGrid {...CHART_GRID_PROPS} />
                            <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                            <YAxis yAxisId="mu" tick={{ fontSize: 11 }} unit=" MU" />
                            <YAxis yAxisId="pct" orientation="right" tick={{ fontSize: 11 }} unit="%" />
                            <Tooltip {...CHART_TOOLTIP_PROPS} />
                            <Legend wrapperStyle={{ fontSize: "0.75rem" }} />
                            <ReferenceLine yAxisId="pct" y={curveDiffModal.tolerancePct} stroke="#DC2626" strokeDasharray="4 4" label={`+${curveDiffModal.tolerancePct}%`} />
                            <ReferenceLine yAxisId="pct" y={-curveDiffModal.tolerancePct} stroke="#DC2626" strokeDasharray="4 4" label={`-${curveDiffModal.tolerancePct}%`} />
                            <ReferenceLine yAxisId="mu" y={0} stroke="#64748B" />
                            <Bar yAxisId="mu" dataKey="diff_mu" name="Diff (MU)" fill="#0284C7" radius={[3, 3, 0, 0]} />
                            <Line yAxisId="pct" type="monotone" dataKey="diff_pct" name="Diff (%)" stroke="#D97706" strokeWidth={2.5} dot={{ r: 3 }} connectNulls />
                          </ComposedChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="table-responsive" style={{ maxHeight: 240, overflow: "auto" }}>
                        <table className="table table-sm table-bordered table-hover align-middle mb-0 small">
                          <thead className="table-light" style={{ position: "sticky", top: 0 }}>
                            <tr>
                              <th>Date</th>
                              <th className="text-end">2A PSP (MU)</th>
                              <th className="text-end">Curve (MU)</th>
                              <th className="text-end">Diff (MU)</th>
                              <th className="text-end">Diff (%)</th>
                              <th className="text-center">Status (±{curveDiffModal.tolerancePct}%)</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(curveDiffModal.rows || []).map((row) => (
                              <tr key={row.date}>
                                <td className="fw-semibold">{row.date}</td>
                                <td className="text-end">{formatValue(row.psp_mu, "MU")}</td>
                                <td className="text-end">{formatValue(row.curve_mu, "MU")}</td>
                                <td className="text-end fw-semibold">{formatValue(row.diff_mu, "MU")}</td>
                                <td className="text-end fw-semibold">{row.diff_pct != null ? `${row.diff_pct}%` : "-"}</td>
                                <td className="text-center">
                                  {row.diff_mu == null ? (
                                    <span className="badge bg-light text-secondary">No Data</span>
                                  ) : (
                                    <span className={`badge ${row.ok ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger"}`}>
                                      {row.ok ? "Match" : "Mismatch"}
                                    </span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <style>{`
          @keyframes pspMismatchBlink {
            0%, 100% {
              opacity: 1;
              box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.45);
            }
            50% {
              opacity: 0.3;
              box-shadow: 0 0 0 5px rgba(220, 38, 38, 0);
            }
          }
          .psp-mismatch-blink {
            animation: pspMismatchBlink 1.1s ease-in-out infinite;
          }
        `}</style>
      </div>
    </AppShell>
  );
}
