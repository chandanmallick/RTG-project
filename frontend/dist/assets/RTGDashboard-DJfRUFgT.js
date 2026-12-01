import { D as Clock3, Fn as clsx, Jn as __toESM, Jt as Paper, Nt as Chip, P as AlertTriangle, St as Box, Un as require_react, Ut as IconButton, Wn as __commonJSMin, X as TextField, ft as DialogTitle, gn as createSvgIcon, ht as Dialog, n as AppShell, pt as DialogContent, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as TableContainer } from "./TableContainer-CGXtb2DT.js";
import { t as Autocomplete } from "./Autocomplete-C4iiUB99.js";
import { n as Tab, t as Tabs } from "./Tabs-8KoQEttD.js";
import { n as WarningAmberRounded_default, r as CloseRounded_default, t as showModernPopup } from "./ModernPopup-C1b4n4UB.js";
import { t as GlassCard } from "./GlassCard-B5KdjJDE.js";
import { n as GradientButton } from "./SectionAccordion-CeyMcZ9r.js";
import { t as CheckCircle2 } from "./check-circle-2-Dp2fX_gS.js";
import { t as API } from "./api-vfkz3Qb2.js";
import "./CalendarInput-CYi6MMXB.js";
import { t as RTGHistoricalDownload } from "./RTGHistoricalDownload-BNM16rKz.js";
import { $ as Tooltip, $t as selectAngleAxisRangeWithReversed, A as SetPolarGraphicalItem, Ar as svgPropertiesAndEvents, B as addRadiusAxis, Dn as selectChartLayout, G as LabelListFromLabelProp, Gt as combineConfiguredScale, H as removeRadiusAxis, In as ResponsiveContainer, Mr as svgPropertiesNoEvents, Mt as selectDuplicateDomain, N as SetPolarLegendPayload, Nr as svgPropertiesNoEventsFromUnknown, Nt as selectRealScaleType, Or as Layer, P as SetTooltipEntrySettings, Pn as usePolarChartLayout, Pt as selectRenderableAxisSettings, Q as Text, Qn as isCategoricalAxis, Qt as selectAngleAxis, R as getClassNameFromUnknown, Rn as useIsPanorama, Sn as JavascriptAnimate, Tr as roundTemplateLiteral, U as CartesianLabelListContextProvider, Un as getBandSizeOfAxis, V as removeAngleAxis, X as PolarLabelFromLabelProp, Xn as getTooltipNameProp, Y as PolarLabelContextProvider, Zn as getValueByDataKey, Zt as pickAxisType, an as defaultPolarAngleAxisProps, ar as useAppDispatch, bn as polarToCartesian, br as isNullish, cr as require_iteratee, dr as resolveDefaultProps, en as selectPolarViewBox, et as arrayTooltipSearcher, ft as combineAxisTicks, gt as combineGraphicalItemTicks, in as defaultPolarRadiusAxisProps, ir as createSelector, j as RegisterGraphicalItemId, l as XAxis, lr as require_isArrayLike, nn as selectRadiusAxisRangeWithReversed, on as DefaultZIndexes, or as useAppSelector, pn as selectChartDataAndAlwaysIgnoreIndexes, pr as adaptEventsOfChild, pt as combineCategoricalDomain, qt as rechartsScaleFactory, rn as getAxisTypeBasedOnLayout, tn as selectRadiusAxis, tt as ZIndexLayer, ur as require_identity, vn as degreeToRadian, vr as interpolate, wr as noop, xn as useAnimationId, z as addAngleAxis } from "./CartesianChart-uV0Y__RL.js";
import { a as selectPolarAppliedValues, c as selectUnfilteredPolarItems, i as Pie, n as PolarChart, o as selectPolarAxisCheckedDomain, r as defaultPolarChartProps, s as selectPolarNiceTicks, t as PieChart } from "./PieChart-DEmNVXX4.js";
import { i as Cell } from "./tooltipContext-D7ak57jE.js";
import { i as Dot, n as ActivePoints, r as Dots } from "./getRadiusAndStrokeWidthFromDot-BQZQJejf.js";
import { t as AreaChart } from "./AreaChart-CmJbq_CN.js";
import { t as Area } from "./Area-CRPxiU9d.js";
// node_modules/recharts/es6/shape/Polygon.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var _excluded$4 = [
	"points",
	"className",
	"baseLinePoints",
	"connectNulls"
];
var _templateObject;
function _extends$4() {
	return _extends$4 = Object.assign ? Object.assign.bind() : function(n) {
		for (var e = 1; e < arguments.length; e++) {
			var t = arguments[e];
			for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
		}
		return n;
	}, _extends$4.apply(null, arguments);
}
function _objectWithoutProperties$4(e, t) {
	if (null == e) return {};
	var o, r, i = _objectWithoutPropertiesLoose$4(e, t);
	if (Object.getOwnPropertySymbols) {
		var n = Object.getOwnPropertySymbols(e);
		for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
	}
	return i;
}
function _objectWithoutPropertiesLoose$4(r, e) {
	if (null == r) return {};
	var t = {};
	for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
		if (-1 !== e.indexOf(n)) continue;
		t[n] = r[n];
	}
	return t;
}
function _taggedTemplateLiteral(e, t) {
	return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var isValidatePoint = (point) => {
	return point != null && point.x === +point.x && point.y === +point.y;
};
var getParsedPoints = function getParsedPoints() {
	var points = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
	var segmentPoints = [[]];
	points.forEach((entry) => {
		var lastLink = segmentPoints[segmentPoints.length - 1];
		if (isValidatePoint(entry)) {
			if (lastLink) lastLink.push(entry);
		} else if (lastLink && lastLink.length > 0) segmentPoints.push([]);
	});
	var firstPoint = points[0];
	var lastLink = segmentPoints[segmentPoints.length - 1];
	if (isValidatePoint(firstPoint) && lastLink) lastLink.push(firstPoint);
	var finalLink = segmentPoints[segmentPoints.length - 1];
	if (finalLink && finalLink.length <= 0) segmentPoints = segmentPoints.slice(0, -1);
	return segmentPoints;
};
var getSinglePolygonPath = (points, connectNulls) => {
	var segmentPoints = getParsedPoints(points);
	if (connectNulls) segmentPoints = [segmentPoints.reduce((res, segPoints) => {
		return [...res, ...segPoints];
	}, [])];
	var polygonPath = segmentPoints.map((segPoints) => {
		return segPoints.reduce((path, point, index) => {
			return roundTemplateLiteral(_templateObject || (_templateObject = _taggedTemplateLiteral([
				"",
				"",
				"",
				",",
				""
			])), path, index === 0 ? "M" : "L", point.x, point.y);
		}, "");
	}).join("");
	return segmentPoints.length === 1 ? "".concat(polygonPath, "Z") : polygonPath;
};
var getRanglePath = (points, baseLinePoints, connectNulls) => {
	var outerPath = getSinglePolygonPath(points, connectNulls);
	return "".concat(outerPath.slice(-1) === "Z" ? outerPath.slice(0, -1) : outerPath, "L").concat(getSinglePolygonPath(Array.from(baseLinePoints).reverse(), connectNulls).slice(1));
};
var Polygon = (props) => {
	var { points, className, baseLinePoints, connectNulls } = props, others = _objectWithoutProperties$4(props, _excluded$4);
	if (!points || !points.length) return null;
	var layerClass = clsx("recharts-polygon", className);
	if (baseLinePoints && baseLinePoints.length) {
		var hasStroke = others.stroke && others.stroke !== "none";
		var rangePath = getRanglePath(points, baseLinePoints, connectNulls);
		return /*#__PURE__*/ import_react.createElement("g", { className: layerClass }, /*#__PURE__*/ import_react.createElement("path", _extends$4({}, svgPropertiesAndEvents(others), {
			fill: rangePath.slice(-1) === "Z" ? others.fill : "none",
			stroke: "none",
			d: rangePath
		})), hasStroke ? /*#__PURE__*/ import_react.createElement("path", _extends$4({}, svgPropertiesAndEvents(others), {
			fill: "none",
			d: getSinglePolygonPath(points, connectNulls)
		})) : null, hasStroke ? /*#__PURE__*/ import_react.createElement("path", _extends$4({}, svgPropertiesAndEvents(others), {
			fill: "none",
			d: getSinglePolygonPath(baseLinePoints, connectNulls)
		})) : null);
	}
	var singlePath = getSinglePolygonPath(points, connectNulls);
	return /*#__PURE__*/ import_react.createElement("path", _extends$4({}, svgPropertiesAndEvents(others), {
		fill: singlePath.slice(-1) === "Z" ? others.fill : "none",
		className: layerClass,
		d: singlePath
	}));
};
// node_modules/recharts/es6/state/selectors/polarScaleSelectors.js
var selectPolarAxis = (state, axisType, axisId) => {
	switch (axisType) {
		case "angleAxis": return selectAngleAxis(state, axisId);
		case "radiusAxis": return selectRadiusAxis(state, axisId);
		default: throw new Error("Unexpected axis type: ".concat(axisType));
	}
};
var selectPolarAxisRangeWithReversed = (state, axisType, axisId) => {
	switch (axisType) {
		case "angleAxis": return selectAngleAxisRangeWithReversed(state, axisId);
		case "radiusAxis": return selectRadiusAxisRangeWithReversed(state, axisId);
		default: throw new Error("Unexpected axis type: ".concat(axisType));
	}
};
var selectPolarConfiguredScale = createSelector([
	selectPolarAxis,
	selectRealScaleType,
	selectPolarAxisCheckedDomain,
	selectPolarAxisRangeWithReversed
], combineConfiguredScale);
var selectPolarAxisScale = createSelector([selectPolarConfiguredScale], rechartsScaleFactory);
var selectPolarCategoricalDomain = createSelector([
	selectChartLayout,
	selectPolarAppliedValues,
	selectRenderableAxisSettings,
	pickAxisType
], combineCategoricalDomain);
var selectPolarAxisTicks = createSelector([
	selectChartLayout,
	selectPolarAxis,
	selectRealScaleType,
	selectPolarAxisScale,
	selectPolarNiceTicks,
	selectPolarAxisRangeWithReversed,
	selectDuplicateDomain,
	selectPolarCategoricalDomain,
	pickAxisType
], combineAxisTicks);
var selectPolarAngleAxisTicks = createSelector([selectPolarAxisTicks], (ticks) => {
	if (!ticks) return;
	var uniqueTicksMap = /* @__PURE__ */ new Map();
	ticks.forEach((tick) => {
		var normalizedCoordinate = (tick.coordinate + 360) % 360;
		if (!uniqueTicksMap.has(normalizedCoordinate)) uniqueTicksMap.set(normalizedCoordinate, tick);
	});
	return Array.from(uniqueTicksMap.values());
});
createSelector([
	selectChartLayout,
	selectPolarAxis,
	selectPolarAxisScale,
	selectPolarAxisRangeWithReversed,
	selectDuplicateDomain,
	selectPolarCategoricalDomain,
	pickAxisType
], combineGraphicalItemTicks);
// node_modules/recharts/es6/state/selectors/polarGridSelectors.js
var selectAngleAxisTicks$1 = (state, anglexisId) => selectPolarAxisTicks(state, "angleAxis", anglexisId, false);
var selectPolarGridAngles = createSelector([selectAngleAxisTicks$1], (ticks) => {
	if (!ticks) return;
	return ticks.map((tick) => tick.coordinate);
});
var selectRadiusAxisTicks$1 = (state, radiusAxisId) => selectPolarAxisTicks(state, "radiusAxis", radiusAxisId, false);
var selectPolarGridRadii = createSelector([selectRadiusAxisTicks$1], (ticks) => {
	if (!ticks) return;
	return ticks.map((tick) => tick.coordinate);
});
// node_modules/recharts/es6/polar/PolarGrid.js
var _excluded$3 = [
	"gridType",
	"radialLines",
	"angleAxisId",
	"radiusAxisId",
	"cx",
	"cy",
	"innerRadius",
	"outerRadius",
	"polarAngles",
	"polarRadius",
	"zIndex"
];
function _objectWithoutProperties$3(e, t) {
	if (null == e) return {};
	var o, r, i = _objectWithoutPropertiesLoose$3(e, t);
	if (Object.getOwnPropertySymbols) {
		var n = Object.getOwnPropertySymbols(e);
		for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
	}
	return i;
}
function _objectWithoutPropertiesLoose$3(r, e) {
	if (null == r) return {};
	var t = {};
	for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
		if (-1 !== e.indexOf(n)) continue;
		t[n] = r[n];
	}
	return t;
}
function _extends$3() {
	return _extends$3 = Object.assign ? Object.assign.bind() : function(n) {
		for (var e = 1; e < arguments.length; e++) {
			var t = arguments[e];
			for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
		}
		return n;
	}, _extends$3.apply(null, arguments);
}
function ownKeys$5(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread$5(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys$5(Object(t), !0).forEach(function(r) {
			_defineProperty$5(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$5(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
function _defineProperty$5(e, r, t) {
	return (r = _toPropertyKey$5(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
function _toPropertyKey$5(t) {
	var i = _toPrimitive$5(t, "string");
	return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive$5(t, r) {
	if ("object" != typeof t || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != typeof i) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
var getPolygonPath = (radius, cx, cy, polarAngles) => {
	var path = "";
	polarAngles.forEach((angle, i) => {
		var point = polarToCartesian(cx, cy, radius, angle);
		if (i) path += "L ".concat(point.x, ",").concat(point.y);
		else path += "M ".concat(point.x, ",").concat(point.y);
	});
	path += "Z";
	return path;
};
var PolarAngles = (props) => {
	var { cx, cy, innerRadius, outerRadius, polarAngles, radialLines } = props;
	if (!polarAngles || !polarAngles.length || !radialLines) return null;
	var polarAnglesProps = _objectSpread$5({}, svgPropertiesNoEvents(props));
	return /*#__PURE__*/ import_react.createElement("g", { className: "recharts-polar-grid-angle" }, polarAngles.map((entry) => {
		var start = polarToCartesian(cx, cy, innerRadius, entry);
		var end = polarToCartesian(cx, cy, outerRadius, entry);
		return /*#__PURE__*/ import_react.createElement("line", _extends$3({ key: "line-".concat(entry) }, polarAnglesProps, {
			x1: start.x,
			y1: start.y,
			x2: end.x,
			y2: end.y
		}));
	}));
};
var ConcentricCircle = (props) => {
	var { cx, cy, radius } = props;
	var concentricCircleProps = _objectSpread$5({}, svgPropertiesNoEvents(props));
	return /*#__PURE__*/ import_react.createElement("circle", _extends$3({}, concentricCircleProps, {
		className: clsx("recharts-polar-grid-concentric-circle", props.className),
		cx,
		cy,
		r: radius
	}));
};
var ConcentricPolygon = (props) => {
	var { radius } = props;
	var concentricPolygonProps = _objectSpread$5({}, svgPropertiesNoEvents(props));
	return /*#__PURE__*/ import_react.createElement("path", _extends$3({}, concentricPolygonProps, {
		className: clsx("recharts-polar-grid-concentric-polygon", props.className),
		d: getPolygonPath(radius, props.cx, props.cy, props.polarAngles)
	}));
};
var ConcentricGridPath = (props) => {
	var { polarRadius, gridType } = props;
	if (!polarRadius || !polarRadius.length) return null;
	var maxPolarRadius = Math.max(...polarRadius);
	var renderBackground = props.fill && props.fill !== "none";
	return /*#__PURE__*/ import_react.createElement("g", { className: "recharts-polar-grid-concentric" }, renderBackground && gridType === "circle" && /*#__PURE__*/ import_react.createElement(ConcentricCircle, _extends$3({}, props, { radius: maxPolarRadius })), renderBackground && gridType !== "circle" && /*#__PURE__*/ import_react.createElement(ConcentricPolygon, _extends$3({}, props, { radius: maxPolarRadius })), polarRadius.map((entry, i) => {
		var key = i;
		if (gridType === "circle") return /*#__PURE__*/ import_react.createElement(ConcentricCircle, _extends$3({ key }, props, {
			fill: "none",
			radius: entry
		}));
		return /*#__PURE__*/ import_react.createElement(ConcentricPolygon, _extends$3({ key }, props, {
			fill: "none",
			radius: entry
		}));
	}));
};
var defaultPolarGridProps = {
	angleAxisId: 0,
	radiusAxisId: 0,
	gridType: "polygon",
	radialLines: true,
	zIndex: DefaultZIndexes.grid,
	stroke: "#ccc",
	strokeWidth: 1,
	fill: "none"
};
/**
* @consumes PolarViewBoxContext
*/
var PolarGrid = (outsideProps) => {
	var _ref, _polarViewBox$cx, _ref2, _polarViewBox$cy, _ref3, _polarViewBox$innerRa, _ref4, _polarViewBox$outerRa;
	var _resolveDefaultProps = resolveDefaultProps(outsideProps, defaultPolarGridProps), { gridType, radialLines, angleAxisId, radiusAxisId, cx: cxFromOutside, cy: cyFromOutside, innerRadius: innerRadiusFromOutside, outerRadius: outerRadiusFromOutside, polarAngles: polarAnglesInput, polarRadius: polarRadiusInput, zIndex } = _resolveDefaultProps, inputs = _objectWithoutProperties$3(_resolveDefaultProps, _excluded$3);
	var polarViewBox = useAppSelector(selectPolarViewBox);
	var polarAnglesFromRedux = useAppSelector((state) => selectPolarGridAngles(state, angleAxisId));
	var polarRadiiFromRedux = useAppSelector((state) => selectPolarGridRadii(state, radiusAxisId));
	var polarAngles = Array.isArray(polarAnglesInput) ? polarAnglesInput : polarAnglesFromRedux;
	var polarRadius = Array.isArray(polarRadiusInput) ? polarRadiusInput : polarRadiiFromRedux;
	if (polarAngles == null || polarRadius == null) return null;
	var props = _objectSpread$5({
		cx: (_ref = (_polarViewBox$cx = polarViewBox === null || polarViewBox === void 0 ? void 0 : polarViewBox.cx) !== null && _polarViewBox$cx !== void 0 ? _polarViewBox$cx : cxFromOutside) !== null && _ref !== void 0 ? _ref : 0,
		cy: (_ref2 = (_polarViewBox$cy = polarViewBox === null || polarViewBox === void 0 ? void 0 : polarViewBox.cy) !== null && _polarViewBox$cy !== void 0 ? _polarViewBox$cy : cyFromOutside) !== null && _ref2 !== void 0 ? _ref2 : 0,
		innerRadius: (_ref3 = (_polarViewBox$innerRa = polarViewBox === null || polarViewBox === void 0 ? void 0 : polarViewBox.innerRadius) !== null && _polarViewBox$innerRa !== void 0 ? _polarViewBox$innerRa : innerRadiusFromOutside) !== null && _ref3 !== void 0 ? _ref3 : 0,
		outerRadius: (_ref4 = (_polarViewBox$outerRa = polarViewBox === null || polarViewBox === void 0 ? void 0 : polarViewBox.outerRadius) !== null && _polarViewBox$outerRa !== void 0 ? _polarViewBox$outerRa : outerRadiusFromOutside) !== null && _ref4 !== void 0 ? _ref4 : 0,
		polarAngles,
		polarRadius,
		zIndex
	}, inputs);
	var { outerRadius } = props;
	if (outerRadius <= 0) return null;
	return /*#__PURE__*/ import_react.createElement(ZIndexLayer, { zIndex: props.zIndex }, /*#__PURE__*/ import_react.createElement("g", { className: "recharts-polar-grid" }, /*#__PURE__*/ import_react.createElement(ConcentricGridPath, _extends$3({
		gridType,
		radialLines
	}, props, {
		polarAngles,
		polarRadius
	})), /*#__PURE__*/ import_react.createElement(PolarAngles, _extends$3({
		gridType,
		radialLines
	}, props, {
		polarAngles,
		polarRadius
	}))));
};
PolarGrid.displayName = "PolarGrid";
// node_modules/es-toolkit/dist/array/maxBy.js
var require_maxBy$2 = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
	function maxBy(items, getValue) {
		if (items.length === 0) return;
		let maxElement = items[0];
		let max = getValue(maxElement, 0, items);
		for (let i = 1; i < items.length; i++) {
			const element = items[i];
			const value = getValue(element, i, items);
			if (value > max) {
				max = value;
				maxElement = element;
			}
		}
		return maxElement;
	}
	exports.maxBy = maxBy;
}));
// node_modules/es-toolkit/dist/compat/math/maxBy.js
var require_maxBy$1 = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
	var maxBy$1 = require_maxBy$2();
	var identity = require_identity();
	var iteratee = require_iteratee();
	function maxBy(items, iteratee$1) {
		if (items == null) return;
		return maxBy$1.maxBy(Array.from(items), iteratee.iteratee(iteratee$1 ?? identity.identity));
	}
	exports.maxBy = maxBy;
}));
// node_modules/es-toolkit/compat/maxBy.js
var require_maxBy = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_maxBy$1().maxBy;
}));
// node_modules/es-toolkit/dist/array/minBy.js
var require_minBy$2 = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
	function minBy(items, getValue) {
		if (items.length === 0) return;
		let minElement = items[0];
		let min = getValue(minElement, 0, items);
		for (let i = 1; i < items.length; i++) {
			const element = items[i];
			const value = getValue(element, i, items);
			if (value < min) {
				min = value;
				minElement = element;
			}
		}
		return minElement;
	}
	exports.minBy = minBy;
}));
// node_modules/es-toolkit/dist/compat/math/minBy.js
var require_minBy$1 = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
	var minBy$1 = require_minBy$2();
	var identity = require_identity();
	var iteratee = require_iteratee();
	function minBy(items, iteratee$1) {
		if (items == null) return;
		return minBy$1.minBy(Array.from(items), iteratee.iteratee(iteratee$1 ?? identity.identity));
	}
	exports.minBy = minBy;
}));
// node_modules/es-toolkit/compat/minBy.js
var require_minBy = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_minBy$1().minBy;
}));
// node_modules/recharts/es6/polar/PolarRadiusAxis.js
var import_maxBy = /* @__PURE__ */ __toESM(require_maxBy());
var import_minBy = /* @__PURE__ */ __toESM(require_minBy());
var _excluded$2 = ["type"];
var _excluded2$1 = [
	"cx",
	"cy",
	"angle",
	"axisLine"
];
var _excluded3 = [
	"angle",
	"tickFormatter",
	"stroke",
	"tick"
];
function _extends$2() {
	return _extends$2 = Object.assign ? Object.assign.bind() : function(n) {
		for (var e = 1; e < arguments.length; e++) {
			var t = arguments[e];
			for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
		}
		return n;
	}, _extends$2.apply(null, arguments);
}
function ownKeys$4(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread$4(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys$4(Object(t), !0).forEach(function(r) {
			_defineProperty$4(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$4(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
function _defineProperty$4(e, r, t) {
	return (r = _toPropertyKey$4(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
function _toPropertyKey$4(t) {
	var i = _toPrimitive$4(t, "string");
	return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive$4(t, r) {
	if ("object" != typeof t || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != typeof i) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
function _objectWithoutProperties$2(e, t) {
	if (null == e) return {};
	var o, r, i = _objectWithoutPropertiesLoose$2(e, t);
	if (Object.getOwnPropertySymbols) {
		var n = Object.getOwnPropertySymbols(e);
		for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
	}
	return i;
}
function _objectWithoutPropertiesLoose$2(r, e) {
	if (null == r) return {};
	var t = {};
	for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
		if (-1 !== e.indexOf(n)) continue;
		t[n] = r[n];
	}
	return t;
}
var AXIS_TYPE$1 = "radiusAxis";
function SetRadiusAxisSettings(props) {
	var dispatch = useAppDispatch();
	var layout = usePolarChartLayout();
	var settings = (0, import_react.useMemo)(() => {
		var { type: typeFromProps } = props, rest = _objectWithoutProperties$2(props, _excluded$2);
		var evaluatedType = getAxisTypeBasedOnLayout(layout, "radiusAxis", typeFromProps);
		if (evaluatedType == null) return;
		return _objectSpread$4(_objectSpread$4({}, rest), {}, { type: evaluatedType });
	}, [props, layout]);
	(0, import_react.useEffect)(() => {
		if (settings == null) return noop;
		dispatch(addRadiusAxis(settings));
		return () => {
			dispatch(removeRadiusAxis(settings));
		};
	}, [dispatch, settings]);
	return null;
}
/**
* Calculate the coordinate of tick
* @param coordinate The radius of tick
* @param angle from props
* @param cx from chart
* @param cy from chart
* @return (x, y)
*/
var getTickValueCoord = (_ref, angle, cx, cy) => {
	var { coordinate } = _ref;
	return polarToCartesian(cx, cy, coordinate, angle);
};
var getTickTextAnchor$1 = (orientation) => {
	var textAnchor;
	switch (orientation) {
		case "left":
			textAnchor = "end";
			break;
		case "right":
			textAnchor = "start";
			break;
		default: textAnchor = "middle";
	}
	return textAnchor;
};
var getViewBox = (angle, cx, cy, ticks) => {
	var maxRadiusTick = (0, import_maxBy.default)(ticks, (entry) => entry.coordinate || 0);
	var minRadiusTick = (0, import_minBy.default)(ticks, (entry) => entry.coordinate || 0);
	return {
		cx,
		cy,
		startAngle: angle,
		endAngle: angle,
		innerRadius: (minRadiusTick === null || minRadiusTick === void 0 ? void 0 : minRadiusTick.coordinate) || 0,
		outerRadius: (maxRadiusTick === null || maxRadiusTick === void 0 ? void 0 : maxRadiusTick.coordinate) || 0,
		clockWise: false
	};
};
var renderAxisLine = (props, ticks) => {
	var { cx, cy, angle, axisLine } = props, others = _objectWithoutProperties$2(props, _excluded2$1);
	var extent = ticks.reduce((result, entry) => [Math.min(result[0], entry.coordinate), Math.max(result[1], entry.coordinate)], [1e400, -1e400]);
	var point0 = polarToCartesian(cx, cy, extent[0], angle);
	var point1 = polarToCartesian(cx, cy, extent[1], angle);
	var axisLineProps = _objectSpread$4(_objectSpread$4(_objectSpread$4({}, svgPropertiesNoEvents(others)), {}, { fill: "none" }, svgPropertiesNoEvents(axisLine)), {}, {
		x1: point0.x,
		y1: point0.y,
		x2: point1.x,
		y2: point1.y
	});
	return /*#__PURE__*/ import_react.createElement("line", _extends$2({ className: "recharts-polar-radius-axis-line" }, axisLineProps));
};
var renderTickItem = (option, tickProps, value) => {
	var tickItem;
	if (/*#__PURE__*/ import_react.isValidElement(option)) tickItem = /*#__PURE__*/ import_react.cloneElement(option, tickProps);
	else if (typeof option === "function") tickItem = option(tickProps);
	else tickItem = /*#__PURE__*/ import_react.createElement(Text, _extends$2({}, tickProps, { className: "recharts-polar-radius-axis-tick-value" }), value);
	return tickItem;
};
var renderTicks = (props, ticks) => {
	var { angle, tickFormatter, stroke, tick } = props, others = _objectWithoutProperties$2(props, _excluded3);
	var textAnchor = getTickTextAnchor$1(props.orientation);
	var axisProps = svgPropertiesNoEvents(others);
	var customTickProps = svgPropertiesNoEventsFromUnknown(tick);
	var items = ticks.map((entry, i) => {
		var coord = getTickValueCoord(entry, props.angle, props.cx, props.cy);
		var tickProps = _objectSpread$4(_objectSpread$4(_objectSpread$4(_objectSpread$4({
			textAnchor,
			transform: "rotate(".concat(90 - angle, ", ").concat(coord.x, ", ").concat(coord.y, ")")
		}, axisProps), {}, {
			stroke: "none",
			fill: stroke
		}, customTickProps), {}, { index: i }, coord), {}, { payload: entry });
		return /*#__PURE__*/ import_react.createElement(Layer, _extends$2({
			className: clsx("recharts-polar-radius-axis-tick", getClassNameFromUnknown(tick)),
			key: "tick-".concat(entry.coordinate)
		}, adaptEventsOfChild(props, entry, i)), renderTickItem(tick, tickProps, tickFormatter ? tickFormatter(entry.value, i) : entry.value));
	});
	return /*#__PURE__*/ import_react.createElement(Layer, { className: "recharts-polar-radius-axis-ticks" }, items);
};
var PolarRadiusAxisWrapper = (defaultsAndInputs) => {
	var { radiusAxisId } = defaultsAndInputs;
	var viewBox = useAppSelector(selectPolarViewBox);
	var scale = useAppSelector((state) => selectPolarAxisScale(state, "radiusAxis", radiusAxisId));
	var ticks = useAppSelector((state) => selectPolarAxisTicks(state, "radiusAxis", radiusAxisId, false));
	if (viewBox == null || !ticks || !ticks.length || scale == null) return null;
	var props = _objectSpread$4(_objectSpread$4({}, defaultsAndInputs), {}, { scale }, viewBox);
	var { tick, axisLine } = props;
	return /*#__PURE__*/ import_react.createElement(ZIndexLayer, { zIndex: props.zIndex }, /*#__PURE__*/ import_react.createElement(Layer, { className: clsx("recharts-polar-radius-axis", AXIS_TYPE$1, props.className) }, axisLine && renderAxisLine(props, ticks), tick && renderTicks(props, ticks), /*#__PURE__*/ import_react.createElement(PolarLabelContextProvider, getViewBox(props.angle, props.cx, props.cy, ticks), /*#__PURE__*/ import_react.createElement(PolarLabelFromLabelProp, { label: props.label }), props.children)));
};
/**
* @provides PolarLabelContext
* @consumes PolarViewBoxContext
*/
function PolarRadiusAxis(outsideProps) {
	var _props$niceTicks;
	var props = resolveDefaultProps(outsideProps, defaultPolarRadiusAxisProps);
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement(SetRadiusAxisSettings, {
		domain: props.domain,
		id: props.radiusAxisId,
		scale: props.scale,
		type: props.type,
		dataKey: props.dataKey,
		unit: void 0,
		name: props.name,
		allowDuplicatedCategory: props.allowDuplicatedCategory,
		allowDataOverflow: props.allowDataOverflow,
		reversed: props.reversed,
		includeHidden: props.includeHidden,
		allowDecimals: props.allowDecimals,
		niceTicks: (_props$niceTicks = props.niceTicks) !== null && _props$niceTicks !== void 0 ? _props$niceTicks : "auto",
		ticks: props.ticks,
		tickCount: props.tickCount,
		tick: props.tick
	}), /*#__PURE__*/ import_react.createElement(PolarRadiusAxisWrapper, props));
}
PolarRadiusAxis.displayName = "PolarRadiusAxis";
// node_modules/recharts/es6/polar/PolarAngleAxis.js
var _excluded$1 = ["children", "type"];
var _excluded2 = ["ref"];
function _extends$1() {
	return _extends$1 = Object.assign ? Object.assign.bind() : function(n) {
		for (var e = 1; e < arguments.length; e++) {
			var t = arguments[e];
			for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
		}
		return n;
	}, _extends$1.apply(null, arguments);
}
function ownKeys$3(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread$3(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys$3(Object(t), !0).forEach(function(r) {
			_defineProperty$3(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$3(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
function _defineProperty$3(e, r, t) {
	return (r = _toPropertyKey$3(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
function _toPropertyKey$3(t) {
	var i = _toPrimitive$3(t, "string");
	return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive$3(t, r) {
	if ("object" != typeof t || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != typeof i) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
function _objectWithoutProperties$1(e, t) {
	if (null == e) return {};
	var o, r, i = _objectWithoutPropertiesLoose$1(e, t);
	if (Object.getOwnPropertySymbols) {
		var n = Object.getOwnPropertySymbols(e);
		for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
	}
	return i;
}
function _objectWithoutPropertiesLoose$1(r, e) {
	if (null == r) return {};
	var t = {};
	for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
		if (-1 !== e.indexOf(n)) continue;
		t[n] = r[n];
	}
	return t;
}
var eps = 1e-5;
var COS_45 = Math.cos(degreeToRadian(45));
var AXIS_TYPE = "angleAxis";
function SetAngleAxisSettings(props) {
	var dispatch = useAppDispatch();
	var layout = usePolarChartLayout();
	var settings = (0, import_react.useMemo)(() => {
		var { children, type: typeFromProps } = props, rest = _objectWithoutProperties$1(props, _excluded$1);
		var evaluatedType = getAxisTypeBasedOnLayout(layout, "angleAxis", typeFromProps);
		if (evaluatedType == null) return;
		return _objectSpread$3(_objectSpread$3({}, rest), {}, { type: evaluatedType });
	}, [props, layout]);
	var settingsAreSynchronized = settings === useAppSelector((state) => selectAngleAxis(state, settings === null || settings === void 0 ? void 0 : settings.id));
	(0, import_react.useEffect)(() => {
		if (settings == null) return noop;
		dispatch(addAngleAxis(settings));
		return () => {
			dispatch(removeAngleAxis(settings));
		};
	}, [dispatch, settings]);
	if (settingsAreSynchronized) return props.children;
	return null;
}
/**
* Calculate the coordinate of line endpoint
* @param data The data if there are ticks
* @param props axis settings
* @return (x1, y1): The point close to text,
*         (x2, y2): The point close to axis
*/
var getTickLineCoord = (data, props) => {
	var { cx, cy, radius, orientation, tickSize } = props;
	var tickLineSize = tickSize || 8;
	var p1 = polarToCartesian(cx, cy, radius, data.coordinate);
	var p2 = polarToCartesian(cx, cy, radius + (orientation === "inner" ? -1 : 1) * tickLineSize, data.coordinate);
	return {
		x1: p1.x,
		y1: p1.y,
		x2: p2.x,
		y2: p2.y
	};
};
/**
* Get the text-anchor of each tick
* @param data Data of ticks
* @param orientation of the axis ticks
* @return text-anchor
*/
var getTickTextAnchor = (data, orientation) => {
	var cos = Math.cos(degreeToRadian(-data.coordinate));
	if (cos > eps) return orientation === "outer" ? "start" : "end";
	if (cos < -eps) return orientation === "outer" ? "end" : "start";
	return "middle";
};
/**
* Get the text vertical anchor of each tick
* @param data Data of a tick
* @return text vertical anchor
*/
var getTickTextVerticalAnchor = (data) => {
	var cos = Math.cos(degreeToRadian(-data.coordinate));
	var sin = Math.sin(degreeToRadian(-data.coordinate));
	if (Math.abs(cos) <= COS_45) return sin > 0 ? "start" : "end";
	return "middle";
};
var AxisLine = (props) => {
	var { cx, cy, radius, axisLineType, axisLine, ticks } = props;
	if (!axisLine) return null;
	var axisLineProps = _objectSpread$3(_objectSpread$3({}, svgPropertiesNoEvents(props)), {}, { fill: "none" }, svgPropertiesNoEvents(axisLine));
	if (axisLineType === "circle") return /*#__PURE__*/ import_react.createElement(Dot, _extends$1({ className: "recharts-polar-angle-axis-line" }, axisLineProps, {
		cx,
		cy,
		r: radius
	}));
	var points = ticks.map((entry) => polarToCartesian(cx, cy, radius, entry.coordinate));
	return /*#__PURE__*/ import_react.createElement(Polygon, _extends$1({ className: "recharts-polar-angle-axis-line" }, axisLineProps, { points }));
};
var TickItemText = (_ref) => {
	var { tick, tickProps, value } = _ref;
	if (!tick) return null;
	if (/*#__PURE__*/ import_react.isValidElement(tick)) return /*#__PURE__*/ import_react.cloneElement(tick, tickProps);
	if (typeof tick === "function") return tick(tickProps);
	return /*#__PURE__*/ import_react.createElement(Text, _extends$1({}, tickProps, { className: "recharts-polar-angle-axis-tick-value" }), value);
};
var Ticks = (props) => {
	var { tick, tickLine, tickFormatter, stroke, ticks } = props;
	var _svgPropertiesNoEvent = svgPropertiesNoEvents(props), { ref } = _svgPropertiesNoEvent, axisProps = _objectWithoutProperties$1(_svgPropertiesNoEvent, _excluded2);
	var customTickProps = svgPropertiesNoEventsFromUnknown(tick);
	var tickLineProps = _objectSpread$3(_objectSpread$3({}, axisProps), {}, { fill: "none" }, svgPropertiesNoEvents(tickLine));
	var items = ticks.map((entry, i) => {
		var lineCoord = getTickLineCoord(entry, props);
		var textAnchor = getTickTextAnchor(entry, props.orientation);
		var verticalAnchor = getTickTextVerticalAnchor(entry);
		var tickProps = _objectSpread$3(_objectSpread$3(_objectSpread$3({}, axisProps), {}, {
			textAnchor,
			verticalAnchor,
			stroke: "none",
			fill: stroke
		}, customTickProps), {}, {
			index: i,
			payload: entry,
			x: lineCoord.x2,
			y: lineCoord.y2
		});
		return /*#__PURE__*/ import_react.createElement(Layer, _extends$1({
			className: clsx("recharts-polar-angle-axis-tick", getClassNameFromUnknown(tick)),
			key: "tick-".concat(entry.coordinate)
		}, adaptEventsOfChild(props, entry, i)), tickLine && /*#__PURE__*/ import_react.createElement("line", _extends$1({ className: "recharts-polar-angle-axis-tick-line" }, tickLineProps, lineCoord)), /*#__PURE__*/ import_react.createElement(TickItemText, {
			tick,
			tickProps,
			value: tickFormatter ? tickFormatter(entry.value, i) : entry.value
		}));
	});
	return /*#__PURE__*/ import_react.createElement(Layer, { className: "recharts-polar-angle-axis-ticks" }, items);
};
var PolarAngleAxisWrapper = (defaultsAndInputs) => {
	var { angleAxisId } = defaultsAndInputs;
	var viewBox = useAppSelector(selectPolarViewBox);
	var scale = useAppSelector((state) => selectPolarAxisScale(state, "angleAxis", angleAxisId));
	var isPanorama = useIsPanorama();
	var ticks = useAppSelector((state) => selectPolarAngleAxisTicks(state, "angleAxis", angleAxisId, isPanorama));
	if (viewBox == null || !ticks || !ticks.length || scale == null) return null;
	var props = _objectSpread$3(_objectSpread$3(_objectSpread$3({}, defaultsAndInputs), {}, { scale }, viewBox), {}, {
		radius: viewBox.outerRadius,
		ticks
	});
	return /*#__PURE__*/ import_react.createElement(ZIndexLayer, { zIndex: props.zIndex }, /*#__PURE__*/ import_react.createElement(Layer, { className: clsx("recharts-polar-angle-axis", AXIS_TYPE, props.className) }, /*#__PURE__*/ import_react.createElement(AxisLine, props), /*#__PURE__*/ import_react.createElement(Ticks, props)));
};
/**
* @provides PolarLabelContext
* @consumes PolarViewBoxContext
*/
function PolarAngleAxis(outsideProps) {
	var _props$niceTicks;
	var props = resolveDefaultProps(outsideProps, defaultPolarAngleAxisProps);
	return /*#__PURE__*/ import_react.createElement(SetAngleAxisSettings, {
		id: props.angleAxisId,
		scale: props.scale,
		type: props.type,
		dataKey: props.dataKey,
		unit: void 0,
		name: props.name,
		allowDuplicatedCategory: false,
		allowDataOverflow: false,
		reversed: props.reversed,
		includeHidden: false,
		allowDecimals: props.allowDecimals,
		tickCount: props.tickCount,
		niceTicks: (_props$niceTicks = props.niceTicks) !== null && _props$niceTicks !== void 0 ? _props$niceTicks : "auto",
		ticks: props.ticks,
		tick: props.tick,
		domain: props.domain
	}, /*#__PURE__*/ import_react.createElement(PolarAngleAxisWrapper, props));
}
PolarAngleAxis.displayName = "PolarAngleAxis";
// node_modules/es-toolkit/dist/array/last.js
var require_last$2 = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
	function last(arr) {
		return arr[arr.length - 1];
	}
	exports.last = last;
}));
// node_modules/es-toolkit/dist/compat/_internal/toArray.js
var require_toArray = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
	function toArray(value) {
		return Array.isArray(value) ? value : Array.from(value);
	}
	exports.toArray = toArray;
}));
// node_modules/es-toolkit/dist/compat/array/last.js
var require_last$1 = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
	var last$1 = require_last$2();
	var toArray = require_toArray();
	var isArrayLike = require_isArrayLike();
	function last(array) {
		if (!isArrayLike.isArrayLike(array)) return;
		return last$1.last(toArray.toArray(array));
	}
	exports.last = last;
}));
// node_modules/es-toolkit/compat/last.js
var require_last = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_last$1().last;
}));
// node_modules/recharts/es6/state/selectors/radarSelectors.js
function ownKeys$2(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread$2(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys$2(Object(t), !0).forEach(function(r) {
			_defineProperty$2(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$2(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
function _defineProperty$2(e, r, t) {
	return (r = _toPropertyKey$2(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
function _toPropertyKey$2(t) {
	var i = _toPrimitive$2(t, "string");
	return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive$2(t, r) {
	if ("object" != typeof t || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != typeof i) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
var selectRadiusAxisScale = (state, radiusAxisId) => selectPolarAxisScale(state, "radiusAxis", radiusAxisId);
var selectRadiusAxisForRadar = createSelector([selectRadiusAxisScale], (scale) => {
	if (scale == null) return;
	return { scale };
});
var selectRadiusAxisForBandSize = createSelector([selectRadiusAxis, selectRadiusAxisScale], (axisSettings, scale) => {
	if (axisSettings == null || scale == null) return;
	return _objectSpread$2(_objectSpread$2({}, axisSettings), {}, { scale });
});
var selectRadiusAxisTicks = (state, radiusAxisId, _angleAxisId, isPanorama) => {
	return selectPolarAxisTicks(state, "radiusAxis", radiusAxisId, isPanorama);
};
var selectAngleAxisForRadar = (state, _radiusAxisId, angleAxisId) => selectAngleAxis(state, angleAxisId);
var selectPolarAxisScaleForRadar = (state, _radiusAxisId, angleAxisId) => selectPolarAxisScale(state, "angleAxis", angleAxisId);
var selectAngleAxisForBandSize = createSelector([selectAngleAxisForRadar, selectPolarAxisScaleForRadar], (axisSettings, scale) => {
	if (axisSettings == null || scale == null) return;
	return _objectSpread$2(_objectSpread$2({}, axisSettings), {}, { scale });
});
var selectAngleAxisTicks = (state, _radiusAxisId, angleAxisId, isPanorama) => {
	return selectPolarAxisTicks(state, "angleAxis", angleAxisId, isPanorama);
};
var selectAngleAxisWithScaleAndViewport = createSelector([
	selectAngleAxisForRadar,
	selectPolarAxisScaleForRadar,
	selectPolarViewBox
], (axisOptions, scale, polarViewBox) => {
	if (polarViewBox == null || scale == null) return;
	return {
		scale,
		type: axisOptions.type,
		dataKey: axisOptions.dataKey,
		cx: polarViewBox.cx,
		cy: polarViewBox.cy
	};
});
var pickId = (_state, _radiusAxisId, _angleAxisId, _isPanorama, radarId) => radarId;
var selectBandSizeOfAxis = createSelector([
	selectChartLayout,
	selectRadiusAxisForBandSize,
	selectRadiusAxisTicks,
	selectAngleAxisForBandSize,
	selectAngleAxisTicks
], (layout, radiusAxis, radiusAxisTicks, angleAxis, angleAxisTicks) => {
	if (isCategoricalAxis(layout, "radiusAxis")) return getBandSizeOfAxis(radiusAxis, radiusAxisTicks, false);
	return getBandSizeOfAxis(angleAxis, angleAxisTicks, false);
});
var selectSynchronisedRadarDataKey = createSelector([selectUnfilteredPolarItems, pickId], (graphicalItems, radarId) => {
	if (graphicalItems == null) return;
	var pgis = graphicalItems.find((item) => item.type === "radar" && radarId === item.id);
	return pgis === null || pgis === void 0 ? void 0 : pgis.dataKey;
});
var selectRadarPoints = createSelector([
	selectRadiusAxisForRadar,
	selectAngleAxisWithScaleAndViewport,
	selectChartDataAndAlwaysIgnoreIndexes,
	selectSynchronisedRadarDataKey,
	selectBandSizeOfAxis
], (radiusAxis, angleAxis, _ref, dataKey, bandSize) => {
	var { chartData, dataStartIndex, dataEndIndex } = _ref;
	if (radiusAxis == null || angleAxis == null || chartData == null || bandSize == null || dataKey == null) return;
	return computeRadarPoints({
		radiusAxis,
		angleAxis,
		displayedData: chartData.slice(dataStartIndex, dataEndIndex + 1),
		dataKey,
		bandSize
	});
});
// node_modules/recharts/es6/polar/Radar.js
var import_last = /* @__PURE__ */ __toESM(require_last());
var _excluded = ["id"];
function _extends() {
	return _extends = Object.assign ? Object.assign.bind() : function(n) {
		for (var e = 1; e < arguments.length; e++) {
			var t = arguments[e];
			for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
		}
		return n;
	}, _extends.apply(null, arguments);
}
function ownKeys$1(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread$1(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys$1(Object(t), !0).forEach(function(r) {
			_defineProperty$1(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$1(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
function _defineProperty$1(e, r, t) {
	return (r = _toPropertyKey$1(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
function _toPropertyKey$1(t) {
	var i = _toPrimitive$1(t, "string");
	return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive$1(t, r) {
	if ("object" != typeof t || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != typeof i) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
function _objectWithoutProperties(e, t) {
	if (null == e) return {};
	var o, r, i = _objectWithoutPropertiesLoose(e, t);
	if (Object.getOwnPropertySymbols) {
		var n = Object.getOwnPropertySymbols(e);
		for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
	}
	return i;
}
function _objectWithoutPropertiesLoose(r, e) {
	if (null == r) return {};
	var t = {};
	for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
		if (-1 !== e.indexOf(n)) continue;
		t[n] = r[n];
	}
	return t;
}
function getLegendItemColor(stroke, fill) {
	return stroke && stroke !== "none" ? stroke : fill;
}
var computeLegendPayloadFromRadarSectors = (props) => {
	var { dataKey, name, stroke, fill, legendType, hide } = props;
	return [{
		inactive: hide,
		dataKey,
		type: legendType,
		color: getLegendItemColor(stroke, fill),
		value: getTooltipNameProp(name, dataKey),
		payload: props
	}];
};
var SetRadarTooltipEntrySettings = /*#__PURE__*/ import_react.memo((_ref) => {
	var { dataKey, stroke, strokeWidth, fill, name, hide, tooltipType, id } = _ref;
	var tooltipEntrySettings = {
		dataDefinedOnItem: void 0,
		getPosition: noop,
		settings: {
			stroke,
			strokeWidth,
			fill,
			nameKey: void 0,
			dataKey,
			name: getTooltipNameProp(name, dataKey),
			hide,
			type: tooltipType,
			color: getLegendItemColor(stroke, fill),
			unit: "",
			graphicalItemId: id
		}
	};
	return /*#__PURE__*/ import_react.createElement(SetTooltipEntrySettings, { tooltipEntrySettings });
});
function RadarDotsWrapper(_ref2) {
	var { points, props } = _ref2;
	var { dot, dataKey } = props;
	var { id } = props, propsWithoutId = _objectWithoutProperties(props, _excluded);
	var baseProps = svgPropertiesNoEvents(propsWithoutId);
	return /*#__PURE__*/ import_react.createElement(Dots, {
		points,
		dot,
		className: "recharts-radar-dots",
		dotClassName: "recharts-radar-dot",
		dataKey,
		baseProps
	});
}
function computeRadarPoints(_ref3) {
	var { radiusAxis, angleAxis, displayedData, dataKey, bandSize } = _ref3;
	var { cx, cy } = angleAxis;
	var isRange = false;
	var points = [];
	var angleBandSize = angleAxis.type !== "number" ? bandSize !== null && bandSize !== void 0 ? bandSize : 0 : 0;
	displayedData.forEach((entry, i) => {
		var _angleAxis$scale$map, _radiusAxis$scale$map;
		var name = getValueByDataKey(entry, angleAxis.dataKey, i);
		var value = getValueByDataKey(entry, dataKey);
		var angle = ((_angleAxis$scale$map = angleAxis.scale.map(name)) !== null && _angleAxis$scale$map !== void 0 ? _angleAxis$scale$map : 0) + angleBandSize;
		var pointValue = Array.isArray(value) ? (0, import_last.default)(value) : value;
		var radius = isNullish(pointValue) ? 0 : (_radiusAxis$scale$map = radiusAxis.scale.map(pointValue)) !== null && _radiusAxis$scale$map !== void 0 ? _radiusAxis$scale$map : 0;
		if (Array.isArray(value) && value.length >= 2) isRange = true;
		points.push(_objectSpread$1(_objectSpread$1({}, polarToCartesian(cx, cy, radius, angle)), {}, {
			name,
			value,
			cx,
			cy,
			radius,
			angle,
			payload: entry
		}));
	});
	var baseLinePoints = [];
	if (isRange) points.forEach((point) => {
		if (Array.isArray(point.value)) {
			var _radiusAxis$scale$map2;
			var baseValue = point.value[0];
			var radius = isNullish(baseValue) ? 0 : (_radiusAxis$scale$map2 = radiusAxis.scale.map(baseValue)) !== null && _radiusAxis$scale$map2 !== void 0 ? _radiusAxis$scale$map2 : 0;
			baseLinePoints.push(_objectSpread$1(_objectSpread$1({}, point), {}, { radius }, polarToCartesian(cx, cy, radius, point.angle)));
		} else baseLinePoints.push(point);
	});
	return {
		points,
		isRange,
		baseLinePoints
	};
}
function RadarLabelListProvider(_ref4) {
	var { showLabels, points, children } = _ref4;
	var labelListEntries = points.map((point) => {
		var _point$value;
		var viewBox = {
			x: point.x,
			y: point.y,
			width: 0,
			lowerWidth: 0,
			upperWidth: 0,
			height: 0
		};
		return _objectSpread$1(_objectSpread$1({}, viewBox), {}, {
			value: (_point$value = point.value) !== null && _point$value !== void 0 ? _point$value : "",
			payload: point.payload,
			parentViewBox: void 0,
			viewBox,
			fill: void 0
		});
	});
	return /*#__PURE__*/ import_react.createElement(CartesianLabelListContextProvider, { value: showLabels ? labelListEntries : void 0 }, children);
}
function StaticPolygon(_ref5) {
	var { points, baseLinePoints, props } = _ref5;
	if (points == null) return null;
	var { shape, isRange, connectNulls } = props;
	var handleMouseEnter = (e) => {
		var { onMouseEnter } = props;
		if (onMouseEnter) onMouseEnter(props, e);
	};
	var handleMouseLeave = (e) => {
		var { onMouseLeave } = props;
		if (onMouseLeave) onMouseLeave(props, e);
	};
	var radar;
	if (/*#__PURE__*/ import_react.isValidElement(shape)) radar = /*#__PURE__*/ import_react.cloneElement(shape, _objectSpread$1(_objectSpread$1({}, props), {}, { points }));
	else if (typeof shape === "function") radar = shape(_objectSpread$1(_objectSpread$1({}, props), {}, { points }));
	else radar = /*#__PURE__*/ import_react.createElement(Polygon, _extends({}, svgPropertiesAndEvents(props), {
		onMouseEnter: handleMouseEnter,
		onMouseLeave: handleMouseLeave,
		points,
		baseLinePoints: isRange ? baseLinePoints : void 0,
		connectNulls
	}));
	return /*#__PURE__*/ import_react.createElement(Layer, { className: "recharts-radar-polygon" }, radar, /*#__PURE__*/ import_react.createElement(RadarDotsWrapper, {
		props,
		points
	}));
}
var interpolatePolarPoint = (prevPoints, prevPointsDiffFactor, t) => (entry, index) => {
	var prev = prevPoints && prevPoints[Math.floor(index * prevPointsDiffFactor)];
	if (prev) return _objectSpread$1(_objectSpread$1({}, entry), {}, {
		x: interpolate(prev.x, entry.x, t),
		y: interpolate(prev.y, entry.y, t)
	});
	return _objectSpread$1(_objectSpread$1({}, entry), {}, {
		x: interpolate(entry.cx, entry.x, t),
		y: interpolate(entry.cy, entry.y, t)
	});
};
function PolygonWithAnimation(_ref6) {
	var { props, previousPointsRef, previousBaseLinePointsRef } = _ref6;
	var { points, baseLinePoints, isAnimationActive, animationBegin, animationDuration, animationEasing, onAnimationEnd, onAnimationStart } = props;
	var prevPoints = previousPointsRef.current;
	var prevBaseLinePoints = previousBaseLinePointsRef.current;
	var prevPointsDiffFactor = prevPoints ? prevPoints.length / points.length : 1;
	var prevBaseLinePointsDiffFactor = prevBaseLinePoints ? prevBaseLinePoints.length / baseLinePoints.length : 1;
	var animationId = useAnimationId(props, "recharts-radar-");
	var [isAnimating, setIsAnimating] = (0, import_react.useState)(false);
	var showLabels = !isAnimating;
	var handleAnimationEnd = (0, import_react.useCallback)(() => {
		if (typeof onAnimationEnd === "function") onAnimationEnd();
		setIsAnimating(false);
	}, [onAnimationEnd]);
	var handleAnimationStart = (0, import_react.useCallback)(() => {
		if (typeof onAnimationStart === "function") onAnimationStart();
		setIsAnimating(true);
	}, [onAnimationStart]);
	return /*#__PURE__*/ import_react.createElement(RadarLabelListProvider, {
		showLabels,
		points
	}, /*#__PURE__*/ import_react.createElement(JavascriptAnimate, {
		animationId,
		begin: animationBegin,
		duration: animationDuration,
		isActive: isAnimationActive,
		easing: animationEasing,
		key: "radar-".concat(animationId),
		onAnimationEnd: handleAnimationEnd,
		onAnimationStart: handleAnimationStart
	}, (t) => {
		var stepData = t === 1 ? points : points.map(interpolatePolarPoint(prevPoints, prevPointsDiffFactor, t));
		var stepBaseLinePoints = t === 1 ? baseLinePoints : baseLinePoints === null || baseLinePoints === void 0 ? void 0 : baseLinePoints.map(interpolatePolarPoint(prevBaseLinePoints, prevBaseLinePointsDiffFactor, t));
		if (t > 0) {
			previousPointsRef.current = stepData;
			previousBaseLinePointsRef.current = stepBaseLinePoints;
		}
		return /*#__PURE__*/ import_react.createElement(StaticPolygon, {
			points: stepData,
			baseLinePoints: stepBaseLinePoints,
			props
		});
	}), /*#__PURE__*/ import_react.createElement(LabelListFromLabelProp, { label: props.label }), props.children);
}
function RenderPolygon(props) {
	var previousPointsRef = (0, import_react.useRef)(void 0);
	var previousBaseLinePointsRef = (0, import_react.useRef)(void 0);
	return /*#__PURE__*/ import_react.createElement(PolygonWithAnimation, {
		props,
		previousPointsRef,
		previousBaseLinePointsRef
	});
}
var defaultRadarProps = {
	activeDot: true,
	angleAxisId: 0,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease",
	dot: false,
	hide: false,
	isAnimationActive: "auto",
	label: false,
	legendType: "rect",
	radiusAxisId: 0,
	zIndex: DefaultZIndexes.area
};
function RadarWithState(props) {
	var { hide, className, points } = props;
	if (hide) return null;
	var layerClass = clsx("recharts-radar", className);
	return /*#__PURE__*/ import_react.createElement(ZIndexLayer, { zIndex: props.zIndex }, /*#__PURE__*/ import_react.createElement(Layer, { className: layerClass }, /*#__PURE__*/ import_react.createElement(RenderPolygon, props)), /*#__PURE__*/ import_react.createElement(ActivePoints, {
		points,
		mainColor: getLegendItemColor(props.stroke, props.fill),
		itemDataKey: props.dataKey,
		activeDot: props.activeDot
	}));
}
function RadarImpl(props) {
	var isPanorama = useIsPanorama();
	var radarPoints = useAppSelector((state) => selectRadarPoints(state, props.radiusAxisId, props.angleAxisId, isPanorama, props.id));
	if ((radarPoints === null || radarPoints === void 0 ? void 0 : radarPoints.points) == null) return null;
	return /*#__PURE__*/ import_react.createElement(RadarWithState, _extends({}, props, {
		points: radarPoints === null || radarPoints === void 0 ? void 0 : radarPoints.points,
		baseLinePoints: radarPoints === null || radarPoints === void 0 ? void 0 : radarPoints.baseLinePoints,
		isRange: radarPoints === null || radarPoints === void 0 ? void 0 : radarPoints.isRange
	}));
}
/**
* @consumes PolarChartContext
* @provides LabelListContext
*/
function Radar(outsideProps) {
	var props = resolveDefaultProps(outsideProps, defaultRadarProps);
	return /*#__PURE__*/ import_react.createElement(RegisterGraphicalItemId, {
		id: props.id,
		type: "radar"
	}, (id) => /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement(SetPolarGraphicalItem, {
		type: "radar",
		id,
		data: void 0,
		dataKey: props.dataKey,
		hide: props.hide,
		angleAxisId: props.angleAxisId,
		radiusAxisId: props.radiusAxisId
	}), /*#__PURE__*/ import_react.createElement(SetPolarLegendPayload, { legendPayload: computeLegendPayloadFromRadarSectors(props) }), /*#__PURE__*/ import_react.createElement(SetRadarTooltipEntrySettings, {
		dataKey: props.dataKey,
		stroke: props.stroke,
		strokeWidth: props.strokeWidth,
		fill: props.fill,
		name: props.name,
		hide: props.hide,
		tooltipType: props.tooltipType,
		id
	}), /*#__PURE__*/ import_react.createElement(RadarImpl, _extends({}, props, { id }))));
}
Radar.displayName = "Radar";
// node_modules/recharts/es6/chart/RadarChart.js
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
var allowedTooltipTypes = ["axis"];
var defaultRadarChartProps = _objectSpread(_objectSpread({}, defaultPolarChartProps), {}, {
	layout: "centric",
	startAngle: 90,
	endAngle: -270
});
/**
* @consumes ResponsiveContainerContext
* @provides PolarViewBoxContext
* @provides PolarChartContext
*/
var RadarChart = /*#__PURE__*/ (0, import_react.forwardRef)((props, ref) => {
	var propsWithDefaults = resolveDefaultProps(props, defaultRadarChartProps);
	return /*#__PURE__*/ import_react.createElement(PolarChart, {
		chartName: "RadarChart",
		defaultTooltipEventType: "axis",
		validateTooltipEventTypes: allowedTooltipTypes,
		tooltipPayloadSearcher: arrayTooltipSearcher,
		categoricalChartProps: propsWithDefaults,
		ref
	});
});
// node_modules/@mui/icons-material/BoltRounded.mjs
var import_jsx_runtime = require_jsx_runtime();
var BoltRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M10.67 21c-.35 0-.62-.31-.57-.66L11 14H7.5c-.88 0-.33-.75-.31-.78 1.26-2.23 3.15-5.53 5.65-9.93.1-.18.3-.29.5-.29.35 0 .62.31.57.66l-.9 6.34h3.51c.4 0 .62.19.4.66-3.29 5.74-5.2 9.09-5.75 10.05-.1.18-.29.29-.5.29" }), "BoltRounded");
// node_modules/@mui/icons-material/CalendarMonthRounded.mjs
var CalendarMonthRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M17 2c-.55 0-1 .45-1 1v1H8V3c0-.55-.45-1-1-1s-1 .45-1 1v1H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-1V3c0-.55-.45-1-1-1m2 18H5V10h14zm-8-7c0-.55.45-1 1-1s1 .45 1 1-.45 1-1 1-1-.45-1-1m-4 0c0-.55.45-1 1-1s1 .45 1 1-.45 1-1 1-1-.45-1-1m8 0c0-.55.45-1 1-1s1 .45 1 1-.45 1-1 1-1-.45-1-1m-4 4c0-.55.45-1 1-1s1 .45 1 1-.45 1-1 1-1-.45-1-1m-4 0c0-.55.45-1 1-1s1 .45 1 1-.45 1-1 1-1-.45-1-1m8 0c0-.55.45-1 1-1s1 .45 1 1-.45 1-1 1-1-.45-1-1" }), "CalendarMonthRounded");
// node_modules/@mui/icons-material/ElectricBoltRounded.mjs
var ElectricBoltRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M14.69 2.21 4.33 11.49c-.64.58-.28 1.65.58 1.73L13 14l-4.85 6.76c-.22.31-.19.74.08 1.01.3.3.77.31 1.08.02l10.36-9.28c.64-.58.28-1.65-.58-1.73L11 10l4.85-6.76c.22-.31.19-.74-.08-1.01-.3-.3-.77-.31-1.08-.02" }), "ElectricBoltRounded");
// node_modules/@mui/icons-material/FactoryRounded.mjs
var FactoryRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M14 10V8.48c0-.71-.71-1.19-1.37-.93L9 9v-.48c0-.72-.73-1.21-1.39-.92l-4.4 1.88C2.48 9.8 2 10.52 2 11.32V20c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V10zm-5 7c0 .55-.45 1-1 1s-1-.45-1-1v-2c0-.55.45-1 1-1s1 .45 1 1zm4 0c0 .55-.45 1-1 1s-1-.45-1-1v-2c0-.55.45-1 1-1s1 .45 1 1zm4 0c0 .55-.45 1-1 1s-1-.45-1-1v-2c0-.55.45-1 1-1s1 .45 1 1zm3.12-15h-1.23c-.51 0-.93.38-.99.88l-.7 5.62h4.6l-.69-5.62c-.06-.5-.49-.88-.99-.88" }), "FactoryRounded");
// node_modules/@mui/icons-material/InsightsRounded.mjs
var InsightsRounded_default = createSvgIcon([/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M21 8c-1.45 0-2.26 1.44-1.93 2.51l-3.55 3.56c-.3-.09-.74-.09-1.04 0l-2.55-2.55C12.27 10.45 11.46 9 10 9c-1.45 0-2.27 1.44-1.93 2.52l-4.56 4.55C2.44 15.74 1 16.55 1 18c0 1.1.9 2 2 2 1.45 0 2.26-1.44 1.93-2.51l4.55-4.56c.3.09.74.09 1.04 0l2.55 2.55C12.73 16.55 13.54 18 15 18c1.45 0 2.27-1.44 1.93-2.52l3.56-3.55c1.07.33 2.51-.48 2.51-1.93 0-1.1-.9-2-2-2" }, "0"), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "m15 9 .94-2.07L18 6l-2.06-.93L15 3l-.92 2.07L12 6l2.08.93zM3.5 11 4 9l2-.5L4 8l-.5-2L3 8l-2 .5L3 9z" }, "1")], "InsightsRounded");
// node_modules/@mui/icons-material/RefreshRounded.mjs
var RefreshRounded_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M17.65 6.35c-1.63-1.63-3.94-2.57-6.48-2.31-3.67.37-6.69 3.35-7.1 7.02C3.52 15.91 7.27 20 12 20c3.19 0 5.93-1.87 7.21-4.56.32-.67-.16-1.44-.9-1.44-.37 0-.72.2-.88.53-1.13 2.43-3.84 3.97-6.8 3.31-2.22-.49-4.01-2.3-4.48-4.52C5.31 9.44 8.26 6 12 6c1.66 0 3.14.69 4.22 1.78l-1.51 1.51c-.63.63-.19 1.71.7 1.71H19c.55 0 1-.45 1-1V6.41c0-.89-1.08-1.34-1.71-.71z" }), "RefreshRounded");
// src/pages/RTGDashboard.jsx
API.apiBaseUrl;
var getCurrentDateString = (date = /* @__PURE__ */ new Date()) => {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
function RTGDashboard() {
	(0, import_react.useEffect)(() => {
		loadData();
		loadSnapshotTrend();
		loadPipelineStatus();
		loadCurrentCrmsOutages();
		loadCurrentCrmsTransmissionOutages();
		loadTodayStateSchedules();
		loadISGSScheduleCheck();
	}, []);
	(0, import_react.useEffect)(() => {
		const timer = window.setInterval(() => setScheduleNow(/* @__PURE__ */ new Date()), 6e4);
		return () => window.clearInterval(timer);
	}, []);
	(0, import_react.useEffect)(() => {
		const timer = window.setInterval(loadISGSScheduleCheck, 6e4);
		return () => window.clearInterval(timer);
	}, []);
	const [data, setData] = (0, import_react.useState)([]);
	const [trendData, setTrendData] = (0, import_react.useState)([]);
	const [snapshotTrendDate, setSnapshotTrendDate] = (0, import_react.useState)(getCurrentDateString());
	const [snapshotTrendData, setSnapshotTrendData] = (0, import_react.useState)([]);
	const [snapshotTrendLoading, setSnapshotTrendLoading] = (0, import_react.useState)(false);
	const [snapshotMetric, setSnapshotMetric] = (0, import_react.useState)("unreqPower");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [pipelineStatus, setPipelineStatus] = (0, import_react.useState)([]);
	const [crmsOutages, setCrmsOutages] = (0, import_react.useState)({
		summary: {},
		groups: {}
	});
	const [crmsOutageLoading, setCrmsOutageLoading] = (0, import_react.useState)(false);
	const [crmsTransmissionOutages, setCrmsTransmissionOutages] = (0, import_react.useState)({
		total: 0,
		over_15_days: 0,
		rows: [],
		type_summary: {}
	});
	const [stateSchedules, setStateSchedules] = (0, import_react.useState)({
		generators: [],
		rows: []
	});
	const [showStateScheduleDetails, setShowStateScheduleDetails] = (0, import_react.useState)(false);
	const [scheduleSourceDetails, setScheduleSourceDetails] = (0, import_react.useState)(null);
	const [stateScheduleLoading, setStateScheduleLoading] = (0, import_react.useState)(false);
	const [stateScheduleError, setStateScheduleError] = (0, import_react.useState)("");
	const [scheduleNow, setScheduleNow] = (0, import_react.useState)(/* @__PURE__ */ new Date());
	const [stateScheduleDate, setStateScheduleDate] = (0, import_react.useState)(getCurrentDateString());
	const [isgsScheduleCheck, setIsgsScheduleCheck] = (0, import_react.useState)({
		config: {
			interval_minutes: 15,
			tolerance_mw: 1
		},
		report: null
	});
	const [isgsScheduleCheckLoading, setIsgsScheduleCheckLoading] = (0, import_react.useState)(false);
	const [showISGSComparisonDialog, setShowISGSComparisonDialog] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const currentDate = getCurrentDateString(scheduleNow);
		if (currentDate !== stateScheduleDate) {
			setStateScheduleDate(currentDate);
			loadTodayStateSchedules();
		}
	}, [scheduleNow, stateScheduleDate]);
	const [selectedPipeline, setSelectedPipeline] = (0, import_react.useState)(null);
	const [openLogs, setOpenLogs] = (0, import_react.useState)(false);
	const [pipelineLogs, setPipelineLogs] = (0, import_react.useState)([]);
	const [pipelineTab, setPipelineTab] = (0, import_react.useState)(0);
	const [selectedFilters, setSelectedFilters] = (0, import_react.useState)([]);
	const [showHistoricalDownload, setShowHistoricalDownload] = (0, import_react.useState)(false);
	const [showOutageDialog, setShowOutageDialog] = (0, import_react.useState)(false);
	const [showUnreqDialog, setShowUnreqDialog] = (0, import_react.useState)(false);
	const [showOutageSummaryDialog, setShowOutageSummaryDialog] = (0, import_react.useState)(false);
	const [showCrmsOutageDialog, setShowCrmsOutageDialog] = (0, import_react.useState)(false);
	const [showTransmissionOutageDialog, setShowTransmissionOutageDialog] = (0, import_react.useState)(false);
	const [transmissionOutageType, setTransmissionOutageType] = (0, import_react.useState)("line");
	const [showOutageCategoryDialog, setShowOutageCategoryDialog] = (0, import_react.useState)(false);
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)(null);
	const filteredData = selectedFilters.length === 0 ? data : data.filter((row) => {
		return selectedFilters.some((filter) => {
			if (filter === "ISGS") return row.utility_type === "ISGS";
			if (filter === "IPP") return row.utility_type === "IPP";
			const isStateUtility = row.utility_type === "State" || row.utility_type === "STATE" || row.utility_type === "State_IPP" || row.utility_type === "STATE_IPP";
			if (filter === "WEST_BENGAL") return isStateUtility && row.state_name?.trim() === "West Bengal";
			if (filter === "DVC") return isStateUtility && row.state_name?.trim() === "DVC";
			if (filter === "BIHAR") return isStateUtility && row.state_name?.trim() === "Bihar";
			if (filter === "JHARKHAND") return isStateUtility && row.state_name?.trim() === "Jharkhand";
			if (filter === "ODISHA") return isStateUtility && row.state_name?.trim() === "Odisha";
			return false;
		});
	});
	const loadData = async () => {
		const res = await API.getRTGLiveData();
		if (res.success) setData(res.data || []);
	};
	const loadTodayStateSchedules = async () => {
		const today = getCurrentDateString();
		try {
			setStateScheduleLoading(true);
			setStateScheduleError("");
			const res = await API.getScheduleData({
				start_date: today,
				end_date: today,
				kind: "state",
				frequency: 15,
				refresh: true
			});
			if (!res?.success) throw new Error(res?.message || "WBES schedule could not be loaded.");
			setStateSchedules({
				generators: res.generators || [],
				rows: res.rows || [],
				source_path: res.source_path,
				source_details: res.source_details || [],
				diagnostics: res.diagnostics || []
			});
		} catch (err) {
			setStateSchedules({
				generators: [],
				rows: []
			});
			setStateScheduleError(err?.response?.data?.detail || err.message || "Unable to load today's WBES state schedule.");
		} finally {
			setStateScheduleLoading(false);
		}
	};
	const loadCurrentCrmsOutages = async (refresh = false) => {
		try {
			setCrmsOutageLoading(true);
			const res = await API.getCurrentCRMSOutages(refresh);
			if (res.success) setCrmsOutages(res);
			else throw new Error(res.message || "CRMS outage data could not be loaded.");
		} catch (err) {
			showModernPopup({
				type: "error",
				title: "CRMS Outage Fetch Failed",
				subtitle: err?.response?.data?.message || err.message || "Unable to reach CRMS."
			});
		} finally {
			setCrmsOutageLoading(false);
		}
	};
	const loadCurrentCrmsTransmissionOutages = async (refresh = false) => {
		try {
			const res = await API.getCurrentCRMSTransmissionOutages(refresh);
			if (res.success) setCrmsTransmissionOutages(res);
		} catch (err) {
			console.error("CRMS transmission outage fetch failed", err);
		}
	};
	const loadISGSScheduleCheck = async () => {
		try {
			const res = await API.getISGSScheduleCheck();
			if (res?.success) setIsgsScheduleCheck({
				config: res.config,
				report: res.report
			});
		} catch (err) {
			console.error("ISGS schedule reconciliation load failed", err);
		}
	};
	const runISGSScheduleCheckNow = async () => {
		try {
			setIsgsScheduleCheckLoading(true);
			const res = await API.runISGSScheduleCheck();
			if (!res?.success) throw new Error(res?.message || "Schedule comparison failed.");
			setIsgsScheduleCheck((current) => ({
				...current,
				report: res.report
			}));
		} catch (err) {
			showModernPopup({
				type: "error",
				title: "ISGS Schedule Check Failed",
				subtitle: err?.response?.data?.message || err.message
			});
		} finally {
			setIsgsScheduleCheckLoading(false);
		}
	};
	const changeISGSCheckInterval = async (event) => {
		const interval = Number(event.target.value);
		try {
			const res = await API.updateISGSScheduleCheckConfig({
				interval_minutes: interval,
				tolerance_mw: isgsScheduleCheck.config?.tolerance_mw ?? 1
			});
			if (!res?.success) throw new Error(res?.message || "Unable to save interval.");
			setIsgsScheduleCheck((current) => ({
				...current,
				config: res.config
			}));
		} catch (err) {
			showModernPopup({
				type: "error",
				title: "Setting Not Saved",
				subtitle: err?.response?.data?.message || err.message
			});
		}
	};
	const loadSnapshotTrend = async (dateStr = snapshotTrendDate) => {
		try {
			setSnapshotTrendLoading(true);
			const res = await API.getRTGSnapshotTrend(dateStr, true);
			if (res.success) {
				if (res.date && res.date !== dateStr) setSnapshotTrendDate(res.date);
				setSnapshotTrendData(res.records || []);
			} else setSnapshotTrendData([]);
		} catch (err) {
			setSnapshotTrendData([]);
		} finally {
			setSnapshotTrendLoading(false);
		}
	};
	const handleSnapshotTrendDateChange = (dateStr) => {
		setSnapshotTrendDate(dateStr);
		loadSnapshotTrend(dateStr);
	};
	const loadPipelineStatus = async () => {
		try {
			const res = await API.getPipelineStatus();
			if (res.success) setPipelineStatus(res.data || []);
		} catch (err) {
			setPipelineStatus([]);
		}
	};
	const renderPipelineTable = (data) => {
		if (!data || !data.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
			sx: {
				color: "#64748b",
				fontSize: 14
			},
			children: "No Data Available"
		});
		const columns = Object.keys(data[0]);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			sx: {
				maxHeight: 420,
				overflow: "auto",
				borderRadius: "14px",
				border: "1px solid rgba(0,0,0,0.07)",
				background: "#fff"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				style: {
					width: "100%",
					borderCollapse: "separate",
					borderSpacing: 0
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: columns.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					style: {
						position: "sticky",
						top: 0,
						zIndex: 10,
						background: "#f8faff",
						padding: "12px 14px",
						textAlign: "left",
						fontWeight: 700,
						fontSize: 12,
						color: "#334155",
						borderBottom: "1px solid rgba(0,0,0,0.08)"
					},
					children: col.replaceAll("_", " ").toUpperCase()
				}, col)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: data.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: columns.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					style: {
						padding: "10px 14px",
						borderBottom: "1px solid rgba(0,0,0,0.05)",
						fontSize: 12,
						color: ["status", "push_status"].includes(col) ? row[col] === "SUCCESS" ? "#16a34a" : "#dc2626" : "#475569",
						fontWeight: [
							"status",
							"push_status",
							"total_outage_mw"
						].includes(col) ? 700 : 400,
						whiteSpace: "nowrap",
						textAlign: typeof row[col] === "number" ? "right" : "left"
					},
					children: typeof row[col] === "object" ? JSON.stringify(row[col]) : typeof row[col] === "number" ? Number(row[col]).toLocaleString("en-IN", { maximumFractionDigits: 2 }) : String(row[col] ?? "")
				}, col)) }, index)) })]
			})
		});
	};
	const installed = filteredData.reduce((a, b) => a + (b.installed_capacity || 0), 0);
	const onBar = filteredData.reduce((a, b) => a + (b.cap_on_bar || 0), 0);
	const outage = filteredData.reduce((a, b) => a + (b.forced_outage || 0) + (b.planned_outage || 0) + (b.fuel_shortage || 0) + (b.commercial_issues || 0) + (b.rsd || 0), 0);
	const FILTER_OPTIONS = [
		{
			label: "ISGS",
			value: "ISGS"
		},
		{
			label: "IPP",
			value: "IPP"
		},
		{
			label: "West Bengal",
			value: "WEST_BENGAL"
		},
		{
			label: "DVC",
			value: "DVC"
		},
		{
			label: "Bihar",
			value: "BIHAR"
		},
		{
			label: "Jharkhand",
			value: "JHARKHAND"
		},
		{
			label: "Odisha",
			value: "ODISHA"
		}
	];
	const refreshRTGData = async () => {
		console.log("RTG refresh clicked");
		try {
			setLoading(true);
			if ((await API.refreshRTGDashboard()).success) {
				showModernPopup({
					type: "success",
					title: "RTG Dashboard",
					subtitle: "Latest data fetched"
				});
				await loadData();
				await loadTodayStateSchedules();
				await loadSnapshotTrend(snapshotTrendDate);
				await loadPipelineStatus();
				await loadCurrentCrmsOutages(true);
				await loadCurrentCrmsTransmissionOutages(true);
			}
		} catch (err) {
			showModernPopup({
				type: "error",
				title: "RTG Dashboard",
				subtitle: "Fetch failed"
			});
		} finally {
			setLoading(false);
		}
	};
	const selectedPlants = data.filter((row) => {
		if (!selectedCategory) return false;
		const value = row[selectedCategory];
		return Number(value || 0) > 0;
	});
	const totalDC = filteredData.reduce((sum, row) => sum + Number(row.dc || 0), 0);
	const totalSchedule = filteredData.reduce((sum, row) => sum + Number(row.schedule || 0), 0);
	const totalGeneration = filteredData.reduce((sum, row) => sum + Number(row.actual_gen || 0), 0);
	const totalRequisition = filteredData.reduce((sum, row) => sum + Number(row.unreq_margin || 0), 0);
	const unreqRows = filteredData.filter((row) => Number(row.unreq_margin || 0) > 0).map((row) => ({
		plant: row.station_name || row.station || row.plant_name || "-",
		capacityOnBar: Number(row.cap_on_bar || 0),
		dc: Number(row.dc || 0),
		schedule: Number(row.schedule || 0),
		actualGen: Number(row.actual_gen || 0),
		unreqPower: Number(row.unreq_margin || 0)
	})).sort((a, b) => a.unreqPower - b.unreqPower);
	const outageSummaryRows = filteredData.map((row) => {
		const forced = Number(row.forced_outage || 0);
		const planned = Number(row.planned_outage || 0);
		const fuel = Number(row.fuel_shortage || 0);
		const commercial = Number(row.commercial_issues || 0);
		const rsd = Number(row.rsd || 0);
		return {
			plant: row.station_name || row.station || row.plant_name || "-",
			capacityOnBar: Number(row.cap_on_bar || 0),
			planned,
			forced,
			fuel,
			commercial,
			rsd,
			total: forced + planned + fuel + commercial + rsd
		};
	}).filter((row) => row.total > 0).sort((a, b) => b.total - a.total);
	Object.values(filteredData.reduce((summary, row) => {
		const total = [
			row.forced_outage,
			row.planned_outage,
			row.fuel_shortage,
			row.commercial_issues,
			row.rsd
		].reduce((sum, value) => sum + Number(value || 0), 0);
		if (!total) return summary;
		const state = String(row.state_name || "Unmapped").trim() || "Unmapped";
		const fuel = String(row.fuel_type || row.fuel || "Other").trim() || "Other";
		const key = `${state}__${fuel}`;
		if (!summary[key]) summary[key] = {
			state,
			fuel,
			plants: 0,
			outage: 0
		};
		summary[key].plants += 1;
		summary[key].outage += total;
		return summary;
	}, {})).sort((a, b) => b.outage - a.outage).slice(0, 8);
	const unreqColumns = [
		{
			label: "Plant",
			key: "plant",
			align: "left"
		},
		{
			label: "Capacity on Bar",
			key: "capacityOnBar"
		},
		{
			label: "DC",
			key: "dc"
		},
		{
			label: "Schedule",
			key: "schedule"
		},
		{
			label: "Actual Gen",
			key: "actualGen"
		},
		{
			label: "UnRequisition Power",
			key: "unreqPower"
		}
	];
	const outageSummaryColumns = [
		{
			label: "Plant",
			key: "plant",
			align: "left"
		},
		{
			label: "Capacity on Bar",
			key: "capacityOnBar"
		},
		{
			label: "Planned",
			key: "planned"
		},
		{
			label: "Forced",
			key: "forced"
		},
		{
			label: "Fuel Shortage",
			key: "fuel"
		},
		{
			label: "Commercial",
			key: "commercial"
		},
		{
			label: "RSD",
			key: "rsd"
		},
		{
			label: "Total Outage",
			key: "total"
		}
	];
	const formatMW = (value) => Number(value || 0).toLocaleString(void 0, { maximumFractionDigits: 2 });
	const parseUpdateTime = (value) => {
		if (!value) return null;
		const normalized = String(value).replace(" ", "T");
		const parsed = new Date(normalized);
		return Number.isNaN(parsed.getTime()) ? null : parsed;
	};
	const getLatestUpdateTime = (rows, field) => {
		return rows.reduce((latest, row) => {
			const current = parseUpdateTime(row[field]);
			if (!current) return latest;
			if (!latest || current > latest) return current;
			return latest;
		}, null);
	};
	const formatUpdateTime = (date) => {
		if (!date) return "Not available";
		return date.toLocaleString("en-IN", {
			day: "2-digit",
			month: "short",
			hour: "2-digit",
			minute: "2-digit",
			hour12: false
		});
	};
	const isStaleUpdate = (date) => {
		if (!date) return true;
		return Date.now() - date.getTime() > 36e5;
	};
	isStaleUpdate(getLatestUpdateTime(data, "actual_last_updated"));
	const getRowsForFilter = (filter) => data.filter((row) => {
		if (filter === "ISGS") return [
			"ISGS",
			"IPP",
			"REGIONAL_IPP",
			"REGIONAL IPP"
		].includes(String(row.utility_type || "").toUpperCase());
		if (filter === "IPP") return row.utility_type === "IPP";
		return ["STATE", "STATE_IPP"].includes(String(row.utility_type || "").toUpperCase()) && row.state_name?.trim() === {
			WEST_BENGAL: "West Bengal",
			DVC: "DVC",
			BIHAR: "Bihar",
			JHARKHAND: "Jharkhand",
			ODISHA: "Odisha"
		}[filter];
	});
	const scheduleUpdateRows = FILTER_OPTIONS.filter((option) => option.value !== "IPP").map((option) => {
		const rows = getRowsForFilter(option.value);
		const updatedAt = getLatestUpdateTime(rows, "schedule_last_updated");
		return {
			label: option.value === "ISGS" ? "ISGS / IPP" : option.label,
			count: rows.length,
			updatedAt,
			stale: isStaleUpdate(updatedAt)
		};
	});
	const snapshotMetricOptions = [
		{
			key: "unreqPower",
			label: "UnRequisition Power",
			color: "#0E6686"
		},
		{
			key: "cap_on_bar",
			label: "Capacity On Bar",
			color: "#0891B2"
		},
		{
			key: "dc",
			label: "DC",
			color: "#2563EB"
		},
		{
			key: "schedule",
			label: "Schedule",
			color: "#7C3AED"
		},
		{
			key: "actual_gen",
			label: "Actual Generation",
			color: "#059669"
		},
		{
			key: "dc_schedule_difference",
			label: "DC - Schedule",
			color: "#F97316"
		}
	];
	const selectedSnapshotMetric = snapshotMetricOptions.find((item) => item.key === snapshotMetric) || snapshotMetricOptions[0];
	const snapshotChartData = snapshotTrendData.filter((row) => {
		if (snapshotTrendDate !== getCurrentDateString(scheduleNow)) return true;
		const [hour, minute] = String(row.time || "").split(":").map(Number);
		if (!Number.isFinite(hour) || !Number.isFinite(minute)) return false;
		return hour * 60 + minute <= scheduleNow.getHours() * 60 + scheduleNow.getMinutes();
	});
	const currentScheduleBlock = Math.min(95, Math.floor((scheduleNow.getHours() * 60 + scheduleNow.getMinutes()) / 15));
	const scheduleWindowStart = Math.min(currentScheduleBlock, 92);
	const scheduleWindow = Array.from({ length: 4 }, (_, offset) => scheduleWindowStart + offset);
	const stateScheduleCards = (stateSchedules.generators || []).map((state) => {
		const currentValue = Number(stateSchedules.rows?.[currentScheduleBlock]?.[state.id]);
		const nextValue = Number(stateSchedules.rows?.[currentScheduleBlock + 1]?.[state.id]);
		const nextChange = currentScheduleBlock < 95 && Number.isFinite(currentValue) && Number.isFinite(nextValue) ? nextValue - currentValue : null;
		return {
			...state,
			nextChange,
			alert: nextChange !== null && Math.abs(nextChange) > 200,
			blocks: scheduleWindow.map((blockIndex) => ({
				block: blockIndex + 1,
				timestamp: stateSchedules.rows?.[blockIndex]?.timestamp,
				value: stateSchedules.rows?.[blockIndex]?.[state.id],
				isCurrent: blockIndex === currentScheduleBlock,
				isNext: blockIndex === currentScheduleBlock + 1
			}))
		};
	});
	const outageCategoryRows = [
		{
			name: "Forced",
			value: filteredData.reduce((a, b) => a + Number(b.forced_outage || 0), 0),
			color: "#EF4444"
		},
		{
			name: "Planned",
			value: filteredData.reduce((a, b) => a + Number(b.planned_outage || 0), 0),
			color: "#F97316"
		},
		{
			name: "Fuel",
			value: filteredData.reduce((a, b) => a + Number(b.fuel_shortage || 0), 0),
			color: "#EAB308"
		},
		{
			name: "Commercial",
			value: filteredData.reduce((a, b) => a + Number(b.commercial_issues || 0), 0),
			color: "#8B5CF6"
		},
		{
			name: "RSD",
			value: filteredData.reduce((a, b) => a + Number(b.rsd || 0), 0),
			color: "#0EA5E9"
		}
	].filter((row) => row.value > 0);
	filteredData.length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				mb: 2.1,
				px: 2.8,
				py: 1.8,
				borderRadius: "32px",
				background: "linear-gradient(105deg, #08103A 0%, #0057B7 65%, #0F6FDB 100%)",
				color: "#FFFFFF",
				display: "flex",
				justifyContent: "space-between",
				alignItems: {
					xs: "stretch",
					md: "center"
				},
				flexDirection: {
					xs: "column",
					md: "row"
				},
				gap: 2
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					fontSize: 24,
					fontWeight: 700,
					lineHeight: 1.15
				},
				children: "CR Assistant"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					mt: .45,
					fontSize: 12,
					color: "rgba(255,255,255,.9)"
				},
				children: "Current control-room generation health, schedules and outage position"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					display: "flex",
					gap: 1.2,
					alignItems: "center",
					flexWrap: {
						xs: "wrap",
						md: "nowrap"
					}
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
					multiple: true,
					size: "small",
					sx: {
						width: {
							xs: "100%",
							md: 360
						},
						bgcolor: "white",
						borderRadius: 1
					},
					options: FILTER_OPTIONS,
					value: FILTER_OPTIONS.filter((option) => selectedFilters.includes(option.value)),
					getOptionLabel: (option) => option.label,
					onChange: (_, value) => setSelectedFilters(value.map((item) => item.value)),
					renderInput: (params) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						...params,
						placeholder: "Filter Utility / State"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GradientButton, {
					startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshRounded_default, {}),
					onClick: refreshRTGData,
					sx: {
						whiteSpace: "nowrap",
						bgcolor: "#08103A",
						minHeight: 42
					},
					children: "Refresh RTG Data"
				})]
			})]
		}),
		openLogs && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: openLogs,
			onClose: () => setOpenLogs(false),
			maxWidth: "lg",
			fullWidth: true,
			PaperProps: { sx: {
				borderRadius: "34px",
				background: "linear-gradient(135deg,#f1f7f6,#ffffff)",
				overflow: "hidden",
				border: "1px solid rgba(255,255,255,0.5)",
				boxShadow: "0 30px 80px rgba(3,98,76,0.2)"
			} },
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				sx: { p: 0 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						p: 4,
						background: "linear-gradient(135deg,#03624C,#17876D)",
						color: "white",
						position: "relative"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 28,
								fontWeight: 800
							},
							children: "Pipeline Execution"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								opacity: .8,
								mt: 1
							},
							children: "Enterprise monitoring diagnostics"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							onClick: () => setOpenLogs(false),
							sx: { color: "white" },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloseRounded_default, {})
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: { p: 3 },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
							value: pipelineTab,
							onChange: (e, val) => setPipelineTab(val),
							sx: { mb: 2 },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, { label: "Summary" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, { label: "Last Push Data" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, { label: "Plant Status" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, { label: "Traceback" })
							]
						}),
						pipelineTab === 0 && (() => {
							const rtgLog = pipelineLogs.filter((l) => l.process_name === "RTG_PUSH" && l.response_data).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0];
							const latestLog = pipelineLogs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
								sx: { p: 2.5 },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										variant: "h6",
										fontWeight: 700,
										sx: { mb: 2 },
										children: "Execution Summary"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											display: "grid",
											gridTemplateColumns: "1fr 1fr",
											gap: 1.5,
											mb: 2
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												p: 1.5,
												borderRadius: "12px",
												background: "rgba(16,185,129,0.06)",
												border: "1px solid rgba(16,185,129,0.14)"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 11,
													color: "#64748b"
												},
												children: "Success Plants"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 22,
													fontWeight: 800,
													color: "#10b981"
												},
												children: rtgLog?.response_data?.success_plants?.length ?? rtgLog?.response_data?.success_count ?? rtgLog?.extra_data?.success_count ?? 0
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												p: 1.5,
												borderRadius: "12px",
												background: "rgba(239,68,68,0.06)",
												border: "1px solid rgba(239,68,68,0.14)"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 11,
													color: "#64748b"
												},
												children: "Failed Plants"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 22,
													fontWeight: 800,
													color: "#ef4444"
												},
												children: rtgLog?.response_data?.failed_plants?.length ?? rtgLog?.response_data?.failure_count ?? rtgLog?.extra_data?.failure_count ?? 0
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											display: "flex",
											flexDirection: "column",
											gap: .8
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: {
													display: "flex",
													justifyContent: "space-between"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 12,
														color: "#64748b"
													},
													children: "Pipeline"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 12,
														fontWeight: 700
													},
													children: selectedPipeline?.pipeline
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: {
													display: "flex",
													justifyContent: "space-between"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 12,
														color: "#64748b"
													},
													children: "Status"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 12,
														fontWeight: 700,
														color: latestLog?.status === "SUCCESS" ? "#10b981" : "#ef4444"
													},
													children: latestLog?.status || "-"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: {
													display: "flex",
													justifyContent: "space-between"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 12,
														color: "#64748b"
													},
													children: "Revision ID"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 12,
														fontWeight: 700
													},
													children: selectedPipeline?.revision_id || "-"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: {
													display: "flex",
													justifyContent: "space-between"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 12,
														color: "#64748b"
													},
													children: "Message"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 12,
														fontWeight: 700,
														maxWidth: 320,
														textAlign: "right"
													},
													children: latestLog?.message || "-"
												})]
											})
										]
									})
								]
							});
						})(),
						pipelineTab === 1 && (() => {
							const rtgLog = pipelineLogs.filter((l) => l.process_name === "RTG_PUSH" && l.response_data).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0];
							const statusTable = [...(rtgLog?.response_data?.success_plants || []).map((i) => ({
								plant_name: i.plant_name,
								plant_id: i.plant_id,
								status: "SUCCESS",
								details: i.rtg_response ? JSON.stringify(i.rtg_response) : "Success"
							})), ...(rtgLog?.response_data?.failed_plants || []).map((i) => ({
								plant_name: i.plant_name,
								plant_id: i.plant_id,
								status: "FAILED",
								details: i.error || "Unknown Error"
							}))];
							const successIds = new Set((rtgLog?.response_data?.success_plants || []).map((item) => String(item.plant_id || "")));
							const failedIds = new Set((rtgLog?.response_data?.failed_plants || []).map((item) => String(item.plant_id || "")));
							const payloadTable = (Array.isArray(rtgLog?.payload) ? rtgLog.payload : []).map((item) => {
								const total = [
									"planned_outage",
									"forced_outage",
									"fuel_shortage",
									"rsd",
									"commercial_issues"
								].reduce((sum, key) => sum + Number(item[key] || 0), 0);
								const plantId = String(item.plant_id || "");
								return {
									plant_name: item.plant_name || "",
									plant_id: plantId,
									planned_outage: Number(item.planned_outage || 0),
									forced_outage: Number(item.forced_outage || 0),
									fuel_shortage: Number(item.fuel_shortage || 0),
									rsd: Number(item.rsd || 0),
									commercial_issues: Number(item.commercial_issues || 0),
									total_outage_mw: total,
									push_status: successIds.has(plantId) ? "SUCCESS" : failedIds.has(plantId) ? "FAILED" : "NOT_ATTEMPTED"
								};
							});
							const isOutage = selectedPipeline?.pipeline === "OUTAGE";
							const tableData = isOutage ? rtgLog?.response_data?.final_outage_table || payloadTable : statusTable;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
								sx: { p: 2.5 },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											mb: .4,
											fontWeight: 700
										},
										children: isOutage ? "Final Outage Data Pushed to RTG" : `${selectedPipeline?.pipeline} Last Push Data`
									}),
									isOutage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											mb: 1.5,
											color: "#64748B",
											fontSize: 11.5
										},
										children: [tableData.length, " plant outage record(s). Values are MW from the final outbound payload."]
									}),
									renderPipelineTable(tableData)
								]
							});
						})(),
						pipelineTab === 2 && (() => {
							const rtgLog = pipelineLogs.filter((l) => l.process_name === "RTG_PUSH" && l.response_data).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
								sx: { p: 2.5 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										mb: 1.5,
										fontWeight: 700
									},
									children: "Failed Plants"
								}), renderPipelineTable(rtgLog?.response_data?.failed_plants || [])]
							});
						})(),
						pipelineTab === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
							sx: { p: 2.5 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									mb: 1.5,
									fontWeight: 700
								},
								children: "Python Traceback"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									background: "#111827",
									color: "#f9fafb",
									p: 2,
									borderRadius: "14px",
									overflow: "auto",
									maxHeight: 360
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
									style: {
										margin: 0,
										fontSize: 12
									},
									children: pipelineLogs.find((x) => x.traceback)?.traceback || "No Traceback"
								})
							})]
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				mb: 2.5,
				display: "grid",
				gridTemplateColumns: {
					xs: "1fr",
					lg: "minmax(0,1.9fr) minmax(300px,.72fr) minmax(230px,.48fr)",
					xl: "minmax(0,1.7fr) minmax(270px,.65fr) minmax(210px,.45fr) minmax(286px,.6fr)"
				},
				gridTemplateAreas: {
					xs: "\"generation\" \"scheduleStatus\" \"voltage\" \"crms\" \"wbes\" \"reconciliation\"",
					lg: "\"generation scheduleStatus voltage\" \"crms wbes wbes\" \"reconciliation reconciliation reconciliation\"",
					xl: "\"generation scheduleStatus voltage reconciliation\" \"crms wbes wbes reconciliation\""
				},
				gap: 1.25,
				maxWidth: 1720,
				mx: "auto"
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					elevation: 0,
					sx: {
						gridArea: "generation",
						minHeight: 430,
						p: 1.8,
						borderRadius: "24px",
						border: "1px solid #D9E5EC",
						bgcolor: "#FFFFFF",
						boxShadow: "0 14px 36px rgba(8,50,71,.08)"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							display: "grid",
							gridTemplateColumns: {
								xs: "1fr",
								md: "minmax(240px,.72fr) minmax(440px,1.28fr)"
							},
							gap: 1.5
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: { minWidth: 0 },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										color: "#083247",
										fontSize: 16,
										fontWeight: 950
									},
									children: "Generation Snapshot"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										mt: .25,
										color: "#718096",
										fontSize: 9.5
									},
									children: "Current RTG operating position"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									component: "button",
									type: "button",
									onClick: () => setShowUnreqDialog(true),
									sx: {
										mt: 1.35,
										width: "100%",
										border: 0,
										p: 0,
										bgcolor: "transparent",
										textAlign: "left",
										cursor: "pointer"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												color: "#64748B",
												fontSize: 10,
												fontWeight: 850
											},
											children: "UnRequisition Power"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												mt: .25,
												color: "#0E6686",
												fontSize: {
													xs: 30,
													md: 36
												},
												lineHeight: 1,
												fontWeight: 950
											},
											children: [
												formatMW(totalRequisition),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
													component: "span",
													sx: {
														fontSize: 13,
														color: "#64748B"
													},
													children: "MW"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												mt: .6,
												color: "#0E6686",
												fontSize: 8.5,
												fontWeight: 900
											},
											children: "VIEW PLANT-WISE DETAILS"
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: { minWidth: 0 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "flex",
									justifyContent: "space-between",
									alignItems: {
										xs: "stretch",
										sm: "center"
									},
									flexDirection: {
										xs: "column",
										sm: "row"
									},
									gap: .8,
									mb: .7
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										color: "#083247",
										fontSize: 16,
										fontWeight: 950
									},
									children: "Current Day Snapshot"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										color: "#718096",
										fontSize: 9
									},
									children: "RTG historical APIs · midnight to current time"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										display: "flex",
										gap: .55,
										alignItems: "center"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										component: "select",
										value: snapshotMetric,
										onChange: (event) => setSnapshotMetric(event.target.value),
										sx: {
											height: 32,
											maxWidth: 170,
											px: .8,
											borderRadius: "9px",
											border: "1px solid #CBD5E1",
											bgcolor: "#F8FAFC",
											color: "#334155",
											fontSize: 9.5,
											fontWeight: 850,
											outline: "none"
										},
										children: snapshotMetricOptions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: item.key,
											children: item.label
										}, item.key))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: { width: 132 },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											type: "date",
											size: "small",
											value: snapshotTrendDate,
											onChange: (event) => handleSnapshotTrendDateChange(event.target.value),
											inputProps: { max: getCurrentDateString() },
											sx: {
												bgcolor: "#F8FAFC",
												"& input": {
													py: .7,
													fontSize: 9.5,
													fontWeight: 800
												}
											}
										})
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									height: 240,
									borderRadius: "16px",
									bgcolor: "#F8FCFD",
									border: "1px solid #E2EDF1",
									overflow: "hidden",
									p: .6
								},
								children: snapshotChartData.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
										data: snapshotChartData,
										margin: {
											top: 12,
											right: 12,
											bottom: 4,
											left: 12
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
												id: "crAssistantSnapshotMetric",
												x1: "0",
												y1: "0",
												x2: "0",
												y2: "1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "5%",
													stopColor: selectedSnapshotMetric.color,
													stopOpacity: .3
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "95%",
													stopColor: selectedSnapshotMetric.color,
													stopOpacity: 0
												})]
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
												dataKey: "time",
												tick: {
													fontSize: 9,
													fill: "#64748B"
												},
												axisLine: false,
												tickLine: false,
												minTickGap: 28
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
												formatter: (value) => [`${formatMW(value)} MW`, selectedSnapshotMetric.label],
												contentStyle: {
													borderRadius: 10,
													border: "1px solid #D9E5EC",
													fontSize: 10
												}
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
												type: "monotone",
												dataKey: selectedSnapshotMetric.key,
												name: selectedSnapshotMetric.label,
												stroke: selectedSnapshotMetric.color,
												strokeWidth: 2.8,
												fill: "url(#crAssistantSnapshotMetric)",
												dot: false
											})
										]
									})
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										height: "100%",
										display: "grid",
										placeItems: "center",
										color: "#718096",
										fontSize: 10,
										fontWeight: 750
									},
									children: snapshotTrendLoading ? "Loading snapshot…" : "No snapshot data for the selected date"
								})
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							mt: 1.35,
							pt: 1.2,
							borderTop: "1px solid #E7EEF2",
							display: "grid",
							gridTemplateColumns: {
								xs: "repeat(2,minmax(0,1fr))",
								sm: "repeat(5,minmax(0,1fr))"
							},
							gap: .65
						},
						children: [
							[
								"Installed Capacity",
								installed,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FactoryRounded_default, {}),
								"#475569"
							],
							[
								"Capacity On Bar",
								onBar,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ElectricBoltRounded_default, {}),
								"#0E6686"
							],
							[
								"DC",
								totalDC,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoltRounded_default, {}),
								"#2563EB"
							],
							[
								"Schedule",
								totalSchedule,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarMonthRounded_default, {}),
								"#7C3AED"
							],
							[
								"Actual Generation",
								totalGeneration,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InsightsRounded_default, {}),
								"#059669"
							]
						].map(([label, value, icon, color]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								display: "grid",
								gridTemplateColumns: "30px minmax(0,1fr)",
								gap: .6,
								alignItems: "center",
								p: .65,
								borderRadius: "11px",
								bgcolor: "#F8FAFC",
								border: "1px solid #E7EEF2"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									width: 30,
									height: 30,
									borderRadius: "10px",
									display: "grid",
									placeItems: "center",
									bgcolor: `${color}14`,
									color,
									"& svg": { fontSize: 16 }
								},
								children: icon
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: { minWidth: 0 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										color: "#64748B",
										fontSize: 8.5,
										fontWeight: 850,
										whiteSpace: "nowrap",
										overflow: "hidden",
										textOverflow: "ellipsis"
									},
									children: label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										color: "#0F172A",
										fontSize: 13,
										fontWeight: 950,
										whiteSpace: "nowrap"
									},
									children: [
										formatMW(value),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
											component: "span",
											sx: {
												fontSize: 8,
												color: "#94A3B8"
											},
											children: "MW"
										})
									]
								})]
							})]
						}, label))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					elevation: 0,
					sx: {
						gridArea: "scheduleStatus",
						minHeight: 430,
						p: 1.25,
						borderRadius: "24px",
						border: "1px solid #D9E5EC",
						bgcolor: "#FFFFFF",
						boxShadow: "0 14px 36px rgba(8,50,71,.08)"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#083247",
								fontSize: 15,
								fontWeight: 950
							},
							children: "Schedule Update Status"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								mt: .2,
								mb: 1,
								color: "#718096",
								fontSize: 8.5
							},
							children: "Latest RTG schedule data timestamp by utility / state"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								display: "grid",
								gridTemplateColumns: "repeat(2,minmax(0,1fr))",
								gap: .65
							},
							children: scheduleUpdateRows.map((row, index) => {
								const colors = [
									"#DCEBF1",
									"#E6DEF5",
									"#DDF2F4",
									"#FFF0D8",
									"#EEF3D6",
									"#E4EDF7",
									"#E8E1F1"
								];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										minHeight: 82,
										p: .8,
										borderRadius: "12px",
										bgcolor: row.stale ? "#FEE2E2" : colors[index % colors.length],
										border: row.stale ? "1px solid #EF4444" : "1px solid rgba(8,50,71,.06)",
										display: "flex",
										flexDirection: "column",
										justifyContent: "space-between"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												display: "flex",
												justifyContent: "space-between",
												gap: .4
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													color: "#334155",
													fontSize: 8.5,
													fontWeight: 950,
													overflow: "hidden",
													textOverflow: "ellipsis",
													whiteSpace: "nowrap"
												},
												children: row.label
											}), row.stale && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WarningAmberRounded_default, { sx: {
												color: "#DC2626",
												fontSize: 12
											} })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												color: row.stale ? "#B91C1C" : "#083247",
												fontSize: 12,
												lineHeight: 1.15,
												fontWeight: 950
											},
											children: formatUpdateTime(row.updatedAt)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												color: row.stale ? "#B91C1C" : "#64748B",
												fontSize: 7.5,
												fontWeight: 800
											},
											children: [
												row.count,
												" plants · ",
												row.stale ? "Update delayed" : "Updated"
											]
										})
									]
								}, row.label);
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					elevation: 0,
					sx: {
						gridArea: "voltage",
						minHeight: 430,
						p: 1.25,
						borderRadius: "24px",
						border: "1px solid #D9E5EC",
						bgcolor: "#FFFFFF",
						boxShadow: "0 14px 36px rgba(8,50,71,.08)"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#083247",
								fontSize: 15,
								fontWeight: 950
							},
							children: "Voltage Regulation"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								mt: .2,
								mb: 1,
								color: "#718096",
								fontSize: 8.5
							},
							children: "Current CRMS elements"
						}),
						[{
							type: "line",
							label: "Transmission Line",
							threshold: 15,
							overdueKey: "over_15_days"
						}, {
							type: "reactor",
							label: "Reactor",
							threshold: 90,
							overdueKey: "over_90_days"
						}].map((item) => {
							const summary = crmsTransmissionOutages.type_summary?.[item.type] || {};
							const overdue = summary[item.overdueKey] || 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								component: "button",
								type: "button",
								onClick: () => {
									setTransmissionOutageType(item.type);
									setShowTransmissionOutageDialog(true);
								},
								sx: {
									width: "100%",
									mb: 1,
									p: 1.15,
									minHeight: 155,
									borderRadius: "14px",
									bgcolor: "#F8FCFD",
									border: `1px solid ${overdue ? "#FCA5A5" : "#DCE8ED"}`,
									textAlign: "left",
									cursor: "pointer",
									display: "flex",
									flexDirection: "column",
									justifyContent: "space-between",
									"&:hover": {
										bgcolor: "#EFF8FA",
										transform: "translateY(-1px)"
									}
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											color: "#334155",
											fontSize: 10.5,
											fontWeight: 900
										},
										children: item.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											color: "#0E6686",
											fontSize: 28,
											lineHeight: 1,
											fontWeight: 950
										},
										children: summary.total || 0
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											display: "flex",
											justifyContent: "space-between",
											color: overdue ? "#DC2626" : "#64748B"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 7.5,
												fontWeight: 800
											},
											children: [
												"More than ",
												item.threshold,
												" days"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 10,
												fontWeight: 950
											},
											children: overdue
										})]
									})
								]
							}, item.type);
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					component: "button",
					type: "button",
					onClick: () => setShowCrmsOutageDialog(true),
					elevation: 0,
					sx: {
						gridArea: "crms",
						minHeight: 300,
						p: 1.4,
						borderRadius: "24px",
						border: "1px solid #D9E5EC",
						bgcolor: "#FFFFFF",
						boxShadow: "0 14px 36px rgba(8,50,71,.08)",
						textAlign: "left",
						cursor: "pointer"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#083247",
								fontSize: 16,
								fontWeight: 950
							},
							children: "CRMS Generator Outage"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								mt: .2,
								color: "#718096",
								fontSize: 8.5
							},
							children: "Current-date outage capacity · click for details"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							label: `${crmsOutages.row_count || 0} units`,
							size: "small",
							sx: {
								bgcolor: "#E7F3F6",
								color: "#0E6686",
								fontWeight: 900,
								fontSize: 8.5
							}
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: { height: 230 },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadarChart, {
								data: [
									{
										name: "Thermal State",
										value: crmsOutages.summary?.thermal_state?.mw || 0
									},
									{
										name: "Hydro State",
										value: crmsOutages.summary?.hydro_state?.mw || 0
									},
									{
										name: "Thermal Central",
										value: crmsOutages.summary?.thermal_central?.mw || 0
									},
									{
										name: "Hydro Central",
										value: crmsOutages.summary?.hydro_central?.mw || 0
									}
								],
								outerRadius: "68%",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarGrid, { stroke: "#D5E3E8" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarAngleAxis, {
										dataKey: "name",
										tick: {
											fill: "#475569",
											fontSize: 9,
											fontWeight: 700
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarRadiusAxis, { tick: {
										fill: "#94A3B8",
										fontSize: 7
									} }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radar, {
										dataKey: "value",
										stroke: "#0E6686",
										fill: "#0E6686",
										fillOpacity: .72
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (value) => [`${formatMW(value)} MW`, "Outage"] })
								]
							})
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					elevation: 0,
					sx: {
						gridArea: "wbes",
						minHeight: 300,
						p: 1.4,
						borderRadius: "24px",
						border: "1px solid #D9E5EC",
						bgcolor: "#FFFFFF",
						boxShadow: "0 14px 36px rgba(8,50,71,.08)",
						"@keyframes compactSchedulePulse": { "50%": { boxShadow: "inset 0 0 0 2px #EF4444" } }
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center",
							gap: 1,
							mb: 1
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									color: "#083247",
									fontSize: 16,
									fontWeight: 950
								},
								children: "WBES State Schedule"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									mt: .2,
									color: "#718096",
									fontSize: 8.5
								},
								children: "Four blocks from current position · changes above 200 MW highlighted"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GradientButton, {
								onClick: () => setShowStateScheduleDetails(true),
								children: "All blocks / source"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								disabled: stateScheduleLoading,
								onClick: loadTodayStateSchedules,
								size: "small",
								sx: {
									bgcolor: "#E7F3F6",
									color: "#0E6686"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshRounded_default, { sx: { fontSize: 16 } })
							})
						]
					}), stateScheduleError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							p: 2,
							color: "#B91C1C",
							fontSize: 10
						},
						children: stateScheduleError
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: { overflowX: "auto" },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								minWidth: 520,
								display: "grid",
								gridTemplateColumns: "130px repeat(4,minmax(82px,1fr))",
								gap: .4
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {}),
								scheduleWindow.map((block) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										px: .6,
										py: .45,
										color: "#64748B",
										fontSize: 8,
										fontWeight: 900,
										textAlign: "center"
									},
									children: [
										"BLOCK ",
										block + 1,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										stateSchedules.rows?.[block]?.timestamp?.slice(11, 16) || "--:--"
									]
								}, block)),
								stateScheduleCards.map((state) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: { display: "contents" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											px: .75,
											py: .8,
											borderRadius: "9px",
											bgcolor: "#F8FAFC",
											color: "#334155",
											fontSize: 9,
											fontWeight: 900,
											overflow: "hidden",
											textOverflow: "ellipsis",
											whiteSpace: "nowrap"
										},
										children: state.label
									}), state.blocks.map((block, index) => {
										const hot = state.alert && block.isNext;
										const shade = [
											"#0E6686",
											"#3B91A7",
											"#6DB7C8",
											"#A9D7E1"
										][index];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												px: .6,
												py: .8,
												borderRadius: "9px",
												bgcolor: hot ? "#DC2626" : shade,
												color: "#FFFFFF",
												textAlign: "center",
												fontSize: 10,
												fontWeight: 950,
												animation: hot ? "compactSchedulePulse 1.4s infinite" : "none"
											},
											children: [
												block.value == null ? "—" : formatMW(block.value),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
													component: "span",
													sx: { fontSize: 7 },
													children: "MW"
												})
											]
										}, block.block);
									})]
								}, state.id))
							]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					elevation: 0,
					sx: {
						gridArea: "reconciliation",
						minHeight: {
							xs: 430,
							xl: 742
						},
						height: "100%",
						borderRadius: "24px",
						overflow: "hidden",
						border: `1px solid ${isgsScheduleCheck.report?.mismatch_count ? "#FECACA" : "#BBF7D0"}`,
						bgcolor: "#FFFFFF",
						boxShadow: "0 18px 44px rgba(8,50,71,.10)",
						display: "flex",
						flexDirection: "column"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								p: 1.5,
								color: "#FFFFFF",
								background: isgsScheduleCheck.report?.mismatch_count ? "linear-gradient(145deg,#7F1D1D,#DC2626)" : "linear-gradient(145deg,#064E3B,#059669)"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									gap: 1
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: { minWidth: 0 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 15,
											lineHeight: 1.15,
											fontWeight: 950
										},
										children: "ISGS Schedule Integrity"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											mt: .3,
											fontSize: 8.5,
											opacity: .84
										},
										children: "WBES ↔ RTG · current block"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										width: 38,
										height: 38,
										borderRadius: "13px",
										bgcolor: "rgba(255,255,255,.16)",
										display: "grid",
										placeItems: "center",
										flexShrink: 0
									},
									children: isgsScheduleCheck.report?.mismatch_count ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertTriangle, { size: 19 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 19 })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									mt: 1.4,
									display: "grid",
									gridTemplateColumns: "repeat(3,1fr)",
									gap: .55
								},
								children: [
									["Checked", isgsScheduleCheck.report?.total || 0],
									["Matched", isgsScheduleCheck.report?.matched || 0],
									["Flagged", isgsScheduleCheck.report?.mismatch_count || 0]
								].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										px: .65,
										py: .75,
										borderRadius: "11px",
										bgcolor: "rgba(255,255,255,.12)",
										border: "1px solid rgba(255,255,255,.13)"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 7.5,
											opacity: .78,
											fontWeight: 800
										},
										children: label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											mt: .1,
											fontSize: 17,
											lineHeight: 1,
											fontWeight: 950
										},
										children: value
									})]
								}, label))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								p: 1.2,
								borderBottom: "1px solid #E8EEF2"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										display: "flex",
										justifyContent: "space-between",
										alignItems: "center",
										mb: .8
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											display: "flex",
											alignItems: "center",
											gap: .5,
											color: "#475569"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 9,
												fontWeight: 900
											},
											children: [
												"Block ",
												isgsScheduleCheck.report?.block || "—",
												" · ",
												isgsScheduleCheck.report?.block_start || "—"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											px: .65,
											py: .25,
											borderRadius: "999px",
											bgcolor: "#EFF6FF",
											color: "#1D4ED8",
											fontSize: 7.5,
											fontWeight: 950
										},
										children: "> 1 MW"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									component: "select",
									"aria-label": "Schedule check frequency",
									value: isgsScheduleCheck.config?.interval_minutes ?? 15,
									onChange: changeISGSCheckInterval,
									sx: {
										width: "100%",
										height: 32,
										px: .8,
										borderRadius: "9px",
										border: "1px solid #CBD5E1",
										bgcolor: "#F8FAFC",
										color: "#334155",
										fontSize: 9.5,
										fontWeight: 850,
										outline: "none"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 15,
											children: "Auto-check every 15 min"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 30,
											children: "Auto-check every 30 min"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 0,
											children: "Manual checking only"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										mt: .65,
										display: "grid",
										gridTemplateColumns: "1fr 1fr",
										gap: .55
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GradientButton, {
										disabled: isgsScheduleCheckLoading,
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshRounded_default, {}),
										onClick: runISGSScheduleCheckNow,
										sx: {
											minHeight: 31,
											px: .6,
											fontSize: 8.5
										},
										children: isgsScheduleCheckLoading ? "Checking…" : "Check now"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										component: "button",
										type: "button",
										onClick: () => setShowISGSComparisonDialog(true),
										sx: {
											minHeight: 31,
											px: .6,
											borderRadius: "9px",
											border: "1px solid #0057B7",
											bgcolor: "#FFFFFF",
											color: "#0057B7",
											fontSize: 8.5,
											fontWeight: 950,
											cursor: "pointer",
											"&:hover": { bgcolor: "#EFF6FF" }
										},
										children: "View all"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										mt: .65,
										color: "#94A3B8",
										fontSize: 7.5,
										textAlign: "center"
									},
									children: isgsScheduleCheck.report?.checked_at ? `Last checked ${new Date(isgsScheduleCheck.report.checked_at).toLocaleString("en-IN")}` : "Not checked yet"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								px: 1.2,
								pt: 1,
								pb: .45,
								display: "flex",
								justifyContent: "space-between",
								alignItems: "center"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									color: "#334155",
									fontSize: 9.5,
									fontWeight: 950,
									letterSpacing: ".03em"
								},
								children: "ACTIVE FLAGS"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									color: "#94A3B8",
									fontSize: 7.5
								},
								children: "Mismatch only"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								px: 1.05,
								pb: 1.05,
								flex: 1,
								minHeight: 0,
								overflowY: "auto",
								scrollbarWidth: "thin"
							},
							children: [
								(isgsScheduleCheck.report?.mismatches || []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										mb: .7,
										p: .9,
										borderRadius: "13px",
										bgcolor: "#FFF7F7",
										border: "1px solid #FECACA",
										boxShadow: "0 5px 14px rgba(185,28,28,.05)"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												display: "flex",
												justifyContent: "space-between",
												alignItems: "flex-start",
												gap: .5
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: { minWidth: 0 },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													noWrap: true,
													sx: {
														color: "#111827",
														fontSize: 9.5,
														fontWeight: 950
													},
													children: row.plant_name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													noWrap: true,
													sx: {
														color: "#94A3B8",
														fontSize: 7.5
													},
													children: row.wbes_name || "WBES mapping missing"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
												width: 7,
												height: 7,
												mt: .35,
												borderRadius: "50%",
												bgcolor: "#EF4444",
												boxShadow: "0 0 0 4px #FEE2E2",
												flexShrink: 0
											} })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
											sx: {
												mt: .7,
												display: "grid",
												gridTemplateColumns: "repeat(3,1fr)",
												gap: .35
											},
											children: [
												["WBES", row.wbes_schedule_mw],
												["RTG", row.rtg_schedule_mw],
												["Δ MW", row.difference_mw]
											].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: {
													px: .45,
													py: .5,
													borderRadius: "8px",
													bgcolor: "#FFFFFF",
													border: "1px solid #FEE2E2"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														color: "#94A3B8",
														fontSize: 6.8,
														fontWeight: 850
													},
													children: label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													noWrap: true,
													sx: {
														color: label === "Δ MW" ? "#B42318" : "#334155",
														fontSize: 9,
														fontWeight: 950
													},
													children: value == null ? "—" : formatMW(value)
												})]
											}, label))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												mt: .55,
												color: "#B42318",
												fontSize: 7.5,
												lineHeight: 1.25,
												fontWeight: 800
											},
											children: row.remark
										})
									]
								}, `${row.plant_id}-${row.wbes_name}`)),
								isgsScheduleCheck.report && !(isgsScheduleCheck.report.mismatches || []).length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										height: "100%",
										minHeight: 180,
										display: "grid",
										placeItems: "center",
										textAlign: "center",
										color: "#067647"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 30 }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												mt: .6,
												fontSize: 11,
												fontWeight: 950
											},
											children: "All schedules aligned"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												mt: .25,
												color: "#64748B",
												fontSize: 8
											},
											children: "No difference above 1 MW."
										})
									] })
								}),
								!isgsScheduleCheck.report && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										py: 5,
										textAlign: "center",
										color: "#64748B",
										fontSize: 9
									},
									children: "Run the first schedule check."
								})
							]
						})
					]
				})
			]
		}),
		false,
		showHistoricalDownload && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			sx: {
				mb: 2.5,
				animation: "rtgDownloadOpen .24s ease-out",
				"@keyframes rtgDownloadOpen": {
					from: {
						opacity: 0,
						transform: "translateY(-8px)"
					},
					to: {
						opacity: 1,
						transform: "translateY(0)"
					}
				}
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RTGHistoricalDownload, {})
		}),
		showCrmsOutageDialog && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: showCrmsOutageDialog,
			onClose: () => setShowCrmsOutageDialog(false),
			maxWidth: "xl",
			fullWidth: true,
			PaperProps: { sx: {
				borderRadius: "24px",
				overflow: "hidden",
				background: "#F8FAFC"
			} },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
				sx: {
					px: 2.5,
					py: 1.7,
					color: "#FFFFFF",
					background: "linear-gradient(105deg,#08103A,#0057B7,#0F6FDB)",
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 20,
						fontWeight: 900
					},
					children: "Current-date CRMS Generator Outage"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					sx: {
						mt: .25,
						fontSize: 10.5,
						color: "rgba(255,255,255,.86)"
					},
					children: [
						"GENERATING_UNIT filter · ",
						crmsOutages.row_count || 0,
						" CRMS records · ",
						crmsOutages.cached ? "Last successful cached response" : "Live response"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					onClick: () => setShowCrmsOutageDialog(false),
					sx: {
						color: "#FFFFFF",
						bgcolor: "rgba(255,255,255,.12)"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloseRounded_default, {})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				sx: { p: 2.2 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						height: 310,
						mb: 2,
						borderRadius: "18px",
						border: "1px solid #D7E4F3",
						bgcolor: "#FFFFFF"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadarChart, {
							data: [
								{
									name: "Thermal State",
									value: crmsOutages.summary?.thermal_state?.mw || 0
								},
								{
									name: "Hydro State",
									value: crmsOutages.summary?.hydro_state?.mw || 0
								},
								{
									name: "Thermal Central",
									value: crmsOutages.summary?.thermal_central?.mw || 0
								},
								{
									name: "Hydro Central",
									value: crmsOutages.summary?.hydro_central?.mw || 0
								}
							],
							outerRadius: "72%",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarGrid, { stroke: "#CBD5E1" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarAngleAxis, {
									dataKey: "name",
									tick: {
										fill: "#334155",
										fontSize: 12,
										fontWeight: 700
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarRadiusAxis, { tick: {
									fill: "#64748B",
									fontSize: 9
								} }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radar, {
									name: "Outage capacity",
									dataKey: "value",
									stroke: "#0E6686",
									fill: "#0E6686",
									fillOpacity: .82
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (value) => [`${formatMW(value)} MW`, "Outage capacity"] })
							]
						})
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						display: "grid",
						gridTemplateColumns: {
							xs: "1fr",
							lg: "1fr 1fr"
						},
						gap: 1.4
					},
					children: [
						["thermal_state", "Thermal · State Sector"],
						["hydro_state", "Hydro · State Sector"],
						["thermal_central", "Thermal · Central Sector"],
						["hydro_central", "Hydro · Central Sector"]
					].map(([key, label]) => {
						const rows = crmsOutages.groups?.[key] || [];
						const total = crmsOutages.summary?.[key] || {};
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
							elevation: 0,
							sx: {
								overflow: "hidden",
								borderRadius: "15px",
								border: "1px solid #D7E4F3"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									px: 1.4,
									py: 1,
									bgcolor: "#EAF2FF",
									display: "flex",
									justifyContent: "space-between",
									alignItems: "center"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 13,
										fontWeight: 900,
										color: "#0057B7"
									},
									children: label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										fontSize: 11,
										fontWeight: 900,
										color: "#0F172A"
									},
									children: [
										formatMW(total.mw),
										" MW · ",
										total.units || 0,
										" units"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
								sx: { maxHeight: 260 },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									stickyHeader: true,
									size: "small",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: [
										["Unit / Station", "left"],
										["State", "left"],
										["Type", "left"],
										["MW", "right"],
										["Reason", "left"],
										["Expected Revival", "left"]
									].map(([heading, align]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align,
										sx: {
											py: .8,
											px: 1,
											fontSize: 9.5,
											whiteSpace: "nowrap"
										},
										children: heading
									}, heading)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										hover: true,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
												sx: {
													py: .75,
													px: 1,
													minWidth: 155
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 10,
														fontWeight: 850
													},
													children: row.unit_name || "-"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 8.5,
														color: "#64748B"
													},
													children: row.station_name || ""
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													py: .75,
													px: 1,
													fontSize: 9.5
												},
												children: row.state_name || "-"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													py: .75,
													px: 1,
													fontSize: 9.5
												},
												children: row.outage_type || "-"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												align: "right",
												sx: {
													py: .75,
													px: 1,
													fontSize: 10,
													fontWeight: 900,
													color: "#DC2626"
												},
												children: formatMW(row.capacity_mw)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													py: .75,
													px: 1,
													minWidth: 170,
													fontSize: 9.5
												},
												children: row.reason || "-"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													py: .75,
													px: 1,
													minWidth: 115,
													fontSize: 9.5
												},
												children: row.expected_revival || "-"
											})
										]
									}, `${row.unit_name}-${index}`)), !rows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										colSpan: 6,
										align: "center",
										sx: {
											py: 3,
											color: "#64748B",
											fontSize: 10.5
										},
										children: "No current outage in this category."
									}) })] })]
								})
							})]
						}, key);
					})
				})]
			})]
		}),
		showTransmissionOutageDialog && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: showTransmissionOutageDialog,
			onClose: () => setShowTransmissionOutageDialog(false),
			maxWidth: "xl",
			fullWidth: true,
			PaperProps: { sx: {
				borderRadius: "22px",
				overflow: "hidden",
				background: "#F8FAFC"
			} },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
				sx: {
					px: 2.5,
					py: 1.6,
					color: "#FFFFFF",
					background: "linear-gradient(105deg,#08103A,#0057B7,#0F6FDB)",
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					sx: {
						fontSize: 20,
						fontWeight: 900
					},
					children: [transmissionOutageType === "reactor" ? "Reactors (Line + Bus)" : "Transmission Line", " · Voltage Regulation"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					sx: {
						mt: .25,
						fontSize: 10.5,
						color: "rgba(255,255,255,.86)"
					},
					children: [
						crmsTransmissionOutages.type_summary?.[transmissionOutageType]?.total || 0,
						" elements · ",
						transmissionOutageType === "reactor" ? crmsTransmissionOutages.type_summary?.reactor?.over_90_days || 0 : crmsTransmissionOutages.type_summary?.line?.over_15_days || 0,
						" out for more than ",
						transmissionOutageType === "reactor" ? 90 : 15,
						" days"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					onClick: () => setShowTransmissionOutageDialog(false),
					sx: {
						color: "#FFFFFF",
						bgcolor: "rgba(255,255,255,.12)"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloseRounded_default, {})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				sx: { p: 2 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					sx: {
						mb: 1,
						color: "#64748B",
						fontSize: 10.5
					},
					children: [
						"Filter: ERLDC/NLDC Initiated - Voltage Regulation. Opening time is used as outage-since; elements exceeding ",
						transmissionOutageType === "reactor" ? 90 : 15,
						" days are placed first and highlighted."
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
					component: Paper,
					elevation: 0,
					sx: {
						maxHeight: 600,
						border: "1px solid #D7E4F3",
						borderRadius: "14px"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						stickyHeader: true,
						size: "small",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: [
							["Transmission element", "left"],
							["Owner", "left"],
							["State", "left"],
							["Outage since", "left"],
							["Days out", "right"],
							["Reason", "left"],
							["Expected revival", "left"]
						].map(([heading, align]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							align,
							sx: {
								py: 1,
								fontSize: 10,
								whiteSpace: "nowrap"
							},
							children: heading
						}, heading)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [(crmsTransmissionOutages.rows || []).filter((row) => transmissionOutageType === "reactor" ? ["line_reactor", "bus_reactor"].includes(row.element_type) : row.element_type === "line").map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							hover: true,
							sx: {
								bgcolor: row.over_age_threshold ? "#FFF1F2" : "#FFFFFF",
								"& td:first-of-type": { borderLeft: row.over_age_threshold ? "4px solid #DC2626" : "4px solid transparent" }
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
									sx: {
										py: .9,
										minWidth: 240
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 11,
											fontWeight: 900,
											color: row.over_age_threshold ? "#B91C1C" : "#0F172A"
										},
										children: row.line_name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 8.5,
											color: "#64748B"
										},
										children: row.entity_name
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: {
										py: .9,
										fontSize: 10
									},
									children: row.owner || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: {
										py: .9,
										fontSize: 10
									},
									children: row.state_name || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: {
										py: .9,
										fontSize: 10,
										whiteSpace: "nowrap"
									},
									children: row.outage_at ? new Date(row.outage_at).toLocaleString("en-IN") : [row.outage_date, row.outage_time].filter(Boolean).join(" ") || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "right",
									sx: {
										py: .9,
										fontSize: 11,
										fontWeight: 950,
										color: row.over_age_threshold ? "#DC2626" : "#0F172A"
									},
									children: row.days_out
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: {
										py: .9,
										minWidth: 220,
										fontSize: 10
									},
									children: row.reason || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: {
										py: .9,
										minWidth: 130,
										fontSize: 10
									},
									children: row.expected_revival || "-"
								})
							]
						}, `${row.line_name}-${index}`)), !(crmsTransmissionOutages.rows || []).some((row) => transmissionOutageType === "reactor" ? ["line_reactor", "bus_reactor"].includes(row.element_type) : row.element_type === "line") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							colSpan: 7,
							align: "center",
							sx: {
								py: 6,
								color: "#64748B",
								fontWeight: 700
							},
							children: "No selected transmission element is currently under voltage-regulation outage."
						}) })] })]
					})
				})]
			})]
		}),
		showOutageDialog && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: showOutageDialog,
			onClose: () => setShowOutageDialog(false),
			maxWidth: "lg",
			fullWidth: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
				sx: {
					fontWeight: 800,
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center"
				},
				children: ["Outage Breakdown", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					onClick: () => setShowOutageDialog(false),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloseRounded_default, {})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					mb: 2,
					fontWeight: 700
				},
				children: "Category Wise Outage Summary"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Plant Name" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Unit Name" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Outage MW" })
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: selectedPlants.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.station_name || row.station || row.plant_name || "-" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.unit_name || row.unit || "-" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row[selectedCategory] })
			] }, index)) })] })] })]
		}),
		showOutageCategoryDialog && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: showOutageCategoryDialog,
			onClose: () => setShowOutageCategoryDialog(false),
			maxWidth: "xs",
			fullWidth: true,
			PaperProps: { sx: {
				borderRadius: "30px",
				overflow: "hidden",
				background: "linear-gradient(180deg,#FFFFFF 0%,#F8FAFC 100%)",
				boxShadow: "0 28px 70px rgba(15,23,42,0.22)"
			} },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
				sx: {
					px: 3,
					pt: 3,
					pb: 1,
					display: "flex",
					alignItems: "flex-start",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 20,
						fontWeight: 950,
						color: "#0F172A"
					},
					children: "Outage Category Breakdown"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: .5,
						fontSize: 12,
						fontWeight: 750,
						color: "#64748B"
					},
					children: "Current filtered snapshot"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					onClick: () => setShowOutageCategoryDialog(false),
					sx: {
						width: 36,
						height: 36,
						background: "#F1F5F9",
						"&:hover": { background: "#E2E8F0" }
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloseRounded_default, {})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				sx: {
					px: 3,
					pb: 3
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						position: "relative",
						height: 260,
						mt: 1
					},
					children: outageCategoryRows.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
							data: outageCategoryRows,
							dataKey: "value",
							innerRadius: 72,
							outerRadius: 104,
							paddingAngle: 4,
							cornerRadius: 10,
							children: outageCategoryRows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: row.color }, `${row.name}-${index}`))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							formatter: (value) => `${formatMW(value)} MW`,
							contentStyle: {
								borderRadius: 14,
								border: "1px solid #E2E8F0",
								boxShadow: "0 16px 36px rgba(15,23,42,0.14)",
								fontSize: 12
							}
						})] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							position: "absolute",
							inset: 0,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							pointerEvents: "none"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								width: 96,
								height: 96,
								borderRadius: "50%",
								background: "#fff",
								boxShadow: "inset 0 0 0 1px #EEF2F7",
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
								justifyContent: "center"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11,
									fontWeight: 850,
									color: "#64748B",
									textTransform: "uppercase"
								},
								children: "Total"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									mt: .3,
									fontSize: 20,
									fontWeight: 950,
									color: "#0F172A"
								},
								children: formatMW(outage)
							})]
						})
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							height: "100%",
							borderRadius: "22px",
							background: "#F8FAFC",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							color: "#64748B",
							fontWeight: 850,
							textAlign: "center",
							px: 2
						},
						children: "No outage category data found."
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						mt: 2,
						display: "grid",
						gridTemplateColumns: "1fr 1fr",
						gap: 1.2
					},
					children: outageCategoryRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							display: "flex",
							alignItems: "center",
							gap: 1,
							minWidth: 0
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
								width: 10,
								height: 10,
								borderRadius: "50%",
								background: row.color,
								flexShrink: 0
							} }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 12,
									fontWeight: 850,
									color: "#475569",
									overflow: "hidden",
									textOverflow: "ellipsis",
									whiteSpace: "nowrap"
								},
								children: row.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									ml: "auto",
									fontSize: 12,
									fontWeight: 950,
									color: "#0F172A"
								},
								children: formatMW(row.value)
							})
						]
					}, row.name))
				})]
			})]
		}),
		showOutageSummaryDialog && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: showOutageSummaryDialog,
			onClose: () => setShowOutageSummaryDialog(false),
			maxWidth: "lg",
			fullWidth: true,
			PaperProps: { sx: {
				borderRadius: "28px",
				overflow: "hidden",
				background: "linear-gradient(180deg,#FFFFFF 0%,#F8FAFC 100%)"
			} },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
				sx: {
					px: 3,
					py: 2.5,
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					borderBottom: "1px solid #E5E7EB"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 22,
						fontWeight: 900,
						color: "#111827"
					},
					children: "Outage Capacity"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					sx: {
						mt: .4,
						fontSize: 13,
						fontWeight: 600,
						color: "#6B7280"
					},
					children: [
						outageSummaryRows.length,
						" plants | ",
						formatMW(outage),
						" MW"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					onClick: () => setShowOutageSummaryDialog(false),
					sx: {
						background: "#F3F4F6",
						"&:hover": { background: "#E5E7EB" }
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloseRounded_default, {})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
				sx: { p: 0 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
					component: Paper,
					elevation: 0,
					sx: {
						maxHeight: 560,
						background: "transparent"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						stickyHeader: true,
						size: "small",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: outageSummaryColumns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							align: column.align || "right",
							sx: {
								py: 1.4,
								fontSize: 12,
								fontWeight: 900,
								color: "#475569",
								background: "#F8FAFC",
								borderBottom: "1px solid #E2E8F0",
								whiteSpace: "nowrap"
							},
							children: column.label
						}, column.key)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [outageSummaryRows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, {
							hover: true,
							sx: { "&:last-child td": { borderBottom: 0 } },
							children: outageSummaryColumns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: column.align || "right",
								sx: {
									py: 1.35,
									fontSize: 13,
									fontWeight: column.key === "plant" ? 800 : 700,
									color: column.key === "total" ? "#B91C1C" : "#1F2937",
									borderBottom: "1px solid #EEF2F7",
									whiteSpace: "nowrap"
								},
								children: column.key === "plant" ? row[column.key] : formatMW(row[column.key])
							}, column.key))
						}, `${row.plant}-${index}`)), outageSummaryRows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							colSpan: outageSummaryColumns.length,
							align: "center",
							sx: {
								py: 6,
								color: "#64748B",
								fontWeight: 700
							},
							children: "No outage plants found for the current filter."
						}) })] })]
					})
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: showStateScheduleDetails,
			onClose: () => setShowStateScheduleDetails(false),
			maxWidth: "xl",
			fullWidth: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: [
				"All state schedules ? ",
				stateSchedules.rows?.[0]?.timestamp?.slice(0, 10),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					onClick: () => setShowStateScheduleDetails(false),
					sx: { float: "right" },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloseRounded_default, {})
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 12,
						mb: 1
					},
					children: stateSchedules.source_path
				}),
				(stateSchedules.diagnostics || []).map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					color: "error",
					children: item.message
				}, index)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
					sx: { maxHeight: "50vh" },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						stickyHeader: true,
						size: "small",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Block" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Time (IST)" }),
							stateSchedules.generators.map((state) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
								state.label,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								state.id,
								" (MW)"
							] }, state.id))
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: stateSchedules.rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: index + 1 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.timestamp.slice(11, 16) }),
							stateSchedules.generators.map((state) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row[state.id] == null ? "?" : formatMW(row[state.id]) }, state.id))
						] }, row.timestamp)) })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					component: "details",
					sx: { mt: 2 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "API response portion used for this table" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						component: "pre",
						sx: {
							fontSize: 11,
							maxHeight: 300,
							overflow: "auto",
							whiteSpace: "pre-wrap"
						},
						children: JSON.stringify(stateSchedules.source_details, null, 2)
					})]
				})
			] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: Boolean(scheduleSourceDetails),
			onClose: () => setScheduleSourceDetails(null),
			maxWidth: "md",
			fullWidth: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Comparison source", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
				onClick: () => setScheduleSourceDetails(null),
				sx: { float: "right" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloseRounded_default, {})
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				component: "pre",
				sx: {
					fontSize: 12,
					whiteSpace: "pre-wrap"
				},
				children: JSON.stringify(scheduleSourceDetails, null, 2)
			}) })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: showISGSComparisonDialog,
			onClose: () => setShowISGSComparisonDialog(false),
			maxWidth: "lg",
			fullWidth: true,
			PaperProps: { sx: {
				borderRadius: "24px",
				overflow: "hidden"
			} },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
				sx: {
					px: 2.5,
					py: 1.6,
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					borderBottom: "1px solid #E2E8F0"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						color: "#083247",
						fontSize: 18,
						fontWeight: 950
					},
					children: "All ISGS Schedule Comparisons"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					sx: {
						color: "#64748B",
						fontSize: 10
					},
					children: [
						"WBES generator injection is sign-normalised before comparison · flagged only when difference is more than ",
						isgsScheduleCheck.report?.tolerance_mw ?? isgsScheduleCheck.config?.tolerance_mw ?? 1,
						" MW"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					onClick: () => setShowISGSComparisonDialog(false),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloseRounded_default, {})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
				sx: { p: 0 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
					sx: { maxHeight: "70vh" },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						stickyHeader: true,
						size: "small",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: [
							"ISGS",
							"RTG plant ID",
							"WBES name",
							"Block",
							"WBES (MW)",
							"RTG (MW)",
							"Difference (MW)",
							"Status / remark"
						].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: {
								bgcolor: "#EAF2FF !important",
								color: "#0057B7",
								fontSize: 10.5,
								fontWeight: 950,
								whiteSpace: "nowrap"
							},
							children: label
						}, label)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: (isgsScheduleCheck.report?.rows || []).map((row) => {
							const issue = row.status !== "MATCHED";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
								sx: { bgcolor: issue ? "#FFF1F2" : "#F0FDF4" },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
										sx: {
											fontSize: 10.5,
											fontWeight: 900
										},
										children: [row.plant_name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												color: "#64748B",
												fontSize: 8
											},
											children: row.stage_name ? `Stage ${row.stage_name}` : ""
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontSize: 10 },
										children: row.plant_id || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontSize: 10 },
										children: row.wbes_name || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
										sx: { fontSize: 10 },
										children: [
											isgsScheduleCheck.report?.block,
											" (",
											isgsScheduleCheck.report?.block_start,
											")"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontSize: 10 },
										children: row.wbes_schedule_mw == null ? "—" : formatMW(row.wbes_schedule_mw)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontSize: 10 },
										children: row.rtg_schedule_mw == null ? "—" : formatMW(row.rtg_schedule_mw)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											color: issue ? "#B42318" : "#067647",
											fontSize: 10,
											fontWeight: 900
										},
										children: row.difference_mw == null ? "—" : formatMW(row.difference_mw)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: row.status.replaceAll("_", " "),
											sx: {
												mr: .6,
												bgcolor: issue ? "#FEE2E2" : "#DCFCE7",
												color: issue ? "#B42318" : "#067647",
												fontSize: 8,
												fontWeight: 950
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											component: "span",
											sx: {
												fontSize: 9,
												color: issue ? "#B42318" : "#475569"
											},
											children: row.remark
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
											component: "button",
											onClick: () => setScheduleSourceDetails({
												plant: row.plant_name,
												date: isgsScheduleCheck.report?.date,
												block: isgsScheduleCheck.report?.block,
												raw_wbes_mw: row.wbes_raw_schedule_mw,
												...row.source_details
											}),
											children: "Inspect source"
										})
									] })
								]
							}, `${row.plant_id}-${row.wbes_name}`);
						}) })]
					})
				})
			})]
		}),
		showUnreqDialog && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: showUnreqDialog,
			onClose: () => setShowUnreqDialog(false),
			maxWidth: "lg",
			fullWidth: true,
			PaperProps: { sx: {
				borderRadius: "28px",
				overflow: "hidden",
				background: "linear-gradient(180deg,#FFFFFF 0%,#F8FAFC 100%)"
			} },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
				sx: {
					px: 3,
					py: 2.5,
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					borderBottom: "1px solid #E5E7EB"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 22,
						fontWeight: 900,
						color: "#111827"
					},
					children: "UnRequisition Power"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					sx: {
						mt: .4,
						fontSize: 13,
						fontWeight: 600,
						color: "#6B7280"
					},
					children: [
						unreqRows.length,
						" plants | ",
						formatMW(totalRequisition),
						" MW"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					onClick: () => setShowUnreqDialog(false),
					sx: {
						background: "#F3F4F6",
						"&:hover": { background: "#E5E7EB" }
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloseRounded_default, {})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
				sx: { p: 0 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
					component: Paper,
					elevation: 0,
					sx: {
						maxHeight: 560,
						background: "transparent"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						stickyHeader: true,
						size: "small",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: unreqColumns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							align: column.align || "right",
							sx: {
								py: 1.4,
								fontSize: 12,
								fontWeight: 900,
								color: "#475569",
								background: "#F8FAFC",
								borderBottom: "1px solid #E2E8F0",
								whiteSpace: "nowrap"
							},
							children: column.label
						}, column.key)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [unreqRows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, {
							hover: true,
							sx: { "&:last-child td": { borderBottom: 0 } },
							children: unreqColumns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: column.align || "right",
								sx: {
									py: 1.35,
									fontSize: 13,
									fontWeight: column.key === "plant" ? 800 : 700,
									color: column.key === "unreqPower" ? "#B45309" : "#1F2937",
									borderBottom: "1px solid #EEF2F7",
									whiteSpace: "nowrap"
								},
								children: column.key === "plant" ? row[column.key] : formatMW(row[column.key])
							}, column.key))
						}, `${row.plant}-${index}`)), unreqRows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							colSpan: unreqColumns.length,
							align: "center",
							sx: {
								py: 6,
								color: "#64748B",
								fontWeight: 700
							},
							children: "No plants found for the current filter."
						}) })] })]
					})
				})
			})]
		})
	] });
}
export { RTGDashboard as default };
