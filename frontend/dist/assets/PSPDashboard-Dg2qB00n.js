const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PowerExchangeGraphic--lwOK0FM.js","assets/index-Deu2YKSe.js","assets/index-BQY3CUaN.css","assets/html2canvas-CHH1jSBd.js","assets/download-Do9QLVWB.js","assets/info-BXQ4kaMx.js","assets/api-vfkz3Qb2.js","assets/CalendarInput-CYi6MMXB.js","assets/chevron-left-VklV3Hlv.js","assets/chevron-right-BqE9wYS4.js","assets/PSPStateGenerationSources-ncgKQfED.js","assets/tooltipContext-D7ak57jE.js","assets/CartesianChart-uV0Y__RL.js","assets/PieChart-DEmNVXX4.js","assets/VoltageProfileMap-D_3j3D6i.js","assets/YAxis-Ba2J415H.js","assets/Line-BvxH0u2Z.js","assets/getRadiusAndStrokeWidthFromDot-BQZQJejf.js","assets/LineChart-CXoW6f9V.js","assets/PSPHighlightsReport-DQ2Sj9os.js","assets/jspdf.es.min-CODO_G4G.js","assets/PSPFrequencyCheckTiles-DD8OIasq.js","assets/PSPFrequencyTrendModal-D6pNEV43.js"])))=>i.map(i=>d[i]);
import { F as Activity, Fn as clsx, Jn as __toESM, K as useNavigate, P as AlertTriangle, T as Database, Un as require_react, c as Zap, d as TrendingUp, g as RefreshCw, j as Calendar, m as Search, n as AppShell, t as __vitePreload, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
import { t as CheckCircle } from "./check-circle-CELjUR8C.js";
import { t as AlertCircle } from "./alert-circle-DCtMvIfg.js";
import { t as Sparkles } from "./sparkles-CLwXdRlI.js";
import { t as Info } from "./info-BXQ4kaMx.js";
import { t as ArrowLeft } from "./arrow-left-DLiUQ2bS.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as PieChart } from "./pie-chart-TfD6mBGH.js";
import { $ as Tooltip, Ar as svgPropertiesAndEvents, Et as selectAxisScale, In as ResponsiveContainer, J as CartesianLabelFromLabelProp, Or as Layer, Rn as useIsPanorama, W as LabelList, _ as addDot, _n as Sector, ar as useAppDispatch, dr as resolveDefaultProps, g as useClipPathId, l as XAxis, on as DefaultZIndexes, or as useAppSelector, q as CartesianLabelContextProvider, tt as ZIndexLayer, xr as isNumOrStr, y as removeDot } from "./CartesianChart-uV0Y__RL.js";
import { t as AreaChart } from "./AreaChart-CmJbq_CN.js";
import { t as Area } from "./Area-CRPxiU9d.js";
import { t as LineChart } from "./LineChart-CXoW6f9V.js";
import { t as Line } from "./Line-BvxH0u2Z.js";
import { n as Bar, t as BarChart } from "./BarChart-Anm3OPvM.js";
import { i as Pie, t as PieChart$1 } from "./PieChart-DEmNVXX4.js";
import { i as Cell } from "./tooltipContext-D7ak57jE.js";
import { i as Legend, r as CartesianGrid, t as YAxis } from "./YAxis-Ba2J415H.js";
import { n as CartesianScaleHelperImpl, t as ReferenceLine } from "./ReferenceLine-D5ShYdAL.js";
import { i as Dot } from "./getRadiusAndStrokeWidthFromDot-BQZQJejf.js";
import { t as API } from "./api-vfkz3Qb2.js";
import { t as CalendarInput } from "./CalendarInput-CYi6MMXB.js";
import { t as PSPComparisonBar } from "./PSPComparisonBar-ic7KHaNE.js";
import { n as CHART_COLORS, r as CHART_GRID_PROPS } from "./chartTheme-kHqWcmxv.js";
// node_modules/recharts/es6/cartesian/ReferenceDot.js
var import_react = /* @__PURE__ */ __toESM(require_react());
function ownKeys(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
			_defineProperty(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
function _defineProperty(e, r, t) {
	return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
function _toPropertyKey(t) {
	var i = _toPrimitive(t, "string");
	return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive(t, r) {
	if ("object" != typeof t || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != typeof i) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
function _extends() {
	return _extends = Object.assign ? Object.assign.bind() : function(n) {
		for (var e = 1; e < arguments.length; e++) {
			var t = arguments[e];
			for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
		}
		return n;
	}, _extends.apply(null, arguments);
}
var useCoordinate = (x, y, xAxisId, yAxisId, ifOverflow) => {
	var isX = isNumOrStr(x);
	var isY = isNumOrStr(y);
	var isPanorama = useIsPanorama();
	var xAxisScale = useAppSelector((state) => selectAxisScale(state, "xAxis", xAxisId, isPanorama));
	var yAxisScale = useAppSelector((state) => selectAxisScale(state, "yAxis", yAxisId, isPanorama));
	if (!isX || !isY || xAxisScale == null || yAxisScale == null) return null;
	var scales = new CartesianScaleHelperImpl({
		x: xAxisScale,
		y: yAxisScale
	});
	var result = scales.map({
		x,
		y
	}, { position: "middle" });
	if (ifOverflow === "discard" && !scales.isInRange(result)) return null;
	return result;
};
function ReportReferenceDot(props) {
	var dispatch = useAppDispatch();
	(0, import_react.useEffect)(() => {
		dispatch(addDot(props));
		return () => {
			dispatch(removeDot(props));
		};
	});
	return null;
}
var renderDot = (option, props) => {
	var dot;
	if (/*#__PURE__*/ import_react.isValidElement(option)) dot = /*#__PURE__*/ import_react.cloneElement(option, props);
	else if (typeof option === "function") dot = option(props);
	else dot = /*#__PURE__*/ import_react.createElement(Dot, _extends({}, props, {
		cx: props.cx,
		cy: props.cy,
		className: "recharts-reference-dot-dot"
	}));
	return dot;
};
function ReferenceDotImpl(props) {
	var { x, y, r } = props;
	var clipPathId = useClipPathId();
	var coordinate = useCoordinate(x, y, props.xAxisId, props.yAxisId, props.ifOverflow);
	if (!coordinate) return null;
	var { x: cx, y: cy } = coordinate;
	var { shape, className, ifOverflow } = props;
	var dotProps = _objectSpread(_objectSpread({ clipPath: ifOverflow === "hidden" ? "url(#".concat(clipPathId, ")") : void 0 }, svgPropertiesAndEvents(props)), {}, {
		cx: cx !== null && cx !== void 0 ? cx : void 0,
		cy: cy !== null && cy !== void 0 ? cy : void 0
	});
	return /*#__PURE__*/ import_react.createElement(ZIndexLayer, { zIndex: props.zIndex }, /*#__PURE__*/ import_react.createElement(Layer, { className: clsx("recharts-reference-dot", className) }, renderDot(shape, dotProps), /*#__PURE__*/ import_react.createElement(CartesianLabelContextProvider, {
		x: cx - r,
		y: cy - r,
		width: 2 * r,
		height: 2 * r,
		upperWidth: 2 * r,
		lowerWidth: 2 * r
	}, /*#__PURE__*/ import_react.createElement(CartesianLabelFromLabelProp, { label: props.label }), props.children)));
}
var referenceDotDefaultProps = {
	ifOverflow: "discard",
	xAxisId: 0,
	yAxisId: 0,
	r: 10,
	label: false,
	fill: "#fff",
	stroke: "#ccc",
	fillOpacity: 1,
	strokeWidth: 1,
	zIndex: DefaultZIndexes.scatter
};
/**
* Draws a circle on the chart to highlight a specific point.
*
* This component, unlike {@link Dot} or {@link https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/circle circle}, is aware of the cartesian coordinate system,
* so you specify its center by using data coordinates instead of pixels.
*
* ReferenceDot will calculate the pixels based on the provided data coordinates.
*
* If you prefer to render dots using pixels rather than data coordinates,
* consider using the {@link Dot} component instead.
*
* @provides CartesianLabelContext
* @consumes CartesianChartContext
*/
function ReferenceDot(outsideProps) {
	var props = resolveDefaultProps(outsideProps, referenceDotDefaultProps);
	var { x, y, r, ifOverflow, yAxisId, xAxisId } = props;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement(ReportReferenceDot, {
		y,
		x,
		r,
		yAxisId,
		xAxisId,
		ifOverflow
	}), /*#__PURE__*/ import_react.createElement(ReferenceDotImpl, props));
}
ReferenceDot.displayName = "ReferenceDot";
// src/pages/PSPDashboard.jsx
var import_jsx_runtime = require_jsx_runtime();
var PowerExchangeGraphic = (0, import_react.lazy)(() => __vitePreload(() => import("./PowerExchangeGraphic--lwOK0FM.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9])));
var PSPStateGenerationSources = (0, import_react.lazy)(() => __vitePreload(() => import("./PSPStateGenerationSources-ncgKQfED.js"), __vite__mapDeps([10,11,12,1,2,13,5])));
var VoltageProfileMap = (0, import_react.lazy)(() => __vitePreload(() => import("./VoltageProfileMap-D_3j3D6i.js"), __vite__mapDeps([14,1,2,9,15,12,16,17,18,6,7,8])));
var PSPHighlightsReport = (0, import_react.lazy)(() => __vitePreload(() => import("./PSPHighlightsReport-DQ2Sj9os.js"), __vite__mapDeps([19,1,2,3,20])));
var PSPFrequencyCheckTiles = (0, import_react.lazy)(() => __vitePreload(() => import("./PSPFrequencyCheckTiles-DD8OIasq.js"), __vite__mapDeps([21,1,2])));
var PSPFrequencyTrendModal = (0, import_react.lazy)(() => __vitePreload(() => import("./PSPFrequencyTrendModal-D6pNEV43.js"), __vite__mapDeps([22,1,2,15,12,16,17,18,7,8,9])));
var DONUT_COLORS = CHART_COLORS;
var NLDC_DEMAND_LINES = [
	{
		key: "ALL INDIA",
		label: "All India",
		color: "#08103A",
		strokeWidth: 3.2
	},
	{
		key: "NR",
		label: "NR",
		color: "#0057B7"
	},
	{
		key: "WR",
		label: "WR",
		color: "#FFB300"
	},
	{
		key: "SR",
		label: "SR",
		color: "#E91E63"
	},
	{
		key: "NER",
		label: "NER",
		color: "#009688"
	},
	{
		key: "ER",
		label: "ER",
		color: "#006845"
	}
];
var NLDC_DEMAND_COMPONENTS = [{
	key: "solar",
	label: "Solar Max",
	suffix: "__solar",
	maxKey: "max_solar",
	yearlyMaxKey: "yearly_max_solar",
	strokeDasharray: "5 4"
}, {
	key: "non_solar",
	label: "Non-solar Max",
	suffix: "__non_solar",
	maxKey: "max_non_solar",
	yearlyMaxKey: "yearly_max_non_solar",
	strokeDasharray: "2 3"
}];
var NLDC_GENERATION_COMPONENTS = [
	{
		key: "AI_TH",
		label: "Thermal",
		color: "#EF4444"
	},
	{
		key: "AI_HYD",
		label: "Hydro",
		color: "#2563EB"
	},
	{
		key: "AI_WIND",
		label: "Wind",
		color: "#16A34A"
	},
	{
		key: "AI_SOLAR",
		label: "Solar",
		color: "#F59E0B"
	},
	{
		key: "AI_GAS",
		label: "Gas",
		color: "#64748B"
	},
	{
		key: "AI_NUC",
		label: "Nuclear",
		color: "#7C3AED"
	},
	{
		key: "AI_OTHERS",
		label: "Others",
		color: "#94A3B8"
	},
	{
		key: "AI_PSP",
		label: "Pump",
		color: "#0F766E"
	},
	{
		key: "AI_BESS",
		label: "BESS",
		color: "#DB2777"
	},
	{
		key: "NET_TRANSNATIONAL_EXCHANGE",
		label: "Transnational Exchange",
		color: "#8B5CF6"
	}
];
var formatIsoLocal = (dateObj) => `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, "0")}-${String(dateObj.getDate()).padStart(2, "0")}`;
var defaultPspDate = () => {
	const dateObj = /* @__PURE__ */ new Date();
	dateObj.setDate(dateObj.getDate() - 1);
	return formatIsoLocal(dateObj);
};
var NldcYearlyMarkerLabel = ({ viewBox, marker }) => {
	if (!viewBox || !marker) return null;
	const lane = marker.labelLane || 0;
	const offsets = [
		{
			dx: -58,
			dy: -42
		},
		{
			dx: 46,
			dy: -28
		},
		{
			dx: -58,
			dy: 28
		},
		{
			dx: 46,
			dy: 42
		}
	];
	const { dx, dy } = offsets[lane % offsets.length];
	const label = marker.labelText || "";
	const width = Math.max(86, label.length * 6.2 + 14);
	const height = 28;
	const x = viewBox.x + dx;
	const y = viewBox.y + dy;
	const rectX = dx < 0 ? x - width : x;
	const textX = rectX + width / 2;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: viewBox.x,
			y1: viewBox.y,
			x2: textX,
			y2: y + height / 2,
			stroke: marker.color,
			strokeWidth: 1,
			strokeOpacity: .55
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: rectX,
			y,
			width,
			height,
			rx: 5,
			fill: "#FFFFFF",
			stroke: marker.color,
			strokeOpacity: .8
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
			x: textX,
			y: y + 11,
			textAnchor: "middle",
			fill: marker.color,
			fontSize: 9,
			fontWeight: 800,
			children: marker.labelTitle
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
			x: textX,
			y: y + 22,
			textAnchor: "middle",
			fill: "#334155",
			fontSize: 9,
			fontWeight: 700,
			children: marker.labelValue
		})
	] });
};
var WidgetLoader = ({ minHeight = 120, label = "Loading..." }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "theme-glass-card bg-white d-flex align-items-center justify-content-center",
	style: { minHeight },
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "spinner-border text-success spinner-border-sm me-2",
		role: "status"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "small fw-bold text-secondary",
		children: label
	})]
});
var yearsInRange = (startDate, endDate) => {
	const startYear = Number(String(startDate || "").slice(0, 4));
	const endYear = Number(String(endDate || "").slice(0, 4));
	if (!Number.isFinite(startYear) || !Number.isFinite(endYear) || startYear > endYear) return [];
	return Array.from({ length: endYear - startYear + 1 }, (_, index) => String(startYear + index));
};
var toIsoDate = (value) => {
	if (!value) return "";
	const parts = String(value).trim().split("-");
	if (parts.length !== 3) return "";
	const year = Number(parts[0]);
	const month = Number(parts[1]) - 1;
	const day = Number(parts[2]);
	const dateObj = new Date(year, month, day);
	if (Number.isNaN(dateObj.getTime())) return "";
	return formatIsoLocal(dateObj);
};
var addDays = (dateStr, days) => {
	const iso = toIsoDate(dateStr);
	if (!iso) return "";
	const [year, month, day] = iso.split("-").map(Number);
	const dateObj = new Date(year, month - 1, day);
	dateObj.setDate(dateObj.getDate() + days);
	return formatIsoLocal(dateObj);
};
var formatDisplayDate = (dateStr) => {
	if (!dateStr) return "-";
	const parts = String(dateStr).trim().split("-");
	if (parts.length !== 3) return dateStr;
	const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
	if (Number.isNaN(dateObj.getTime())) return dateStr;
	return dateObj.toLocaleDateString("en-GB", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	}).replace(/ /g, "-");
};
var renderActiveShape = (props) => {
	const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value } = props;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
			x: cx,
			y: cy - 8,
			textAnchor: "middle",
			fill: "#022726",
			fontSize: 22,
			fontWeight: "700",
			children: value.toFixed(1)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
			x: cx,
			y: cy + 14,
			textAnchor: "middle",
			fill: "#0B453A",
			fontSize: 11,
			fontWeight: "500",
			children: "MU"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sector, {
			cx,
			cy,
			innerRadius: innerRadius - 3,
			outerRadius: outerRadius + 6,
			startAngle,
			endAngle,
			fill,
			opacity: .9
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sector, {
			cx,
			cy,
			startAngle,
			endAngle,
			innerRadius: outerRadius + 8,
			outerRadius: outerRadius + 12,
			fill,
			opacity: .4
		})
	] });
};
var DonutTooltip = ({ active, payload }) => {
	if (active && payload && payload.length > 0) {
		const data = payload[0];
		const val = data.value;
		const pct = data.payload?.percent !== void 0 ? data.payload.percent * 100 : data.percent * 100;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white text-dark p-2.5",
			style: {
				borderRadius: "10px",
				border: "1px solid rgba(2, 39, 38, 0.15)",
				boxShadow: "0 6px 16px rgba(0, 0, 0, 0.08)",
				fontSize: "0.78rem",
				textAlign: "left"
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "fw-bold d-block mb-1",
					style: { color: "#022726" },
					children: data.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "fw-bold text-success",
					style: { color: "#03624C" },
					children: [val.toFixed(2), " MU"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-secondary ms-1.5 font-monospace",
					children: [
						"(",
						pct.toFixed(1),
						"%)"
					]
				})
			]
		});
	}
	return null;
};
var CustomTooltip = ({ active, payload }) => {
	if (active && payload && payload.length > 0) {
		const data = payload[0].payload;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white text-dark p-3",
			style: {
				minWidth: "280px",
				borderRadius: "12px",
				border: "1px solid rgba(2, 39, 38, 0.15)",
				boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)"
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-flex justify-content-between align-items-center mb-2 pb-1.5 border-bottom border-light text-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "fw-bold text-success-emphasis",
						style: {
							fontSize: "1.05rem",
							color: "#022726"
						},
						children: data.state
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-secondary small fw-medium",
						children: data.time
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 text-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "small text-muted d-block uppercase-label",
							style: { fontSize: "0.68rem" },
							children: "Peak Demand Met"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "fw-bold text-success",
							style: {
								fontSize: "1.25rem",
								color: "#03624C"
							},
							children: [data.maxDemand?.toLocaleString(), " MW"]
						}),
						data.loadshed > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-warning small fw-semibold ms-2",
							children: [
								"(LS: ",
								data.loadshed,
								" MW)"
							]
						}),
						data.peakDate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-muted small mt-0.5",
							style: { fontSize: "0.72rem" },
							children: ["Date: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "fw-semibold text-dark",
								children: data.peakDate
							})]
						}),
						data.prevPeak && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1.5 p-2 rounded bg-light border border-light-subtle",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "d-block text-secondary uppercase-label",
									style: { fontSize: "0.62rem" },
									children: "Previous High Record"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "fw-semibold text-dark small",
									children: [data.prevPeak.max_demand?.toLocaleString(), " MW"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted small ms-1",
									style: { fontSize: "0.7rem" },
									children: ["on ", data.prevPeak.date]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "small text-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-1 text-uppercase fw-bold text-secondary border-bottom border-light pb-0.5",
							style: {
								fontSize: "0.62rem",
								letterSpacing: "0.05em"
							},
							children: "Internal Generation (Left Side)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex justify-content-between align-items-center mb-1",
							style: { color: "#1e293b" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-circle d-inline-block",
									style: {
										width: "8px",
										height: "8px",
										backgroundColor: "#9CA3AF"
									}
								}), "Thermal Gen:"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "fw-bold",
								children: [data.absThermal?.toLocaleString(), " MW"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex justify-content-between align-items-center mb-1",
							style: { color: "#1e293b" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-circle d-inline-block",
									style: {
										width: "8px",
										height: "8px",
										backgroundColor: "#2563EB"
									}
								}), "Hydro Gen:"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "fw-bold",
								children: [data.absHydro?.toLocaleString(), " MW"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex justify-content-between align-items-center mb-1",
							style: { color: "#1e293b" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-circle d-inline-block",
									style: {
										width: "8px",
										height: "8px",
										backgroundColor: "#FACC15"
									}
								}), "Solar Gen:"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "fw-bold",
								children: [data.absSolar?.toLocaleString(), " MW"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex justify-content-between align-items-center mb-1",
							style: { color: "#1e293b" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-circle d-inline-block",
									style: {
										width: "8px",
										height: "8px",
										backgroundColor: "#16A34A"
									}
								}), "BioGas Gen:"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "fw-bold",
								children: [data.absBiogas?.toLocaleString(), " MW"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex justify-content-between align-items-center mb-2.5",
							style: { color: "#1e293b" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-circle d-inline-block",
									style: {
										width: "8px",
										height: "8px",
										backgroundColor: "#DB2777"
									}
								}), "Nuclear Gen:"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "fw-bold",
								children: [data.absNuclear?.toLocaleString(), " MW"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-1 text-uppercase fw-bold text-secondary border-bottom border-light pb-0.5 mt-2.5",
							style: {
								fontSize: "0.62rem",
								letterSpacing: "0.05em"
							},
							children: "Portfolio & Deviation (Right Side)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex justify-content-between align-items-center mb-1",
							style: { color: "#1e293b" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-circle d-inline-block",
									style: {
										width: "8px",
										height: "8px",
										backgroundColor: "#F97316"
									}
								}), "ISGS Drawl:"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "fw-bold",
								children: [data.absIsgs?.toLocaleString(), " MW"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex justify-content-between align-items-center mb-1",
							style: { color: "#1e293b" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-circle d-inline-block",
									style: {
										width: "8px",
										height: "8px",
										backgroundColor: "#7C3AED"
									}
								}), "GNA Schedule:"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "fw-bold",
								children: [data.absGna?.toLocaleString(), " MW"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex justify-content-between align-items-center mb-1",
							style: { color: "#1e293b" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-circle d-inline-block",
									style: {
										width: "8px",
										height: "8px",
										backgroundColor: "#06B6D4"
									}
								}), "TGNA Schedule:"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "fw-bold",
								children: [data.absTgna?.toLocaleString(), " MW"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex justify-content-between align-items-center mb-1",
							style: { color: "#1e293b" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-circle d-inline-block",
									style: {
										width: "8px",
										height: "8px",
										backgroundColor: "#EC4899"
									}
								}), "iDAM Schedule:"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "fw-bold",
								children: [data.absIdam?.toLocaleString(), " MW"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex justify-content-between align-items-center mb-1",
							style: { color: "#1e293b" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-circle d-inline-block",
									style: {
										width: "8px",
										height: "8px",
										backgroundColor: "#FACC15"
									}
								}), "RTM Drawl:"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "fw-bold",
								children: [data.absRtm?.toLocaleString(), " MW"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex justify-content-between align-items-center",
							style: { color: "#1e293b" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-circle d-inline-block",
									style: {
										width: "8px",
										height: "8px",
										backgroundColor: "#64748B"
									}
								}), "DSM (Deviation):"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "fw-bold",
								style: { color: data.absDsm < 0 ? "#ef4444" : "#10b981" },
								children: [data.absDsm?.toLocaleString(), " MW"]
							})]
						})
					]
				})
			]
		});
	}
	return null;
};
function PSPDashboard({ highlightsOnly = false }) {
	const navigate = useNavigate();
	const loadSequenceRef = (0, import_react.useRef)(0);
	const [statusData, setStatusData] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [sourceRefreshLoading, setSourceRefreshLoading] = (0, import_react.useState)(false);
	const [sourceRefreshMessage, setSourceRefreshMessage] = (0, import_react.useState)(null);
	const [analyticsData, setAnalyticsData] = (0, import_react.useState)(null);
	const [analyticsLoading, setAnalyticsLoading] = (0, import_react.useState)(true);
	const [portfolioData, setPortfolioData] = (0, import_react.useState)(null);
	const [portfolioLoading, setPortfolioLoading] = (0, import_react.useState)(true);
	const [viewMode, setViewMode] = (0, import_react.useState)("current");
	const [highestRecords, setHighestRecords] = (0, import_react.useState)([]);
	const [highestLoading, setHighestLoading] = (0, import_react.useState)(true);
	const [activePieIndex, setActivePieIndex] = (0, import_react.useState)(0);
	const [energyData, setEnergyData] = (0, import_react.useState)(null);
	const [energyLoading, setEnergyLoading] = (0, import_react.useState)(true);
	const [energyBreakdownData, setEnergyBreakdownData] = (0, import_react.useState)(null);
	const [energyBreakdownLoading, setEnergyBreakdownLoading] = (0, import_react.useState)(true);
	const [stateGenSourceData, setStateGenSourceData] = (0, import_react.useState)(null);
	const [stateGenSourceLoading, setStateGenSourceLoading] = (0, import_react.useState)(true);
	const [energyModalOpen, setEnergyModalOpen] = (0, import_react.useState)(false);
	const [energyTrendModalOpen, setEnergyTrendModalOpen] = (0, import_react.useState)(false);
	const [energyTrendRows, setEnergyTrendRows] = (0, import_react.useState)([]);
	const [energyTrendLoading, setEnergyTrendLoading] = (0, import_react.useState)(false);
	const [energyTrendError, setEnergyTrendError] = (0, import_react.useState)("");
	const [energyTrendStart, setEnergyTrendStart] = (0, import_react.useState)("");
	const [energyTrendEnd, setEnergyTrendEnd] = (0, import_react.useState)("");
	const [selectedEnergyTrendKeys, setSelectedEnergyTrendKeys] = (0, import_react.useState)([
		"er",
		"bihar",
		"dvc",
		"jharkhand",
		"odisha",
		"sikkim",
		"west_bengal"
	]);
	const [energyTrendFocusKey, setEnergyTrendFocusKey] = (0, import_react.useState)("all");
	const [showEnergyTrendCallouts, setShowEnergyTrendCallouts] = (0, import_react.useState)(false);
	const defaultNldcDemandEnd = formatIsoLocal(/* @__PURE__ */ new Date(Date.now() - 864e5));
	const defaultNldcDemandStart = addDays(defaultNldcDemandEnd, -30);
	const [nldcDemandRows, setNldcDemandRows] = (0, import_react.useState)([]);
	const [nldcDemandRegions, setNldcDemandRegions] = (0, import_react.useState)([]);
	const [nldcDemandMode, setNldcDemandMode] = (0, import_react.useState)("daily");
	const [nldcDemandLoading, setNldcDemandLoading] = (0, import_react.useState)(false);
	const [nldcDemandError, setNldcDemandError] = (0, import_react.useState)("");
	const [nldcDemandStartDate, setNldcDemandStartDate] = (0, import_react.useState)(defaultNldcDemandStart);
	const [nldcDemandEndDate, setNldcDemandEndDate] = (0, import_react.useState)(defaultNldcDemandEnd);
	const [selectedNldcDemandKeys, setSelectedNldcDemandKeys] = (0, import_react.useState)(["ALL INDIA"]);
	const [nldcDemandViewMode, setNldcDemandViewMode] = (0, import_react.useState)("overall");
	const [selectedNldcDemandComponents, setSelectedNldcDemandComponents] = (0, import_react.useState)(["solar", "non_solar"]);
	const [nldcDemandUseSecondaryAxis, setNldcDemandUseSecondaryAxis] = (0, import_react.useState)(false);
	const [nldcDataModalOpen, setNldcDataModalOpen] = (0, import_react.useState)(false);
	const [nldcGenerationDate, setNldcGenerationDate] = (0, import_react.useState)(defaultNldcDemandEnd);
	const [nldcGenerationEndDate, setNldcGenerationEndDate] = (0, import_react.useState)(defaultNldcDemandEnd);
	const [selectedNldcGenerationKeys, setSelectedNldcGenerationKeys] = (0, import_react.useState)(NLDC_GENERATION_COMPONENTS.map((component) => component.key));
	const [nldcGenerationRows, setNldcGenerationRows] = (0, import_react.useState)([]);
	const [nldcGenerationComponents, setNldcGenerationComponents] = (0, import_react.useState)([]);
	const [nldcMaximumGenerationMix, setNldcMaximumGenerationMix] = (0, import_react.useState)(null);
	const [nldcGenerationMixModes, setNldcGenerationMixModes] = (0, import_react.useState)({});
	const [nldcGenerationMixMode, setNldcGenerationMixMode] = (0, import_react.useState)("peak_generation");
	const [nldcAllIndiaDemand, setNldcAllIndiaDemand] = (0, import_react.useState)(null);
	const [nldcGenerationLoading, setNldcGenerationLoading] = (0, import_react.useState)(false);
	const [nldcGenerationDownloading, setNldcGenerationDownloading] = (0, import_react.useState)(false);
	const [nldcGenerationError, setNldcGenerationError] = (0, import_react.useState)("");
	const [selectedState, setSelectedState] = (0, import_react.useState)(null);
	const [stationModalOpen, setStationModalOpen] = (0, import_react.useState)(false);
	const [stationModalData, setStationModalData] = (0, import_react.useState)(null);
	const [stationModalLoading, setStationModalLoading] = (0, import_react.useState)(false);
	const [modalOpen, setModalOpen] = (0, import_react.useState)(false);
	const [modalStatusData, setModalStatusData] = (0, import_react.useState)([]);
	const [modalLoading, setModalLoading] = (0, import_react.useState)(false);
	const [filterStart, setFilterStart] = (0, import_react.useState)("");
	const [filterEnd, setFilterEnd] = (0, import_react.useState)("");
	const [selectedDate, setSelectedDate] = (0, import_react.useState)(defaultPspDate);
	const [powerPositionData, setPowerPositionData] = (0, import_react.useState)([]);
	const [powerPositionLoading, setPowerPositionLoading] = (0, import_react.useState)(true);
	const [powerSystemData, setPowerSystemData] = (0, import_react.useState)(null);
	const [powerSystemLoading, setPowerSystemLoading] = (0, import_react.useState)(true);
	const [loadsheddingData, setLoadsheddingData] = (0, import_react.useState)(null);
	const [loadsheddingLoading, setLoadsheddingLoading] = (0, import_react.useState)(true);
	const [outageChangeData, setOutageChangeData] = (0, import_react.useState)(null);
	const [outageChangeLoading, setOutageChangeLoading] = (0, import_react.useState)(true);
	const [outageModalOpen, setOutageModalOpen] = (0, import_react.useState)(false);
	const [outageModalType, setOutageModalType] = (0, import_react.useState)("restored");
	const [exchangeData, setExchangeData] = (0, import_react.useState)(null);
	const [exchangeLoading, setExchangeLoading] = (0, import_react.useState)(true);
	const [voltageData, setVoltageData] = (0, import_react.useState)(null);
	const [voltageLoading, setVoltageLoading] = (0, import_react.useState)(true);
	const [highlightsModalOpen, setHighlightsModalOpen] = (0, import_react.useState)(Boolean(highlightsOnly));
	const [frequencyCheckData, setFrequencyCheckData] = (0, import_react.useState)(null);
	const [frequencyCheckLoading, setFrequencyCheckLoading] = (0, import_react.useState)(true);
	const [frequencyTrendOpen, setFrequencyTrendOpen] = (0, import_react.useState)(false);
	const [frequencyTrendLoading, setFrequencyTrendLoading] = (0, import_react.useState)(false);
	const [frequencyTrendError, setFrequencyTrendError] = (0, import_react.useState)("");
	const [frequencyTrend, setFrequencyTrend] = (0, import_react.useState)(null);
	const [frequencyTrendStartDate, setFrequencyTrendStartDate] = (0, import_react.useState)("");
	const [frequencyTrendEndDate, setFrequencyTrendEndDate] = (0, import_react.useState)("");
	const onPieEnter = (0, import_react.useCallback)((_, index) => {
		setActivePieIndex((current) => current === index ? current : index);
	}, []);
	const staggerLoadSequence = async (loaders = [], delayMs = 220) => {
		const sequenceId = ++loadSequenceRef.current;
		for (const loader of loaders) {
			if (sequenceId !== loadSequenceRef.current) return;
			await loader();
			if (sequenceId !== loadSequenceRef.current) return;
			if (delayMs > 0) await new Promise((resolve) => window.setTimeout(resolve, delayMs));
		}
	};
	const loadStatus = async () => {
		try {
			setLoading(true);
			const res = await API.getPspStatus();
			if (res.success) setStatusData(res.data || []);
		} catch (err) {
			console.error("Error loading status:", err);
		} finally {
			setLoading(false);
		}
	};
	const loadAnalytics = async () => {
		try {
			setAnalyticsLoading(true);
			const res = await API.getPspAnalytics();
			if (res.success) setAnalyticsData(res);
		} catch (err) {
			console.error("Error loading analytics:", err);
		} finally {
			setAnalyticsLoading(false);
		}
	};
	const loadModalStatus = async (start, end) => {
		try {
			setModalLoading(true);
			const res = await API.getPspStatus(start, end);
			if (res.success) setModalStatusData(res.data || []);
		} catch (err) {
			console.error("Error loading modal status:", err);
		} finally {
			setModalLoading(false);
		}
	};
	const handleTileClick = () => {
		setModalOpen(true);
		setFilterStart("");
		setFilterEnd("");
		loadModalStatus();
	};
	const loadEnergyData = async (dateStr) => {
		try {
			setEnergyLoading(true);
			const res = await API.getPspEnergyConsumption(dateStr);
			if (res.success) setEnergyData(res);
		} catch (err) {
			console.error("Error loading energy consumption:", err);
		} finally {
			setEnergyLoading(false);
		}
	};
	const loadEnergyTrend = async (startDate, endDate) => {
		if (!startDate || !endDate) return;
		try {
			setEnergyTrendLoading(true);
			setEnergyTrendError("");
			const res = await API.getPspEnergyTrend(startDate, endDate);
			if (!res.success) throw new Error(res.message || "Unable to load energy trend");
			setEnergyTrendRows((res.rows || []).map((row) => ({
				...row,
				displayDate: formatDisplayDate(row.date)
			})));
		} catch (err) {
			console.error("Error loading energy trend:", err);
			setEnergyTrendError("Energy trend data could not be loaded.");
			setEnergyTrendRows([]);
		} finally {
			setEnergyTrendLoading(false);
		}
	};
	const loadNldcDemandTrend = async (startDate = nldcDemandStartDate, endDate = nldcDemandEndDate) => {
		if (!startDate || !endDate) return;
		try {
			setNldcDemandLoading(true);
			setNldcDemandError("");
			const res = await API.getNldcDemandTrend(startDate, endDate);
			if (!res.success) throw new Error(res.message || "Unable to load NLDC demand trend");
			setNldcDemandRows(res.rows || []);
			setNldcDemandRegions(res.regions || []);
			setNldcDemandMode(res.mode || "daily");
			setNldcDemandUseSecondaryAxis(Boolean(res.use_secondary_axis));
		} catch (err) {
			console.error("Error loading NLDC demand trend:", err);
			setNldcDemandError(err.message || "NLDC demand trend data could not be loaded.");
			setNldcDemandRows([]);
			setNldcDemandRegions([]);
		} finally {
			setNldcDemandLoading(false);
		}
	};
	const loadNldcGenerationBreakup = async (startDate = nldcGenerationDate, endDate = nldcGenerationEndDate) => {
		try {
			setNldcGenerationLoading(true);
			setNldcGenerationError("");
			if (!startDate || !endDate || startDate > endDate) throw new Error("Select a valid generation contribution date range.");
			const res = startDate === endDate ? await API.getIndia15MinGenerationBreakup(startDate) : await API.getIndia15MinGenerationBreakupRange(startDate, endDate);
			if (!res.success) throw new Error(res.message || "Unable to load NLDC generation breakup");
			setNldcGenerationRows((res.rows || []).map((row) => ({
				...row,
				chart_timestamp: row.chart_timestamp || row.timestamp
			})));
			setNldcGenerationComponents(res.components || []);
			setNldcMaximumGenerationMix(res.maximum_generation_mix || null);
			setNldcGenerationMixModes(res.generation_mix_modes || {});
			setNldcAllIndiaDemand(res.all_india_demand || null);
			setNldcGenerationDate(res.start_date || res.date || startDate);
			setNldcGenerationEndDate(res.end_date || res.date || endDate);
		} catch (err) {
			console.error("Error loading NLDC generation breakup:", err);
			setNldcGenerationError(err.message || "NLDC generation breakup could not be loaded.");
			setNldcGenerationRows([]);
			setNldcGenerationComponents([]);
			setNldcMaximumGenerationMix(null);
			setNldcGenerationMixModes({});
			setNldcAllIndiaDemand(null);
		} finally {
			setNldcGenerationLoading(false);
		}
	};
	const downloadNldcGenerationExcel = async () => {
		try {
			setNldcGenerationDownloading(true);
			const blob = await API.downloadIndia15MinGenerationBreakup(nldcGenerationDate, nldcGenerationEndDate);
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = `all_india_demand_contribution_${nldcGenerationDate || "latest"}_to_${nldcGenerationEndDate || nldcGenerationDate || "latest"}.xlsx`;
			document.body.appendChild(link);
			link.click();
			link.remove();
			URL.revokeObjectURL(url);
		} catch (err) {
			console.error("Error downloading generation contribution Excel:", err);
			setNldcGenerationError(err.message || "Excel download could not be prepared.");
		} finally {
			setNldcGenerationDownloading(false);
		}
	};
	const openNldcDataModal = () => {
		setNldcDataModalOpen(true);
		loadNldcDemandTrend(nldcDemandStartDate, nldcDemandEndDate);
		loadNldcGenerationBreakup(nldcGenerationDate, nldcGenerationEndDate);
	};
	const toggleNldcDemandLine = (key) => {
		setSelectedNldcDemandKeys((prev) => {
			if (prev.includes(key)) return prev.length === 1 ? prev : prev.filter((item) => item !== key);
			return [...prev, key];
		});
	};
	const selectAllNldcDemandRegions = () => {
		setSelectedNldcDemandKeys(NLDC_DEMAND_LINES.map((line) => line.key));
	};
	const selectOnlyAllIndiaDemand = () => {
		setSelectedNldcDemandKeys(["ALL INDIA"]);
	};
	const toggleNldcDemandComponent = (key) => {
		setSelectedNldcDemandComponents((prev) => {
			if (prev.includes(key)) return prev.length === 1 ? prev : prev.filter((item) => item !== key);
			return [...prev, key];
		});
	};
	const openEnergyTrendModal = () => {
		const end = toIsoDate(energyData?.date || portfolioData?.date || selectedDate || latestDate) || formatIsoLocal(/* @__PURE__ */ new Date());
		const start = addDays(end, -6);
		setEnergyTrendEnd(end);
		setEnergyTrendStart(start);
		setEnergyTrendModalOpen(true);
		loadEnergyTrend(start, end);
	};
	const toggleEnergyTrendLine = (key) => {
		setEnergyTrendFocusKey("custom");
		setSelectedEnergyTrendKeys((prev) => {
			if (prev.includes(key)) return prev.length > 1 ? prev.filter((item) => item !== key) : prev;
			return [...prev, key];
		});
	};
	const handleEnergyTrendFocusChange = (key) => {
		if (key === "custom") {
			setEnergyTrendFocusKey("custom");
			return;
		}
		setEnergyTrendFocusKey(key);
		if (key === "all") {
			setSelectedEnergyTrendKeys(energyTrendLines.map((line) => line.key));
			return;
		}
		setSelectedEnergyTrendKeys([key]);
	};
	const loadEnergyBreakdown = async (dateStr) => {
		try {
			setEnergyBreakdownLoading(true);
			const res = await API.getPspEnergyBreakdown(dateStr);
			if (res.success) setEnergyBreakdownData(res);
		} catch (err) {
			console.error("Error loading energy breakdown:", err);
		} finally {
			setEnergyBreakdownLoading(false);
		}
	};
	const loadStateGenerationSources = async (dateStr) => {
		try {
			setStateGenSourceLoading(true);
			const res = await API.getPspStateGenerationSources(dateStr);
			if (res.success) setStateGenSourceData(res);
		} catch (err) {
			console.error("Error loading PSP state generation sources:", err);
		} finally {
			setStateGenSourceLoading(false);
		}
	};
	const loadHighestRecords = async () => {
		try {
			setHighestLoading(true);
			const res = await API.getPspHighestRecords();
			if (res.success) setHighestRecords(res.data || []);
		} catch (err) {
			console.error("Error loading highest records:", err);
		} finally {
			setHighestLoading(false);
		}
	};
	const loadPowerPosition = async (dateStr) => {
		try {
			setPowerPositionLoading(true);
			const res = await API.getPspPowerPosition(dateStr);
			if (res.success) setPowerPositionData(res.rows || []);
		} catch (err) {
			console.error("Error loading power position:", err);
		} finally {
			setPowerPositionLoading(false);
		}
	};
	const loadPowerSystemData = async (dateStr) => {
		try {
			setPowerSystemLoading(true);
			const res = await API.getPspPowerSystemData(dateStr);
			if (res.success) setPowerSystemData(res);
		} catch (err) {
			console.error("Error loading power system data:", err);
		} finally {
			setPowerSystemLoading(false);
		}
	};
	const loadLoadshedding = async (dateStr, refresh = false) => {
		try {
			setLoadsheddingLoading(true);
			const res = await API.getPspLoadshedding(dateStr, refresh);
			if (res.success) setLoadsheddingData(res);
		} catch (err) {
			console.error("Error loading loadshedding:", err);
		} finally {
			setLoadsheddingLoading(false);
		}
	};
	const loadGenerationOutageChanges = async (dateStr, refresh = false) => {
		try {
			setOutageChangeLoading(true);
			const res = await API.getPspGenerationOutageChanges(dateStr, refresh);
			if (res.success) setOutageChangeData(res);
		} catch (err) {
			console.error("Error loading generation outage changes:", err);
		} finally {
			setOutageChangeLoading(false);
		}
	};
	const openGeneratingStationsModal = async (state) => {
		try {
			setStationModalOpen(true);
			setStationModalLoading(true);
			setStationModalData(null);
			const res = await API.getPspGeneratingStations(state, powerSystemData?.date || portfolioData?.date || latestDate);
			if (res.success) setStationModalData(res);
		} catch (err) {
			console.error("Error loading generating stations:", err);
		} finally {
			setStationModalLoading(false);
		}
	};
	const loadPortfolioData = async (dateStr, { loadRelatedSections = true } = {}) => {
		let portfolioDate = dateStr || "";
		try {
			setPortfolioLoading(true);
			const res = await API.getPspPortfolioBreakdown(dateStr);
			if (res.success) {
				setPortfolioData(res);
				portfolioDate = res.date || dateStr || "";
				if (loadRelatedSections) await staggerLoadSequence(getPortfolioSectionLoaders(portfolioDate), 180);
			}
		} catch (err) {
			console.error("Error loading portfolio breakdown:", err);
		} finally {
			setPortfolioLoading(false);
		}
		return portfolioDate;
	};
	const loadVoltageProfile = async (dateStr) => {
		try {
			setVoltageLoading(true);
			let res = await API.getPspVoltageProfile(dateStr);
			if (res.success && !dateStr && res.has_data && (res.kv400 || []).length === 0 && (res.kv765 || []).length === 0) {
				const yesterday = (/* @__PURE__ */ new Date(Date.now() - 864e5)).toISOString().slice(0, 10);
				res = await API.getPspVoltageProfile(yesterday);
			}
			if (res.success) setVoltageData(res);
		} catch (err) {
			console.error("Error loading voltage profile:", err);
		} finally {
			setVoltageLoading(false);
		}
	};
	const loadPowerExchange = async (dateStr) => {
		try {
			setExchangeLoading(true);
			const res = await API.getPspPowerExchange(dateStr);
			if (res.success) setExchangeData(res);
		} catch (err) {
			console.error("Error loading PSP power exchange:", err);
		} finally {
			setExchangeLoading(false);
		}
	};
	const loadFrequencyCheck = async (dateStr) => {
		try {
			setFrequencyCheckLoading(true);
			const res = await API.getPspReportChecking(dateStr, false);
			if (res.success) setFrequencyCheckData(res.frequency_check || null);
		} catch (err) {
			console.error("Error loading PSP frequency check:", err);
			setFrequencyCheckData(null);
		} finally {
			setFrequencyCheckLoading(false);
		}
	};
	const loadFrequencyTrend = async (start = frequencyTrendStartDate, end = frequencyTrendEndDate) => {
		try {
			setFrequencyTrendLoading(true);
			setFrequencyTrendError("");
			const res = await API.getPspFrequencyTrend(start, end);
			if (!res.success) throw new Error(res.message || "Unable to load frequency trend");
			setFrequencyTrend(res);
		} catch (err) {
			console.error("Error loading frequency trend:", err);
			setFrequencyTrendError(err.message || "Unable to load frequency trend.");
		} finally {
			setFrequencyTrendLoading(false);
		}
	};
	const openFrequencyTrend = () => {
		const end = toIsoDate(frequencyCheckData?.date || portfolioData?.date || selectedDate || latestDate) || formatIsoLocal(/* @__PURE__ */ new Date());
		const start = addDays(end, -14);
		setFrequencyTrendEndDate(end);
		setFrequencyTrendStartDate(start);
		setFrequencyTrendOpen(true);
		loadFrequencyTrend(start, end);
	};
	const getPortfolioSectionLoaders = (dateSource) => {
		const getDate = () => typeof dateSource === "function" ? dateSource() : dateSource;
		return [
			() => loadEnergyData(getDate()),
			() => loadEnergyBreakdown(getDate()),
			() => loadStateGenerationSources(getDate()),
			() => loadPowerPosition(getDate()),
			() => loadPowerSystemData(getDate()),
			() => loadLoadshedding(getDate()),
			() => loadGenerationOutageChanges(getDate())
		];
	};
	const handleDateChange = async (dateStr) => {
		setSelectedDate(dateStr);
		await staggerLoadSequence([
			() => loadPortfolioData(dateStr, { loadRelatedSections: false }),
			...getPortfolioSectionLoaders(dateStr),
			() => loadPowerExchange(dateStr),
			() => loadVoltageProfile(dateStr),
			() => loadFrequencyCheck(dateStr)
		], 240);
	};
	const handleRefreshAll = async () => {
		const dateStr = selectedDate || "";
		await staggerLoadSequence([
			() => loadStatus(),
			() => loadAnalytics(),
			() => loadPortfolioData(dateStr, { loadRelatedSections: false }),
			...getPortfolioSectionLoaders(dateStr),
			() => loadHighestRecords(),
			() => loadPowerExchange(dateStr),
			() => loadVoltageProfile(dateStr),
			() => loadFrequencyCheck(dateStr)
		], 240);
	};
	const handleFetchSources = async () => {
		try {
			setSourceRefreshLoading(true);
			setSourceRefreshMessage(null);
			const targetDate = selectedDate || latestDate || "";
			const res = await API.refreshPspSources(targetDate);
			if (!res.success) {
				console.warn("PSP source refresh completed with failures:", res.failed || res.results || res.message);
				const failedSources = Object.values(res.failed || {}).map((item) => `${item.label || "Source"}: ${item.message || "No data returned"}`).join(" · ");
				setSourceRefreshMessage({
					type: "error",
					text: failedSources || res.message || "One or more dashboard sources could not be refreshed."
				});
			} else {
				const nldcCount = Object.values(res.results || {}).filter((item) => String(item.label || "").toLowerCase().includes("nldc") || String(item.label || "").toLowerCase().includes("india 15")).reduce((total, item) => total + Number(item.records || 0), 0);
				setSourceRefreshMessage({
					type: "success",
					text: `Dashboard sources refreshed${nldcCount ? ` · NLDC rows saved: ${nldcCount.toLocaleString("en-IN")}` : ""}.`
				});
			}
			const refreshedDate = res.date || targetDate;
			setSelectedDate(refreshedDate);
			await staggerLoadSequence([
				() => loadStatus(),
				() => loadAnalytics(),
				() => loadPortfolioData(refreshedDate, { loadRelatedSections: false }),
				...getPortfolioSectionLoaders(refreshedDate),
				() => loadHighestRecords(),
				() => loadPowerExchange(refreshedDate),
				() => loadVoltageProfile(refreshedDate),
				() => loadFrequencyCheck(refreshedDate)
			], 240);
		} catch (err) {
			console.error("Error refreshing PSP source data:", err);
			setSourceRefreshMessage({
				type: "error",
				text: err.response?.data?.message || err.message || "Dashboard source refresh failed."
			});
		} finally {
			setSourceRefreshLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		let isMounted = true;
		const loadInitialDashboardSections = async () => {
			let portfolioDate = selectedDate;
			await staggerLoadSequence([
				() => loadStatus(),
				() => loadAnalytics(),
				async () => {
					portfolioDate = await loadPortfolioData(selectedDate, { loadRelatedSections: false });
				},
				...getPortfolioSectionLoaders(() => portfolioDate),
				() => loadHighestRecords(),
				() => loadPowerExchange(selectedDate),
				() => loadVoltageProfile(selectedDate),
				() => loadFrequencyCheck(selectedDate)
			], 260);
			if (!isMounted) return;
			window.setTimeout(() => {
				if (!isMounted) return;
				loadNldcDemandTrend(defaultNldcDemandStart, defaultNldcDemandEnd);
			}, 600);
		};
		loadInitialDashboardSections();
		return () => {
			isMounted = false;
			loadSequenceRef.current += 1;
		};
	}, []);
	const formatDateTime = (isoString) => {
		if (!isoString) return "-";
		return new Date(isoString).toLocaleString("en-IN", {
			day: "2-digit",
			month: "short",
			hour: "2-digit",
			minute: "2-digit",
			hour12: false
		});
	};
	const yesterdayStr = (/* @__PURE__ */ new Date(Date.now() - 864e5)).toISOString().slice(0, 10);
	const latestStatus = statusData.length > 0 ? statusData[0] : null;
	const hasData = analyticsData && analyticsData.has_data;
	const trendData = hasData ? analyticsData.trend_data || [] : [];
	const stateData = hasData ? analyticsData.state_data || [] : [];
	const latestDate = hasData ? analyticsData.latest_date : "";
	const peakDemandEntry = trendData.length > 0 ? trendData.reduce((max, d) => d.requirement > max.requirement ? d : max, trendData[0]) : null;
	const peakDemand = peakDemandEntry ? peakDemandEntry.requirement : 0;
	const peakDemandDate = peakDemandEntry ? peakDemandEntry.date : "";
	const avgAvailability = trendData.length > 0 ? trendData.reduce((sum, d) => sum + d.availability, 0) / trendData.length : 0;
	const latestEnergyTrendRow = energyTrendRows.length ? energyTrendRows[energyTrendRows.length - 1] : null;
	const energyTrendLines = [
		{
			key: "er",
			label: "ER Total",
			color: "#022726",
			strokeWidth: 3.2
		},
		{
			key: "bihar",
			label: "Bihar",
			color: "#03624C"
		},
		{
			key: "dvc",
			label: "DVC",
			color: "#F97316"
		},
		{
			key: "jharkhand",
			label: "Jharkhand",
			color: "#7C3AED"
		},
		{
			key: "odisha",
			label: "Odisha",
			color: "#2563EB"
		},
		{
			key: "sikkim",
			label: "Sikkim",
			color: "#16A34A"
		},
		{
			key: "west_bengal",
			label: "West Bengal",
			color: "#DB2777"
		}
	];
	const visibleEnergyTrendLines = energyTrendLines.filter((line) => selectedEnergyTrendKeys.includes(line.key));
	const energyTrendSummaryLine = visibleEnergyTrendLines.length === 1 ? visibleEnergyTrendLines[0] : energyTrendLines.find((line) => line.key === "er");
	const visibleNldcDemandRegionLines = NLDC_DEMAND_LINES.filter((line) => selectedNldcDemandKeys.includes(line.key));
	const visibleNldcDemandLines = nldcDemandViewMode === "solar" ? visibleNldcDemandRegionLines.flatMap((line) => NLDC_DEMAND_COMPONENTS.filter((component) => selectedNldcDemandComponents.includes(component.key)).map((component) => ({
		...line,
		componentKey: component.key,
		componentLabel: component.label,
		maxKey: component.maxKey,
		yearlyMaxKey: component.yearlyMaxKey,
		strokeDasharray: component.strokeDasharray,
		dataKey: `${line.key}${component.suffix}`,
		label: `${line.label} ${component.label}`
	}))) : visibleNldcDemandRegionLines.map((line) => ({
		...line,
		componentKey: "overall",
		componentLabel: "Overall Max",
		maxKey: "max",
		yearlyMaxKey: "yearly_max",
		dataKey: line.key
	}));
	const nldcDemandMaxByKey = Object.fromEntries((nldcDemandRegions || []).map((region) => [region.key, region]));
	const nldcDemandHasRegionalSelection = selectedNldcDemandKeys.some((key) => key !== "ALL INDIA");
	const nldcDemandUseRightAxis = nldcDemandUseSecondaryAxis && selectedNldcDemandKeys.includes("ALL INDIA") && nldcDemandHasRegionalSelection;
	const nldcGenerationSummaryByKey = Object.fromEntries((nldcGenerationComponents || []).map((component) => [component.key, component]));
	const availableNldcGenerationComponents = NLDC_GENERATION_COMPONENTS.filter((component) => nldcGenerationRows.some((row) => Number(row[component.key] || 0) !== 0));
	const visibleNldcGenerationComponents = availableNldcGenerationComponents.filter((component) => selectedNldcGenerationKeys.includes(component.key));
	const toggleNldcGenerationComponent = (key) => {
		setSelectedNldcGenerationKeys((current) => current.includes(key) ? current.filter((item) => item !== key) : [...current, key]);
	};
	const selectedNldcGenerationMix = nldcGenerationMixModes[nldcGenerationMixMode] || nldcMaximumGenerationMix;
	const nldcMaximumGenerationMixData = [{
		name: "Solar",
		value: Number(selectedNldcGenerationMix?.solar_generation || 0),
		share: Number(selectedNldcGenerationMix?.solar_share || 0),
		color: "#F59E0B"
	}, {
		name: "Non-Solar",
		value: Number(selectedNldcGenerationMix?.non_solar_generation || 0),
		share: Number(selectedNldcGenerationMix?.non_solar_share || 0),
		color: "#08103A"
	}];
	const nldcDemandYears = yearsInRange(nldcDemandStartDate, nldcDemandEndDate);
	const nldcDemandYearlyEntries = nldcDemandMode === "yearly" ? visibleNldcDemandLines.flatMap((line) => {
		const regionMax = nldcDemandMaxByKey[line.key] || {};
		const byYear = Object.fromEntries((regionMax[line.yearlyMaxKey] || []).filter(Boolean).map((item) => [String(item.year), item]));
		return nldcDemandYears.map((year) => {
			const item = byYear[year] || {};
			return {
				...item,
				year,
				value: item.value,
				date: item.date,
				time: item.time,
				hasData: Number.isFinite(Number(item.value)),
				dataKey: line.dataKey,
				label: line.label,
				color: line.color,
				regionKey: line.key
			};
		});
	}).map((marker, index) => ({
		...marker,
		labelLane: index % 4,
		labelTitle: `${marker.label} ${marker.year}`,
		labelValue: marker.hasData ? `${Number(marker.value || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })} MW` : "No data",
		labelText: `${marker.label} ${marker.year} ${marker.hasData ? Number(marker.value || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 }) : "No data"}`
	})) : [];
	const nldcDemandYearlyMarkers = nldcDemandYearlyEntries.filter((marker) => marker.hasData);
	const nldcDemandYearlyCards = nldcDemandYearlyEntries;
	const formatMw = (value) => Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container-fluid theme-page-container ui-kit-page",
		style: { padding: "24px" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "theme-glass-card position-relative overflow-hidden border-0 text-white",
				style: {
					background: "linear-gradient(135deg, #08103A 0%, #0057B7 50%, #0F6FDB 100%)",
					minHeight: "90px",
					marginBottom: "20px",
					padding: "18px 24px",
					borderRadius: "18px"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
					position: "absolute",
					top: "-50px",
					right: "-50px",
					width: "200px",
					height: "200px",
					borderRadius: "50%",
					background: "radial-gradient(circle, rgba(0,223,129,0.3), transparent 75%)",
					pointerEvents: "none"
				} }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "position-relative z-3 d-flex justify-content-between align-items-center flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "d-flex align-items-center gap-2 mb-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "badge rounded-pill fw-bold text-dark",
								style: {
									backgroundColor: "#00DF81",
									fontSize: "0.7rem",
									padding: "0.4rem 0.8rem",
									letterSpacing: "0.05em"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
									size: 12,
									className: "me-1 align-text-bottom"
								}), " ENERGY ANALYTICS"]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "fw-bold mb-1",
							style: {
								fontSize: "1.75rem",
								letterSpacing: "-0.03em"
							},
							children: "PSP Analytics & Operations Dashboard"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-0 opacity-75",
							style: {
								fontSize: "0.88rem",
								maxWidth: "680px"
							},
							children: "Review historical power allocations, demand vs availability curves, and sync statuses."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "d-flex align-items-center gap-3",
						children: [
							statusData && statusData.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "small opacity-90 fw-bold text-white",
									children: "Select Date:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: "form-select form-select-sm",
									style: {
										backgroundColor: "rgba(255, 255, 255, 0.15)",
										borderColor: "rgba(255, 255, 255, 0.25)",
										color: "white",
										fontSize: "0.82rem",
										borderRadius: "8px",
										minWidth: "150px",
										cursor: "pointer",
										paddingTop: "0.35rem",
										paddingBottom: "0.35rem"
									},
									value: selectedDate,
									onChange: (e) => handleDateChange(e.target.value),
									children: [selectedDate && !statusData.some((item) => item.status === "SUCCESS" && item.date === selectedDate) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: selectedDate,
										className: "text-dark",
										children: [selectedDate, " (D-1)"]
									}), statusData.filter((d) => d.status === "SUCCESS").map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: d.date,
										className: "text-dark",
										children: d.date
									}, d.date))]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "btn theme-btn-banner-refresh d-flex align-items-center gap-2",
								onClick: handleFetchSources,
								disabled: sourceRefreshLoading || loading || analyticsLoading,
								title: "Fetch PSP, NLDC demand sources, loadshed/hourly, outage, portfolio and curve data from source and cache it",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, {
									size: 14,
									className: sourceRefreshLoading ? "animate-spin-custom" : ""
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fetch Dashboard" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "btn theme-btn-banner-refresh d-flex align-items-center gap-2",
								onClick: handleRefreshAll,
								disabled: loading || analyticsLoading || sourceRefreshLoading,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
									size: 14,
									className: loading || analyticsLoading ? "animate-spin-custom" : ""
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Refresh Data" })]
							})
						]
					})]
				})]
			}),
			sourceRefreshMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `alert ${sourceRefreshMessage.type === "error" ? "alert-danger" : "alert-success"} d-flex align-items-start gap-2 py-2 mb-3`,
				role: "alert",
				style: {
					borderRadius: "12px",
					fontSize: "0.8rem",
					fontWeight: 650
				},
				children: [sourceRefreshMessage.type === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertTriangle, {
					size: 17,
					className: "flex-shrink-0 mt-1"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle, {
					size: 17,
					className: "flex-shrink-0 mt-1"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sourceRefreshMessage.text })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row g-3",
				style: { marginBottom: "20px" },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-12 col-lg-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "theme-glass-card p-4 h-100 d-flex flex-column justify-content-between border border-success-subtle shadow-sm",
							style: {
								background: "linear-gradient(135deg, #ffffff 0%, #E8F1FB 100%)",
								cursor: "pointer",
								minHeight: "180px",
								borderRadius: "18px"
							},
							onClick: handleTileClick,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex align-items-center justify-content-between mb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "badge rounded-pill bg-success-subtle text-success-emphasis fw-bold px-3 py-1.5 small",
										style: {
											fontSize: "0.72rem",
											backgroundColor: "rgba(0, 223, 129, 0.15)"
										},
										children: "LATEST STATUS"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
										size: 16,
										className: "text-success"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "h6 fw-bold mb-1 text-dark",
									children: "Today's Ingestion Status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "small text-muted mb-3",
									style: { fontSize: "0.75rem" },
									children: "Last PSP fetch and record status."
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-end justify-content-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "d-block fw-bold text-dark mb-1",
										style: { fontSize: "1.05rem" },
										children: latestStatus ? latestStatus.date : yesterdayStr
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-secondary",
										style: { fontSize: "0.75rem" },
										children: [
											"Fetched:",
											" ",
											latestStatus && latestStatus.fetched_at ? formatDateTime(latestStatus.fetched_at) : "Pending"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "d-block text-secondary mt-1",
										style: { fontSize: "0.72rem" },
										children: ["Records: ", latestStatus?.records_count ?? latestStatus?.record_count ?? "-"]
									})
								] }), latestStatus && latestStatus.status === "SUCCESS" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "theme-badge-success fs-7",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fetched" })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "theme-badge-missing fs-7",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertCircle, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Missing" })]
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-12 col-lg-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "theme-glass-card p-3 h-100 d-flex flex-column",
							style: {
								minHeight: "180px",
								borderRadius: "18px"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-between mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "h6 fw-bold mb-0 text-dark d-flex align-items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PieChart, {
										size: 16,
										className: "text-success"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "State Energy Consumption" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex align-items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "btn btn-sm btn-link p-0 text-success d-flex align-items-center",
										onClick: openEnergyTrendModal,
										title: "View Energy Consumption Trend",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 16 })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "btn btn-sm btn-link p-0 text-success d-flex align-items-center",
										onClick: () => setEnergyModalOpen(true),
										title: "View Energy Share Details Table",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { size: 16 })
									})]
								})]
							}), energyLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "d-flex align-items-center justify-content-center flex-grow-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "spinner-border text-success spinner-border-sm",
									role: "status"
								})
							}) : !energyData?.states?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "d-flex align-items-center justify-content-center flex-grow-1 text-muted small",
								children: "No energy consumption data available."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "row g-2 align-items-center flex-grow-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "col-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											width: "100%",
											height: "120px"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
											width: "100%",
											height: "100%",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart$1, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DonutTooltip, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
												activeIndex: activePieIndex,
												activeShape: renderActiveShape,
												data: energyData.states.map((s) => ({
													name: s.name,
													value: s.consumption
												})),
												cx: "50%",
												cy: "50%",
												innerRadius: 32,
												outerRadius: 48,
												dataKey: "value",
												onMouseEnter: onPieEnter,
												onMouseLeave: () => setActivePieIndex(-1),
												children: energyData.states.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: DONUT_COLORS[index % DONUT_COLORS.length] }, `summary-cell-${index}`))
											})] })
										})
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "col-7",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											maxHeight: "118px",
											overflowY: "auto",
											paddingRight: "4px"
										},
										className: "theme-scrollbar",
										children: energyData.states.slice(0, 6).map((state, index) => {
											const pct = energyData.total > 0 ? state.consumption / energyData.total * 100 : 0;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "d-flex align-items-center justify-content-between py-1 border-bottom border-light-subtle",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "d-flex align-items-center gap-2 text-start",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "rounded-circle d-inline-block",
														style: {
															width: "7px",
															height: "7px",
															backgroundColor: DONUT_COLORS[index % DONUT_COLORS.length]
														}
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "fw-semibold text-dark",
														style: { fontSize: "0.68rem" },
														children: state.name
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "fw-bold text-dark",
													style: { fontSize: "0.68rem" },
													children: [pct.toFixed(1), "%"]
												})]
											}, state.name);
										})
									})
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-12 col-lg-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-100",
							style: { minHeight: "180px" },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
								fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WidgetLoader, {
									minHeight: 180,
									label: "Loading voltage map..."
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoltageProfileMap, {
									voltageData,
									voltageLoading
								})
							})
						})
					})
				]
			}),
			frequencyCheckLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "theme-glass-card p-3 mb-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-flex align-items-center justify-content-center py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "spinner-border text-success spinner-border-sm me-2",
						role: "status"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "small fw-bold text-secondary",
						children: "Loading frequency check..."
					})]
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WidgetLoader, {
					minHeight: 90,
					label: "Loading frequency check..."
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PSPFrequencyCheckTiles, {
					data: frequencyCheckData,
					onOpenTrend: openFrequencyTrend
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "theme-glass-card p-3 mb-3 bg-white",
				style: { borderRadius: "18px" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-flex align-items-center justify-content-between gap-3 flex-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "h6 fw-bold mb-1 text-dark d-flex align-items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {
							size: 16,
							className: "text-success"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "NLDC Data" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "small text-muted mb-0",
						style: { fontSize: "0.74rem" },
						children: "Region and India maximum demand trend plus All India 15-minute generation contribution."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "btn theme-btn-action d-flex align-items-center gap-2",
						onClick: openNldcDataModal,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open NLDC Data" })]
					})]
				})
			}),
			false,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "d-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12 col-md-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-glass-card p-4 h-100 d-flex flex-column justify-content-between border border-success-subtle shadow-sm",
						style: {
							background: "linear-gradient(135deg, #ffffff 0%, #F1F7F6 100%)",
							cursor: "pointer"
						},
						onClick: handleTileClick,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-between mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "badge rounded-pill bg-success-subtle text-success-emphasis fw-bold px-3 py-1.5 small",
									style: {
										fontSize: "0.72rem",
										backgroundColor: "rgba(0, 223, 129, 0.15)"
									},
									children: "LATEST STATUS"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
									size: 16,
									className: "text-success"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "h6 fw-bold mb-1 text-dark",
								children: "Today's Ingestion Status"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "small text-muted mb-3",
								style: { fontSize: "0.75rem" },
								children: "Click to inspect the last 30 days or search by date ranges."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex align-items-end justify-content-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "d-block fw-bold text-dark mb-1",
								style: { fontSize: "1.05rem" },
								children: latestStatus ? latestStatus.date : yesterdayStr
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-secondary",
								style: { fontSize: "0.75rem" },
								children: [
									"Fetched:",
									" ",
									latestStatus && latestStatus.fetched_at ? formatDateTime(latestStatus.fetched_at) : "Pending"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: latestStatus && latestStatus.status === "SUCCESS" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "theme-badge-success fs-7",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fetched" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "theme-badge-missing fs-7",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertCircle, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Missing" })]
							}) })]
						})]
					})
				}), analyticsLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12 col-md-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "theme-glass-card p-4 h-100 d-flex align-items-center justify-content-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "spinner-border text-success spinner-border-sm me-2",
								role: "status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-secondary small fw-bold",
								children: "Loading Operational Metrics..."
							})]
						})
					})
				}) : !hasData ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12 col-md-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-glass-card p-4 h-100 d-flex flex-column justify-content-between text-white border-0",
						style: { background: "linear-gradient(135deg, #08103A 0%, #0057B7 100%)" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "h6 fw-bold mb-2 text-white d-flex align-items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertCircle, {
								size: 18,
								style: { color: "#00DF81" }
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Operational Analytics Unavailable" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-0 opacity-75 small",
							style: { maxWidth: "600px" },
							children: "There is currently no operational data synced in the database for the PSP pipeline. To view load curves and state-wise allocation profiles, you must first run a historical date range synchronization."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "d-flex justify-content-end mt-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "btn theme-btn-action d-flex align-items-center gap-2",
								onClick: () => navigate("/psp-admin"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Configure & Sync Data" })
							})
						})]
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12 col-md-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-stat-card border-0 text-white h-100",
						style: { background: "linear-gradient(135deg, #2CC295 0%, #2FA98C 100%)" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "theme-icon-container",
							style: { color: "#00DF81" },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { size: 22 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-white opacity-75 small fw-bold mb-1 uppercase-label",
								children: "Peak Demand Met (15d)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "fs-3 fw-bold d-block",
								children: peakDemand > 2e3 ? `${peakDemand.toLocaleString("en-IN")} MW` : `${peakDemand.toFixed(1)} MU`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "small opacity-75",
								style: { fontSize: "0.75rem" },
								children: ["Met on ", peakDemandDate || "-"]
							})
						] })]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12 col-md-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-stat-card border-0 text-white h-100",
						style: { background: "linear-gradient(135deg, #0F6FDB 0%, #0057B7 100%)" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "theme-icon-container",
							style: { color: "#AACBC4" },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { size: 22 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-white opacity-75 small fw-bold mb-1 uppercase-label",
								children: "Avg Availability (15d)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "fs-3 fw-bold d-block",
								children: avgAvailability > 2e3 ? `${avgAvailability.toLocaleString("en-IN")} MW` : `${avgAvailability.toFixed(1)} MU`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "small opacity-75",
								style: { fontSize: "0.75rem" },
								children: "Cumulative Region Volume"
							})
						] })]
					})
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row g-3",
				style: { marginBottom: "20px" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12 col-xl-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
						fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WidgetLoader, {
							minHeight: 220,
							label: "Loading power exchange..."
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PowerExchangeGraphic, {
							data: exchangeData,
							loading: exchangeLoading
						})
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12 col-xl-7",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
						fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WidgetLoader, {
							minHeight: 220,
							label: "Loading generation sources..."
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PSPStateGenerationSources, {
							data: stateGenSourceData,
							loading: stateGenSourceLoading
						})
					})
				})]
			}),
			false,
			analyticsLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "theme-glass-card p-5 text-center bg-white",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "spinner-border text-success mb-3 animate-spin-custom",
					role: "status",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "visually-hidden",
						children: "Loading Charts..."
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-secondary small mb-0",
					children: "Rendering operational curves..."
				})]
			}) : !hasData ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "theme-glass-card p-5 text-center bg-white border border-light",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						size: 40,
						className: "text-secondary mb-3 opacity-50"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-dark fw-bold mb-2",
						children: "No Operational Data Synced"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted small mx-auto mb-0",
						style: { maxWidth: "480px" },
						children: "Please navigate to the PSP Admin page to run a synchronization range. Once historical reports are imported, load distribution profiles and state allocation share graphics will be rendered automatically."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-none",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-12 col-lg-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "theme-glass-card p-4 h-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "h6 fw-bold mb-0 text-dark",
									children: "Daily Demand & Availability Trend"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "small text-muted mb-0",
									style: { fontSize: "0.75rem" },
									children: "Historical regional power requirement vs availability curves (past 15 days)."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									width: "100%",
									height: "300px"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
										data: trendData,
										margin: {
											top: 10,
											right: 10,
											left: -20,
											bottom: 0
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
												id: "colorDemand",
												x1: "0",
												y1: "0",
												x2: "0",
												y2: "1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "5%",
													stopColor: "#00DF81",
													stopOpacity: .3
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "95%",
													stopColor: "#00DF81",
													stopOpacity: 0
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
												id: "colorAvail",
												x1: "0",
												y1: "0",
												x2: "0",
												y2: "1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "5%",
													stopColor: "#2CC295",
													stopOpacity: .15
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "95%",
													stopColor: "#2CC295",
													stopOpacity: 0
												})]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { ...CHART_GRID_PROPS }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
												dataKey: "date",
												stroke: "#0B453A",
												style: { fontSize: "0.75rem" }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
												stroke: "#0B453A",
												style: { fontSize: "0.75rem" }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: ({ active, payload }) => {
												if (active && payload && payload.length >= 2) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "theme-chart-tooltip",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mb-1 fw-bold",
															children: `Date: ${payload[0].payload.date}`
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mb-1",
															style: { color: "#00DF81" },
															children: `Demand: ${payload[0].value?.toLocaleString("en-IN") || 0}`
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mb-0",
															style: { color: "#2CC295" },
															children: `Availability: ${payload[1].value?.toLocaleString("en-IN") || 0}`
														})
													]
												});
												return null;
											} }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
												type: "monotone",
												dataKey: "requirement",
												name: "Demand",
												stroke: "#00DF81",
												strokeWidth: 3,
												fillOpacity: 1,
												fill: "url(#colorDemand)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
												type: "monotone",
												dataKey: "availability",
												name: "Availability",
												stroke: "#2CC295",
												strokeWidth: 2,
												strokeDasharray: "4 4",
												fillOpacity: 1,
												fill: "url(#colorAvail)"
											})
										]
									})
								})
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-12 col-lg-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "theme-glass-card p-4 h-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "h6 fw-bold mb-0 text-dark",
									children: "State Requirement vs Availability"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "small text-muted mb-0",
									style: { fontSize: "0.75rem" },
									children: [
										"Requirement vs availability share per state (Latest: ",
										latestDate,
										")."
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									width: "100%",
									height: "300px"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
										data: stateData,
										margin: {
											top: 10,
											right: 10,
											left: -20,
											bottom: 0
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { ...CHART_GRID_PROPS }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
												dataKey: "name",
												stroke: "#0B453A",
												style: { fontSize: "0.75rem" }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
												stroke: "#0B453A",
												style: { fontSize: "0.75rem" }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: ({ active, payload }) => {
												if (active && payload && payload.length >= 2) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "theme-chart-tooltip",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mb-1 fw-bold",
															children: `${payload[0].payload.name}`
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mb-1",
															style: { color: "#00DF81" },
															children: `Requirement: ${payload[0].value?.toLocaleString("en-IN") || 0} MW`
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mb-0",
															style: { color: "#2CC295" },
															children: `Availability: ${payload[1].value?.toLocaleString("en-IN") || 0} MW`
														})
													]
												});
												return null;
											} }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
												dataKey: "requirement",
												name: "Requirement",
												fill: "#0057B7",
												radius: [
													4,
													4,
													0,
													0
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
												dataKey: "availability",
												name: "Availability",
												fill: "#2CC295",
												radius: [
													4,
													4,
													0,
													0
												]
											})
										]
									})
								})
							})]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "row g-3",
					style: { marginBottom: "20px" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "d-none",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "theme-glass-card p-4 h-100 d-flex flex-column justify-content-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-3 d-flex align-items-center justify-content-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-start",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "h6 fw-bold mb-0 text-dark d-flex align-items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PieChart, {
												size: 16,
												className: "text-success"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "State Energy Consumption" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "small text-muted mb-0",
											style: { fontSize: "0.72rem" },
											children: [
												"Total region energy share (Latest: ",
												energyData?.date || portfolioData?.date || latestDate,
												")."
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "btn btn-sm btn-link p-0 text-success ms-auto d-flex align-items-center",
										onClick: () => setEnergyModalOpen(true),
										title: "View Energy Share Details Table",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { size: 16 })
									})]
								}), energyLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex align-items-center justify-content-center flex-grow-1",
									style: { height: "240px" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border text-success spinner-border-sm",
										role: "status"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-secondary small ms-2",
										children: "Loading Donut..."
									})]
								}) : !energyData?.states || energyData.states.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex flex-column align-items-center justify-content-center text-center flex-grow-1",
									style: { height: "240px" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
										size: 32,
										className: "text-secondary mb-2 opacity-50"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted small mb-0",
										children: "No energy consumption data available."
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-100 flex-grow-1 mt-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "row g-2 align-items-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "col-12 col-md-5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												style: {
													width: "100%",
													height: "200px"
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
													width: "100%",
													height: "100%",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart$1, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DonutTooltip, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
														activeIndex: activePieIndex,
														activeShape: renderActiveShape,
														data: energyData.states.map((s) => ({
															name: s.name,
															value: s.consumption
														})),
														cx: "50%",
														cy: "50%",
														innerRadius: 42,
														outerRadius: 58,
														dataKey: "value",
														onMouseEnter: onPieEnter,
														onMouseLeave: () => setActivePieIndex(-1),
														onClick: (data) => {
															const clickedName = data?.name || data?.payload?.name;
															if (clickedName) setSelectedState(clickedName.toUpperCase());
														},
														style: { cursor: "pointer" },
														children: energyData.states.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: DONUT_COLORS[index % DONUT_COLORS.length] }, `cell-${index}`))
													})] })
												})
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "col-12 col-md-7",
											children: selectedState === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												style: {
													maxHeight: "200px",
													overflowY: "auto",
													paddingRight: "4px"
												},
												className: "theme-scrollbar",
												children: energyData.states.map((state, index) => {
													const pct = energyData.total > 0 ? state.consumption / energyData.total * 100 : 0;
													const isHovered = activePieIndex === index;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "d-flex align-items-center justify-content-between p-1.5 rounded-3 mb-1 transition-all duration-150",
														style: {
															backgroundColor: isHovered ? "rgba(3, 98, 76, 0.08)" : "transparent",
															border: isHovered ? "1px solid rgba(3, 98, 76, 0.15)" : "1px solid transparent",
															cursor: "pointer"
														},
														onMouseEnter: () => setActivePieIndex(index),
														onMouseLeave: () => setActivePieIndex(-1),
														onClick: () => setSelectedState(state.name.toUpperCase()),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "d-flex align-items-center gap-2 text-start",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "rounded-circle d-inline-block",
																style: {
																	width: "8px",
																	height: "8px",
																	backgroundColor: DONUT_COLORS[index % DONUT_COLORS.length],
																	boxShadow: isHovered ? `0 0 6px ${DONUT_COLORS[index % DONUT_COLORS.length]}` : "none",
																	flexShrink: 0
																}
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: `small ${isHovered ? "fw-bold text-success-emphasis" : "fw-semibold text-dark"}`,
																style: { fontSize: "0.72rem" },
																children: state.name
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "text-end",
															style: { flexShrink: 0 },
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "fw-bold text-dark d-block",
																style: {
																	fontSize: "0.72rem",
																	lineHeight: 1.2
																},
																children: [state.consumption?.toFixed(1), " MU"]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-muted",
																style: { fontSize: "0.62rem" },
																children: [pct.toFixed(1), "%"]
															})]
														})]
													}, state.name);
												})
											}) : (() => {
												const stateData = energyBreakdownData?.states?.find((s) => s.state === selectedState) || (selectedState === "ER" ? energyBreakdownData?.er : null);
												if (!stateData) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-center py-4",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														className: "btn btn-sm theme-btn-outline mb-2",
														onClick: () => setSelectedState(null),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
															size: 12,
															className: "me-1"
														}), " Back to States"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-muted small mb-0",
														children: "No composition details available."
													})]
												});
												const componentsList = [
													{
														label: "GNA (DE_ISGS)",
														key: "gna",
														color: "#03624C"
													},
													{
														label: "T-GNA (DE_BILT)",
														key: "tgna",
														color: "#2CC295"
													},
													{
														label: "RTM",
														key: "rtm",
														color: "#00DF81"
													},
													{
														label: "DAM (DE_PX)",
														key: "dam",
														color: "#17876D"
													},
													{
														label: "Thermal Gen",
														key: "thermal",
														color: "#E28743"
													},
													{
														label: "Hydro Gen",
														key: "hydro",
														color: "#3B82F6"
													},
													{
														label: "Solar Gen",
														key: "solar",
														color: "#FBBF24"
													},
													{
														label: "Wind Gen",
														key: "wind",
														color: "#10B981"
													},
													{
														label: "Small Hydro Gen",
														key: "small_hydro",
														color: "#60A5FA"
													},
													{
														label: "Others Gen",
														key: "others",
														color: "#A78BFA"
													},
													{
														label: "Deviation (UI)",
														key: "ui",
														color: "#64748B"
													}
												];
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "d-flex flex-column text-start h-100",
													style: { maxHeight: "200px" },
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "d-flex align-items-center justify-content-between mb-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																className: "btn btn-sm btn-link p-0 text-success fw-bold d-flex align-items-center gap-1 text-decoration-none",
																onClick: () => setSelectedState(null),
																style: { fontSize: "0.72rem" },
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 13 }), " Back to States"]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "badge bg-success-subtle text-success-emphasis fw-bold",
																style: { fontSize: "0.68rem" },
																children: selectedState
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															style: {
																width: "100%",
																height: "24px"
															},
															className: "mb-2 rounded overflow-hidden",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
																width: "100%",
																height: "100%",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
																	data: [stateData],
																	layout: "vertical",
																	margin: {
																		top: 0,
																		right: 0,
																		left: -20,
																		bottom: 0
																	},
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
																			type: "number",
																			hide: true
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
																			type: "category",
																			dataKey: "state",
																			hide: true
																		}),
																		componentsList.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
																			dataKey: c.key,
																			stackId: "single",
																			fill: c.color
																		}, c.key))
																	]
																})
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															style: {
																overflowY: "auto",
																paddingRight: "4px"
															},
															className: "theme-scrollbar flex-grow-1",
															children: [componentsList.map((c) => {
																const val = stateData[c.key] || 0;
																const pct = stateData.consumption > 0 ? val / stateData.consumption * 100 : 0;
																return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "d-flex align-items-center justify-content-between py-1 border-bottom border-light-subtle",
																	style: { fontSize: "0.68rem" },
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "d-flex align-items-center gap-1.5 text-muted",
																		children: [
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																				className: "rounded-circle d-inline-block",
																				style: {
																					width: "6px",
																					height: "6px",
																					backgroundColor: c.color
																				}
																			}),
																			c.label,
																			":"
																		]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "fw-bold text-dark",
																		children: [
																			val.toFixed(2),
																			" MU ",
																			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																				className: "text-secondary fw-normal font-monospace",
																				children: [
																					"(",
																					pct.toFixed(0),
																					"%)"
																				]
																			})
																		]
																	})]
																}, c.key);
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "d-flex align-items-center justify-content-between pt-1.5 fw-bold text-success-emphasis",
																style: { fontSize: "0.72rem" },
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total Consumption:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [stateData.consumption?.toFixed(2), " MU"] })]
															})]
														})
													]
												});
											})()
										})]
									})
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "col-12 col-xl-7",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "theme-glass-card p-4 h-100 d-flex flex-column justify-content-between",
								style: {
									minHeight: "360px",
									borderRadius: "18px"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex align-items-start justify-content-between mb-3 flex-wrap gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-start",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
												className: "h6 fw-bold mb-0 text-dark d-flex align-items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
													size: 16,
													className: "text-success"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Power Portfolio & Peak Demand Breakdown" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "small text-muted mb-0",
												style: { fontSize: "0.72rem" },
												children: viewMode === "current" ? `Operational day demand met at peak time (MW) — Date: ${portfolioData?.date || latestDate}` : "All-time maximum peak demand met portfolio (MW)"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: "form-select form-select-sm theme-input py-1",
											style: {
												fontSize: "0.75rem",
												minWidth: "180px",
												borderRadius: "8px"
											},
											value: viewMode,
											onChange: (e) => setViewMode(e.target.value),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "current",
												children: "Current Operational Day"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "peak",
												children: "All-Time Peak Record"
											})]
										}) })]
									}),
									viewMode === "current" && portfolioData?.er_data ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex align-items-center justify-content-between mb-3 px-3 py-2 rounded bg-light border border-light-subtle",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "small text-dark fw-semibold d-flex align-items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
												size: 13,
												className: "text-warning"
											}), "Regional peak demand met (ER):"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "fw-bold text-success",
											style: { fontSize: "0.95rem" },
											children: [
												portfolioData.er_data.max_demand?.toLocaleString(),
												" MW ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-muted fw-normal small",
													children: ["at ", portfolioData.er_data.time]
												})
											]
										})]
									}) : null,
									viewMode === "peak" && highestRecords.find((r) => r.state === "ER") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex align-items-center justify-content-between mb-3 px-3 py-2 rounded bg-light border border-light-subtle",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "small text-dark fw-semibold d-flex align-items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
												size: 13,
												className: "text-warning"
											}), "Regional All-Time peak demand record:"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "fw-bold text-success",
											style: { fontSize: "0.95rem" },
											children: [
												highestRecords.find((r) => r.state === "ER").max_demand?.toLocaleString(),
												" MW ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-muted fw-normal small",
													children: ["on ", highestRecords.find((r) => r.state === "ER").date]
												})
											]
										})]
									}) : null,
									(viewMode === "current" ? portfolioLoading : highestLoading) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex align-items-center justify-content-center flex-grow-1",
										style: { height: "300px" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "spinner-border text-success spinner-border-sm",
											role: "status"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-secondary small ms-2",
											children: "Loading Breakdown..."
										})]
									}) : (viewMode === "current" ? !portfolioData?.data : highestRecords.length === 0) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex flex-column align-items-center justify-content-center text-center flex-grow-1",
										style: { height: "300px" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
											size: 32,
											className: "text-secondary mb-2 opacity-50"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted small mb-0",
											children: "No operational portfolio breakdown available."
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex-grow-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											style: {
												width: "100%",
												height: "260px"
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
												width: "100%",
												height: "100%",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
													data: viewMode === "current" ? (portfolioData?.data || []).map((item) => ({
														state: item.state,
														thermal: -Math.abs(item.internal_gen?.thermal || 0),
														hydro: -Math.abs(item.internal_gen?.hydro || 0),
														solar: -Math.abs(item.internal_gen?.solar || 0),
														biogas: -Math.abs(item.internal_gen?.biogas || 0),
														nuclear: -Math.abs(item.internal_gen?.nuclear || 0),
														isgs: Math.abs(item.portfolio?.isgs || 0),
														gna: Math.abs(item.portfolio?.gna || 0),
														tgna: Math.abs(item.portfolio?.tgna || 0),
														idam: Math.abs(item.portfolio?.idam || 0),
														rtm: Math.abs(item.portfolio?.rtm || 0),
														dsm: Math.abs(item.portfolio?.dsm || 0),
														absThermal: item.internal_gen?.thermal,
														absHydro: item.internal_gen?.hydro,
														absSolar: item.internal_gen?.solar,
														absBiogas: item.internal_gen?.biogas,
														absNuclear: item.internal_gen?.nuclear,
														absIsgs: item.portfolio?.isgs,
														absGna: item.portfolio?.gna,
														absTgna: item.portfolio?.tgna,
														absIdam: item.portfolio?.idam,
														absRtm: item.portfolio?.rtm,
														absDsm: item.portfolio?.dsm,
														maxDemand: item.max_demand,
														time: item.time,
														loadshed: item.loadshed
													})) : (highestRecords.filter((r) => r.state !== "ER") || []).map((item) => ({
														state: item.state,
														thermal: -Math.abs(item.portfolio?.thermal || 0),
														hydro: -Math.abs(item.portfolio?.hydro || 0),
														solar: -Math.abs(item.portfolio?.solar || 0),
														biogas: -Math.abs(item.portfolio?.biogas || 0),
														nuclear: -Math.abs(item.portfolio?.nuclear || 0),
														isgs: Math.abs(item.portfolio?.isgs || 0),
														gna: Math.abs(item.portfolio?.gna || 0),
														tgna: Math.abs(item.portfolio?.tgna || 0),
														idam: Math.abs(item.portfolio?.idam || 0),
														rtm: Math.abs(item.portfolio?.rtm || 0),
														dsm: Math.abs(item.portfolio?.dsm || 0),
														absThermal: item.portfolio?.thermal,
														absHydro: item.portfolio?.hydro,
														absSolar: item.portfolio?.solar,
														absBiogas: item.portfolio?.biogas,
														absNuclear: item.portfolio?.nuclear,
														absIsgs: item.portfolio?.isgs,
														absGna: item.portfolio?.gna,
														absTgna: item.portfolio?.tgna,
														absIdam: item.portfolio?.idam,
														absRtm: item.portfolio?.rtm,
														absDsm: item.portfolio?.dsm,
														maxDemand: item.max_demand,
														time: item.max_demand_time,
														loadshed: item.loadshed || 0,
														peakDate: item.date,
														prevPeak: item.previous_highest
													})),
													layout: "vertical",
													margin: {
														top: 10,
														right: 10,
														left: 10,
														bottom: 0
													},
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { ...CHART_GRID_PROPS }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
															type: "number",
															stroke: "#0B453A",
															style: { fontSize: "0.7rem" },
															tickFormatter: (val) => Math.abs(val).toLocaleString()
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
															type: "category",
															dataKey: "state",
															stroke: "#0B453A",
															style: { fontSize: "0.7rem" }
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: CustomTooltip }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
															verticalAlign: "top",
															height: 28,
															iconType: "circle",
															style: { fontSize: "0.7rem" }
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReferenceLine, {
															x: 0,
															stroke: "#022726",
															strokeWidth: 2
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
															dataKey: "thermal",
															stackId: "stack",
															name: "Thermal Gen",
															fill: "#9CA3AF"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
															dataKey: "hydro",
															stackId: "stack",
															name: "Hydro Gen",
															fill: "#2563EB"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
															dataKey: "solar",
															stackId: "stack",
															name: "Solar Gen",
															fill: "#FACC15"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
															dataKey: "biogas",
															stackId: "stack",
															name: "BioGas Gen",
															fill: "#16A34A"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
															dataKey: "nuclear",
															stackId: "stack",
															name: "Nuclear Gen",
															fill: "#DB2777"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
															dataKey: "isgs",
															stackId: "stack",
															name: "ISGS Drawl",
															fill: "#F97316"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
															dataKey: "gna",
															stackId: "stack",
															name: "GNA Schd",
															fill: "#7C3AED"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
															dataKey: "tgna",
															stackId: "stack",
															name: "TGNA Schd",
															fill: "#06B6D4"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
															dataKey: "idam",
															stackId: "stack",
															name: "iDAM Schd",
															fill: "#EC4899"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
															dataKey: "rtm",
															stackId: "stack",
															name: "RTM Drawl",
															fill: "#FACC15"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
															dataKey: "dsm",
															stackId: "stack",
															name: "DSM (Deviation)",
															fill: "#64748B"
														})
													]
												})
											})
										})
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "col-12 col-xl-5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "theme-glass-card p-0 h-100 overflow-hidden bg-white",
								style: {
									minHeight: "360px",
									borderRadius: "18px"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 text-white d-flex align-items-center justify-content-between",
									style: { background: "linear-gradient(135deg, #022726 0%, #03624C 100%)" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex align-items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
											size: 16,
											className: "text-warning"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "fw-bold",
											style: { fontSize: "0.95rem" },
											children: ["ER Power Position: ", portfolioData?.date || latestDate]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "d-flex align-items-center gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "badge bg-white bg-opacity-20 text-white border border-white border-opacity-10 small",
											children: "Max Demand & Energy"
										})
									})]
								}), powerPositionLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex align-items-center justify-content-center py-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border text-success spinner-border-sm me-2",
										role: "status"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-secondary small fw-bold",
										children: "Loading Power Position Table..."
									})]
								}) : powerPositionData.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center py-5 text-muted",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
										size: 24,
										className: "mb-2 text-secondary opacity-50"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "small mb-0",
										children: "No power position records available for this date."
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "table-responsive theme-scrollbar",
									style: {
										maxHeight: "312px",
										overflow: "auto"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "table table-bordered align-middle mb-0 text-center",
										style: {
											minWidth: "720px",
											fontSize: "0.68rem"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("thead", {
											style: {
												position: "sticky",
												top: 0,
												zIndex: 2
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "text-white align-middle",
												style: {
													textTransform: "uppercase",
													letterSpacing: "0.03em",
													fontWeight: 800
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														style: {
															backgroundColor: "#6B1D5F",
															width: "18%",
															borderRight: "2px solid rgba(255,255,255,0.2)"
														},
														rowSpan: "2",
														className: "align-middle",
														children: "Constituent"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														style: { backgroundColor: "#1F7A8C" },
														colSpan: "3",
														children: "Daily Power Position"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														style: { backgroundColor: "#D97706" },
														colSpan: "3",
														children: "All Time High"
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "text-white align-middle",
												style: { fontWeight: 800 },
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														style: { backgroundColor: "#1F7A8C" },
														children: "Max Demand"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														style: { backgroundColor: "#1F7A8C" },
														children: "Time"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														style: { backgroundColor: "#1F7A8C" },
														children: "MU/Day"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														style: { backgroundColor: "#D97706" },
														children: "Demand"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														style: { backgroundColor: "#D97706" },
														children: "Date"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														style: { backgroundColor: "#D97706" },
														children: "MU/Day"
													})
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: powerPositionData.map((row) => {
											const formatDateForTable = (dateStr) => {
												if (!dateStr) return "-";
												try {
													const parts = dateStr.split("-");
													return new Date(parts[0], parts[1] - 1, parts[2]).toLocaleDateString("en-GB", {
														day: "2-digit",
														month: "short",
														year: "2-digit"
													}).replace(/ /g, "-");
												} catch (e) {
													return dateStr;
												}
											};
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												style: { fontWeight: 800 },
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "text-start text-white ps-2",
														style: { backgroundColor: "#6B1D5F" },
														children: row.constituent === "WEST BENGAL" ? "W. Bengal" : row.constituent
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: { backgroundColor: "#FEF9C3" },
														children: row.daily_demand?.toLocaleString()
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: { backgroundColor: "#FEF9C3" },
														children: row.daily_demand_time || "-"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: { backgroundColor: "#FEF9C3" },
														children: row.daily_energy?.toFixed(2)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: { backgroundColor: "#E0F2FE" },
														children: row.all_time_demand?.toLocaleString()
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: { backgroundColor: "#E0F2FE" },
														children: formatDateForTable(row.all_time_demand_date)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: { backgroundColor: "#E0F2FE" },
														children: row.all_time_energy?.toFixed(2)
													})
												]
											}, row.constituent);
										}) })]
									})
								})]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "row g-4 mb-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-12",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "theme-glass-card p-0 overflow-hidden border border-light-subtle shadow-sm bg-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 text-dark d-flex align-items-center justify-content-between",
								style: { background: "linear-gradient(135deg, #DDEBC7 0%, #F5F8E8 100%)" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex align-items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, {
										size: 18,
										className: "text-success"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "fw-bold",
										style: { fontSize: "1.05rem" },
										children: ["Power System Data: ", powerSystemData?.date || portfolioData?.date || latestDate]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "badge bg-white text-dark border border-success-subtle small",
									children: "Derived + Date-effective base data"
								})]
							}), powerSystemLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-center py-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "spinner-border text-success spinner-border-sm me-2",
									role: "status"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-secondary small fw-bold",
									children: "Loading Power System Data..."
								})]
							}) : !powerSystemData?.columns?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center py-5 text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
									size: 24,
									className: "mb-2 text-secondary opacity-50"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "small mb-0",
									children: "No power system data available for this date."
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "table-responsive",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "table table-bordered align-middle mb-0 text-center",
									style: { minWidth: "980px" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										style: { fontSize: "0.76rem" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "text-start",
											style: {
												backgroundColor: "#DDEBC7",
												width: "260px"
											},
											children: "Power system Data"
										}), powerSystemData.columns.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											style: { backgroundColor: "#DDEBC7" },
											children: col.label
										}, col.key))]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: powerSystemData.rows.map((metric) => {
										const formatPowerSystemValue = (value, format) => {
											if (format === "date") {
												if (!value) return "-";
												const parts = String(value).split("-");
												if (parts.length !== 3) return value;
												return `${parts[2]}-${parts[1]}-${parts[0]}`;
											}
											const num = Number(value || 0);
											if (format === "number2") return num.toFixed(2);
											return Math.round(num).toLocaleString();
										};
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											style: {
												fontSize: "0.8rem",
												fontWeight: 700
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-start",
												style: { backgroundColor: "#F8FAFC" },
												children: metric.label
											}), powerSystemData.columns.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												style: { backgroundColor: "#FFFFFF" },
												children: metric.key === "installed_capacity" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: "btn btn-link p-0 fw-bold text-decoration-none",
													onClick: () => openGeneratingStationsModal(col.key),
													style: {
														fontSize: "0.8rem",
														color: "#03624C"
													},
													title: `View generating stations for ${col.label}`,
													children: formatPowerSystemValue(powerSystemData.values?.[col.key]?.[metric.key], metric.format)
												}) : formatPowerSystemValue(powerSystemData.values?.[col.key]?.[metric.key], metric.format)
											}, col.key))]
										}, metric.key);
									}) })]
								})
							})]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-none",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-12 col-xl-7",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "theme-glass-card p-0 overflow-hidden border border-light-subtle shadow-sm bg-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 text-white d-flex align-items-center justify-content-between",
								style: { backgroundColor: "#B0002B" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex align-items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertTriangle, { size: 18 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "fw-bold",
										style: { fontSize: "1rem" },
										children: ["Max Load Shedding: ", loadsheddingData?.date || powerSystemData?.date || latestDate]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "btn btn-sm btn-light py-1 px-2 d-flex align-items-center gap-1",
									onClick: () => loadLoadshedding(loadsheddingData?.date || powerSystemData?.date || latestDate, true),
									disabled: loadsheddingLoading,
									style: {
										fontSize: "0.72rem",
										fontWeight: 800
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
										size: 12,
										className: loadsheddingLoading ? "animate-spin-custom" : ""
									}), "Fetch"]
								})]
							}), loadsheddingLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-center py-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "spinner-border text-danger spinner-border-sm me-2",
									role: "status"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-secondary small fw-bold",
									children: "Loading load shedding..."
								})]
							}) : !loadsheddingData?.rows?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center py-4 text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
									size: 22,
									className: "mb-2 text-secondary opacity-50"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "small mb-0",
									children: "No load shedding data available."
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "table-responsive",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "table table-bordered align-middle text-center mb-0",
									style: { minWidth: "460px" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "text-white",
										style: {
											backgroundColor: "#B0002B",
											fontSize: "0.78rem"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												style: {
													width: "52%",
													backgroundColor: "#B0002B"
												},
												children: "Constituents"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												style: { backgroundColor: "#B0002B" },
												children: "Max. Load shedding"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												style: { backgroundColor: "#B0002B" },
												children: "Time"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: loadsheddingData.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										style: {
											fontWeight: 800,
											fontSize: "0.82rem"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-white",
												style: { backgroundColor: "#B0002B" },
												children: row.state
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												style: { backgroundColor: "#F8B4B4" },
												children: Number(row.max_load_shedding || 0).toLocaleString()
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												style: { backgroundColor: "#F8B4B4" },
												children: row.time || "N/A"
											})
										]
									}, row.state)) })]
								})
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-12 col-xl-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "theme-glass-card p-0 overflow-hidden border border-light-subtle shadow-sm bg-white h-100",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-3 text-center fw-bold text-dark",
									style: {
										backgroundColor: "#92D050",
										fontSize: "0.95rem"
									},
									children: "Net generation changes during the day(+/-)"
								}),
								outageChangeLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex align-items-center justify-content-center py-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border text-success spinner-border-sm me-2",
										role: "status"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-secondary small fw-bold",
										children: "Loading generation changes..."
									})]
								}) : !outageChangeData?.summary ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center py-5 text-muted",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
										size: 22,
										className: "mb-2 text-secondary opacity-50"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "small mb-0",
										children: "No generation outage change data."
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "table table-bordered align-middle text-center mb-0",
									style: { tableLayout: "fixed" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										style: {
											backgroundColor: "#9DC3E6",
											fontSize: "0.78rem",
											fontWeight: 900
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Units brought on Bar (MW) (+ve)" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Units went out of Bar (MW) (-ve)" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Net generation changes" })
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										style: {
											backgroundColor: "#FFFF00",
											fontSize: "0.9rem",
											fontWeight: 900
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "btn btn-link p-0 fw-bold text-decoration-none text-dark",
												onClick: () => {
													setOutageModalType("restored");
													setOutageModalOpen(true);
												},
												children: Number(outageChangeData.summary.restored_mw || 0).toLocaleString()
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												className: "btn btn-link p-0 fw-bold text-decoration-none text-dark",
												onClick: () => {
													setOutageModalType("tripped");
													setOutageModalOpen(true);
												},
												children: ["-", Number(outageChangeData.summary.tripped_mw || 0).toLocaleString()]
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: Number(outageChangeData.summary.net_mw || 0).toLocaleString() })
										]
									}) })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "d-flex justify-content-end p-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "btn btn-sm theme-btn-outline py-1 px-2 d-flex align-items-center gap-1",
										onClick: () => loadGenerationOutageChanges(outageChangeData?.date || powerSystemData?.date || latestDate, true),
										disabled: outageChangeLoading,
										style: { fontSize: "0.72rem" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
											size: 12,
											className: outageChangeLoading ? "animate-spin-custom" : ""
										}), "Fetch"]
									})
								})
							]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "d-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-12",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "theme-glass-card p-0 overflow-hidden border border-light-subtle shadow-sm bg-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 text-white d-flex align-items-center justify-content-between",
								style: { background: "linear-gradient(135deg, #08103A 0%, #0057B7 100%)" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex align-items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
										size: 18,
										className: "text-warning animate-pulse"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "fw-bold",
										style: {
											fontSize: "1.05rem",
											letterSpacing: "-0.01em"
										},
										children: ["ER Power Position: ", portfolioData?.date || latestDate]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "badge bg-white bg-opacity-20 text-white border border-white border-opacity-10 small font-monospace",
									children: "Max Demand & Energy"
								})]
							}), powerPositionLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-center py-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "spinner-border text-success spinner-border-sm me-2",
									role: "status"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-secondary small fw-bold",
									children: "Loading Power Position Table..."
								})]
							}) : powerPositionData.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center py-5 text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
									size: 24,
									className: "mb-2 text-secondary opacity-50"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "small mb-0",
									children: "No power position records available for this date."
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "table-responsive",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "table table-bordered align-middle mb-0 text-center",
									style: { minWidth: "900px" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("thead", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "text-white align-middle",
										style: {
											fontSize: "0.75rem",
											textTransform: "uppercase",
											letterSpacing: "0.05em",
											fontWeight: "700"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												style: {
													backgroundColor: "#6B1D5F",
													width: "14%",
													borderRight: "2px solid rgba(255,255,255,0.2)",
													borderBottom: "none"
												},
												rowSpan: "2",
												className: "align-middle fw-bold",
												children: "Constituents"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												style: {
													backgroundColor: "#1F7A8C",
													borderRight: "2px solid rgba(255,255,255,0.2)",
													borderBottom: "1px solid rgba(255,255,255,0.2)"
												},
												colSpan: "3",
												className: "fw-bold",
												children: "Daily Power Position"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												style: {
													backgroundColor: "#D97706",
													borderBottom: "1px solid rgba(255,255,255,0.2)"
												},
												colSpan: "5",
												className: "fw-bold",
												children: "All Time High"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "text-white align-middle",
										style: {
											fontSize: "0.7rem",
											fontWeight: "700"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												style: {
													backgroundColor: "#1F7A8C",
													borderRight: "1px solid rgba(255,255,255,0.15)"
												},
												children: "Max demand (MW)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												style: {
													backgroundColor: "#1F7A8C",
													borderRight: "1px solid rgba(255,255,255,0.15)"
												},
												children: "Time"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												style: {
													backgroundColor: "#1F7A8C",
													borderRight: "2px solid rgba(255,255,255,0.2)"
												},
												children: "MU/Day"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												style: {
													backgroundColor: "#D97706",
													borderRight: "1px solid rgba(255,255,255,0.15)"
												},
												children: "Demand Met (MW)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												style: {
													backgroundColor: "#D97706",
													borderRight: "1px solid rgba(255,255,255,0.15)"
												},
												children: "Demand Date"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												style: {
													backgroundColor: "#D97706",
													borderRight: "1px solid rgba(255,255,255,0.15)"
												},
												children: "Demand Time"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												style: {
													backgroundColor: "#D97706",
													borderRight: "1px solid rgba(255,255,255,0.15)"
												},
												children: "MU/Day"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												style: { backgroundColor: "#D97706" },
												children: "Energy Date"
											})
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: powerPositionData.map((row) => {
										const formatDateForTable = (dateStr) => {
											if (!dateStr) return "-";
											try {
												const parts = dateStr.split("-");
												return new Date(parts[0], parts[1] - 1, parts[2]).toLocaleDateString("en-GB", {
													day: "2-digit",
													month: "short",
													year: "2-digit"
												}).replace(/ /g, "-");
											} catch (e) {
												return dateStr;
											}
										};
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											style: {
												fontSize: "0.82rem",
												fontWeight: "700"
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: {
														backgroundColor: "#6B1D5F",
														color: "white",
														borderRight: "2px solid rgba(0,0,0,0.1)"
													},
													className: "text-start ps-3",
													children: row.constituent === "WEST BENGAL" ? "W. Bengal" : row.constituent
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: `position-relative ${row.demand_break ? "theme-cell-record-break" : ""}`,
													style: {
														backgroundColor: "#FEF9C3",
														borderRight: "1px solid rgba(0,0,0,0.05)"
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "d-flex align-items-center justify-content-center gap-1",
														children: [row.daily_demand?.toLocaleString(), row.demand_break && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
															size: 11,
															className: "text-success animate-pulse"
														})]
													}), row.demand_break && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "record-break-tooltip",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "New Record Met!" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
															"+",
															row.demand_diff_mw,
															" MW (+",
															row.demand_diff_pct,
															"%)"
														] })]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: {
														backgroundColor: "#FEF9C3",
														borderRight: "1px solid rgba(0,0,0,0.05)"
													},
													children: row.daily_demand_time || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: `position-relative ${row.energy_break ? "theme-cell-record-break" : ""}`,
													style: {
														backgroundColor: "#FEF9C3",
														borderRight: "2px solid rgba(0,0,0,0.1)"
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "d-flex align-items-center justify-content-center gap-1",
														children: [row.daily_energy?.toFixed(2), row.energy_break && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
															size: 11,
															className: "text-success animate-pulse"
														})]
													}), row.energy_break && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "record-break-tooltip",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "New Record Met!" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
															"+",
															row.energy_diff_mu,
															" MU (+",
															row.energy_diff_pct,
															"%)"
														] })]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: {
														backgroundColor: "#E0F2FE",
														borderRight: "1px solid rgba(0,0,0,0.05)"
													},
													children: row.all_time_demand?.toLocaleString()
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: {
														backgroundColor: "#E0F2FE",
														borderRight: "1px solid rgba(0,0,0,0.05)"
													},
													children: formatDateForTable(row.all_time_demand_date)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: {
														backgroundColor: "#E0F2FE",
														borderRight: "1px solid rgba(0,0,0,0.05)"
													},
													children: row.all_time_demand_time || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: {
														backgroundColor: "#E0F2FE",
														borderRight: "1px solid rgba(0,0,0,0.05)"
													},
													children: row.all_time_energy?.toFixed(2)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: { backgroundColor: "#E0F2FE" },
													children: formatDateForTable(row.all_time_energy_date)
												})
											]
										}, row.constituent);
									}) })]
								})
							})]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
            .theme-cell-record-break {
              background-color: #A7F3D0 !important;
              color: #065F46 !important;
              outline: 2px solid #059669;
              outline-offset: -2px;
              animation: pulse-record-break 2s infinite;
              cursor: pointer;
            }
            @keyframes pulse-record-break {
              0% { box-shadow: inset 0 0 4px #059669; }
              50% { box-shadow: inset 0 0 12px #059669; }
              100% { box-shadow: inset 0 0 4px #059669; }
            }
            .record-break-tooltip {
              position: absolute;
              bottom: 125%;
              left: 50%;
              transform: translateX(-50%);
              background-color: #022726;
              color: #fff;
              padding: 8px 12px;
              border-radius: 8px;
              font-size: 0.72rem;
              font-weight: 500;
              box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
              white-space: nowrap;
              pointer-events: none;
              opacity: 0;
              visibility: hidden;
              transition: opacity 0.2s, visibility 0.2s;
              z-index: 100;
            }
            .record-break-tooltip::after {
              content: "";
              position: absolute;
              top: 100%;
              left: 50%;
              transform: translateX(-50%);
              border-width: 6px;
              border-style: solid;
              border-color: #022726 transparent transparent transparent;
            }
            .position-relative:hover .record-break-tooltip {
              opacity: 1;
              visibility: visible;
            }
          ` })
			] }),
			highlightsModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WidgetLoader, {
					minHeight: 180,
					label: "Loading report..."
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PSPHighlightsReport, {
					open: highlightsModalOpen,
					onClose: () => {
						setHighlightsModalOpen(false);
						if (highlightsOnly) navigate("/psp-dashboard");
					},
					reportDate: selectedDate || portfolioData?.date || latestDate,
					powerPositionData,
					loadsheddingData,
					outageChangeData,
					portfolioData,
					highestRecords,
					powerSystemData,
					selectedDate: selectedDate || portfolioData?.date || latestDate,
					dateOptions: (statusData || []).filter((item) => item.status === "SUCCESS"),
					onDateChange: handleDateChange,
					dateLoading: portfolioLoading || powerPositionLoading || powerSystemLoading || loadsheddingLoading || outageChangeLoading
				})
			}),
			nldcDataModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "modal fade show d-block",
				tabIndex: "-1",
				style: { backgroundColor: "rgba(2, 39, 38, 0.55)" },
				onClick: () => setNldcDataModalOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "modal-dialog modal-fullscreen-lg-down modal-xl modal-dialog-centered",
					style: { maxWidth: "1320px" },
					onClick: (event) => event.stopPropagation(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "modal-content theme-glass-card border-0 p-3",
						style: { borderRadius: "18px" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "modal-header border-0 pb-2 d-flex justify-content-between align-items-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", {
								className: "modal-title fw-bold text-dark d-flex align-items-center gap-2 mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {
									size: 18,
									className: "text-success"
								}), "NLDC Data"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "small text-muted mb-0",
								children: "Maximum demand trend and All India 15-minute generation contribution from Mongo snapshots."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn-close",
								"aria-label": "Close",
								onClick: () => setNldcDataModalOpen(false)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "modal-body pt-2",
							style: {
								maxHeight: "82vh",
								overflowY: "auto"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded border border-light-subtle bg-white p-3 mb-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex align-items-start justify-content-between gap-3 flex-wrap mb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "h6 fw-bold mb-0 text-dark",
											children: "NLDC Region & India Maximum Demand Trend"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "small text-muted mb-0",
											style: { fontSize: "0.72rem" },
											children: nldcDemandMode === "yearly" ? "Daily time series with calendar-year maximum demand callouts." : "Daily maximum demand met by selected region."
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "d-flex align-items-end gap-2 flex-wrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "form-label small fw-bold text-secondary mb-1",
												children: "Date Range"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
												mode: "range",
												className: "form-control theme-input py-1",
												value: nldcDemandStartDate,
												endValue: nldcDemandEndDate,
												onRangeChange: (start, end) => {
													setNldcDemandStartDate(start);
													setNldcDemandEndDate(end);
												},
												style: {
													fontSize: "0.75rem",
													width: "210px"
												}
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												className: "btn theme-btn-outline theme-btn-mini d-flex align-items-center gap-2",
												onClick: () => loadNldcDemandTrend(nldcDemandStartDate, nldcDemandEndDate),
												disabled: nldcDemandLoading,
												style: { height: "32px" },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
													size: 12,
													className: nldcDemandLoading ? "animate-spin-custom" : ""
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Load" })]
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex align-items-center gap-2 flex-wrap mb-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: `btn theme-btn-mini ${nldcDemandViewMode === "overall" ? "theme-btn-primary" : "theme-btn-outline"}`,
												onClick: () => setNldcDemandViewMode("overall"),
												style: { fontSize: "0.72rem" },
												children: "Overall Max"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: `btn theme-btn-mini ${nldcDemandViewMode === "solar" ? "theme-btn-primary" : "theme-btn-outline"}`,
												onClick: () => setNldcDemandViewMode("solar"),
												style: { fontSize: "0.72rem" },
												children: "Solar / Non-solar"
											}),
											nldcDemandViewMode === "solar" && NLDC_DEMAND_COMPONENTS.map((component) => {
												const checked = selectedNldcDemandComponents.includes(component.key);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: `btn theme-btn-mini ${checked ? "theme-btn-primary" : "theme-btn-outline"}`,
													onClick: () => toggleNldcDemandComponent(component.key),
													style: { fontSize: "0.72rem" },
													children: component.label
												}, component.key);
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "btn theme-btn-outline theme-btn-mini",
												onClick: selectOnlyAllIndiaDemand,
												style: { fontSize: "0.72rem" },
												children: "All India Only"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "btn theme-btn-outline theme-btn-mini",
												onClick: selectAllNldcDemandRegions,
												style: { fontSize: "0.72rem" },
												children: "All Regions"
											}),
											NLDC_DEMAND_LINES.map((line) => {
												const checked = selectedNldcDemandKeys.includes(line.key);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: `btn theme-btn-mini ${checked ? "theme-btn-primary" : "theme-btn-outline"}`,
													onClick: () => toggleNldcDemandLine(line.key),
													style: {
														fontSize: "0.72rem",
														borderColor: line.color,
														color: checked ? void 0 : line.color
													},
													children: line.label
												}, line.key);
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "row g-2 mb-3",
										children: visibleNldcDemandLines.map((line) => {
											const maxItem = (nldcDemandMaxByKey[line.key] || {})[line.maxKey] || {};
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "col-12 col-sm-6 col-xl-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded border border-light-subtle p-2 h-100",
													style: { background: "#F8FAFC" },
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "d-flex align-items-center gap-1 mb-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "rounded-circle d-inline-block",
																style: {
																	width: "7px",
																	height: "7px",
																	backgroundColor: line.color
																}
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "fw-bold text-dark",
																style: { fontSize: "0.72rem" },
																children: line.label
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "fw-bold text-success-emphasis",
															style: { fontSize: "0.94rem" },
															children: maxItem.value ? `${formatMw(maxItem.value)} MW` : "-"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-muted",
															style: { fontSize: "0.68rem" },
															children: [formatDisplayDate(maxItem.date), maxItem.time].filter(Boolean).join(" | ") || "-"
														})
													]
												})
											}, `modal-max-${line.dataKey}`);
										})
									}),
									nldcDemandMode === "yearly" && nldcDemandYearlyCards.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded border border-success-subtle p-2 mb-3",
										style: { background: "#F8FAFC" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "fw-bold text-dark mb-2",
											style: { fontSize: "0.74rem" },
											children: "Yearly Max Callouts"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "d-flex flex-wrap gap-2",
											children: nldcDemandYearlyCards.map((marker) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded border border-light-subtle px-2 py-1",
												style: {
													minWidth: "150px",
													background: marker.hasData ? "#fff" : "#F8FAFC",
													opacity: marker.hasData ? 1 : .72
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "d-flex align-items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "rounded-circle d-inline-block",
															style: {
																width: "7px",
																height: "7px",
																backgroundColor: marker.color
															}
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "fw-bold text-dark",
															style: { fontSize: "0.68rem" },
															children: [
																marker.label,
																" ",
																marker.year
															]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "fw-bold text-success-emphasis",
														style: { fontSize: "0.86rem" },
														children: marker.hasData ? `${formatMw(marker.value)} MW` : "-"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-muted",
														style: { fontSize: "0.65rem" },
														children: marker.hasData ? [formatDisplayDate(marker.date), marker.time].filter(Boolean).join(" | ") || "-" : "No data in range"
													})
												]
											}, `yearly-card-${marker.dataKey}-${marker.year}`))
										})]
									}),
									nldcDemandLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex align-items-center justify-content-center py-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "spinner-border text-success spinner-border-sm me-2",
											role: "status"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-secondary small fw-bold",
											children: "Loading NLDC demand trend..."
										})]
									}) : !nldcDemandRows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center py-5 text-muted",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
											size: 26,
											className: "mb-2 text-secondary opacity-50"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "small mb-0",
											children: nldcDemandError || "No NLDC demand records found for this range."
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											width: "100%",
											height: "330px"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
											width: "100%",
											height: "100%",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
												data: nldcDemandRows,
												margin: {
													top: 64,
													right: nldcDemandUseRightAxis ? 34 : 14,
													left: 8,
													bottom: 0
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { ...CHART_GRID_PROPS }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
														dataKey: "period",
														stroke: "#0B453A",
														style: { fontSize: "0.7rem" },
														minTickGap: 18
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
														yAxisId: "left",
														stroke: "#022726",
														style: { fontSize: "0.7rem" },
														tickFormatter: (value) => `${Math.round(value / 1e3)}k`
													}),
													nldcDemandUseRightAxis && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
														yAxisId: "right",
														orientation: "right",
														stroke: "#17876D",
														style: { fontSize: "0.7rem" },
														tickFormatter: (value) => `${Math.round(value / 1e3)}k`
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: ({ active, payload, label }) => {
														if (!active || !payload || !payload.length) return null;
														const row = payload[0]?.payload || {};
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "theme-chart-tooltip bg-white p-2 border rounded shadow-sm",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "fw-bold text-dark mb-1",
																children: label
															}), payload.map((item) => {
																const key = item.dataKey;
																return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "d-flex justify-content-between gap-3",
																	style: { fontSize: "0.75rem" },
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		style: { color: item.color },
																		children: item.name
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "fw-bold text-dark",
																		children: [
																			formatMw(item.value),
																			" MW ",
																			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																				className: "text-muted fw-normal ms-1",
																				children: [
																					row[`${key}_date`] || row.date,
																					" ",
																					row[`${key}_time`] || ""
																				]
																			})
																		]
																	})]
																}, key);
															})]
														});
													} }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
														verticalAlign: "top",
														height: 28,
														iconType: "circle"
													}),
													nldcDemandYearlyMarkers.map((marker) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReferenceDot, {
														x: marker.date,
														y: marker.value,
														yAxisId: nldcDemandUseRightAxis && marker.regionKey !== "ALL INDIA" ? "right" : "left",
														r: 4,
														fill: "#fff",
														stroke: marker.color,
														strokeWidth: 2,
														label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NldcYearlyMarkerLabel, { marker })
													}, `yearly-marker-${marker.dataKey}-${marker.year}`)),
													visibleNldcDemandLines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
														type: "monotone",
														dataKey: line.dataKey,
														name: line.label,
														yAxisId: nldcDemandUseRightAxis && line.key !== "ALL INDIA" ? "right" : "left",
														stroke: line.color,
														strokeWidth: line.strokeWidth || 2.2,
														strokeDasharray: line.strokeDasharray || (nldcDemandUseRightAxis && line.key !== "ALL INDIA" ? "5 3" : void 0),
														dot: nldcDemandRows.length <= 45,
														connectNulls: true
													}, line.dataKey))
												]
											})
										})
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded border border-light-subtle bg-white p-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex align-items-start justify-content-between gap-3 flex-wrap mb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "h6 fw-bold mb-0 text-dark d-flex align-items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
												size: 16,
												className: "text-success"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "All India Demand Contribution" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "small text-muted mb-0",
											style: { fontSize: "0.72rem" },
											children: [
												"Block-wise generation breakup from India_15_Min_Demand for ",
												formatDisplayDate(nldcGenerationDate),
												nldcGenerationEndDate !== nldcGenerationDate ? ` to ${formatDisplayDate(nldcGenerationEndDate)}` : "",
												"."
											]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "d-flex align-items-end gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "form-label small fw-bold text-secondary mb-1",
													children: "Date range"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
													mode: "range",
													className: "form-control theme-input py-1",
													value: nldcGenerationDate,
													endValue: nldcGenerationEndDate,
													onRangeChange: (start, end) => {
														setNldcGenerationDate(start);
														setNldcGenerationEndDate(end);
													},
													style: {
														fontSize: "0.75rem",
														width: "210px"
													}
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													className: "btn theme-btn-outline theme-btn-mini d-flex align-items-center gap-2",
													onClick: () => loadNldcGenerationBreakup(nldcGenerationDate, nldcGenerationEndDate),
													disabled: nldcGenerationLoading,
													style: { height: "32px" },
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
														size: 12,
														className: nldcGenerationLoading ? "animate-spin-custom" : ""
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Load" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													className: "btn theme-btn-primary theme-btn-mini d-flex align-items-center gap-2",
													onClick: downloadNldcGenerationExcel,
													disabled: nldcGenerationLoading || nldcGenerationDownloading || !nldcGenerationRows.length,
													style: { height: "32px" },
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: nldcGenerationDownloading ? "Preparing..." : "Excel" })]
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex align-items-center justify-content-between gap-2 flex-wrap mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "small fw-bold text-secondary",
											children: "Chart data points"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "d-flex gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "btn theme-btn-outline theme-btn-mini",
												onClick: () => setSelectedNldcGenerationKeys(availableNldcGenerationComponents.map((item) => item.key)),
												children: "Select all"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "btn theme-btn-outline theme-btn-mini",
												onClick: () => setSelectedNldcGenerationKeys([]),
												children: "Deselect all"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "row g-2 mb-3",
										children: availableNldcGenerationComponents.map((component) => {
											const summary = nldcGenerationSummaryByKey[component.key] || {};
											const selected = selectedNldcGenerationKeys.includes(component.key);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "col-6 col-md-4 col-xl-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => toggleNldcGenerationComponent(component.key),
													className: "rounded border p-2 h-100 w-100 text-start",
													style: {
														background: selected ? "#F8FAFC" : "#F1F5F9",
														borderColor: selected ? component.color : "#CBD5E1",
														opacity: selected ? 1 : .55,
														cursor: "pointer"
													},
													"aria-pressed": selected,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "d-flex align-items-center gap-1 mb-1",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "d-inline-flex align-items-center justify-content-center rounded",
																	style: {
																		width: 14,
																		height: 14,
																		border: `1px solid ${selected ? component.color : "#94A3B8"}`,
																		color: "#FFFFFF",
																		background: selected ? component.color : "transparent",
																		fontSize: 10
																	},
																	children: selected ? "✓" : ""
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "rounded-circle d-inline-block",
																	style: {
																		width: "7px",
																		height: "7px",
																		backgroundColor: component.color
																	}
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "fw-bold text-dark",
																	style: { fontSize: "0.7rem" },
																	children: component.label
																})
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "fw-bold text-success-emphasis",
															style: { fontSize: "0.88rem" },
															children: [formatMw(summary.max), " MW"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "text-muted",
															style: { fontSize: "0.66rem" },
															children: [
																"Share ",
																Number(summary.share || 0).toFixed(1),
																"%"
															]
														})
													]
												})
											}, `gen-summary-${component.key}`);
										})
									}),
									Number(selectedNldcGenerationMix?.total_generation || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "d-flex align-items-center gap-1 flex-wrap mb-2",
										children: [
											["peak_generation", "Peak Generation"],
											["solar_max_demand", "Solar Max Demand"],
											["non_solar_max_demand", "Non-Solar Max Demand"]
										].map(([mode, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: `btn theme-btn-mini ${nldcGenerationMixMode === mode ? "theme-btn-primary" : "theme-btn-outline"}`,
											onClick: () => setNldcGenerationMixMode(mode),
											style: { fontSize: "0.72rem" },
											children: label
										}, `generation-mix-mode-${mode}`))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "row g-2 mb-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "col-12",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded border border-light-subtle h-100 p-3",
												style: { background: "linear-gradient(135deg, #F8FAFC 0%, #FFF7E6 100%)" },
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "small text-uppercase fw-bold text-secondary mb-1",
														children: selectedNldcGenerationMix.label || "Generation mix"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "d-flex align-items-end gap-2 mb-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "fw-bold text-dark",
															style: { fontSize: "1.45rem" },
															children: [formatMw(selectedNldcGenerationMix.total_generation), " MW"]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "small text-muted mb-1",
															children: [
																"generation at ",
																selectedNldcGenerationMix.timestamp || "-",
																", Block ",
																selectedNldcGenerationMix.block || "-"
															]
														})]
													}),
													Number(selectedNldcGenerationMix?.demand_value || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "small fw-bold text-success-emphasis",
														children: [
															"Demand: ",
															formatMw(selectedNldcGenerationMix.demand_value),
															" MW at ",
															selectedNldcGenerationMix.demand_time || "-"
														]
													}),
													nldcMaximumGenerationMixData.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "mt-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "d-flex justify-content-between gap-3 mb-1",
															style: { fontSize: "0.76rem" },
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "fw-bold",
																style: { color: item.color },
																children: item.name
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "fw-bold text-dark",
																children: [
																	formatMw(item.value),
																	" MW · ",
																	item.share.toFixed(1),
																	"%"
																]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "progress",
															style: {
																height: "9px",
																background: "#E2E8F0"
															},
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "progress-bar",
																style: {
																	width: `${Math.max(0, Math.min(100, item.share))}%`,
																	background: item.color
																}
															})
														})]
													}, `max-mix-${item.name}`))
												]
											})
										})
									})] }),
									nldcGenerationLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex align-items-center justify-content-center py-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "spinner-border text-success spinner-border-sm me-2",
											role: "status"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-secondary small fw-bold",
											children: "Loading generation contribution..."
										})]
									}) : !nldcGenerationRows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center py-5 text-muted",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
											size: 26,
											className: "mb-2 text-secondary opacity-50"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "small mb-0",
											children: nldcGenerationError || "No India 15 Min generation rows found for this date."
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											width: "100%",
											height: "360px"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
											width: "100%",
											height: "100%",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
												data: nldcGenerationRows,
												margin: {
													top: 12,
													right: 18,
													left: 0,
													bottom: 0
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { ...CHART_GRID_PROPS }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
														dataKey: "chart_timestamp",
														stroke: "#0B453A",
														style: { fontSize: "0.7rem" },
														minTickGap: 32
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
														stroke: "#022726",
														style: { fontSize: "0.7rem" },
														tickFormatter: (value) => `${Math.round(value / 1e3)}k`
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: ({ active, payload, label }) => {
														if (!active || !payload || !payload.length) return null;
														const total = payload.reduce((sum, item) => sum + Number(item.value || 0), 0);
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "theme-chart-tooltip bg-white p-2 border rounded shadow-sm",
															style: { minWidth: "250px" },
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "fw-bold text-dark mb-1",
																	children: label
																}),
																payload.slice().reverse().map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "d-flex justify-content-between gap-3",
																	style: { fontSize: "0.74rem" },
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		style: { color: item.color },
																		children: item.name
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "fw-bold text-dark",
																		children: [formatMw(item.value), " MW"]
																	})]
																}, item.dataKey)),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "border-top mt-1 pt-1 d-flex justify-content-between fw-bold",
																	style: { fontSize: "0.74rem" },
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [formatMw(total), " MW"] })]
																}),
																Number(nldcAllIndiaDemand?.value || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "mt-1 pt-1 d-flex justify-content-between fw-bold",
																	style: {
																		fontSize: "0.74rem",
																		color: "#03624C"
																	},
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "All India Demand (Daily Max)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
																		formatMw(nldcAllIndiaDemand.value),
																		" MW at ",
																		nldcAllIndiaDemand.time || "-"
																	] })]
																})
															]
														});
													} }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
														verticalAlign: "top",
														height: 30,
														iconType: "circle"
													}),
													visibleNldcGenerationComponents.map((component) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
														type: "monotone",
														dataKey: component.key,
														name: component.label,
														stackId: "generation",
														stroke: component.color,
														fill: component.color,
														fillOpacity: .72,
														connectNulls: true
													}, component.key))
												]
											})
										})
									})
								]
							})]
						})]
					})
				})
			}),
			frequencyTrendOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WidgetLoader, {
					minHeight: 180,
					label: "Loading frequency trend..."
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PSPFrequencyTrendModal, {
					open: frequencyTrendOpen,
					onClose: () => setFrequencyTrendOpen(false),
					data: frequencyTrend,
					loading: frequencyTrendLoading,
					error: frequencyTrendError,
					startDate: frequencyTrendStartDate,
					endDate: frequencyTrendEndDate,
					onStartDateChange: setFrequencyTrendStartDate,
					onEndDateChange: setFrequencyTrendEndDate,
					onLoad: () => loadFrequencyTrend(frequencyTrendStartDate, frequencyTrendEndDate)
				})
			}),
			false,
			outageModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "modal fade show d-block",
				style: {
					backgroundColor: "rgba(2, 39, 38, 0.65)",
					backdropFilter: "blur(4px)",
					zIndex: 1050
				},
				tabIndex: "-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "modal-dialog modal-xl modal-dialog-centered",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "modal-content theme-glass-card border-0 p-3",
						style: { borderRadius: "20px" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "modal-header border-0 pb-0 d-flex justify-content-between align-items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
									className: "modal-title fw-bold text-dark",
									children: outageModalType === "restored" ? "Units Brought on Bar" : "Units Went out of Bar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "small text-muted mb-0",
									children: [
										outageChangeData?.date,
										" compared with ",
										outageChangeData?.previous_date
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn-close",
									onClick: () => setOutageModalOpen(false),
									"aria-label": "Close",
									style: { filter: "invert(0.3)" }
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "modal-body py-3",
								children: (() => {
									const rows = outageModalType === "restored" ? outageChangeData?.restored || [] : outageChangeData?.tripped || [];
									if (!rows.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center text-muted py-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
											size: 24,
											className: "mb-2 text-secondary"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mb-0",
											children: "No units in this list."
										})]
									});
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "table-responsive",
										style: {
											maxHeight: "460px",
											overflowY: "auto"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											className: "table table-hover align-middle theme-table mb-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "text-start",
													children: "Unit"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Unit No." }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "text-end",
													children: "MW"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Location" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Owner" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Fuel" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Outage Type" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Outage" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Restoration" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Tentative Restoration" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "text-start",
													children: "Reason"
												})
											] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "text-start fw-bold text-dark",
													children: row.element_name || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.unit_number ?? "-" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "text-end fw-bold",
													children: row.installed_capacity?.toLocaleString()
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.location || "-" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.owner_name || "-" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.fuel || "-" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.outage_type || "-" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.outage_date ? `${row.outage_date} ${row.outage_time || ""}` : "-" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.revival_date ? `${row.revival_date} ${row.revival_time || ""}` : "-" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.expected_revival_date ? `${row.expected_revival_date} ${row.expected_revival_time || ""}` : "-" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "text-start text-secondary",
													children: row.reason || "-"
												})
											] }, row.id)) })]
										})
									});
								})()
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "modal-footer border-0 pt-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn theme-btn-outline",
									onClick: () => setOutageModalOpen(false),
									children: "Close"
								})
							})
						]
					})
				})
			}),
			stationModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "modal fade show d-block",
				style: {
					backgroundColor: "rgba(2, 39, 38, 0.65)",
					backdropFilter: "blur(4px)",
					zIndex: 1050
				},
				tabIndex: "-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "modal-dialog modal-xl modal-dialog-centered",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "modal-content theme-glass-card border-0 p-3",
						style: { borderRadius: "20px" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "modal-header border-0 pb-0 d-flex justify-content-between align-items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", {
									className: "modal-title fw-bold text-dark",
									children: [stationModalData?.state || "State", " Generating Stations"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "small text-muted mb-0",
									children: ["Installed capacity details for ", stationModalData?.date || powerSystemData?.date || latestDate]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn-close",
									onClick: () => setStationModalOpen(false),
									"aria-label": "Close",
									style: { filter: "invert(0.3)" }
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "modal-body py-3",
								children: stationModalLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex justify-content-center align-items-center py-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border text-success spinner-border-sm me-2",
										role: "status"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-secondary small fw-bold",
										children: "Loading generating stations..."
									})]
								}) : !stationModalData?.rows?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center text-muted py-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
										size: 24,
										className: "mb-2 text-secondary"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mb-0",
										children: "No generating station details found."
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex align-items-center justify-content-between p-3 mb-3 rounded bg-light border border-light-subtle",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "small text-secondary fw-bold",
										children: "Total Installed Capacity"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "fw-bold text-success",
										style: { fontSize: "1.1rem" },
										children: [stationModalData.total_installed_capacity?.toLocaleString(), " MW"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "table-responsive",
									style: {
										maxHeight: "460px",
										overflowY: "auto"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "table table-hover align-middle theme-table mb-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-start",
												children: "Generating Station"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Type" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Classification" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-end",
												children: "Installed MW"
											})
										] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: stationModalData.rows.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-start fw-bold text-dark",
												children: row.constituent_name || "-"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.station_type || "-" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.classification || "-" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-end fw-bold",
												children: row.installed_capacity?.toLocaleString()
											})
										] }, `${row.constituent_name}-${idx}`)) })]
									})
								})] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "modal-footer border-0 pt-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn theme-btn-outline",
									onClick: () => setStationModalOpen(false),
									children: "Close"
								})
							})
						]
					})
				})
			}),
			energyTrendModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "modal fade show d-block",
				style: {
					backgroundColor: "rgba(2, 39, 38, 0.65)",
					backdropFilter: "blur(4px)",
					zIndex: 1050
				},
				tabIndex: "-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "modal-dialog modal-xl modal-dialog-centered",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "modal-content theme-glass-card border-0 p-3",
						style: { borderRadius: "22px" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "modal-header border-0 pb-2 d-flex justify-content-between align-items-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", {
								className: "modal-title fw-bold text-dark d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {
									size: 18,
									className: "text-success"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "State Energy Consumption Trend" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "small text-muted mb-0",
								children: [
									formatDisplayDate(energyTrendStart),
									" to ",
									formatDisplayDate(energyTrendEnd),
									" | MU/Day"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn-close",
								onClick: () => setEnergyTrendModalOpen(false),
								"aria-label": "Close",
								style: { filter: "invert(0.3)" }
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "modal-body pt-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "row g-3 align-items-end mb-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "col-12 col-md-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "form-label small fw-bold text-secondary mb-1",
												children: "Date Range"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
												mode: "range",
												className: "form-control theme-input",
												value: energyTrendStart,
												endValue: energyTrendEnd,
												onRangeChange: (start, end) => {
													setEnergyTrendStart(start);
													setEnergyTrendEnd(end);
												}
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "col-12 col-md-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "form-label small fw-bold text-secondary mb-1",
												children: "Trend View"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												className: "form-select theme-input",
												value: energyTrendFocusKey,
												onChange: (event) => handleEnergyTrendFocusChange(event.target.value),
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "all",
														children: "All States + ER"
													}),
													energyTrendLines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: line.key,
														children: line.label
													}, line.key)),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "custom",
														disabled: true,
														children: "Custom Selection"
													})
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "col-12 col-md-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												className: "btn theme-btn-action w-100 d-flex align-items-center justify-content-center gap-2",
												onClick: () => loadEnergyTrend(energyTrendStart, energyTrendEnd),
												disabled: energyTrendLoading,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
													size: 14,
													className: energyTrendLoading ? "animate-spin-custom" : ""
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Apply" })]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "col-12 col-md-3",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3 rounded-4 bg-light border border-light-subtle h-100 d-flex align-items-center justify-content-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-muted small d-block fw-bold",
													children: ["Latest ", energyTrendSummaryLine?.label || "Selected"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "fw-bold text-success",
													style: {
														fontSize: "1.15rem",
														color: energyTrendSummaryLine?.color || "#03624C"
													},
													children: latestEnergyTrendRow && energyTrendSummaryLine ? `${Number(latestEnergyTrendRow[energyTrendSummaryLine.key] || 0).toFixed(2)} MU` : "-"
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "small text-secondary fw-semibold",
													children: latestEnergyTrendRow?.displayDate || "-"
												})]
											})
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "d-flex align-items-center gap-2 flex-wrap",
										children: energyTrendLines.map((line) => {
											const checked = selectedEnergyTrendKeys.includes(line.key);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "d-flex align-items-center gap-2 px-2 py-1 rounded-pill border border-light-subtle bg-light mb-0",
												style: {
													cursor: "pointer",
													fontSize: "0.76rem",
													fontWeight: 800
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "checkbox",
														checked,
														onChange: () => toggleEnergyTrendLine(line.key),
														style: { accentColor: line.color }
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "rounded-circle d-inline-block",
														style: {
															width: "8px",
															height: "8px",
															backgroundColor: line.color
														}
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: checked ? "text-dark" : "text-muted",
														children: line.label
													})
												]
											}, line.key);
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex align-items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "btn btn-sm theme-btn-outline",
												onClick: () => handleEnergyTrendFocusChange("all"),
												style: {
													fontSize: "0.72rem",
													padding: "4px 10px"
												},
												children: "All"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "btn btn-sm theme-btn-outline",
												onClick: () => handleEnergyTrendFocusChange("er"),
												style: {
													fontSize: "0.72rem",
													padding: "4px 10px"
												},
												children: "ER Only"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "d-flex align-items-center gap-2 px-2 py-1 rounded-pill border border-light-subtle bg-white mb-0",
												style: {
													cursor: "pointer",
													fontSize: "0.72rem",
													fontWeight: 800
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: showEnergyTrendCallouts,
													onChange: (event) => setShowEnergyTrendCallouts(event.target.checked),
													style: { accentColor: "#03624C" }
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Data call-outs" })]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "theme-glass-card border border-light-subtle p-3",
									style: { minHeight: "430px" },
									children: energyTrendLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex align-items-center justify-content-center",
										style: { height: "390px" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "spinner-border text-success spinner-border-sm me-2",
											role: "status"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-secondary small fw-bold",
											children: "Loading energy trend..."
										})]
									}) : !energyTrendRows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "d-flex flex-column align-items-center justify-content-center text-muted",
										style: { height: "390px" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
											size: 26,
											className: "mb-2"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mb-0 small fw-semibold",
											children: energyTrendError || "No energy trend data found for selected date range."
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											width: "100%",
											height: "340px"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
											width: "100%",
											height: "100%",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
												data: energyTrendRows,
												margin: {
													top: 12,
													right: 18,
													left: 0,
													bottom: 0
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { ...CHART_GRID_PROPS }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
														dataKey: "displayDate",
														tick: {
															fontSize: 11,
															fill: "#475569",
															fontWeight: 700
														},
														axisLine: { stroke: "#CBD5E1" },
														tickLine: false
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
														tick: {
															fontSize: 11,
															fill: "#475569",
															fontWeight: 700
														},
														axisLine: { stroke: "#CBD5E1" },
														tickLine: false,
														width: 52
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
														formatter: (value, name) => [`${Number(value || 0).toFixed(2)} MU`, name],
														labelStyle: {
															fontWeight: 900,
															color: "#022726"
														},
														contentStyle: {
															borderRadius: "10px",
															border: "1px solid rgba(2, 39, 38, 0.15)",
															boxShadow: "0 10px 20px rgba(15,23,42,0.12)",
															fontSize: "0.78rem"
														}
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
														verticalAlign: "top",
														height: 32,
														iconType: "circle",
														wrapperStyle: {
															fontSize: "0.75rem",
															fontWeight: 700
														}
													}),
													visibleEnergyTrendLines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
														type: "monotone",
														dataKey: line.key,
														name: line.label,
														stroke: line.color,
														strokeWidth: line.strokeWidth || 2.4,
														dot: {
															r: 2.5,
															strokeWidth: 1
														},
														activeDot: { r: 5 },
														isAnimationActive: false,
														children: showEnergyTrendCallouts && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabelList, {
															dataKey: line.key,
															position: "top",
															offset: 8,
															formatter: (value) => Number(value || 0).toFixed(1),
															style: {
																fill: line.color,
																fontSize: 10,
																fontWeight: 800
															}
														})
													}, line.key))
												]
											})
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "row g-2 mt-2",
										children: visibleEnergyTrendLines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "col-6 col-md-4 col-lg-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2 rounded bg-light border border-light-subtle text-center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "small fw-bold d-block",
													style: { color: line.color },
													children: line.label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "small text-dark fw-bold",
													children: [Number(latestEnergyTrendRow?.[line.key] || 0).toFixed(2), " MU"]
												})]
											})
										}, line.key))
									})] })
								})
							]
						})]
					})
				})
			}),
			energyModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "modal fade show d-block",
				style: {
					backgroundColor: "rgba(2, 39, 38, 0.65)",
					backdropFilter: "blur(4px)",
					zIndex: 1050
				},
				tabIndex: "-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "modal-dialog modal-dialog-centered",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "modal-content theme-glass-card border-0 p-4",
						style: { borderRadius: "24px" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "modal-header border-0 pb-0 d-flex justify-content-between align-items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
									className: "modal-title fw-bold text-dark",
									children: "State Energy Share Details"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "small text-muted mb-0",
									children: [
										"Total region energy share (Latest: ",
										energyData?.date || portfolioData?.date || latestDate,
										")"
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn-close",
									onClick: () => setEnergyModalOpen(false),
									"aria-label": "Close",
									style: { filter: "invert(0.3)" }
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "modal-body py-4",
								children: energyLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "d-flex justify-content-center align-items-center py-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border text-success",
										role: "status",
										style: { color: "#17876D" },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "visually-hidden",
											children: "Loading energy consumption details..."
										})
									})
								}) : !energyData?.states || energyData.states.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center text-muted py-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
										size: 24,
										className: "mb-2 text-secondary"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mb-0",
										children: "No energy consumption data found."
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 mb-4 rounded-4 bg-light border border-light-subtle text-start",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted small d-block uppercase-label",
										style: { fontSize: "0.68rem" },
										children: "Total region energy consumption"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "fw-bold text-success",
										style: {
											fontSize: "1.4rem",
											color: "#03624C"
										},
										children: [energyData.total?.toFixed(1), " MU"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "table-responsive",
									style: {
										maxHeight: "300px",
										overflowY: "auto"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "table table-hover align-middle theme-table mb-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												scope: "col",
												className: "text-start",
												children: "State"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												scope: "col",
												className: "text-end",
												children: "Consumption"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												scope: "col",
												className: "text-end",
												children: "Share"
											})
										] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: energyData.states.map((state, index) => {
											const pct = energyData.total > 0 ? state.consumption / energyData.total * 100 : 0;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "fw-bold text-dark text-start",
													style: { fontSize: "0.85rem" },
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "d-flex align-items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "rounded-circle d-inline-block",
															style: {
																width: "10px",
																height: "10px",
																backgroundColor: DONUT_COLORS[index % DONUT_COLORS.length]
															}
														}), state.name]
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "fw-bold text-dark text-end",
													style: { fontSize: "0.85rem" },
													children: [state.consumption?.toFixed(1), " MU"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "text-secondary text-end",
													style: { fontSize: "0.85rem" },
													children: [pct.toFixed(1), "%"]
												})
											] }, state.name);
										}) })]
									})
								})] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "modal-footer border-0 pt-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn theme-btn-outline w-100",
									onClick: () => setEnergyModalOpen(false),
									children: "Close"
								})
							})
						]
					})
				})
			}),
			powerPositionData.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row g-3",
				style: { marginBottom: "20px" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-12",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-glass-card p-4 h-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex align-items-start justify-content-between flex-wrap gap-2 mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-start",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "h6 fw-bold mb-0 text-dark d-flex align-items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
										size: 16,
										className: "text-primary"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PSP State-wise Demand & Energy Comparison" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "small text-muted mb-0",
									style: { fontSize: "0.72rem" },
									children: "Yesterday is plotted on the same line as the so far highest record for each state."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "badge rounded-pill text-primary border border-primary-subtle bg-primary-subtle px-3 py-2",
								children: "Demand first, Energy second"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "row g-3",
							children: [{
								key: "demand",
								title: "State-wise Demand",
								dailyKey: "daily_demand",
								highKey: "all_time_demand",
								unit: "MW"
							}, {
								key: "energy",
								title: "State-wise Energy",
								dailyKey: "daily_energy",
								highKey: "all_time_energy",
								unit: "MU"
							}].map((panel) => {
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "col-12 col-lg-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 rounded-4 border bg-white h-100",
										style: { borderColor: "#B8CCE3" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "d-flex align-items-center justify-content-between mb-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "fw-bold text-dark",
												children: panel.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "small text-muted",
												style: { fontSize: "0.72rem" },
												children: "Full bar = so far highest, filled bar = yesterday"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "small fw-bold text-primary",
												children: panel.unit
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "d-flex flex-column gap-2 theme-scrollbar",
											style: {
												maxHeight: "360px",
												overflowY: "auto",
												paddingRight: "4px"
											},
											children: powerPositionData.map((row) => {
												const daily = Number(row?.[panel.dailyKey] || 0);
												const high = Number(row?.[panel.highKey] || 0);
												const barKey = `${panel.key}-${row.constituent}`;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PSPComparisonBar, {
													state: row.constituent,
													daily,
													high,
													unit: panel.unit,
													metric: panel.key === "demand" ? "Demand" : "Energy",
													dailyDate: row.daily_date || row.daily_energy_date || selectedDate || latestDate,
													dailyTime: panel.key === "demand" ? row.daily_demand_time : null,
													highDate: panel.key === "demand" ? row.all_time_demand_date : row.all_time_energy_date,
													highTime: panel.key === "demand" ? row.all_time_demand_time : null
												}, barKey);
											})
										})]
									})
								}, panel.key);
							})
						})]
					})
				})
			}),
			modalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "modal fade show d-block",
				style: {
					backgroundColor: "rgba(2, 39, 38, 0.65)",
					backdropFilter: "blur(4px)",
					zIndex: 1050
				},
				tabIndex: "-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "modal-dialog modal-lg modal-dialog-centered",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "modal-content theme-glass-card border-0 p-3",
						style: { borderRadius: "24px" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "modal-header border-0 pb-0 d-flex justify-content-between align-items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
									className: "modal-title fw-bold text-dark",
									children: "PSP Ingestion Ledger Tracker"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "small text-muted mb-0",
									children: "Query database records status for any date range."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn-close",
									onClick: () => setModalOpen(false),
									"aria-label": "Close",
									style: { filter: "invert(0.3)" }
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "modal-body py-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "row g-3 mb-4 align-items-end",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-12 col-sm-8",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "Date Range"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
											mode: "range",
											className: "form-control theme-input w-100",
											value: filterStart,
											endValue: filterEnd,
											onRangeChange: (start, end) => {
												setFilterStart(start);
												setFilterEnd(end);
											}
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "col-12 col-sm-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											className: "btn theme-btn-primary w-100 py-2 d-flex align-items-center justify-content-center gap-2",
											onClick: () => loadModalStatus(filterStart, filterEnd),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Filter Ledger" })]
										})
									})]
								}), modalLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "d-flex justify-content-center align-items-center py-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border text-success",
										role: "status",
										style: { color: "#17876D" },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "visually-hidden",
											children: "Loading status logs..."
										})
									})
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "table-responsive",
									style: {
										maxHeight: "350px",
										overflowY: "auto"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "table table-hover align-middle theme-table mb-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												scope: "col",
												children: "Reporting Date"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												scope: "col",
												children: "Status"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												scope: "col",
												children: "Synced Timestamp (IST)"
											})
										] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: modalStatusData.length > 0 ? modalStatusData.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "fw-bold text-dark",
												style: { fontSize: "0.85rem" },
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "d-flex align-items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
														size: 14,
														className: "text-secondary"
													}), row.date]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.status === "SUCCESS" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "theme-badge-success",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fetched" })]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "theme-badge-missing",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertCircle, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Missing" })]
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-secondary",
												style: { fontSize: "0.8rem" },
												children: formatDateTime(row.fetched_at)
											})
										] }, row.date)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											colSpan: "3",
											className: "text-center text-muted py-5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
												size: 24,
												className: "mb-2 text-secondary"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mb-0",
												children: "No ingestion records found in selected range."
											})]
										}) }) })]
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "modal-footer border-0 pt-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn theme-btn-outline",
									onClick: () => setModalOpen(false),
									children: "Close Ledger"
								})
							})
						]
					})
				})
			})
		]
	}) });
}
export { PSPDashboard as default };
