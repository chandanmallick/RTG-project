import { Jn as __toESM, T as Database, Un as require_react, V as axios, g as RefreshCw, k as ChevronDown, m as Search, n as AppShell, x as LayoutGrid, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
import { t as ChevronLeft } from "./chevron-left-VklV3Hlv.js";
import { t as ChevronRight } from "./chevron-right-BqE9wYS4.js";
import { t as ChevronUp } from "./chevron-up-DHu1765T.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as CalendarInput } from "./CalendarInput-CYi6MMXB.js";
import { t as API } from "./api-vfkz3Qb2.js";
import { t as Table2 } from "./table-2-E9YucmJs.js";
// src/pages/ViolationMessageHistory.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PAGE_SIZE$1 = 100;
var monthRange = (value) => {
	const [year, month] = value.split("-").map(Number);
	if (!year || !month) return null;
	const end = new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10);
	return {
		startDate: `${value}-01`,
		endDate: end
	};
};
var weekRange = (value) => {
	const match = /^(\d{4})-W(\d{2})$/.exec(value || "");
	if (!match) return null;
	const year = Number(match[1]);
	const week = Number(match[2]);
	const januaryFourth = new Date(Date.UTC(year, 0, 4));
	const monday = new Date(januaryFourth);
	monday.setUTCDate(januaryFourth.getUTCDate() - (januaryFourth.getUTCDay() + 6) % 7 + (week - 1) * 7);
	const sunday = new Date(monday);
	sunday.setUTCDate(monday.getUTCDate() + 6);
	return {
		startDate: monday.toISOString().slice(0, 10),
		endDate: sunday.toISOString().slice(0, 10)
	};
};
var formatNumber = (value) => Number(value || 0).toLocaleString("en-IN");
var formatMetric = (value) => value === "" || value === null || value === void 0 ? "-" : value;
function MultiSelectFilter({ label, options, selected, onChange }) {
	const toggle = (value) => onChange(selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
		style: s.multiSelect,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
			style: s.multiSummary,
			children: selected.length ? `${selected.length} ${label.toLowerCase()}` : `All ${label.toLowerCase()}`
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			style: s.multiMenu,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.multiMenuHeader,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onChange([]),
					children: "Clear"
				})]
			}), options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				style: s.checkOption,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					checked: selected.includes(option.value),
					onChange: () => toggle(option.value)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: option.label })]
			}, option.value))]
		})]
	});
}
function MatrixTable({ matrix }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		style: s.matrixWrap,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			style: s.matrixTable,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					style: {
						...s.matrixHeader,
						...s.matrixPeriod
					},
					children: "Period"
				}),
				(matrix?.columns || []).map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					title: column.label,
					style: s.matrixHeader,
					children: column.label
				}, column.key)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					style: {
						...s.matrixHeader,
						...s.matrixTotal
					},
					children: "Total"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [(matrix?.rows || []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					style: s.matrixPeriod,
					children: row.label
				}),
				(matrix?.columns || []).map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					style: row.values?.[column.key] ? s.matrixValue : s.matrixZero,
					children: row.values?.[column.key] || 0
				}, column.key)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					style: s.matrixTotal,
					children: formatNumber(row.total)
				})
			] }, row.key)), (matrix?.rows || []).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
				style: s.matrixTotalsRow,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						style: s.matrixPeriod,
						children: "Total"
					}),
					(matrix?.columns || []).map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: formatNumber(column.total) }, column.key)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						style: s.matrixTotal,
						children: formatNumber(matrix?.grand_total)
					})
				]
			})] })]
		})
	});
}
function ViolationMessageHistory() {
	const [meta, setMeta] = (0, import_react.useState)({
		constituents: [],
		violation_types: [],
		sub_violation_types: [],
		total_count: 0,
		min_date: "",
		max_date: ""
	});
	const [data, setData] = (0, import_react.useState)({
		rows: [],
		summary: [],
		matrix: {
			columns: [],
			rows: [],
			grand_total: 0
		},
		segregated_matrices: [],
		type_counts: {},
		constituent_counts: {},
		total_count: 0
	});
	const [periodMode, setPeriodMode] = (0, import_react.useState)("month");
	const [selectedMonth, setSelectedMonth] = (0, import_react.useState)("");
	const [selectedWeek, setSelectedWeek] = (0, import_react.useState)("");
	const [startDate, setStartDate] = (0, import_react.useState)("");
	const [endDate, setEndDate] = (0, import_react.useState)("");
	const [search, setSearch] = (0, import_react.useState)("");
	const [constituent, setConstituent] = (0, import_react.useState)("");
	const [violationTypes, setViolationTypes] = (0, import_react.useState)([]);
	const [subViolationTypes, setSubViolationTypes] = (0, import_react.useState)([]);
	const [grouping, setGrouping] = (0, import_react.useState)("daily");
	const [summaryView, setSummaryView] = (0, import_react.useState)("cards");
	const [matrixGrouping, setMatrixGrouping] = (0, import_react.useState)("daily");
	const [applied, setApplied] = (0, import_react.useState)(null);
	const [page, setPage] = (0, import_react.useState)(1);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [downloading, setDownloading] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const fetchRows = async (filters, nextPage = 1) => {
		setLoading(true);
		setError("");
		try {
			const response = await API.getOldLogbookViolationMessages({
				...filters,
				limit: PAGE_SIZE$1,
				skip: (nextPage - 1) * PAGE_SIZE$1
			});
			if (!response?.success) throw new Error(response?.error || "Unable to load violation messages.");
			setData(response);
			setApplied(filters);
			setPage(nextPage);
		} catch (err) {
			setError(err?.response?.data?.detail || err?.message || "Unable to load violation messages.");
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		const initialize = async () => {
			try {
				const response = await API.getOldLogbookViolationMeta();
				if (!response?.success) throw new Error("Unable to read violation-message metadata.");
				setMeta(response);
				const initialMonth = response.max_date?.slice(0, 7) || "";
				const range = monthRange(initialMonth);
				if (!range) throw new Error("No dated violation messages are available.");
				setSelectedMonth(initialMonth);
				setStartDate(range.startDate);
				setEndDate(range.endDate);
				await fetchRows({
					...range,
					search: "",
					constituent: "",
					violationTypes: [],
					subViolationTypes: [],
					grouping: "daily",
					matrixGrouping: "daily"
				}, 1);
			} catch (err) {
				setError(err?.response?.data?.detail || err?.message || "Unable to initialize violation-message history.");
				setLoading(false);
			}
		};
		initialize();
	}, []);
	const requestedRange = () => {
		if (periodMode === "month") return monthRange(selectedMonth);
		if (periodMode === "week") return weekRange(selectedWeek);
		return startDate && endDate ? {
			startDate,
			endDate
		} : null;
	};
	const submit = (event) => {
		event?.preventDefault();
		const range = requestedRange();
		if (!range) {
			setError(`Select a valid ${periodMode}.`);
			return;
		}
		setStartDate(range.startDate);
		setEndDate(range.endDate);
		fetchRows({
			...range,
			search: search.trim(),
			constituent,
			violationTypes,
			subViolationTypes,
			grouping,
			matrixGrouping
		}, 1);
	};
	const changePage = (nextPage) => {
		if (applied) fetchRows(applied, nextPage);
	};
	const changeMatrixGrouping = (nextGrouping) => {
		setMatrixGrouping(nextGrouping);
		if (applied) fetchRows({
			...applied,
			matrixGrouping: nextGrouping
		}, 1);
	};
	const downloadExcel = async () => {
		if (!applied) return;
		setDownloading("excel");
		setError("");
		try {
			const blob = await API.downloadOldLogbookViolationExcel(applied);
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = `violation_messages_${applied.startDate}_to_${applied.endDate}.xlsx`;
			document.body.appendChild(link);
			link.click();
			link.remove();
			setTimeout(() => URL.revokeObjectURL(url), 1e3);
		} catch (err) {
			setError(err?.message || "Unable to download Excel.");
		} finally {
			setDownloading("");
		}
	};
	const downloadPdf = async () => {
		if (!applied) return;
		setDownloading("pdf");
		setError("");
		try {
			const blob = await API.downloadOldLogbookViolationPdf(applied);
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = `violation_matrices_${applied.startDate}_to_${applied.endDate}.pdf`;
			document.body.appendChild(link);
			link.click();
			link.remove();
			setTimeout(() => URL.revokeObjectURL(url), 1e3);
		} catch (err) {
			setError(err?.message || "Unable to download PDF.");
		} finally {
			setDownloading("");
		}
	};
	const totalPages = Math.max(1, Math.ceil((data.total_count || 0) / PAGE_SIZE$1));
	const topTypes = (0, import_react.useMemo)(() => Object.entries(data.type_counts || {}).slice(0, 4), [data.type_counts]);
	const summaryGrouping = applied?.grouping || grouping;
	const subtypeOptions = (0, import_react.useMemo)(() => (meta.sub_violation_types || []).map((value) => ({
		value,
		label: value === "__NONE__" ? "No subtype" : value
	})), [meta.sub_violation_types]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: s.page,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.intro,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: s.eyebrow,
						children: "Old_logbook · Violation_Message"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						style: s.title,
						children: "Violation Message History"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						style: s.subtitle,
						children: "Search constituent-wise messages and review daily, weekly or monthly summaries."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					style: s.outlineButton,
					onClick: () => applied && fetchRows(applied, page),
					disabled: loading || !applied,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 15 }),
						" ",
						loading ? "Loading" : "Refresh"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				style: s.searchPanel,
				onSubmit: submit,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: s.periodModes,
					children: [
						["date", "Date range"],
						["week", "Week"],
						["month", "Month"]
					].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setPeriodMode(id),
						style: {
							...s.modeButton,
							...periodMode === id ? s.modeButtonActive : {}
						},
						children: label
					}, id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: s.filters,
					children: [
						periodMode === "date" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: s.calendarWrap,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
								mode: "range",
								value: startDate,
								endValue: endDate,
								onRangeChange: (start, end) => {
									setStartDate(start);
									setEndDate(end);
								},
								placeholder: "Select date range",
								style: s.calendar
							})
						}),
						periodMode === "week" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "week",
							value: selectedWeek,
							onChange: (event) => setSelectedWeek(event.target.value),
							style: s.input
						}),
						periodMode === "month" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "month",
							value: selectedMonth,
							min: meta.min_date?.slice(0, 7),
							max: meta.max_date?.slice(0, 7),
							onChange: (event) => setSelectedMonth(event.target.value),
							style: s.input
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: constituent,
							onChange: (event) => setConstituent(event.target.value),
							style: s.select,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "All constituents"
							}), (meta.constituents || []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item,
								children: item
							}, item))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
							label: "Violation types",
							options: (meta.violation_types || []).map((value) => ({
								value,
								label: value
							})),
							selected: violationTypes,
							onChange: setViolationTypes
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
							label: "Message categories",
							options: subtypeOptions,
							selected: subViolationTypes,
							onChange: setSubViolationTypes
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: s.searchInputWrap,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
								size: 16,
								color: "#64748B"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: search,
								onChange: (event) => setSearch(event.target.value),
								placeholder: "Search message, type, date, ID...",
								style: s.searchInput
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: grouping,
							onChange: (event) => setGrouping(event.target.value),
							style: s.select,
							title: "Summary combination",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "daily",
									children: "Daily summary"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "weekly",
									children: "Weekly summary"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "monthly",
									children: "Monthly summary"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							style: s.searchButton,
							disabled: loading,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 15 }), " Search"]
						})
					]
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: s.error,
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.metrics,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: s.metric,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Filtered messages" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatNumber(data.total_count) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: applied ? `${applied.startDate} to ${applied.endDate}` : "-" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: s.metric,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Constituents" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatNumber(Object.keys(data.constituent_counts || {}).length) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: constituent || "All constituents" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: s.metric,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Available history" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatNumber(meta.total_count) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
								meta.min_date || "-",
								" to ",
								meta.max_date || "-"
							] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: s.typeMetric,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Violation types" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: s.typeChips,
							children: topTypes.map(([name, count]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								name,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: formatNumber(count) })
							] }, name))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.summaryCard,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: s.cardHeader,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: summaryView === "matrix" ? `${(data.matrix?.grouping || matrixGrouping).replace(/^./, (letter) => letter.toUpperCase())} constituent matrix` : `${summaryGrouping[0].toUpperCase() + summaryGrouping.slice(1)} summary` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						style: s.muted,
						children: [" ", summaryView === "matrix" ? `${data.segregated_matrices?.length || 0} segregated table(s)` : `${data.summary?.length || 0} period(s)`]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: s.headerActions,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: s.viewToggle,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									title: "Summary cards",
									onClick: () => setSummaryView("cards"),
									style: {
										...s.viewButton,
										...summaryView === "cards" ? s.viewButtonActive : {}
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { size: 14 }), " Cards"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									title: "Constituent matrix",
									onClick: () => setSummaryView("matrix"),
									style: {
										...s.viewButton,
										...summaryView === "matrix" ? s.viewButtonActive : {}
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table2, { size: 14 }), " Matrix"]
								})]
							}),
							summaryView === "matrix" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: s.viewToggle,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => changeMatrixGrouping("daily"),
									style: {
										...s.viewButton,
										...matrixGrouping === "daily" ? s.viewButtonActive : {}
									},
									children: "Daily"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => changeMatrixGrouping("monthly"),
									style: {
										...s.viewButton,
										...matrixGrouping === "monthly" ? s.viewButtonActive : {}
									},
									children: "Monthly"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								style: s.outlineButton,
								onClick: downloadExcel,
								disabled: downloading || loading || !applied,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 }),
									" ",
									downloading === "excel" ? "Preparing" : "Excel"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								style: s.outlineButton,
								onClick: downloadPdf,
								disabled: downloading || loading || !applied,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 }),
									" ",
									downloading === "pdf" ? "Preparing" : "PDF"
								]
							})
						]
					})]
				}), summaryView === "cards" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: s.summaryScroll,
					children: [(data.summary || []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: s.summaryItem,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.label }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [formatNumber(item.count), " messages"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [item.constituent_count, " constituent(s)"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: Object.entries(item.types || {}).map(([name, count]) => `${name}: ${count}`).join(" · ") })
						]
					}, item.key)), !loading && !data.summary?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: s.empty,
						children: "No summary is available for this selection."
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: s.segregatedMatrices,
					children: [(data.segregated_matrices || []).map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						style: s.matrixSection,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: s.matrixSectionTitle,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: section.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [formatNumber(section.matrix?.grand_total), " messages"] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MatrixTable, { matrix: section.matrix })]
					}, section.key)), !loading && !data.segregated_matrices?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: s.empty,
						children: "No matrix data is available for this selection."
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: s.tableCard,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: s.cardHeader,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Violation messages" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							style: s.muted,
							children: [
								" Page ",
								page,
								" of ",
								totalPages
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							style: s.muted,
							children: [
								"Showing ",
								data.rows?.length || 0,
								" of ",
								formatNumber(data.total_count)
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: s.tableWrap,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "theme-table",
							style: s.table,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Date & time" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Constituent" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Violation" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Message" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Frequency" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Schedule" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Actual" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Deviation" })
							] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [(data.rows || []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: row.date || row.display_date }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
									style: s.cellSub,
									children: row.time || "-"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: row.constituent || "-" }) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: row.violation_type || "-" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
									style: s.cellSub,
									children: row.sub_violation_type || "No subtype"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: s.messageCell,
									children: row.message || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: formatMetric(row.frequency) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: formatMetric(row.schedule_mw) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: formatMetric(row.actual_mw) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: formatMetric(row.deviation_mw) })
							] }, row.id)), !loading && !data.rows?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 8,
								style: s.empty,
								children: "No violation messages match the selected filters."
							}) })] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: s.pagination,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								style: s.outlineButton,
								disabled: loading || page <= 1,
								onClick: () => changePage(page - 1),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 15 }), " Previous"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								style: s.muted,
								children: [
									formatNumber((page - 1) * PAGE_SIZE$1 + (data.rows?.length ? 1 : 0)),
									"–",
									formatNumber(Math.min(page * PAGE_SIZE$1, data.total_count || 0)),
									" of ",
									formatNumber(data.total_count)
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								style: s.outlineButton,
								disabled: loading || page >= totalPages,
								onClick: () => changePage(page + 1),
								children: ["Next ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 15 })]
							})
						]
					})
				]
			})
		]
	});
}
var s = {
	page: {
		display: "grid",
		gap: 14
	},
	intro: {
		display: "flex",
		justifyContent: "space-between",
		alignItems: "center",
		gap: 12,
		padding: "16px 18px",
		border: "1px solid #CFE0F5",
		borderRadius: 14,
		background: "linear-gradient(120deg, #F5FAFF, #FFFFFF)"
	},
	eyebrow: {
		color: "#0B55B8",
		fontSize: ".68rem",
		fontWeight: 950,
		textTransform: "uppercase"
	},
	title: {
		margin: "3px 0",
		color: "#0F172A",
		fontSize: "1.18rem",
		fontWeight: 950
	},
	subtitle: {
		margin: 0,
		color: "#64748B",
		fontSize: ".76rem",
		fontWeight: 700
	},
	searchPanel: {
		display: "grid",
		gap: 10,
		padding: 12,
		background: "#FFFFFF",
		border: "1px solid #CFE0F5",
		borderRadius: 12
	},
	periodModes: {
		display: "flex",
		gap: 7
	},
	modeButton: {
		padding: "6px 11px",
		border: "1px solid #CBD5E1",
		borderRadius: 999,
		background: "#FFFFFF",
		color: "#475569",
		fontSize: ".72rem",
		fontWeight: 900,
		cursor: "pointer"
	},
	modeButtonActive: {
		background: "#E8F5F1",
		borderColor: "#03624C",
		color: "#024C3B"
	},
	filters: {
		display: "flex",
		alignItems: "center",
		gap: 8,
		flexWrap: "wrap"
	},
	input: {
		height: 35,
		border: "1px solid #CBD5E1",
		borderRadius: 8,
		padding: "0 10px",
		color: "#0F172A",
		fontWeight: 800
	},
	select: {
		height: 35,
		minWidth: 165,
		border: "1px solid #CBD5E1",
		borderRadius: 8,
		padding: "0 9px",
		background: "#FFFFFF",
		color: "#0F172A",
		fontSize: ".74rem",
		fontWeight: 800
	},
	multiSelect: {
		position: "relative",
		minWidth: 160
	},
	multiSummary: {
		height: 35,
		boxSizing: "border-box",
		display: "flex",
		alignItems: "center",
		padding: "0 10px",
		border: "1px solid #CBD5E1",
		borderRadius: 8,
		background: "#FFFFFF",
		color: "#0F172A",
		fontSize: ".72rem",
		fontWeight: 850,
		cursor: "pointer",
		whiteSpace: "nowrap"
	},
	multiMenu: {
		position: "absolute",
		zIndex: 20,
		top: 39,
		left: 0,
		width: 260,
		maxHeight: 300,
		overflowY: "auto",
		padding: 8,
		border: "1px solid #BFD3F8",
		borderRadius: 9,
		background: "#FFFFFF",
		boxShadow: "0 12px 30px rgba(15, 23, 42, .16)"
	},
	multiMenuHeader: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		padding: "3px 5px 7px",
		color: "#0F172A",
		fontSize: ".72rem"
	},
	checkOption: {
		display: "flex",
		alignItems: "center",
		gap: 8,
		padding: "7px 5px",
		borderTop: "1px solid #EEF2F7",
		color: "#334155",
		fontSize: ".7rem",
		fontWeight: 750,
		cursor: "pointer"
	},
	calendarWrap: { width: 245 },
	calendar: {
		minHeight: 35,
		borderRadius: 8,
		fontSize: ".74rem"
	},
	searchInputWrap: {
		height: 35,
		minWidth: 260,
		flex: 1,
		display: "flex",
		alignItems: "center",
		gap: 7,
		border: "1px solid #CBD5E1",
		borderRadius: 8,
		padding: "0 10px"
	},
	searchInput: {
		width: "100%",
		border: 0,
		outline: 0,
		color: "#0F172A",
		fontSize: ".76rem",
		fontWeight: 700
	},
	searchButton: {
		height: 35,
		display: "inline-flex",
		alignItems: "center",
		gap: 6,
		border: 0,
		borderRadius: 8,
		padding: "0 14px",
		background: "#0F6FDB",
		color: "#FFFFFF",
		fontWeight: 900,
		cursor: "pointer"
	},
	outlineButton: {
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		gap: 6,
		border: "1px solid #BFD3F8",
		borderRadius: 8,
		padding: "7px 11px",
		background: "#FFFFFF",
		color: "#0B55B8",
		fontSize: ".73rem",
		fontWeight: 900,
		cursor: "pointer"
	},
	error: {
		padding: 11,
		border: "1px solid #FECACA",
		borderRadius: 9,
		background: "#FEF2F2",
		color: "#B91C1C",
		fontSize: ".76rem",
		fontWeight: 800
	},
	metrics: {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
		gap: 9
	},
	metric: {
		display: "grid",
		gap: 3,
		padding: "12px 14px",
		border: "1px solid #D8E4F3",
		borderRadius: 11,
		background: "#FFFFFF"
	},
	typeMetric: {
		display: "grid",
		gap: 6,
		padding: "12px 14px",
		border: "1px solid #D8E4F3",
		borderRadius: 11,
		background: "#FFFFFF"
	},
	typeChips: {
		display: "flex",
		gap: 5,
		flexWrap: "wrap"
	},
	summaryCard: {
		border: "1px solid #D8E4F3",
		borderRadius: 12,
		background: "#FFFFFF",
		overflow: "hidden"
	},
	cardHeader: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: 10,
		padding: "11px 13px",
		borderBottom: "1px solid #E2E8F0",
		background: "#F8FBFF",
		color: "#0F172A",
		fontSize: ".8rem"
	},
	headerActions: {
		display: "flex",
		alignItems: "center",
		justifyContent: "flex-end",
		gap: 7,
		flexWrap: "wrap"
	},
	viewToggle: {
		display: "inline-flex",
		padding: 2,
		border: "1px solid #CBD5E1",
		borderRadius: 8,
		background: "#FFFFFF"
	},
	viewButton: {
		display: "inline-flex",
		alignItems: "center",
		gap: 5,
		border: 0,
		borderRadius: 6,
		padding: "5px 8px",
		background: "transparent",
		color: "#64748B",
		fontSize: ".69rem",
		fontWeight: 900,
		cursor: "pointer"
	},
	viewButtonActive: {
		background: "#0B55B8",
		color: "#FFFFFF"
	},
	muted: {
		color: "#64748B",
		fontSize: ".72rem",
		fontWeight: 750
	},
	summaryScroll: {
		display: "flex",
		gap: 8,
		padding: 10,
		overflowX: "auto"
	},
	summaryItem: {
		flex: "0 0 220px",
		display: "grid",
		gap: 4,
		padding: 10,
		border: "1px solid #D8E4F3",
		borderRadius: 9,
		background: "#FAFCFF",
		color: "#334155",
		fontSize: ".7rem"
	},
	segregatedMatrices: {
		display: "grid",
		gap: 12,
		padding: 10,
		background: "#F8FAFC"
	},
	matrixSection: {
		border: "1px solid #CFE0F5",
		borderRadius: 9,
		overflow: "hidden",
		background: "#FFFFFF"
	},
	matrixSectionTitle: {
		display: "flex",
		justifyContent: "space-between",
		gap: 10,
		padding: "9px 11px",
		borderBottom: "1px solid #CFE0F5",
		background: "#EEF5FF",
		color: "#0B55B8",
		fontSize: ".73rem"
	},
	matrixWrap: {
		maxHeight: 520,
		overflow: "auto"
	},
	matrixTable: {
		width: "max-content",
		minWidth: "100%",
		borderCollapse: "separate",
		borderSpacing: 0,
		fontSize: ".69rem",
		textAlign: "center"
	},
	matrixHeader: {
		position: "sticky",
		top: 0,
		zIndex: 3,
		minWidth: 72,
		padding: "9px 8px",
		borderBottom: "1px solid #BFD3F8",
		background: "#EAF1FF",
		color: "#0B55B8",
		fontWeight: 950,
		whiteSpace: "nowrap"
	},
	matrixPeriod: {
		position: "sticky",
		left: 0,
		zIndex: 2,
		minWidth: 150,
		padding: "8px 10px",
		borderRight: "1px solid #CBD5E1",
		background: "#F8FBFF",
		color: "#0F172A",
		textAlign: "left",
		whiteSpace: "nowrap"
	},
	matrixTotal: {
		position: "sticky",
		right: 0,
		zIndex: 2,
		minWidth: 62,
		padding: "8px",
		background: "#E8F5F1",
		color: "#024C3B",
		fontWeight: 950
	},
	matrixValue: {
		minWidth: 72,
		padding: "8px",
		borderBottom: "1px solid #E2E8F0",
		background: "#EAF3FF",
		color: "#0B55B8",
		fontWeight: 950
	},
	matrixZero: {
		minWidth: 72,
		padding: "8px",
		borderBottom: "1px solid #E2E8F0",
		color: "#94A3B8"
	},
	matrixTotalsRow: {
		position: "sticky",
		bottom: 0,
		zIndex: 3,
		background: "#E8F5F1",
		color: "#024C3B",
		fontWeight: 950
	},
	tableCard: {
		border: "1px solid #D8E4F3",
		borderRadius: 12,
		background: "#FFFFFF",
		overflow: "hidden"
	},
	tableWrap: { overflow: "auto" },
	table: {
		width: "100%",
		minWidth: 1120,
		borderCollapse: "collapse",
		fontSize: ".71rem"
	},
	messageCell: {
		minWidth: 330,
		whiteSpace: "normal",
		lineHeight: 1.4
	},
	cellSub: {
		display: "block",
		marginTop: 3,
		color: "#64748B",
		fontSize: ".66rem"
	},
	empty: {
		padding: 24,
		textAlign: "center",
		color: "#64748B",
		fontSize: ".75rem",
		fontWeight: 800
	},
	pagination: {
		display: "flex",
		justifyContent: "center",
		alignItems: "center",
		gap: 10,
		padding: 11,
		borderTop: "1px solid #E2E8F0"
	}
};
// src/components/CrmsDeviationMatrix.jsx
var todayIso$1 = () => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
var addDays$1 = (dateStr, days) => {
	const dt = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
	dt.setDate(dt.getDate() + days);
	return dt.toISOString().slice(0, 10);
};
var formatDisplayDate = (dateStr) => {
	const dt = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
	if (Number.isNaN(dt.getTime())) return dateStr;
	return dt.toLocaleDateString("en-IN", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	});
};
function CrmsDeviationMatrix() {
	const [startDate, setStartDate] = (0, import_react.useState)(() => addDays$1(todayIso$1(), -6));
	const [endDate, setEndDate] = (0, import_react.useState)(todayIso$1);
	const [violationType, setViolationType] = (0, import_react.useState)("Deviation");
	const [data, setData] = (0, import_react.useState)({
		entities: [],
		rows: [],
		entityTotals: {},
		grandTotal: 0
	});
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const loadMatrix = async () => {
		setLoading(true);
		setError("");
		try {
			const token = localStorage.getItem("portalToken");
			const res = await axios.get("/api/frequency/crms-deviation-matrix", {
				params: {
					start_date: startDate,
					end_date: endDate,
					violation_type: violationType
				},
				headers: token ? { Authorization: `Bearer ${token}` } : {}
			});
			setData(res.data || {
				entities: [],
				rows: [],
				entityTotals: {},
				grandTotal: 0
			});
		} catch (err) {
			setError(err?.response?.data?.detail || err?.message || "Failed to load CRMS deviation matrix.");
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadMatrix();
	}, []);
	const exportCsv = () => {
		const entities = data.entities || [];
		const rows = data.rows || [];
		const esc = (v) => `"${String(v ?? "").replaceAll("\"", "\"\"")}"`;
		const lines = [
			[
				"Date",
				...entities,
				"Daily Total"
			].map(esc).join(","),
			...rows.map((r) => [
				r.date,
				...entities.map((e) => r.counts?.[e] || 0),
				r.dailyTotal || 0
			].map(esc).join(",")),
			[
				"Entity Total",
				...entities.map((e) => data.entityTotals?.[e] || 0),
				data.grandTotal || 0
			].map(esc).join(",")
		];
		const blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `crms_${violationType.toLowerCase()}_matrix_${startDate}_to_${endDate}.csv`;
		document.body.appendChild(a);
		a.click();
		a.remove();
		setTimeout(() => URL.revokeObjectURL(url), 1e3);
	};
	const entities = data.entities || [];
	const rows = data.rows || [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: {
			display: "grid",
			gap: 14
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: styles$1.toolbar,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: styles$1.fieldGroup,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							style: styles$1.label,
							children: "Date Range"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
							mode: "range",
							value: startDate,
							endValue: endDate,
							onRangeChange: (start, end) => {
								setStartDate(start || "");
								setEndDate(end || "");
							},
							placeholder: "Select date range"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: styles$1.fieldGroup,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							style: styles$1.label,
							children: "Message Type"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: violationType,
							onChange: (e) => setViolationType(e.target.value),
							style: styles$1.select,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "Deviation",
									children: "Deviation"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "Frequency",
									children: "Frequency"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "All",
									children: "All (Deviation + Frequency)"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: loadMatrix,
						disabled: loading,
						style: styles$1.primaryBtn,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 15 }), loading ? "Loading..." : "Load Matrix"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: exportCsv,
						disabled: loading || !rows.length,
						style: styles$1.secondaryBtn,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 }), "Export CSV"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: styles$1.summaryPill,
						children: [
							"Total Messages: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: data.grandTotal || 0 }),
							" · Entities: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: entities.length }),
							" · Days: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rows.length })
						]
					})
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: styles$1.errorBox,
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: styles$1.tableWrap,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					style: styles$1.table,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									...styles$1.th,
									...styles$1.stickyCol,
									textAlign: "left"
								},
								children: "Date"
							}),
							entities.map((ent) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: styles$1.th,
								children: ent
							}, ent)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									...styles$1.th,
									background: "#0F172A",
									color: "#FDE68A"
								},
								children: "Daily Total"
							})
						] }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [!loading && rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							colSpan: entities.length + 2,
							style: styles$1.emptyCell,
							children: [
								"No CRMS ",
								violationType.toLowerCase(),
								" messages found for the selected date range."
							]
						}) }), rows.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							style: { background: idx % 2 === 0 ? "#FFFFFF" : "#F8FAFC" },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										...styles$1.td,
										...styles$1.stickyCol,
										fontWeight: 700,
										textAlign: "left",
										background: idx % 2 === 0 ? "#FFFFFF" : "#F8FAFC"
									},
									children: formatDisplayDate(row.date)
								}),
								entities.map((ent) => {
									const val = row.counts?.[ent] || 0;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										style: {
											...styles$1.td,
											fontWeight: val > 0 ? 700 : 400,
											color: val > 0 ? "#0F172A" : "#94A3B8",
											background: val > 0 ? "#EFF6FF" : "transparent"
										},
										children: val || "-"
									}, ent);
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										...styles$1.td,
										fontWeight: 800,
										background: "#FEF3C7",
										color: "#92400E"
									},
									children: row.dailyTotal || 0
								})
							]
						}, row.date))] }),
						rows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							style: { background: "#E2E8F0" },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										...styles$1.td,
										...styles$1.stickyCol,
										fontWeight: 900,
										textAlign: "left",
										background: "#E2E8F0"
									},
									children: "Entity Total"
								}),
								entities.map((ent) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										...styles$1.td,
										fontWeight: 800,
										color: "#0F172A"
									},
									children: data.entityTotals?.[ent] || 0
								}, ent)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										...styles$1.td,
										fontWeight: 900,
										background: "#0F172A",
										color: "#FFFFFF"
									},
									children: data.grandTotal || 0
								})
							]
						}) })
					]
				})
			})
		]
	});
}
var styles$1 = {
	toolbar: {
		display: "flex",
		flexWrap: "wrap",
		gap: 12,
		alignItems: "flex-end",
		padding: 14,
		borderRadius: 12,
		background: "#FFFFFF",
		border: "1px solid #E2E8F0"
	},
	fieldGroup: {
		display: "grid",
		gap: 4
	},
	label: {
		fontSize: 11,
		fontWeight: 800,
		color: "#475569",
		textTransform: "uppercase"
	},
	select: {
		height: 36,
		padding: "0 10px",
		borderRadius: 8,
		border: "1px solid #CBD5E1",
		fontSize: 13,
		fontWeight: 600,
		background: "#FFFFFF"
	},
	primaryBtn: {
		height: 36,
		padding: "0 14px",
		borderRadius: 8,
		border: "none",
		background: "#0057B7",
		color: "#FFFFFF",
		fontWeight: 700,
		fontSize: 13,
		display: "inline-flex",
		alignItems: "center",
		gap: 6,
		cursor: "pointer"
	},
	secondaryBtn: {
		height: 36,
		padding: "0 14px",
		borderRadius: 8,
		border: "1px solid #CBD5E1",
		background: "#FFFFFF",
		color: "#0F172A",
		fontWeight: 700,
		fontSize: 13,
		display: "inline-flex",
		alignItems: "center",
		gap: 6,
		cursor: "pointer"
	},
	summaryPill: {
		marginLeft: "auto",
		padding: "7px 12px",
		borderRadius: 8,
		background: "#F1F5F9",
		color: "#334155",
		fontSize: 12.5
	},
	errorBox: {
		padding: 12,
		borderRadius: 10,
		background: "#FEE2E2",
		color: "#991B1B",
		fontWeight: 600,
		fontSize: 13
	},
	tableWrap: {
		overflowX: "auto",
		maxHeight: "65vh",
		borderRadius: 12,
		border: "1px solid #CBD5E1",
		background: "#FFFFFF"
	},
	table: {
		width: "100%",
		borderCollapse: "collapse",
		fontSize: 12.5
	},
	th: {
		position: "sticky",
		top: 0,
		zIndex: 2,
		padding: "10px 12px",
		background: "#1E293B",
		color: "#FFFFFF",
		fontWeight: 800,
		textAlign: "center",
		whiteSpace: "nowrap",
		borderBottom: "2px solid #0F172A"
	},
	td: {
		padding: "8px 12px",
		textAlign: "center",
		whiteSpace: "nowrap",
		borderBottom: "1px solid #E2E8F0"
	},
	stickyCol: {
		position: "sticky",
		left: 0,
		zIndex: 1,
		borderRight: "1px solid #CBD5E1"
	},
	emptyCell: {
		padding: 32,
		textAlign: "center",
		color: "#64748B"
	}
};
// src/pages/OldLogbook.jsx
var OUTAGE_TYPES = [
	{
		id: "shutdown",
		label: "Shutdown"
	},
	{
		id: "tripping",
		label: "Tripping"
	},
	{
		id: "outage",
		label: "Outage"
	}
];
var PAGE_SIZE = 250;
var ELEMENT_TYPE_OPTIONS = [
	{
		key: "AC_TRANSMISSION_LINE_CIRCUIT",
		label: "Transmission Line",
		code: "14"
	},
	{
		key: "TRANSFORMER",
		label: "Transformer",
		code: "9"
	},
	{
		key: "BUS_REACTOR",
		label: "Bus Reactor",
		code: "4"
	},
	{
		key: "LINE_REACTOR",
		label: "Line Reactor",
		code: "5"
	},
	{
		key: "BUS",
		label: "Bus",
		code: "16"
	},
	{
		key: "BAY",
		label: "Bay",
		code: "25"
	},
	{
		key: "GENERATING_UNIT",
		label: "Generating Unit",
		code: "8"
	},
	{
		key: "AUTO_RECLOSER",
		label: "Auto Recloser",
		code: "26"
	},
	{
		key: "HVDC_POLE",
		label: "HVDC Pole",
		code: "15"
	},
	{
		key: "STATCOM",
		label: "STATCOM",
		code: ""
	}
];
var emptySections = {
	shutdown: {
		rows: [],
		attributes: [],
		elements: [],
		total_count: 0,
		returned_count: 0
	},
	tripping: {
		rows: [],
		attributes: [],
		elements: [],
		total_count: 0,
		returned_count: 0
	},
	outage: {
		rows: [],
		attributes: [],
		elements: [],
		total_count: 0,
		returned_count: 0
	}
};
var todayIso = () => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
var addDays = (dateStr, days) => {
	const dt = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
	dt.setDate(dt.getDate() + days);
	return dt.toISOString().slice(0, 10);
};
var formatCell = (value) => {
	if (value === null || value === void 0 || value === "") return "-";
	if (Array.isArray(value)) return value.length ? value.join(", ") : "-";
	if (typeof value === "object") return JSON.stringify(value);
	return String(value);
};
var valueFromKeys = (row, keys) => {
	for (const key of keys) {
		const value = row?.[key];
		if (value !== null && value !== void 0 && value !== "") return value;
	}
	return "";
};
var auditTrailColumns = [
	{
		label: "Modified By",
		keys: [
			"ModifiedBy",
			"Modified By",
			"modifiedBy",
			"modified_by",
			"UserName",
			"User",
			"CreatedBy"
		]
	},
	{
		label: "Modified At",
		keys: [
			"ModifiedAt",
			"Modified At",
			"modifiedAt",
			"modified_at",
			"UpdatedAt",
			"CreatedAt",
			"DateTime"
		]
	},
	{
		label: "Shift",
		keys: ["Shift", "shift"]
	},
	{
		label: "Action",
		keys: [
			"Action",
			"action",
			"Activity",
			"Remarks",
			"Remark",
			"Description"
		]
	}
];
function AuditHistoryTable({ value }) {
	const rows = Array.isArray(value) ? value : value ? [value] : [];
	if (!rows.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "-" });
	const objectRows = rows.filter((row) => row && typeof row === "object" && !Array.isArray(row));
	if (!objectRows.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rows.map(formatCell).join(" | ") });
	const columns = objectRows.some((row) => auditTrailColumns.some((column) => valueFromKeys(row, column.keys))) ? auditTrailColumns : Array.from(new Set(objectRows.flatMap((row) => Object.keys(row)))).slice(0, 8).map((key) => ({
		label: key,
		keys: [key]
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		style: styles.auditTableWrap,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			style: styles.auditTable,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
				style: styles.auditTh,
				children: column.label
			}, column.label)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: objectRows.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				style: styles.auditTd,
				children: formatCell(valueFromKeys(row, column.keys))
			}, column.label)) }, idx)) })]
		})
	});
}
function MetricCard({ label, value, subtext }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: styles.metricCard,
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
function AttributePanel({ rows = [] }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: styles.attributePanel,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			style: styles.panelTitle,
			children: "Attribute Analysis"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			style: styles.attributeGrid,
			children: rows.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: styles.attributeCard,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: styles.attributeName,
						children: field.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: styles.attributeMeta,
						children: [
							"Filled ",
							field.filled_count,
							" | Present ",
							field.present_count,
							" | Missing ",
							field.missing_count
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: styles.typeLine,
						children: (field.types || []).join(", ") || "-"
					}),
					(field.samples || []).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: styles.sampleText,
						children: field.samples.join(" | ")
					})
				]
			}, field.name))
		})]
	});
}
function RawDetails({ raw = {} }) {
	const entries = Object.entries(raw || {}).sort(([a], [b]) => a.localeCompare(b));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		style: styles.rawBox,
		children: entries.map(([key, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			style: styles.rawItem,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: styles.rawKey,
				children: key
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: styles.rawValue,
				children: key === "AuditHistory" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuditHistoryTable, { value }) : formatCell(value)
			})]
		}, key))
	});
}
function auditSummary(value) {
	const rows = Array.isArray(value) ? value : value ? [value] : [];
	if (!rows.length) return "-";
	const objectCount = rows.filter((row) => row && typeof row === "object" && !Array.isArray(row)).length;
	if (objectCount) return `${objectCount} audit entr${objectCount === 1 ? "y" : "ies"}`;
	return rows.map(formatCell).join(" | ");
}
function OldLogbook() {
	const [activeSubtab, setActiveSubtab] = (0, import_react.useState)("historical");
	const [activeKind, setActiveKind] = (0, import_react.useState)("shutdown");
	const [sections, setSections] = (0, import_react.useState)(emptySections);
	const [startDate, setStartDate] = (0, import_react.useState)(addDays(todayIso(), -30));
	const [endDate, setEndDate] = (0, import_react.useState)(todayIso());
	const [search, setSearch] = (0, import_react.useState)("");
	const [appliedSearch, setAppliedSearch] = (0, import_react.useState)("");
	const [elementType, setElementType] = (0, import_react.useState)("");
	const [appliedElementType, setAppliedElementType] = (0, import_react.useState)("");
	const [selectedElement, setSelectedElement] = (0, import_react.useState)("");
	const [expandedId, setExpandedId] = (0, import_react.useState)("");
	const [showAttributes, setShowAttributes] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [downloading, setDownloading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [pages, setPages] = (0, import_react.useState)({
		shutdown: 1,
		tripping: 1,
		outage: 1
	});
	const loadData = async (nextSearch = appliedSearch, options = {}) => {
		const { kind = "all", page = kind === "all" ? 1 : pages[kind] || 1 } = options;
		const nextElementType = options.elementType ?? appliedElementType;
		setLoading(true);
		setError("");
		try {
			const skip = (Math.max(1, page) - 1) * PAGE_SIZE;
			const response = await API.getOldLogbookHistoricalOutages({
				kind,
				startDate,
				endDate,
				search: nextSearch,
				elementType: nextElementType,
				limit: PAGE_SIZE,
				skip
			});
			if (!response?.success) throw new Error(response?.error || "Unable to load old logbook data.");
			setSections((current) => {
				if (kind === "all") return {
					...emptySections,
					...response.sections || {}
				};
				return {
					...current,
					[kind]: response.sections?.[kind] || emptySections[kind]
				};
			});
			setPages((current) => {
				if (kind === "all") return {
					shutdown: page,
					tripping: page,
					outage: page
				};
				return {
					...current,
					[kind]: page
				};
			});
			setSelectedElement("");
			setExpandedId("");
		} catch (err) {
			setError(err?.message || "Unable to load old logbook data.");
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadData("");
	}, []);
	const activeSection = sections[activeKind] || emptySections[activeKind];
	const activePage = pages[activeKind] || 1;
	const totalPages = Math.max(1, Math.ceil((activeSection.total_count || 0) / PAGE_SIZE));
	const visibleRows = (0, import_react.useMemo)(() => {
		const rows = activeSection.rows || [];
		if (!selectedElement) return rows;
		return rows.filter((row) => row.element_name === selectedElement);
	}, [activeSection.rows, selectedElement]);
	const totals = OUTAGE_TYPES.map((item) => ({
		...item,
		count: sections[item.id]?.total_count || 0,
		returned: sections[item.id]?.returned_count || 0,
		page: pages[item.id] || 1
	}));
	const submitSearch = (event) => {
		event.preventDefault();
		if (!startDate || !endDate) {
			setError("Select both start date and end date.");
			return;
		}
		setAppliedSearch(search.trim());
		setAppliedElementType(elementType);
		loadData(search.trim(), {
			kind: "all",
			page: 1,
			elementType
		});
	};
	const downloadExcel = async () => {
		if (!startDate || !endDate) {
			setError("Select both start date and end date.");
			return;
		}
		setDownloading(true);
		setError("");
		try {
			const blob = await API.downloadOldLogbookExcel({
				kind: activeKind,
				startDate,
				endDate,
				search: appliedSearch,
				elementType: appliedElementType
			});
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = `old_logbook_${activeKind}_${startDate}_to_${endDate}.xlsx`;
			document.body.appendChild(link);
			link.click();
			link.remove();
			setTimeout(() => URL.revokeObjectURL(url), 1e3);
		} catch (err) {
			setError(err?.message || "Unable to download Excel.");
		} finally {
			setDownloading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: styles.page,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: styles.header,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: styles.eyebrow,
						children: "Old_logbook Mongo Database"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						style: styles.title,
						children: "Old Logbook"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						style: styles.subtitle,
						children: "Historical outage data from Shutdown, Tripping and Outage collections."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					style: styles.refreshButton,
					onClick: () => loadData(appliedSearch),
					disabled: loading,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 16 }), loading ? "Loading" : "Refresh"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: styles.subtabs,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setActiveSubtab("historical"),
						style: {
							...styles.subtab,
							...activeSubtab === "historical" ? styles.subtabActive : {}
						},
						children: "Historical Outage Data"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setActiveSubtab("violations"),
						style: {
							...styles.subtab,
							...activeSubtab === "violations" ? styles.subtabActive : {}
						},
						children: "Violation Message History"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setActiveSubtab("crms-deviation"),
						style: {
							...styles.subtab,
							...activeSubtab === "crms-deviation" ? styles.subtabActive : {}
						},
						children: "New Logbook Deviation Matrix"
					})
				]
			}),
			activeSubtab === "violations" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ViolationMessageHistory, {}) : activeSubtab === "crms-deviation" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrmsDeviationMatrix, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: styles.metrics,
					children: totals.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
						label: item.label,
						value: item.count.toLocaleString("en-IN"),
						subtext: `${item.returned.toLocaleString("en-IN")} rows on page ${item.page}`
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: styles.toolbar,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: styles.kindTabs,
						children: OUTAGE_TYPES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setActiveKind(item.id);
								setSelectedElement("");
								setExpandedId("");
							},
							style: {
								...styles.kindTab,
								...activeKind === item.id ? styles.kindTabActive : {}
							},
							children: [item.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								style: styles.kindCount,
								children: sections[item.id]?.returned_count || 0
							})]
						}, item.id))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: submitSearch,
						style: styles.searchBox,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "hidden",
								value: startDate,
								readOnly: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "hidden",
								value: endDate,
								readOnly: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: styles.rangePicker,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
									mode: "range",
									value: startDate,
									endValue: endDate,
									onRangeChange: (start, end) => {
										setStartDate(start);
										setEndDate(end);
									},
									placeholder: "Select date range",
									style: styles.rangeCalendar
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 16 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: elementType,
								onChange: (event) => setElementType(event.target.value),
								style: styles.typeSelect,
								title: "Element type",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "All Element Types"
								}), ELEMENT_TYPE_OPTIONS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: item.key,
									children: [item.label, item.code ? ` (${item.code})` : ""]
								}, item.key))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: search,
								onChange: (event) => setSearch(event.target.value),
								placeholder: "Search element, reason, relay, audit...",
								style: styles.searchInput
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								style: styles.searchButton,
								children: "Search"
							})
						]
					})]
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: styles.errorBox,
					children: error
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: styles.elementScroller,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSelectedElement(""),
						style: {
							...styles.elementChip,
							...!selectedElement ? styles.elementChipActive : {}
						},
						children: "All Elements"
					}), (activeSection.elements || []).map((element) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSelectedElement(element),
						style: {
							...styles.elementChip,
							...selectedElement === element ? styles.elementChipActive : {}
						},
						title: element,
						children: element
					}, element))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: styles.tableShell,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: styles.tableHeader,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: OUTAGE_TYPES.find((item) => item.id === activeKind)?.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								style: styles.tableHint,
								children: [
									" ",
									"Page ",
									activePage.toLocaleString("en-IN"),
									" of ",
									totalPages.toLocaleString("en-IN"),
									" | ",
									visibleRows.length.toLocaleString("en-IN"),
									" row(s)"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: styles.tableActions,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									style: styles.attributeButton,
									onClick: downloadExcel,
									disabled: downloading || loading,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 }), downloading ? "Preparing" : "Excel"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									style: styles.attributeButton,
									onClick: () => setShowAttributes((value) => !value),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { size: 15 }),
										"Attribute Analysis",
										showAttributes ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 15 })
									]
								})]
							})]
						}),
						showAttributes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AttributePanel, { rows: activeSection.attributes || [] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: styles.tableWrap,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "theme-table",
								style: styles.table,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: styles.th,
										children: "Element Name"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: styles.th,
										children: "Revival Time"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: styles.th,
										children: "Outage Time"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: styles.th,
										children: activeKind === "tripping" ? "Relay" : "Reason"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: styles.th,
										children: "Sub Category"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: styles.th,
										children: "Element Type"
									}),
									activeKind === "shutdown" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: styles.th,
										children: "Planned Period"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: styles.th,
										children: "AuditHistory"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { style: styles.thSmall })
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [
									visibleRows.map((row, index) => {
										const rowId = row.id || `${activeKind}-${index}`;
										const expanded = expandedId === rowId;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											style: index % 2 === 0 ? styles.trEven : styles.trOdd,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: styles.tdStrong,
													children: formatCell(row.element_name)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: styles.td,
													children: formatCell(row.revival_time)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: styles.td,
													children: formatCell(row.outage_time)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: styles.tdWide,
													children: formatCell(row.reason)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: styles.td,
													children: formatCell(row.sub_category)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: styles.td,
													children: formatCell(row.element_type)
												}),
												activeKind === "shutdown" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: styles.td,
													children: formatCell(row.planned_period)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: styles.tdWide,
													children: auditSummary(row.audit_history)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: styles.tdCenter,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														style: styles.expandButton,
														onClick: () => setExpandedId(expanded ? "" : rowId),
														children: expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 15 })
													})
												})
											]
										}), expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											colSpan: activeKind === "shutdown" ? 9 : 8,
											style: styles.detailCell,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: styles.auditTrailPanel,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													style: styles.auditTrailTitle,
													children: "Audit Trail"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuditHistoryTable, { value: row.audit_history })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RawDetails, { raw: row.raw })]
										}) })] }, rowId);
									}),
									!loading && visibleRows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										colSpan: activeKind === "shutdown" ? 9 : 8,
										style: styles.emptyCell,
										children: "No old logbook records found."
									}) }),
									loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										colSpan: activeKind === "shutdown" ? 9 : 8,
										style: styles.emptyCell,
										children: "Loading Old_logbook records..."
									}) })
								] })]
							})
						}),
						!loading && (activeSection.total_count || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: styles.paginationRow,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									style: styles.pageButton,
									disabled: activePage <= 1,
									onClick: () => loadData(appliedSearch, {
										kind: activeKind,
										page: activePage - 1,
										elementType: appliedElementType
									}),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 15 }), "Previous"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									style: styles.tableHint,
									children: [
										"Showing ",
										((activePage - 1) * PAGE_SIZE + 1).toLocaleString("en-IN"),
										"-",
										Math.min(activePage * PAGE_SIZE, activeSection.total_count || 0).toLocaleString("en-IN"),
										" of ",
										(activeSection.total_count || 0).toLocaleString("en-IN")
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									style: styles.pageButton,
									disabled: activePage >= totalPages,
									onClick: () => loadData(appliedSearch, {
										kind: activeKind,
										page: activePage + 1,
										elementType: appliedElementType
									}),
									children: ["Next", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 15 })]
								})
							]
						})
					]
				})
			] })
		]
	}) });
}
var styles = {
	page: {
		display: "flex",
		flexDirection: "column",
		gap: 14
	},
	header: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: 16,
		padding: "18px 20px",
		border: "1px solid rgba(175, 196, 234, 0.72)",
		borderRadius: 14,
		background: "#FFFFFF",
		boxShadow: "0 8px 22px rgba(15, 111, 219, 0.055)"
	},
	eyebrow: {
		color: "#0B55B8",
		fontSize: "0.72rem",
		fontWeight: 900,
		textTransform: "uppercase"
	},
	title: {
		margin: "2px 0 0",
		fontSize: "1.35rem",
		fontWeight: 950,
		color: "#0F172A",
		letterSpacing: 0
	},
	subtitle: {
		margin: "4px 0 0",
		color: "#64748B",
		fontSize: "0.8rem",
		fontWeight: 700
	},
	refreshButton: {
		display: "inline-flex",
		alignItems: "center",
		gap: 7,
		border: "1px solid #BFD3F8",
		background: "#FFFFFF",
		color: "#0B55B8",
		borderRadius: 8,
		padding: "8px 12px",
		fontSize: "0.78rem",
		fontWeight: 900,
		cursor: "pointer"
	},
	subtabs: {
		display: "flex",
		gap: 8
	},
	subtab: {
		border: "1px solid #CBD5E1",
		background: "#FFFFFF",
		color: "#475569",
		borderRadius: 8,
		padding: "8px 13px",
		fontWeight: 900,
		fontSize: "0.78rem"
	},
	subtabActive: {
		background: "#03624C",
		color: "#FFFFFF",
		borderColor: "#03624C"
	},
	metrics: {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
		gap: 10
	},
	metricCard: {
		background: "#FFFFFF",
		border: "1px solid rgba(175, 196, 234, 0.72)",
		borderRadius: 10,
		padding: "12px 14px"
	},
	metricLabel: {
		color: "#64748B",
		fontSize: "0.72rem",
		fontWeight: 850
	},
	metricValue: {
		color: "#0F172A",
		fontSize: "1.15rem",
		fontWeight: 950,
		marginTop: 2
	},
	metricSubtext: {
		color: "#0B55B8",
		fontSize: "0.68rem",
		fontWeight: 800
	},
	toolbar: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: 12,
		flexWrap: "wrap"
	},
	kindTabs: {
		display: "flex",
		gap: 8,
		overflowX: "auto",
		paddingBottom: 2
	},
	kindTab: {
		display: "inline-flex",
		alignItems: "center",
		gap: 8,
		border: "1px solid #CBD5E1",
		background: "#FFFFFF",
		color: "#334155",
		borderRadius: 999,
		padding: "7px 12px",
		fontSize: "0.76rem",
		fontWeight: 900,
		cursor: "pointer",
		whiteSpace: "nowrap"
	},
	kindTabActive: {
		borderColor: "#03624C",
		background: "#E8F5F1",
		color: "#024C3B"
	},
	kindCount: {
		background: "#FFFFFF",
		border: "1px solid #D7E1EA",
		borderRadius: 999,
		padding: "1px 7px",
		color: "#0B55B8"
	},
	searchBox: {
		display: "flex",
		alignItems: "center",
		gap: 8,
		background: "#FFFFFF",
		border: "1px solid #CBD5E1",
		borderRadius: 10,
		padding: "6px 8px",
		minWidth: 620,
		flexWrap: "wrap"
	},
	rangePicker: {
		width: 230,
		flex: "0 0 230px"
	},
	rangeCalendar: {
		minHeight: 32,
		padding: "0 10px",
		fontSize: "0.74rem",
		borderRadius: 7,
		background: "#F8FAFC"
	},
	dateInput: {
		border: "1px solid #CBD5E1",
		borderRadius: 7,
		padding: "5px 8px",
		fontSize: "0.74rem",
		fontWeight: 850,
		color: "#0F172A",
		background: "#FFFFFF",
		outline: "none"
	},
	dateDivider: {
		color: "#64748B",
		fontSize: "0.7rem",
		fontWeight: 900
	},
	typeSelect: {
		height: 32,
		border: "1px solid #CBD5E1",
		borderRadius: 7,
		padding: "0 8px",
		fontSize: "0.74rem",
		fontWeight: 850,
		color: "#0F172A",
		background: "#FFFFFF",
		outline: "none",
		minWidth: 190
	},
	searchInput: {
		border: "none",
		outline: "none",
		flex: 1,
		fontSize: "0.78rem",
		fontWeight: 700,
		color: "#0F172A"
	},
	searchButton: {
		border: "none",
		background: "#0F6FDB",
		color: "#FFFFFF",
		borderRadius: 7,
		padding: "5px 10px",
		fontWeight: 900,
		fontSize: "0.72rem"
	},
	errorBox: {
		border: "1px solid #FECACA",
		background: "#FEF2F2",
		color: "#B91C1C",
		borderRadius: 10,
		padding: 12,
		fontWeight: 800,
		fontSize: "0.78rem"
	},
	elementScroller: {
		display: "flex",
		gap: 8,
		overflowX: "auto",
		padding: "2px 0 8px"
	},
	elementChip: {
		flex: "0 0 auto",
		maxWidth: 260,
		overflow: "hidden",
		textOverflow: "ellipsis",
		border: "1px solid #CBD5E1",
		background: "#FFFFFF",
		color: "#475569",
		borderRadius: 999,
		padding: "7px 11px",
		fontSize: "0.72rem",
		fontWeight: 850,
		whiteSpace: "nowrap",
		cursor: "pointer"
	},
	elementChipActive: {
		background: "#0F172A",
		color: "#FFFFFF",
		borderColor: "#0F172A"
	},
	tableShell: {
		background: "#FFFFFF",
		border: "1px solid rgba(175, 196, 234, 0.72)",
		borderRadius: 14,
		overflow: "hidden",
		boxShadow: "0 8px 22px rgba(15, 111, 219, 0.055)"
	},
	tableHeader: {
		display: "flex",
		justifyContent: "space-between",
		alignItems: "center",
		gap: 12,
		padding: "12px 14px",
		borderBottom: "1px solid #E2E8F0",
		background: "#F8FBFF",
		color: "#0F172A",
		fontSize: "0.84rem"
	},
	tableHint: {
		color: "#64748B",
		fontWeight: 750
	},
	tableActions: {
		display: "flex",
		alignItems: "center",
		gap: 8,
		flexWrap: "wrap"
	},
	attributeButton: {
		display: "inline-flex",
		alignItems: "center",
		gap: 6,
		border: "1px solid #BFD3F8",
		background: "#FFFFFF",
		color: "#0B55B8",
		borderRadius: 8,
		padding: "6px 9px",
		fontWeight: 900,
		fontSize: "0.72rem",
		cursor: "pointer"
	},
	attributePanel: {
		padding: 12,
		borderBottom: "1px solid #E2E8F0",
		background: "#FFFFFF"
	},
	panelTitle: {
		fontSize: "0.78rem",
		fontWeight: 950,
		color: "#0F172A",
		marginBottom: 8
	},
	attributeGrid: {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
		gap: 8,
		maxHeight: 300,
		overflow: "auto"
	},
	attributeCard: {
		border: "1px solid #E2E8F0",
		borderRadius: 8,
		padding: 9,
		background: "#F8FAFC"
	},
	attributeName: {
		color: "#0B55B8",
		fontSize: "0.74rem",
		fontWeight: 950
	},
	attributeMeta: {
		color: "#334155",
		fontSize: "0.68rem",
		fontWeight: 800,
		marginTop: 3
	},
	typeLine: {
		color: "#64748B",
		fontSize: "0.66rem",
		fontWeight: 750,
		marginTop: 3
	},
	sampleText: {
		color: "#0F172A",
		fontSize: "0.66rem",
		marginTop: 5,
		lineHeight: 1.35
	},
	tableWrap: { overflow: "auto" },
	table: {
		width: "100%",
		minWidth: 1240,
		borderCollapse: "separate",
		borderSpacing: 0,
		tableLayout: "fixed"
	},
	th: {
		background: "#EAF1FF",
		color: "#0B55B8",
		textAlign: "left",
		fontSize: "0.7rem",
		fontWeight: 900,
		padding: "12px 10px",
		borderBottom: "1px solid rgba(175, 196, 234, 0.72)"
	},
	thSmall: {
		background: "#EAF1FF",
		color: "#0B55B8",
		width: 44
	},
	trEven: {
		background: "#FFFFFF",
		borderBottom: "1px dashed rgba(175, 196, 234, 0.72)"
	},
	trOdd: {
		background: "#F8FBFF",
		borderBottom: "1px dashed rgba(175, 196, 234, 0.72)"
	},
	td: {
		padding: "9px",
		fontSize: "0.72rem",
		color: "#334155",
		fontWeight: 700,
		verticalAlign: "top",
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap"
	},
	tdStrong: {
		padding: "9px",
		fontSize: "0.73rem",
		color: "#0F172A",
		fontWeight: 950,
		verticalAlign: "top",
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap"
	},
	tdWide: {
		padding: "9px",
		fontSize: "0.72rem",
		color: "#334155",
		fontWeight: 700,
		verticalAlign: "top",
		lineHeight: 1.35,
		maxHeight: 44,
		overflow: "hidden"
	},
	tdCenter: {
		padding: "7px",
		textAlign: "center"
	},
	expandButton: {
		border: "1px solid #CBD5E1",
		background: "#FFFFFF",
		borderRadius: 7,
		width: 28,
		height: 28,
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		color: "#0B55B8",
		cursor: "pointer"
	},
	detailCell: {
		padding: 10,
		background: "#F8FAFC",
		borderBottom: "1px solid #E2E8F0"
	},
	auditTrailPanel: {
		display: "grid",
		gap: 8,
		marginBottom: 10
	},
	auditTrailTitle: {
		color: "#0F172A",
		fontSize: "0.76rem",
		fontWeight: 950
	},
	paginationRow: {
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		gap: 10,
		padding: 12,
		borderTop: "1px solid #E2E8F0",
		background: "#FFFFFF",
		flexWrap: "wrap"
	},
	pageButton: {
		display: "inline-flex",
		alignItems: "center",
		gap: 6,
		border: "1px solid #CBD5E1",
		background: "#FFFFFF",
		color: "#0F172A",
		borderRadius: 8,
		padding: "7px 11px",
		fontSize: "0.74rem",
		fontWeight: 900,
		cursor: "pointer"
	},
	rawBox: {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
		gap: 8
	},
	rawItem: {
		border: "1px solid #E2E8F0",
		borderRadius: 8,
		padding: 8,
		background: "#FFFFFF"
	},
	rawKey: {
		color: "#64748B",
		fontSize: "0.66rem",
		fontWeight: 900
	},
	rawValue: {
		color: "#0F172A",
		fontSize: "0.72rem",
		fontWeight: 750,
		marginTop: 3,
		wordBreak: "break-word"
	},
	auditTableWrap: {
		maxHeight: 260,
		overflow: "auto",
		border: "1px solid #9DB7E6",
		borderRadius: 4,
		background: "#FFFFFF"
	},
	auditTable: {
		width: "100%",
		borderCollapse: "collapse",
		minWidth: 360
	},
	auditTh: {
		position: "sticky",
		top: 0,
		background: "#0F2A57",
		color: "#FFFFFF",
		fontSize: "0.68rem",
		fontWeight: 950,
		padding: "8px 10px",
		borderBottom: "1px solid #9DB7E6",
		borderRight: "1px solid #9DB7E6",
		textAlign: "left"
	},
	auditTd: {
		color: "#FFFFFF",
		fontSize: "0.68rem",
		fontWeight: 700,
		padding: "7px 10px",
		borderBottom: "1px solid #9DB7E6",
		borderRight: "1px solid #9DB7E6",
		verticalAlign: "top",
		background: "#245FB9",
		maxWidth: 280,
		wordBreak: "break-word"
	},
	emptyCell: {
		padding: 30,
		textAlign: "center",
		color: "#64748B",
		fontWeight: 850,
		fontSize: "0.8rem"
	}
};
export { OldLogbook as default };
