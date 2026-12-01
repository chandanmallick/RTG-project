import { A as Check, Jn as __toESM, N as BrainCircuit, Un as require_react, g as RefreshCw, k as ChevronDown, l as X, m as Search, n as AppShell, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
import { n as Bar, t as BarChart } from "./BarChart-Anm3OPvM.js";
import { i as Legend, r as CartesianGrid, t as YAxis } from "./YAxis-Ba2J415H.js";
import { i as Cell } from "./tooltipContext-D7ak57jE.js";
import { i as Pie, t as PieChart } from "./PieChart-DEmNVXX4.js";
import { $ as Tooltip, In as ResponsiveContainer, l as XAxis } from "./CartesianChart-uV0Y__RL.js";
import { t as ChevronUp } from "./chevron-up-DHu1765T.js";
import { t as Copy } from "./copy-W7Ke-NNm.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as Pencil } from "./pencil-nnv66wfG.js";
import { t as Plus } from "./plus-76vJzxh6.js";
import { t as Trash2 } from "./trash-2-woUC0FPC.js";
import { t as CalendarInput } from "./CalendarInput-CYi6MMXB.js";
import { t as API } from "./api-vfkz3Qb2.js";
// src/pages/OutageAnalysis.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var COLORS = [
	"#03624C",
	"#2563EB",
	"#F97316",
	"#7C3AED",
	"#16A34A",
	"#DC2626",
	"#0891B2",
	"#64748B"
];
var CATEGORY_STORAGE_KEY = "outage_analysis_custom_categories_v1";
var EXCLUDED_OUTAGE_TYPES_STORAGE_KEY = "outage_analysis_excluded_outage_types_v1";
var OLD_DEFAULT_EXCLUDED_OUTAGE_TYPES = [
	"Network Reconfiguration",
	"Power Assistance",
	"Bus Section"
];
var DEFAULT_EXCLUDED_OUTAGE_TYPES = [];
var ELEMENT_TYPES = [
	["AC_TRANSMISSION_LINE_CIRCUIT", "Transmission Line"],
	["TRANSFORMER", "Transformer"],
	["BUS_REACTOR", "Bus Reactor"],
	["LINE_REACTOR", "Line Reactor"],
	["BUS", "Bus"],
	["BAY", "Bay"],
	["GENERATING_UNIT", "Generating Unit"],
	["AUTO_RECLOSER", "Auto Recloser"],
	["HVDC_POLE", "HVDC Pole"],
	["STATCOM", "STATCOM"]
];
var todayIso = () => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
var addDays = (dateStr, days) => {
	const dt = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
	dt.setDate(dt.getDate() + days);
	return dt.toISOString().slice(0, 10);
};
var formatNumber = (value) => Number(value || 0).toLocaleString("en-IN");
var formatHours = (value) => {
	const num = Number(value);
	if (!Number.isFinite(num)) return "-";
	if (num < 24) return `${num.toFixed(1)} hr`;
	return `${Math.floor(num / 24)}d ${(num % 24).toFixed(1)}h`;
};
var normalizeKey = (value) => String(value || "").trim().toUpperCase().replace(/[_-]+/g, " ").replace(/\s+/g, " ");
var searchTokens = (value) => normalizeKey(value).split(" ").map((item) => item.trim()).filter((item) => item.length > 1);
var looseTextMatch = (text, query) => {
	const normalizedText = normalizeKey(text);
	const tokens = searchTokens(query);
	if (!tokens.length) return true;
	return tokens.every((token) => normalizedText.includes(token));
};
var sameSet = (left = [], right = []) => left.length === right.length && left.every((item) => right.some((other) => normalizeKey(other) === normalizeKey(item)));
var parseTableTime = (value) => {
	if (!value) return null;
	const parsed = new Date(String(value).replace(" ", "T"));
	return Number.isNaN(parsed.getTime()) ? null : parsed.getTime();
};
var escapeHtml = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
var emptyResult = {
	summary: {},
	category_summary: [],
	entity_summary: [],
	outage_type_summary: [],
	duration_summary: [],
	requesting_entity_summary: [],
	keyword_summary: [],
	filter_options: {},
	source_summary: {},
	rows: []
};
function Metric({ label, value, subtext }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: styles.metric,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: styles.metricLabel,
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: styles.metricValue,
				children: value
			}),
			subtext && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: styles.metricSubtext,
				children: subtext
			})
		]
	});
}
function MultiSelectFilter({ title, options = [], selected = [], onChange, loading = false, tall = false }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [searchText, setSearchText] = (0, import_react.useState)("");
	const selectedSet = new Set(selected);
	const normalizedOptions = options.map((item) => {
		if (typeof item === "string") return {
			value: item,
			label: item
		};
		return {
			value: item.value || item.name || item.label,
			label: item.label || item.name || item.value
		};
	}).filter((item) => item.value && item.label);
	const visibleOptions = normalizedOptions.filter((item) => `${item.label} ${item.value}`.toUpperCase().includes(searchText.trim().toUpperCase()));
	const selectedLabels = selected.map((value) => normalizedOptions.find((item) => item.value === value)?.label || value);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: styles.filterBlock,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: styles.filterTitle,
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				style: styles.multiButton,
				onClick: () => setOpen((value) => !value),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					style: styles.chipRow,
					children: [
						!selected.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							style: styles.placeholderChip,
							children: "All"
						}),
						selectedLabels.slice(0, 2).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							style: styles.valueChip,
							children: item
						}, item)),
						selected.length > 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							style: styles.moreChip,
							children: ["+", selected.length - 2]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
					size: 16,
					style: {
						transform: open ? "rotate(180deg)" : "none",
						transition: "transform .2s"
					}
				})]
			}),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					...styles.dropdownPanel,
					...tall ? styles.dropdownPanelTall : {}
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: styles.dropdownSearch,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 15 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: searchText,
							onChange: (event) => setSearchText(event.target.value),
							placeholder: "Search",
							style: styles.dropdownSearchInput
						})]
					}),
					loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: styles.optionNote,
						children: "Loading..."
					}),
					!loading && !visibleOptions.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: styles.optionNote,
						children: "No options"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: styles.optionGrid,
						children: visibleOptions.map(({ value, label }) => {
							const checked = selectedSet.has(value);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								style: {
									...styles.optionButton,
									...checked ? styles.optionButtonActive : {}
								},
								onClick: () => {
									onChange(checked ? selected.filter((selectedItem) => selectedItem !== value) : [...selected, value]);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									style: styles.optionCheck,
									children: checked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 13 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
							}, value);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: styles.filterFooter,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: loading ? "Loading..." : `${selected.length} selected` }), selected.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					style: styles.clearButton,
					onClick: () => onChange([]),
					children: "Clear"
				})]
			})
		]
	});
}
function SummaryList({ title, rows = [], valueKey = "count", showDuration = false }) {
	const max = Math.max(1, ...rows.map((row) => Number(row[valueKey] || 0)));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: styles.panel,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: styles.panelTitle,
				children: title
			}),
			showDuration && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: styles.rankColumnsHeader,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Name" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Count" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total period" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total S/D hours" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: styles.rankList,
				children: rows.slice(0, 8).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: styles.rankItem,
					children: [showDuration ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: styles.rankColumns,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								title: row.name,
								children: row.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatNumber(row[valueKey]) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatHours(row.total_duration_hours) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: Number(row.total_duration_hours || 0).toLocaleString("en-IN", {
								minimumFractionDigits: 2,
								maximumFractionDigits: 2
							}) })
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: styles.rankTop,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatNumber(row[valueKey]) })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: styles.track,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
							...styles.fill,
							width: `${Number(row[valueKey] || 0) / max * 100}%`
						} })
					})]
				}, row.name))
			})
		]
	});
}
function OutageAnalysis() {
	const [startDate, setStartDate] = (0, import_react.useState)(addDays(todayIso(), -30));
	const [endDate, setEndDate] = (0, import_react.useState)(todayIso());
	const [reasonQuery, setReasonQuery] = (0, import_react.useState)("");
	const [elementTypes, setElementTypes] = (0, import_react.useState)([]);
	const [elementOptions, setElementOptions] = (0, import_react.useState)([]);
	const [elementNames, setElementNames] = (0, import_react.useState)([]);
	const [elementLoading, setElementLoading] = (0, import_react.useState)(false);
	const [outageTypes, setOutageTypes] = (0, import_react.useState)([]);
	const [requestingEntities, setRequestingEntities] = (0, import_react.useState)([]);
	const [owners, setOwners] = (0, import_react.useState)([]);
	const [tableMode, setTableMode] = (0, import_react.useState)("filtered");
	const [tableSort, setTableSort] = (0, import_react.useState)({
		key: "outage_time",
		direction: "desc"
	});
	const [tableColumnFilters, setTableColumnFilters] = (0, import_react.useState)({});
	const [selectedCategories, setSelectedCategories] = (0, import_react.useState)([]);
	const [categoriesOpen, setCategoriesOpen] = (0, import_react.useState)(false);
	const [excludedOutageTypes, setExcludedOutageTypes] = (0, import_react.useState)(() => {
		try {
			const parsed = JSON.parse(localStorage.getItem(EXCLUDED_OUTAGE_TYPES_STORAGE_KEY) || "null");
			if (!Array.isArray(parsed)) return DEFAULT_EXCLUDED_OUTAGE_TYPES;
			return sameSet(parsed, OLD_DEFAULT_EXCLUDED_OUTAGE_TYPES) ? DEFAULT_EXCLUDED_OUTAGE_TYPES : parsed;
		} catch {
			return DEFAULT_EXCLUDED_OUTAGE_TYPES;
		}
	});
	const [excludedTypeInput, setExcludedTypeInput] = (0, import_react.useState)("");
	const [result, setResult] = (0, import_react.useState)(emptyResult);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [exportMessage, setExportMessage] = (0, import_react.useState)("");
	const [categoryName, setCategoryName] = (0, import_react.useState)("");
	const [categoryKeywords, setCategoryKeywords] = (0, import_react.useState)("");
	const [editingCategoryId, setEditingCategoryId] = (0, import_react.useState)("");
	const [customCategories, setCustomCategories] = (0, import_react.useState)(() => {
		try {
			const parsed = JSON.parse(localStorage.getItem(CATEGORY_STORAGE_KEY) || "[]");
			return Array.isArray(parsed) ? parsed : [];
		} catch {
			return [];
		}
	});
	const fetchAnalysis = async () => {
		setLoading(true);
		setError("");
		try {
			const data = await API.getMisOutageAnalysis({
				start_date: `${startDate} 00:00`,
				end_date: `${endDate} 23:59`,
				element_names: [],
				entity_names: [],
				outage_types: [],
				excluded_outage_types: excludedOutageTypes,
				requesting_entities: [],
				owners: [],
				reason_query: ""
			});
			if (!data?.success) throw new Error(data?.message || "Unable to fetch outage analysis.");
			setResult({
				...emptyResult,
				...data
			});
		} catch (err) {
			setError(err.message || "Unable to fetch outage analysis.");
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		fetchAnalysis();
	}, []);
	(0, import_react.useEffect)(() => {
		const fetchElements = async () => {
			setElementLoading(true);
			try {
				const requestedTypes = elementTypes.length ? elementTypes : [""];
				const responses = await Promise.all(requestedTypes.map((type) => API.getMisElementNames(type)));
				const failed = responses.find((data) => !data?.success);
				if (failed) throw new Error(failed?.message || "Unable to fetch element master.");
				const merged = /* @__PURE__ */ new Map();
				responses.forEach((data) => {
					(data.elements || []).forEach((item) => {
						const name = item.name || "";
						if (name) merged.set(name.toUpperCase(), item);
					});
				});
				setElementOptions(Array.from(merged.values()).sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""))));
				setElementNames([]);
			} catch (err) {
				setElementOptions([]);
				setElementNames([]);
			} finally {
				setElementLoading(false);
			}
		};
		fetchElements();
	}, [elementTypes]);
	(0, import_react.useEffect)(() => {
		localStorage.setItem(CATEGORY_STORAGE_KEY, JSON.stringify(customCategories));
	}, [customCategories]);
	(0, import_react.useEffect)(() => {
		localStorage.setItem(EXCLUDED_OUTAGE_TYPES_STORAGE_KEY, JSON.stringify(excludedOutageTypes));
	}, [excludedOutageTypes]);
	const addExcludedOutageType = () => {
		const value = excludedTypeInput.trim();
		if (!value) return;
		setExcludedOutageTypes((current) => {
			if (current.some((item) => normalizeKey(item) === normalizeKey(value))) return current;
			return [...current, value].sort((a, b) => a.localeCompare(b));
		});
		setExcludedTypeInput("");
	};
	const removeExcludedOutageType = (value) => {
		setExcludedOutageTypes((current) => current.filter((item) => normalizeKey(item) !== normalizeKey(value)));
	};
	const resetExcludedOutageTypes = () => {
		setExcludedOutageTypes(DEFAULT_EXCLUDED_OUTAGE_TYPES);
		setExcludedTypeInput("");
	};
	const addCustomCategory = () => {
		const name = categoryName.trim();
		const keywords = categoryKeywords.split(/[,;\n]+/).map((item) => item.trim()).filter(Boolean);
		if (!name || !keywords.length) return;
		if (editingCategoryId) {
			setCustomCategories((current) => current.map((item) => item.id === editingCategoryId ? {
				...item,
				name,
				keywords
			} : item));
			setEditingCategoryId("");
		} else setCustomCategories((current) => [...current, {
			id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
			name,
			keywords
		}]);
		setCategoryName("");
		setCategoryKeywords("");
	};
	const removeCustomCategory = (id) => {
		setCustomCategories((current) => current.filter((item) => item.id !== id));
		if (editingCategoryId === id) {
			setEditingCategoryId("");
			setCategoryName("");
			setCategoryKeywords("");
		}
	};
	const editCustomCategory = (category) => {
		setEditingCategoryId(category.id);
		setCategoryName(category.name);
		setCategoryKeywords(category.keywords.join(", "));
	};
	const cancelCategoryEdit = () => {
		setEditingCategoryId("");
		setCategoryName("");
		setCategoryKeywords("");
	};
	const getCustomCategory = (row) => {
		const text = `${row.reason || ""} ${row.outage_type || ""} ${row.element_name || ""}`.toUpperCase();
		return customCategories.find((category) => category.keywords.some((keyword) => text.includes(String(keyword || "").toUpperCase())))?.name || "Uncategorized";
	};
	const applyPageFilters = (rows) => {
		const selectedElementTokens = elementNames.map((item) => searchTokens(item));
		const outageTypeSet = new Set(outageTypes.map((item) => item.toUpperCase()));
		const requestingSet = new Set(requestingEntities.map((item) => item.toUpperCase()));
		const ownerSet = new Set(owners.map((item) => item.toUpperCase()));
		const categorySet = new Set(selectedCategories.map((item) => item.toUpperCase()));
		const query = reasonQuery.trim().toUpperCase();
		return rows.filter((row) => {
			if (selectedElementTokens.length) {
				const rowElement = `${row.element_name || ""} ${row.source || ""}`;
				if (!selectedElementTokens.some((tokens) => tokens.every((token) => normalizeKey(rowElement).includes(token)))) return false;
			}
			if (elementTypes.length && !elementTypes.some((type) => normalizeKey(row.entity_name) === normalizeKey(type))) return false;
			if (categorySet.size && !categorySet.has(String(row.custom_category || "").toUpperCase())) return false;
			if (outageTypeSet.size && !outageTypeSet.has(String(row.outage_type || "").toUpperCase())) return false;
			if (requestingSet.size && !requestingSet.has(String(row.requesting_entity || "").toUpperCase())) return false;
			if (ownerSet.size) {
				if (!String(row.owner || "").split(",").map((item) => item.trim().toUpperCase()).some((item) => ownerSet.has(item))) return false;
			}
			if (query) {
				if (!looseTextMatch(`${row.element_name || ""} ${row.entity_name || ""} ${row.outage_type || ""} ${row.reason || ""} ${row.owner || ""} ${row.custom_category || ""} ${row.source || ""}`.toUpperCase(), query)) return false;
			}
			return true;
		});
	};
	const customRows = (0, import_react.useMemo)(() => (result.rows || []).map((row) => ({
		...row,
		custom_category: getCustomCategory(row)
	})), [result.rows, customCategories]);
	const filteredRows = (0, import_react.useMemo)(() => applyPageFilters(customRows), [
		customRows,
		elementTypes,
		elementNames,
		outageTypes,
		requestingEntities,
		owners,
		selectedCategories,
		reasonQuery
	]);
	const categoryFilterOptions = (0, import_react.useMemo)(() => {
		const values = /* @__PURE__ */ new Set();
		customRows.forEach((row) => values.add(row.custom_category || "Uncategorized"));
		customCategories.forEach((category) => values.add(category.name));
		values.add("Uncategorized");
		return Array.from(values).filter(Boolean).sort();
	}, [customRows, customCategories]);
	const displaySummary = (0, import_react.useMemo)(() => {
		const durations = filteredRows.map((row) => Number(row.duration_hours || 0));
		const totalDuration = durations.reduce((sum, value) => sum + value, 0);
		return {
			events: filteredRows.length,
			open: filteredRows.filter((row) => row.status === "Open").length,
			closed: filteredRows.filter((row) => row.status === "Closed").length,
			avg_duration_hours: durations.length ? totalDuration / durations.length : null,
			max_duration_hours: durations.length ? Math.max(...durations) : null,
			total_duration_hours: totalDuration
		};
	}, [filteredRows]);
	const customCategorySummary = (0, import_react.useMemo)(() => {
		const summary = /* @__PURE__ */ new Map();
		filteredRows.forEach((row) => {
			const item = summary.get(row.custom_category) || {
				name: row.custom_category,
				count: 0,
				open_count: 0,
				total_duration_hours: 0
			};
			item.count += 1;
			item.open_count += row.status === "Open" ? 1 : 0;
			item.total_duration_hours += Number(row.duration_hours || 0);
			summary.set(row.custom_category, item);
		});
		return Array.from(summary.values()).sort((a, b) => b.count - a.count);
	}, [filteredRows]);
	const durationSummary = (0, import_react.useMemo)(() => {
		const summary = /* @__PURE__ */ new Map();
		filteredRows.forEach((row) => {
			const name = row.duration_bucket || "Unknown";
			summary.set(name, {
				name,
				count: (summary.get(name)?.count || 0) + 1
			});
		});
		return Array.from(summary.values());
	}, [filteredRows]);
	const outageTypeSummary = (0, import_react.useMemo)(() => {
		const summary = /* @__PURE__ */ new Map();
		filteredRows.forEach((row) => {
			const name = row.outage_type || "Unspecified";
			summary.set(name, {
				name,
				count: (summary.get(name)?.count || 0) + 1
			});
		});
		return Array.from(summary.values()).sort((a, b) => b.count - a.count);
	}, [filteredRows]);
	const requestingSummary = (0, import_react.useMemo)(() => {
		const summary = /* @__PURE__ */ new Map();
		filteredRows.forEach((row) => {
			const name = row.requesting_entity || "Unspecified";
			const item = summary.get(name) || {
				name,
				count: 0,
				total_duration_hours: 0
			};
			item.count += 1;
			item.total_duration_hours += Number(row.duration_hours || 0);
			summary.set(name, item);
		});
		return Array.from(summary.values()).sort((a, b) => b.count - a.count);
	}, [filteredRows]);
	const chartRows = (0, import_react.useMemo)(() => customCategorySummary.slice(0, 8).map((row) => ({
		name: row.name,
		count: row.count,
		open: row.open_count,
		avg: row.count ? row.total_duration_hours / row.count : 0
	})), [customCategorySummary]);
	const elementCategoryChartRows = (0, import_react.useMemo)(() => {
		const topCategories = customCategorySummary.slice(0, 5).map((row) => row.name);
		const elementMap = /* @__PURE__ */ new Map();
		filteredRows.forEach((row) => {
			const element = row.element_name || "Unspecified";
			const item = elementMap.get(element) || {
				name: element,
				total: 0
			};
			item.total += 1;
			if (topCategories.includes(row.custom_category)) item[row.custom_category] = (item[row.custom_category] || 0) + 1;
			else item.Other = (item.Other || 0) + 1;
			elementMap.set(element, item);
		});
		return Array.from(elementMap.values()).sort((a, b) => b.total - a.total).slice(0, 10).map((item) => ({
			...item,
			name: item.name.length > 34 ? `${item.name.slice(0, 31)}...` : item.name
		}));
	}, [filteredRows, customCategorySummary]);
	const elementCategoryKeys = (0, import_react.useMemo)(() => {
		const keys = customCategorySummary.slice(0, 5).map((row) => row.name);
		if (elementCategoryChartRows.some((row) => row.Other)) keys.push("Other");
		return keys;
	}, [customCategorySummary, elementCategoryChartRows]);
	const detailRows = customRows;
	const tableRows = tableMode === "all" ? customRows : filteredRows;
	const tableColumns = [
		{
			key: "source",
			label: "Source"
		},
		{
			key: "custom_category",
			label: "Category"
		},
		{
			key: "element_name",
			label: "Element"
		},
		{
			key: "entity_name",
			label: "Entity"
		},
		{
			key: "outage_type",
			label: "Outage Type"
		},
		{
			key: "outage_time",
			label: "Outage Time"
		},
		{
			key: "revived_time",
			label: "Revived Time"
		},
		{
			key: "duration_hours",
			label: "Duration"
		},
		{
			key: "reason",
			label: "Reason"
		}
	];
	const tableTextValue = (row, key) => {
		if (key === "duration_hours") return row.duration_label || row.duration_hours || "";
		if (key === "revived_time") return row.revived_time || "Open";
		return row[key] || "";
	};
	const columnFilteredTableRows = (0, import_react.useMemo)(() => {
		const activeFilters = Object.entries(tableColumnFilters).map(([key, value]) => [key, String(value || "").trim()]).filter(([, value]) => value);
		if (!activeFilters.length) return tableRows;
		return tableRows.filter((row) => activeFilters.every(([key, value]) => looseTextMatch(tableTextValue(row, key), value)));
	}, [tableRows, tableColumnFilters]);
	const sourceSummaryText = (0, import_react.useMemo)(() => {
		const summary = result.source_summary || {};
		const parts = [];
		if (summary.crms_rows !== void 0) parts.push(`CRMS ${formatNumber(summary.crms_rows)}`);
		if (summary.old_logbook_rows !== void 0) parts.push(`Old Logbook ${formatNumber(summary.old_logbook_rows)}`);
		return parts.join(" | ");
	}, [result.source_summary]);
	const sortedTableRows = (0, import_react.useMemo)(() => {
		const direction = tableSort.direction === "asc" ? 1 : -1;
		const valueFor = (row) => {
			if (tableSort.key === "duration_hours") return Number(row.duration_hours || 0);
			if (tableSort.key === "outage_time" || tableSort.key === "revived_time") return parseTableTime(row[tableSort.key]);
			return String(row[tableSort.key] || "").toUpperCase();
		};
		return [...columnFilteredTableRows].sort((a, b) => {
			const aValue = valueFor(a);
			const bValue = valueFor(b);
			if (aValue === null && bValue === null) return 0;
			if (aValue === null) return 1;
			if (bValue === null) return -1;
			if (typeof aValue === "number" && typeof bValue === "number") return (aValue - bValue) * direction;
			return String(aValue).localeCompare(String(bValue), "en", {
				numeric: true,
				sensitivity: "base"
			}) * direction;
		});
	}, [columnFilteredTableRows, tableSort]);
	const changeTableSort = (key) => {
		setTableSort((current) => ({
			key,
			direction: current.key === key && current.direction === "asc" ? "desc" : "asc"
		}));
	};
	const sortIndicator = (key) => {
		if (tableSort.key !== key) return "";
		return tableSort.direction === "asc" ? " ↑" : " ↓";
	};
	const reportSummaryRows = (rows) => [[
		"Name",
		"Outage Count",
		"Total S/D Hours",
		"Total S/D Period"
	], ...rows.map((row) => [
		row.name,
		row.count,
		Number(row.total_duration_hours || 0).toFixed(2),
		formatHours(row.total_duration_hours)
	])];
	const downloadExcelReport = () => {
		const detailData = [tableColumns.map((column) => column.label), ...sortedTableRows.map((row) => tableColumns.map((column) => tableTextValue(row, column.key)))];
		const tableHtml = (title, rows) => `
      <h2>${escapeHtml(title)}</h2>
      <table border="1" cellspacing="0" cellpadding="5">
        ${rows.map((row, rowIndex) => `
          <tr>${row.map((cell) => rowIndex === 0 ? `<th style="background:#EAF2FF;color:#0B55B8;font-weight:bold">${escapeHtml(cell)}</th>` : `<td>${escapeHtml(cell)}</td>`).join("")}</tr>
        `).join("")}
      </table>
      <br />
    `;
		const html = `
      <html>
        <head><meta charset="utf-8" /></head>
        <body>
          <h1>Outage Analysis Report</h1>
          <p>Period: ${escapeHtml(startDate)} to ${escapeHtml(endDate)}</p>
          ${tableHtml("Top Custom Categories", reportSummaryRows(customCategorySummary))}
          ${tableHtml("Top Requesting Entities", reportSummaryRows(requestingSummary))}
          ${tableHtml("Outage Detail", detailData)}
        </body>
      </html>
    `;
		const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `Outage_Analysis_${startDate}_to_${endDate}.xls`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
		setExportMessage("Excel report downloaded.");
	};
	const copyReportTable = async () => {
		const toTsv = (title, rows) => [title, ...rows.map((row) => row.map((cell) => String(cell ?? "").replace(/\t|\r?\n/g, " ")).join("	"))].join("\n");
		const detailData = [tableColumns.map((column) => column.label), ...sortedTableRows.map((row) => tableColumns.map((column) => tableTextValue(row, column.key)))];
		const text = [
			`Outage Analysis Report (${startDate} to ${endDate})`,
			toTsv("Top Custom Categories", reportSummaryRows(customCategorySummary)),
			toTsv("Top Requesting Entities", reportSummaryRows(requestingSummary)),
			toTsv("Outage Detail", detailData)
		].join("\n\n");
		try {
			await navigator.clipboard.writeText(text);
		} catch {
			const textarea = document.createElement("textarea");
			textarea.value = text;
			textarea.style.position = "fixed";
			textarea.style.opacity = "0";
			document.body.appendChild(textarea);
			textarea.select();
			document.execCommand("copy");
			document.body.removeChild(textarea);
		}
		setExportMessage("Filtered report copied as a table.");
	};
	const options = result.filter_options || {};
	const rowElementOptions = (0, import_react.useMemo)(() => {
		const merged = /* @__PURE__ */ new Map();
		customRows.forEach((row) => {
			if (elementTypes.length && !elementTypes.some((type) => normalizeKey(row.entity_name) === normalizeKey(type))) return;
			const name = row.element_name || "";
			if (name) merged.set(name.toUpperCase(), { name });
		});
		return Array.from(merged.values()).sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
	}, [customRows, elementTypes]);
	const effectiveElementOptions = (0, import_react.useMemo)(() => {
		const merged = /* @__PURE__ */ new Map();
		[...elementOptions, ...rowElementOptions].forEach((item) => {
			const name = item.name || item.label || item.value || "";
			if (name) merged.set(String(name).toUpperCase(), {
				...item,
				name
			});
		});
		return Array.from(merged.values()).sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
	}, [elementOptions, rowElementOptions]);
	const reasonSuggestions = (0, import_react.useMemo)(() => {
		const values = /* @__PURE__ */ new Set();
		customCategories.forEach((category) => category.keywords.forEach((keyword) => values.add(keyword)));
		(result.keyword_summary || []).forEach((item) => values.add(item.keyword));
		(result.rows || []).forEach((row) => {
			if (row.reason) values.add(row.reason);
			if (row.element_name) values.add(row.element_name);
		});
		effectiveElementOptions.forEach((item) => values.add(item.name || item.label || item.value));
		return Array.from(values).filter(Boolean);
	}, [
		customCategories,
		result.keyword_summary,
		result.rows,
		effectiveElementOptions
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: styles.page,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: styles.header,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: styles.eyebrow,
					children: "CRMS Transmission Outage History"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					style: styles.title,
					children: "S/D Reason and Time Analysis"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					style: {
						...styles.primaryButton,
						background: "#0057B8"
					},
					onClick: () => window.location.assign("/outage-analysis/ml-training"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { size: 17 }), " ML Training Centre"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: styles.toolbar,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					style: {
						...styles.inputLabel,
						minWidth: 280
					},
					children: ["Date range", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
						mode: "range",
						value: startDate,
						endValue: endDate,
						onRangeChange: (start, end) => {
							setStartDate(start);
							setEndDate(end);
						},
						style: styles.input,
						placeholder: "Select date range"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					style: {
						...styles.inputLabel,
						flex: 1,
						minWidth: 260
					},
					children: ["Reason or element search", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: styles.searchBox,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 17 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								list: "outage-reason-suggestions",
								value: reasonQuery,
								onChange: (event) => setReasonQuery(event.target.value),
								placeholder: "400KV, Darbhanga, fire, SF6, voltage regulation...",
								style: styles.searchInput
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
								id: "outage-reason-suggestions",
								children: reasonSuggestions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: item }, item))
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: styles.filters,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
						title: "Element type",
						options: ELEMENT_TYPES.map(([value, label]) => ({
							value,
							label
						})),
						selected: elementTypes,
						onChange: setElementTypes
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
						title: "Element names",
						options: effectiveElementOptions,
						selected: elementNames,
						onChange: setElementNames,
						loading: elementLoading,
						tall: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
						title: "Outage type",
						options: options.outage_types || [],
						selected: outageTypes,
						onChange: setOutageTypes
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
						title: "Requesting entity",
						options: options.requesting_entities || [],
						selected: requestingEntities,
						onChange: setRequestingEntities
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
						title: "Owner",
						options: options.owners || [],
						selected: owners,
						onChange: setOwners
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: styles.categoryFilterRow,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
					title: "Reason category",
					options: categoryFilterOptions,
					selected: selectedCategories,
					onChange: setSelectedCategories
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: styles.exceptionPanel,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: styles.exceptionHeader,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: styles.filterTitle,
							children: "Outage type exceptions"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: styles.exceptionHint,
							children: "Rows with these outage types are excluded while fetching CRMS outage analysis."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							style: styles.clearButton,
							onClick: resetExcludedOutageTypes,
							children: "Reset defaults"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: styles.exceptionEditor,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: styles.searchBox,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 15 }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									list: "outage-type-exception-options",
									value: excludedTypeInput,
									onChange: (event) => setExcludedTypeInput(event.target.value),
									onKeyDown: (event) => {
										if (event.key === "Enter") {
											event.preventDefault();
											addExcludedOutageType();
										}
									},
									placeholder: "Add outage type exception",
									style: styles.searchInput
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
									id: "outage-type-exception-options",
									children: (options.outage_types || []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: item }, item))
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							style: styles.compactSecondaryButton,
							onClick: addExcludedOutageType,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 15 }), "Add"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: styles.exceptionChipRow,
						children: [excludedOutageTypes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							style: styles.exceptionChip,
							children: [item, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								style: styles.chipRemoveButton,
								onClick: () => removeExcludedOutageType(item),
								"aria-label": `Remove ${item}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 12 })
							})]
						}, item)), !excludedOutageTypes.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							style: styles.exceptionHint,
							children: "No outage types are excluded."
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: styles.filterActions,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					style: styles.primaryButton,
					onClick: fetchAnalysis,
					disabled: loading,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 18 }), loading ? "Analysing" : "Analyse"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: styles.filterSummary,
					children: "Date range is fetched from CRMS; element type, elements, outage type, requesting entity, owner, and search filter the analytics locally."
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: styles.error,
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: styles.metrics,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Filtered S/D",
						value: formatNumber(displaySummary.events),
						subtext: `${formatNumber(detailRows.length)} fetched rows`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Open S/D",
						value: formatNumber(displaySummary.open),
						subtext: `${formatNumber(displaySummary.closed)} closed`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Average Duration",
						value: formatHours(displaySummary.avg_duration_hours),
						subtext: "open rows counted till now"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Maximum Duration",
						value: formatHours(displaySummary.max_duration_hours),
						subtext: `${formatHours(displaySummary.total_duration_hours)} total`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: styles.grid,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: styles.widePanel,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: styles.panelTitle,
						children: "Custom Category Split"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: { height: 300 },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
								data: chartRows,
								margin: {
									top: 12,
									right: 18,
									left: 0,
									bottom: 52
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										strokeDasharray: "3 3",
										vertical: false,
										stroke: "#dbe3eb"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "name",
										tick: { fontSize: 11 },
										angle: -28,
										textAnchor: "end",
										interval: 0,
										height: 78
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, { tick: { fontSize: 11 } }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
										dataKey: "count",
										name: "S/D count",
										radius: [
											6,
											6,
											0,
											0
										],
										children: chartRows.map((_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: COLORS[index % COLORS.length] }, index))
									})
								]
							})
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: styles.panel,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: styles.panelTitle,
						children: "Duration Mix"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: { height: 300 },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
								data: durationSummary,
								dataKey: "count",
								nameKey: "name",
								outerRadius: 105,
								innerRadius: 54,
								paddingAngle: 2,
								children: durationSummary.map((_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: COLORS[index % COLORS.length] }, index))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {})] })
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: styles.extraCharts,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: styles.widePanel,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: styles.chartHeader,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: styles.panelTitle,
							children: "Element Outage by Reason Category"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: styles.panelSubtext,
							children: "Top elements split by your custom keyword categories."
						})] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: { height: 330 },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
								data: elementCategoryChartRows,
								layout: "vertical",
								margin: {
									top: 12,
									right: 24,
									left: 90,
									bottom: 12
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										strokeDasharray: "3 3",
										horizontal: false,
										stroke: "#dbe3eb"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										type: "number",
										tick: { fontSize: 11 }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										type: "category",
										dataKey: "name",
										tick: { fontSize: 11 },
										width: 150
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {}),
									elementCategoryKeys.map((key, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
										dataKey: key,
										stackId: "category",
										fill: COLORS[index % COLORS.length],
										radius: index === elementCategoryKeys.length - 1 ? [
											0,
											6,
											6,
											0
										] : 0
									}, key))
								]
							})
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: styles.categoryPanel,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						style: styles.categoryToggle,
						onClick: () => setCategoriesOpen((value) => !value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							style: styles.panelTitle,
							children: "Custom Keyword Categories"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							style: styles.categoryCount,
							children: [customCategories.length, " category rules"]
						})] }), categoriesOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 18 })]
					}),
					categoriesOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: styles.categoryEditor,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: categoryName,
									onChange: (event) => setCategoryName(event.target.value),
									placeholder: "Category",
									style: {
										...styles.input,
										minWidth: 150,
										height: 38
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: categoryKeywords,
									onChange: (event) => setCategoryKeywords(event.target.value),
									placeholder: "Keywords: SF6, hotspot, fire",
									style: {
										...styles.input,
										flex: 1,
										height: 38
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									style: styles.compactSecondaryButton,
									onClick: addCustomCategory,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 15 }), editingCategoryId ? "Save" : "Add"]
								}),
								editingCategoryId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									style: styles.compactNeutralButton,
									onClick: cancelCategoryEdit,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 15 }), "Cancel"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: styles.keywordHint,
							children: "Separate multiple keywords with comma, semicolon, or new line."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: styles.categoryList,
							children: [customCategories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: styles.categoryRule,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: styles.categoryText,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: category.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: category.keywords.join(", ") })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: styles.actionGroup,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										style: styles.editButton,
										onClick: () => editCustomCategory(category),
										title: "Edit category",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 15 })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										style: styles.iconButton,
										onClick: () => removeCustomCategory(category.id),
										title: "Remove category",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 15 })
									})]
								})]
							}, category.id)), !customCategories.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: styles.emptyText,
								children: "Add keyword rules to classify S/D reasons into your own categories."
							})]
						})
					] }),
					!categoriesOpen && customCategories.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: styles.categoryPreview,
						children: [customCategories.slice(0, 6).map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							style: styles.previewChip,
							children: category.name
						}, category.id)), customCategories.length > 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							style: styles.previewChip,
							children: ["+", customCategories.length - 6]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: styles.gridThree,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryList, {
						title: "Top Custom Categories",
						rows: customCategorySummary,
						showDuration: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryList, {
						title: "Top Outage Types",
						rows: outageTypeSummary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryList, {
						title: "Top Requesting Entities",
						rows: requestingSummary,
						showDuration: true
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: styles.tablePanel,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: styles.tableHeader,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: styles.panelTitle,
						children: "Outage Detail"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: styles.panelSubtext,
						children: "Filtered records with category, outage time, revival status, duration, and reason."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: styles.tableControls,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: styles.exportActions,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									style: styles.compactSecondaryButton,
									onClick: downloadExcelReport,
									disabled: !sortedTableRows.length,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 }), " Excel"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									style: styles.compactNeutralButton,
									onClick: copyReportTable,
									disabled: !sortedTableRows.length,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 15 }), " Copy table"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: tableMode,
								onChange: (event) => setTableMode(event.target.value),
								style: styles.tableSelect,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "filtered",
									children: "Show as per above filters"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: "Show all fetched data"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: styles.meta,
								children: [
									formatNumber(columnFilteredTableRows.length),
									" shown of ",
									formatNumber(tableRows.length),
									" table rows | ",
									formatNumber(detailRows.length),
									" fetched",
									sourceSummaryText ? ` | ${sourceSummaryText}` : "",
									result.generated_at ? ` | Generated ${result.generated_at}` : ""
								]
							}),
							exportMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: styles.exportMessage,
								children: exportMessage
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: styles.tableWrap,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "theme-table",
						style: styles.table,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: tableColumns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							style: styles.th,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: styles.thStack,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									style: styles.sortButton,
									onClick: () => changeTableSort(column.key),
									children: [column.label, sortIndicator(column.key)]
								})
							})
						}, column.key)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [sortedTableRows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							style: index % 2 ? styles.tableRowAlt : styles.tableRow,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: styles.td,
									title: row.source || "CRMS",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: styles.clampText,
										children: row.source || "CRMS"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: styles.td,
									title: row.custom_category,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: styles.badge,
										children: row.custom_category
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										...styles.td,
										...styles.elementCell
									},
									title: row.element_name,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: styles.clampText,
										children: row.element_name
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: styles.td,
									title: row.entity_name,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: styles.clampText,
										children: row.entity_name
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: styles.td,
									title: row.outage_type,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: styles.clampText,
										children: row.outage_type
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: styles.td,
									title: row.outage_time,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: styles.clampText,
										children: row.outage_time
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: styles.td,
									title: row.revived_time || "Open",
									children: row.revived_time ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: styles.clampText,
										children: row.revived_time
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: styles.openText,
										children: "Open"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										...styles.td,
										...styles.durationCell
									},
									children: row.duration_label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										...styles.td,
										...styles.reasonCell
									},
									title: row.reason,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: styles.clampText,
										children: row.reason
									})
								})
							]
						}, `${row.element_name}-${row.outage_time}-${index}`)), !sortedTableRows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							style: styles.emptyTableCell,
							colSpan: 9,
							children: "No outage rows match the selected filters."
						}) })] })]
					})
				})]
			})
		]
	}) });
}
var styles = {
	page: {
		display: "flex",
		flexDirection: "column",
		gap: 18,
		color: "#17202A"
	},
	header: {
		display: "flex",
		justifyContent: "space-between",
		gap: 16,
		alignItems: "center"
	},
	eyebrow: {
		fontSize: 12,
		fontWeight: 800,
		color: "#03624C",
		textTransform: "uppercase",
		letterSpacing: "0.08em"
	},
	title: {
		margin: "4px 0 0",
		fontSize: 30,
		lineHeight: 1.1,
		fontWeight: 800
	},
	primaryButton: {
		display: "inline-flex",
		alignItems: "center",
		gap: 8,
		border: 0,
		borderRadius: 8,
		background: "#03624C",
		color: "#fff",
		fontWeight: 800,
		padding: "12px 18px",
		cursor: "pointer",
		minWidth: 118,
		justifyContent: "center"
	},
	toolbar: {
		display: "flex",
		flexWrap: "wrap",
		gap: 12,
		background: "#fff",
		border: "1px solid #dfe7ef",
		borderRadius: 8,
		padding: 14,
		boxShadow: "0 8px 20px rgba(15,23,42,0.05)"
	},
	inputLabel: {
		display: "flex",
		flexDirection: "column",
		gap: 7,
		fontSize: 12,
		fontWeight: 800,
		color: "#52616f"
	},
	input: {
		height: 42,
		borderRadius: 8,
		border: "1px solid #cbd5e1",
		padding: "0 12px",
		fontWeight: 700,
		minWidth: 160
	},
	searchBox: {
		height: 42,
		display: "flex",
		alignItems: "center",
		gap: 8,
		borderRadius: 8,
		border: "1px solid #cbd5e1",
		padding: "0 12px",
		background: "#fff"
	},
	searchInput: {
		border: 0,
		outline: 0,
		flex: 1,
		fontWeight: 700,
		minWidth: 0
	},
	filters: {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
		gap: 12
	},
	categoryFilterRow: {
		display: "grid",
		gridTemplateColumns: "minmax(220px, 320px)",
		gap: 12
	},
	exceptionPanel: {
		display: "grid",
		gap: 10,
		background: "#fff",
		border: "1px solid #dfe7ef",
		borderRadius: 8,
		padding: 12
	},
	exceptionHeader: {
		display: "flex",
		alignItems: "start",
		justifyContent: "space-between",
		gap: 12
	},
	exceptionHint: {
		fontSize: 11,
		fontWeight: 800,
		color: "#64748b"
	},
	exceptionEditor: {
		display: "grid",
		gridTemplateColumns: "minmax(240px, 1fr) auto",
		gap: 8,
		alignItems: "center"
	},
	exceptionChipRow: {
		display: "flex",
		alignItems: "center",
		flexWrap: "wrap",
		gap: 7
	},
	exceptionChip: {
		display: "inline-flex",
		alignItems: "center",
		gap: 6,
		borderRadius: 999,
		background: "#fff7ed",
		border: "1px solid #fed7aa",
		color: "#9a3412",
		padding: "5px 8px",
		fontSize: 11,
		fontWeight: 900
	},
	chipRemoveButton: {
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		width: 18,
		height: 18,
		border: 0,
		borderRadius: 999,
		background: "#ffedd5",
		color: "#9a3412",
		cursor: "pointer",
		padding: 0
	},
	filterBlock: {
		position: "relative",
		background: "#fff",
		border: "1px solid #dfe7ef",
		borderRadius: 8,
		padding: 12
	},
	filterTitle: {
		fontSize: 12,
		fontWeight: 900,
		color: "#52616f",
		marginBottom: 9
	},
	select: {
		width: "100%",
		height: 40,
		borderRadius: 8,
		border: "1px solid #cbd5e1",
		background: "#fff",
		padding: "0 10px",
		fontSize: 13,
		fontWeight: 800,
		color: "#1f2937"
	},
	multiSelect: {
		width: "100%",
		height: 92,
		borderRadius: 8,
		border: "1px solid #cbd5e1",
		background: "#fff",
		padding: "7px 10px",
		fontSize: 12,
		fontWeight: 800,
		color: "#1f2937"
	},
	multiButton: {
		width: "100%",
		minHeight: 42,
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: 8,
		borderRadius: 10,
		border: "1px solid #cbd5e1",
		background: "#f8fafc",
		padding: "6px 10px",
		fontSize: 13,
		fontWeight: 800,
		color: "#1f2937",
		cursor: "pointer"
	},
	chipRow: {
		display: "flex",
		alignItems: "center",
		gap: 6,
		minWidth: 0,
		overflow: "hidden"
	},
	placeholderChip: {
		color: "#94a3b8",
		fontWeight: 800
	},
	valueChip: {
		maxWidth: 132,
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
		borderRadius: 8,
		background: "#03624C",
		color: "#fff",
		padding: "4px 8px",
		fontSize: 11,
		fontWeight: 900
	},
	moreChip: {
		borderRadius: 999,
		background: "#d9469f",
		color: "#fff",
		padding: "4px 8px",
		fontSize: 11,
		fontWeight: 900
	},
	dropdownPanel: {
		position: "absolute",
		zIndex: 30,
		top: 79,
		left: 12,
		right: 12,
		maxHeight: 280,
		overflow: "auto",
		display: "grid",
		gap: 8,
		background: "#fff",
		border: "1px solid #dbe5ee",
		borderRadius: 14,
		boxShadow: "0 18px 40px rgba(15,23,42,0.16)",
		padding: 12
	},
	dropdownPanelTall: { maxHeight: 380 },
	dropdownSearch: {
		height: 38,
		display: "flex",
		alignItems: "center",
		gap: 8,
		borderRadius: 10,
		border: "1px solid #e2e8f0",
		background: "#f8fafc",
		padding: "0 10px",
		color: "#64748b"
	},
	dropdownSearchInput: {
		border: 0,
		outline: 0,
		background: "transparent",
		minWidth: 0,
		flex: 1,
		fontSize: 12,
		fontWeight: 800,
		color: "#1f2937"
	},
	optionGrid: {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
		gap: 6
	},
	optionButton: {
		display: "grid",
		gridTemplateColumns: "18px minmax(0, 1fr)",
		alignItems: "center",
		gap: 8,
		width: "100%",
		border: "1px solid transparent",
		borderRadius: 9,
		background: "transparent",
		color: "#1f2937",
		padding: "7px 8px",
		textAlign: "left",
		fontSize: 12,
		fontWeight: 800,
		cursor: "pointer"
	},
	optionButtonActive: {
		background: "#e9f7f2",
		borderColor: "#b8e4d3",
		color: "#03624C"
	},
	optionCheck: {
		width: 15,
		height: 15,
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		borderRadius: 4,
		border: "1px solid #cbd5e1",
		color: "#03624C",
		background: "#fff"
	},
	optionNote: {
		padding: "9px 8px",
		fontSize: 12,
		fontWeight: 800,
		color: "#64748b"
	},
	filterFooter: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: 8,
		marginTop: 6,
		fontSize: 11,
		fontWeight: 800,
		color: "#64748b"
	},
	clearButton: {
		border: 0,
		background: "transparent",
		color: "#03624C",
		fontSize: 11,
		fontWeight: 900,
		cursor: "pointer",
		padding: 0
	},
	filterActions: {
		display: "flex",
		alignItems: "center",
		gap: 14,
		background: "#fff",
		border: "1px solid #dfe7ef",
		borderRadius: 8,
		padding: 12
	},
	filterSummary: {
		fontSize: 12,
		fontWeight: 800,
		color: "#64748b"
	},
	metrics: {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
		gap: 12
	},
	metric: {
		background: "#fff",
		border: "1px solid #dfe7ef",
		borderRadius: 8,
		padding: 16,
		minHeight: 108
	},
	metricLabel: {
		fontSize: 12,
		fontWeight: 900,
		color: "#5d6b78",
		textTransform: "uppercase"
	},
	metricValue: {
		marginTop: 10,
		fontSize: 28,
		fontWeight: 900,
		color: "#111827"
	},
	metricSubtext: {
		marginTop: 6,
		fontSize: 12,
		fontWeight: 700,
		color: "#64748b"
	},
	grid: {
		display: "grid",
		gridTemplateColumns: "minmax(0, 1.4fr) minmax(320px, 0.6fr)",
		gap: 12
	},
	extraCharts: {
		display: "grid",
		gridTemplateColumns: "minmax(0, 1fr)",
		gap: 12
	},
	widePanel: {
		background: "#fff",
		border: "1px solid #dfe7ef",
		borderRadius: 8,
		padding: 16,
		minWidth: 0
	},
	panel: {
		background: "#fff",
		border: "1px solid #dfe7ef",
		borderRadius: 8,
		padding: 16,
		minWidth: 0
	},
	panelTitle: {
		fontSize: 15,
		fontWeight: 900,
		color: "#17202A"
	},
	panelSubtext: {
		marginTop: 4,
		fontSize: 12,
		fontWeight: 700,
		color: "#64748b"
	},
	chartHeader: {
		display: "flex",
		alignItems: "start",
		justifyContent: "space-between",
		gap: 12,
		marginBottom: 8
	},
	categoryPanel: {
		background: "#fff",
		border: "1px solid #dfe7ef",
		borderRadius: 8,
		padding: 10
	},
	categoryToggle: {
		width: "100%",
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: 12,
		border: 0,
		background: "transparent",
		color: "#17202A",
		padding: "3px 2px",
		cursor: "pointer",
		textAlign: "left"
	},
	categoryCount: {
		marginLeft: 10,
		fontSize: 11,
		fontWeight: 900,
		color: "#64748b",
		background: "#f1f5f9",
		borderRadius: 999,
		padding: "4px 8px"
	},
	categoryEditor: {
		display: "flex",
		flexWrap: "wrap",
		gap: 8,
		alignItems: "end",
		marginTop: 10
	},
	secondaryButton: {
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		gap: 7,
		height: 42,
		border: "1px solid #03624C",
		borderRadius: 8,
		background: "#e9f7f2",
		color: "#03624C",
		fontWeight: 900,
		padding: "0 14px",
		cursor: "pointer"
	},
	neutralButton: {
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		gap: 7,
		height: 42,
		border: "1px solid #cbd5e1",
		borderRadius: 8,
		background: "#fff",
		color: "#475569",
		fontWeight: 900,
		padding: "0 14px",
		cursor: "pointer"
	},
	compactSecondaryButton: {
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		gap: 6,
		height: 38,
		border: "1px solid #03624C",
		borderRadius: 8,
		background: "#e9f7f2",
		color: "#03624C",
		fontWeight: 900,
		padding: "0 12px",
		cursor: "pointer"
	},
	compactNeutralButton: {
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		gap: 6,
		height: 38,
		border: "1px solid #cbd5e1",
		borderRadius: 8,
		background: "#fff",
		color: "#475569",
		fontWeight: 900,
		padding: "0 12px",
		cursor: "pointer"
	},
	keywordHint: {
		marginTop: 8,
		fontSize: 12,
		fontWeight: 800,
		color: "#64748b"
	},
	categoryList: {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
		gap: 8,
		marginTop: 10
	},
	categoryRule: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: 10,
		border: "1px solid #dbe5ee",
		background: "#f8fafc",
		borderRadius: 8,
		padding: "8px 10px"
	},
	categoryText: {
		display: "grid",
		gap: 2,
		minWidth: 0,
		fontSize: 12
	},
	actionGroup: {
		display: "flex",
		alignItems: "center",
		gap: 6,
		flexShrink: 0
	},
	editButton: {
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		width: 30,
		height: 30,
		border: "1px solid #bfdbfe",
		borderRadius: 8,
		background: "#eff6ff",
		color: "#1d4ed8",
		cursor: "pointer"
	},
	iconButton: {
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		width: 30,
		height: 30,
		border: "1px solid #fecaca",
		borderRadius: 8,
		background: "#fff1f2",
		color: "#b42318",
		cursor: "pointer"
	},
	emptyText: {
		fontSize: 13,
		fontWeight: 700,
		color: "#64748b",
		background: "#f8fafc",
		border: "1px dashed #cbd5e1",
		borderRadius: 8,
		padding: 12
	},
	categoryPreview: {
		display: "flex",
		alignItems: "center",
		flexWrap: "wrap",
		gap: 6,
		marginTop: 8
	},
	previewChip: {
		display: "inline-flex",
		borderRadius: 999,
		background: "#e9f7f2",
		color: "#03624C",
		padding: "5px 9px",
		fontSize: 11,
		fontWeight: 900
	},
	gridThree: {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
		gap: 12
	},
	rankList: {
		display: "grid",
		gap: 12,
		marginTop: 14
	},
	rankItem: {
		display: "grid",
		gap: 6
	},
	rankTop: {
		display: "flex",
		justifyContent: "space-between",
		gap: 12,
		fontSize: 12,
		fontWeight: 800
	},
	rankColumnsHeader: {
		display: "grid",
		gridTemplateColumns: "minmax(110px,1fr) 48px 82px 92px",
		gap: 8,
		alignItems: "end",
		marginTop: 12,
		paddingBottom: 6,
		borderBottom: "1px solid #E2E8F0",
		color: "#64748B",
		fontSize: 9.5,
		fontWeight: 900,
		textTransform: "uppercase"
	},
	rankColumns: {
		display: "grid",
		gridTemplateColumns: "minmax(110px,1fr) 48px 82px 92px",
		gap: 8,
		alignItems: "center",
		color: "#1F2937",
		fontSize: 11,
		fontWeight: 800
	},
	track: {
		height: 8,
		borderRadius: 8,
		background: "#e8eef5",
		overflow: "hidden"
	},
	fill: {
		height: "100%",
		borderRadius: 8,
		background: "#03624C"
	},
	tablePanel: {
		background: "#fff",
		border: "1px solid #dfe7ef",
		borderRadius: 8,
		padding: 16
	},
	tableHeader: {
		display: "flex",
		justifyContent: "space-between",
		alignItems: "center",
		gap: 12,
		marginBottom: 12
	},
	tableControls: {
		display: "flex",
		alignItems: "center",
		justifyContent: "flex-end",
		flexWrap: "wrap",
		gap: 10
	},
	exportActions: {
		display: "flex",
		alignItems: "center",
		justifyContent: "flex-end",
		flexWrap: "wrap",
		gap: 8
	},
	tableSelect: {
		height: 36,
		borderRadius: 8,
		border: "1px solid #cbd5e1",
		background: "#fff",
		padding: "0 10px",
		fontSize: 12,
		fontWeight: 800,
		color: "#1f2937"
	},
	meta: {
		fontSize: 12,
		fontWeight: 700,
		color: "#64748b"
	},
	exportMessage: {
		fontSize: 11,
		fontWeight: 800,
		color: "#03624C",
		textAlign: "right"
	},
	tableWrap: {
		overflow: "auto",
		maxHeight: 620,
		border: "1px solid rgba(175, 196, 234, 0.72)",
		borderRadius: 8,
		background: "#fff"
	},
	table: {
		width: "100%",
		minWidth: 1180,
		borderCollapse: "separate",
		borderSpacing: 0,
		fontSize: 12
	},
	th: {
		position: "sticky",
		top: 0,
		zIndex: 2,
		background: "#EAF1FF",
		color: "#0B55B8",
		padding: "12px 14px",
		textAlign: "left",
		fontSize: 11,
		fontWeight: 900,
		textTransform: "uppercase",
		borderBottom: "1px solid rgba(175, 196, 234, 0.72)",
		verticalAlign: "middle"
	},
	thStack: {
		display: "grid",
		gap: 4,
		minWidth: 96
	},
	sortButton: {
		display: "inline-flex",
		alignItems: "center",
		gap: 4,
		border: 0,
		background: "transparent",
		color: "#0B55B8",
		padding: 0,
		fontSize: 11,
		fontWeight: 900,
		textTransform: "uppercase",
		cursor: "pointer",
		whiteSpace: "nowrap"
	},
	columnFilterInput: {
		width: "100%",
		height: 26,
		border: "1px solid #cbd5e1",
		borderRadius: 7,
		background: "#fff",
		color: "#0f172a",
		padding: "0 7px",
		fontSize: 11,
		fontWeight: 700,
		outline: 0,
		textTransform: "none"
	},
	td: {
		padding: "11px 12px",
		borderBottom: "1px dashed rgba(175, 196, 234, 0.7)",
		color: "#1f2937",
		verticalAlign: "top",
		fontWeight: 700
	},
	tableRow: { background: "#fff" },
	tableRowAlt: { background: "#fbfdff" },
	elementCell: {
		minWidth: 260,
		fontWeight: 900,
		color: "#0f172a"
	},
	durationCell: {
		whiteSpace: "nowrap",
		fontWeight: 900,
		color: "#03624C"
	},
	reasonCell: {
		minWidth: 360,
		lineHeight: 1.45,
		color: "#475569"
	},
	clampText: {
		display: "-webkit-box",
		WebkitLineClamp: 3,
		WebkitBoxOrient: "vertical",
		overflow: "hidden",
		whiteSpace: "normal",
		lineHeight: 1.35
	},
	emptyTableCell: {
		padding: 24,
		textAlign: "center",
		color: "#64748b",
		fontWeight: 800
	},
	badge: {
		display: "inline-flex",
		borderRadius: 8,
		padding: "5px 8px",
		background: "#e9f7f2",
		color: "#03624C",
		fontWeight: 900,
		whiteSpace: "nowrap"
	},
	openText: {
		color: "#b42318",
		fontWeight: 900
	},
	error: {
		border: "1px solid #fecaca",
		background: "#fff1f2",
		color: "#991b1b",
		borderRadius: 8,
		padding: 12,
		fontWeight: 800
	}
};
export { OutageAnalysis as default };
