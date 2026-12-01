import { i as Cell } from "./tooltipContext-D7ak57jE.js";
import { i as Pie, t as PieChart } from "./PieChart-DEmNVXX4.js";
import { $ as Tooltip, In as ResponsiveContainer } from "./CartesianChart-uV0Y__RL.js";
import { t as Info } from "./info-BXQ4kaMx.js";
import { I as createLucideIcon, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
// node_modules/lucide-react/dist/esm/icons/layers-3.js
/**
* lucide-react v0.284.0 - ISC
*/
var Layers3 = createLucideIcon("Layers3", [
	["path", {
		d: "m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",
		key: "8b97xw"
	}],
	["path", {
		d: "m6.08 9.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59",
		key: "1e5n1m"
	}],
	["path", {
		d: "m6.08 14.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59",
		key: "1iwflc"
	}]
]);
// src/components/PSPStateGenerationSources.jsx
var import_jsx_runtime = require_jsx_runtime();
var SOURCES = [
	{
		key: "thermal",
		label: "Thermal",
		color: "#E28743"
	},
	{
		key: "hydro",
		label: "Hydro",
		color: "#2563EB"
	},
	{
		key: "wind",
		label: "Wind",
		color: "#14B8A6"
	},
	{
		key: "solar",
		label: "Solar",
		color: "#FBBF24"
	},
	{
		key: "small_hydro",
		label: "Small Hydro",
		color: "#60A5FA"
	},
	{
		key: "others",
		label: "Others",
		color: "#8B5CF6"
	}
];
var fmt = (value, digits = 2) => {
	const num = Number(value);
	if (!Number.isFinite(num)) return "-";
	return num.toLocaleString("en-IN", {
		maximumFractionDigits: digits,
		minimumFractionDigits: 0
	});
};
function PSPStateGenerationSources({ data, loading }) {
	const states = data?.states || [];
	const composition = (data?.composition || []).filter((item) => item.abs_value > 0);
	const totals = data?.totals || {};
	const maxGeneration = Math.max(...states.map((item) => Number(item.generation_abs_total || 0)), 1);
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "theme-glass-card p-4 h-100 d-flex align-items-center justify-content-center",
		style: { minHeight: 360 },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "spinner-border text-success spinner-border-sm",
			role: "status"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-secondary small ms-2",
			children: "Loading generation source mix..."
		})]
	});
	if (!data?.has_data || states.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "theme-glass-card p-4 h-100 d-flex align-items-center justify-content-center",
		style: { minHeight: 360 },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-center text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
				size: 28,
				className: "mb-2 opacity-50"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fw-bold",
				children: "No state generation source data available."
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "theme-glass-card p-4 h-100",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "d-flex align-items-start justify-content-between gap-3 mb-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
				className: "h6 fw-bold mb-0 text-dark d-flex align-items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers3, {
					size: 16,
					className: "text-success"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "State Wise Generation Source" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "small text-muted mb-0",
				style: { fontSize: "0.72rem" },
				children: ["PSP state load details source mix, drawal schedule and UI for ", data.date]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-end small",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-muted fw-semibold",
					children: "Generation Total"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "fw-bold text-success",
					children: [fmt(totals.generation_total), " MU"]
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "row g-3 align-items-stretch",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "col-12 col-xl-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "d-flex flex-column gap-2",
					children: states.map((state) => {
						const totalWidth = Math.max(Number(state.generation_abs_total || 0) / maxGeneration * 100, state.generation_abs_total ? 5 : 0);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-3 border bg-white p-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "fw-bold text-dark text-end",
										style: {
											width: 110,
											fontSize: "0.72rem",
											lineHeight: 1.1
										},
										children: state.state
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-grow-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "d-flex align-items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "position-relative flex-grow-1 rounded-pill overflow-hidden",
												style: {
													height: 22,
													background: "#EEF2F7"
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "d-flex h-100",
													style: {
														width: `${totalWidth}%`,
														minWidth: state.generation_abs_total ? 28 : 0
													},
													children: SOURCES.map((source) => {
														const value = Number(state[source.key] || 0);
														const width = state.generation_abs_total > 0 ? Math.abs(value) / state.generation_abs_total * 100 : 0;
														if (!width) return null;
														return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															title: `${source.label}: ${fmt(value)} MU`,
															style: {
																width: `${width}%`,
																background: value < 0 ? "#DC2626" : source.color,
																minWidth: width > 0 ? 4 : 0
															}
														}, source.key);
													})
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-end",
												style: { width: 86 },
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "fw-bold text-success",
													style: { fontSize: "0.75rem" },
													children: [fmt(state.generation_total), " MU"]
												})
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "d-flex flex-wrap gap-2 mt-1 ps-1",
											children: SOURCES.filter((source) => Number(state[source.key] || 0) !== 0).map((source) => {
												const value = Number(state[source.key] || 0);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "small fw-semibold",
													style: {
														color: value < 0 ? "#DC2626" : source.color,
														fontSize: "0.65rem"
													},
													children: [
														source.label,
														": ",
														fmt(value)
													]
												}, source.key);
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-none d-xxl-flex flex-column gap-1",
										style: { width: 136 },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "badge bg-light text-dark border text-start",
											children: ["Sch ", fmt(state.drawing_schedule)]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "badge bg-light border text-start",
											style: { color: Number(state.ui) >= 0 ? "#047857" : "#DC2626" },
											children: ["UI ", fmt(state.ui)]
										})]
									})
								]
							})
						}, state.state);
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "d-flex flex-wrap gap-2 mt-2",
					children: SOURCES.map((source) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "small fw-semibold d-inline-flex align-items-center gap-1 text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-circle d-inline-block",
							style: {
								width: 8,
								height: 8,
								background: source.color
							}
						}), source.label]
					}, source.key))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "col-12 col-xl-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "h-100 rounded-3 border bg-white p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "fw-bold text-dark mb-1",
							children: "Energy Composition"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "small text-muted mb-2",
							children: "Regional source contribution by magnitude"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: {
								width: "100%",
								height: 168
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (value, name, item) => [`${fmt(item?.payload?.value)} MU (${fmt(item?.payload?.percent, 1)}%)`, name] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
									data: composition.map((item) => ({
										name: item.name,
										value: item.abs_value,
										percent: item.percent,
										key: item.key
									})),
									dataKey: "value",
									nameKey: "name",
									innerRadius: 44,
									outerRadius: 68,
									paddingAngle: 2,
									children: composition.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: SOURCES.find((source) => source.key === item.key)?.color || "#64748B" }, item.key))
								})] })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2",
							style: {
								maxHeight: 124,
								overflowY: "auto"
							},
							children: composition.map((item) => {
								const source = SOURCES.find((entry) => entry.key === item.key);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex justify-content-between align-items-center py-1 border-bottom border-light-subtle",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "small text-muted d-flex align-items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-circle d-inline-block",
											style: {
												width: 8,
												height: 8,
												background: source?.color || "#64748B"
											}
										}), item.name]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "small fw-bold text-dark",
										children: [fmt(item.value), " MU"]
									})]
								}, item.key);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "row g-2 mt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "col-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-3 bg-light border p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-muted fw-semibold",
										style: { fontSize: "0.62rem" },
										children: "DRAWAL SCH"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "fw-bold text-dark",
										children: fmt(totals.drawing_schedule)
									})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "col-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-3 bg-light border p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-muted fw-semibold",
										style: { fontSize: "0.62rem" },
										children: "UI"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "fw-bold",
										style: { color: Number(totals.ui) >= 0 ? "#047857" : "#DC2626" },
										children: fmt(totals.ui)
									})]
								})
							})]
						})
					]
				})
			})]
		})]
	});
}
export { PSPStateGenerationSources as default };
