// src/theme/chartTheme.js
var CHART_COLORS = [
	"#0057B7",
	"#0F6FDB",
	"#00A3E0",
	"#00A3E0",
	"#FFB300",
	"#E91E63",
	"#687280",
	"#DC2626",
	"#08103A"
];
var CHART_GRID_PROPS = {
	stroke: "#E2E8F0",
	strokeDasharray: "3 3"
};
var CHART_AXIS_PROPS = {
	axisLine: { stroke: "#CBD5E1" },
	tickLine: { stroke: "#CBD5E1" },
	tick: {
		fill: "#64748B",
		fontSize: 11,
		fontWeight: 600
	}
};
var CHART_TOOLTIP_PROPS = {
	contentStyle: {
		background: "#FFFFFF",
		border: "1px solid #E2E8F0",
		borderRadius: 8,
		boxShadow: "0 10px 26px rgba(15, 23, 42, 0.12)",
		color: "#0F172A",
		fontSize: 12
	},
	labelStyle: {
		color: "#0057B7",
		fontWeight: 700
	}
};
export { CHART_TOOLTIP_PROPS as i, CHART_COLORS as n, CHART_GRID_PROPS as r, CHART_AXIS_PROPS as t };
