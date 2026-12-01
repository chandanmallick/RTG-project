import { En as composeClasses, Fn as clsx, I as createLucideIcon, Jn as __toESM, Jt as Paper, Nn as generateUtilityClasses, Pn as generateUtilityClass, Un as require_react, _n as useDefaultProps, xn as styled, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
// node_modules/@mui/material/Card/cardClasses.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function getCardUtilityClass(slot) {
	return generateUtilityClass("MuiCard", slot);
}
generateUtilityClasses("MuiCard", ["root"]);
// node_modules/@mui/material/Card/Card.mjs
var import_jsx_runtime = require_jsx_runtime();
var useUtilityClasses = (ownerState) => {
	const { classes } = ownerState;
	return composeClasses({ root: ["root"] }, getCardUtilityClass, classes);
};
var CardRoot = styled(Paper, {
	name: "MuiCard",
	slot: "Root"
})({ overflow: "hidden" });
var Card = /*#__PURE__*/ import_react.forwardRef(function Card(inProps, ref) {
	const props = useDefaultProps({
		props: inProps,
		name: "MuiCard"
	});
	const { className, raised = false, ...other } = props;
	const ownerState = {
		...props,
		raised
	};
	const classes = useUtilityClasses(ownerState);
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(CardRoot, {
		className: clsx(classes.root, className),
		elevation: raised ? 8 : void 0,
		ref,
		ownerState,
		...other
	});
});
// node_modules/lucide-react/dist/esm/icons/clock.js
/**
* lucide-react v0.284.0 - ISC
*/
var Clock = createLucideIcon("Clock", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["polyline", {
	points: "12 6 12 12 16 14",
	key: "68esgv"
}]]);
export { Card as n, Clock as t };
