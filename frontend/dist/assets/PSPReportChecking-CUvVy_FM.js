import { F as Activity, Jn as __toESM, P as AlertTriangle, Un as require_react, d as TrendingUp, g as RefreshCw, j as Calendar, k as ChevronDown, l as X, n as AppShell, w as FileSpreadsheet, zn as require_jsx_runtime } from "./index-GYm6gZE8.js";
import { t as CheckCircle2 } from "./check-circle-2-DgG6ifsp.js";
import { t as ChevronRight } from "./chevron-right-DB8R4m3j.js";
import { i as Legend, r as CartesianGrid, t as YAxis } from "./YAxis-GpJlQ_4W.js";
import { t as Line } from "./Line-D7ONgrMI.js";
import { t as LineChart } from "./LineChart-Czd6WMnE.js";
import { t as ReferenceLine } from "./ReferenceLine-BmAatbme.js";
import { $ as Tooltip, In as ResponsiveContainer, l as XAxis } from "./CartesianChart-4r3fb0aX.js";
import { t as CalendarInput } from "./CalendarInput-B6L47a2c.js";
import { t as API } from "./api-iCU6VdUi.js";
import { i as CHART_TOOLTIP_PROPS, r as CHART_GRID_PROPS } from "./chartTheme-kHqWcmxv.js";
// src/pages/PSPReportChecking.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var todayIso = () => {
	const value = /* @__PURE__ */ new Date();
	return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}-${String(value.getDate()).padStart(2, "0")}`;
};
var addDays = (dateStr, days) => {
	const dt = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
	dt.setDate(dt.getDate() + days);
	return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
};
var formatDate = (dateStr) => {
	if (!dateStr) return "-";
	const dt = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
	if (Number.isNaN(dt.getTime())) return dateStr;
	return dt.toLocaleDateString("en-IN", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	});
};
var formatValue = (value, unit) => {
	if (value === null || value === void 0 || value === "") return "-";
	const parsed = Number(value);
	if (!Number.isFinite(parsed)) return "-";
	const decimals = unit === "MU" ? 3 : 0;
	return parsed.toLocaleString("en-IN", {
		minimumFractionDigits: decimals,
		maximumFractionDigits: decimals
	});
};
var diffTone = (value) => {
	const parsed = Number(value);
	if (!Number.isFinite(parsed) || Math.abs(parsed) < .001) return {
		color: "#475569",
		background: "#F1F5F9"
	};
	return parsed > 0 ? {
		color: "#B45309",
		background: "#FEF3C7"
	} : {
		color: "#047857",
		background: "#D1FAE5"
	};
};
var renderValueWithDiff = (value, operationalValue, unit) => {
	if (value === null || value === void 0 || value === "") return "-";
	const parsedVal = Number(value);
	if (!Number.isFinite(parsedVal)) return "-";
	const valStr = formatValue(parsedVal, unit);
	const parsedOp = Number(operationalValue);
	if (!Number.isFinite(parsedOp)) return valStr;
	const diff = parsedOp - parsedVal;
	const decimals = unit === "MU" ? 3 : 0;
	const tolerance = unit === "MU" ? 5e-4 : .5;
	let diffStr = "";
	let diffColor = "#64748B";
	if (Math.abs(diff) < tolerance) {
		diffStr = decimals === 3 ? "0.000" : "0";
		diffColor = "#64748B";
	} else if (diff > 0) {
		diffStr = `+${Math.abs(diff).toLocaleString("en-IN", {
			minimumFractionDigits: decimals,
			maximumFractionDigits: decimals
		})}`;
		diffColor = "#15803D";
	} else {
		diffStr = `-${Math.abs(diff).toLocaleString("en-IN", {
			minimumFractionDigits: decimals,
			maximumFractionDigits: decimals
		})}`;
		diffColor = "#DC2626";
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "text-nowrap",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: valStr }),
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				style: {
					fontSize: "0.72rem",
					fontWeight: 700,
					color: diffColor
				},
				title: `Difference from today (Operational - Reference): ${diffStr} ${unit || ""}`,
				children: [
					"(",
					diffStr,
					")"
				]
			})
		]
	});
};
var demandGroups = [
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
			["hourly_status", "Hr"],
			["curve", "Curve"],
			["diff", "Diff"]
		]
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
			["curve", "Curve"],
			["diff", "Diff"]
		]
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
			["curve", "Curve"],
			["diff", "Diff"]
		]
	},
	{
		key: "min_demand",
		label: "Min Demand",
		color: "#F3E8FF",
		border: "#7C3AED",
		columns: [["hourly_api", "Hourly"], ["curve", "Curve"]]
	}
];
function PSPReportChecking() {
	const [dateStr, setDateStr] = (0, import_react.useState)(addDays(todayIso(), -1));
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [data, setData] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [sourceRefreshLoading, setSourceRefreshLoading] = (0, import_react.useState)(false);
	const [activeTable, setActiveTable] = (0, import_react.useState)("energy");
	const [shortageTrendOpen, setShortageTrendOpen] = (0, import_react.useState)(false);
	const [shortageTrendLoading, setShortageTrendLoading] = (0, import_react.useState)(false);
	const [shortageTrendError, setShortageTrendError] = (0, import_react.useState)("");
	const [shortageTrend, setShortageTrend] = (0, import_react.useState)(null);
	const [trendStartDate, setTrendStartDate] = (0, import_react.useState)(addDays(todayIso(), -14));
	const [trendEndDate, setTrendEndDate] = (0, import_react.useState)(addDays(todayIso(), -1));
	const [trendState, setTrendState] = (0, import_react.useState)("ER");
	const [summaryModal, setSummaryModal] = (0, import_react.useState)(null);
	const [sevenDayChartModal, setSevenDayChartModal] = (0, import_react.useState)(null);
	const [blockwiseShortageModal, setBlockwiseShortageModal] = (0, import_react.useState)(null);
	const [excelCompareOpen, setExcelCompareOpen] = (0, import_react.useState)(false);
	const [excelCompareLoading, setExcelCompareLoading] = (0, import_react.useState)(false);
	const [excelCompareError, setExcelCompareError] = (0, import_react.useState)("");
	const [excelCompareData, setExcelCompareData] = (0, import_react.useState)(null);
	const [excelCompareSection, setExcelCompareSection] = (0, import_react.useState)("ALL");
	const [excelCompareMismatchesOnly, setExcelCompareMismatchesOnly] = (0, import_react.useState)(false);
	const [excelDeepOpen, setExcelDeepOpen] = (0, import_react.useState)(false);
	const [excelDeepLoading, setExcelDeepLoading] = (0, import_react.useState)(false);
	const [excelDeepError, setExcelDeepError] = (0, import_react.useState)("");
	const [excelDeepData, setExcelDeepData] = (0, import_react.useState)(null);
	const [excelDeepTab, setExcelDeepTab] = (0, import_react.useState)("3A");
	const [excelDeepMismatchesOnly, setExcelDeepMismatchesOnly] = (0, import_react.useState)(false);
	const detailSectionRef = (0, import_react.useRef)(null);
	const loadReport = async (nextDate = dateStr, includeCurve = false) => {
		try {
			setLoading(true);
			setError("");
			const res = await API.getPspReportChecking(nextDate, includeCurve);
			if (!res.success) throw new Error(res.message || "Unable to load report checking data");
			setData(res);
			if (res.tables?.length && !res.tables.some((table) => table.key === activeTable)) setActiveTable(res.tables[0].key);
		} catch (err) {
			console.error("Error loading PSP report checking:", err);
			setError(err.message || "Unable to load PSP report checking data.");
			setData(null);
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadReport(dateStr);
	}, []);
	(0, import_react.useEffect)(() => {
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
				throw new Error(failedKeys.length ? `Source refresh completed with failures: ${failedKeys.join(", ")}` : res.message || "Source refresh failed.");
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
	const loadShortageTrend = async (start = trendStartDate, end = trendEndDate, state = trendState) => {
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
	const table = (0, import_react.useMemo)(() => tables.find((item) => item.key === activeTable) || tables[0], [activeTable, tables]);
	const showCurveColumns = table?.include_curve_columns !== false;
	const isShortageTable = table?.table_type === "shortage";
	const isShortageCrossCheckTable = table?.table_type === "shortage_crosscheck";
	const isDemandTable = table?.table_type === "demand";
	const isTransnationalTable = table?.table_type === "transnational";
	const checkSummary = (0, import_react.useMemo)(() => {
		if (!data) return null;
		const groups = [];
		const addGroup = (key, label, count, detail, severity = "danger", options = {}) => {
			groups.push({
				key,
				label,
				count,
				detail,
				severity,
				...options
			});
		};
		const frequencyTotal = Number(data.frequency_check?.total_band_percent);
		const frequencyOk = Number.isFinite(frequencyTotal) && Math.abs(frequencyTotal - 100) <= .05;
		addGroup("frequency_sum", "Frequency Sum Check", frequencyOk ? 0 : 1, Number.isFinite(frequencyTotal) ? `FREQ4 + FREQ5 + FREQ7 = ${frequencyTotal.toFixed(2)}%` : "Frequency band data not available", frequencyOk ? "success" : "danger", {
			columns: [
				"Check",
				"Value",
				"Status"
			],
			rows: [{
				Check: "FREQ4 + FREQ5 + FREQ7",
				Value: Number.isFinite(frequencyTotal) ? `${frequencyTotal.toFixed(2)}%` : "-",
				Status: frequencyOk ? "OK" : "Check"
			}]
		});
		const demandTable = (data.tables || []).find((item) => item.table_type === "demand");
		const hourlyMismatch = (demandTable?.rows || []).filter((row) => row.max_demand_hourly_status === false);
		addGroup("hourly_demand", "Hourly Demand Match", hourlyMismatch.length, hourlyMismatch.length ? hourlyMismatch.map((row) => row.state).slice(0, 4).join(", ") : "All hourly boundary values match within tolerance", hourlyMismatch.length ? "danger" : "success", {
			tableKey: demandTable?.key,
			columns: [
				"State",
				"PSP MW",
				"Hourly MW",
				"Reason"
			],
			rows: hourlyMismatch.map((row) => ({
				State: row.state,
				"PSP MW": formatValue(row.max_demand_operational, "MW"),
				"Hourly MW": formatValue(row.max_demand_hourly_api, "MW"),
				Reason: row.max_demand_hourly_reason || "-"
			}))
		});
		const transnationalTable = (data.tables || []).find((item) => item.table_type === "transnational");
		const transnationalFailures = (transnationalTable?.rows || []).filter((row) => row.status && row.status !== "OK");
		addGroup("transnational", "Transnational Logic", transnationalFailures.length, transnationalFailures.length ? transnationalFailures.map((row) => row.name).slice(0, 4).join(", ") : "Day order and schedule checks passed", transnationalFailures.length ? "danger" : "success", {
			tableKey: transnationalTable?.key,
			columns: [
				"Name",
				"Status",
				"Day Order",
				"Schedule",
				"Remarks"
			],
			rows: transnationalFailures.map((row) => ({
				Name: row.name,
				Status: row.status || "-",
				"Day Order": row.day_order_ok === false ? "Check" : "OK",
				Schedule: row.schedule_actual_ok === false ? "Check" : "OK",
				Remarks: row.remarks || "-"
			}))
		});
		const shortageTable = (data.tables || []).find((item) => item.table_type === "shortage");
		const shortagePositive = (shortageTable?.rows || []).filter((row) => [
			"day_shortage",
			"max_demand_shortage",
			"peak_shortage",
			"off_peak_shortage"
		].some((key) => Number(row[key]) > 0));
		addGroup("shortage_sign", "Shortage Sign", shortagePositive.length, shortagePositive.length ? shortagePositive.map((row) => row.state).slice(0, 4).join(", ") : "All shortage values are negative or zero", shortagePositive.length ? "danger" : "success", {
			tableKey: shortageTable?.key,
			columns: [
				"State",
				"Day MU",
				"Max MW",
				"Peak MW",
				"Off Peak MW"
			],
			rows: shortagePositive.map((row) => ({
				State: row.state,
				"Day MU": formatValue(row.day_shortage, "MU"),
				"Max MW": formatValue(row.max_demand_shortage, "MW"),
				"Peak MW": formatValue(row.peak_shortage, "MW"),
				"Off Peak MW": formatValue(row.off_peak_shortage, "MW")
			}))
		});
		const curveVarianceRows = [];
		(data.tables || []).forEach((item) => {
			if (item.table_type === "demand") {
				(item.rows || []).forEach((row) => {
					[
						["max_demand_diff", "Max Demand"],
						["peak_demand_diff", "Peak Demand"],
						["off_peak_demand_diff", "Off Peak"]
					].forEach(([key, label]) => {
						const value = Number(row[key]);
						if (Number.isFinite(value) && Math.abs(value) > 1) curveVarianceRows.push({
							Table: item.title,
							Item: row.state,
							Field: label,
							Difference: formatValue(value, "MW"),
							Unit: "MW"
						});
					});
				});
				return;
			}
			if (item.include_curve_columns === false) return;
			(item.rows || []).forEach((row) => {
				const value = Number(row.difference_operational_vs_curve);
				const tolerance = item.unit === "MU" ? .01 : 1;
				if (Number.isFinite(value) && Math.abs(value) > tolerance) curveVarianceRows.push({
					Table: item.title,
					Item: row.state || row.name || "-",
					Field: "Operational - Curve",
					Difference: formatValue(value, item.unit),
					Unit: item.unit || "-"
				});
			});
		});
		addGroup("curve_variance", "Curve Variance", curveVarianceRows.length, data.curve?.available ? "Operational and curve-file figures outside tolerance" : "Curve file not loaded for variance check", curveVarianceRows.length ? "warning" : "success", {
			tableKey: demandTable?.key,
			columns: [
				"Table",
				"Item",
				"Field",
				"Difference",
				"Unit"
			],
			rows: curveVarianceRows
		});
		return {
			groups,
			violationCount: groups.filter((group) => group.severity !== "success").reduce((sum, group) => sum + group.count, 0)
		};
	}, [data]);
	const openSummaryDetails = (group) => {
		setSummaryModal(group);
		if (group.tableKey) setActiveTable(group.tableKey);
	};
	const showSummaryInTable = () => {
		if (summaryModal?.tableKey) setActiveTable(summaryModal.tableKey);
		setSummaryModal(null);
		setTimeout(() => {
			detailSectionRef.current?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}, 50);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container-fluid theme-page-container ui-kit-page",
		style: { padding: "24px" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "theme-glass-card position-relative overflow-hidden border-0 text-white mb-3",
				style: {
					background: "linear-gradient(135deg, #022726 0%, #03624C 55%, #17876D 100%)",
					borderRadius: "18px",
					padding: "18px 22px"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-flex align-items-center justify-content-between gap-3 flex-wrap position-relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "badge rounded-pill fw-bold text-dark mb-2",
							style: {
								backgroundColor: "#00DF81",
								fontSize: "0.68rem",
								letterSpacing: "0.05em"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
								size: 11,
								className: "me-1 align-text-bottom"
							}), "PSP REPORT CHECK"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "fw-bold mb-1",
							style: { fontSize: "1.42rem" },
							children: "PSP Report Checking"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-0",
							style: {
								color: "#D1FAE5",
								fontSize: "0.8rem"
							},
							children: "Operational PSP values compared with recent history and 30-second curve file calculations."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "d-flex align-items-end gap-2 flex-wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "form-label small fw-bold mb-1",
								style: { color: "#D1FAE5" },
								children: "Operational Date"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
								className: "form-control theme-input",
								value: dateStr,
								onChange: setDateStr,
								style: { minWidth: "160px" }
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "btn theme-btn-action d-flex align-items-center gap-2",
								onClick: () => loadReport(dateStr),
								disabled: loading || sourceRefreshLoading,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
									size: 14,
									className: loading ? "animate-spin-custom" : ""
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Load Check" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "btn theme-btn-outline d-flex align-items-center gap-2",
								onClick: refreshSourcesAndLoad,
								disabled: loading || sourceRefreshLoading,
								style: { backgroundColor: "rgba(255,255,255,0.92)" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
									size: 14,
									className: sourceRefreshLoading ? "animate-spin-custom" : ""
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fetch Sources & Recalculate" })]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "theme-glass-card p-3 mb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-flex align-items-start justify-content-between gap-3 flex-wrap mb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "h6 fw-bold mb-1 text-dark d-flex align-items-center gap-2",
						children: [checkSummary?.violationCount ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertTriangle, {
							size: 17,
							className: "text-danger"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, {
							size: 17,
							className: "text-success"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Summary of Violated Figures / Logic" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "small text-muted mb-0",
						style: { fontSize: "0.73rem" },
						children: "Front summary for PSP report-check exceptions. Detailed tables are available below."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `rounded-3 px-3 py-2 fw-bold ${checkSummary?.violationCount ? "text-danger" : "text-success"}`,
						style: {
							backgroundColor: checkSummary?.violationCount ? "#FEE2E2" : "#DCFCE7",
							minWidth: "130px",
							textAlign: "center"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "d-block",
							style: {
								fontSize: "1.35rem",
								lineHeight: 1
							},
							children: checkSummary?.violationCount ?? "-"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "d-block",
							style: { fontSize: "0.68rem" },
							children: "Open Items"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "d-grid",
					style: {
						gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
						gap: "10px"
					},
					children: (checkSummary?.groups || []).map((group) => {
						const tone = group.severity === "success" ? {
							bg: "#F0FDF4",
							border: "#22C55E",
							text: "#15803D"
						} : group.severity === "warning" ? {
							bg: "#FFFBEB",
							border: "#F59E0B",
							text: "#B45309"
						} : {
							bg: "#FEF2F2",
							border: "#EF4444",
							text: "#B91C1C"
						};
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3 border bg-white p-2",
							role: "button",
							tabIndex: 0,
							onClick: () => openSummaryDetails(group),
							onKeyDown: (event) => {
								if (event.key === "Enter" || event.key === " ") {
									event.preventDefault();
									openSummaryDetails(group);
								}
							},
							style: {
								borderLeft: `4px solid ${tone.border}`,
								cursor: "pointer",
								transition: "transform 0.16s ease, box-shadow 0.16s ease"
							},
							title: "Open detail",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "fw-bold text-dark",
									style: { fontSize: "0.78rem" },
									children: group.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "fw-bold rounded-pill px-2 py-1",
									style: {
										backgroundColor: tone.bg,
										color: tone.text,
										fontSize: "0.72rem"
									},
									children: group.count
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-secondary mt-1 text-truncate",
								title: group.detail,
								style: { fontSize: "0.69rem" },
								children: group.detail
							})]
						}, group.key);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row g-3 mb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12 col-lg-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-glass-card p-3 h-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex align-items-center gap-2 mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
								size: 16,
								className: "text-success"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "h6 fw-bold mb-0 text-dark",
								children: "Comparison Basis"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "row g-2 mt-1",
							children: [
								["Operational Day", formatDate(data?.date || dateStr)],
								["Yesterday (D-2)", formatDate(addDays(data?.date || dateStr, -1))],
								["Average Window", "Previous 7 available days"],
								["Same Day Last Week", formatDate(addDays(data?.date || dateStr, -7))],
								["Same Day Last Year", formatDate(`${Number((data?.date || dateStr).slice(0, 4)) - 1}${(data?.date || dateStr).slice(4)}`)]
							].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "col-6 col-md-4 col-xl",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2 rounded-3 bg-light border border-light-subtle h-100",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "d-block text-muted small fw-bold",
										children: label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "d-block text-dark fw-bold",
										style: { fontSize: "0.84rem" },
										children: value
									})]
								})
							}, label))
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12 col-lg-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-glass-card p-3 h-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex align-items-center gap-2 mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
								size: 16,
								className: data?.curve?.available ? "text-success" : "text-warning"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "h6 fw-bold mb-0 text-dark",
								children: "Curve File Source"
							})]
						}), data?.curve?.available ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex align-items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, {
								size: 16,
								className: "text-success mt-1"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "fw-bold text-dark",
								style: { fontSize: "0.82rem" },
								children: data.curve.file
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-secondary",
								style: {
									fontSize: "0.72rem",
									wordBreak: "break-all"
								},
								children: data.curve.path
							})] })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex align-items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertTriangle, {
								size: 16,
								className: "text-warning mt-1"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-secondary fw-semibold",
								style: { fontSize: "0.76rem" },
								children: data?.curve?.message || error || "Use Fetch Sources & Recalculate to cache Excel-derived curve values in Mongo."
							})]
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "theme-glass-card p-3",
				ref: detailSectionRef,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-flex align-items-center justify-content-between gap-2 flex-wrap mb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "h6 fw-bold mb-0 text-dark",
						children: "Report Checking Tables"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "small text-muted mb-0",
						style: { fontSize: "0.73rem" },
						children: table?.source_key || "Curve energy is calculated as sum of 30-second MW samples divided by 120000."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "d-flex gap-2 flex-wrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "btn btn-sm theme-btn-outline d-flex align-items-center gap-1",
							onClick: openShortageTrend,
							style: {
								fontSize: "0.72rem",
								padding: "5px 10px"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Shortage Trend" })]
						}), tables.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: `btn btn-sm ${item.key === table?.key ? "theme-btn-primary" : "theme-btn-outline"}`,
							onClick: () => setActiveTable(item.key),
							style: {
								fontSize: "0.72rem",
								padding: "5px 10px"
							},
							children: item.title
						}, item.key))]
					})]
				}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-flex align-items-center justify-content-center py-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "spinner-border text-success spinner-border-sm me-2",
						role: "status"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "small fw-bold text-secondary",
						children: "Loading PSP checking data..."
					})]
				}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "alert alert-warning mb-0",
					children: error
				}) : !table ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-center text-muted fw-semibold py-5",
					children: "No report checking data loaded."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "table-responsive",
					style: {
						maxHeight: "62vh",
						overflow: "auto"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "table table-hover align-middle theme-table mb-0",
						style: { minWidth: isShortageTable ? "820px" : isShortageCrossCheckTable ? "880px" : isDemandTable ? "2150px" : isTransnationalTable ? "1280px" : "1180px" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							style: {
								position: "sticky",
								top: 0,
								zIndex: 2
							},
							children: isDemandTable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									width: "150px",
									background: "#F8FAFC"
								},
								children: "Constituent"
							}), demandGroups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-center",
								colSpan: group.columns.length,
								style: {
									background: group.color,
									borderTop: `3px solid ${group.border}`
								},
								children: group.label
							}, group.key))] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {}), demandGroups.flatMap((group) => group.columns.map(([, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-end",
								style: { background: group.color },
								children: label
							}, `${group.key}-${label}`)))] })] }) : isTransnationalTable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Type" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Name" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end",
									children: "Day Peak"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end",
									children: "Day Avg"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end",
									children: "Day Min"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end",
									children: "Scheduled EX"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end",
									children: "Actual EX"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end",
									children: "Diff %"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Day Order" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Schedule" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Remarks" })
							] }) : isShortageTable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: (table.columns || []).map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: column.key === "state" ? "" : "text-end",
								title: column.source || "",
								children: column.label
							}, column.key)) }) : isShortageCrossCheckTable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									style: { width: "180px" },
									children: "Constituent"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end",
									title: "Report on energy shortage_ERLDC_ddmmyyyy.xlsx",
									children: "Excel Energy Shortage (MU)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end",
									title: "RTG_DB > psp_data > pspstateloaddetailsER > SHORTAGE",
									children: "PSP Shortage (MU)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end",
									children: "Diff (MU)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end",
									title: "DemandAndShortageData_dd_mm_yyyy.xlsx",
									children: "Peak 15-Min Shortage (MW)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-center",
									children: "Status"
								})
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									style: { width: "170px" },
									children: "Constituent"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end",
									children: "Operational Day"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end",
									title: `1 day prior: ${formatDate(addDays(data?.date || dateStr, -1))}`,
									children: "Yesterday"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end",
									children: "Avg Last 7 Days"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end",
									children: "Same Day Last Week"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end",
									children: "Same Day Last Year"
								}),
								showCurveColumns && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end",
									children: "Curve File"
								}),
								showCurveColumns && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end",
									children: "Operational - Curve"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: table.rows.map((row) => {
							const tone = diffTone(row.difference_operational_vs_curve);
							if (isDemandTable) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "fw-bold text-dark",
								children: row.state
							}), demandGroups.flatMap((group) => group.columns.map(([suffix]) => {
								if (suffix === "hourly_status") {
									const status = row.max_demand_hourly_status;
									const reason = row.max_demand_hourly_reason || "";
									const hourlyValue = row.max_demand_hourly_api;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `fw-bold ${status === true ? "text-success" : status === false ? "text-danger" : "text-secondary"}`,
											style: {
												fontSize: "0.72rem",
												cursor: "help"
											},
											title: reason,
											children: formatValue(hourlyValue, "MW")
										})
									}, `${group.key}-${suffix}`);
								}
								const value = row[`${group.key}_${suffix}`];
								if (suffix === "time") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-end text-secondary fw-semibold",
									children: value || "-"
								}, `${group.key}-${suffix}`);
								if (suffix === "hourly_diff") {
									const tone = diffTone(value);
									const isMismatch = row[`${group.key}_hourly_status`] === false || value !== null && value !== void 0 && Math.abs(Number(value)) >= .001;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `fw-bold rounded-pill px-2 py-1${isMismatch ? " psp-mismatch-blink" : ""}`,
											style: {
												color: tone.color,
												backgroundColor: tone.background,
												fontSize: "0.72rem"
											},
											children: formatValue(value, "MW")
										})
									}, `${group.key}-${suffix}`);
								}
								if (suffix === "diff") {
									const tone = diffTone(value);
									const isMismatch = value !== null && value !== void 0 && Math.abs(Number(value)) >= .001;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `fw-bold rounded-pill px-2 py-1${isMismatch ? " psp-mismatch-blink" : ""}`,
											style: {
												color: tone.color,
												backgroundColor: tone.background,
												fontSize: "0.72rem"
											},
											children: formatValue(value, "MW")
										})
									}, `${group.key}-${suffix}`);
								}
								if ([
									"yesterday",
									"average_last_7_days",
									"same_day_last_week",
									"same_day_last_year"
								].includes(suffix)) {
									const operationalValue = row[`${group.key}_operational`];
									const sevenDaySeries = suffix === "average_last_7_days" ? row[`${group.key}_last_7_days_series`] : null;
									const canOpenSevenDay = suffix === "average_last_7_days" && Array.isArray(sevenDaySeries) && sevenDaySeries.length > 0;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end",
										style: canOpenSevenDay ? { cursor: "pointer" } : void 0,
										title: canOpenSevenDay ? `Click to view 7-day ${group.label} graph for ${row.state}` : void 0,
										onClick: canOpenSevenDay ? () => setSevenDayChartModal({
											state: row.state,
											metricLabel: group.label,
											unit: "MW",
											avgValue: value,
											operationalValue,
											color: group.border || "#0284C7",
											series: sevenDaySeries
										}) : void 0,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: canOpenSevenDay ? "d-inline-flex align-items-center gap-1 justify-content-end" : void 0,
											children: [canOpenSevenDay && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {
												size: 12,
												style: {
													color: group.border || "#0284C7",
													flexShrink: 0
												}
											}), renderValueWithDiff(value, operationalValue, "MW")]
										})
									}, `${group.key}-${suffix}`);
								}
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: suffix === "operational" ? "text-end fw-bold" : "text-end",
									style: suffix === "curve" ? {
										color: "#03624C",
										fontWeight: 700
									} : void 0,
									children: formatValue(value, "MW")
								}, `${group.key}-${suffix}`);
							}))] }, row.state);
							if (isTransnationalTable) {
								const dayOk = row.day_order_ok;
								const schOk = row.schedule_actual_ok;
								const statusOk = row.status === "OK";
								const badge = (value) => {
									if (value === null || value === void 0) return {
										text: "N/A",
										cls: "bg-secondary-subtle text-secondary"
									};
									return value ? {
										text: "OK",
										cls: "bg-success-subtle text-success"
									} : {
										text: "CHECK",
										cls: "bg-warning-subtle text-warning"
									};
								};
								const dayBadge = badge(dayOk);
								const schBadge = badge(schOk);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "fw-bold text-secondary",
										children: row.type
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "fw-bold text-dark",
										children: row.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end",
										children: formatValue(row.day_peak, "MW")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end",
										children: formatValue(row.day_avg, "MW")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end",
										children: formatValue(row.day_min, "MW")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end",
										children: formatValue(row.scheduled_ex, "MU")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end",
										children: formatValue(row.actual_ex, "MU")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end",
										children: formatValue(row.schedule_actual_diff_percent, "MW")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `fw-bold rounded-pill px-2 py-1 ${dayBadge.cls}`,
										style: { fontSize: "0.72rem" },
										children: dayBadge.text
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `fw-bold rounded-pill px-2 py-1 ${schBadge.cls}`,
										style: { fontSize: "0.72rem" },
										children: schBadge.text
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `fw-bold rounded-pill px-2 py-1 ${statusOk ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger"}`,
										style: { fontSize: "0.72rem" },
										children: row.status
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-secondary",
										style: {
											fontSize: "0.74rem",
											minWidth: "260px"
										},
										children: row.remarks
									})
								] }, `${row.type}-${row.name}`);
							}
							if (isShortageTable) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "fw-bold text-dark",
									children: row.state
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-end fw-bold",
									children: formatValue(row.day_shortage, "MU")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-end fw-bold",
									children: formatValue(row.max_demand_shortage, "MW")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-end fw-bold",
									children: formatValue(row.peak_shortage, "MW")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-end fw-bold",
									children: formatValue(row.off_peak_shortage, "MW")
								})
							] }, row.state);
							if (isShortageCrossCheckTable) {
								const matched = row.matched !== false;
								const diffToneSc = diffTone(row.diff_mu);
								const hasSeries = Array.isArray(row.blockwise_series) && row.blockwise_series.length > 0;
								const openModal = () => {
									if (!hasSeries) return;
									setBlockwiseShortageModal({
										state: row.state,
										excelMu: row.excel_mu,
										pspShortage: row.psp_shortage,
										diffMu: row.diff_mu,
										matched,
										peakMw: row.peak_block_shortage_mw,
										series: row.blockwise_series
									});
								};
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "fw-bold text-dark",
										children: row.state
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end",
										style: hasSeries ? { cursor: "pointer" } : void 0,
										title: hasSeries ? `Click to view 15-min blockwise shortage & demand plot for ${row.state}` : void 0,
										onClick: openModal,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `d-inline-flex align-items-center gap-1 fw-bold rounded-pill px-2 py-1 ${!matched ? "psp-mismatch-blink" : ""}`,
											style: {
												color: !matched ? "#B91C1C" : "#03624C",
												backgroundColor: !matched ? "#FEE2E2" : "#ECFDF5",
												fontSize: "0.75rem"
											},
											children: [hasSeries && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 12 }), formatValue(row.excel_mu, "MU")]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end fw-bold",
										style: hasSeries ? { cursor: "pointer" } : void 0,
										onClick: openModal,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: !matched ? "text-danger psp-mismatch-blink d-inline-block rounded px-1" : "text-dark",
											children: formatValue(row.psp_shortage, "MU")
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `fw-bold rounded-pill px-2 py-1${!matched ? " psp-mismatch-blink" : ""}`,
											style: {
												color: diffToneSc.color,
												backgroundColor: diffToneSc.background,
												fontSize: "0.74rem"
											},
											children: formatValue(row.diff_mu, "MU")
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end fw-semibold text-secondary",
										children: formatValue(row.peak_block_shortage_mw, "MW")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `fw-bold rounded-pill px-2 py-1 ${matched ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger psp-mismatch-blink"}`,
											style: { fontSize: "0.72rem" },
											children: matched ? "Matched" : "Mismatch"
										})
									})
								] }, row.state);
							}
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "fw-bold text-dark",
									children: row.state
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-end fw-bold",
									children: formatValue(row.operational_day, table.unit)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-end",
									children: renderValueWithDiff(row.yesterday, row.operational_day, table.unit)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-end",
									style: Array.isArray(row.last_7_days_series) && row.last_7_days_series.length ? { cursor: "pointer" } : void 0,
									title: Array.isArray(row.last_7_days_series) && row.last_7_days_series.length ? `Click to view 7-day ${table.title} graph for ${row.state}` : void 0,
									onClick: Array.isArray(row.last_7_days_series) && row.last_7_days_series.length ? () => setSevenDayChartModal({
										state: row.state,
										metricLabel: table.title,
										unit: table.unit,
										avgValue: row.average_last_7_days,
										operationalValue: row.operational_day,
										color: "#03624C",
										series: row.last_7_days_series
									}) : void 0,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-inline-flex align-items-center gap-1 justify-content-end",
										children: [Array.isArray(row.last_7_days_series) && row.last_7_days_series.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {
											size: 12,
											style: {
												color: "#03624C",
												flexShrink: 0
											}
										}), renderValueWithDiff(row.average_last_7_days, row.operational_day, table.unit)]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-end",
									children: renderValueWithDiff(row.same_day_last_week, row.operational_day, table.unit)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-end",
									children: renderValueWithDiff(row.same_day_last_year, row.operational_day, table.unit)
								}),
								showCurveColumns && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-end fw-bold",
									style: { color: "#03624C" },
									children: formatValue(row.curve_file, table.unit)
								}),
								showCurveColumns && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-end",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `fw-bold rounded-pill px-2 py-1${row.difference_operational_vs_curve !== null && row.difference_operational_vs_curve !== void 0 && Math.abs(Number(row.difference_operational_vs_curve)) >= .001 ? " psp-mismatch-blink" : ""}`,
										style: {
											color: tone.color,
											backgroundColor: tone.background,
											fontSize: "0.74rem"
										},
										children: formatValue(row.difference_operational_vs_curve, table.unit)
									})
								})
							] }, row.state);
						}) })]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "theme-glass-card p-3 mt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-flex align-items-center justify-content-between gap-2 flex-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "btn btn-link text-decoration-none p-0 d-flex align-items-center gap-2 text-dark fw-bold",
						onClick: () => setExcelDeepOpen((prev) => !prev),
						children: [
							excelDeepOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 18 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
								size: 18,
								style: { color: "#1D3C96" }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PSP Excel Deep Check (3A Gen, 3A-2A Consistency & 2A Curve/Shortage) — On-the-Fly" })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "d-flex align-items-center gap-2",
						children: [excelDeepData?.file && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "badge bg-light text-dark border",
							style: { fontSize: "0.72rem" },
							children: [
								excelDeepData.file.filename,
								" (R",
								excelDeepData.file.rev_rank,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "btn btn-sm theme-btn-primary d-flex align-items-center gap-1",
							onClick: handleRunExcelDeepCheck,
							disabled: excelDeepLoading,
							style: {
								fontSize: "0.74rem",
								padding: "5px 12px"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
								size: 13,
								className: excelDeepLoading ? "spin" : ""
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: excelDeepLoading ? "Checking..." : "Run Excel Deep Check" })]
						})]
					})]
				}), excelDeepOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 pt-3 border-top",
					children: [
						!excelDeepData && !excelDeepLoading && !excelDeepError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-muted small py-2",
							children: [
								"Click ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Run Excel Deep Check" }),
								" to validate Section 3A generation rules (with 7-day click trends & CRMS outage capacity on bar), 3A-2A consistency, and 2A Curve/Shortage cross-checks on the fly (nothing is saved)."
							]
						}),
						excelDeepLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex align-items-center justify-content-center py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "spinner-border text-primary spinner-border-sm me-2",
								role: "status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "small fw-bold text-secondary",
								children: "Running on-the-fly PSP Excel, Curve & CRMS outage checks..."
							})]
						}),
						excelDeepError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "alert alert-warning mb-0 py-2 small",
							children: excelDeepError
						}),
						excelDeepData && !excelDeepLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-between gap-2 flex-wrap mb-3 p-2 rounded-3 bg-light border",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "small text-secondary",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "PSP Excel:" }),
										" ",
										excelDeepData.file?.filename,
										" (R",
										excelDeepData.file?.rev_rank,
										")",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "ms-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Curve File:" }),
												" ",
												excelDeepData.curve_file || "Not Found"
											]
										}),
										excelDeepData.curve_error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "ms-2 text-danger",
											children: [
												"(",
												excelDeepData.curve_error,
												")"
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "form-check form-switch d-flex align-items-center gap-2 mb-0 small fw-semibold",
									style: { cursor: "pointer" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "form-check-input",
										type: "checkbox",
										checked: excelDeepMismatchesOnly,
										onChange: (e) => setExcelDeepMismatchesOnly(e.target.checked)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mismatches Only" })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex gap-2 flex-wrap mb-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: `btn btn-sm ${excelDeepTab === "3A" ? "theme-btn-primary" : "theme-btn-outline"}`,
										onClick: () => setExcelDeepTab("3A"),
										style: {
											fontSize: "0.73rem",
											padding: "5px 11px"
										},
										children: [
											"3A State Entity Gen (",
											excelDeepData.summary?.["3a_total"] || 0,
											")",
											(excelDeepData.summary?.["3a_mismatches"] || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "badge bg-danger text-white ms-1 psp-mismatch-blink",
												style: { fontSize: "0.66rem" },
												children: excelDeepData.summary["3a_mismatches"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: `btn btn-sm ${excelDeepTab === "3A_2A" ? "theme-btn-primary" : "theme-btn-outline"}`,
										onClick: () => setExcelDeepTab("3A_2A"),
										style: {
											fontSize: "0.73rem",
											padding: "5px 11px"
										},
										children: [
											"3A vs 2A Consistency (",
											excelDeepData.summary?.["3a_2a_total"] || 0,
											")",
											(excelDeepData.summary?.["3a_2a_mismatches"] || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "badge bg-danger text-white ms-1 psp-mismatch-blink",
												style: { fontSize: "0.66rem" },
												children: excelDeepData.summary["3a_2a_mismatches"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: `btn btn-sm ${excelDeepTab === "2A_CC" ? "theme-btn-primary" : "theme-btn-outline"}`,
										onClick: () => setExcelDeepTab("2A_CC"),
										style: {
											fontSize: "0.73rem",
											padding: "5px 11px"
										},
										children: [
											"2A Curve & Shortage Cross-Check (",
											excelDeepData.summary?.["2a_cc_total"] || 0,
											")",
											(excelDeepData.summary?.["2a_cc_mismatches"] || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "badge bg-danger text-white ms-1 psp-mismatch-blink",
												style: { fontSize: "0.66rem" },
												children: excelDeepData.summary["2a_cc_mismatches"]
											})
										]
									})
								]
							}),
							excelDeepTab === "3A" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "table-responsive border rounded-3",
								style: {
									maxHeight: "52vh",
									overflow: "auto"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "table table-bordered table-hover align-middle theme-table mb-0",
									style: {
										minWidth: "1260px",
										fontSize: "0.75rem"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										style: {
											position: "sticky",
											top: 0,
											zIndex: 2
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)"
												},
												children: "State"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)"
												},
												children: "Station"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-end text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)"
												},
												children: "Inst. Cap"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-end text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)"
												},
												children: "Outage (MW)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-end text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)"
												},
												children: "Cap on Bar"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-end text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)"
												},
												children: "19:00 Peak"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-end text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)"
												},
												children: "03:00 Off-Peak"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-end text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)"
												},
												children: "Avg MW"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-end text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)"
												},
												children: "Day Peak (7D)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-end text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)"
												},
												children: "Min Gen"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-end text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)"
												},
												children: "Gross (MU)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-end text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)"
												},
												children: "Net (MU) (7D)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-center text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)",
													minWidth: "180px"
												},
												children: "Check Status"
											})
										] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (excelDeepData.checks_3a || []).filter((r) => !excelDeepMismatchesOnly || !r.overall_ok).map((r, idx) => {
										const hasPeak7d = Array.isArray(r.day_peak_7d_series) && r.day_peak_7d_series.length > 0;
										const hasNet7d = Array.isArray(r.net_mu_7d_series) && r.net_mu_7d_series.length > 0;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											style: !r.overall_ok ? { backgroundColor: "#FFFBFB" } : void 0,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "fw-bold text-secondary",
													children: r.state
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "fw-bold text-dark",
													title: r.raw_name,
													children: r.station
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "text-end",
													children: formatValue(r.inst_cap, "MW")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "text-end",
													title: r.outage_units || "No CRMS outage",
													children: formatValue(r.outage_mw, "MW")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "text-end fw-semibold",
													children: formatValue(r.cap_on_bar, "MW")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "text-end",
													children: formatValue(r.peak_mw, "MW")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "text-end",
													children: formatValue(r.off_peak_mw, "MW")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "text-end",
													children: formatValue(r.avg_mw, "MW")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "text-end fw-bold",
													style: hasPeak7d ? {
														cursor: "pointer",
														color: "#0284C7"
													} : void 0,
													title: hasPeak7d ? `Click to view 7-day Day Peak trend for ${r.station}` : void 0,
													onClick: hasPeak7d ? () => setSevenDayChartModal({
														state: `${r.state} - ${r.station}`,
														metricLabel: "Day Peak",
														unit: "MW",
														avgValue: null,
														operationalValue: r.day_peak_mw,
														color: "#0284C7",
														series: r.day_peak_7d_series
													}) : void 0,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "d-inline-flex align-items-center gap-1",
														children: [hasPeak7d && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 12 }), formatValue(r.day_peak_mw, "MW")]
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "text-end",
													children: r.min_gen_mw !== null && r.min_gen_mw !== void 0 ? formatValue(r.min_gen_mw, "MW") : "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "text-end",
													children: formatValue(r.gross_mu, "MU")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "text-end fw-bold",
													style: hasNet7d ? {
														cursor: "pointer",
														color: "#03624C"
													} : void 0,
													title: hasNet7d ? `Click to view 7-day Day Energy Net trend for ${r.station}` : void 0,
													onClick: hasNet7d ? () => setSevenDayChartModal({
														state: `${r.state} - ${r.station}`,
														metricLabel: "Day Energy Net",
														unit: "MU",
														avgValue: null,
														operationalValue: r.net_mu,
														color: "#03624C",
														series: r.net_mu_7d_series
													}) : void 0,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "d-inline-flex align-items-center gap-1",
														children: [hasNet7d && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 12 }), formatValue(r.net_mu, "MU")]
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "text-center",
													children: r.overall_ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "badge bg-success-subtle text-success",
														style: { fontSize: "0.71rem" },
														children: "All Checks OK"
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "badge bg-danger-subtle text-danger psp-mismatch-blink",
														style: {
															fontSize: "0.7rem",
															whiteSpace: "normal"
														},
														children: (r.reasons || []).join(" | ")
													})
												})
											]
										}, `${r.state}-${r.station}-${idx}`);
									}) })]
								})
							}),
							excelDeepTab === "3A_2A" && (() => {
								const groups = [
									{
										key: "3A Total THERMAL vs 2A Thermal",
										label: "Thermal"
									},
									{
										key: "3A Total RES vs 2A Renewable",
										label: "RES"
									},
									{
										key: "3A Total HYDEL vs 2A Hydro",
										label: "Hydro"
									},
									{
										key: "3A State Total vs 2A Total",
										label: "State Total"
									},
									{
										key: "2A Total == Sum of Components",
										label: "2A Component Sum"
									}
								];
								const byState = /* @__PURE__ */ new Map();
								(excelDeepData.checks_3a_2a || []).forEach((r) => {
									if (!byState.has(r.state)) byState.set(r.state, {
										state: r.state,
										hasMismatch: false,
										cells: {}
									});
									const entry = byState.get(r.state);
									entry.cells[r.check_name] = r;
									if (!r.matched) entry.hasMismatch = true;
								});
								const stateRows = Array.from(byState.values()).filter((ent) => !excelDeepMismatchesOnly || ent.hasMismatch).sort((a, b) => (b.hasMismatch ? 1 : 0) - (a.hasMismatch ? 1 : 0) || a.state.localeCompare(b.state));
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "table-responsive border rounded-3",
									style: {
										maxHeight: "52vh",
										overflow: "auto"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "table table-bordered table-hover align-middle theme-table mb-0",
										style: {
											minWidth: "1520px",
											fontSize: "0.75rem"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("thead", {
											style: {
												position: "sticky",
												top: 0,
												zIndex: 2
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-center align-middle text-white fw-bold",
												style: {
													backgroundColor: "#047857",
													borderColor: "rgba(255,255,255,0.25)",
													minWidth: "130px"
												}
											}), groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												colSpan: 3,
												className: "text-center text-white fw-bold",
												style: {
													backgroundColor: "#047857",
													borderColor: "rgba(255,255,255,0.25)",
													padding: "7px 8px"
												},
												children: g.label
											}, g.key))] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-center align-middle text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)"
												},
												children: "State"
											}), groups.flatMap((g) => [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "text-end text-white fw-bold",
													style: {
														backgroundColor: "#1D3C96",
														borderColor: "rgba(255,255,255,0.22)"
													},
													children: "3A / Component Sum (MU)"
												}, `${g.key}-3a`),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "text-end text-white fw-bold",
													style: {
														backgroundColor: "#1D3C96",
														borderColor: "rgba(255,255,255,0.22)"
													},
													children: "2A Value (MU)"
												}, `${g.key}-2a`),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "text-center text-white fw-bold",
													style: {
														backgroundColor: "#1D3C96",
														borderColor: "rgba(255,255,255,0.22)"
													},
													children: "Diff (MU)"
												}, `${g.key}-diff`)
											])] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: stateRows.map((ent) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											style: ent.hasMismatch ? { backgroundColor: "#FFFBFB" } : void 0,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "fw-bold text-dark",
												children: ent.state
											}), groups.flatMap((g) => {
												const cell = ent.cells[g.key];
												if (!cell) return [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "text-end text-muted" }, `${ent.state}-${g.key}-3a`),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "text-end text-muted" }, `${ent.state}-${g.key}-2a`),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "text-center text-muted" }, `${ent.state}-${g.key}-diff`)
												];
												return [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "text-end fw-semibold",
														children: Number(cell.val_3a).toLocaleString("en-IN", { maximumFractionDigits: 3 })
													}, `${ent.state}-${g.key}-3a`),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "text-end fw-semibold",
														children: Number(cell.val_2a).toLocaleString("en-IN", { maximumFractionDigits: 3 })
													}, `${ent.state}-${g.key}-2a`),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "text-center",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: `fw-bold rounded px-1 ${cell.matched ? "text-success" : "text-danger bg-danger-subtle psp-mismatch-blink"}`,
															style: { fontSize: "0.72rem" },
															children: [
																Number(cell.diff).toLocaleString("en-IN", { maximumFractionDigits: 3 }),
																" ",
																cell.matched ? "(Match)" : "(mismatch)"
															]
														})
													}, `${ent.state}-${g.key}-diff`)
												];
											})]
										}, ent.state)) })]
									})
								});
							})(),
							excelDeepTab === "2A_CC" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "table-responsive border rounded-3",
								style: {
									maxHeight: "52vh",
									overflow: "auto"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "table table-bordered table-hover align-middle theme-table mb-0",
									style: {
										minWidth: "1100px",
										fontSize: "0.76rem"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("thead", {
										style: {
											position: "sticky",
											top: 0,
											zIndex: 2
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												rowSpan: 2,
												className: "text-center align-middle text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)"
												},
												children: "State"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												colSpan: 3,
												className: "text-center text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)"
												},
												children: "Net SCH (MU) vs Curve SCHD&DC"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												colSpan: 3,
												className: "text-center text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)"
												},
												children: "Drawal (MU) vs Curve 30SEC (AW5:BC2887)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												colSpan: 4,
												className: "text-center text-white fw-bold",
												style: {
													backgroundColor: "#1D3C96",
													borderColor: "rgba(255,255,255,0.22)"
												},
												children: "Shortage (-ve) vs Energy Shortage Excel & 15-Min Blocks"
											})
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-center fw-bold",
												style: {
													backgroundColor: "#F8FAFC",
													color: "#1E293B"
												},
												children: "2A Net SCH"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-center fw-bold",
												style: {
													backgroundColor: "#F8FAFC",
													color: "#1E293B"
												},
												children: "Curve SCH"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-center fw-bold",
												style: {
													backgroundColor: "#F8FAFC",
													color: "#1E293B"
												},
												children: "Diff"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-center fw-bold",
												style: {
													backgroundColor: "#F8FAFC",
													color: "#1E293B"
												},
												children: "2A Drawal"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-center fw-bold",
												style: {
													backgroundColor: "#F8FAFC",
													color: "#1E293B"
												},
												children: "Curve Drawal"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-center fw-bold",
												style: {
													backgroundColor: "#F8FAFC",
													color: "#1E293B"
												},
												children: "Diff"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-center fw-bold",
												style: {
													backgroundColor: "#F8FAFC",
													color: "#1E293B"
												},
												children: "2A Shortage"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-center fw-bold",
												style: {
													backgroundColor: "#F8FAFC",
													color: "#1E293B"
												},
												children: "Excel MU"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-center fw-bold",
												style: {
													backgroundColor: "#F8FAFC",
													color: "#1E293B"
												},
												children: "Non-Zero Blocks"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-center fw-bold",
												style: {
													backgroundColor: "#F8FAFC",
													color: "#1E293B"
												},
												children: "Reason / Status"
											})
										] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (excelDeepData.checks_2a_crosscheck || []).filter((r) => !excelDeepMismatchesOnly || !r.overall_ok).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										style: !r.overall_ok ? { backgroundColor: "#FFFBFB" } : void 0,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "fw-bold text-dark",
												children: r.state
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-end fw-semibold",
												children: formatValue(r.sch_2a, "MU")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-end fw-semibold",
												children: formatValue(r.sch_curve, "MU")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: `fw-bold rounded px-1 ${r.sch_ok ? "text-success" : "text-danger bg-danger-subtle psp-mismatch-blink"}`,
													children: [
														formatValue(r.sch_diff, "MU"),
														" ",
														r.sch_ok ? "(Match)" : "(Mismatch)"
													]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-end fw-semibold",
												children: formatValue(r.drw_2a, "MU")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-end fw-semibold",
												children: formatValue(r.drw_curve, "MU")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: `fw-bold rounded px-1 ${r.drw_ok ? "text-success" : "text-danger bg-danger-subtle psp-mismatch-blink"}`,
													children: [
														formatValue(r.drw_diff, "MU"),
														" ",
														r.drw_ok ? "(Match)" : "(Mismatch)"
													]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-end fw-semibold",
												children: formatValue(r.shortage_2a, "MU")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-end fw-semibold",
												children: formatValue(r.shortage_excel_mu, "MU")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-center fw-semibold",
												children: r.nonzero_block_count || 0
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `badge ${r.short_ok ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger psp-mismatch-blink"}`,
													style: { whiteSpace: "normal" },
													children: r.short_reason
												})
											})
										]
									}, r.state)) })]
								})
							})
						] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "theme-glass-card p-3 mt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-flex align-items-center justify-content-between gap-2 flex-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "btn btn-link text-decoration-none p-0 d-flex align-items-center gap-2 text-dark fw-bold",
						onClick: () => setExcelCompareOpen((prev) => !prev),
						children: [
							excelCompareOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 18 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
								size: 18,
								style: { color: "#03624C" }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PSP Excel (Latest Revision) vs API Data — On-the-Fly Check" })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "d-flex align-items-center gap-2",
						children: [excelCompareData?.file && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "badge bg-light text-dark border",
							style: { fontSize: "0.72rem" },
							children: [
								excelCompareData.file.filename,
								" (R",
								excelCompareData.file.rev_rank,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "btn btn-sm theme-btn-primary d-flex align-items-center gap-1",
							onClick: handleRunExcelCompare,
							disabled: excelCompareLoading,
							style: {
								fontSize: "0.74rem",
								padding: "5px 12px"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
								size: 13,
								className: excelCompareLoading ? "spin" : ""
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: excelCompareLoading ? "Comparing..." : "Fetch & Compare Latest PSP Excel" })]
						})]
					})]
				}), excelCompareOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 pt-3 border-top",
					children: [
						!excelCompareData && !excelCompareLoading && !excelCompareError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-muted small py-2",
							children: [
								"Click ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Fetch & Compare Latest PSP Excel" }),
								" to parse the latest revised `.xls`/`.xlsx` file on the fly and compare it with API PSP data (nothing is saved)."
							]
						}),
						excelCompareLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex align-items-center justify-content-center py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "spinner-border text-success spinner-border-sm me-2",
								role: "status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "small fw-bold text-secondary",
								children: "Reading latest revised PSP Excel & comparing on the fly..."
							})]
						}),
						excelCompareError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "alert alert-warning mb-0 py-2 small",
							children: excelCompareError
						}),
						excelCompareData && !excelCompareLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-between gap-2 flex-wrap mb-3 p-2 rounded-3 bg-light border",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "small text-secondary",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "File:" }),
										" ",
										excelCompareData.file?.filename,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "ms-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Rev:" }),
												" R",
												excelCompareData.file?.rev_rank
											]
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "ms-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Modified:" }),
												" ",
												excelCompareData.file?.mtime
											]
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "ms-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Header Date:" }),
												" ",
												excelCompareData.file?.report_date
											]
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "ms-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Grid:" }),
												" ",
												excelCompareData.file?.nrows,
												"×",
												excelCompareData.file?.ncols,
												" (",
												excelCompareData.file?.layout,
												")"
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex align-items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "badge bg-success-subtle text-success",
										style: { fontSize: "0.74rem" },
										children: [
											"Matched: ",
											(excelCompareData.total_compared || 0) - (excelCompareData.total_mismatches || 0),
											" / ",
											excelCompareData.total_compared || 0
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `badge ${excelCompareData.total_mismatches ? "bg-danger-subtle text-danger psp-mismatch-blink" : "bg-success-subtle text-success"}`,
										style: { fontSize: "0.74rem" },
										children: ["Mismatches: ", excelCompareData.total_mismatches || 0]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-between gap-2 flex-wrap mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex gap-1 flex-wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: `btn btn-sm ${excelCompareSection === "ALL" ? "theme-btn-primary" : "theme-btn-outline"}`,
										onClick: () => setExcelCompareSection("ALL"),
										style: {
											fontSize: "0.72rem",
											padding: "4px 10px"
										},
										children: [
											"All (",
											excelCompareData.total_compared || 0,
											")"
										]
									}), (excelCompareData.sections || []).map((sec) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: `btn btn-sm ${excelCompareSection === sec.key ? "theme-btn-primary" : "theme-btn-outline"}`,
										onClick: () => setExcelCompareSection(sec.key),
										style: {
											fontSize: "0.72rem",
											padding: "4px 10px"
										},
										children: [
											sec.label,
											" ",
											sec.mismatches > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "badge bg-danger text-white ms-1 psp-mismatch-blink",
												style: { fontSize: "0.65rem" },
												children: sec.mismatches
											})
										]
									}, sec.key))]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "form-check form-switch d-flex align-items-center gap-2 mb-0 small fw-semibold",
									style: { cursor: "pointer" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "form-check-input",
										type: "checkbox",
										checked: excelCompareMismatchesOnly,
										onChange: (e) => setExcelCompareMismatchesOnly(e.target.checked)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mismatches Only" })]
								})]
							}),
							(() => {
								return (excelCompareData.sections || []).filter((sec) => excelCompareSection === "ALL" || sec.key === excelCompareSection).slice().sort((a, b) => (b.mismatches > 0 ? 1 : 0) - (a.mismatches > 0 ? 1 : 0)).map((sec) => {
									const secRows = (excelCompareData.rows || []).filter((r) => r.section === sec.key);
									if (!secRows.length) return null;
									const metricOrder = [];
									const entityMap = /* @__PURE__ */ new Map();
									secRows.forEach((r) => {
										if (!metricOrder.includes(r.metric)) metricOrder.push(r.metric);
										if (!entityMap.has(r.entity)) entityMap.set(r.entity, {
											section: r.section,
											entity: r.entity,
											hasMismatch: false,
											cells: {}
										});
										const ent = entityMap.get(r.entity);
										ent.cells[r.metric] = r;
										if (!r.matched) ent.hasMismatch = true;
									});
									const pivotedEntities = Array.from(entityMap.values()).filter((ent) => !excelCompareMismatchesOnly || ent.hasMismatch).sort((a, b) => (b.hasMismatch ? 1 : 0) - (a.hasMismatch ? 1 : 0));
									if (!pivotedEntities.length) return null;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-3",
										children: [excelCompareSection === "ALL" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "d-flex align-items-center justify-content-between mb-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "fw-bold text-dark small",
												children: sec.label
											}), sec.mismatches > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "badge bg-danger-subtle text-danger psp-mismatch-blink",
												style: { fontSize: "0.7rem" },
												children: [
													sec.mismatches,
													" Mismatch",
													sec.mismatches > 1 ? "es" : ""
												]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "badge bg-success-subtle text-success",
												style: { fontSize: "0.7rem" },
												children: "All Matched"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "table-responsive border rounded-3",
											style: {
												maxHeight: "52vh",
												overflow: "auto"
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
												className: "table table-bordered table-hover align-middle theme-table mb-0",
												style: {
													minWidth: `${Math.max(760, 240 + metricOrder.length * 240)}px`,
													fontSize: "0.76rem"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("thead", {
													style: {
														position: "sticky",
														top: 0,
														zIndex: 2
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															rowSpan: 2,
															className: "text-center align-middle fw-bold text-white",
															style: {
																width: "68px",
																backgroundColor: "#1D3C96",
																borderColor: "rgba(255,255,255,0.22)",
																padding: "10px 8px"
															},
															children: "Section"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															rowSpan: 2,
															className: "text-center align-middle fw-bold text-white",
															style: {
																minWidth: "170px",
																backgroundColor: "#1D3C96",
																borderColor: "rgba(255,255,255,0.22)",
																padding: "10px 10px"
															},
															children: "Entity / Station"
														}),
														metricOrder.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															colSpan: 3,
															className: "text-center fw-bold text-white",
															style: {
																backgroundColor: "#1D3C96",
																borderColor: "rgba(255,255,255,0.22)",
																padding: "8px 10px",
																letterSpacing: "0.02em"
															},
															children: m
														}, m))
													] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: metricOrder.flatMap((m) => [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															className: "text-center fw-bold",
															style: {
																backgroundColor: "#F8FAFC",
																color: "#1E293B",
																borderColor: "#CBD5E1",
																padding: "7px 8px"
															},
															children: "Excel"
														}, `${m}-ex`),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															className: "text-center fw-bold",
															style: {
																backgroundColor: "#F8FAFC",
																color: "#1E293B",
																borderColor: "#CBD5E1",
																padding: "7px 8px"
															},
															children: "API PSP Data"
														}, `${m}-api`),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															className: "text-center fw-bold",
															style: {
																backgroundColor: "#F8FAFC",
																color: "#1E293B",
																borderColor: "#CBD5E1",
																padding: "7px 8px"
															},
															children: "Diff"
														}, `${m}-diff`)
													]) })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: pivotedEntities.map((ent) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
													style: ent.hasMismatch ? { backgroundColor: "#FFFBFB" } : void 0,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "text-center fw-bold text-secondary",
															children: ent.section
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "fw-bold text-dark",
															children: ent.entity
														}),
														metricOrder.map((m) => {
															const cell = ent.cells[m];
															if (!cell) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																	className: "text-center text-muted",
																	children: "-"
																}, `${ent.entity}-${m}-ex`),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																	className: "text-center text-muted",
																	children: "-"
																}, `${ent.entity}-${m}-api`),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																	className: "text-center text-muted",
																	children: "-"
																}, `${ent.entity}-${m}-diff`)
															] });
															const exDisp = typeof cell.excel_val === "number" ? cell.excel_val.toLocaleString("en-IN", { maximumFractionDigits: 3 }) : cell.excel_val ?? "-";
															const apiDisp = typeof cell.api_val === "number" ? cell.api_val.toLocaleString("en-IN", { maximumFractionDigits: 3 }) : cell.api_val ?? "-";
															const diffDisp = typeof cell.diff === "number" ? cell.diff.toLocaleString("en-IN", { maximumFractionDigits: 3 }) : cell.diff ?? "-";
															return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																	className: "text-end fw-semibold",
																	children: exDisp
																}, `${ent.entity}-${m}-ex`),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																	className: "text-end fw-semibold",
																	children: apiDisp
																}, `${ent.entity}-${m}-api`),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																	className: "text-center",
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: `fw-bold d-inline-block rounded px-1 ${cell.matched ? "text-success" : "text-danger bg-danger-subtle psp-mismatch-blink"}`,
																		style: {
																			fontSize: "0.72rem",
																			lineHeight: 1.2
																		},
																		children: [
																			diffDisp,
																			" ",
																			cell.matched ? "(Match)" : "(Mismatch)"
																		]
																	})
																}, `${ent.entity}-${m}-diff`)
															] });
														})
													]
												}, `${ent.section}-${ent.entity}`)) })]
											})
										})]
									}, sec.key);
								});
							})()
						] })
					]
				})]
			}),
			summaryModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "modal fade show d-block",
				style: {
					backgroundColor: "rgba(15, 23, 42, 0.45)",
					backdropFilter: "blur(4px)"
				},
				onClick: () => setSummaryModal(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "modal-dialog modal-lg modal-dialog-centered",
					onClick: (event) => event.stopPropagation(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "modal-content theme-glass-card border-0 p-3",
						style: { borderRadius: "18px" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "modal-header border-0 pb-2 d-flex justify-content-between align-items-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", {
								className: "modal-title fw-bold text-dark d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertTriangle, {
									size: 18,
									className: summaryModal.severity === "success" ? "text-success" : summaryModal.severity === "warning" ? "text-warning" : "text-danger"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: summaryModal.label })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "small text-muted mb-0",
								children: summaryModal.detail
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn btn-sm theme-btn-outline",
								onClick: () => setSummaryModal(null),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "modal-body pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-between gap-2 flex-wrap mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "fw-bold text-secondary",
									style: { fontSize: "0.78rem" },
									children: [
										summaryModal.count,
										" item",
										summaryModal.count === 1 ? "" : "s"
									]
								}), summaryModal.tableKey && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn btn-sm theme-btn-primary",
									onClick: showSummaryInTable,
									children: "Show in table"
								})]
							}), (summaryModal.rows || []).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "table-responsive rounded-3 border bg-white",
								style: {
									maxHeight: "55vh",
									overflow: "auto"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "table table-hover align-middle theme-table mb-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										style: {
											position: "sticky",
											top: 0,
											zIndex: 1
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: (summaryModal.columns || []).map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: column }, column)) })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: summaryModal.rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: (summaryModal.columns || []).map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: column === "Difference" || column.includes("MW") || column.includes("MU") ? "text-end" : "",
										children: row[column] ?? "-"
									}, column)) }, `${summaryModal.key}-${index}`)) })]
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-3 border bg-light p-3 text-center text-muted fw-semibold",
								children: "No open detail rows for this check."
							})]
						})]
					})
				})
			}),
			shortageTrendOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "modal fade show d-block",
				style: {
					backgroundColor: "rgba(15, 23, 42, 0.45)",
					backdropFilter: "blur(4px)"
				},
				onClick: () => setShortageTrendOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "modal-dialog modal-xl modal-dialog-centered",
					onClick: (event) => event.stopPropagation(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "modal-content theme-glass-card border-0 p-3",
						style: { borderRadius: "18px" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "modal-header border-0 pb-2 d-flex justify-content-between align-items-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", {
								className: "modal-title fw-bold text-dark d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {
									size: 18,
									className: "text-success"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Shortage Historical Trend" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "small text-muted mb-0",
								children: "Values are normalized as negative from PSP shortage keys."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn btn-sm theme-btn-outline",
								onClick: () => setShortageTrendOpen(false),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "modal-body pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-end gap-2 flex-wrap mb-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: { minWidth: "240px" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "Date Range"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
											mode: "range",
											className: "form-control theme-input",
											value: trendStartDate,
											endValue: trendEndDate,
											onRangeChange: (start, end) => {
												setTrendStartDate(start);
												setTrendEndDate(end);
											}
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "form-label small fw-bold text-secondary mb-1",
										children: "Constituent"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										className: "form-select theme-input",
										value: trendState,
										onChange: (event) => setTrendState(event.target.value),
										style: { minWidth: "170px" },
										children: (shortageTrend?.states || [
											"ER",
											"BIHAR",
											"DVC",
											"JHARKHAND",
											"ODISHA",
											"SIKKIM",
											"WEST BENGAL"
										]).map((state) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: state,
											children: state
										}, state))
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "btn theme-btn-primary d-flex align-items-center gap-2",
										onClick: () => loadShortageTrend(trendStartDate, trendEndDate, trendState),
										disabled: shortageTrendLoading,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
											size: 14,
											className: shortageTrendLoading ? "animate-spin-custom" : ""
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Load Trend" })]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-3 border bg-white p-2",
								style: { height: "420px" },
								children: shortageTrendLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex align-items-center justify-content-center h-100",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border text-success spinner-border-sm me-2",
										role: "status"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "small fw-bold text-secondary",
										children: "Loading shortage trend..."
									})]
								}) : shortageTrendError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "alert alert-warning mb-0",
									children: shortageTrendError
								}) : !shortageTrend?.data?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "d-flex align-items-center justify-content-center h-100 text-muted fw-semibold",
									children: "No shortage trend data found for selected range."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
										data: shortageTrend.data,
										margin: {
											top: 12,
											right: 20,
											left: 0,
											bottom: 8
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { ...CHART_GRID_PROPS }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
												dataKey: "date",
												tickFormatter: formatDate,
												tick: { fontSize: 11 }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, { tick: { fontSize: 11 } }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
												...CHART_TOOLTIP_PROPS,
												labelFormatter: formatDate,
												formatter: (value, name) => [formatValue(value, name.includes("MU") ? "MU" : "MW"), name]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {}),
											(shortageTrend.series || []).map((series) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
												type: "monotone",
												dataKey: series.key,
												name: series.label,
												stroke: series.color,
												strokeWidth: 2.2,
												dot: { r: 2 },
												connectNulls: true
											}, series.key))
										]
									})
								})
							})]
						})]
					})
				})
			}),
			sevenDayChartModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "modal fade show d-block",
				style: {
					backgroundColor: "rgba(15, 23, 42, 0.45)",
					backdropFilter: "blur(4px)"
				},
				onClick: () => setSevenDayChartModal(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "modal-dialog modal-lg modal-dialog-centered",
					onClick: (event) => event.stopPropagation(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "modal-content theme-glass-card border-0 p-3",
						style: { borderRadius: "18px" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "modal-header border-0 pb-2 d-flex justify-content-between align-items-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", {
								className: "modal-title fw-bold text-dark d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {
									size: 18,
									style: { color: sevenDayChartModal.color }
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									sevenDayChartModal.state,
									" — ",
									sevenDayChartModal.metricLabel,
									" (7-Day Trend)"
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "small text-muted mb-0",
								children: [
									"7-Day Avg: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatValue(sevenDayChartModal.avgValue, sevenDayChartModal.unit) }),
									" · ",
									"Operational Day (",
									formatDate(data?.date || dateStr),
									"): ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatValue(sevenDayChartModal.operationalValue, sevenDayChartModal.unit) })
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn btn-sm theme-btn-outline",
								onClick: () => setSevenDayChartModal(null),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "modal-body pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-3 border bg-white p-2 mb-3",
								style: { height: "320px" },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
										data: sevenDayChartModal.series,
										margin: {
											top: 14,
											right: 24,
											left: 4,
											bottom: 8
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { ...CHART_GRID_PROPS }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
												dataKey: "date",
												tickFormatter: formatDate,
												tick: { fontSize: 11 }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
												tick: { fontSize: 11 },
												domain: ["auto", "auto"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
												...CHART_TOOLTIP_PROPS,
												labelFormatter: formatDate,
												formatter: (value) => [formatValue(value, sevenDayChartModal.unit), sevenDayChartModal.metricLabel]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {}),
											sevenDayChartModal.avgValue !== null && sevenDayChartModal.avgValue !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReferenceLine, {
												y: Number(sevenDayChartModal.avgValue),
												stroke: "#64748B",
												strokeDasharray: "5 5",
												label: {
													value: `7D Avg (${formatValue(sevenDayChartModal.avgValue, sevenDayChartModal.unit)})`,
													position: "insideTopRight",
													fontSize: 10,
													fill: "#475569"
												}
											}),
											sevenDayChartModal.operationalValue !== null && sevenDayChartModal.operationalValue !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReferenceLine, {
												y: Number(sevenDayChartModal.operationalValue),
												stroke: "#DC2626",
												strokeDasharray: "3 3",
												label: {
													value: `Op Day (${formatValue(sevenDayChartModal.operationalValue, sevenDayChartModal.unit)})`,
													position: "insideBottomRight",
													fontSize: 10,
													fill: "#DC2626"
												}
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
												type: "monotone",
												dataKey: "value",
												name: `${sevenDayChartModal.metricLabel} (${sevenDayChartModal.unit})`,
												stroke: sevenDayChartModal.color,
												strokeWidth: 2.5,
												dot: { r: 4 },
												activeDot: { r: 6 },
												connectNulls: true
											})
										]
									})
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "row g-2",
								children: sevenDayChartModal.series.map((pt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "col-6 col-sm-4 col-md",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2 rounded-3 bg-light border text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "small text-muted fw-bold",
											style: { fontSize: "0.7rem" },
											children: formatDate(pt.date)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "fw-bold text-dark",
											style: { fontSize: "0.8rem" },
											children: formatValue(pt.value, sevenDayChartModal.unit)
										})]
									})
								}, pt.date))
							})]
						})]
					})
				})
			}),
			blockwiseShortageModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "modal fade show d-block",
				style: {
					backgroundColor: "rgba(15, 23, 42, 0.45)",
					backdropFilter: "blur(4px)"
				},
				onClick: () => setBlockwiseShortageModal(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable",
					onClick: (event) => event.stopPropagation(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "modal-content border-0 shadow-lg",
						style: { borderRadius: "16px" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "modal-header border-0 pb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", {
								className: "modal-title fw-bold text-dark d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {
									size: 18,
									style: { color: "#DC2626" }
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									blockwiseShortageModal.state,
									" - 15-Min Blockwise Shortage & Demand (",
									formatDate(data?.date || dateStr),
									")"
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "small text-muted mb-0",
								children: [
									"Excel Energy Shortage: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatValue(blockwiseShortageModal.excelMu, "MU") }),
									" |",
									" ",
									"PSP Shortage: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatValue(blockwiseShortageModal.pspShortage, "MU") }),
									" |",
									" ",
									"Peak 15-Min Shortage: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatValue(blockwiseShortageModal.peakMw, "MW") }),
									" |",
									" ",
									"Status: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: blockwiseShortageModal.matched ? "text-success" : "text-danger",
										children: blockwiseShortageModal.matched ? "Matched" : "Mismatch"
									})
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn btn-sm theme-btn-outline",
								onClick: () => setBlockwiseShortageModal(null),
								children: "Close"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "modal-body pt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									width: "100%",
									height: "360px"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
										data: blockwiseShortageModal.series,
										margin: {
											top: 14,
											right: 24,
											left: 4,
											bottom: 8
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
												strokeDasharray: "3 3",
												stroke: "#E2E8F0"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
												dataKey: "time",
												tick: { fontSize: 10 },
												interval: 7
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
												yAxisId: "left",
												tick: { fontSize: 11 }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
												yAxisId: "right",
												orientation: "right",
												tick: { fontSize: 11 }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
												formatter: (value, name) => [formatValue(value, "MW"), name],
												labelFormatter: (label) => `Block Time: ${label}`
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
												yAxisId: "left",
												type: "monotone",
												dataKey: "shortage_mw",
												name: "Shortage (MW)",
												stroke: "#DC2626",
												strokeWidth: 2.3,
												dot: false,
												activeDot: { r: 5 }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
												yAxisId: "right",
												type: "monotone",
												dataKey: "demand_mw",
												name: "Demand (MW)",
												stroke: "#0284C7",
												strokeWidth: 2,
												dot: false,
												activeDot: { r: 5 }
											})
										]
									})
								})
							})
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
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
        ` })
		]
	}) });
}
export { PSPReportChecking as default };
