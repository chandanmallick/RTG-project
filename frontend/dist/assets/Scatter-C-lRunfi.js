import { Fn as clsx, Jn as __toESM, Un as require_react } from "./index-Deu2YKSe.js";
import { Cn as Curve, Dt as selectAxisWithScale, F as Shape, Fn as useViewBox, G as LabelListFromLabelProp, I as findAllByType, Kn as getCateCoordinateOfLine, Lt as selectTicksOfGraphicalItem, M as SetLegendPayload, Mr as svgPropertiesNoEvents, Nr as svgPropertiesNoEventsFromUnknown, Or as Layer, P as SetTooltipEntrySettings, Rn as useIsPanorama, Rt as selectUnfilteredCartesianItems, Sn as JavascriptAnimate, St as implicitZAxis, U as CartesianLabelListContextProvider, Vn as DATA_ITEM_GRAPHICAL_ITEM_ID_ATTRIBUTE_NAME, Wt as selectZAxisWithScale, Xn as getTooltipNameProp, Zn as getValueByDataKey, at as selectActiveTooltipIndex, br as isNullish, d as GraphicalItemClipPath, dr as resolveDefaultProps, f as useNeedsClip, gn as selectChartDataWithIndexesIfNotInPanoramaPosition4, gr as getLinearRegression, hr as Symbols, ir as createSelector, j as RegisterGraphicalItemId, k as SetCartesianGraphicalItem, mr as isNonEmptyArray, on as DefaultZIndexes, or as useAppSelector, pr as adaptEventsOfChild, tt as ZIndexLayer, vr as interpolate, wn as propsAreEqual, xn as useAnimationId } from "./CartesianChart-uV0Y__RL.js";
import { i as Cell, n as useMouseEnterItemDispatch, r as useMouseLeaveItemDispatch, t as useMouseClickItemDispatch } from "./tooltipContext-D7ak57jE.js";
import { n as SetErrorBarContext } from "./YAxis-Ba2J415H.js";
// node_modules/recharts/es6/util/ScatterUtils.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var _excluded$1 = ["option", "isActive"];
function _extends$1() {
	return _extends$1 = Object.assign ? Object.assign.bind() : function(n) {
		for (var e = 1; e < arguments.length; e++) {
			var t = arguments[e];
			for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
		}
		return n;
	}, _extends$1.apply(null, arguments);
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
function ScatterSymbol(_ref) {
	var { option, isActive } = _ref, props = _objectWithoutProperties$1(_ref, _excluded$1);
	if (typeof option === "string") return /*#__PURE__*/ import_react.createElement(Shape, _extends$1({
		option: /*#__PURE__*/ import_react.createElement(Symbols, _extends$1({ type: option }, props)),
		isActive,
		shapeType: "symbols"
	}, props));
	return /*#__PURE__*/ import_react.createElement(Shape, _extends$1({
		option,
		isActive,
		shapeType: "symbols"
	}, props));
}
// node_modules/recharts/es6/state/selectors/scatterSelectors.js
var selectXAxisWithScale = (state, xAxisId, _yAxisId, _zAxisId, _id, _cells, isPanorama) => selectAxisWithScale(state, "xAxis", xAxisId, isPanorama);
var selectXAxisTicks = (state, xAxisId, _yAxisId, _zAxisId, _id, _cells, isPanorama) => selectTicksOfGraphicalItem(state, "xAxis", xAxisId, isPanorama);
var selectYAxisWithScale = (state, _xAxisId, yAxisId, _zAxisId, _id, _cells, isPanorama) => selectAxisWithScale(state, "yAxis", yAxisId, isPanorama);
var selectYAxisTicks = (state, _xAxisId, yAxisId, _zAxisId, _id, _cells, isPanorama) => selectTicksOfGraphicalItem(state, "yAxis", yAxisId, isPanorama);
var selectZAxis = (state, _xAxisId, _yAxisId, zAxisId) => selectZAxisWithScale(state, "zAxis", zAxisId, false);
var pickScatterId = (_state, _xAxisId, _yAxisId, _zAxisId, id) => id;
var pickCells = (_state, _xAxisId, _yAxisId, _zAxisId, _id, cells) => cells;
var scatterChartDataSelector = (state, _xAxisId, _yAxisId, _zAxisId, _id, _cells, isPanorama) => selectChartDataWithIndexesIfNotInPanoramaPosition4(state, void 0, void 0, isPanorama);
var selectSynchronisedScatterSettings = createSelector([selectUnfilteredCartesianItems, pickScatterId], (graphicalItems, id) => {
	return graphicalItems.filter((item) => item.type === "scatter").find((item) => item.id === id);
});
var selectScatterPoints = createSelector([
	scatterChartDataSelector,
	selectXAxisWithScale,
	selectXAxisTicks,
	selectYAxisWithScale,
	selectYAxisTicks,
	selectZAxis,
	selectSynchronisedScatterSettings,
	pickCells
], (_ref, xAxis, xAxisTicks, yAxis, yAxisTicks, zAxis, scatterSettings, cells) => {
	var { chartData, dataStartIndex, dataEndIndex } = _ref;
	if (scatterSettings == null) return;
	var displayedData;
	if ((scatterSettings === null || scatterSettings === void 0 ? void 0 : scatterSettings.data) != null && scatterSettings.data.length > 0) displayedData = scatterSettings.data;
	else displayedData = chartData === null || chartData === void 0 ? void 0 : chartData.slice(dataStartIndex, dataEndIndex + 1);
	if (displayedData == null || xAxis == null || yAxis == null || xAxisTicks == null || yAxisTicks == null || (xAxisTicks === null || xAxisTicks === void 0 ? void 0 : xAxisTicks.length) === 0 || (yAxisTicks === null || yAxisTicks === void 0 ? void 0 : yAxisTicks.length) === 0) return;
	return computeScatterPoints({
		displayedData,
		xAxis,
		yAxis,
		zAxis,
		scatterSettings,
		xAxisTicks,
		yAxisTicks,
		cells
	});
});
// node_modules/recharts/es6/cartesian/Scatter.js
var _excluded = ["id"];
var _excluded2 = [
	"onMouseEnter",
	"onClick",
	"onMouseLeave"
];
var _excluded3 = [
	"animationBegin",
	"animationDuration",
	"animationEasing",
	"hide",
	"isAnimationActive",
	"legendType",
	"lineJointType",
	"lineType",
	"shape",
	"xAxisId",
	"yAxisId",
	"zAxisId"
];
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
function _extends() {
	return _extends = Object.assign ? Object.assign.bind() : function(n) {
		for (var e = 1; e < arguments.length; e++) {
			var t = arguments[e];
			for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
		}
		return n;
	}, _extends.apply(null, arguments);
}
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
/**
* Scatter coordinates are nullable because sometimes the point value is out of the domain,
* and we can't compute a valid coordinate for it.
*
* Scatter -> Symbol ignores points with null cx or cy so those won't render if using the default shapes.
* However: the points are exposed via various props and can be used in custom shapes so we keep them around.
*/
/**
* Internal props, combination of external props + defaultProps + private Recharts state
*/
/**
* External props, intended for end users to fill in
*/
/**
* Because of naming conflict, we are forced to ignore certain (valid) SVG attributes.
*/
var computeLegendPayloadFromScatterProps = (props) => {
	var { dataKey, name, fill, legendType, hide } = props;
	return [{
		inactive: hide,
		dataKey,
		type: legendType,
		color: fill,
		value: getTooltipNameProp(name, dataKey),
		payload: props
	}];
};
var SetScatterTooltipEntrySettings = /*#__PURE__*/ import_react.memo((_ref) => {
	var { dataKey, points, stroke, strokeWidth, fill, name, hide, tooltipType, id } = _ref;
	var tooltipEntrySettings = {
		dataDefinedOnItem: points === null || points === void 0 ? void 0 : points.map((p) => p.tooltipPayload),
		getPosition: (index) => {
			var _points$Number;
			return points === null || points === void 0 || (_points$Number = points[Number(index)]) === null || _points$Number === void 0 ? void 0 : _points$Number.tooltipPosition;
		},
		settings: {
			stroke,
			strokeWidth,
			fill,
			nameKey: void 0,
			dataKey,
			name: getTooltipNameProp(name, dataKey),
			hide,
			type: tooltipType,
			color: fill,
			unit: "",
			graphicalItemId: id
		}
	};
	return /*#__PURE__*/ import_react.createElement(SetTooltipEntrySettings, { tooltipEntrySettings });
});
function ScatterLine(_ref2) {
	var { points, props } = _ref2;
	var { line, lineType, lineJointType } = props;
	if (!line) return null;
	var scatterProps = svgPropertiesNoEvents(props);
	var customLineProps = svgPropertiesNoEventsFromUnknown(line);
	var linePoints, lineItem;
	if (lineType === "joint") linePoints = points.map((entry) => {
		var _entry$cx, _entry$cy;
		return {
			x: (_entry$cx = entry.cx) !== null && _entry$cx !== void 0 ? _entry$cx : null,
			y: (_entry$cy = entry.cy) !== null && _entry$cy !== void 0 ? _entry$cy : null
		};
	});
	else if (lineType === "fitting") {
		var { xmin, xmax, a, b } = getLinearRegression(points);
		var linearExp = (x) => a * x + b;
		linePoints = [{
			x: xmin,
			y: linearExp(xmin)
		}, {
			x: xmax,
			y: linearExp(xmax)
		}];
	}
	var lineProps = _objectSpread(_objectSpread(_objectSpread({}, scatterProps), {}, {
		fill: "none",
		stroke: scatterProps && scatterProps.fill
	}, customLineProps), {}, { points: linePoints });
	if (/*#__PURE__*/ import_react.isValidElement(line)) lineItem = /*#__PURE__*/ import_react.cloneElement(line, lineProps);
	else if (typeof line === "function") lineItem = line(lineProps);
	else lineItem = /*#__PURE__*/ import_react.createElement(Curve, _extends({}, lineProps, { type: lineJointType }));
	return /*#__PURE__*/ import_react.createElement(Layer, {
		className: "recharts-scatter-line",
		key: "recharts-scatter-line"
	}, lineItem);
}
function ScatterLabelListProvider(_ref3) {
	var { showLabels, points, children } = _ref3;
	var chartViewBox = useViewBox();
	var labelListEntries = (0, import_react.useMemo)(() => {
		return points === null || points === void 0 ? void 0 : points.map((point) => {
			var _point$x, _point$y;
			var viewBox = {
				x: (_point$x = point.x) !== null && _point$x !== void 0 ? _point$x : 0,
				y: (_point$y = point.y) !== null && _point$y !== void 0 ? _point$y : 0,
				width: point.width,
				height: point.height,
				lowerWidth: point.width,
				upperWidth: point.width
			};
			return _objectSpread(_objectSpread({}, viewBox), {}, {
				value: void 0,
				payload: point.payload,
				viewBox,
				parentViewBox: chartViewBox,
				fill: void 0
			});
		});
	}, [chartViewBox, points]);
	return /*#__PURE__*/ import_react.createElement(CartesianLabelListContextProvider, { value: showLabels ? labelListEntries : void 0 }, children);
}
function ScatterSymbols(props) {
	var { points, allOtherScatterProps } = props;
	var { shape, activeShape, dataKey } = allOtherScatterProps;
	var { id } = allOtherScatterProps, allOtherPropsWithoutId = _objectWithoutProperties(allOtherScatterProps, _excluded);
	var activeIndex = useAppSelector(selectActiveTooltipIndex);
	var { onMouseEnter: onMouseEnterFromProps, onClick: onItemClickFromProps, onMouseLeave: onMouseLeaveFromProps } = allOtherScatterProps, restOfAllOtherProps = _objectWithoutProperties(allOtherScatterProps, _excluded2);
	var onMouseEnterFromContext = useMouseEnterItemDispatch(onMouseEnterFromProps, dataKey, id);
	var onMouseLeaveFromContext = useMouseLeaveItemDispatch(onMouseLeaveFromProps);
	var onClickFromContext = useMouseClickItemDispatch(onItemClickFromProps, dataKey, id);
	if (!isNonEmptyArray(points)) return null;
	var baseProps = svgPropertiesNoEvents(allOtherPropsWithoutId);
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement(ScatterLine, {
		points,
		props: allOtherPropsWithoutId
	}), points.map((entry, i) => {
		var hasActiveShape = activeShape != null && activeShape !== false;
		var isActive = hasActiveShape && activeIndex === String(i);
		var option = hasActiveShape && isActive ? activeShape : shape;
		var symbolProps = _objectSpread(_objectSpread(_objectSpread({}, baseProps), entry), {}, {
			index: i,
			[DATA_ITEM_GRAPHICAL_ITEM_ID_ATTRIBUTE_NAME]: String(id)
		});
		return /*#__PURE__*/ import_react.createElement(ZIndexLayer, {
			key: "symbol-".concat(entry === null || entry === void 0 ? void 0 : entry.cx, "-").concat(entry === null || entry === void 0 ? void 0 : entry.cy, "-").concat(entry === null || entry === void 0 ? void 0 : entry.size, "-").concat(i),
			zIndex: isActive ? DefaultZIndexes.activeDot : void 0
		}, /*#__PURE__*/ import_react.createElement(Layer, _extends({ className: "recharts-scatter-symbol" }, adaptEventsOfChild(restOfAllOtherProps, entry, i), {
			onMouseEnter: onMouseEnterFromContext(entry, i),
			onMouseLeave: onMouseLeaveFromContext(entry, i),
			onClick: onClickFromContext(entry, i)
		}), /*#__PURE__*/ import_react.createElement(ScatterSymbol, _extends({
			option,
			isActive
		}, symbolProps))));
	}));
}
function SymbolsWithAnimation(_ref4) {
	var { previousPointsRef, props } = _ref4;
	var { points, isAnimationActive, animationBegin, animationDuration, animationEasing } = props;
	var prevPoints = previousPointsRef.current;
	var animationId = useAnimationId(props, "recharts-scatter-");
	var [isAnimating, setIsAnimating] = (0, import_react.useState)(false);
	var handleAnimationEnd = (0, import_react.useCallback)(() => {
		setIsAnimating(false);
	}, []);
	var handleAnimationStart = (0, import_react.useCallback)(() => {
		setIsAnimating(true);
	}, []);
	var showLabels = !isAnimating;
	return /*#__PURE__*/ import_react.createElement(ScatterLabelListProvider, {
		showLabels,
		points
	}, props.children, /*#__PURE__*/ import_react.createElement(JavascriptAnimate, {
		animationId,
		begin: animationBegin,
		duration: animationDuration,
		isActive: isAnimationActive,
		easing: animationEasing,
		onAnimationEnd: handleAnimationEnd,
		onAnimationStart: handleAnimationStart,
		key: animationId
	}, (t) => {
		var stepData = t === 1 ? points : points === null || points === void 0 ? void 0 : points.map((entry, index) => {
			var prev = prevPoints && prevPoints[index];
			if (prev) return _objectSpread(_objectSpread({}, entry), {}, {
				cx: entry.cx == null ? void 0 : interpolate(prev.cx, entry.cx, t),
				cy: entry.cy == null ? void 0 : interpolate(prev.cy, entry.cy, t),
				size: interpolate(prev.size, entry.size, t)
			});
			return _objectSpread(_objectSpread({}, entry), {}, { size: interpolate(0, entry.size, t) });
		});
		if (t > 0) previousPointsRef.current = stepData;
		return /*#__PURE__*/ import_react.createElement(Layer, null, /*#__PURE__*/ import_react.createElement(ScatterSymbols, {
			points: stepData,
			allOtherScatterProps: props,
			showLabels
		}));
	}), /*#__PURE__*/ import_react.createElement(LabelListFromLabelProp, { label: props.label }));
}
function computeScatterPoints(_ref5) {
	var { displayedData, xAxis, yAxis, zAxis, scatterSettings, xAxisTicks, yAxisTicks, cells } = _ref5;
	var xAxisDataKey = isNullish(xAxis.dataKey) ? scatterSettings.dataKey : xAxis.dataKey;
	var yAxisDataKey = isNullish(yAxis.dataKey) ? scatterSettings.dataKey : yAxis.dataKey;
	var zAxisDataKey = zAxis && zAxis.dataKey;
	var defaultRangeZ = zAxis ? zAxis.range : implicitZAxis.range;
	var defaultZ = defaultRangeZ && defaultRangeZ[0];
	var xBandSize = xAxis.scale.bandwidth ? xAxis.scale.bandwidth() : 0;
	var yBandSize = yAxis.scale.bandwidth ? yAxis.scale.bandwidth() : 0;
	return displayedData.map((entry, index) => {
		var x = getValueByDataKey(entry, xAxisDataKey);
		var y = getValueByDataKey(entry, yAxisDataKey);
		var z = !isNullish(zAxisDataKey) && getValueByDataKey(entry, zAxisDataKey) || "-";
		var tooltipPayload = [{
			name: isNullish(xAxis.dataKey) ? scatterSettings.name : xAxis.name || String(xAxis.dataKey),
			unit: xAxis.unit || "",
			value: x,
			payload: entry,
			dataKey: xAxisDataKey,
			type: scatterSettings.tooltipType,
			graphicalItemId: scatterSettings.id
		}, {
			name: isNullish(yAxis.dataKey) ? scatterSettings.name : yAxis.name || String(yAxis.dataKey),
			unit: yAxis.unit || "",
			value: y,
			payload: entry,
			dataKey: yAxisDataKey,
			type: scatterSettings.tooltipType,
			graphicalItemId: scatterSettings.id
		}];
		if (z !== "-" && zAxis != null) tooltipPayload.push({
			name: zAxis.name || zAxis.dataKey,
			unit: zAxis.unit || "",
			value: z,
			payload: entry,
			dataKey: zAxisDataKey,
			type: scatterSettings.tooltipType,
			graphicalItemId: scatterSettings.id
		});
		var cx = getCateCoordinateOfLine({
			axis: xAxis,
			ticks: xAxisTicks,
			bandSize: xBandSize,
			entry,
			index,
			dataKey: xAxisDataKey
		});
		var cy = getCateCoordinateOfLine({
			axis: yAxis,
			ticks: yAxisTicks,
			bandSize: yBandSize,
			entry,
			index,
			dataKey: yAxisDataKey
		});
		var size = z !== "-" && zAxis != null ? zAxis.scale.map(z) : defaultZ;
		var radius = size == null ? 0 : Math.sqrt(Math.max(size, 0) / Math.PI);
		return _objectSpread(_objectSpread({}, entry), {}, {
			cx,
			cy,
			x: cx == null ? void 0 : cx - radius,
			y: cy == null ? void 0 : cy - radius,
			width: 2 * radius,
			height: 2 * radius,
			size,
			node: {
				x,
				y,
				z
			},
			tooltipPayload,
			tooltipPosition: {
				x: cx,
				y: cy
			},
			payload: entry
		}, cells && cells[index] && cells[index].props);
	});
}
var errorBarDataPointFormatter = (dataPoint, dataKey, direction) => {
	return {
		x: dataPoint.cx,
		y: dataPoint.cy,
		value: direction === "x" ? Number(dataPoint.node.x) : Number(dataPoint.node.y),
		errorVal: getValueByDataKey(dataPoint, dataKey)
	};
};
function ScatterWithId(props) {
	var { hide, points, className, needClip, xAxisId, yAxisId, id } = props;
	var previousPointsRef = (0, import_react.useRef)(null);
	if (hide) return null;
	var layerClass = clsx("recharts-scatter", className);
	var clipPathId = id;
	return /*#__PURE__*/ import_react.createElement(ZIndexLayer, { zIndex: props.zIndex }, /*#__PURE__*/ import_react.createElement(Layer, {
		className: layerClass,
		clipPath: needClip ? "url(#clipPath-".concat(clipPathId, ")") : void 0,
		id
	}, needClip && /*#__PURE__*/ import_react.createElement("defs", null, /*#__PURE__*/ import_react.createElement(GraphicalItemClipPath, {
		clipPathId,
		xAxisId,
		yAxisId
	})), /*#__PURE__*/ import_react.createElement(SetErrorBarContext, {
		xAxisId,
		yAxisId,
		data: points,
		dataPointFormatter: errorBarDataPointFormatter,
		errorBarOffset: 0
	}, /*#__PURE__*/ import_react.createElement(Layer, { key: "recharts-scatter-symbols" }, /*#__PURE__*/ import_react.createElement(SymbolsWithAnimation, {
		props,
		previousPointsRef
	})))));
}
var defaultScatterProps = {
	xAxisId: 0,
	yAxisId: 0,
	zAxisId: 0,
	label: false,
	line: false,
	legendType: "circle",
	lineType: "joint",
	lineJointType: "linear",
	shape: "circle",
	hide: false,
	isAnimationActive: "auto",
	animationBegin: 0,
	animationDuration: 400,
	animationEasing: "linear",
	zIndex: DefaultZIndexes.scatter
};
function ScatterImpl(props) {
	var _resolveDefaultProps = resolveDefaultProps(props, defaultScatterProps), { animationBegin, animationDuration, animationEasing, hide, isAnimationActive, legendType, lineJointType, lineType, shape, xAxisId, yAxisId, zAxisId } = _resolveDefaultProps, everythingElse = _objectWithoutProperties(_resolveDefaultProps, _excluded3);
	var { needClip } = useNeedsClip(xAxisId, yAxisId);
	var cells = (0, import_react.useMemo)(() => findAllByType(props.children, Cell), [props.children]);
	var isPanorama = useIsPanorama();
	var points = useAppSelector((state) => {
		return selectScatterPoints(state, xAxisId, yAxisId, zAxisId, props.id, cells, isPanorama);
	});
	if (needClip == null) return null;
	if (points == null) return null;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement(SetScatterTooltipEntrySettings, {
		dataKey: props.dataKey,
		points,
		stroke: props.stroke,
		strokeWidth: props.strokeWidth,
		fill: props.fill,
		name: props.name,
		hide: props.hide,
		tooltipType: props.tooltipType,
		id: props.id
	}), /*#__PURE__*/ import_react.createElement(ScatterWithId, _extends({}, everythingElse, {
		xAxisId,
		yAxisId,
		zAxisId,
		lineType,
		lineJointType,
		legendType,
		shape,
		hide,
		isAnimationActive,
		animationBegin,
		animationDuration,
		animationEasing,
		points,
		needClip
	})));
}
function ScatterFn(outsideProps) {
	var props = resolveDefaultProps(outsideProps, defaultScatterProps);
	var isPanorama = useIsPanorama();
	return /*#__PURE__*/ import_react.createElement(RegisterGraphicalItemId, {
		id: props.id,
		type: "scatter"
	}, (id) => /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement(SetLegendPayload, { legendPayload: computeLegendPayloadFromScatterProps(props) }), /*#__PURE__*/ import_react.createElement(SetCartesianGraphicalItem, {
		type: "scatter",
		id,
		data: props.data,
		xAxisId: props.xAxisId,
		yAxisId: props.yAxisId,
		zAxisId: props.zAxisId,
		dataKey: props.dataKey,
		hide: props.hide,
		name: props.name,
		tooltipType: props.tooltipType,
		isPanorama
	}), /*#__PURE__*/ import_react.createElement(ScatterImpl, _extends({}, props, { id }))));
}
/**
* @provides LabelListContext
* @provides ErrorBarContext
* @provides CellReader
* @consumes CartesianChartContext
*/
var Scatter = /*#__PURE__*/ import_react.memo(ScatterFn, propsAreEqual);
Scatter.displayName = "Scatter";
export { Scatter as t };
