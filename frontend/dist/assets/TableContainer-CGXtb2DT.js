import { En as composeClasses, Fn as clsx, Jn as __toESM, Nn as generateUtilityClasses, Pn as generateUtilityClass, Un as require_react, _n as useDefaultProps, xn as styled, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
// node_modules/@mui/material/TableContainer/tableContainerClasses.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function getTableContainerUtilityClass(slot) {
	return generateUtilityClass("MuiTableContainer", slot);
}
generateUtilityClasses("MuiTableContainer", ["root"]);
// node_modules/@mui/material/TableContainer/TableContainer.mjs
var import_jsx_runtime = require_jsx_runtime();
var useUtilityClasses = (ownerState) => {
	const { classes } = ownerState;
	return composeClasses({ root: ["root"] }, getTableContainerUtilityClass, classes);
};
var TableContainerRoot = styled("div", {
	name: "MuiTableContainer",
	slot: "Root"
})({
	width: "100%",
	overflowX: "auto"
});
var TableContainer = /*#__PURE__*/ import_react.forwardRef(function TableContainer(inProps, ref) {
	const props = useDefaultProps({
		props: inProps,
		name: "MuiTableContainer"
	});
	const { className, component = "div", ...other } = props;
	const ownerState = {
		...props,
		component
	};
	const classes = useUtilityClasses(ownerState);
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(TableContainerRoot, {
		ref,
		as: component,
		className: clsx(classes.root, className),
		ownerState,
		...other
	});
});
export { TableContainer as t };
