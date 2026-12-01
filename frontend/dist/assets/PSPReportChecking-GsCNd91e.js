import { F as Activity, Jn as __toESM, P as AlertTriangle, Un as require_react, d as TrendingUp, g as RefreshCw, j as Calendar, l as X, n as AppShell, w as FileSpreadsheet, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
import { t as CheckCircle2 } from "./check-circle-2-Dp2fX_gS.js";
import { i as Legend, r as CartesianGrid, t as YAxis } from "./YAxis-Ba2J415H.js";
import { t as Line } from "./Line-BvxH0u2Z.js";
import { t as LineChart } from "./LineChart-CXoW6f9V.js";
import { $ as Tooltip, In as ResponsiveContainer, l as XAxis } from "./CartesianChart-uV0Y__RL.js";
import { t as CalendarInput } from "./CalendarInput-CYi6MMXB.js";
import { t as API } from "./api-vfkz3Qb2.js";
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
						style: { minWidth: isShortageTable ? "820px" : isDemandTable ? "2150px" : isTransnationalTable ? "1280px" : "1180px" },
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
							}, column.key)) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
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
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "fw-bold rounded-pill px-2 py-1",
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
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "fw-bold rounded-pill px-2 py-1",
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
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end",
										children: renderValueWithDiff(value, operationalValue, "MW")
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
									children: renderValueWithDiff(row.average_last_7_days, row.operational_day, table.unit)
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
										className: "fw-bold rounded-pill px-2 py-1",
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
			})
		]
	}) });
}
export { PSPReportChecking as default };
