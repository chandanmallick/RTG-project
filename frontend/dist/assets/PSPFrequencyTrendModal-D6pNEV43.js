import { g as RefreshCw, l as X, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
import { i as Legend, r as CartesianGrid, t as YAxis } from "./YAxis-Ba2J415H.js";
import { t as Line } from "./Line-BvxH0u2Z.js";
import { t as LineChart } from "./LineChart-CXoW6f9V.js";
import { $ as Tooltip, In as ResponsiveContainer, l as XAxis } from "./CartesianChart-uV0Y__RL.js";
import { t as CalendarInput } from "./CalendarInput-CYi6MMXB.js";
// src/components/ui/PSPFrequencyTrendModal.jsx
var import_jsx_runtime = require_jsx_runtime();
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
var formatFreq = (value) => {
	const parsed = Number(value);
	if (!Number.isFinite(parsed)) return "-";
	return parsed.toLocaleString("en-IN", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	});
};
function PSPFrequencyTrendModal({ open, onClose, data, loading, error, startDate, endDate, onStartDateChange, onEndDateChange, onLoad }) {
	if (!open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "modal fade show d-block",
		style: {
			backgroundColor: "rgba(15, 23, 42, 0.45)",
			backdropFilter: "blur(4px)"
		},
		onClick: onClose,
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
						children: "Frequency Max/Min Historical Trend"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "small text-muted mb-0",
						children: "Source: pspFrequencyProfileMaxMin.MAX_FREQ / MIN_FREQ."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "btn btn-sm theme-btn-outline",
						onClick: onClose,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "modal-body pt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "d-flex align-items-end gap-2 flex-wrap mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: { minWidth: "240px" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "form-label small fw-bold text-secondary mb-1",
								children: "Date Range"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
								mode: "range",
								className: "form-control theme-input",
								value: startDate,
								endValue: endDate,
								onRangeChange: (start, end) => {
									onStartDateChange(start);
									onEndDateChange(end);
								}
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "btn theme-btn-primary d-flex align-items-center gap-2",
							onClick: onLoad,
							disabled: loading,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
								size: 14,
								className: loading ? "animate-spin-custom" : ""
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Load Trend" })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-3 border bg-white p-2",
						style: { height: "420px" },
						children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex align-items-center justify-content-center h-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "spinner-border text-success spinner-border-sm me-2",
								role: "status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "small fw-bold text-secondary",
								children: "Loading frequency trend..."
							})]
						}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "alert alert-warning mb-0",
							children: error
						}) : !data?.data?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "d-flex align-items-center justify-content-center h-100 text-muted fw-semibold",
							children: "No frequency trend data found for selected range."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
								data: data.data,
								margin: {
									top: 12,
									right: 20,
									left: 0,
									bottom: 8
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										strokeDasharray: "3 3",
										stroke: "#E2E8F0"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "date",
										tickFormatter: formatDate,
										tick: { fontSize: 11 }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										domain: ["dataMin - 0.05", "dataMax + 0.05"],
										tick: { fontSize: 11 }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
										labelFormatter: formatDate,
										formatter: (value, name) => [formatFreq(value), name]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {}),
									(data.series || []).map((series) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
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
	});
}
export { PSPFrequencyTrendModal as default };
