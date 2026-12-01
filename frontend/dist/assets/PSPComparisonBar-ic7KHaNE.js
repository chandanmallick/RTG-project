import { t as Tooltip } from "./Tooltip-DEgxCZ9V.js";
import { zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
// src/components/ui/PSPComparisonBar.jsx
var import_jsx_runtime = require_jsx_runtime();
var numberFormat = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });
var formatDate = (value) => {
	if (!value) return "Not available";
	const parts = String(value).slice(0, 10).split("-");
	if (parts.length !== 3) return String(value);
	const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
	if (Number.isNaN(date.getTime())) return String(value);
	return date.toLocaleDateString("en-GB", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	});
};
var formatMoment = (date, time, isEnergy) => {
	const dateLabel = formatDate(date);
	if (isEnergy) return `${dateLabel} • Daily total`;
	return `${dateLabel}${time ? ` • ${time}` : ""}`;
};
function PSPComparisonBar({ state, daily, high, unit, metric, dailyDate, dailyTime, highDate, highTime, labelWidth = "112px" }) {
	const dailyValue = Number(daily || 0);
	const highValue = Number(high || 0);
	const pct = highValue > 0 ? Math.min(100, dailyValue / highValue * 100) : 0;
	const isEnergy = metric === "Energy";
	const tooltip = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "psp-comparison-tooltip-content",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "psp-comparison-tooltip-title",
				children: [
					state,
					" — ",
					metric
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "psp-comparison-tooltip-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "psp-comparison-tooltip-dot is-daily" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
					"Yesterday: ",
					numberFormat.format(dailyValue),
					" ",
					unit
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatMoment(dailyDate, dailyTime, isEnergy) })] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "psp-comparison-tooltip-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "psp-comparison-tooltip-dot is-high" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
					"So far highest: ",
					numberFormat.format(highValue),
					" ",
					unit
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatMoment(highDate, highTime, isEnergy) })] })]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
		arrow: true,
		placement: "top",
		title: tooltip,
		enterDelay: 120,
		slotProps: {
			tooltip: { sx: {
				p: 0,
				maxWidth: "none",
				bgcolor: "transparent"
			} },
			arrow: { sx: { color: "#08103A" } }
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "psp-comparison-row",
			style: { gridTemplateColumns: `${labelWidth} minmax(0, 1fr) 118px` },
			tabIndex: 0,
			"aria-label": `${state} ${metric} comparison`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "psp-comparison-label",
					title: state,
					children: state === "WEST BENGAL" ? "W. Bengal" : state
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "psp-comparison-track",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "psp-comparison-fill",
						style: { width: `${pct}%` }
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "psp-comparison-high-label",
						children: [
							numberFormat.format(highValue),
							" ",
							unit
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "psp-comparison-values",
					children: [
						numberFormat.format(dailyValue),
						" / ",
						numberFormat.format(highValue),
						" ",
						unit
					]
				})
			]
		})
	});
}
export { PSPComparisonBar as t };
