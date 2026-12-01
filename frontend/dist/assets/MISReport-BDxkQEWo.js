import { Jn as __toESM, Un as require_react, g as RefreshCw, j as Calendar, k as ChevronDown, n as AppShell, w as FileSpreadsheet, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
import { t as require_html2canvas } from "./html2canvas-CHH1jSBd.js";
import { i as Legend, r as CartesianGrid, t as YAxis } from "./YAxis-Ba2J415H.js";
import { t as ComposedChart } from "./ComposedChart-Cnl4zcIw.js";
import { t as ReferenceLine } from "./ReferenceLine-D5ShYdAL.js";
import { t as Scatter } from "./Scatter-C-lRunfi.js";
import { t as Line } from "./Line-BvxH0u2Z.js";
import { t as LineChart } from "./LineChart-CXoW6f9V.js";
import { $ as Tooltip, In as ResponsiveContainer, l as XAxis } from "./CartesianChart-uV0Y__RL.js";
import { t as BarChart3 } from "./bar-chart-3-DxU3c1Xo.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as Info } from "./info-BXQ4kaMx.js";
import { t as Plus } from "./plus-76vJzxh6.js";
import { t as Trash2 } from "./trash-2-woUC0FPC.js";
import { t as CalendarInput } from "./CalendarInput-CYi6MMXB.js";
import { t as API } from "./api-vfkz3Qb2.js";
import { i as CHART_TOOLTIP_PROPS, n as CHART_COLORS, r as CHART_GRID_PROPS } from "./chartTheme-kHqWcmxv.js";
// src/pages/MISReport.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_html2canvas = /* @__PURE__ */ __toESM(require_html2canvas(), 1);
var import_jsx_runtime = require_jsx_runtime();
var todayIso = () => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
var addDays = (dateStr, days) => {
	const dt = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
	dt.setDate(dt.getDate() + days);
	return dt.toISOString().slice(0, 10);
};
var STATE_OPTIONS = [
	"ER",
	"BIHAR",
	"DVC",
	"JHARKHAND",
	"ODISHA",
	"SIKKIM",
	"WEST BENGAL"
];
var CURVE_TYPES = [
	["daily", "Daily"],
	["monthly_average", "Monthly average"],
	["weekday_weekend_average", "Weekday/Weekend average"],
	["custom_dates", "Custom selected dates"]
];
var COLORS = CHART_COLORS;
var makeId = () => {
	if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
	return `range-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
};
var defaultRange = () => ({
	id: makeId(),
	label: "Range 1",
	start_date: addDays(todayIso(), -7),
	end_date: addDays(todayIso(), -1),
	curve_type: "daily",
	selected_dates_text: ""
});
var defaultSnapshotCompareRange = (index = 1) => ({
	id: makeId(),
	label: `Compare ${index}`,
	start_date: addDays(todayIso(), -14 - (index - 1) * 7),
	end_date: addDays(todayIso(), -8 - (index - 1) * 7)
});
var defaultOutageCompareRange = (index = 1) => ({
	id: makeId(),
	start_date: addDays(todayIso(), -14 - (index - 1) * 7),
	end_date: addDays(todayIso(), -8 - (index - 1) * 7)
});
var OUTAGE_CATEGORIES = [
	["State_Planned", "State Planned"],
	["State_Forced", "State Forced"],
	["Central_Planned", "Central Planned"],
	["Central_Forced", "Central Forced"]
];
var parseCustomDates = (text) => String(text || "").split(/[\n,; ]+/).map((item) => item.trim()).filter(Boolean);
var toPayloadRange = (range) => ({
	label: range.label,
	start_date: range.start_date,
	end_date: range.end_date,
	curve_type: range.curve_type,
	selected_dates: range.curve_type === "custom_dates" ? parseCustomDates(range.selected_dates_text) : []
});
var formatMw = (value) => {
	const num = Number(value);
	if (!Number.isFinite(num)) return "-";
	return num.toLocaleString("en-IN", { maximumFractionDigits: 2 });
};
var formatRangeLabel = (range) => {
	if (!range) return "";
	return `${range.start_date} to ${range.end_date}`;
};
var defaultVoltageDateTime = (daysBack, timeText) => `${addDays(todayIso(), daysBack)}T${timeText}`;
var formatApiDateTime = (value) => String(value || "").replace("T", " ");
var VOLTAGE_MASTER_STORAGE_KEY = "mis_voltage_master_points_v1";
var VOLTAGE_REACTOR_MAP_STORAGE_KEY = "mis_voltage_reactor_station_map_v1";
var MIS_PLANNED_OUTAGE_ELEMENT_TYPE = "GENERATING_UNIT";
var MIS_PLANNED_OUTAGE_DEFAULT_DATE = addDays(todayIso(), 1);
var getVoltageLevel = (stationName) => {
	const match = String(stationName || "").match(/(\d+(?:\.\d+)?)\s*kV/i);
	const level = match ? Number(match[1]) : NaN;
	return Number.isFinite(level) && level > 0 ? level : null;
};
var readVoltageMasterStore = () => {
	try {
		const parsed = JSON.parse(localStorage.getItem(VOLTAGE_MASTER_STORAGE_KEY) || "{}");
		return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
	} catch {
		return {};
	}
};
var readVoltageReactorMapStore = () => {
	try {
		const parsed = JSON.parse(localStorage.getItem(VOLTAGE_REACTOR_MAP_STORAGE_KEY) || "{}");
		return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
	} catch {
		return {};
	}
};
var inferReactorStationName = (stationName) => String(stationName || "").replace(/^\s*\d+(?:\.\d+)?\s*kV\s*/i, "").trim();
var parseChartDateTime = (value) => {
	const text = String(value || "").trim();
	const match = text.match(/^(\d{2})-(\d{2})-(\d{4})\s+(\d{2}):(\d{2})/);
	if (match) return (/* @__PURE__ */ new Date(`${match[3]}-${match[2]}-${match[1]}T${match[4]}:${match[5]}:00`)).getTime();
	const normalized = text.replace(" ", "T");
	const parsed = new Date(normalized).getTime();
	return Number.isFinite(parsed) ? parsed : NaN;
};
var escapeHtml = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function MISReport() {
	const [snapshotStartDate, setSnapshotStartDate] = (0, import_react.useState)(addDays(todayIso(), -7));
	const [snapshotEndDate, setSnapshotEndDate] = (0, import_react.useState)(addDays(todayIso(), -1));
	const [snapshotCompareRanges, setSnapshotCompareRanges] = (0, import_react.useState)([]);
	const [snapshotLoading, setSnapshotLoading] = (0, import_react.useState)(false);
	const [snapshotError, setSnapshotError] = (0, import_react.useState)("");
	const [snapshotResult, setSnapshotResult] = (0, import_react.useState)(null);
	const [showSnapshotDetails, setShowSnapshotDetails] = (0, import_react.useState)(false);
	const [outageStartDate, setOutageStartDate] = (0, import_react.useState)(addDays(todayIso(), -7));
	const [outageEndDate, setOutageEndDate] = (0, import_react.useState)(addDays(todayIso(), -1));
	const [outageCompareRanges, setOutageCompareRanges] = (0, import_react.useState)([]);
	const [outageLoading, setOutageLoading] = (0, import_react.useState)(false);
	const [outageError, setOutageError] = (0, import_react.useState)("");
	const [outageResult, setOutageResult] = (0, import_react.useState)(null);
	const [outageModalOpen, setOutageModalOpen] = (0, import_react.useState)(false);
	const [activeOutageCategory, setActiveOutageCategory] = (0, import_react.useState)("State_Planned");
	const [showDiurnalDetails, setShowDiurnalDetails] = (0, import_react.useState)(false);
	const [selectedStates, setSelectedStates] = (0, import_react.useState)(["ER"]);
	const [ranges, setRanges] = (0, import_react.useState)([defaultRange()]);
	const [blockMinutes, setBlockMinutes] = (0, import_react.useState)(15);
	const [chartMode, setChartMode] = (0, import_react.useState)("combined");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [progress, setProgress] = (0, import_react.useState)(0);
	const [progressText, setProgressText] = (0, import_react.useState)("");
	const [lastApiStatus, setLastApiStatus] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [result, setResult] = (0, import_react.useState)(null);
	const [voltageMasterPoint, setVoltageMasterPoint] = (0, import_react.useState)("Master Point 1");
	const [voltageStartDateTime, setVoltageStartDateTime] = (0, import_react.useState)(defaultVoltageDateTime(-1, "00:00"));
	const [voltageEndDateTime, setVoltageEndDateTime] = (0, import_react.useState)(defaultVoltageDateTime(-1, "23:59"));
	const [voltageInterval, setVoltageInterval] = (0, import_react.useState)(5);
	const [voltageBus, setVoltageBus] = (0, import_react.useState)("voltageBus1");
	const [voltageDisplayMode, setVoltageDisplayMode] = (0, import_react.useState)("average_pu");
	const [voltageMasterStore, setVoltageMasterStore] = (0, import_react.useState)(readVoltageMasterStore);
	const [voltageReactorMap, setVoltageReactorMap] = (0, import_react.useState)(readVoltageReactorMapStore);
	const [voltageStations, setVoltageStations] = (0, import_react.useState)([]);
	const [selectedVoltageStations, setSelectedVoltageStations] = (0, import_react.useState)([]);
	const [voltageStationFilter, setVoltageStationFilter] = (0, import_react.useState)("");
	const [voltageNamesLoading, setVoltageNamesLoading] = (0, import_react.useState)(false);
	const [voltageLoading, setVoltageLoading] = (0, import_react.useState)(false);
	const [voltageError, setVoltageError] = (0, import_react.useState)("");
	const [voltageResult, setVoltageResult] = (0, import_react.useState)(null);
	const [reactorLoading, setReactorLoading] = (0, import_react.useState)(false);
	const [reactorError, setReactorError] = (0, import_react.useState)("");
	const [reactorResult, setReactorResult] = (0, import_react.useState)(null);
	const [reactorHover, setReactorHover] = (0, import_react.useState)(null);
	const [misPlannedOutageUnits, setMisPlannedOutageUnits] = (0, import_react.useState)([]);
	const [misPlannedOutageEntries, setMisPlannedOutageEntries] = (0, import_react.useState)([]);
	const [misPlannedOutageLoading, setMisPlannedOutageLoading] = (0, import_react.useState)(false);
	const [misPlannedOutageSaving, setMisPlannedOutageSaving] = (0, import_react.useState)(false);
	const [misPlannedOutageError, setMisPlannedOutageError] = (0, import_react.useState)("");
	const [misPlannedOutageEditId, setMisPlannedOutageEditId] = (0, import_react.useState)(null);
	const [misPlannedOutageForm, setMisPlannedOutageForm] = (0, import_react.useState)({
		element_type: MIS_PLANNED_OUTAGE_ELEMENT_TYPE,
		unit_name: "",
		planned_outage_from_date: MIS_PLANNED_OUTAGE_DEFAULT_DATE,
		planned_outage_to_date: MIS_PLANNED_OUTAGE_DEFAULT_DATE,
		reason: "",
		remarks: ""
	});
	const chartsRef = (0, import_react.useRef)(null);
	const visibleSeries = result?.series || [];
	const pivotRows = (0, import_react.useMemo)(() => {
		return (result?.chart_rows || []).map((row) => {
			const item = { time: row.time };
			visibleSeries.forEach((series) => {
				item[series.key] = row[series.key];
			});
			return item;
		});
	}, [result, visibleSeries]);
	const seriesGroups = (0, import_react.useMemo)(() => {
		if (chartMode === "combined") return [{
			key: "combined",
			label: "Combined Comparison",
			series: visibleSeries
		}];
		const groups = {};
		visibleSeries.forEach((series) => {
			const key = series.range_label || "Range";
			groups[key] = groups[key] || {
				key,
				label: key,
				series: []
			};
			groups[key].series.push(series);
		});
		return Object.values(groups);
	}, [chartMode, visibleSeries]);
	const sourceWarnings = (0, import_react.useMemo)(() => (result?.source_meta || []).filter((item) => !item.available), [result]);
	const filteredVoltageStations = (0, import_react.useMemo)(() => {
		const needle = voltageStationFilter.trim().toUpperCase();
		return (needle ? voltageStations.filter((station) => station.toUpperCase().includes(needle)) : voltageStations).slice(0, 80);
	}, [voltageStationFilter, voltageStations]);
	const voltageMasterNames = (0, import_react.useMemo)(() => Object.keys(voltageMasterStore).sort(), [voltageMasterStore]);
	const voltageChart = (0, import_react.useMemo)(() => {
		const rows = (voltageResult?.chart_rows || []).map((row) => ({
			...row,
			timestamp: parseChartDateTime(row.time)
		}));
		const series = (voltageResult?.series || []).filter((item) => rows.some((row) => {
			const value = Number(row[item.key]);
			return Number.isFinite(value) && value > 0;
		}));
		if (!rows.length || !series.length || voltageDisplayMode === "individual") return {
			rows,
			series,
			unit: "kV"
		};
		const key = voltageDisplayMode === "average_pu" ? "avg_pu" : "avg_kv";
		const label = voltageDisplayMode === "average_pu" ? `${voltageResult?.master_point || "Selection"} Avg PU` : `${voltageResult?.master_point || "Selection"} Avg kV`;
		return {
			rows: rows.map((row) => {
				const values = series.map((item) => {
					const rawValue = Number(row[item.key]);
					if (!Number.isFinite(rawValue)) return null;
					if (voltageDisplayMode === "average_pu") {
						const level = getVoltageLevel(item.station_name || item.label);
						return level ? rawValue / level : null;
					}
					return rawValue;
				}).filter((value) => Number.isFinite(value));
				const avg = values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
				return {
					time: row.time,
					timestamp: row.timestamp,
					[key]: avg === null ? null : Number(avg.toFixed(voltageDisplayMode === "average_pu" ? 4 : 3))
				};
			}),
			series: [{
				key,
				label
			}],
			unit: voltageDisplayMode === "average_pu" ? "PU" : "kV"
		};
	}, [voltageDisplayMode, voltageResult]);
	const voltageDomain = (0, import_react.useMemo)(() => {
		const valid = (voltageChart?.rows?.flatMap((row) => (voltageChart.series || []).map((series) => Number(row[series.key]))) || []).filter((value) => Number.isFinite(value));
		if (!valid.length) return ["auto", "auto"];
		const min = Math.min(...valid);
		const max = Math.max(...valid);
		const domainMin = voltageChart.unit === "PU" ? Math.min(min, .97) : min;
		const domainMax = voltageChart.unit === "PU" ? Math.max(max, 1.03) : max;
		const pad = voltageChart.unit === "PU" ? .01 : Math.max(1, (domainMax - domainMin) * .15);
		return [Number((domainMin - pad).toFixed(4)), Number((domainMax + pad).toFixed(4))];
	}, [voltageChart]);
	const voltagePuLimitDots = (0, import_react.useMemo)(() => {
		if (voltageChart.unit !== "PU") return {
			high: [],
			low: []
		};
		const dots = {
			high: [],
			low: []
		};
		(voltageChart.rows || []).forEach((row) => {
			(voltageChart.series || []).forEach((series) => {
				const value = Number(row[series.key]);
				if (!Number.isFinite(value)) return;
				const dot = {
					timestamp: row.timestamp,
					time: row.time,
					value,
					series_label: series.label
				};
				if (value > 1.03) dots.high.push(dot);
				if (value < .97) dots.low.push(dot);
			});
		});
		return dots;
	}, [voltageChart]);
	const validVoltageSeries = (0, import_react.useMemo)(() => {
		const rawRows = voltageResult?.chart_rows || [];
		return (voltageResult?.series || []).filter((series) => rawRows.some((row) => {
			const value = Number(row[series.key]);
			return Number.isFinite(value) && value > 0;
		}));
	}, [voltageResult]);
	const mappedReactorStations = (0, import_react.useMemo)(() => selectedVoltageStations.map((station) => (voltageReactorMap[station] ?? inferReactorStationName(station)).trim()).filter(Boolean), [selectedVoltageStations, voltageReactorMap]);
	const voltageEventDots = (0, import_react.useMemo)(() => {
		const rows = voltageChart.rows || [];
		const series = voltageChart.series || [];
		const events = reactorResult?.events || [];
		if (!rows.length || !series.length || !events.length) return {
			open: [],
			close: []
		};
		const timedRows = rows.map((row) => ({
			row,
			ts: Number(row.timestamp)
		})).filter((item) => Number.isFinite(item.ts));
		const dots = {
			open: [],
			close: []
		};
		events.forEach((event) => {
			const eventTs = parseChartDateTime(event.time);
			if (!Number.isFinite(eventTs) || !timedRows.length) return;
			const nearest = timedRows.reduce((best, item) => Math.abs(item.ts - eventTs) < Math.abs(best.ts - eventTs) ? item : best, timedRows[0]);
			const mappedVoltageStation = selectedVoltageStations.find((station) => {
				const mapped = (voltageReactorMap[station] ?? inferReactorStationName(station)).trim().toUpperCase();
				return mapped && mapped === String(event.station || "").trim().toUpperCase();
			});
			const seriesKey = (voltageDisplayMode === "individual" && mappedVoltageStation ? (voltageResult?.series || []).find((item) => item.station_name === mappedVoltageStation || item.label === mappedVoltageStation) : series[0])?.key || series[0]?.key;
			const yValue = Number(nearest.row[seriesKey]);
			if (!Number.isFinite(yValue)) return;
			const dot = {
				time: event.time,
				timestamp: eventTs,
				value: yValue,
				event_type: event.event_type,
				station: event.station,
				element_name: event.element_name,
				event_time: event.time
			};
			if (event.event_type === "Open") dots.open.push(dot);
			if (event.event_type === "Close") dots.close.push(dot);
		});
		return dots;
	}, [
		reactorResult,
		selectedVoltageStations,
		voltageChart,
		voltageDisplayMode,
		voltageReactorMap,
		voltageResult
	]);
	const voltageEventDotsFlat = (0, import_react.useMemo)(() => [...voltageEventDots.open, ...voltageEventDots.close], [voltageEventDots]);
	const baseSnapshot = snapshotResult?.ranges?.[0];
	const erSnapshot = baseSnapshot?.rows?.find((row) => row.state === "ER");
	const snapshotRanges = snapshotResult?.ranges || [];
	const outageRanges = outageResult?.ranges || [];
	const snapshotStates = [
		"ER",
		"BIHAR",
		"DVC",
		"JHARKHAND",
		"ODISHA",
		"SIKKIM",
		"WEST BENGAL"
	];
	const snapshotMetricColumns = [
		[
			"max_demand_met",
			"Max MW",
			"MW",
			(row) => [row?.max_demand_date, row?.max_demand_time].filter(Boolean).join(" ")
		],
		[
			"average_energy_consumption",
			"Avg MU",
			"MU/day"
		],
		[
			"total_consumption",
			"Total MU",
			"MU"
		],
		[
			"daily_maximum_consumption",
			"Max MU",
			"MU",
			(row) => row?.daily_maximum_consumption_date
		]
	];
	(0, import_react.useEffect)(() => {
		if (!loading) return void 0;
		const steps = [
			"Calling /api/psp/mis/diurnal-curve",
			"Reading curve files from source folder",
			"Aligning time blocks",
			"Calculating average curves",
			"Formatting chart and table"
		];
		let tick = 0;
		setProgress(8);
		setProgressText(steps[0]);
		const timer = setInterval(() => {
			tick += 1;
			setProgress((prev) => Math.min(prev + 7, 92));
			setProgressText(steps[Math.min(Math.floor(tick / 3), steps.length - 1)]);
		}, 700);
		return () => clearInterval(timer);
	}, [loading]);
	(0, import_react.useEffect)(() => {
		try {
			localStorage.setItem(VOLTAGE_MASTER_STORAGE_KEY, JSON.stringify(voltageMasterStore));
		} catch {}
	}, [voltageMasterStore]);
	(0, import_react.useEffect)(() => {
		try {
			localStorage.setItem(VOLTAGE_REACTOR_MAP_STORAGE_KEY, JSON.stringify(voltageReactorMap));
		} catch {}
	}, [voltageReactorMap]);
	(0, import_react.useEffect)(() => {
		const loadPlannedOutageData = async () => {
			try {
				setMisPlannedOutageLoading(true);
				setMisPlannedOutageError("");
				const [unitRes, entryRes] = await Promise.all([API.getMisPlannedOutageUnitNames(MIS_PLANNED_OUTAGE_ELEMENT_TYPE), API.getMisPlannedOutageEntries(MIS_PLANNED_OUTAGE_ELEMENT_TYPE)]);
				if (unitRes.success) setMisPlannedOutageUnits(unitRes.units || []);
				else setMisPlannedOutageUnits([]);
				if (entryRes.success) setMisPlannedOutageEntries(entryRes.rows || []);
				else setMisPlannedOutageEntries([]);
			} catch (err) {
				console.error("Planned outage master load failed:", err);
				setMisPlannedOutageError(err.message || "Planned outage data could not be loaded.");
				setMisPlannedOutageUnits([]);
				setMisPlannedOutageEntries([]);
			} finally {
				setMisPlannedOutageLoading(false);
			}
		};
		loadPlannedOutageData();
	}, []);
	const updateRange = (id, patch) => {
		setRanges((prev) => prev.map((range) => range.id === id ? {
			...range,
			...patch
		} : range));
	};
	const updateSnapshotCompareRange = (id, patch) => {
		setSnapshotCompareRanges((prev) => prev.map((range) => range.id === id ? {
			...range,
			...patch
		} : range));
	};
	const updateOutageCompareRange = (id, patch) => {
		setOutageCompareRanges((prev) => prev.map((range) => range.id === id ? {
			...range,
			...patch
		} : range));
	};
	const resetMisPlannedOutageForm = () => {
		setMisPlannedOutageEditId(null);
		setMisPlannedOutageForm({
			element_type: MIS_PLANNED_OUTAGE_ELEMENT_TYPE,
			unit_name: "",
			planned_outage_from_date: MIS_PLANNED_OUTAGE_DEFAULT_DATE,
			planned_outage_to_date: MIS_PLANNED_OUTAGE_DEFAULT_DATE,
			reason: "",
			remarks: ""
		});
	};
	const loadMisPlannedOutageEntries = async () => {
		try {
			const res = await API.getMisPlannedOutageEntries(MIS_PLANNED_OUTAGE_ELEMENT_TYPE);
			if (res.success) setMisPlannedOutageEntries(res.rows || []);
		} catch (err) {
			console.error("Planned outage entries reload failed:", err);
		}
	};
	const saveMisPlannedOutageEntry = async () => {
		const payload = {
			...misPlannedOutageForm,
			element_type: MIS_PLANNED_OUTAGE_ELEMENT_TYPE,
			unit_name: String(misPlannedOutageForm.unit_name || "").trim(),
			planned_outage_from_date: String(misPlannedOutageForm.planned_outage_from_date || "").trim(),
			planned_outage_to_date: String(misPlannedOutageForm.planned_outage_to_date || "").trim(),
			reason: String(misPlannedOutageForm.reason || "").trim(),
			remarks: String(misPlannedOutageForm.remarks || "").trim()
		};
		try {
			setMisPlannedOutageSaving(true);
			setMisPlannedOutageError("");
			const res = misPlannedOutageEditId ? await API.updateMisPlannedOutageEntry(misPlannedOutageEditId, payload) : await API.createMisPlannedOutageEntry(payload);
			if (!res.success) throw new Error(res.message || "Unable to save planned outage.");
			await loadMisPlannedOutageEntries();
			resetMisPlannedOutageForm();
		} catch (err) {
			console.error("Planned outage save failed:", err);
			setMisPlannedOutageError(err.message || "Planned outage entry could not be saved.");
		} finally {
			setMisPlannedOutageSaving(false);
		}
	};
	const editMisPlannedOutageEntry = (entry) => {
		setMisPlannedOutageEditId(entry.id);
		setMisPlannedOutageForm({
			element_type: entry.element_type || MIS_PLANNED_OUTAGE_ELEMENT_TYPE,
			unit_name: entry.unit_name || "",
			planned_outage_from_date: entry.planned_outage_from_date || entry.planned_outage_date || MIS_PLANNED_OUTAGE_DEFAULT_DATE,
			planned_outage_to_date: entry.planned_outage_to_date || entry.planned_outage_from_date || entry.planned_outage_date || MIS_PLANNED_OUTAGE_DEFAULT_DATE,
			reason: entry.reason || "",
			remarks: entry.remarks || ""
		});
	};
	const runReport = async () => {
		try {
			setLoading(true);
			setProgress(8);
			setProgressText("Calling /api/psp/mis/diurnal-curve");
			setLastApiStatus("Request started");
			setError("");
			const payload = {
				states: selectedStates,
				block_minutes: Number(blockMinutes) || 15,
				date_ranges: ranges.map(toPayloadRange)
			};
			const res = await API.getMisDiurnalCurve(payload);
			if (!res.success) throw new Error(res.message || "Unable to generate MIS diurnal curve.");
			setResult(res);
			setProgress(100);
			setProgressText("Report ready");
			setLastApiStatus(`Completed | ${res.date_count || 0} date(s), ${res.series?.length || 0} curve(s)`);
		} catch (err) {
			console.error("MIS diurnal report failed:", err);
			setError(err.message || "Unable to generate MIS diurnal curve.");
			setProgress(100);
			setProgressText("Failed");
			setLastApiStatus("API failed. Check backend log/network tab.");
		} finally {
			setLoading(false);
		}
	};
	const runSnapshotOutput = async () => {
		try {
			setSnapshotLoading(true);
			setSnapshotError("");
			const payload = { ranges: [{
				label: formatRangeLabel({
					start_date: snapshotStartDate,
					end_date: snapshotEndDate
				}),
				start_date: snapshotStartDate,
				end_date: snapshotEndDate
			}, ...snapshotCompareRanges.map((range) => ({
				label: formatRangeLabel(range),
				start_date: range.start_date,
				end_date: range.end_date
			}))] };
			const res = await API.getMisPspSnapshotOutput(payload);
			if (!res.success) throw new Error(res.message || "Unable to generate PSP snapshot output.");
			setSnapshotResult(res);
			setShowSnapshotDetails(true);
		} catch (err) {
			console.error("PSP snapshot output failed:", err);
			setSnapshotError(err.message || "Unable to generate PSP snapshot output.");
		} finally {
			setSnapshotLoading(false);
		}
	};
	const runOutageCategoryRange = async () => {
		try {
			setOutageLoading(true);
			setOutageError("");
			const payload = { ranges: [{
				label: formatRangeLabel({
					start_date: outageStartDate,
					end_date: outageEndDate
				}),
				start_date: outageStartDate,
				end_date: outageEndDate
			}, ...outageCompareRanges.map((range) => ({
				label: formatRangeLabel(range),
				start_date: range.start_date,
				end_date: range.end_date
			}))] };
			const res = await API.getOutageCategoryRange(payload);
			if (!res.success) throw new Error(res.message || "Unable to fetch outage category data.");
			setOutageResult(res);
			setOutageModalOpen(true);
		} catch (err) {
			console.error("Outage category range failed:", err);
			setOutageError(err.message || "Unable to fetch outage category data.");
		} finally {
			setOutageLoading(false);
		}
	};
	const loadVoltageStations = async () => {
		try {
			setVoltageNamesLoading(true);
			setVoltageError("");
			const res = await API.getMisVoltageNames(formatApiDateTime(voltageStartDateTime), formatApiDateTime(voltageEndDateTime));
			if (!res.success) throw new Error(res.message || "Unable to fetch substation list.");
			setVoltageStations(res.stations || []);
			setSelectedVoltageStations((prev) => prev.filter((station) => (res.stations || []).includes(station)));
		} catch (err) {
			console.error("Voltage station fetch failed:", err);
			setVoltageError(err.message || "Unable to fetch substation list.");
		} finally {
			setVoltageNamesLoading(false);
		}
	};
	const toggleVoltageStation = (station) => {
		setSelectedVoltageStations((prev) => prev.includes(station) ? prev.filter((item) => item !== station) : [...prev, station]);
	};
	const updateVoltageReactorMap = (station, value) => {
		setVoltageReactorMap((prev) => ({
			...prev,
			[station]: value
		}));
	};
	const loadVoltageMasterSelection = (name) => {
		const stations = voltageMasterStore[name] || [];
		setVoltageMasterPoint(name);
		setSelectedVoltageStations(stations);
	};
	const saveVoltageMasterSelection = () => {
		const name = voltageMasterPoint.trim();
		if (!name) {
			setVoltageError("Enter a master point/city name before saving.");
			return;
		}
		setVoltageMasterStore((prev) => ({
			...prev,
			[name]: selectedVoltageStations
		}));
		setVoltageError("");
	};
	const deleteVoltageMasterSelection = () => {
		const name = voltageMasterPoint.trim();
		if (!name || !voltageMasterStore[name]) return;
		setVoltageMasterStore((prev) => {
			const next = { ...prev };
			delete next[name];
			return next;
		});
	};
	const runVoltageProfile = async () => {
		try {
			setVoltageLoading(true);
			setReactorLoading(true);
			setVoltageError("");
			setReactorError("");
			const payload = {
				master_point: voltageMasterPoint,
				start_date: formatApiDateTime(voltageStartDateTime),
				end_date: formatApiDateTime(voltageEndDateTime),
				station_names: selectedVoltageStations,
				time: Number(voltageInterval) || 5,
				voltage_bus: voltageBus
			};
			const res = await API.getMisVoltageProfile(payload);
			if (!res.success) throw new Error(res.message || "Unable to fetch voltage profile.");
			setVoltageResult(res);
			if (mappedReactorStations.length) {
				const reactorRes = await API.getMisReactorSwitching({
					start_date: formatApiDateTime(voltageStartDateTime),
					end_date: formatApiDateTime(voltageEndDateTime),
					stations: mappedReactorStations
				});
				if (!reactorRes.success) throw new Error(reactorRes.message || "Unable to fetch reactor switching.");
				setReactorResult(reactorRes);
			} else setReactorResult(null);
		} catch (err) {
			console.error("Voltage profile fetch failed:", err);
			setVoltageError(err.message || "Unable to fetch voltage profile.");
		} finally {
			setVoltageLoading(false);
			setReactorLoading(false);
		}
	};
	const downloadChartPng = async () => {
		if (!chartsRef.current) return;
		const canvas = await (0, import_html2canvas.default)(chartsRef.current, {
			backgroundColor: "#ffffff",
			scale: 2
		});
		const link = document.createElement("a");
		link.href = canvas.toDataURL("image/png");
		link.download = "MIS_Diurnal_Curve.png";
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};
	const downloadCsv = () => {
		const rows = pivotRows;
		const csv = [["Time Block", ...visibleSeries.map((series) => series.label)], ...rows.map((row) => [row.time, ...visibleSeries.map((series) => row[series.key] ?? "")])].map((row) => row.map((cell) => `"${String(cell ?? "").replace(/"/g, "\"\"")}"`).join(",")).join("\n");
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = "MIS_Diurnal_Curve_Data.csv";
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
	};
	const downloadSnapshotCsv = () => {
		const states = [
			"ER",
			"BIHAR",
			"DVC",
			"JHARKHAND",
			"ODISHA",
			"SIKKIM",
			"WEST BENGAL"
		];
		const csv = [["State", ...snapshotRanges.flatMap((range) => [
			`${range.label} - Maximum Demand Met (MW)`,
			`${range.label} - Maximum Demand Met Date`,
			`${range.label} - Maximum Demand Met Time`,
			`${range.label} - Average Energy Consumption (MU/day)`,
			`${range.label} - Total Consumption (MU)`,
			`${range.label} - Daily Maximum Consumption (MU)`,
			`${range.label} - Daily Maximum Consumption Date`
		])], ...states.map((state) => [state, ...snapshotRanges.flatMap((range) => {
			const stateRow = range.rows?.find((row) => row.state === state);
			return [
				stateRow?.max_demand_met ?? "",
				stateRow?.max_demand_date ?? "",
				stateRow?.max_demand_time ?? "",
				stateRow?.average_energy_consumption ?? "",
				stateRow?.total_consumption ?? "",
				stateRow?.daily_maximum_consumption ?? "",
				stateRow?.daily_maximum_consumption_date ?? ""
			];
		})])].map((row) => row.map((cell) => `"${String(cell ?? "").replace(/"/g, "\"\"")}"`).join(",")).join("\n");
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = "MIS_PSP_Snapshot_Output.csv";
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
	};
	const downloadSnapshotExcel = () => {
		const states = [
			"ER",
			"BIHAR",
			"DVC",
			"JHARKHAND",
			"ODISHA",
			"SIKKIM",
			"WEST BENGAL"
		];
		const html = `
      <html>
        <head><meta charset="utf-8" /></head>
        <body>
          <table border="1">
            ${[["State", ...snapshotRanges.flatMap((range) => [
			`${range.label} - Maximum Demand Met (MW)`,
			`${range.label} - Maximum Demand Met Date`,
			`${range.label} - Maximum Demand Met Time`,
			`${range.label} - Average Energy Consumption (MU/day)`,
			`${range.label} - Total Consumption (MU)`,
			`${range.label} - Daily Maximum Consumption (MU)`,
			`${range.label} - Daily Maximum Consumption Date`
		])], ...states.map((state) => [state, ...snapshotRanges.flatMap((range) => {
			const stateRow = range.rows?.find((row) => row.state === state);
			return [
				stateRow?.max_demand_met ?? "",
				stateRow?.max_demand_date ?? "",
				stateRow?.max_demand_time ?? "",
				stateRow?.average_energy_consumption ?? "",
				stateRow?.total_consumption ?? "",
				stateRow?.daily_maximum_consumption ?? "",
				stateRow?.daily_maximum_consumption_date ?? ""
			];
		})])].map((row, rowIndex) => `
              <tr>
                ${row.map((cell) => rowIndex === 0 ? `<th>${String(cell ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</th>` : `<td>${String(cell ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</td>`).join("")}
              </tr>
            `).join("")}
          </table>
        </body>
      </html>
    `;
		const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = "MIS_PSP_Snapshot_Output.xls";
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
	};
	const downloadOutageExcel = () => {
		const summaryRows = [["Category", ...outageRanges.flatMap((range) => [`${range.label} Count`, `${range.label} MW`])], ...OUTAGE_CATEGORIES.map(([key, label]) => [label, ...outageRanges.flatMap((range) => {
			const summary = range.summary?.[key] || {};
			return [summary.count || 0, summary.mw || 0];
		})])];
		const detailRows = [[
			"Range",
			"Category",
			"Date",
			"Element",
			"Type",
			"Utility Type",
			"State",
			"MW",
			"Station",
			"Outage Date",
			"Outage Time",
			"Revival Date",
			"Revival Time",
			"Expected Revival Date",
			"Expected Revival Time",
			"Reason",
			"Mapped"
		], ...outageRanges.flatMap((range) => OUTAGE_CATEGORIES.flatMap(([key, label]) => {
			return (range.categories?.[key] || []).map((row) => [
				range.label,
				label,
				row.date || "",
				row.element_name || "",
				row.type || "",
				row.utility_type || "",
				row.state_name || "",
				row.installed_capacity ?? "",
				row.generating_station || "",
				row.outage_date || "",
				row.outage_time || "",
				row.revival_date || "",
				row.revival_time || "",
				row.expected_revival_date || "",
				row.expected_revival_time || "",
				row.reason || "",
				row.mapped ? "Yes" : "No"
			]);
		}))];
		const unmappedRows = [[
			"Range",
			"Date",
			"Element",
			"Type",
			"MW",
			"Reason"
		], ...outageRanges.flatMap((range) => (range.unmapped || []).map((row) => [
			range.label,
			row.date || "",
			row.element_name || "",
			row.type || "",
			row.installed_capacity ?? "",
			row.reason || ""
		]))];
		const tableHtml = (title, rows) => `
      <h3>${escapeHtml(title)}</h3>
      <table border="1">
        ${rows.map((row, rowIndex) => `
          <tr>
            ${row.map((cell) => rowIndex === 0 ? `<th>${escapeHtml(cell)}</th>` : `<td>${escapeHtml(cell)}</td>`).join("")}
          </tr>
        `).join("")}
      </table>
      <br/>
    `;
		const html = `
      <html>
        <head><meta charset="utf-8" /></head>
        <body>
          ${tableHtml("Outage Category Summary", summaryRows)}
          ${tableHtml("Outage Category Details", detailRows)}
          ${tableHtml("Unmapped Rows", unmappedRows)}
        </body>
      </html>
    `;
		const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = "MIS_Generator_Outage_Category_Output.xls";
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
	};
	const renderChart = (seriesList, title) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3 border bg-white p-2 mb-3",
		style: { height: 340 },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-2 pb-1 fw-bold text-dark",
			style: { fontSize: "0.82rem" },
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "94%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
				data: result.chart_rows,
				margin: {
					top: 12,
					right: 24,
					left: 0,
					bottom: 10
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { ...CHART_GRID_PROPS }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "time",
						tick: { fontSize: 10 },
						minTickGap: 18
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						tick: { fontSize: 11 },
						tickFormatter: formatMw
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
						...CHART_TOOLTIP_PROPS,
						formatter: (value, name) => [`${formatMw(value)} MW`, name],
						labelFormatter: (label) => `Time: ${label}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 11 } }),
					seriesList.map((series, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						type: "monotone",
						dataKey: series.key,
						name: series.label,
						stroke: COLORS[index % COLORS.length],
						strokeWidth: 2.1,
						dot: false,
						connectNulls: true
					}, series.key))
				]
			})
		})]
	});
	const renderReactorMarker = ({ cx, cy, payload }) => {
		if (!Number.isFinite(cx) || !Number.isFinite(cy)) return null;
		const isOpen = payload?.event_type === "Open";
		const fill = isOpen ? "#E11D48" : "#A855F7";
		const stroke = isOpen ? "#7F1D1D" : "#4C1D95";
		const title = [
			`Reactor ${payload?.event_type || ""}`,
			payload?.station,
			payload?.event_time || payload?.time,
			payload?.element_name
		].filter(Boolean).join("\n");
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			style: { cursor: "pointer" },
			onMouseEnter: () => setReactorHover({
				...payload,
				cx,
				cy
			}),
			onMouseMove: () => setReactorHover({
				...payload,
				cx,
				cy
			}),
			onMouseLeave: () => setReactorHover(null),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: title }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx,
					cy,
					r: 17,
					fill: "transparent"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx,
					cy,
					r: 9,
					fill,
					stroke: "#FFFFFF",
					strokeWidth: 3
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx,
					cy,
					r: 12,
					fill: "none",
					stroke,
					strokeWidth: 2,
					opacity: .9
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx,
					cy,
					r: 4,
					fill: "#FFFFFF",
					opacity: .95
				})
			]
		});
	};
	const renderVoltageChart = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3 border bg-white p-2 position-relative",
		style: { height: 360 },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-2 pb-1 fw-bold text-dark",
				style: { fontSize: "0.82rem" },
				children: [voltageResult?.master_point || "Master Point", " Voltage Profile"]
			}),
			reactorHover && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "position-absolute rounded-3 border bg-white px-2 py-2 shadow-lg",
				style: {
					left: Math.min(Math.max(Number(reactorHover.cx) + 18, 8), 760),
					top: Math.max(Number(reactorHover.cy) + 34, 30),
					zIndex: 10,
					maxWidth: 360,
					fontSize: "0.72rem",
					pointerEvents: "none",
					borderColor: reactorHover.event_type === "Open" ? "#FDA4AF" : "#C084FC"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "fw-bold",
						style: { color: reactorHover.event_type === "Open" ? "#BE123C" : "#7E22CE" },
						children: ["Reactor ", reactorHover.event_type]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-dark fw-bold",
						children: reactorHover.station || "-"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-secondary",
						children: reactorHover.event_time || reactorHover.time || "-"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-secondary",
						style: { whiteSpace: "normal" },
						children: reactorHover.element_name || "-"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
				width: "100%",
				height: "94%",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ComposedChart, {
					data: voltageChart.rows,
					margin: {
						top: 12,
						right: 24,
						left: 0,
						bottom: 10
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { ...CHART_GRID_PROPS }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
							dataKey: "timestamp",
							type: "number",
							domain: ["dataMin", "dataMax"],
							tick: { fontSize: 10 },
							minTickGap: 18,
							tickFormatter: (value) => new Date(value).toLocaleString("en-IN", {
								day: "2-digit",
								month: "2-digit",
								hour: "2-digit",
								minute: "2-digit"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
							tick: { fontSize: 11 },
							tickFormatter: formatMw,
							domain: voltageDomain,
							allowDataOverflow: true
						}),
						voltageChart.unit === "PU" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReferenceLine, {
							y: 1.03,
							stroke: "#F97316",
							strokeDasharray: "4 4",
							label: {
								value: "1.03 PU",
								fontSize: 10,
								fill: "#C2410C"
							}
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReferenceLine, {
							y: .97,
							stroke: "#7C3AED",
							strokeDasharray: "4 4",
							label: {
								value: "0.97 PU",
								fontSize: 10,
								fill: "#6D28D9"
							}
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							formatter: (value, name) => [`${formatMw(value)} ${voltageChart.unit}`, name],
							labelFormatter: (label) => `Time: ${new Date(label).toLocaleString("en-IN", {
								day: "2-digit",
								month: "2-digit",
								hour: "2-digit",
								minute: "2-digit"
							})}`,
							content: ({ active, payload, label }) => {
								if (reactorHover) return null;
								if (!active || !payload?.length) return null;
								const labelTs = Number(label);
								const reactorItems = payload.filter((item) => item?.payload?.event_type);
								const reactorPayloads = reactorItems.length ? reactorItems.map((item) => item.payload) : voltageEventDotsFlat.filter((item) => Number.isFinite(labelTs) && Math.abs(Number(item.timestamp) - labelTs) <= 6e4);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-3 border bg-white px-2 py-1 shadow-sm",
									style: { fontSize: "0.72rem" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "fw-bold text-dark",
											children: ["Time: ", new Date(label).toLocaleString("en-IN", {
												day: "2-digit",
												month: "2-digit",
												hour: "2-digit",
												minute: "2-digit"
											})]
										}),
										reactorPayloads.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1",
											children: reactorPayloads.map((item, index) => {
												const isOpen = item.event_type === "Open";
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-3 px-2 py-1 mb-1",
													style: {
														backgroundColor: isOpen ? "#FFF1F2" : "#ECFDF5",
														border: `1px solid ${isOpen ? "#FDA4AF" : "#86EFAC"}`
													},
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "fw-bold",
															style: { color: isOpen ? "#BE123C" : "#047857" },
															children: ["Reactor ", item.event_type]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-dark fw-bold",
															children: item.station || "-"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-secondary",
															children: item.event_time || item.time || "-"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-secondary",
															style: {
																maxWidth: 360,
																whiteSpace: "normal"
															},
															children: item.element_name || "-"
														})
													]
												}, `${item.event_type}-${item.element_name}-${index}`);
											})
										}),
										payload.filter((item) => !item?.payload?.event_type).slice(0, 6).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: { color: item.color },
											children: [
												item.name,
												": ",
												formatMw(item.value),
												" ",
												voltageChart.unit
											]
										}, `${item.name}-${item.value}`)),
										payload.filter((item) => item?.payload?.limit_type).map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-muted border-top mt-1 pt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "fw-bold text-dark",
												children: item.payload.limit_type
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												item.payload.series_label,
												": ",
												formatMw(item.payload.value),
												" PU"
											] })]
										}, `${item.name}-${index}`))
									]
								});
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 11 } }),
						voltageChart.series.map((series, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
							type: "monotone",
							dataKey: series.key,
							name: series.label,
							stroke: COLORS[index % COLORS.length],
							strokeWidth: 2,
							dot: false,
							connectNulls: true
						}, series.key)),
						voltageChart.unit === "PU" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scatter, {
							name: "PU > 1.03",
							data: voltagePuLimitDots.high.map((item) => ({
								...item,
								limit_type: "High PU"
							})),
							dataKey: "value",
							fill: "#F97316",
							shape: "circle"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scatter, {
							name: "PU < 0.97",
							data: voltagePuLimitDots.low.map((item) => ({
								...item,
								limit_type: "Low PU"
							})),
							dataKey: "value",
							fill: "#7C3AED",
							shape: "circle"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scatter, {
							name: "Reactor Open",
							data: voltageEventDots.open,
							dataKey: "value",
							fill: "#E11D48",
							shape: renderReactorMarker
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scatter, {
							name: "Reactor Close",
							data: voltageEventDots.close,
							dataKey: "value",
							fill: "#A855F7",
							shape: renderReactorMarker
						})
					]
				})
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container-fluid theme-page-container ui-kit-page",
		style: { padding: 24 },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "theme-glass-card border-0 text-white mb-3",
				style: {
					background: "linear-gradient(135deg, #022726 0%, #03624C 55%, #17876D 100%)",
					borderRadius: 14,
					padding: "12px 18px"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "d-flex align-items-center justify-content-between gap-3 flex-wrap",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "badge rounded-pill fw-bold text-dark mb-2",
							style: {
								backgroundColor: "#00DF81",
								fontSize: "0.68rem",
								letterSpacing: "0.05em"
							},
							children: "GENERIC MIS REPORT"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "fw-bold mb-1",
							style: { fontSize: "1.18rem" },
							children: "MIS Report Workspace"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-0",
							style: {
								color: "#D1FAE5",
								fontSize: "0.82rem"
							},
							children: "Compact PSP snapshot outputs and curve-file based diurnal demand comparison."
						})
					] })
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "theme-glass-card p-2 mb-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "d-flex align-items-center justify-content-between gap-2 flex-wrap mb-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "h6 fw-bold text-dark mb-0 d-flex align-items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarChart3, {
								size: 15,
								className: "text-success"
							}), "PSP Snapshot Data Output"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "small text-muted mb-0",
							style: { fontSize: "0.7rem" },
							children: "Mongo source: pspstatedemandrequirement.MAX_DEMAND and pspstateloaddetailsER.CONSUMPTION"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "btn btn-sm theme-btn-outline d-flex align-items-center gap-1",
									onClick: downloadSnapshotCsv,
									disabled: !baseSnapshot?.rows?.length,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 13 }), "CSV"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "btn btn-sm theme-btn-outline d-flex align-items-center gap-1",
									onClick: downloadSnapshotExcel,
									disabled: !baseSnapshot?.rows?.length,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 13 }), "Excel"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "btn btn-sm theme-btn-primary d-flex align-items-center gap-1",
									onClick: runSnapshotOutput,
									disabled: snapshotLoading,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
										size: 13,
										className: snapshotLoading ? "animate-spin-custom" : ""
									}), "Generate"]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "row g-2 align-items-end",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-12 col-lg-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "form-label small fw-bold text-secondary mb-1",
									children: "Date Range"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
									mode: "range",
									className: "form-control theme-input py-1",
									value: snapshotStartDate,
									endValue: snapshotEndDate,
									onRangeChange: (start, end) => {
										setSnapshotStartDate(start);
										setSnapshotEndDate(end);
									}
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "col-12 col-lg-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "btn btn-sm theme-btn-outline w-100 d-flex align-items-center justify-content-center gap-1",
									onClick: () => setSnapshotCompareRanges((prev) => [...prev, defaultSnapshotCompareRange(prev.length + 1)]),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 13 }), "Add compare"]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "col-12 col-lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "btn btn-sm theme-btn-outline w-100 d-flex align-items-center justify-content-center gap-1",
									onClick: () => setShowSnapshotDetails((prev) => !prev),
									disabled: !baseSnapshot?.rows?.length,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
										size: 13,
										style: {
											transform: showSnapshotDetails ? "rotate(180deg)" : "rotate(0deg)",
											transition: "transform 160ms ease"
										}
									}), "Details"]
								})
							})
						]
					}),
					snapshotCompareRanges.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "d-flex flex-column gap-2 mt-2",
						children: snapshotCompareRanges.map((range, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "row g-2 align-items-end rounded-3 border bg-light mx-0 p-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "col-12 col-lg-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "fw-bold text-secondary",
										style: { fontSize: "0.72rem" },
										children: ["Compare ", index + 1]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-muted",
										style: { fontSize: "0.68rem" },
										children: formatRangeLabel(range)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "col-12 col-lg-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "form-label small fw-bold text-secondary mb-1",
										children: "Range"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
										mode: "range",
										className: "form-control theme-input",
										value: range.start_date,
										endValue: range.end_date,
										onRangeChange: (start, end) => updateSnapshotCompareRange(range.id, {
											start_date: start,
											end_date: end
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "col-12 col-lg-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "btn btn-sm btn-light border d-flex align-items-center gap-1",
										onClick: () => setSnapshotCompareRanges((prev) => prev.filter((item) => item.id !== range.id)),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 13 }), "Remove"]
									})
								})
							]
						}, range.id))
					}),
					snapshotLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "progress mt-2",
						style: { height: 7 },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "progress-bar progress-bar-striped progress-bar-animated bg-success",
							style: { width: "72%" }
						})
					}),
					snapshotError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "alert alert-warning py-2 mt-2 mb-0 small",
						children: snapshotError
					}),
					snapshotRanges.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3 border bg-light px-2 py-1 mt-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "fw-bold text-secondary mb-1",
								style: { fontSize: "0.68rem" },
								children: "Fetched Mongo snapshot data"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "d-flex flex-wrap gap-2",
								children: snapshotRanges.map((range) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-3 bg-white border px-2 py-1",
									style: { fontSize: "0.7rem" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "fw-bold text-dark",
											children: range.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-muted ms-2",
											children: [
												"fetched ",
												range.date_count,
												"/",
												range.expected_date_count
											]
										}),
										range.missing_dates?.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-danger fw-bold ms-2",
											children: [
												"missing: ",
												range.missing_dates.slice(0, 4).join(", "),
												range.missing_dates.length > 4 ? "..." : ""
											]
										})
									]
								}, range.label))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-muted mt-1",
								style: { fontSize: "0.68rem" },
								children: "Maximum demand: pspstatedemandrequirement.MAX_DEMAND | Energy: pspstateloaddetailsER.CONSUMPTION | ER energy: sum of state consumption rows"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "row g-2 mt-2",
						children: [
							[
								"Maximum Demand Met",
								erSnapshot?.max_demand_met,
								"MW"
							],
							[
								"Average Energy Consumption",
								erSnapshot?.average_energy_consumption,
								"MU/day"
							],
							[
								"Total Consumption",
								erSnapshot?.total_consumption,
								"MU"
							],
							[
								"Daily Maximum Consumption",
								erSnapshot?.daily_maximum_consumption,
								"MU"
							]
						].map(([label, value, unit]) => {
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "col-6 col-xl-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-3 border bg-white px-2 py-1 h-100",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-muted fw-bold text-uppercase",
											style: { fontSize: "0.58rem" },
											children: label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "fw-black text-dark",
											style: { fontSize: "0.92rem" },
											children: [
												formatMw(value),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted",
													style: { fontSize: "0.68rem" },
													children: unit
												})
											]
										}),
										snapshotRanges.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-muted fw-bold",
											style: { fontSize: "0.7rem" },
											children: [
												snapshotRanges.length - 1,
												" compare range",
												snapshotRanges.length > 2 ? "s" : ""
											]
										})
									]
								})
							}, label);
						})
					}),
					showSnapshotDetails && baseSnapshot?.rows?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "table-responsive mt-2",
						style: {
							maxHeight: "34vh",
							overflow: "auto"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "table table-sm table-hover align-middle mb-0",
							style: { fontSize: "0.74rem" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("thead", {
								style: {
									position: "sticky",
									top: 0,
									zIndex: 1
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									rowSpan: "2",
									className: "text-start bg-white",
									style: { minWidth: 105 },
									children: "State"
								}), snapshotRanges.map((range) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									colSpan: snapshotMetricColumns.length,
									className: "text-center bg-white",
									children: range.label
								}, range.label))] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: snapshotRanges.flatMap((range) => snapshotMetricColumns.map(([, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-end bg-white",
									style: { minWidth: 96 },
									children: label
								}, `${range.label}-${label}`))) })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: snapshotStates.map((state) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "fw-bold text-start",
								children: state
							}), snapshotRanges.flatMap((range) => {
								const row = range.rows?.find((item) => item.state === state);
								return snapshotMetricColumns.map(([key, , unit, subTextFn]) => {
									const subText = typeof subTextFn === "function" ? subTextFn(row) : "";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "text-end font-monospace",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "fw-bold",
												children: formatMw(row?.[key])
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted ms-1",
												style: { fontSize: "0.62rem" },
												children: unit
											}),
											subText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "d-block text-muted",
												style: {
													fontSize: "0.58rem",
													lineHeight: 1.05
												},
												children: subText
											})
										]
									}, `${range.label}-${state}-${key}`);
								});
							})] }, `snapshot-matrix-${state}`)) })]
						})
					}),
					false
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "theme-glass-card p-3 mb-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "d-flex align-items-center justify-content-between gap-2 flex-wrap mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "h6 fw-bold text-dark mb-0 d-flex align-items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarChart3, {
								size: 15,
								className: "text-danger"
							}), "Generator Outage Category Output"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "small text-muted mb-0",
							children: "Portal outage data mapped with unit_data.Unit_Name. Includes units with capacity greater than 499 MW."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "btn btn-sm theme-btn-outline d-flex align-items-center gap-1",
									onClick: downloadOutageExcel,
									disabled: !outageResult?.ranges?.length,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 13 }), "Excel"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "btn btn-sm theme-btn-outline",
									onClick: () => setOutageModalOpen(true),
									disabled: !outageResult?.ranges?.length,
									children: "Details"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "btn btn-sm theme-btn-primary d-flex align-items-center gap-1",
									onClick: runOutageCategoryRange,
									disabled: outageLoading,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
										size: 13,
										className: outageLoading ? "animate-spin-custom" : ""
									}), "Fetch"]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "row g-2 align-items-end",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-12 col-lg-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "form-label small fw-bold text-secondary mb-1",
									children: "Date Range"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
									mode: "range",
									className: "form-control theme-input",
									value: outageStartDate,
									endValue: outageEndDate,
									onRangeChange: (start, end) => {
										setOutageStartDate(start);
										setOutageEndDate(end);
									}
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "col-12 col-lg-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "btn btn-sm theme-btn-outline w-100 d-flex align-items-center justify-content-center gap-1",
									onClick: () => setOutageCompareRanges((prev) => [...prev, defaultOutageCompareRange(prev.length + 1)]),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 13 }), "Add compare"]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "col-12 col-lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-3 border bg-light px-2 py-2 text-muted fw-bold",
									style: { fontSize: "0.72rem" },
									children: "Categories: State_Planned, State_Forced, Central_Planned, Central_Forced"
								})
							})
						]
					}),
					outageCompareRanges.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "d-flex flex-column gap-2 mt-2",
						children: outageCompareRanges.map((range, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "row g-2 align-items-end rounded-3 border bg-light mx-0 p-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "col-12 col-lg-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "fw-bold text-secondary",
										style: { fontSize: "0.72rem" },
										children: ["Compare ", index + 1]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-muted",
										style: { fontSize: "0.68rem" },
										children: formatRangeLabel(range)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "col-12 col-lg-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "form-label small fw-bold text-secondary mb-1",
										children: "Range"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
										mode: "range",
										className: "form-control theme-input",
										value: range.start_date,
										endValue: range.end_date,
										onRangeChange: (start, end) => updateOutageCompareRange(range.id, {
											start_date: start,
											end_date: end
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "col-12 col-lg-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "btn btn-sm btn-light border d-flex align-items-center gap-1",
										onClick: () => setOutageCompareRanges((prev) => prev.filter((item) => item.id !== range.id)),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 13 }), "Remove"]
									})
								})
							]
						}, range.id))
					}),
					outageLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "progress mt-2",
						style: { height: 7 },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "progress-bar progress-bar-striped progress-bar-animated bg-danger",
							style: { width: "72%" }
						})
					}),
					outageError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "alert alert-warning py-2 mt-2 mb-0 small",
						children: outageError
					}),
					outageRanges.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "row g-2 mt-2",
						children: OUTAGE_CATEGORIES.map(([key, label]) => {
							const primary = outageRanges[0]?.summary?.[key] || {};
							const showRangeBreakdown = outageRanges.length > 1;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "col-6 col-xl-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "rounded-3 border bg-white px-3 py-2 h-100 w-100 text-start",
									onClick: () => {
										setActiveOutageCategory(key);
										setOutageModalOpen(true);
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-muted fw-bold text-uppercase",
										style: { fontSize: "0.64rem" },
										children: label
									}), showRangeBreakdown ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-1 d-flex flex-column gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "d-grid text-muted fw-bold text-uppercase",
											style: {
												gridTemplateColumns: "1fr 42px 72px",
												gap: 6,
												fontSize: "0.58rem"
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Range" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-end",
													children: "No"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-end",
													children: "MW"
												})
											]
										}), outageRanges.map((range) => {
											const summary = range.summary?.[key] || {};
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "d-grid align-items-center border-top pt-1",
												style: {
													gridTemplateColumns: "1fr 42px 72px",
													gap: 6,
													fontSize: "0.66rem"
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-dark fw-bold text-truncate",
														title: range.label,
														children: range.label
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-end text-muted fw-bold",
														children: summary.count || 0
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-end text-dark fw-bold font-monospace",
														children: formatMw(summary.mw)
													})
												]
											}, `${key}-${range.label}`);
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "fw-black text-dark",
										style: { fontSize: "1.05rem" },
										children: [formatMw(primary.mw), " MW"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-muted fw-bold",
										style: { fontSize: "0.7rem" },
										children: [primary.count || 0, " unit rows"]
									})] })]
								})
							}, key);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3 border bg-light px-3 py-2 mt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "fw-bold text-secondary mb-1",
							style: { fontSize: "0.72rem" },
							children: "Fetched outage source data"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "d-flex flex-wrap gap-2",
							children: outageRanges.map((range) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3 bg-white border px-2 py-1",
								style: { fontSize: "0.7rem" },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "fw-bold text-dark",
										children: range.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-muted ms-2",
										children: [
											"fetched ",
											range.fetched_dates?.length || 0,
											"/",
											range.expected_dates?.length || 0
										]
									}),
									range.missing_dates?.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-danger fw-bold ms-2",
										children: [
											"missing: ",
											range.missing_dates.slice(0, 4).join(", "),
											range.missing_dates.length > 4 ? "..." : ""
										]
									})
								]
							}, range.label))
						})]
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row g-3 mb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12 col-xl-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-glass-card p-2 h-100",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "h6 fw-bold text-dark mb-2 d-flex align-items-center gap-2",
								style: { fontSize: "0.92rem" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarChart3, {
									size: 15,
									className: "text-primary"
								}), "Master Point Voltage Profile"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "row g-1 mb-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label fw-bold text-secondary mb-1",
											style: { fontSize: "0.66rem" },
											children: "Saved"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: "form-select theme-input py-1",
											value: voltageMasterStore[voltageMasterPoint] ? voltageMasterPoint : "",
											onChange: (event) => {
												if (event.target.value) loadVoltageMasterSelection(event.target.value);
											},
											style: { fontSize: "0.72rem" },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "New / unsaved master point"
											}), voltageMasterNames.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: name,
												children: name
											}, name))]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label fw-bold text-secondary mb-1",
											style: { fontSize: "0.66rem" },
											children: "Master Point / City"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: "form-control theme-input py-1",
											value: voltageMasterPoint,
											onChange: (event) => setVoltageMasterPoint(event.target.value),
											style: { fontSize: "0.72rem" }
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label fw-bold text-secondary mb-1",
											style: { fontSize: "0.66rem" },
											children: "From"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
											includeTime: true,
											className: "form-control theme-input py-1",
											value: voltageStartDateTime,
											onChange: setVoltageStartDateTime,
											style: { fontSize: "0.72rem" }
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label fw-bold text-secondary mb-1",
											style: { fontSize: "0.66rem" },
											children: "To"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
											includeTime: true,
											className: "form-control theme-input py-1",
											value: voltageEndDateTime,
											onChange: setVoltageEndDateTime,
											style: { fontSize: "0.72rem" }
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label fw-bold text-secondary mb-1",
											style: { fontSize: "0.66rem" },
											children: "Interval"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: "form-select theme-input py-1",
											value: voltageInterval,
											onChange: (event) => setVoltageInterval(event.target.value),
											style: { fontSize: "0.72rem" },
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: 5,
													children: "5 minutes"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: 10,
													children: "10 minutes"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: 15,
													children: "15 minutes"
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label fw-bold text-secondary mb-1",
											style: { fontSize: "0.66rem" },
											children: "Bus"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: "form-select theme-input py-1",
											value: voltageBus,
											onChange: (event) => setVoltageBus(event.target.value),
											style: { fontSize: "0.72rem" },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "voltageBus1",
												children: "Voltage Bus 1"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "voltageBus2",
												children: "Voltage Bus 2"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label fw-bold text-secondary mb-1",
											style: { fontSize: "0.66rem" },
											children: "Output"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: "form-select theme-input py-1",
											value: voltageDisplayMode,
											onChange: (event) => setVoltageDisplayMode(event.target.value),
											style: { fontSize: "0.72rem" },
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "average_pu",
													children: "Average PU"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "average_kv",
													children: "Average kV"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "individual",
													children: "Individual kV"
												})
											]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex gap-1 mb-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "btn btn-sm theme-btn-outline flex-fill d-flex align-items-center justify-content-center gap-1 py-1",
										onClick: loadVoltageStations,
										disabled: voltageNamesLoading,
										style: { fontSize: "0.72rem" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
											size: 13,
											className: voltageNamesLoading ? "animate-spin-custom" : ""
										}), "Load"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "btn btn-sm theme-btn-outline py-1",
										onClick: saveVoltageMasterSelection,
										style: { fontSize: "0.72rem" },
										children: "Save"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "btn btn-sm btn-light border py-1",
										onClick: deleteVoltageMasterSelection,
										disabled: !voltageMasterStore[voltageMasterPoint],
										style: { fontSize: "0.72rem" },
										children: "Delete"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "btn btn-sm theme-btn-outline py-1",
										onClick: () => setSelectedVoltageStations([]),
										disabled: !selectedVoltageStations.length,
										style: { fontSize: "0.72rem" },
										children: "Clear"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "form-control theme-input py-1 mb-1",
								placeholder: "Search substation",
								value: voltageStationFilter,
								onChange: (event) => setVoltageStationFilter(event.target.value),
								style: { fontSize: "0.72rem" }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3 border bg-white px-2 py-1",
								style: {
									maxHeight: 170,
									overflow: "auto"
								},
								children: [filteredVoltageStations.map((station) => {
									const checked = selectedVoltageStations.includes(station);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "d-flex align-items-center gap-2 py-0 mb-0",
										style: {
											cursor: "pointer",
											fontSize: "0.68rem",
											fontWeight: 700,
											minHeight: 22
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked,
												onChange: () => toggleVoltageStation(station),
												style: { accentColor: "#03624C" }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-truncate",
												title: station,
												children: station
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "ms-auto text-muted font-monospace",
												style: { fontSize: "0.64rem" },
												children: [getVoltageLevel(station) || "-", " kV"]
											})
										]
									}, station);
								}), !filteredVoltageStations.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center text-muted fw-semibold py-4",
									style: { fontSize: "0.76rem" },
									children: "No substations loaded."
								})]
							}),
							selectedVoltageStations.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3 border bg-light px-2 py-1 mt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "fw-bold text-secondary mb-1",
									style: { fontSize: "0.68rem" },
									children: "Voltage to CRMS Reactor Mapping"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "d-flex flex-column gap-1",
									style: {
										maxHeight: 145,
										overflow: "auto"
									},
									children: selectedVoltageStations.map((station) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "row g-1 align-items-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "col-5 text-muted fw-bold text-truncate",
											title: station,
											style: { fontSize: "0.64rem" },
											children: station
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "col-7",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												className: "form-control theme-input py-1",
												value: voltageReactorMap[station] ?? inferReactorStationName(station),
												onChange: (event) => updateVoltageReactorMap(station, event.target.value),
												placeholder: "CRMS substation after AT",
												style: { fontSize: "0.68rem" }
											})
										})]
									}, `reactor-map-${station}`))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-between gap-2 mt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-muted fw-bold",
									style: { fontSize: "0.7rem" },
									children: [
										selectedVoltageStations.length,
										" selected of ",
										voltageStations.length
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "btn btn-sm theme-btn-primary d-flex align-items-center gap-1 py-1",
									onClick: runVoltageProfile,
									disabled: voltageLoading || !selectedVoltageStations.length,
									style: { fontSize: "0.72rem" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
										size: 13,
										className: voltageLoading ? "animate-spin-custom" : ""
									}), "Plot"]
								})]
							}),
							voltageError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "alert alert-warning py-2 mt-2 mb-0 small",
								children: voltageError
							}),
							reactorError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "alert alert-warning py-2 mt-2 mb-0 small",
								children: reactorError
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12 col-xl-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-glass-card p-3 h-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex align-items-center justify-content-between gap-2 flex-wrap mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "h6 fw-bold text-dark mb-0",
								children: "Voltage Profile With Reactor Switching"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "small text-muted mb-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "fw-bold",
										style: { color: "#E11D48" },
										children: "Bold red: reactor open"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mx-1",
										children: "|"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "fw-bold",
										style: { color: "#A855F7" },
										children: "Bold purple: reactor close"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mx-1",
										children: "|"
									}),
									"source interval: ",
									voltageResult?.time || voltageInterval,
									" minutes"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-muted fw-bold",
								style: { fontSize: "0.72rem" },
								children: [
									validVoltageSeries.length || 0,
									" plotted | ",
									(reactorResult?.events || []).length,
									" switching dots | high ",
									voltagePuLimitDots.high.length,
									" / low ",
									voltagePuLimitDots.low.length,
									" | ",
									voltageChart.unit
								]
							})]
						}), voltageLoading || reactorLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-3 border bg-white p-2",
							style: { height: 360 },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-center h-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "spinner-border text-success spinner-border-sm me-2",
									role: "status"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "small fw-bold text-secondary",
									children: "Fetching voltage and reactor switching..."
								})]
							})
						}) : voltageResult?.chart_rows?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [renderVoltageChart(), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "table-responsive mt-2",
							style: {
								maxHeight: 190,
								overflow: "auto"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "table table-sm table-hover align-middle mb-0",
								style: { fontSize: "0.72rem" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									style: {
										position: "sticky",
										top: 0,
										zIndex: 1
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Substation" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "text-end",
											children: "Level"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Bus" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "text-end",
											children: "Avg kV"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "text-end",
											children: "Avg PU"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "text-end",
											children: "Max kV"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Max Time" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "text-end",
											children: "Min kV"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Min Time" })
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: validVoltageSeries.map((series) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "fw-bold",
										children: series.station_name || series.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end font-monospace",
										children: getVoltageLevel(series.station_name || series.label) || "-"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: series.voltage_bus === "voltageBus2" ? "Bus 2" : "Bus 1" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end font-monospace",
										children: formatMw(series.avg)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end font-monospace",
										children: formatMw(getVoltageLevel(series.station_name || series.label) ? Number(series.avg) / getVoltageLevel(series.station_name || series.label) : null)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end font-monospace",
										children: formatMw(series.max?.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: series.max?.time || "-" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-end font-monospace",
										children: formatMw(series.min?.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: series.min?.time || "-" })
								] }, series.key)) })]
							})
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-3 border bg-white p-2",
							style: { height: 360 },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "d-flex align-items-center justify-content-center h-100 text-muted fw-semibold text-center px-3",
								children: "Load substations, assign a master point, and plot voltage data."
							})
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "theme-glass-card p-3 mb-3 bg-white",
				style: { borderRadius: "18px" },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "d-flex align-items-start justify-content-between gap-3 flex-wrap mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "h6 fw-bold mb-0 text-dark d-flex align-items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
								size: 16,
								className: "text-success"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Planned Outage Master" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "small text-muted mb-0",
							style: { fontSize: "0.72rem" },
							children: "CRMS generating-unit master with future outage From and To dates. Edits keep the old values in history."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex align-items-center gap-2 flex-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "badge rounded-pill text-success border border-success-subtle bg-success-subtle px-3 py-2",
								style: { fontSize: "0.68rem" },
								children: [misPlannedOutageEntries.length, " planned outage row(s)"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "btn btn-sm theme-btn-outline d-flex align-items-center gap-1",
								onClick: async () => {
									setMisPlannedOutageLoading(true);
									try {
										const [unitRes, entryRes] = await Promise.all([API.getMisPlannedOutageUnitNames(MIS_PLANNED_OUTAGE_ELEMENT_TYPE), API.getMisPlannedOutageEntries(MIS_PLANNED_OUTAGE_ELEMENT_TYPE)]);
										if (unitRes.success) setMisPlannedOutageUnits(unitRes.units || []);
										if (entryRes.success) setMisPlannedOutageEntries(entryRes.rows || []);
										setMisPlannedOutageError("");
									} catch (err) {
										setMisPlannedOutageError(err.message || "Planned outage data could not be refreshed.");
									} finally {
										setMisPlannedOutageLoading(false);
									}
								},
								disabled: misPlannedOutageLoading,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
									size: 13,
									className: misPlannedOutageLoading ? "animate-spin-custom" : ""
								}), "Refresh"]
							})]
						})]
					}),
					misPlannedOutageError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "alert alert-warning py-2 small mb-3",
						children: misPlannedOutageError
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "row g-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "col-12 col-lg-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3 border bg-light p-3 h-100",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "fw-bold text-dark mb-2",
										children: misPlannedOutageEditId ? "Edit outage entry" : "Add outage entry"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "form-label small fw-bold text-secondary mb-1",
												children: "Unit name"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												className: "form-control theme-input",
												value: misPlannedOutageForm.unit_name,
												onChange: (event) => setMisPlannedOutageForm((current) => ({
													...current,
													unit_name: event.target.value
												})),
												disabled: misPlannedOutageLoading,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													children: misPlannedOutageLoading ? "Loading CRMS unit master..." : "Select generating unit"
												}), misPlannedOutageUnits.map((unit) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: unit.name,
													children: unit.name
												}, `${unit.id || ""}-${unit.name}`))]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-muted mt-1",
												style: { fontSize: "0.68rem" },
												children: misPlannedOutageUnits.length ? `${misPlannedOutageUnits.length} active units fetched from the CRMS generating-unit master.` : "No units received. Use Refresh after confirming backend connectivity to CRMS."
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "form-label small fw-bold text-secondary mb-1",
												children: "Planned outage period"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
												mode: "range",
												className: "form-control theme-input",
												value: misPlannedOutageForm.planned_outage_from_date,
												endValue: misPlannedOutageForm.planned_outage_to_date,
												minDate: todayIso(),
												placeholder: "Select From and To dates",
												onRangeChange: (start, end) => setMisPlannedOutageForm((current) => ({
													...current,
													planned_outage_from_date: start,
													planned_outage_to_date: end
												}))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-muted mt-1",
												style: { fontSize: "0.68rem" },
												children: "Select the From date first, then the To date."
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "Reason"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											className: "form-control theme-input",
											rows: 4,
											value: misPlannedOutageForm.reason,
											onChange: (event) => setMisPlannedOutageForm((current) => ({
												...current,
												reason: event.target.value
											})),
											placeholder: "Enter planned outage reason"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: "btn theme-btn-action flex-fill d-flex align-items-center justify-content-center gap-2",
											onClick: saveMisPlannedOutageEntry,
											disabled: misPlannedOutageSaving || misPlannedOutageLoading,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
												size: 13,
												className: misPlannedOutageSaving ? "animate-spin-custom" : ""
											}), misPlannedOutageEditId ? "Update" : "Save"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "btn btn-sm theme-btn-outline",
											onClick: resetMisPlannedOutageForm,
											disabled: misPlannedOutageSaving,
											children: "Clear"
										})]
									})
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "col-12 col-lg-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-3 border bg-white p-2 h-100",
								children: misPlannedOutageLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex align-items-center justify-content-center py-5 text-muted fw-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border text-success spinner-border-sm me-2",
										role: "status"
									}), "Loading outage data..."]
								}) : !misPlannedOutageEntries.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center py-5 text-muted",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
										size: 26,
										className: "mb-2 text-secondary opacity-50"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "small mb-0",
										children: "No planned outage entries saved yet."
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "table-responsive",
									style: {
										maxHeight: 430,
										overflowY: "auto"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "table table-sm align-middle table-hover mb-0",
										style: { fontSize: "0.72rem" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
											style: {
												position: "sticky",
												top: 0,
												zIndex: 1,
												background: "#F8FAFC"
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Unit" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Outage period" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Reason" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "History" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "text-end",
													children: "Action"
												})
											] })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: misPlannedOutageEntries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "fw-bold text-dark",
												children: entry.unit_name || "-"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "fw-semibold text-success-emphasis",
												style: { whiteSpace: "nowrap" },
												children: [
													formatDisplayDate(entry.planned_outage_from_date || entry.planned_outage_date) || "-",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-muted mx-1",
														children: "to"
													}),
													formatDisplayDate(entry.planned_outage_to_date || entry.planned_outage_from_date || entry.planned_outage_date) || "-"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												style: { minWidth: 220 },
												children: entry.reason || "-"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												style: { minWidth: 180 },
												children: entry.history?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
													className: "text-primary",
													style: { cursor: "pointer" },
													children: [entry.history.length, " old version(s)"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-2 d-grid gap-1",
													children: entry.history.slice().reverse().map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "rounded border bg-light p-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "fw-bold text-dark",
																children: [
																	formatDisplayDate(item.planned_outage_from_date || item.planned_outage_date) || "-",
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-muted mx-1",
																		children: "to"
																	}),
																	formatDisplayDate(item.planned_outage_to_date || item.planned_outage_from_date || item.planned_outage_date) || "-"
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "text-muted",
																style: { whiteSpace: "normal" },
																children: item.reason || "-"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "text-secondary",
																style: { fontSize: "0.65rem" },
																children: item.changed_at || "-"
															})
														]
													}, `${entry.id}-history-${index}`))
												})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted",
													children: "No history"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-end",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: "btn btn-sm theme-btn-outline d-inline-flex align-items-center gap-1",
													onClick: () => editMisPlannedOutageEntry(entry),
													children: "Edit"
												})
											})
										] }, entry.id)) })]
									})
								})
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row g-3 mb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12 col-xl-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-glass-card p-3 h-100",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "h6 fw-bold text-dark mb-3",
								children: "Diurnal Curve Inputs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "form-label small fw-bold text-secondary",
								children: "State(s)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "d-flex flex-wrap gap-2 mb-3",
								children: STATE_OPTIONS.map((state) => {
									const checked = selectedStates.includes(state);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "d-flex align-items-center gap-2 px-2 py-1 rounded-pill border bg-light mb-0",
										style: {
											cursor: "pointer",
											fontSize: "0.76rem",
											fontWeight: 800
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked,
											onChange: () => {
												setSelectedStates((prev) => checked ? prev.length > 1 ? prev.filter((item) => item !== state) : prev : [...prev, state]);
											},
											style: { accentColor: "#03624C" }
										}), state]
									}, state);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "form-label small fw-bold text-secondary",
								children: "Time Block"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: "form-select theme-input mb-3",
								value: blockMinutes,
								onChange: (event) => setBlockMinutes(event.target.value),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 5,
										children: "5 minutes"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 15,
										children: "15 minutes"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 30,
										children: "30 minutes"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 60,
										children: "Hourly"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "form-label small fw-bold text-secondary",
								children: "Chart Layout"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "d-flex gap-2 mb-3",
								children: [["combined", "One combined chart"], ["separate", "Separate chart per range"]].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: `btn btn-sm ${chartMode === value ? "theme-btn-primary" : "theme-btn-outline"} flex-fill`,
									onClick: () => setChartMode(value),
									style: { fontSize: "0.72rem" },
									children: label
								}, value))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-between mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "form-label small fw-bold text-secondary mb-0",
									children: "Date Range Groups"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "btn btn-sm theme-btn-outline d-flex align-items-center gap-1",
									onClick: () => setRanges((prev) => [...prev, {
										...defaultRange(),
										label: `Range ${prev.length + 1}`
									}]),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 13 }), "Add"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "d-flex flex-column gap-2",
								children: ranges.map((range, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-3 border bg-white p-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "d-flex align-items-center justify-content-between gap-2 mb-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												className: "form-control theme-input",
												value: range.label,
												onChange: (event) => updateRange(range.id, { label: event.target.value })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "btn btn-sm btn-light",
												onClick: () => setRanges((prev) => prev.length > 1 ? prev.filter((item) => item.id !== range.id) : prev),
												title: "Remove range",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "row g-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "col-12",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
														mode: "range",
														className: "form-control theme-input",
														value: range.start_date,
														endValue: range.end_date,
														onRangeChange: (start, end) => updateRange(range.id, {
															start_date: start,
															end_date: end
														})
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "col-12",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
														className: "form-select theme-input",
														value: range.curve_type,
														onChange: (event) => updateRange(range.id, { curve_type: event.target.value }),
														children: CURVE_TYPES.map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value,
															children: label
														}, value))
													})
												}),
												range.curve_type === "custom_dates" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "col-12",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
														className: "form-control theme-input",
														rows: 2,
														placeholder: "YYYY-MM-DD, YYYY-MM-DD",
														value: range.selected_dates_text,
														onChange: (event) => updateRange(range.id, { selected_dates_text: event.target.value })
													})
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-muted mt-1",
											style: { fontSize: "0.68rem" },
											children: ["Curve group ", index + 1]
										})
									]
								}, range.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "btn theme-btn-action w-100 d-flex align-items-center justify-content-center gap-2 mt-3",
								onClick: runReport,
								disabled: loading,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
									size: 14,
									className: loading ? "animate-spin-custom" : ""
								}), "Generate"]
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12 col-xl-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-glass-card p-3 h-100",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-between gap-2 flex-wrap mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "h6 fw-bold text-dark mb-0",
									children: "Diurnal Curve Chart"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "small text-muted mb-0",
									children: "X-axis: time of day | Y-axis: MW demand | API: /api/psp/mis/diurnal-curve"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "btn btn-sm theme-btn-outline d-flex align-items-center gap-1",
										onClick: downloadChartPng,
										disabled: !result?.chart_rows?.length,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 13 }), "PNG"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "btn btn-sm theme-btn-outline d-flex align-items-center gap-1",
										onClick: downloadCsv,
										disabled: !result?.table_rows?.length,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 13 }), "CSV"]
									})]
								})]
							}),
							loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex align-items-center justify-content-between mb-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "small fw-bold text-secondary",
										children: progressText || "Working..."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "small fw-bold text-success",
										children: [progress, "%"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "progress",
									style: { height: 8 },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "progress-bar progress-bar-striped progress-bar-animated bg-success",
										style: { width: `${progress}%` }
									})
								})]
							}),
							lastApiStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "small text-muted mb-2",
								children: lastApiStatus
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								ref: chartsRef,
								children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-3 border bg-white p-2",
									style: { height: 470 },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex align-items-center justify-content-center h-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "spinner-border text-success spinner-border-sm me-2",
											role: "status"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "small fw-bold text-secondary",
											children: "Generating diurnal curves..."
										})]
									})
								}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-3 border bg-white p-2",
									style: { minHeight: 120 },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "alert alert-warning",
										children: error
									})
								}) : !result?.chart_rows?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-3 border bg-white p-2",
									style: { height: 340 },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "d-flex align-items-center justify-content-center h-100 text-muted fw-semibold text-center px-3",
										children: "Select states/date ranges and generate the report."
									})
								}) : seriesGroups.map((group) => renderChart(group.series, group.label))
							}),
							sourceWarnings.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "alert alert-warning py-2 mt-2 mb-0",
								style: { fontSize: "0.76rem" },
								children: [
									sourceWarnings.length,
									" curve file(s) unavailable. First: ",
									sourceWarnings[0].date,
									" - ",
									sourceWarnings[0].message || "not available"
								]
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "theme-glass-card p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-flex align-items-center justify-content-between mb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "h6 fw-bold text-dark mb-0",
						children: "Plotted Data Table"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "btn btn-sm theme-btn-outline d-flex align-items-center gap-1",
						onClick: () => setShowDiurnalDetails((prev) => !prev),
						disabled: !pivotRows.length,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
								size: 13,
								style: {
									transform: showDiurnalDetails ? "rotate(180deg)" : "rotate(0deg)",
									transition: "transform 160ms ease"
								}
							}),
							pivotRows.length || 0,
							" time blocks"
						]
					})]
				}), showDiurnalDetails && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "table-responsive",
					style: {
						maxHeight: "42vh",
						overflow: "auto"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "table table-sm table-hover align-middle mb-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							style: {
								position: "sticky",
								top: 0,
								zIndex: 1
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Time Block" }), visibleSeries.map((series) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-end",
								children: series.label
							}, series.key))] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [pivotRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.time }), visibleSeries.map((series) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "text-end font-monospace",
							children: formatMw(row[series.key])
						}, series.key))] }, row.time)), !pivotRows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							colSpan: Math.max(1, visibleSeries.length + 1),
							className: "text-center text-muted fw-semibold py-4",
							children: "No plotted data yet."
						}) })] })]
					})
				})]
			})
		]
	}), outageModalOpen && outageResult?.ranges?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "modal fade show d-block",
		style: {
			backgroundColor: "rgba(15, 23, 42, 0.45)",
			backdropFilter: "blur(4px)"
		},
		onClick: () => setOutageModalOpen(false),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "modal-dialog modal-xl modal-dialog-centered",
			onClick: (event) => event.stopPropagation(),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "modal-content theme-glass-card border-0 p-3",
				style: { borderRadius: "18px" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "modal-header border-0 pb-2 d-flex justify-content-between align-items-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
						className: "modal-title fw-bold text-dark mb-0",
						children: "Generator Outage Category Details"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "small text-muted mb-0",
						children: "ELEMENT_NAME matched with unit_data.Unit_Name. Categories use utility_type and outage TYPE."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "d-flex align-items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "btn btn-sm theme-btn-outline d-flex align-items-center gap-1",
							onClick: downloadOutageExcel,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 13 }), "Excel"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn-close",
							onClick: () => setOutageModalOpen(false)
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "modal-body pt-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "d-flex flex-wrap gap-2 mb-3",
							children: OUTAGE_CATEGORIES.map(([key, label]) => {
								const totalMw = outageRanges.reduce((sum, range) => sum + Number(range.summary?.[key]?.mw || 0), 0);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: `btn btn-sm ${activeOutageCategory === key ? "theme-btn-primary" : "theme-btn-outline"}`,
									onClick: () => setActiveOutageCategory(key),
									children: [
										label,
										" (",
										formatMw(totalMw),
										" MW)"
									]
								}, key);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "row g-2 mb-3",
							children: outageRanges.map((range) => {
								const summary = range.summary?.[activeOutageCategory] || {};
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "col-12 col-md-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-3 border bg-light px-3 py-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "fw-bold text-dark",
											style: { fontSize: "0.8rem" },
											children: range.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-muted",
											style: { fontSize: "0.7rem" },
											children: [
												summary.count || 0,
												" rows | ",
												formatMw(summary.mw),
												" MW | fetched ",
												range.fetched_dates?.length || 0,
												"/",
												range.expected_dates?.length || 0
											]
										})]
									})
								}, range.label);
							})
						}),
						outageRanges.map((range) => {
							const rows = range.categories?.[activeOutageCategory] || [];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex align-items-center justify-content-between mb-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h6", {
										className: "fw-bold text-dark mb-0",
										children: range.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "small text-muted",
										children: [rows.length, " rows"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "table-responsive border rounded-3",
									style: {
										maxHeight: "38vh",
										overflow: "auto"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "table table-sm table-hover align-middle mb-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
											style: {
												position: "sticky",
												top: 0,
												zIndex: 1
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Date" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Element" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Type" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Utility Type" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "State" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "text-end",
													children: "MW"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Station" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Outage" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Restoration" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Reason" })
											] })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.date }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "fw-bold",
												children: row.element_name || "-"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.type || "-" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.utility_type || "-" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.state_name || "-" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-end font-monospace",
												children: formatMw(row.installed_capacity)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.generating_station || "-" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: [row.outage_date, row.outage_time].filter(Boolean).join(" ") || "-" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: [row.expected_revival_date || row.revival_date, row.expected_revival_time || row.revival_time].filter(Boolean).join(" ") || "-" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.reason || "-" })
										] }, `${range.label}-${row.date}-${row.element_name}-${index}`)), !rows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											colSpan: 10,
											className: "text-center text-muted fw-semibold py-4",
											children: "No rows in this category for this range."
										}) })] })]
									})
								})]
							}, `${range.label}-${activeOutageCategory}`);
						})
					]
				})]
			})
		})
	})] });
}
export { MISReport as default };
