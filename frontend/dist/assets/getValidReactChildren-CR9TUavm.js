import { Jn as __toESM, Un as require_react } from "./index-Deu2YKSe.js";
// node_modules/@mui/utils/getValidReactChildren/getValidReactChildren.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/**
* Gets only the valid children of a component,
* and ignores any nullish or falsy child.
*
* @param children the children
*/
function getValidReactChildren(children) {
	return import_react.Children.toArray(children).filter((child) => /*#__PURE__*/ import_react.isValidElement(child));
}
export { getValidReactChildren as t };
