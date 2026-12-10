import { Jn as __toESM, Un as require_react } from "./index-GYm6gZE8.js";
import { et as arrayTooltipSearcher, t as CartesianChart } from "./CartesianChart-4r3fb0aX.js";
// node_modules/recharts/es6/chart/ComposedChart.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var allowedTooltipTypes = ["axis"];
/**
* @consumes ResponsiveContainerContext
* @provides CartesianViewBoxContext
* @provides CartesianChartContext
*/
var ComposedChart = /*#__PURE__*/ (0, import_react.forwardRef)((props, ref) => {
	return /*#__PURE__*/ import_react.createElement(CartesianChart, {
		chartName: "ComposedChart",
		defaultTooltipEventType: "axis",
		validateTooltipEventTypes: allowedTooltipTypes,
		tooltipPayloadSearcher: arrayTooltipSearcher,
		categoricalChartProps: props,
		ref
	});
});
export { ComposedChart as t };
