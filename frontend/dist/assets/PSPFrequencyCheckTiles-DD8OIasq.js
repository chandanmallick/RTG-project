import { I as createLucideIcon, d as TrendingUp, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
// node_modules/lucide-react/dist/esm/icons/gauge.js
/**
* lucide-react v0.284.0 - ISC
*/
var Gauge = createLucideIcon("Gauge", [["path", {
	d: "m12 14 4-4",
	key: "9kzdfg"
}], ["path", {
	d: "M3.34 19a10 10 0 1 1 17.32 0",
	key: "19p75a"
}]]);
// node_modules/lucide-react/dist/esm/icons/trending-down.js
/**
* lucide-react v0.284.0 - ISC
*/
var TrendingDown = createLucideIcon("TrendingDown", [["polyline", {
	points: "22 17 13.5 8.5 8.5 13.5 2 7",
	key: "1r2t7k"
}], ["polyline", {
	points: "16 17 22 17 22 11",
	key: "11uiuu"
}]]);
// src/components/ui/PSPFrequencyCheckTiles.jsx
var import_jsx_runtime = require_jsx_runtime();
var formatPercent = (value) => {
	const parsed = Number(value);
	if (!Number.isFinite(parsed)) return "-";
	return `${parsed.toLocaleString("en-IN", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	})}%`;
};
var formatFreq = (value) => {
	const parsed = Number(value);
	if (!Number.isFinite(parsed)) return "-";
	return parsed.toLocaleString("en-IN", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	});
};
function PSPFrequencyCheckTiles({ data, onOpenTrend }) {
	if (!data) return null;
	const maxMin = data.max_min || {};
	const total = Number(data.total_band_percent);
	const totalOk = Number.isFinite(total) && Math.abs(total - 100) <= .05;
	const freqTiles = [{
		label: "Max Freq",
		value: formatFreq(maxMin.max_freq),
		meta: maxMin.max_time || "-",
		color: "#DC2626",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 16 })
	}, {
		label: "Min Freq",
		value: formatFreq(maxMin.min_freq),
		meta: maxMin.min_time || "-",
		color: "#2563EB",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingDown, { size: 16 })
	}];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "theme-glass-card p-2 mb-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "d-flex align-items-center justify-content-between gap-2 flex-wrap mb-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "h6 fw-bold mb-0 text-dark d-flex align-items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, {
					size: 16,
					className: "text-success"
				}), "Frequency Check"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "small text-muted mb-0",
				style: { fontSize: "0.73rem" },
				children: "FREQ4 below band, FREQ5 within band, FREQ7 above band. Sum should be 100%."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "btn btn-sm theme-btn-outline py-1",
				onClick: onOpenTrend,
				style: { fontSize: "0.72rem" },
				children: "Historical Max/Min Trend"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "d-grid",
			style: {
				gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
				gap: "8px"
			},
			children: [
				(data.bands || []).map((band) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-3 border bg-white",
					style: {
						borderLeft: `4px solid ${band.color}`,
						padding: "8px 10px"
					},
					title: `${band.logic} | ${band.source_key}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "d-flex justify-content-between align-items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "fw-bold text-dark text-truncate",
								style: { fontSize: "0.78rem" },
								children: band.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-secondary text-truncate",
								style: { fontSize: "0.67rem" },
								children: band.logic
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "fw-bold",
							style: {
								color: band.color,
								fontSize: "1rem",
								whiteSpace: "nowrap"
							},
							children: formatPercent(band.value)
						})]
					})
				}, band.key)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-3 border bg-light",
					style: { padding: "8px 10px" },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "d-flex justify-content-between align-items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "small text-muted fw-bold",
							style: { fontSize: "0.7rem" },
							children: "Band Total"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-secondary",
							style: { fontSize: "0.64rem" },
							children: "FREQ4+5+7"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `fw-bold ${totalOk ? "text-success" : "text-danger"}`,
							style: { fontSize: "1rem" },
							children: formatPercent(data.total_band_percent)
						})]
					})
				}),
				freqTiles.map((tile) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-3 border bg-white",
					style: { padding: "8px 10px" },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "d-flex align-items-center justify-content-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "small text-muted fw-bold",
							style: { fontSize: "0.7rem" },
							children: tile.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-secondary",
							style: { fontSize: "0.66rem" },
							children: tile.meta
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex align-items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								style: { color: tile.color },
								children: tile.icon
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "fw-bold text-dark",
								style: { fontSize: "1rem" },
								children: tile.value
							})]
						})]
					})
				}, tile.label))
			]
		})]
	});
}
export { PSPFrequencyCheckTiles as default };
