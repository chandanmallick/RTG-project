import { Jn as __toESM, Jt as Paper, Nt as Chip, R as api, St as Box, Un as require_react, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, g as RefreshCw, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Building2 } from "./building-2-Ca-CLMoH.js";
import { t as Users } from "./users-B1f1gJvY.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
// node_modules/primereact/utils/utils.esm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
function _arrayWithHoles$2(r) {
	if (Array.isArray(r)) return r;
}
function _iterableToArrayLimit$2(r, l) {
	var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (null != t) {
		var e, n, i, u, a = [], f = !0, o = !1;
		try {
			if (i = (t = t.call(r)).next, 0 === l) {
				if (Object(t) !== t) return;
				f = !1;
			} else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
		} catch (r) {
			o = !0, n = r;
		} finally {
			try {
				if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
			} finally {
				if (o) throw n;
			}
		}
		return a;
	}
}
function _arrayLikeToArray$2$1(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
function _unsupportedIterableToArray$2$1(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray$2$1(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$2$1(r, a) : void 0;
	}
}
function _nonIterableRest$2() {
	throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _slicedToArray$2(r, e) {
	return _arrayWithHoles$2(r) || _iterableToArrayLimit$2(r, e) || _unsupportedIterableToArray$2$1(r, e) || _nonIterableRest$2();
}
function _typeof$3(o) {
	"@babel/helpers - typeof";
	return _typeof$3 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$3(o);
}
function classNames() {
	for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) args[_key] = arguments[_key];
	if (args) {
		var classes = [];
		for (var i = 0; i < args.length; i++) {
			var className = args[i];
			if (!className) continue;
			var type = _typeof$3(className);
			if (type === "string" || type === "number") classes.push(className);
			else if (type === "object") {
				var _classes = Array.isArray(className) ? className : Object.entries(className).map(function(_ref) {
					var _ref2 = _slicedToArray$2(_ref, 2), key = _ref2[0];
					return _ref2[1] ? key : null;
				});
				classes = _classes.length ? classes.concat(_classes.filter(function(c) {
					return !!c;
				})) : classes;
			}
		}
		return classes.join(" ").trim();
	}
}
function _arrayWithoutHoles$2(r) {
	if (Array.isArray(r)) return _arrayLikeToArray$2$1(r);
}
function _iterableToArray$2(r) {
	if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
}
function _nonIterableSpread$2() {
	throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _toConsumableArray$2(r) {
	return _arrayWithoutHoles$2(r) || _iterableToArray$2(r) || _unsupportedIterableToArray$2$1(r) || _nonIterableSpread$2();
}
function _classCallCheck$1(a, n) {
	if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function toPrimitive$3(t, r) {
	if ("object" != _typeof$3(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof$3(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
function toPropertyKey$3(t) {
	var i = toPrimitive$3(t, "string");
	return "symbol" == _typeof$3(i) ? i : i + "";
}
function _defineProperties$1(e, r) {
	for (var t = 0; t < r.length; t++) {
		var o = r[t];
		o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, toPropertyKey$3(o.key), o);
	}
}
function _createClass$1(e, r, t) {
	return r && _defineProperties$1(e.prototype, r), t && _defineProperties$1(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function _defineProperty$3(e, r, t) {
	return (r = toPropertyKey$3(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
function _createForOfIteratorHelper$1(r, e) {
	var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (!t) {
		if (Array.isArray(r) || (t = _unsupportedIterableToArray$1$1(r)) || e && r && "number" == typeof r.length) {
			t && (r = t);
			var _n = 0, F = function F() {};
			return {
				s: F,
				n: function n() {
					return _n >= r.length ? { done: !0 } : {
						done: !1,
						value: r[_n++]
					};
				},
				e: function e(r) {
					throw r;
				},
				f: F
			};
		}
		throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}
	var o, a = !0, u = !1;
	return {
		s: function s() {
			t = t.call(r);
		},
		n: function n() {
			var r = t.next();
			return a = r.done, r;
		},
		e: function e(r) {
			u = !0, o = r;
		},
		f: function f() {
			try {
				a || null == t["return"] || t["return"]();
			} finally {
				if (u) throw o;
			}
		}
	};
}
function _unsupportedIterableToArray$1$1(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray$1$1(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$1$1(r, a) : void 0;
	}
}
function _arrayLikeToArray$1$1(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
var DomHandler = /*#__PURE__*/ function() {
	function DomHandler() {
		_classCallCheck$1(this, DomHandler);
	}
	return _createClass$1(DomHandler, null, [
		{
			key: "innerWidth",
			value: function innerWidth(el) {
				if (el) {
					var width = el.offsetWidth;
					var style = getComputedStyle(el);
					width = width + (parseFloat(style.paddingLeft) + parseFloat(style.paddingRight));
					return width;
				}
				return 0;
			}
		},
		{
			key: "width",
			value: function width(el) {
				if (el) {
					var _width = el.offsetWidth;
					var style = getComputedStyle(el);
					_width = _width - (parseFloat(style.paddingLeft) + parseFloat(style.paddingRight));
					return _width;
				}
				return 0;
			}
		},
		{
			key: "getBrowserLanguage",
			value: function getBrowserLanguage() {
				return navigator.userLanguage || navigator.languages && navigator.languages.length && navigator.languages[0] || navigator.language || navigator.browserLanguage || navigator.systemLanguage || "en";
			}
		},
		{
			key: "getWindowScrollTop",
			value: function getWindowScrollTop() {
				var doc = document.documentElement;
				return (window.pageYOffset || doc.scrollTop) - (doc.clientTop || 0);
			}
		},
		{
			key: "getWindowScrollLeft",
			value: function getWindowScrollLeft() {
				var doc = document.documentElement;
				return (window.pageXOffset || doc.scrollLeft) - (doc.clientLeft || 0);
			}
		},
		{
			key: "getOuterWidth",
			value: function getOuterWidth(el, margin) {
				if (el) {
					var width = el.getBoundingClientRect().width || el.offsetWidth;
					if (margin) {
						var style = getComputedStyle(el);
						width = width + (parseFloat(style.marginLeft) + parseFloat(style.marginRight));
					}
					return width;
				}
				return 0;
			}
		},
		{
			key: "getOuterHeight",
			value: function getOuterHeight(el, margin) {
				if (el) {
					var height = el.getBoundingClientRect().height || el.offsetHeight;
					if (margin) {
						var style = getComputedStyle(el);
						height = height + (parseFloat(style.marginTop) + parseFloat(style.marginBottom));
					}
					return height;
				}
				return 0;
			}
		},
		{
			key: "getClientHeight",
			value: function getClientHeight(el, margin) {
				if (el) {
					var height = el.clientHeight;
					if (margin) {
						var style = getComputedStyle(el);
						height = height + (parseFloat(style.marginTop) + parseFloat(style.marginBottom));
					}
					return height;
				}
				return 0;
			}
		},
		{
			key: "getClientWidth",
			value: function getClientWidth(el, margin) {
				if (el) {
					var width = el.clientWidth;
					if (margin) {
						var style = getComputedStyle(el);
						width = width + (parseFloat(style.marginLeft) + parseFloat(style.marginRight));
					}
					return width;
				}
				return 0;
			}
		},
		{
			key: "getViewport",
			value: function getViewport() {
				var win = window;
				var d = document;
				var e = d.documentElement;
				var g = d.getElementsByTagName("body")[0];
				return {
					width: win.innerWidth || e.clientWidth || g.clientWidth,
					height: win.innerHeight || e.clientHeight || g.clientHeight
				};
			}
		},
		{
			key: "getOffset",
			value: function getOffset(el) {
				if (el) {
					var rect = el.getBoundingClientRect();
					return {
						top: rect.top + (window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0),
						left: rect.left + (window.pageXOffset || document.documentElement.scrollLeft || document.body.scrollLeft || 0)
					};
				}
				return {
					top: "auto",
					left: "auto"
				};
			}
		},
		{
			key: "index",
			value: function index(element) {
				if (element) {
					var children = element.parentNode.childNodes;
					var num = 0;
					for (var i = 0; i < children.length; i++) {
						if (children[i] === element) return num;
						if (children[i].nodeType === 1) num++;
					}
				}
				return -1;
			}
		},
		{
			key: "addMultipleClasses",
			value: function addMultipleClasses(element, className) {
				if (element && className) {
					if (element.classList) {
						var styles = className.split(" ");
						for (var i = 0; i < styles.length; i++) element.classList.add(styles[i]);
					} else {
						var _styles = className.split(" ");
						for (var _i = 0; _i < _styles.length; _i++) element.className = element.className + (" " + _styles[_i]);
					}
				}
			}
		},
		{
			key: "removeMultipleClasses",
			value: function removeMultipleClasses(element, className) {
				if (element && className) {
					if (element.classList) {
						var styles = className.split(" ");
						for (var i = 0; i < styles.length; i++) element.classList.remove(styles[i]);
					} else {
						var _styles2 = className.split(" ");
						for (var _i2 = 0; _i2 < _styles2.length; _i2++) element.className = element.className.replace(new RegExp("(^|\\b)" + _styles2[_i2].split(" ").join("|") + "(\\b|$)", "gi"), " ");
					}
				}
			}
		},
		{
			key: "addClass",
			value: function addClass(element, className) {
				if (element && className) {
					if (element.classList) element.classList.add(className);
					else element.className = element.className + (" " + className);
				}
			}
		},
		{
			key: "removeClass",
			value: function removeClass(element, className) {
				if (element && className) {
					if (element.classList) element.classList.remove(className);
					else element.className = element.className.replace(new RegExp("(^|\\b)" + className.split(" ").join("|") + "(\\b|$)", "gi"), " ");
				}
			}
		},
		{
			key: "hasClass",
			value: function hasClass(element, className) {
				if (element) {
					if (element.classList) return element.classList.contains(className);
					return new RegExp("(^| )" + className + "( |$)", "gi").test(element.className);
				}
				return false;
			}
		},
		{
			key: "addStyles",
			value: function addStyles(element) {
				var styles = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
				if (element) Object.entries(styles).forEach(function(_ref) {
					var _ref2 = _slicedToArray$2(_ref, 2), key = _ref2[0], value = _ref2[1];
					return element.style[key] = value;
				});
			}
		},
		{
			key: "find",
			value: function find(element, selector) {
				return element ? Array.from(element.querySelectorAll(selector)) : [];
			}
		},
		{
			key: "findSingle",
			value: function findSingle(element, selector) {
				if (element) return element.querySelector(selector);
				return null;
			}
		},
		{
			key: "setAttributes",
			value: function setAttributes(element) {
				var _this = this;
				var attributes = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
				if (element) {
					var _computedStyles = function computedStyles(rule, value) {
						var _element$$attrs, _element$$attrs2;
						var styles = element !== null && element !== void 0 && (_element$$attrs = element.$attrs) !== null && _element$$attrs !== void 0 && _element$$attrs[rule] ? [element === null || element === void 0 || (_element$$attrs2 = element.$attrs) === null || _element$$attrs2 === void 0 ? void 0 : _element$$attrs2[rule]] : [];
						return [value].flat().reduce(function(cv, v) {
							if (v !== null && v !== void 0) {
								var type = _typeof$3(v);
								if (type === "string" || type === "number") cv.push(v);
								else if (type === "object") {
									var _cv = Array.isArray(v) ? _computedStyles(rule, v) : Object.entries(v).map(function(_ref3) {
										var _ref4 = _slicedToArray$2(_ref3, 2), _k = _ref4[0], _v = _ref4[1];
										return rule === "style" && (!!_v || _v === 0) ? "".concat(_k.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase(), ":").concat(_v) : _v ? _k : void 0;
									});
									cv = _cv.length ? cv.concat(_cv.filter(function(c) {
										return !!c;
									})) : cv;
								}
							}
							return cv;
						}, styles);
					};
					Object.entries(attributes).forEach(function(_ref5) {
						var _ref6 = _slicedToArray$2(_ref5, 2), key = _ref6[0], value = _ref6[1];
						if (value !== void 0 && value !== null) {
							var matchedEvent = key.match(/^on(.+)/);
							if (matchedEvent) element.addEventListener(matchedEvent[1].toLowerCase(), value);
							else if (key === "p-bind") _this.setAttributes(element, value);
							else {
								value = key === "class" ? _toConsumableArray$2(new Set(_computedStyles("class", value))).join(" ").trim() : key === "style" ? _computedStyles("style", value).join(";").trim() : value;
								(element.$attrs = element.$attrs || {}) && (element.$attrs[key] = value);
								element.setAttribute(key, value);
							}
						}
					});
				}
			}
		},
		{
			key: "getAttribute",
			value: function getAttribute(element, name) {
				if (element) {
					var value = element.getAttribute(name);
					if (!isNaN(value)) return +value;
					if (value === "true" || value === "false") return value === "true";
					return value;
				}
			}
		},
		{
			key: "isAttributeEquals",
			value: function isAttributeEquals(element, name, value) {
				return element ? this.getAttribute(element, name) === value : false;
			}
		},
		{
			key: "isAttributeNotEquals",
			value: function isAttributeNotEquals(element, name, value) {
				return !this.isAttributeEquals(element, name, value);
			}
		},
		{
			key: "getHeight",
			value: function getHeight(el) {
				if (el) {
					var height = el.offsetHeight;
					var style = getComputedStyle(el);
					height = height - (parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) + parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth));
					return height;
				}
				return 0;
			}
		},
		{
			key: "getWidth",
			value: function getWidth(el) {
				if (el) {
					var width = el.offsetWidth;
					var style = getComputedStyle(el);
					width = width - (parseFloat(style.paddingLeft) + parseFloat(style.paddingRight) + parseFloat(style.borderLeftWidth) + parseFloat(style.borderRightWidth));
					return width;
				}
				return 0;
			}
		},
		{
			key: "alignOverlay",
			value: function alignOverlay(overlay, target, appendTo) {
				var calculateMinWidth = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : true;
				if (overlay && target) {
					if (appendTo === "self") this.relativePosition(overlay, target);
					else {
						calculateMinWidth && (overlay.style.minWidth = DomHandler.getOuterWidth(target) + "px");
						this.absolutePosition(overlay, target);
					}
				}
			}
		},
		{
			key: "absolutePosition",
			value: function absolutePosition(element, target) {
				var align = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "left";
				if (element && target) {
					var elementDimensions = element.offsetParent ? {
						width: element.offsetWidth,
						height: element.offsetHeight
					} : this.getHiddenElementDimensions(element);
					var elementOuterHeight = elementDimensions.height;
					var elementOuterWidth = elementDimensions.width;
					var targetOuterHeight = target.offsetHeight;
					var targetOuterWidth = target.offsetWidth;
					var targetOffset = target.getBoundingClientRect();
					var windowScrollTop = this.getWindowScrollTop();
					var windowScrollLeft = this.getWindowScrollLeft();
					var viewport = this.getViewport();
					var top;
					var left;
					if (targetOffset.top + targetOuterHeight + elementOuterHeight > viewport.height) {
						top = targetOffset.top + windowScrollTop - elementOuterHeight;
						if (top < 0) top = windowScrollTop;
						element.style.transformOrigin = "bottom";
					} else {
						top = targetOuterHeight + targetOffset.top + windowScrollTop;
						element.style.transformOrigin = "top";
					}
					var targetOffsetPx = targetOffset.left;
					if (align === "left") {
						if (targetOffsetPx + elementOuterWidth > viewport.width) left = Math.max(0, targetOffsetPx + windowScrollLeft + targetOuterWidth - elementOuterWidth);
						else left = targetOffsetPx + windowScrollLeft;
					} else if (targetOffsetPx + targetOuterWidth - elementOuterWidth < 0) left = windowScrollLeft;
					else left = targetOffsetPx + targetOuterWidth - elementOuterWidth + windowScrollLeft;
					element.style.top = top + "px";
					element.style.left = left + "px";
				}
			}
		},
		{
			key: "relativePosition",
			value: function relativePosition(element, target) {
				if (element && target) {
					var elementDimensions = element.offsetParent ? {
						width: element.offsetWidth,
						height: element.offsetHeight
					} : this.getHiddenElementDimensions(element);
					var targetHeight = target.offsetHeight;
					var targetOffset = target.getBoundingClientRect();
					var viewport = this.getViewport();
					var top;
					var left;
					if (targetOffset.top + targetHeight + elementDimensions.height > viewport.height) {
						top = -1 * elementDimensions.height;
						if (targetOffset.top + top < 0) top = -1 * targetOffset.top;
						element.style.transformOrigin = "bottom";
					} else {
						top = targetHeight;
						element.style.transformOrigin = "top";
					}
					if (elementDimensions.width > viewport.width) left = targetOffset.left * -1;
					else if (targetOffset.left + elementDimensions.width > viewport.width) left = (targetOffset.left + elementDimensions.width - viewport.width) * -1;
					else left = 0;
					element.style.top = top + "px";
					element.style.left = left + "px";
				}
			}
		},
		{
			key: "flipfitCollision",
			value: function flipfitCollision(element, target) {
				var _this2 = this;
				var my = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "left top";
				var at = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "left bottom";
				var callback = arguments.length > 4 ? arguments[4] : void 0;
				if (element && target) {
					var targetOffset = target.getBoundingClientRect();
					var viewport = this.getViewport();
					var myArr = my.split(" ");
					var atArr = at.split(" ");
					var getPositionValue = function getPositionValue(arr, isOffset) {
						return isOffset ? +arr.substring(arr.search(/(\+|-)/g)) || 0 : arr.substring(0, arr.search(/(\+|-)/g)) || arr;
					};
					var position = {
						my: {
							x: getPositionValue(myArr[0]),
							y: getPositionValue(myArr[1] || myArr[0]),
							offsetX: getPositionValue(myArr[0], true),
							offsetY: getPositionValue(myArr[1] || myArr[0], true)
						},
						at: {
							x: getPositionValue(atArr[0]),
							y: getPositionValue(atArr[1] || atArr[0]),
							offsetX: getPositionValue(atArr[0], true),
							offsetY: getPositionValue(atArr[1] || atArr[0], true)
						}
					};
					var myOffset = {
						left: function left() {
							return position.my.offsetX + position.at.offsetX + targetOffset.left + (position.my.x === "left" ? 0 : -1 * (position.my.x === "center" ? _this2.getOuterWidth(element) / 2 : _this2.getOuterWidth(element)));
						},
						top: function top() {
							return position.my.offsetY + position.at.offsetY + targetOffset.top + (position.my.y === "top" ? 0 : -1 * (position.my.y === "center" ? _this2.getOuterHeight(element) / 2 : _this2.getOuterHeight(element)));
						}
					};
					var alignWithAt = {
						count: {
							x: 0,
							y: 0
						},
						left: function left() {
							var left = myOffset.left();
							var scrollLeft = DomHandler.getWindowScrollLeft();
							element.style.left = left + scrollLeft + "px";
							if (this.count.x === 2) {
								element.style.left = scrollLeft + "px";
								this.count.x = 0;
							} else if (left < 0) {
								this.count.x++;
								position.my.x = "left";
								position.at.x = "right";
								position.my.offsetX *= -1;
								position.at.offsetX *= -1;
								this.right();
							}
						},
						right: function right() {
							var left = myOffset.left() + DomHandler.getOuterWidth(target);
							var scrollLeft = DomHandler.getWindowScrollLeft();
							element.style.left = left + scrollLeft + "px";
							if (this.count.x === 2) {
								element.style.left = viewport.width - DomHandler.getOuterWidth(element) + scrollLeft + "px";
								this.count.x = 0;
							} else if (left + DomHandler.getOuterWidth(element) > viewport.width) {
								this.count.x++;
								position.my.x = "right";
								position.at.x = "left";
								position.my.offsetX *= -1;
								position.at.offsetX *= -1;
								this.left();
							}
						},
						top: function top() {
							var top = myOffset.top();
							var scrollTop = DomHandler.getWindowScrollTop();
							element.style.top = top + scrollTop + "px";
							if (this.count.y === 2) {
								element.style.left = scrollTop + "px";
								this.count.y = 0;
							} else if (top < 0) {
								this.count.y++;
								position.my.y = "top";
								position.at.y = "bottom";
								position.my.offsetY *= -1;
								position.at.offsetY *= -1;
								this.bottom();
							}
						},
						bottom: function bottom() {
							var top = myOffset.top() + DomHandler.getOuterHeight(target);
							var scrollTop = DomHandler.getWindowScrollTop();
							element.style.top = top + scrollTop + "px";
							if (this.count.y === 2) {
								element.style.left = viewport.height - DomHandler.getOuterHeight(element) + scrollTop + "px";
								this.count.y = 0;
							} else if (top + DomHandler.getOuterHeight(target) > viewport.height) {
								this.count.y++;
								position.my.y = "bottom";
								position.at.y = "top";
								position.my.offsetY *= -1;
								position.at.offsetY *= -1;
								this.top();
							}
						},
						center: function center(axis) {
							if (axis === "y") {
								var top = myOffset.top() + DomHandler.getOuterHeight(target) / 2;
								element.style.top = top + DomHandler.getWindowScrollTop() + "px";
								if (top < 0) this.bottom();
								else if (top + DomHandler.getOuterHeight(target) > viewport.height) this.top();
							} else {
								var left = myOffset.left() + DomHandler.getOuterWidth(target) / 2;
								element.style.left = left + DomHandler.getWindowScrollLeft() + "px";
								if (left < 0) this.left();
								else if (left + DomHandler.getOuterWidth(element) > viewport.width) this.right();
							}
						}
					};
					alignWithAt[position.at.x]("x");
					alignWithAt[position.at.y]("y");
					if (this.isFunction(callback)) callback(position);
				}
			}
		},
		{
			key: "findCollisionPosition",
			value: function findCollisionPosition(position) {
				if (position) {
					var isAxisY = position === "top" || position === "bottom";
					var myXPosition = position === "left" ? "right" : "left";
					var myYPosition = position === "top" ? "bottom" : "top";
					if (isAxisY) return {
						axis: "y",
						my: "center ".concat(myYPosition),
						at: "center ".concat(position)
					};
					return {
						axis: "x",
						my: "".concat(myXPosition, " center"),
						at: "".concat(position, " center")
					};
				}
			}
		},
		{
			key: "getParents",
			value: function getParents(element) {
				var parents = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
				return element.parentNode === null ? parents : this.getParents(element.parentNode, parents.concat([element.parentNode]));
			}
		},
		{
			key: "getScrollableParents",
			value: function getScrollableParents(element) {
				var _this3 = this;
				var scrollableParents = [];
				if (element) {
					var parents = this.getParents(element);
					var overflowRegex = /(auto|scroll)/;
					/**
					* Checks if an element has overflow scroll/auto in any direction
					* @param {HTMLElement} node - Element to check
					* @returns {boolean} True if element has overflow scroll/auto
					*/
					var overflowCheck = function overflowCheck(node) {
						var styleDeclaration = node ? getComputedStyle(node) : null;
						return styleDeclaration && (overflowRegex.test(styleDeclaration.getPropertyValue("overflow")) || overflowRegex.test(styleDeclaration.getPropertyValue("overflow-x")) || overflowRegex.test(styleDeclaration.getPropertyValue("overflow-y")));
					};
					/**
					* Adds a scrollable parent element to the collection
					* @param {HTMLElement} node - Element to add
					*/
					var addScrollableParent = function addScrollableParent(node) {
						scrollableParents.push(node.nodeName === "BODY" || node.nodeName === "HTML" || _this3.isDocument(node) ? window : node);
					};
					var _iterator = _createForOfIteratorHelper$1(parents), _step;
					try {
						for (_iterator.s(); !(_step = _iterator.n()).done;) {
							var _parent$dataset;
							var parent = _step.value;
							var scrollSelectors = parent.nodeType === 1 && ((_parent$dataset = parent.dataset) === null || _parent$dataset === void 0 ? void 0 : _parent$dataset.scrollselectors);
							if (scrollSelectors) {
								var _iterator2 = _createForOfIteratorHelper$1(scrollSelectors.split(",")), _step2;
								try {
									for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
										var selector = _step2.value;
										var el = this.findSingle(parent, selector);
										if (el && overflowCheck(el)) addScrollableParent(el);
									}
								} catch (err) {
									_iterator2.e(err);
								} finally {
									_iterator2.f();
								}
							}
							if (parent.nodeType === 1 && overflowCheck(parent)) addScrollableParent(parent);
						}
					} catch (err) {
						_iterator.e(err);
					} finally {
						_iterator.f();
					}
				}
				return scrollableParents;
			}
		},
		{
			key: "getHiddenElementOuterHeight",
			value: function getHiddenElementOuterHeight(element) {
				if (element) {
					element.style.visibility = "hidden";
					element.style.display = "block";
					var elementHeight = element.offsetHeight;
					element.style.display = "none";
					element.style.visibility = "visible";
					return elementHeight;
				}
				return 0;
			}
		},
		{
			key: "getHiddenElementOuterWidth",
			value: function getHiddenElementOuterWidth(element) {
				if (element) {
					element.style.visibility = "hidden";
					element.style.display = "block";
					var elementWidth = element.offsetWidth;
					element.style.display = "none";
					element.style.visibility = "visible";
					return elementWidth;
				}
				return 0;
			}
		},
		{
			key: "getHiddenElementDimensions",
			value: function getHiddenElementDimensions(element) {
				var dimensions = {};
				if (element) {
					element.style.visibility = "hidden";
					element.style.display = "block";
					dimensions.width = element.offsetWidth;
					dimensions.height = element.offsetHeight;
					element.style.display = "none";
					element.style.visibility = "visible";
				}
				return dimensions;
			}
		},
		{
			key: "fadeIn",
			value: function fadeIn(element, duration) {
				if (element) {
					element.style.opacity = 0;
					var last = +/* @__PURE__ */ new Date();
					var opacity = 0;
					var _tick = function tick() {
						opacity = +element.style.opacity + ((/* @__PURE__ */ new Date()).getTime() - last) / duration;
						element.style.opacity = opacity;
						last = +/* @__PURE__ */ new Date();
						if (+opacity < 1) window.requestAnimationFrame && requestAnimationFrame(_tick) || setTimeout(_tick, 16);
					};
					_tick();
				}
			}
		},
		{
			key: "fadeOut",
			value: function fadeOut(element, duration) {
				if (element) {
					var opacity = 1;
					var interval = 50;
					var gap = interval / duration;
					var fading = setInterval(function() {
						opacity = opacity - gap;
						if (opacity <= 0) {
							opacity = 0;
							clearInterval(fading);
						}
						element.style.opacity = opacity;
					}, interval);
				}
			}
		},
		{
			key: "getUserAgent",
			value: function getUserAgent() {
				return navigator.userAgent;
			}
		},
		{
			key: "isIOS",
			value: function isIOS() {
				return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
			}
		},
		{
			key: "isAndroid",
			value: function isAndroid() {
				return /(android)/i.test(navigator.userAgent);
			}
		},
		{
			key: "isChrome",
			value: function isChrome() {
				return /(chrome)/i.test(navigator.userAgent);
			}
		},
		{
			key: "isClient",
			value: function isClient() {
				return !!(typeof window !== "undefined" && window.document && window.document.createElement);
			}
		},
		{
			key: "isTouchDevice",
			value: function isTouchDevice() {
				return "ontouchstart" in window || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0;
			}
		},
		{
			key: "isFunction",
			value: function isFunction(obj) {
				return !!(obj && obj.constructor && obj.call && obj.apply);
			}
		},
		{
			key: "appendChild",
			value: function appendChild(element, target) {
				if (this.isElement(target)) target.appendChild(element);
				else if (target.el && target.el.nativeElement) target.el.nativeElement.appendChild(element);
				else throw new Error("Cannot append " + target + " to " + element);
			}
		},
		{
			key: "removeChild",
			value: function removeChild(element, target) {
				if (this.isElement(target)) target.removeChild(element);
				else if (target.el && target.el.nativeElement) target.el.nativeElement.removeChild(element);
				else throw new Error("Cannot remove " + element + " from " + target);
			}
		},
		{
			key: "isElement",
			value: function isElement(obj) {
				return (typeof HTMLElement === "undefined" ? "undefined" : _typeof$3(HTMLElement)) === "object" ? obj instanceof HTMLElement : obj && _typeof$3(obj) === "object" && obj !== null && obj.nodeType === 1 && typeof obj.nodeName === "string";
			}
		},
		{
			key: "isDocument",
			value: function isDocument(obj) {
				return (typeof Document === "undefined" ? "undefined" : _typeof$3(Document)) === "object" ? obj instanceof Document : obj && _typeof$3(obj) === "object" && obj !== null && obj.nodeType === 9;
			}
		},
		{
			key: "scrollInView",
			value: function scrollInView(container, item) {
				var borderTopValue = getComputedStyle(container).getPropertyValue("border-top-width");
				var borderTop = borderTopValue ? parseFloat(borderTopValue) : 0;
				var paddingTopValue = getComputedStyle(container).getPropertyValue("padding-top");
				var paddingTop = paddingTopValue ? parseFloat(paddingTopValue) : 0;
				var containerRect = container.getBoundingClientRect();
				var offset = item.getBoundingClientRect().top + document.body.scrollTop - (containerRect.top + document.body.scrollTop) - borderTop - paddingTop;
				var scroll = container.scrollTop;
				var elementHeight = container.clientHeight;
				var itemHeight = this.getOuterHeight(item);
				if (offset < 0) container.scrollTop = scroll + offset;
				else if (offset + itemHeight > elementHeight) container.scrollTop = scroll + offset - elementHeight + itemHeight;
			}
		},
		{
			key: "clearSelection",
			value: function clearSelection() {
				if (window.getSelection) {
					if (window.getSelection().empty) window.getSelection().empty();
					else if (window.getSelection().removeAllRanges && window.getSelection().rangeCount > 0 && window.getSelection().getRangeAt(0).getClientRects().length > 0) window.getSelection().removeAllRanges();
				} else if (document.selection && document.selection.empty) try {
					document.selection.empty();
				} catch (error) {}
			}
		},
		{
			key: "calculateScrollbarWidth",
			value: function calculateScrollbarWidth(el) {
				if (el) {
					var style = getComputedStyle(el);
					return el.offsetWidth - el.clientWidth - parseFloat(style.borderLeftWidth) - parseFloat(style.borderRightWidth);
				}
				if (this.calculatedScrollbarWidth != null) return this.calculatedScrollbarWidth;
				var scrollDiv = document.createElement("div");
				scrollDiv.className = "p-scrollbar-measure";
				document.body.appendChild(scrollDiv);
				var scrollbarWidth = scrollDiv.offsetWidth - scrollDiv.clientWidth;
				document.body.removeChild(scrollDiv);
				this.calculatedScrollbarWidth = scrollbarWidth;
				return scrollbarWidth;
			}
		},
		{
			key: "calculateBodyScrollbarWidth",
			value: function calculateBodyScrollbarWidth() {
				return window.innerWidth - document.documentElement.offsetWidth;
			}
		},
		{
			key: "getBrowser",
			value: function getBrowser() {
				if (!this.browser) {
					var matched = this.resolveUserAgent();
					this.browser = {};
					if (matched.browser) {
						this.browser[matched.browser] = true;
						this.browser.version = matched.version;
					}
					if (this.browser.chrome) this.browser.webkit = true;
					else if (this.browser.webkit) this.browser.safari = true;
				}
				return this.browser;
			}
		},
		{
			key: "resolveUserAgent",
			value: function resolveUserAgent() {
				var ua = navigator.userAgent.toLowerCase();
				var match = /(chrome)[ ]([\w.]+)/.exec(ua) || /(webkit)[ ]([\w.]+)/.exec(ua) || /(opera)(?:.*version|)[ ]([\w.]+)/.exec(ua) || /(msie) ([\w.]+)/.exec(ua) || ua.indexOf("compatible") < 0 && /(mozilla)(?:.*? rv:([\w.]+)|)/.exec(ua) || [];
				return {
					browser: match[1] || "",
					version: match[2] || "0"
				};
			}
		},
		{
			key: "blockBodyScroll",
			value: function blockBodyScroll() {
				var className = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "p-overflow-hidden";
				!document.body.style.getPropertyValue("--scrollbar-width") && document.body.style.setProperty("--scrollbar-width", this.calculateBodyScrollbarWidth() + "px");
				this.addClass(document.body, className);
			}
		},
		{
			key: "unblockBodyScroll",
			value: function unblockBodyScroll() {
				var className = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "p-overflow-hidden";
				document.body.style.removeProperty("--scrollbar-width");
				this.removeClass(document.body, className);
			}
		},
		{
			key: "isVisible",
			value: function isVisible(element) {
				return element && (element.clientHeight !== 0 || element.getClientRects().length !== 0 || getComputedStyle(element).display !== "none");
			}
		},
		{
			key: "isExist",
			value: function isExist(element) {
				return !!(element !== null && typeof element !== "undefined" && element.nodeName && element.parentNode);
			}
		},
		{
			key: "getFocusableElements",
			value: function getFocusableElements(element) {
				var selector = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
				var focusableElements = DomHandler.find(element, "button:not([tabindex = \"-1\"]):not([disabled]):not([style*=\"display:none\"]):not([hidden])".concat(selector, ",\n                [href][clientHeight][clientWidth]:not([tabindex = \"-1\"]):not([disabled]):not([style*=\"display:none\"]):not([hidden])").concat(selector, ",\n                input:not([tabindex = \"-1\"]):not([disabled]):not([style*=\"display:none\"]):not([hidden])").concat(selector, ",\n                select:not([tabindex = \"-1\"]):not([disabled]):not([style*=\"display:none\"]):not([hidden])").concat(selector, ",\n                textarea:not([tabindex = \"-1\"]):not([disabled]):not([style*=\"display:none\"]):not([hidden])").concat(selector, ",\n                [tabIndex]:not([tabIndex = \"-1\"]):not([disabled]):not([style*=\"display:none\"]):not([hidden])").concat(selector, ",\n                [contenteditable]:not([tabIndex = \"-1\"]):not([disabled]):not([style*=\"display:none\"]):not([hidden])").concat(selector));
				var visibleFocusableElements = [];
				var _iterator3 = _createForOfIteratorHelper$1(focusableElements), _step3;
				try {
					for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
						var focusableElement = _step3.value;
						if (getComputedStyle(focusableElement).display !== "none" && getComputedStyle(focusableElement).visibility !== "hidden") visibleFocusableElements.push(focusableElement);
					}
				} catch (err) {
					_iterator3.e(err);
				} finally {
					_iterator3.f();
				}
				return visibleFocusableElements;
			}
		},
		{
			key: "getFirstFocusableElement",
			value: function getFirstFocusableElement(element, selector) {
				var focusableElements = DomHandler.getFocusableElements(element, selector);
				return focusableElements.length > 0 ? focusableElements[0] : null;
			}
		},
		{
			key: "getLastFocusableElement",
			value: function getLastFocusableElement(element, selector) {
				var focusableElements = DomHandler.getFocusableElements(element, selector);
				return focusableElements.length > 0 ? focusableElements[focusableElements.length - 1] : null;
			}
		},
		{
			key: "focus",
			value: function focus(el, scrollTo) {
				var preventScroll = scrollTo === void 0 ? true : !scrollTo;
				el && document.activeElement !== el && el.focus({ preventScroll });
			}
		},
		{
			key: "focusFirstElement",
			value: function focusFirstElement(el, scrollTo) {
				if (!el) return;
				var firstFocusableElement = DomHandler.getFirstFocusableElement(el);
				firstFocusableElement && DomHandler.focus(firstFocusableElement, scrollTo);
				return firstFocusableElement;
			}
		},
		{
			key: "getCursorOffset",
			value: function getCursorOffset(el, prevText, nextText, currentText) {
				if (el) {
					var style = getComputedStyle(el);
					var ghostDiv = document.createElement("div");
					ghostDiv.style.position = "absolute";
					ghostDiv.style.top = "0px";
					ghostDiv.style.left = "0px";
					ghostDiv.style.visibility = "hidden";
					ghostDiv.style.pointerEvents = "none";
					ghostDiv.style.overflow = style.overflow;
					ghostDiv.style.width = style.width;
					ghostDiv.style.height = style.height;
					ghostDiv.style.padding = style.padding;
					ghostDiv.style.border = style.border;
					ghostDiv.style.overflowWrap = style.overflowWrap;
					ghostDiv.style.whiteSpace = style.whiteSpace;
					ghostDiv.style.lineHeight = style.lineHeight;
					ghostDiv.innerHTML = prevText.replace(/\r\n|\r|\n/g, "<br />");
					var ghostSpan = document.createElement("span");
					ghostSpan.textContent = currentText;
					ghostDiv.appendChild(ghostSpan);
					var text = document.createTextNode(nextText);
					ghostDiv.appendChild(text);
					document.body.appendChild(ghostDiv);
					var offsetLeft = ghostSpan.offsetLeft, offsetTop = ghostSpan.offsetTop, clientHeight = ghostSpan.clientHeight;
					document.body.removeChild(ghostDiv);
					return {
						left: Math.abs(offsetLeft - el.scrollLeft),
						top: Math.abs(offsetTop - el.scrollTop) + clientHeight
					};
				}
				return {
					top: "auto",
					left: "auto"
				};
			}
		},
		{
			key: "invokeElementMethod",
			value: function invokeElementMethod(element, methodName, args) {
				element[methodName].apply(element, args);
			}
		},
		{
			key: "isClickable",
			value: function isClickable(element) {
				var targetNode = element.nodeName;
				var parentNode = element.parentElement && element.parentElement.nodeName;
				return targetNode === "INPUT" || targetNode === "TEXTAREA" || targetNode === "BUTTON" || targetNode === "A" || parentNode === "INPUT" || parentNode === "TEXTAREA" || parentNode === "BUTTON" || parentNode === "A" || this.hasClass(element, "p-button") || this.hasClass(element.parentElement, "p-button") || this.hasClass(element.parentElement, "p-checkbox") || this.hasClass(element.parentElement, "p-radiobutton");
			}
		},
		{
			key: "applyStyle",
			value: function applyStyle(element, style) {
				if (typeof style === "string") element.style.cssText = style;
				else for (var prop in style) element.style[prop] = style[prop];
			}
		},
		{
			key: "exportCSV",
			value: function exportCSV(csv, filename) {
				var blob = new Blob([csv], { type: "application/csv;charset=utf-8;" });
				if (window.navigator.msSaveOrOpenBlob) navigator.msSaveOrOpenBlob(blob, filename + ".csv");
				else if (!DomHandler.saveAs({
					name: filename + ".csv",
					src: URL.createObjectURL(blob)
				})) {
					csv = "data:text/csv;charset=utf-8," + csv;
					window.open(encodeURI(csv));
				}
			}
		},
		{
			key: "saveAs",
			value: function saveAs(file) {
				if (file) {
					var link = document.createElement("a");
					if (link.download !== void 0) {
						var name = file.name, src = file.src;
						link.setAttribute("href", src);
						link.setAttribute("download", name);
						link.style.display = "none";
						document.body.appendChild(link);
						link.click();
						document.body.removeChild(link);
						return true;
					}
				}
				return false;
			}
		},
		{
			key: "createInlineStyle",
			value: function createInlineStyle(nonce, styleContainer) {
				var styleElement = document.createElement("style");
				DomHandler.addNonce(styleElement, nonce);
				if (!styleContainer) styleContainer = document.head;
				styleContainer.appendChild(styleElement);
				return styleElement;
			}
		},
		{
			key: "removeInlineStyle",
			value: function removeInlineStyle(styleElement) {
				if (this.isExist(styleElement)) {
					try {
						styleElement.parentNode.removeChild(styleElement);
					} catch (error) {}
					styleElement = null;
				}
				return styleElement;
			}
		},
		{
			key: "addNonce",
			value: function addNonce(styleElement, nonce) {
				try {
					if (!nonce) nonce = {}.REACT_APP_CSS_NONCE;
				} catch (error) {}
				nonce && styleElement.setAttribute("nonce", nonce);
			}
		},
		{
			key: "getTargetElement",
			value: function getTargetElement(target) {
				if (!target) return null;
				if (target === "document") return document;
				else if (target === "window") return window;
				else if (_typeof$3(target) === "object" && target.hasOwnProperty("current")) return this.isExist(target.current) ? target.current : null;
				var element = function isFunction(obj) {
					return !!(obj && obj.constructor && obj.call && obj.apply);
				}(target) ? target() : target;
				return this.isDocument(element) || this.isExist(element) ? element : null;
			}
		},
		{
			key: "getAttributeNames",
			value: function getAttributeNames(node) {
				var index;
				var rv;
				var attrs;
				rv = [];
				attrs = node.attributes;
				for (index = 0; index < attrs.length; ++index) rv.push(attrs[index].nodeName);
				rv.sort();
				return rv;
			}
		},
		{
			key: "isEqualElement",
			value: function isEqualElement(elm1, elm2) {
				var attrs1;
				var attrs2;
				var name;
				var node1;
				var node2;
				attrs1 = DomHandler.getAttributeNames(elm1);
				attrs2 = DomHandler.getAttributeNames(elm2);
				if (attrs1.join(",") !== attrs2.join(",")) return false;
				for (var index = 0; index < attrs1.length; ++index) {
					name = attrs1[index];
					if (name === "style") {
						var astyle = elm1.style;
						var bstyle = elm2.style;
						var rexDigitsOnly = /^\d+$/;
						for (var _i3 = 0, _Object$keys = Object.keys(astyle); _i3 < _Object$keys.length; _i3++) {
							var key = _Object$keys[_i3];
							if (!rexDigitsOnly.test(key) && astyle[key] !== bstyle[key]) return false;
						}
					} else if (elm1.getAttribute(name) !== elm2.getAttribute(name)) return false;
				}
				for (node1 = elm1.firstChild, node2 = elm2.firstChild; node1 && node2; node1 = node1.nextSibling, node2 = node2.nextSibling) {
					if (node1.nodeType !== node2.nodeType) return false;
					if (node1.nodeType === 1) {
						if (!DomHandler.isEqualElement(node1, node2)) return false;
					} else if (node1.nodeValue !== node2.nodeValue) return false;
				}
				if (node1 || node2) return false;
				return true;
			}
		},
		{
			key: "hasCSSAnimation",
			value: function hasCSSAnimation(element) {
				if (element) {
					var style = getComputedStyle(element);
					return parseFloat(style.getPropertyValue("animation-duration") || "0") > 0;
				}
				return false;
			}
		},
		{
			key: "hasCSSTransition",
			value: function hasCSSTransition(element) {
				if (element) {
					var style = getComputedStyle(element);
					return parseFloat(style.getPropertyValue("transition-duration") || "0") > 0;
				}
				return false;
			}
		}
	]);
}();
/**
* All data- properties like data-test-id
*/
_defineProperty$3(DomHandler, "DATA_PROPS", ["data-"]);
/**
* All ARIA properties like aria-label and focus-target for https://www.npmjs.com/package/@q42/floating-focus-a11y
*/
_defineProperty$3(DomHandler, "ARIA_PROPS", ["aria", "focus-target"]);
function _extends$3() {
	return _extends$3 = Object.assign ? Object.assign.bind() : function(n) {
		for (var e = 1; e < arguments.length; e++) {
			var t = arguments[e];
			for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
		}
		return n;
	}, _extends$3.apply(null, arguments);
}
function _createForOfIteratorHelper(r, e) {
	var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (!t) {
		if (Array.isArray(r) || (t = _unsupportedIterableToArray$3(r)) || e && r && "number" == typeof r.length) {
			t && (r = t);
			var _n = 0, F = function F() {};
			return {
				s: F,
				n: function n() {
					return _n >= r.length ? { done: !0 } : {
						done: !1,
						value: r[_n++]
					};
				},
				e: function e(r) {
					throw r;
				},
				f: F
			};
		}
		throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}
	var o, a = !0, u = !1;
	return {
		s: function s() {
			t = t.call(r);
		},
		n: function n() {
			var r = t.next();
			return a = r.done, r;
		},
		e: function e(r) {
			u = !0, o = r;
		},
		f: function f() {
			try {
				a || null == t["return"] || t["return"]();
			} finally {
				if (u) throw o;
			}
		}
	};
}
function _unsupportedIterableToArray$3(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray$3(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$3(r, a) : void 0;
	}
}
function _arrayLikeToArray$3(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
var ObjectUtils = /*#__PURE__*/ function() {
	function ObjectUtils() {
		_classCallCheck$1(this, ObjectUtils);
	}
	return _createClass$1(ObjectUtils, null, [
		{
			key: "equals",
			value: function equals(obj1, obj2, field) {
				if (field && obj1 && _typeof$3(obj1) === "object" && obj2 && _typeof$3(obj2) === "object") return this.deepEquals(this.resolveFieldData(obj1, field), this.resolveFieldData(obj2, field));
				return this.deepEquals(obj1, obj2);
			}
		},
		{
			key: "deepEquals",
			value: function deepEquals(a, b) {
				if (a === b) return true;
				if (a && b && _typeof$3(a) === "object" && _typeof$3(b) === "object") {
					var arrA = Array.isArray(a);
					var arrB = Array.isArray(b);
					var i;
					var length;
					var key;
					if (arrA && arrB) {
						length = a.length;
						if (length !== b.length) return false;
						for (i = length; i-- !== 0;) if (!this.deepEquals(a[i], b[i])) return false;
						return true;
					}
					if (arrA !== arrB) return false;
					var dateA = a instanceof Date;
					var dateB = b instanceof Date;
					if (dateA !== dateB) return false;
					if (dateA && dateB) return a.getTime() === b.getTime();
					var regexpA = a instanceof RegExp;
					var regexpB = b instanceof RegExp;
					if (regexpA !== regexpB) return false;
					if (regexpA && regexpB) return a.toString() === b.toString();
					var keys = Object.keys(a);
					length = keys.length;
					if (length !== Object.keys(b).length) return false;
					for (i = length; i-- !== 0;) if (!Object.prototype.hasOwnProperty.call(b, keys[i])) return false;
					for (i = length; i-- !== 0;) {
						key = keys[i];
						if (!this.deepEquals(a[key], b[key])) return false;
					}
					return true;
				}
				return a !== a && b !== b;
			}
		},
		{
			key: "resolveFieldData",
			value: function resolveFieldData(data, field) {
				if (!data || !field) return null;
				try {
					var value = data[field];
					if (this.isNotEmpty(value)) return value;
				} catch (_unused) {}
				if (Object.keys(data).length) {
					if (this.isFunction(field)) return field(data);
					else if (this.isNotEmpty(data[field])) return data[field];
					else if (field.indexOf(".") === -1) return data[field];
					var fields = field.split(".");
					var _value = data;
					for (var i = 0, len = fields.length; i < len; ++i) {
						if (_value == null) return null;
						_value = _value[fields[i]];
					}
					return _value;
				}
				return null;
			}
		},
		{
			key: "findDiffKeys",
			value: function findDiffKeys(obj1, obj2) {
				if (!obj1 || !obj2) return {};
				return Object.keys(obj1).filter(function(key) {
					return !obj2.hasOwnProperty(key);
				}).reduce(function(result, current) {
					result[current] = obj1[current];
					return result;
				}, {});
			}
		},
		{
			key: "reduceKeys",
			value: function reduceKeys(obj, startsWiths) {
				var result = {};
				if (!obj || !startsWiths || startsWiths.length === 0) return result;
				Object.keys(obj).filter(function(key) {
					return startsWiths.some(function(value) {
						return key.startsWith(value);
					});
				}).forEach(function(key) {
					result[key] = obj[key];
					delete obj[key];
				});
				return result;
			}
		},
		{
			key: "reorderArray",
			value: function reorderArray(value, from, to) {
				if (value && from !== to) {
					if (to >= value.length) {
						to = to % value.length;
						from = from % value.length;
					}
					value.splice(to, 0, value.splice(from, 1)[0]);
				}
			}
		},
		{
			key: "findIndexInList",
			value: function findIndexInList(value, list, dataKey) {
				var _this = this;
				if (list) return dataKey ? list.findIndex(function(item) {
					return _this.equals(item, value, dataKey);
				}) : list.findIndex(function(item) {
					return item === value;
				});
				return -1;
			}
		},
		{
			key: "getJSXElement",
			value: function getJSXElement(obj) {
				for (var _len = arguments.length, params = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) params[_key - 1] = arguments[_key];
				return this.isFunction(obj) ? obj.apply(void 0, params) : obj;
			}
		},
		{
			key: "getItemValue",
			value: function getItemValue(obj) {
				for (var _len2 = arguments.length, params = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) params[_key2 - 1] = arguments[_key2];
				return this.isFunction(obj) ? obj.apply(void 0, params) : obj;
			}
		},
		{
			key: "getProp",
			value: function getProp(props) {
				var prop = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
				var defaultProps = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
				var value = props ? props[prop] : void 0;
				return value === void 0 ? defaultProps[prop] : value;
			}
		},
		{
			key: "getPropCaseInsensitive",
			value: function getPropCaseInsensitive(props, prop) {
				var defaultProps = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
				var fkey = this.toFlatCase(prop);
				for (var key in props) if (props.hasOwnProperty(key) && this.toFlatCase(key) === fkey) return props[key];
				for (var _key3 in defaultProps) if (defaultProps.hasOwnProperty(_key3) && this.toFlatCase(_key3) === fkey) return defaultProps[_key3];
			}
		},
		{
			key: "getMergedProps",
			value: function getMergedProps(props, defaultProps) {
				return Object.assign({}, defaultProps, props);
			}
		},
		{
			key: "getDiffProps",
			value: function getDiffProps(props, defaultProps) {
				return this.findDiffKeys(props, defaultProps);
			}
		},
		{
			key: "getPropValue",
			value: function getPropValue(obj) {
				if (!this.isFunction(obj)) return obj;
				for (var _len3 = arguments.length, params = new Array(_len3 > 1 ? _len3 - 1 : 0), _key4 = 1; _key4 < _len3; _key4++) params[_key4 - 1] = arguments[_key4];
				if (params.length === 1) {
					var param = params[0];
					return obj(Array.isArray(param) ? param[0] : param);
				}
				return obj.apply(void 0, params);
			}
		},
		{
			key: "getComponentProp",
			value: function getComponentProp(component) {
				var prop = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
				var defaultProps = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
				return this.isNotEmpty(component) ? this.getProp(component.props, prop, defaultProps) : void 0;
			}
		},
		{
			key: "getComponentProps",
			value: function getComponentProps(component, defaultProps) {
				return this.isNotEmpty(component) ? this.getMergedProps(component.props, defaultProps) : void 0;
			}
		},
		{
			key: "getComponentDiffProps",
			value: function getComponentDiffProps(component, defaultProps) {
				return this.isNotEmpty(component) ? this.getDiffProps(component.props, defaultProps) : void 0;
			}
		},
		{
			key: "isValidChild",
			value: function isValidChild(child, type, validTypes) {
				if (child) {
					var _child$type;
					var childType = this.getComponentProp(child, "__TYPE") || (child.type ? child.type.displayName : void 0);
					if (!childType && child !== null && child !== void 0 && (_child$type = child.type) !== null && _child$type !== void 0 && (_child$type = _child$type._payload) !== null && _child$type !== void 0 && _child$type.value) childType = child.type._payload.value.find(function(v) {
						return v === type;
					});
					return childType === type;
				}
				return false;
			}
		},
		{
			key: "getRefElement",
			value: function getRefElement(ref) {
				if (ref) return _typeof$3(ref) === "object" && ref.hasOwnProperty("current") ? ref.current : ref;
				return null;
			}
		},
		{
			key: "combinedRefs",
			value: function combinedRefs(innerRef, forwardRef) {
				if (innerRef && forwardRef) {
					if (typeof forwardRef === "function") forwardRef(innerRef.current);
					else forwardRef.current = innerRef.current;
				}
			}
		},
		{
			key: "removeAccents",
			value: function removeAccents(str) {
				if (str && str.search(/[\xC0-\xFF]/g) > -1) str = str.replace(/[\xC0-\xC5]/g, "A").replace(/[\xC6]/g, "AE").replace(/[\xC7]/g, "C").replace(/[\xC8-\xCB]/g, "E").replace(/[\xCC-\xCF]/g, "I").replace(/[\xD0]/g, "D").replace(/[\xD1]/g, "N").replace(/[\xD2-\xD6\xD8]/g, "O").replace(/[\xD9-\xDC]/g, "U").replace(/[\xDD]/g, "Y").replace(/[\xDE]/g, "P").replace(/[\xE0-\xE5]/g, "a").replace(/[\xE6]/g, "ae").replace(/[\xE7]/g, "c").replace(/[\xE8-\xEB]/g, "e").replace(/[\xEC-\xEF]/g, "i").replace(/[\xF1]/g, "n").replace(/[\xF2-\xF6\xF8]/g, "o").replace(/[\xF9-\xFC]/g, "u").replace(/[\xFE]/g, "p").replace(/[\xFD\xFF]/g, "y");
				return str;
			}
		},
		{
			key: "toFlatCase",
			value: function toFlatCase(str) {
				return this.isNotEmpty(str) && this.isString(str) ? str.replace(/(-|_)/g, "").toLowerCase() : str;
			}
		},
		{
			key: "toCapitalCase",
			value: function toCapitalCase(str) {
				return this.isNotEmpty(str) && this.isString(str) ? str[0].toUpperCase() + str.slice(1) : str;
			}
		},
		{
			key: "trim",
			value: function trim(value) {
				return this.isNotEmpty(value) && this.isString(value) ? value.trim() : value;
			}
		},
		{
			key: "isEmpty",
			value: function isEmpty(value) {
				return value === null || value === void 0 || value === "" || Array.isArray(value) && value.length === 0 || !(value instanceof Date) && _typeof$3(value) === "object" && Object.keys(value).length === 0;
			}
		},
		{
			key: "isNotEmpty",
			value: function isNotEmpty(value) {
				return !this.isEmpty(value);
			}
		},
		{
			key: "isFunction",
			value: function isFunction(value) {
				return !!(value && value.constructor && value.call && value.apply);
			}
		},
		{
			key: "isObject",
			value: function isObject(value) {
				return value !== null && value instanceof Object && value.constructor === Object;
			}
		},
		{
			key: "isDate",
			value: function isDate(value) {
				return value !== null && value instanceof Date && value.constructor === Date;
			}
		},
		{
			key: "isArray",
			value: function isArray(value) {
				return value !== null && Array.isArray(value);
			}
		},
		{
			key: "isString",
			value: function isString(value) {
				return value !== null && typeof value === "string";
			}
		},
		{
			key: "isPrintableCharacter",
			value: function isPrintableCharacter() {
				var _char = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
				return this.isNotEmpty(_char) && _char.length === 1 && _char.match(/\S| /);
			}
		},
		{
			key: "isLetter",
			value: function isLetter(_char2) {
				return /^[a-zA-Z\u00C0-\u017F]$/.test(_char2);
			}
		},
		{
			key: "isScalar",
			value: function isScalar(value) {
				return value != null && (typeof value === "string" || typeof value === "number" || typeof value === "bigint" || typeof value === "boolean");
			}
		},
		{
			key: "findLast",
			value: function findLast(arr, callback) {
				var item;
				if (this.isNotEmpty(arr)) try {
					item = arr.findLast(callback);
				} catch (_unused2) {
					item = _toConsumableArray$2(arr).reverse().find(callback);
				}
				return item;
			}
		},
		{
			key: "findLastIndex",
			value: function findLastIndex(arr, callback) {
				var index = -1;
				if (this.isNotEmpty(arr)) try {
					index = arr.findLastIndex(callback);
				} catch (_unused3) {
					index = arr.lastIndexOf(_toConsumableArray$2(arr).reverse().find(callback));
				}
				return index;
			}
		},
		{
			key: "sort",
			value: function sort(value1, value2) {
				var order = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1;
				var comparator = arguments.length > 3 ? arguments[3] : void 0;
				var nullSortOrder = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 1;
				var result = this.compare(value1, value2, comparator, order);
				var finalSortOrder = order;
				if (this.isEmpty(value1) || this.isEmpty(value2)) finalSortOrder = nullSortOrder === 1 ? order : nullSortOrder;
				return finalSortOrder * result;
			}
		},
		{
			key: "compare",
			value: function compare(value1, value2, comparator) {
				var order = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 1;
				var result = -1;
				var emptyValue1 = this.isEmpty(value1);
				var emptyValue2 = this.isEmpty(value2);
				if (emptyValue1 && emptyValue2) result = 0;
				else if (emptyValue1) result = order;
				else if (emptyValue2) result = -order;
				else if (typeof value1 === "string" && typeof value2 === "string") result = comparator(value1, value2);
				else result = value1 < value2 ? -1 : value1 > value2 ? 1 : 0;
				return result;
			}
		},
		{
			key: "localeComparator",
			value: function localeComparator(locale) {
				return new Intl.Collator(locale, { numeric: true }).compare;
			}
		},
		{
			key: "findChildrenByKey",
			value: function findChildrenByKey(data, key) {
				var _iterator = _createForOfIteratorHelper(data), _step;
				try {
					for (_iterator.s(); !(_step = _iterator.n()).done;) {
						var item = _step.value;
						if (item.key === key) return item.children || [];
						else if (item.children) {
							var result = this.findChildrenByKey(item.children, key);
							if (result.length > 0) return result;
						}
					}
				} catch (err) {
					_iterator.e(err);
				} finally {
					_iterator.f();
				}
				return [];
			}
		},
		{
			key: "mutateFieldData",
			value: function mutateFieldData(data, field, value) {
				if (_typeof$3(data) !== "object" || typeof field !== "string") return;
				var fields = field.split(".");
				var obj = data;
				for (var i = 0, len = fields.length; i < len; ++i) {
					if (i + 1 - len === 0) {
						obj[fields[i]] = value;
						break;
					}
					if (!obj[fields[i]]) obj[fields[i]] = {};
					obj = obj[fields[i]];
				}
			}
		},
		{
			key: "getNestedValue",
			value: function getNestedValue(obj, path) {
				return path.split(".").reduce(function(acc, part) {
					return acc && acc[part] !== void 0 ? acc[part] : void 0;
				}, obj);
			}
		},
		{
			key: "absoluteCompare",
			value: function absoluteCompare(objA, objB) {
				var maxDepth = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1;
				var currentDepth = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
				if (!objA || !objB) return true;
				if (currentDepth > maxDepth) return true;
				if (_typeof$3(objA) !== _typeof$3(objB)) return false;
				var aKeys = Object.keys(objA);
				var bKeys = Object.keys(objB);
				if (aKeys.length !== bKeys.length) return false;
				for (var _i = 0, _aKeys = aKeys; _i < _aKeys.length; _i++) {
					var key = _aKeys[_i];
					var aValue = objA[key];
					var bValue = objB[key];
					var isObject = ObjectUtils.isObject(aValue) && ObjectUtils.isObject(bValue);
					var isFunction = ObjectUtils.isFunction(aValue) && ObjectUtils.isFunction(bValue);
					if ((isObject || isFunction) && !this.absoluteCompare(aValue, bValue, maxDepth, currentDepth + 1)) return false;
					if (!isObject && aValue !== bValue) return false;
				}
				return true;
			}
		},
		{
			key: "selectiveCompare",
			value: function selectiveCompare(a, b, keysToCompare) {
				var maxDepth = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 1;
				if (a === b) return true;
				if (!a || !b || _typeof$3(a) !== "object" || _typeof$3(b) !== "object") return false;
				if (!keysToCompare) return this.absoluteCompare(a, b, 1);
				var _iterator2 = _createForOfIteratorHelper(keysToCompare), _step2;
				try {
					for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
						var key = _step2.value;
						var aValue = this.getNestedValue(a, key);
						var bValue = this.getNestedValue(b, key);
						var isObject = _typeof$3(aValue) === "object" && aValue !== null && _typeof$3(bValue) === "object" && bValue !== null;
						if (isObject && !this.absoluteCompare(aValue, bValue, maxDepth)) return false;
						if (!isObject && aValue !== bValue) return false;
					}
				} catch (err) {
					_iterator2.e(err);
				} finally {
					_iterator2.f();
				}
				return true;
			}
		}
	]);
}();
var lastId = 0;
function UniqueComponentId() {
	var prefix = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "pr_id_";
	lastId++;
	return "".concat(prefix).concat(lastId);
}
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
			_defineProperty$3(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$2(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
var IconUtils = /*#__PURE__*/ function() {
	function IconUtils() {
		_classCallCheck$1(this, IconUtils);
	}
	return _createClass$1(IconUtils, null, [{
		key: "getJSXIcon",
		value: function getJSXIcon(icon) {
			var iconProps = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
			var options = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
			var content = null;
			if (icon !== null) {
				var iconType = _typeof$3(icon);
				var className = classNames(iconProps.className, iconType === "string" && icon);
				content = /*#__PURE__*/ import_react.createElement("span", _extends$3({}, iconProps, {
					className,
					key: UniqueComponentId("icon")
				}));
				if (iconType !== "string") {
					var defaultContentOptions = _objectSpread$2({
						iconProps,
						element: content
					}, options);
					return ObjectUtils.getJSXElement(icon, defaultContentOptions);
				}
			}
			return content;
		}
	}]);
}();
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
/**
* Merges properties together taking an Array of props and merging into one single set of
* properties. The options can contain a "classNameMergeFunction" which can be something
* like Tailwind Merge for properly merging Tailwind classes.
*
* @param {object[]} props the array of object properties to merge
* @param {*} options either empty or could contain a custom merge function like TailwindMerge
* @returns the single properties value after merging
*/
function mergeProps(props) {
	var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
	if (!props) return;
	var isFunction = function isFunction(obj) {
		return typeof obj === "function";
	};
	var classNameMergeFunction = options.classNameMergeFunction;
	var hasMergeFunction = isFunction(classNameMergeFunction);
	return props.reduce(function(merged, ps) {
		if (!ps) return merged;
		var _loop = function _loop() {
			var value = ps[key];
			if (key === "style") merged.style = _objectSpread$3(_objectSpread$3({}, merged.style), ps.style);
			else if (key === "className") {
				var newClassName = "";
				if (hasMergeFunction) newClassName = classNameMergeFunction(merged.className, ps.className);
				else newClassName = [merged.className, ps.className].join(" ").trim();
				merged.className = newClassName || void 0;
			} else if (isFunction(value)) {
				var existingFn = merged[key];
				merged[key] = existingFn ? function() {
					existingFn.apply(void 0, arguments);
					value.apply(void 0, arguments);
				} : value;
			} else merged[key] = value;
		};
		for (var key in ps) _loop();
		return merged;
	}, {});
}
function handler() {
	var zIndexes = [];
	var generateZIndex = function generateZIndex(key, autoZIndex) {
		var baseZIndex = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 999;
		var lastZIndex = getLastZIndex(key, autoZIndex, baseZIndex);
		var newZIndex = lastZIndex.value + (lastZIndex.key === key ? 0 : baseZIndex) + 1;
		zIndexes.push({
			key,
			value: newZIndex
		});
		return newZIndex;
	};
	var revertZIndex = function revertZIndex(zIndex) {
		zIndexes = zIndexes.filter(function(obj) {
			return obj.value !== zIndex;
		});
	};
	var getCurrentZIndex = function getCurrentZIndex(key, autoZIndex) {
		return getLastZIndex(key, autoZIndex).value;
	};
	var getLastZIndex = function getLastZIndex(key, autoZIndex) {
		var baseZIndex = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0;
		return _toConsumableArray$2(zIndexes).reverse().find(function(obj) {
			return autoZIndex ? true : obj.key === key;
		}) || {
			key,
			value: baseZIndex
		};
	};
	return {
		get: function getZIndex(el) {
			return el ? parseInt(el.style.zIndex, 10) || 0 : 0;
		},
		set: function set(key, el, autoZIndex, baseZIndex) {
			if (el) el.style.zIndex = String(generateZIndex(key, autoZIndex, baseZIndex));
		},
		clear: function clear(el) {
			if (el) {
				revertZIndex(ZIndexUtils.get(el));
				el.style.zIndex = "";
			}
		},
		getCurrent: function getCurrent(key, autoZIndex) {
			return getCurrentZIndex(key, autoZIndex);
		}
	};
}
var ZIndexUtils = handler();
// node_modules/primereact/api/api.esm.js
var FilterMatchMode = Object.freeze({
	STARTS_WITH: "startsWith",
	CONTAINS: "contains",
	NOT_CONTAINS: "notContains",
	ENDS_WITH: "endsWith",
	EQUALS: "equals",
	NOT_EQUALS: "notEquals",
	IN: "in",
	NOT_IN: "notIn",
	LESS_THAN: "lt",
	LESS_THAN_OR_EQUAL_TO: "lte",
	GREATER_THAN: "gt",
	GREATER_THAN_OR_EQUAL_TO: "gte",
	BETWEEN: "between",
	DATE_IS: "dateIs",
	DATE_IS_NOT: "dateIsNot",
	DATE_BEFORE: "dateBefore",
	DATE_AFTER: "dateAfter",
	CUSTOM: "custom"
});
Object.freeze({
	AND: "and",
	OR: "or"
});
function _typeof$2(o) {
	"@babel/helpers - typeof";
	return _typeof$2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$2(o);
}
function toPrimitive$2(t, r) {
	if ("object" != _typeof$2(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof$2(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
function toPropertyKey$2(t) {
	var i = toPrimitive$2(t, "string");
	return "symbol" == _typeof$2(i) ? i : i + "";
}
function _defineProperty$2(e, r, t) {
	return (r = toPropertyKey$2(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
function _defineProperties(e, r) {
	for (var t = 0; t < r.length; t++) {
		var o = r[t];
		o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, toPropertyKey$2(o.key), o);
	}
}
function _createClass(e, r, t) {
	return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function _classCallCheck(a, n) {
	if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
/**
* @deprecated please use PrimeReactContext
*/
var PrimeReact$1 = /*#__PURE__*/ _createClass(function PrimeReact() {
	_classCallCheck(this, PrimeReact);
});
_defineProperty$2(PrimeReact$1, "ripple", false);
_defineProperty$2(PrimeReact$1, "inputStyle", "outlined");
_defineProperty$2(PrimeReact$1, "locale", "en");
_defineProperty$2(PrimeReact$1, "appendTo", null);
_defineProperty$2(PrimeReact$1, "cssTransition", true);
_defineProperty$2(PrimeReact$1, "autoZIndex", true);
_defineProperty$2(PrimeReact$1, "hideOverlaysOnDocumentScrolling", false);
_defineProperty$2(PrimeReact$1, "nonce", null);
_defineProperty$2(PrimeReact$1, "nullSortOrder", 1);
_defineProperty$2(PrimeReact$1, "zIndex", {
	modal: 1100,
	overlay: 1e3,
	menu: 1e3,
	tooltip: 1100,
	toast: 1200
});
_defineProperty$2(PrimeReact$1, "pt", void 0);
_defineProperty$2(PrimeReact$1, "filterMatchModeOptions", {
	text: [
		FilterMatchMode.STARTS_WITH,
		FilterMatchMode.CONTAINS,
		FilterMatchMode.NOT_CONTAINS,
		FilterMatchMode.ENDS_WITH,
		FilterMatchMode.EQUALS,
		FilterMatchMode.NOT_EQUALS
	],
	numeric: [
		FilterMatchMode.EQUALS,
		FilterMatchMode.NOT_EQUALS,
		FilterMatchMode.LESS_THAN,
		FilterMatchMode.LESS_THAN_OR_EQUAL_TO,
		FilterMatchMode.GREATER_THAN,
		FilterMatchMode.GREATER_THAN_OR_EQUAL_TO
	],
	date: [
		FilterMatchMode.DATE_IS,
		FilterMatchMode.DATE_IS_NOT,
		FilterMatchMode.DATE_BEFORE,
		FilterMatchMode.DATE_AFTER
	]
});
_defineProperty$2(PrimeReact$1, "changeTheme", function(currentTheme, newTheme, linkElementId, callback) {
	var _linkElement$parentNo;
	var linkElement = document.getElementById(linkElementId);
	if (!linkElement) throw Error("Element with id ".concat(linkElementId, " not found."));
	var newThemeUrl = linkElement.getAttribute("href").replace(currentTheme, newTheme);
	var newLinkElement = document.createElement("link");
	newLinkElement.setAttribute("rel", "stylesheet");
	newLinkElement.setAttribute("id", linkElementId);
	newLinkElement.setAttribute("href", newThemeUrl);
	newLinkElement.addEventListener("load", function() {
		if (callback) callback();
	});
	(_linkElement$parentNo = linkElement.parentNode) === null || _linkElement$parentNo === void 0 || _linkElement$parentNo.replaceChild(newLinkElement, linkElement);
});
Object.freeze({
	SUCCESS: "success",
	INFO: "info",
	WARN: "warn",
	ERROR: "error",
	SECONDARY: "secondary",
	CONTRAST: "contrast"
});
Object.freeze({
	ADDRESS_BOOK: "pi pi-address-book",
	ALIGN_CENTER: "pi pi-align-center",
	ALIGN_JUSTIFY: "pi pi-align-justify",
	ALIGN_LEFT: "pi pi-align-left",
	ALIGN_RIGHT: "pi pi-align-right",
	AMAZON: "pi pi-amazon",
	ANDROID: "pi pi-android",
	ANGLE_DOUBLE_DOWN: "pi pi-angle-double-down",
	ANGLE_DOUBLE_LEFT: "pi pi-angle-double-left",
	ANGLE_DOUBLE_RIGHT: "pi pi-angle-double-right",
	ANGLE_DOUBLE_UP: "pi pi-angle-double-up",
	ANGLE_DOWN: "pi pi-angle-down",
	ANGLE_LEFT: "pi pi-angle-left",
	ANGLE_RIGHT: "pi pi-angle-right",
	ANGLE_UP: "pi pi-angle-up",
	APPLE: "pi pi-apple",
	ARROW_CIRCLE_DOWN: "pi pi-arrow-circle-down",
	ARROW_CIRCLE_LEFT: "pi pi-arrow-circle-left",
	ARROW_CIRCLE_RIGHT: "pi pi-arrow-circle-right",
	ARROW_CIRCLE_UP: "pi pi-arrow-circle-up",
	ARROW_DOWN_LEFT_AND_ARROW_UP_RIGHT_TO_CENTER: "pi pi-arrow-down-left-and-arrow-up-right-to-center",
	ARROW_DOWN_LEFT: "pi pi-arrow-down-left",
	ARROW_DOWN_RIGHT: "pi pi-arrow-down-right",
	ARROW_DOWN: "pi pi-arrow-down",
	ARROW_LEFT: "pi pi-arrow-left",
	ARROW_RIGHT_ARROW_LEFT: "pi pi-arrow-right-arrow-left",
	ARROW_RIGHT: "pi pi-arrow-right",
	ARROW_UP_LEFT: "pi pi-arrow-up-left",
	ARROW_UP_RIGHT_AND_ARROW_DOWN_LEFT_FROM_CENTER: "pi pi-arrow-up-right-and-arrow-down-left-from-center",
	ARROW_UP_RIGHT: "pi pi-arrow-up-right",
	ARROW_UP: "pi pi-arrow-up",
	ARROWS_ALT: "pi pi-arrows-alt",
	ARROWS_H: "pi pi-arrows-h",
	ARROWS_V: "pi pi-arrows-v",
	ASTERISK: "pi pi-asterisk",
	AT: "pi pi-at",
	BACKWARD: "pi pi-backward",
	BAN: "pi pi-ban",
	BARCODE: "pi pi-barcode",
	BARS: "pi pi-bars",
	BELL_SLASH: "pi pi-bell-slash",
	BELL: "pi pi-bell",
	BITCOIN: "pi pi-bitcoin",
	BOLT: "pi pi-bolt",
	BOOK: "pi pi-book",
	BOOKMARK_FILL: "pi pi-bookmark-fill",
	BOOKMARK: "pi pi-bookmark",
	BOX: "pi pi-box",
	BRIEFCASE: "pi pi-briefcase",
	BUILDING_COLUMNS: "pi pi-building-columns",
	BUILDING: "pi pi-building",
	BULLSEYE: "pi pi-bullseye",
	CALCULATOR: "pi pi-calculator",
	CALENDAR_CLOCK: "pi pi-calendar-clock",
	CALENDAR_MINUS: "pi pi-calendar-minus",
	CALENDAR_PLUS: "pi pi-calendar-plus",
	CALENDAR_TIMES: "pi pi-calendar-times",
	CALENDAR: "pi pi-calendar",
	CAMERA: "pi pi-camera",
	CAR: "pi pi-car",
	CARET_DOWN: "pi pi-caret-down",
	CARET_LEFT: "pi pi-caret-left",
	CARET_RIGHT: "pi pi-caret-right",
	CARET_UP: "pi pi-caret-up",
	CART_ARROW_DOWN: "pi pi-cart-arrow-down",
	CART_MINUS: "pi pi-cart-minus",
	CART_PLUS: "pi pi-cart-plus",
	CHART_BAR: "pi pi-chart-bar",
	CHART_LINE: "pi pi-chart-line",
	CHART_PIE: "pi pi-chart-pie",
	CHART_SCATTER: "pi pi-chart-scatter",
	CHECK_CIRCLE: "pi pi-check-circle",
	CHECK_SQUARE: "pi pi-check-square",
	CHECK: "pi pi-check",
	CHEVRON_CIRCLE_DOWN: "pi pi-chevron-circle-down",
	CHEVRON_CIRCLE_LEFT: "pi pi-chevron-circle-left",
	CHEVRON_CIRCLE_RIGHT: "pi pi-chevron-circle-right",
	CHEVRON_CIRCLE_UP: "pi pi-chevron-circle-up",
	CHEVRON_DOWN: "pi pi-chevron-down",
	CHEVRON_LEFT: "pi pi-chevron-left",
	CHEVRON_RIGHT: "pi pi-chevron-right",
	CHEVRON_UP: "pi pi-chevron-up",
	CIRCLE_FILL: "pi pi-circle-fill",
	CIRCLE_OFF: "pi pi-circle-off",
	CIRCLE_ON: "pi pi-circle-on",
	CIRCLE: "pi pi-circle",
	CLIPBOARD: "pi pi-clipboard",
	CLOCK: "pi pi-clock",
	CLONE: "pi pi-clone",
	CLOUD_DOWNLOAD: "pi pi-cloud-download",
	CLOUD_UPLOAD: "pi pi-cloud-upload",
	CLOUD: "pi pi-cloud",
	CODE: "pi pi-code",
	COG: "pi pi-cog",
	COMMENT: "pi pi-comment",
	COMMENTS: "pi pi-comments",
	COMPASS: "pi pi-compass",
	COPY: "pi pi-copy",
	CREDIT_CARD: "pi pi-credit-card",
	CROWN: "pi pi-crown",
	DATABASE: "pi pi-database",
	DELETE_LEFT: "pi pi-delete-left",
	DESKTOP: "pi pi-desktop",
	DIRECTIONS_ALT: "pi pi-directions-alt",
	DIRECTIONS: "pi pi-directions",
	DISCORD: "pi pi-discord",
	DOLLAR: "pi pi-dollar",
	DOWNLOAD: "pi pi-download",
	EJECT: "pi pi-eject",
	ELLIPSIS_H: "pi pi-ellipsis-h",
	ELLIPSIS_V: "pi pi-ellipsis-v",
	ENVELOPE: "pi pi-envelope",
	EQUALS: "pi pi-equals",
	ERASER: "pi pi-eraser",
	ETHEREUM: "pi pi-ethereum",
	EURO: "pi pi-euro",
	EXCLAMATION_CIRCLE: "pi pi-exclamation-circle",
	EXCLAMATION_TRIANGLE: "pi pi-exclamation-triangle",
	EXPAND: "pi pi-expand",
	EXTERNAL_LINK: "pi pi-external-link",
	EYE_SLASH: "pi pi-eye-slash",
	EYE: "pi pi-eye",
	FACE_SMILE: "pi pi-face-smile",
	FACEBOOK: "pi pi-facebook",
	FAST_BACKWARD: "pi pi-fast-backward",
	FAST_FORWARD: "pi pi-fast-forward",
	FILE_ARROW_UP: "pi pi-file-arrow-up",
	FILE_CHECK: "pi pi-file-check",
	FILE_EDIT: "pi pi-file-edit",
	FILE_EXCEL: "pi pi-file-excel",
	FILE_EXPORT: "pi pi-file-export",
	FILE_IMPORT: "pi pi-file-import",
	FILE_O: "pi pi-file-o",
	FILE_PDF: "pi pi-file-pdf",
	FILE_PLUS: "pi pi-file-plus",
	FILE_WORD: "pi pi-file-word",
	FILE: "pi pi-file",
	FILTER_FILL: "pi pi-filter-fill",
	FILTER_SLASH: "pi pi-filter-slash",
	FILTER: "pi pi-filter",
	FLAG_FILL: "pi pi-flag-fill",
	FLAG: "pi pi-flag",
	FOLDER_OPEN: "pi pi-folder-open",
	FOLDER_PLUS: "pi pi-folder-plus",
	FOLDER: "pi pi-folder",
	FORWARD: "pi pi-forward",
	GAUGE: "pi pi-gauge",
	GIFT: "pi pi-gift",
	GITHUB: "pi pi-github",
	GLOBE: "pi pi-globe",
	GOOGLE: "pi pi-google",
	GRADUATION_CAP: "pi pi-graduation-cap",
	HAMMER: "pi pi-hammer",
	HASHTAG: "pi pi-hashtag",
	HEADPHONES: "pi pi-headphones",
	HEART_FILL: "pi pi-heart-fill",
	HEART: "pi pi-heart",
	HISTORY: "pi pi-history",
	HOME: "pi pi-home",
	HOURGLASS: "pi pi-hourglass",
	ID_CARD: "pi pi-id-card",
	IMAGE: "pi pi-image",
	IMAGES: "pi pi-images",
	INBOX: "pi pi-inbox",
	INDIAN_RUPEE: "pi pi-indian-rupee",
	INFO_CIRCLE: "pi pi-info-circle",
	INFO: "pi pi-info",
	INSTAGRAM: "pi pi-instagram",
	KEY: "pi pi-key",
	LANGUAGE: "pi pi-language",
	LIGHTBULB: "pi pi-lightbulb",
	LINK: "pi pi-link",
	LINKEDIN: "pi pi-linkedin",
	LIST_CHECK: "pi pi-list-check",
	LIST: "pi pi-list",
	LOCK_OPEN: "pi pi-lock-open",
	LOCK: "pi pi-lock",
	MAP_MARKER: "pi pi-map-marker",
	MAP: "pi pi-map",
	MARS: "pi pi-mars",
	MEGAPHONE: "pi pi-megaphone",
	MICROCHIP_AI: "pi pi-microchip-ai",
	MICROCHIP: "pi pi-microchip",
	MICROPHONE: "pi pi-microphone",
	MICROSOFT: "pi pi-microsoft",
	MINUS_CIRCLE: "pi pi-minus-circle",
	MINUS: "pi pi-minus",
	MOBILE: "pi pi-mobile",
	MONEY_BILL: "pi pi-money-bill",
	MOON: "pi pi-moon",
	OBJECTS_COLUMN: "pi pi-objects-column",
	PALETTE: "pi pi-palette",
	PAPERCLIP: "pi pi-paperclip",
	PAUSE_CIRCLE: "pi pi-pause-circle",
	PAUSE: "pi pi-pause",
	PAYPAL: "pi pi-paypal",
	PEN_TO_SQUARE: "pi pi-pen-to-square",
	PENCIL: "pi pi-pencil",
	PERCENTAGE: "pi pi-percentage",
	PHONE: "pi pi-phone",
	PINTEREST: "pi pi-pinterest",
	PLAY_CIRCLE: "pi pi-play-circle",
	PLAY: "pi pi-play",
	PLUS_CIRCLE: "pi pi-plus-circle",
	PLUS: "pi pi-plus",
	POUND: "pi pi-pound",
	POWER_OFF: "pi pi-power-off",
	PRIME: "pi pi-prime",
	PRINT: "pi pi-print",
	QRCODE: "pi pi-qrcode",
	QUESTION_CIRCLE: "pi pi-question-circle",
	QUESTION: "pi pi-question",
	RECEIPT: "pi pi-receipt",
	REDDIT: "pi pi-reddit",
	REFRESH: "pi pi-refresh",
	REPLAY: "pi pi-replay",
	REPLY: "pi pi-reply",
	SAVE: "pi pi-save",
	SEARCH_MINUS: "pi pi-search-minus",
	SEARCH_PLUS: "pi pi-search-plus",
	SEARCH: "pi pi-search",
	SEND: "pi pi-send",
	SERVER: "pi pi-server",
	SHARE_ALT: "pi pi-share-alt",
	SHIELD: "pi pi-shield",
	SHOP: "pi pi-shop",
	SHOPPING_BAG: "pi pi-shopping-bag",
	SHOPPING_CART: "pi pi-shopping-cart",
	SIGN_IN: "pi pi-sign-in",
	SIGN_OUT: "pi pi-sign-out",
	SITEMAP: "pi pi-sitemap",
	SLACK: "pi pi-slack",
	SLIDERS_H: "pi pi-sliders-h",
	SLIDERS_V: "pi pi-sliders-v",
	SORT_ALPHA_DOWN_ALT: "pi pi-sort-alpha-down-alt",
	SORT_ALPHA_DOWN: "pi pi-sort-alpha-down",
	SORT_ALPHA_UP_ALT: "pi pi-sort-alpha-up-alt",
	SORT_ALPHA_UP: "pi pi-sort-alpha-up",
	SORT_ALT_SLASH: "pi pi-sort-alt-slash",
	SORT_ALT: "pi pi-sort-alt",
	SORT_AMOUNT_DOWN_ALT: "pi pi-sort-amount-down-alt",
	SORT_AMOUNT_DOWN: "pi pi-sort-amount-down",
	SORT_AMOUNT_UP_ALT: "pi pi-sort-amount-up-alt",
	SORT_AMOUNT_UP: "pi pi-sort-amount-up",
	SORT_DOWN_FILL: "pi pi-sort-down-fill",
	SORT_DOWN: "pi pi-sort-down",
	SORT_NUMERIC_DOWN_ALT: "pi pi-sort-numeric-down-alt",
	SORT_NUMERIC_DOWN: "pi pi-sort-numeric-down",
	SORT_NUMERIC_UP_ALT: "pi pi-sort-numeric-up-alt",
	SORT_NUMERIC_UP: "pi pi-sort-numeric-up",
	SORT_UP_FILL: "pi pi-sort-up-fill",
	SORT_UP: "pi pi-sort-up",
	SORT: "pi pi-sort",
	SPARKLES: "pi pi-sparkles",
	SPINNER_DOTTED: "pi pi-spinner-dotted",
	SPINNER: "pi pi-spinner",
	STAR_FILL: "pi pi-star-fill",
	STAR_HALF_FILL: "pi pi-star-half-fill",
	STAR_HALF: "pi pi-star-half",
	STAR: "pi pi-star",
	STEP_BACKWARD_ALT: "pi pi-step-backward-alt",
	STEP_BACKWARD: "pi pi-step-backward",
	STEP_FORWARD_ALT: "pi pi-step-forward-alt",
	STEP_FORWARD: "pi pi-step-forward",
	STOP_CIRCLE: "pi pi-stop-circle",
	STOP: "pi pi-stop",
	STOPWATCH: "pi pi-stopwatch",
	SUN: "pi pi-sun",
	SYNC: "pi pi-sync",
	TABLE: "pi pi-table",
	TABLET: "pi pi-tablet",
	TAG: "pi pi-tag",
	TAGS: "pi pi-tags",
	TELEGRAM: "pi pi-telegram",
	TH_LARGE: "pi pi-th-large",
	THUMBS_DOWN_FILL: "pi pi-thumbs-down-fill",
	THUMBS_DOWN: "pi pi-thumbs-down",
	THUMBS_UP_FILL: "pi pi-thumbs-up-fill",
	THUMBS_UP: "pi pi-thumbs-up",
	THUMBTACK: "pi pi-thumbtack",
	TICKET: "pi pi-ticket",
	TIKTOK: "pi pi-tiktok",
	TIMES_CIRCLE: "pi pi-times-circle",
	TIMES: "pi pi-times",
	TRASH: "pi pi-trash",
	TROPHY: "pi pi-trophy",
	TRUCK: "pi pi-truck",
	TURKISH_LIRA: "pi pi-turkish-lira",
	TWITCH: "pi pi-twitch",
	TWITTER: "pi pi-twitter",
	UNDO: "pi pi-undo",
	UNLOCK: "pi pi-unlock",
	UPLOAD: "pi pi-upload",
	USER_EDIT: "pi pi-user-edit",
	USER_MINUS: "pi pi-user-minus",
	USER_PLUS: "pi pi-user-plus",
	USER: "pi pi-user",
	USERS: "pi pi-users",
	VENUS: "pi pi-venus",
	VERIFIED: "pi pi-verified",
	VIDEO: "pi pi-video",
	VIMEO: "pi pi-vimeo",
	VOLUME_DOWN: "pi pi-volume-down",
	VOLUME_OFF: "pi pi-volume-off",
	VOLUME_UP: "pi pi-volume-up",
	WALLET: "pi pi-wallet",
	WAREHOUSE: "pi pi-warehouse",
	WAVE_PULSE: "pi pi-wave-pulse",
	WHATSAPP: "pi pi-whatsapp",
	WIFI: "pi pi-wifi",
	WINDOW_MAXIMIZE: "pi pi-window-maximize",
	WINDOW_MINIMIZE: "pi pi-window-minimize",
	WRENCH: "pi pi-wrench",
	YOUTUBE: "pi pi-youtube"
});
Object.freeze({
	DESC: -1,
	UNSORTED: 0,
	ASC: 1
});
var PrimeReactContext = /*#__PURE__*/ import_react.createContext();
var PrimeReact = PrimeReact$1;
// node_modules/primereact/hooks/hooks.esm.js
function _arrayWithHoles$1(r) {
	if (Array.isArray(r)) return r;
}
function _iterableToArrayLimit$1(r, l) {
	var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (null != t) {
		var e, n, i, u, a = [], f = !0, o = !1;
		try {
			if (i = (t = t.call(r)).next, 0 === l) {
				if (Object(t) !== t) return;
				f = !1;
			} else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
		} catch (r) {
			o = !0, n = r;
		} finally {
			try {
				if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
			} finally {
				if (o) throw n;
			}
		}
		return a;
	}
}
function _arrayLikeToArray$2(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
function _unsupportedIterableToArray$2(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray$2(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$2(r, a) : void 0;
	}
}
function _nonIterableRest$1() {
	throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _slicedToArray$1(r, e) {
	return _arrayWithHoles$1(r) || _iterableToArrayLimit$1(r, e) || _unsupportedIterableToArray$2(r, e) || _nonIterableRest$1();
}
var useUnmountEffect = function useUnmountEffect(fn) {
	return import_react.useEffect(function() {
		return fn;
	}, []);
};
/**
* Hook to merge properties including custom merge function for things like Tailwind merge.
*/
var useMergeProps = function useMergeProps() {
	var context = (0, import_react.useContext)(PrimeReactContext);
	return function() {
		for (var _len = arguments.length, props = new Array(_len), _key = 0; _key < _len; _key++) props[_key] = arguments[_key];
		return mergeProps(props, context === null || context === void 0 ? void 0 : context.ptOptions);
	};
};
/**
* Custom hook to run a mount effect only once.
* @param {*} fn the callback function
* @returns the hook
*/
var useMountEffect = function useMountEffect(fn) {
	var mounted = import_react.useRef(false);
	return import_react.useEffect(function() {
		if (!mounted.current) {
			mounted.current = true;
			return fn && fn();
		}
	}, []);
};
var _id = 0;
var useStyle = function useStyle(css) {
	var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
	var _useState2 = _slicedToArray$1((0, import_react.useState)(false), 2), isLoaded = _useState2[0], setIsLoaded = _useState2[1];
	var styleRef = (0, import_react.useRef)(null);
	var context = (0, import_react.useContext)(PrimeReactContext);
	var defaultDocument = DomHandler.isClient() ? window.document : void 0;
	var _options$document = options.document, document = _options$document === void 0 ? defaultDocument : _options$document, _options$manual = options.manual, manual = _options$manual === void 0 ? false : _options$manual, _options$name = options.name, name = _options$name === void 0 ? "style_".concat(++_id) : _options$name, _options$id = options.id, id = _options$id === void 0 ? void 0 : _options$id, _options$media = options.media, media = _options$media === void 0 ? void 0 : _options$media;
	var getCurrentStyleRef = function getCurrentStyleRef(styleContainer) {
		var existingStyle = styleContainer.querySelector("style[data-primereact-style-id=\"".concat(name, "\"]"));
		if (existingStyle) return existingStyle;
		if (id !== void 0) {
			var existingElement = document.getElementById(id);
			if (existingElement) return existingElement;
		}
		return document.createElement("style");
	};
	var update = function update(newCSS) {
		isLoaded && css !== newCSS && (styleRef.current.textContent = newCSS);
	};
	var load = function load() {
		if (!document || isLoaded) return;
		var styleContainer = (context === null || context === void 0 ? void 0 : context.styleContainer) || document.head;
		styleRef.current = getCurrentStyleRef(styleContainer);
		if (!styleRef.current.isConnected) {
			styleRef.current.type = "text/css";
			if (id) styleRef.current.id = id;
			if (media) styleRef.current.media = media;
			DomHandler.addNonce(styleRef.current, context && context.nonce || PrimeReact.nonce);
			styleContainer.appendChild(styleRef.current);
			if (name) styleRef.current.setAttribute("data-primereact-style-id", name);
		}
		styleRef.current.textContent = css;
		setIsLoaded(true);
	};
	var unload = function unload() {
		if (!document || !styleRef.current) return;
		DomHandler.removeInlineStyle(styleRef.current);
		setIsLoaded(false);
	};
	(0, import_react.useEffect)(function() {
		if (!manual) load();
	}, [manual]);
	return {
		id,
		name,
		update,
		unload,
		load,
		isLoaded
	};
};
var useUpdateEffect = function useUpdateEffect(fn, deps) {
	var mounted = import_react.useRef(false);
	return import_react.useEffect(function() {
		if (!mounted.current) {
			mounted.current = true;
			return;
		}
		return fn && fn();
	}, deps);
};
// node_modules/primereact/componentbase/componentbase.esm.js
function _arrayLikeToArray$1(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
function _arrayWithoutHoles$1(r) {
	if (Array.isArray(r)) return _arrayLikeToArray$1(r);
}
function _iterableToArray$1(r) {
	if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
}
function _unsupportedIterableToArray$1(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray$1(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$1(r, a) : void 0;
	}
}
function _nonIterableSpread$1() {
	throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _toConsumableArray$1(r) {
	return _arrayWithoutHoles$1(r) || _iterableToArray$1(r) || _unsupportedIterableToArray$1(r) || _nonIterableSpread$1();
}
function _typeof$1(o) {
	"@babel/helpers - typeof";
	return _typeof$1 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$1(o);
}
function toPrimitive$1(t, r) {
	if ("object" != _typeof$1(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof$1(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
function toPropertyKey$1(t) {
	var i = toPrimitive$1(t, "string");
	return "symbol" == _typeof$1(i) ? i : i + "";
}
function _defineProperty$1(e, r, t) {
	return (r = toPropertyKey$1(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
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
var baseStyle = "\n.p-hidden-accessible {\n    border: 0;\n    clip: rect(0 0 0 0);\n    height: 1px;\n    margin: -1px;\n    opacity: 0;\n    overflow: hidden;\n    padding: 0;\n    pointer-events: none;\n    position: absolute;\n    white-space: nowrap;\n    width: 1px;\n}\n\n.p-overflow-hidden {\n    overflow: hidden;\n    padding-right: var(--scrollbar-width);\n}\n";
var commonStyle = "\n@layer primereact {\n    .p-component, .p-component * {\n        box-sizing: border-box;\n    }\n\n    .p-hidden {\n        display: none;\n    }\n\n    .p-hidden-space {\n        visibility: hidden;\n    }\n\n    .p-reset {\n        margin: 0;\n        padding: 0;\n        border: 0;\n        outline: 0;\n        text-decoration: none;\n        font-size: 100%;\n        list-style: none;\n    }\n\n    .p-disabled, .p-disabled * {\n        cursor: default;\n        pointer-events: none;\n        user-select: none;\n    }\n\n    .p-component-overlay {\n        position: fixed;\n        top: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n    }\n\n    .p-unselectable-text {\n        user-select: none;\n    }\n\n    .p-scrollbar-measure {\n        width: 100px;\n        height: 100px;\n        overflow: scroll;\n        position: absolute;\n        top: -9999px;\n    }\n\n    @-webkit-keyframes p-fadein {\n      0%   { opacity: 0; }\n      100% { opacity: 1; }\n    }\n    @keyframes p-fadein {\n      0%   { opacity: 0; }\n      100% { opacity: 1; }\n    }\n\n    .p-link {\n        text-align: left;\n        background-color: transparent;\n        margin: 0;\n        padding: 0;\n        border: none;\n        cursor: pointer;\n        user-select: none;\n    }\n\n    .p-link:disabled {\n        cursor: default;\n    }\n\n    /* Non react overlay animations */\n    .p-connected-overlay {\n        opacity: 0;\n        transform: scaleY(0.8);\n        transition: transform .12s cubic-bezier(0, 0, 0.2, 1), opacity .12s cubic-bezier(0, 0, 0.2, 1);\n    }\n\n    .p-connected-overlay-visible {\n        opacity: 1;\n        transform: scaleY(1);\n    }\n\n    .p-connected-overlay-hidden {\n        opacity: 0;\n        transform: scaleY(1);\n        transition: opacity .1s linear;\n    }\n\n    /* React based overlay animations */\n    .p-connected-overlay-enter {\n        opacity: 0;\n        transform: scaleY(0.8);\n    }\n\n    .p-connected-overlay-enter-active {\n        opacity: 1;\n        transform: scaleY(1);\n        transition: transform .12s cubic-bezier(0, 0, 0.2, 1), opacity .12s cubic-bezier(0, 0, 0.2, 1);\n    }\n\n    .p-connected-overlay-enter-done {\n        transform: none;\n    }\n\n    .p-connected-overlay-exit {\n        opacity: 1;\n    }\n\n    .p-connected-overlay-exit-active {\n        opacity: 0;\n        transition: opacity .1s linear;\n    }\n\n    /* Toggleable Content */\n    .p-toggleable-content-enter {\n        max-height: 0;\n    }\n\n    .p-toggleable-content-enter-active {\n        overflow: hidden;\n        max-height: 1000px;\n        transition: max-height 1s ease-in-out;\n    }\n\n    .p-toggleable-content-enter-done {\n        transform: none;\n    }\n\n    .p-toggleable-content-exit {\n        max-height: 1000px;\n    }\n\n    .p-toggleable-content-exit-active {\n        overflow: hidden;\n        max-height: 0;\n        transition: max-height 0.45s cubic-bezier(0, 1, 0, 1);\n    }\n\n    /* @todo Refactor */\n    .p-menu .p-menuitem-link {\n        cursor: pointer;\n        display: flex;\n        align-items: center;\n        text-decoration: none;\n        overflow: hidden;\n        position: relative;\n    }\n\n    ".concat("\n.p-button {\n    margin: 0;\n    display: inline-flex;\n    cursor: pointer;\n    user-select: none;\n    align-items: center;\n    vertical-align: bottom;\n    text-align: center;\n    overflow: hidden;\n    position: relative;\n}\n\n.p-button-label {\n    flex: 1 1 auto;\n}\n\n.p-button-icon {\n    pointer-events: none;\n}\n\n.p-button-icon-right {\n    order: 1;\n}\n\n.p-button:disabled {\n    cursor: default;\n}\n\n.p-button-icon-only {\n    justify-content: center;\n}\n\n.p-button-icon-only .p-button-label {\n    visibility: hidden;\n    width: 0;\n    flex: 0 0 auto;\n}\n\n.p-button-vertical {\n    flex-direction: column;\n}\n\n.p-button-icon-bottom {\n    order: 2;\n}\n\n.p-button-group .p-button {\n    margin: 0;\n}\n\n.p-button-group .p-button:not(:last-child) {\n    border-right: 0 none;\n}\n\n.p-button-group .p-button:not(:first-of-type):not(:last-of-type) {\n    border-radius: 0;\n}\n\n.p-button-group .p-button:first-of-type {\n    border-top-right-radius: 0;\n    border-bottom-right-radius: 0;\n}\n\n.p-button-group .p-button:last-of-type {\n    border-top-left-radius: 0;\n    border-bottom-left-radius: 0;\n}\n\n.p-button-group .p-button:focus {\n    position: relative;\n    z-index: 1;\n}\n\n.p-button-group-single .p-button:first-of-type {\n    border-top-right-radius: var(--border-radius) !important;\n    border-bottom-right-radius: var(--border-radius) !important;\n}\n\n.p-button-group-single .p-button:last-of-type {\n    border-top-left-radius: var(--border-radius) !important;\n    border-bottom-left-radius: var(--border-radius) !important;\n}\n", "\n    ").concat("\n.p-inputtext {\n    margin: 0;\n}\n\n.p-fluid .p-inputtext {\n    width: 100%;\n}\n\n/* InputGroup */\n.p-inputgroup {\n    display: flex;\n    align-items: stretch;\n    width: 100%;\n}\n\n.p-inputgroup-addon {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n.p-inputgroup .p-float-label {\n    display: flex;\n    align-items: stretch;\n    width: 100%;\n}\n\n.p-inputgroup .p-inputtext,\n.p-fluid .p-inputgroup .p-inputtext,\n.p-inputgroup .p-inputwrapper,\n.p-fluid .p-inputgroup .p-input {\n    flex: 1 1 auto;\n    width: 1%;\n}\n\n/* Floating Label */\n.p-float-label {\n    display: block;\n    position: relative;\n}\n\n.p-float-label label {\n    position: absolute;\n    pointer-events: none;\n    top: 50%;\n    margin-top: -0.5rem;\n    transition-property: all;\n    transition-timing-function: ease;\n    line-height: 1;\n}\n\n.p-float-label textarea ~ label,\n.p-float-label .p-mention ~ label {\n    top: 1rem;\n}\n\n.p-float-label input:focus ~ label,\n.p-float-label input:-webkit-autofill ~ label,\n.p-float-label input.p-filled ~ label,\n.p-float-label textarea:focus ~ label,\n.p-float-label textarea.p-filled ~ label,\n.p-float-label .p-inputwrapper-focus ~ label,\n.p-float-label .p-inputwrapper-filled ~ label,\n.p-float-label .p-tooltip-target-wrapper ~ label {\n    top: -0.75rem;\n    font-size: 12px;\n}\n\n.p-float-label .p-placeholder,\n.p-float-label input::placeholder,\n.p-float-label .p-inputtext::placeholder {\n    opacity: 0;\n    transition-property: all;\n    transition-timing-function: ease;\n}\n\n.p-float-label .p-focus .p-placeholder,\n.p-float-label input:focus::placeholder,\n.p-float-label .p-inputtext:focus::placeholder {\n    opacity: 1;\n    transition-property: all;\n    transition-timing-function: ease;\n}\n\n.p-input-icon-left,\n.p-input-icon-right {\n    position: relative;\n    display: inline-block;\n}\n\n.p-input-icon-left > i,\n.p-input-icon-right > i,\n.p-input-icon-left > svg,\n.p-input-icon-right > svg,\n.p-input-icon-left > .p-input-prefix,\n.p-input-icon-right > .p-input-suffix {\n    position: absolute;\n    top: 50%;\n    margin-top: -0.5rem;\n}\n\n.p-fluid .p-input-icon-left,\n.p-fluid .p-input-icon-right {\n    display: block;\n    width: 100%;\n}\n", "\n    ").concat("\n.p-icon {\n    display: inline-block;\n}\n\n.p-icon-spin {\n    -webkit-animation: p-icon-spin 2s infinite linear;\n    animation: p-icon-spin 2s infinite linear;\n}\n\nsvg.p-icon {\n    pointer-events: auto;\n}\n\nsvg.p-icon g,\n.p-disabled svg.p-icon {\n    pointer-events: none;\n}\n\n@-webkit-keyframes p-icon-spin {\n    0% {\n        -webkit-transform: rotate(0deg);\n        transform: rotate(0deg);\n    }\n    100% {\n        -webkit-transform: rotate(359deg);\n        transform: rotate(359deg);\n    }\n}\n\n@keyframes p-icon-spin {\n    0% {\n        -webkit-transform: rotate(0deg);\n        transform: rotate(0deg);\n    }\n    100% {\n        -webkit-transform: rotate(359deg);\n        transform: rotate(359deg);\n    }\n}\n", "\n}\n");
var ComponentBase = {
	cProps: void 0,
	cParams: void 0,
	cName: void 0,
	defaultProps: {
		pt: void 0,
		ptOptions: void 0,
		unstyled: false
	},
	context: {},
	globalCSS: void 0,
	classes: {},
	styles: "",
	extend: function extend() {
		var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		var css = props.css;
		var defaultProps = _objectSpread$1(_objectSpread$1({}, props.defaultProps), ComponentBase.defaultProps);
		var inlineStyles = {};
		var getProps = function getProps(props) {
			ComponentBase.context = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
			ComponentBase.cProps = props;
			return ObjectUtils.getMergedProps(props, defaultProps);
		};
		var getOtherProps = function getOtherProps(props) {
			return ObjectUtils.getDiffProps(props, defaultProps);
		};
		var getPTValue = function getPTValue() {
			var _ComponentBase$contex;
			var obj = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
			var key = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
			var params = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
			var searchInDefaultPT = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : true;
			if (obj.hasOwnProperty("pt") && obj.pt !== void 0) obj = obj.pt;
			var originalkey = key;
			var isNestedParam = /./g.test(originalkey) && !!params[originalkey.split(".")[0]];
			var fkey = isNestedParam ? ObjectUtils.toFlatCase(originalkey.split(".")[1]) : ObjectUtils.toFlatCase(originalkey);
			var componentName = params.hostName && ObjectUtils.toFlatCase(params.hostName) || params.props && params.props.__TYPE && ObjectUtils.toFlatCase(params.props.__TYPE) || "";
			var isTransition = fkey === "transition";
			var datasetPrefix = "data-pc-";
			var _getHostInstance = function getHostInstance(params) {
				return params !== null && params !== void 0 && params.props ? params.hostName ? params.props.__TYPE === params.hostName ? params.props : _getHostInstance(params.parent) : params.parent : void 0;
			};
			var getPropValue = function getPropValue(name) {
				var _params$props, _getHostInstance2;
				return ((_params$props = params.props) === null || _params$props === void 0 ? void 0 : _params$props[name]) || ((_getHostInstance2 = _getHostInstance(params)) === null || _getHostInstance2 === void 0 ? void 0 : _getHostInstance2[name]);
			};
			ComponentBase.cParams = params;
			ComponentBase.cName = componentName;
			var _ref = getPropValue("ptOptions") || ComponentBase.context.ptOptions || {}, _ref$mergeSections = _ref.mergeSections, mergeSections = _ref$mergeSections === void 0 ? true : _ref$mergeSections, _ref$mergeProps = _ref.mergeProps, useMergeProps = _ref$mergeProps === void 0 ? false : _ref$mergeProps;
			var getPTClassValue = function getPTClassValue() {
				var value = _getOptionValue.apply(void 0, arguments);
				if (Array.isArray(value)) return { className: classNames.apply(void 0, _toConsumableArray$1(value)) };
				if (ObjectUtils.isString(value)) return { className: value };
				if (value !== null && value !== void 0 && value.hasOwnProperty("className") && Array.isArray(value.className)) return { className: classNames.apply(void 0, _toConsumableArray$1(value.className)) };
				return value;
			};
			var globalPT = searchInDefaultPT ? isNestedParam ? _useGlobalPT(getPTClassValue, originalkey, params) : _useDefaultPT(getPTClassValue, originalkey, params) : void 0;
			var self = isNestedParam ? void 0 : _usePT(_getPT(obj, componentName), getPTClassValue, originalkey, params);
			var datasetProps = !isTransition && _objectSpread$1(_objectSpread$1({}, fkey === "root" && _defineProperty$1({}, "".concat(datasetPrefix, "name"), params.props && params.props.__parentMetadata ? ObjectUtils.toFlatCase(params.props.__TYPE) : componentName)), {}, _defineProperty$1({}, "".concat(datasetPrefix, "section"), fkey));
			return mergeSections || !mergeSections && self ? useMergeProps ? mergeProps([
				globalPT,
				self,
				Object.keys(datasetProps).length ? datasetProps : {}
			], { classNameMergeFunction: (_ComponentBase$contex = ComponentBase.context.ptOptions) === null || _ComponentBase$contex === void 0 ? void 0 : _ComponentBase$contex.classNameMergeFunction }) : _objectSpread$1(_objectSpread$1(_objectSpread$1({}, globalPT), self), Object.keys(datasetProps).length ? datasetProps : {}) : _objectSpread$1(_objectSpread$1({}, self), Object.keys(datasetProps).length ? datasetProps : {});
		};
		return _objectSpread$1(_objectSpread$1({
			getProps,
			getOtherProps,
			setMetaData: function setMetaData() {
				var metadata = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
				var props = metadata.props, state = metadata.state;
				var ptm = function ptm() {
					var key = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
					var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
					return getPTValue((props || {}).pt, key, _objectSpread$1(_objectSpread$1({}, metadata), params));
				};
				var ptmo = function ptmo() {
					return getPTValue(arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "", arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, false);
				};
				var isUnstyled = function isUnstyled() {
					return ComponentBase.context.unstyled || PrimeReact.unstyled || props.unstyled;
				};
				return {
					ptm,
					ptmo,
					sx: function sx() {
						var key = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
						var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
						if (arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : true) {
							var _ComponentBase$contex2;
							var self = _getOptionValue(css && css.inlineStyles, key, _objectSpread$1({
								props,
								state
							}, params));
							return mergeProps([_getOptionValue(inlineStyles, key, _objectSpread$1({
								props,
								state
							}, params)), self], { classNameMergeFunction: (_ComponentBase$contex2 = ComponentBase.context.ptOptions) === null || _ComponentBase$contex2 === void 0 ? void 0 : _ComponentBase$contex2.classNameMergeFunction });
						}
					},
					cx: function cx() {
						var key = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
						var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
						return !isUnstyled() ? _getOptionValue(css && css.classes, key, _objectSpread$1({
							props,
							state
						}, params)) : void 0;
					},
					isUnstyled
				};
			}
		}, props), {}, { defaultProps });
	}
};
var _getOptionValue = function getOptionValue(obj) {
	var key = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
	var params = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
	var fKeys = String(ObjectUtils.toFlatCase(key)).split(".");
	var fKey = fKeys.shift();
	var matchedPTOption = ObjectUtils.isNotEmpty(obj) ? Object.keys(obj).find(function(k) {
		return ObjectUtils.toFlatCase(k) === fKey;
	}) : "";
	return fKey ? ObjectUtils.isObject(obj) ? _getOptionValue(ObjectUtils.getItemValue(obj[matchedPTOption], params), fKeys.join("."), params) : void 0 : ObjectUtils.getItemValue(obj, params);
};
var _getPT = function _getPT(pt) {
	var key = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
	var callback = arguments.length > 2 ? arguments[2] : void 0;
	var _usept = pt === null || pt === void 0 ? void 0 : pt._usept;
	var getValue = function getValue(value) {
		var _ref3;
		var checkSameKey = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
		var _value = callback ? callback(value) : value;
		var _key = ObjectUtils.toFlatCase(key);
		return (_ref3 = checkSameKey ? _key !== ComponentBase.cName ? _value === null || _value === void 0 ? void 0 : _value[_key] : void 0 : _value === null || _value === void 0 ? void 0 : _value[_key]) !== null && _ref3 !== void 0 ? _ref3 : _value;
	};
	return ObjectUtils.isNotEmpty(_usept) ? {
		_usept,
		originalValue: getValue(pt.originalValue),
		value: getValue(pt.value)
	} : getValue(pt, true);
};
var _usePT = function _usePT(pt, callback, key, params) {
	var fn = function fn(value) {
		return callback(value, key, params);
	};
	if (pt !== null && pt !== void 0 && pt.hasOwnProperty("_usept")) {
		var _ref4 = pt._usept || ComponentBase.context.ptOptions || {}, _ref4$mergeSections = _ref4.mergeSections, mergeSections = _ref4$mergeSections === void 0 ? true : _ref4$mergeSections, _ref4$mergeProps = _ref4.mergeProps, useMergeProps = _ref4$mergeProps === void 0 ? false : _ref4$mergeProps, classNameMergeFunction = _ref4.classNameMergeFunction;
		var originalValue = fn(pt.originalValue);
		var value = fn(pt.value);
		if (originalValue === void 0 && value === void 0) return;
		else if (ObjectUtils.isString(value)) return value;
		else if (ObjectUtils.isString(originalValue)) return originalValue;
		return mergeSections || !mergeSections && value ? useMergeProps ? mergeProps([originalValue, value], { classNameMergeFunction }) : _objectSpread$1(_objectSpread$1({}, originalValue), value) : value;
	}
	return fn(pt);
};
var getGlobalPT = function getGlobalPT() {
	return _getPT(ComponentBase.context.pt || PrimeReact.pt, void 0, function(value) {
		return ObjectUtils.getItemValue(value, ComponentBase.cParams);
	});
};
var getDefaultPT = function getDefaultPT() {
	return _getPT(ComponentBase.context.pt || PrimeReact.pt, void 0, function(value) {
		return _getOptionValue(value, ComponentBase.cName, ComponentBase.cParams) || ObjectUtils.getItemValue(value, ComponentBase.cParams);
	});
};
var _useGlobalPT = function _useGlobalPT(callback, key, params) {
	return _usePT(getGlobalPT(), callback, key, params);
};
var _useDefaultPT = function _useDefaultPT(callback, key, params) {
	return _usePT(getDefaultPT(), callback, key, params);
};
var useHandleStyle = function useHandleStyle(styles) {
	var _isUnstyled = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : function() {};
	var config = arguments.length > 2 ? arguments[2] : void 0;
	var name = config.name, _config$styled = config.styled, styled = _config$styled === void 0 ? false : _config$styled, _config$hostName = config.hostName, hostName = _config$hostName === void 0 ? "" : _config$hostName;
	var globalCSS = _useGlobalPT(_getOptionValue, "global.css", ComponentBase.cParams);
	var componentName = ObjectUtils.toFlatCase(name);
	var loadBaseStyle = useStyle(baseStyle, {
		name: "base",
		manual: true
	}).load;
	var loadCommonStyle = useStyle(commonStyle, {
		name: "common",
		manual: true
	}).load;
	var loadGlobalStyle = useStyle(globalCSS, {
		name: "global",
		manual: true
	}).load;
	var loadComponentStyle = useStyle(styles, {
		name,
		manual: true
	}).load;
	var hook = function hook(hookName) {
		if (!hostName) {
			var selfHook = _usePT(_getPT((ComponentBase.cProps || {}).pt, componentName), _getOptionValue, "hooks.".concat(hookName));
			var defaultHook = _useDefaultPT(_getOptionValue, "hooks.".concat(hookName));
			selfHook === null || selfHook === void 0 || selfHook();
			defaultHook === null || defaultHook === void 0 || defaultHook();
		}
	};
	hook("useMountEffect");
	useMountEffect(function() {
		loadBaseStyle();
		loadGlobalStyle();
		if (!_isUnstyled()) {
			loadCommonStyle();
			if (!styled) loadComponentStyle();
		}
	});
	useUpdateEffect(function() {
		hook("useUpdateEffect");
	});
	useUnmountEffect(function() {
		hook("useUnmountEffect");
	});
};
// node_modules/primereact/iconbase/iconbase.esm.js
var IconBase = {
	defaultProps: {
		__TYPE: "IconBase",
		className: null,
		label: null,
		spin: false
	},
	getProps: function getProps(props) {
		return ObjectUtils.getMergedProps(props, IconBase.defaultProps);
	},
	getOtherProps: function getOtherProps(props) {
		return ObjectUtils.getDiffProps(props, IconBase.defaultProps);
	},
	getPTI: function getPTI(props) {
		var isLabelEmpty = ObjectUtils.isEmpty(props.label);
		var otherProps = IconBase.getOtherProps(props);
		var ptiProps = {
			className: classNames("p-icon", { "p-icon-spin": props.spin }, props.className),
			role: !isLabelEmpty ? "img" : void 0,
			"aria-label": !isLabelEmpty ? props.label : void 0,
			"aria-hidden": props.label ? isLabelEmpty : void 0
		};
		return ObjectUtils.getMergedProps(otherProps, ptiProps);
	}
};
// node_modules/primereact/icons/chevrondown/index.esm.js
function _extends$2() {
	return _extends$2 = Object.assign ? Object.assign.bind() : function(n) {
		for (var e = 1; e < arguments.length; e++) {
			var t = arguments[e];
			for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
		}
		return n;
	}, _extends$2.apply(null, arguments);
}
var ChevronDownIcon = /*#__PURE__*/ import_react.memo(/*#__PURE__*/ import_react.forwardRef(function(inProps, ref) {
	var pti = IconBase.getPTI(inProps);
	return /*#__PURE__*/ import_react.createElement("svg", _extends$2({
		ref,
		width: "14",
		height: "14",
		viewBox: "0 0 14 14",
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg"
	}, pti), /*#__PURE__*/ import_react.createElement("path", {
		d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
		fill: "currentColor"
	}));
}));
ChevronDownIcon.displayName = "ChevronDownIcon";
// node_modules/primereact/icons/chevronup/index.esm.js
function _extends$1() {
	return _extends$1 = Object.assign ? Object.assign.bind() : function(n) {
		for (var e = 1; e < arguments.length; e++) {
			var t = arguments[e];
			for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
		}
		return n;
	}, _extends$1.apply(null, arguments);
}
var ChevronUpIcon = /*#__PURE__*/ import_react.memo(/*#__PURE__*/ import_react.forwardRef(function(inProps, ref) {
	var pti = IconBase.getPTI(inProps);
	return /*#__PURE__*/ import_react.createElement("svg", _extends$1({
		ref,
		width: "14",
		height: "14",
		viewBox: "0 0 14 14",
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg"
	}, pti), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12.2097 10.4113C12.1057 10.4118 12.0027 10.3915 11.9067 10.3516C11.8107 10.3118 11.7237 10.2532 11.6506 10.1792L6.93602 5.46461L2.22139 10.1476C2.07272 10.244 1.89599 10.2877 1.71953 10.2717C1.54307 10.2556 1.3771 10.1808 1.24822 10.0593C1.11933 9.93766 1.035 9.77633 1.00874 9.6011C0.982477 9.42587 1.0158 9.2469 1.10338 9.09287L6.37701 3.81923C6.52533 3.6711 6.72639 3.58789 6.93602 3.58789C7.14565 3.58789 7.3467 3.6711 7.49502 3.81923L12.7687 9.09287C12.9168 9.24119 13 9.44225 13 9.65187C13 9.8615 12.9168 10.0626 12.7687 10.2109C12.616 10.3487 12.4151 10.4207 12.2097 10.4113Z",
		fill: "currentColor"
	}));
}));
ChevronUpIcon.displayName = "ChevronUpIcon";
// node_modules/primereact/organizationchart/organizationchart.esm.js
function _arrayLikeToArray(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
function _arrayWithoutHoles(r) {
	if (Array.isArray(r)) return _arrayLikeToArray(r);
}
function _iterableToArray(r) {
	if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
}
function _unsupportedIterableToArray(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
	}
}
function _nonIterableSpread() {
	throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _toConsumableArray(r) {
	return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
}
var OrganizationChartBase = ComponentBase.extend({
	defaultProps: {
		__TYPE: "OrganizationChart",
		id: null,
		value: null,
		style: null,
		className: null,
		selectionMode: null,
		selection: null,
		nodeTemplate: null,
		onSelectionChange: null,
		onNodeSelect: null,
		onNodeUnselect: null,
		togglerIcon: null,
		children: void 0
	},
	css: {
		classes: {
			root: "p-organizationchart p-component",
			table: "p-organizationchart-table",
			node: function node(_ref) {
				var props = _ref.nodeProps, _node = _ref.node, selected = _ref.selected;
				return classNames("p-organizationchart-node-content", {
					"p-organizationchart-selectable-node": props.selectionMode && _node.selectable !== false,
					"p-highlight": selected
				}, _node.className);
			},
			nodes: "p-organizationchart-nodes",
			lines: "p-organizationchart-lines",
			lineLeft: function lineLeft(_ref2) {
				return classNames("p-organizationchart-line-left", { "p-organizationchart-line-top": _ref2.index !== 0 });
			},
			lineRight: function lineRight(_ref3) {
				return classNames("p-organizationchart-line-right", { "p-organizationchart-line-top": _ref3.index !== _ref3.nodeChildLength - 1 });
			},
			lineDown: "p-organizationchart-line-down",
			nodeTogglerIcon: "p-node-toggler-icon",
			nodeToggler: "p-node-toggler"
		},
		styles: "\n@layer primereact {\n    .p-organizationchart-table {\n        border-spacing: 0;\n        border-collapse: separate;\n        margin: 0 auto;\n    }\n    \n    .p-organizationchart-table > tbody > tr > td {\n        text-align: center;\n        vertical-align: top;\n        padding: 0 .75rem;\n    }\n    \n    .p-organizationchart-node-content {\n        display: inline-block;\n        position: relative;\n    }\n    \n    .p-organizationchart-node-content .p-node-toggler {\n        position: absolute;\n        bottom: -.75rem;\n        margin-left: -.75rem;\n        z-index: 2;\n        left: 50%;\n        user-select: none;\n        cursor: pointer;\n        width: 1.5rem;\n        height: 1.5rem;\n        text-decoration: none;\n    }\n    \n    .p-organizationchart-node-content .p-node-toggler .p-node-toggler-icon {\n        position: relative;\n        top: .25rem;\n    }\n    \n    .p-organizationchart-line-down {\n        margin: 0 auto;\n        height: 20px;\n        width: 1px;\n    }\n    \n    .p-organizationchart-line-right {\n        border-radius: 0px;\n    }\n    \n     .p-organizationchart-line-left {\n        border-radius: 0;\n    }\n    \n    .p-organizationchart-selectable-node {\n        cursor: pointer;\n    }\n}\n"
	}
});
function _extends() {
	return _extends = Object.assign ? Object.assign.bind() : function(n) {
		for (var e = 1; e < arguments.length; e++) {
			var t = arguments[e];
			for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
		}
		return n;
	}, _extends.apply(null, arguments);
}
function _typeof(o) {
	"@babel/helpers - typeof";
	return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof(o);
}
function toPrimitive(t, r) {
	if ("object" != _typeof(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
function toPropertyKey(t) {
	var i = toPrimitive(t, "string");
	return "symbol" == _typeof(i) ? i : i + "";
}
function _defineProperty(e, r, t) {
	return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
function _arrayWithHoles(r) {
	if (Array.isArray(r)) return r;
}
function _iterableToArrayLimit(r, l) {
	var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (null != t) {
		var e, n, i, u, a = [], f = !0, o = !1;
		try {
			if (i = (t = t.call(r)).next, 0 === l) {
				if (Object(t) !== t) return;
				f = !1;
			} else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
		} catch (r) {
			o = !0, n = r;
		} finally {
			try {
				if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
			} finally {
				if (o) throw n;
			}
		}
		return a;
	}
}
function _nonIterableRest() {
	throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _slicedToArray(r, e) {
	return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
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
var chunkArray = function chunkArray(array, size) {
	var result = [];
	for (var i = 0; i < array.length; i += size) result.push(array.slice(i, i + size));
	return result;
};
var MAX_CHILDREN_PER_ROW = 10;
var OrganizationChartNode = /*#__PURE__*/ import_react.memo(function(props) {
	var mergeProps = useMergeProps();
	var node = props.node;
	var _React$useState2 = _slicedToArray(import_react.useState(node.expanded), 2), expandedState = _React$useState2[0], setExpandedState = _React$useState2[1];
	var leaf = node.leaf === false ? false : !(node.children && node.children.length);
	var selected = props.isSelected(node);
	var visibility = !leaf && expandedState ? "inherit" : "hidden";
	var ptm = props.ptm, cx = props.cx, sx = props.sx;
	var _ptm = function _ptm(key, options) {
		return ptm(key, _objectSpread({ hostName: props.hostName }, options));
	};
	var getPTOptions = function getPTOptions(key) {
		return _ptm(key, {
			state: { expanded: expandedState },
			context: { selected: props.isSelected(node) }
		});
	};
	var getNodePTOptions = function getNodePTOptions(lineTop, key) {
		return _ptm(key, { context: { lineTop } });
	};
	var onNodeClick = function onNodeClick(event, node) {
		props.onNodeClick(event, node);
	};
	var toggleNode = function toggleNode(event, node) {
		setExpandedState(function(prevExpanded) {
			return !prevExpanded;
		});
		event.preventDefault();
	};
	var _onKeyDown = function onKeyDown(event, node) {
		if (event.code === "Enter" || event.code === "NumpadEnter" || event.code === "Space") {
			toggleNode(event);
			event.preventDefault();
		}
	};
	var createChildNodes = function createChildNodes(row) {
		if (!node.children || node.expanded === false) return null;
		return chunkArray(node.children, MAX_CHILDREN_PER_ROW).map(function(row, rowIndex) {
			row.length * 2;
			var nodesProps = mergeProps({
				className: cx("nodes"),
				style: { visibility }
			}, _ptm("nodes"));
			var nodeCellProps = mergeProps({ colSpan: "2" }, _ptm("nodeCell"));
			return /*#__PURE__*/ import_react.createElement("tr", _extends({}, nodesProps, { key: rowIndex }), row.map(function(child, index) {
				return /*#__PURE__*/ import_react.createElement("td", _extends({ key: index }, nodeCellProps), /*#__PURE__*/ import_react.createElement(OrganizationChartNode, {
					node: child,
					nodeTemplate: props.nodeTemplate,
					selectionMode: props.selectionMode,
					onNodeClick: props.onNodeClick,
					isSelected: props.isSelected,
					togglerIcon: props.togglerIcon,
					ptm,
					cx,
					sx
				}));
			}));
		});
	};
	var createLinesMiddle = function createLinesMiddle(row) {
		if (!node.children || node.expanded === false) return null;
		return chunkArray(node.children, MAX_CHILDREN_PER_ROW).map(function(row, rowIndex) {
			var nodeChildLength = row.length;
			var linesProps = mergeProps({
				className: cx("lines"),
				style: { visibility }
			}, _ptm("lines"));
			return /*#__PURE__*/ import_react.createElement("tr", _extends({}, linesProps, { key: rowIndex }), row.map(function(_, index) {
				var lineLeftProps = mergeProps({ className: cx("lineLeft", { index }) }, getNodePTOptions(index !== 0, "lineLeft"));
				var lineRightProps = mergeProps({ className: cx("lineRight", {
					index,
					nodeChildLength
				}) }, getNodePTOptions(index !== nodeChildLength - 1, "lineRight"));
				return /*#__PURE__*/ import_react.createElement(import_react.Fragment, { key: index }, /*#__PURE__*/ import_react.createElement("td", lineLeftProps, "\xA0"), /*#__PURE__*/ import_react.createElement("td", lineRightProps, "\xA0"));
			}));
		});
	};
	var createLinesDown = function createLinesDown(row) {
		if (!node.children || node.expanded === false) return null;
		return chunkArray(node.children, MAX_CHILDREN_PER_ROW).map(function(row, rowIndex) {
			var colspan = row.length * 2;
			var linesProps = mergeProps({
				className: cx("lines"),
				style: { visibility }
			}, _ptm("lines"));
			var lineCellProps = mergeProps({ colSpan: colspan }, _ptm("lineCell"));
			var lineDownProps = mergeProps({ className: cx("lineDown") }, _ptm("lineDown"));
			return /*#__PURE__*/ import_react.createElement("tr", _extends({}, linesProps, { key: rowIndex }), /*#__PURE__*/ import_react.createElement("td", lineCellProps, /*#__PURE__*/ import_react.createElement("div", lineDownProps)));
		});
	};
	var createToggler = function createToggler() {
		if (!leaf) {
			var nodeTogglerIconProps = mergeProps({ className: cx("nodeTogglerIcon") }, _ptm("nodeTogglerIcon"));
			var icon;
			if (expandedState) icon = props.togglerIcon || /*#__PURE__*/ import_react.createElement(ChevronDownIcon, nodeTogglerIconProps);
			else icon = props.togglerIcon || /*#__PURE__*/ import_react.createElement(ChevronUpIcon, nodeTogglerIconProps);
			var togglerIcon = IconUtils.getJSXIcon(icon, _objectSpread({}, nodeTogglerIconProps), { props });
			var nodeTogglerProps = mergeProps({
				className: cx("nodeToggler"),
				tabIndex: 0,
				onKeyDown: function onKeyDown(e) {
					return _onKeyDown(e);
				},
				onClick: function onClick(e) {
					return toggleNode(e);
				},
				href: "#"
			}, getPTOptions("nodeToggler"));
			return /*#__PURE__*/ import_react.createElement("a", nodeTogglerProps, /*#__PURE__*/ import_react.createElement("i", null, " ", togglerIcon, " "));
		}
		return null;
	};
	var createNodeLabel = function createNodeLabel() {
		var label = props.nodeTemplate && ObjectUtils.getJSXElement(props.nodeTemplate, node) || node.label;
		return /*#__PURE__*/ import_react.createElement("div", null, label);
	};
	var nodeContent = function createNodeContent() {
		var label = createNodeLabel();
		var toggler = createToggler();
		var cellProps = mergeProps({ colSpan: node.children && node.children.length ? Math.min(node.children.length, MAX_CHILDREN_PER_ROW) * 2 : 2 }, _ptm("cell"));
		var nodeProps = mergeProps({
			className: cx("node", {
				selected,
				node,
				nodeProps: props
			}),
			style: node.style,
			onClick: function onClick(e) {
				return onNodeClick(e, node);
			}
		}, getPTOptions("node"));
		var rowProps = mergeProps(_ptm("row"));
		return /*#__PURE__*/ import_react.createElement("tr", rowProps, /*#__PURE__*/ import_react.createElement("td", cellProps, /*#__PURE__*/ import_react.createElement("div", nodeProps, label, toggler)));
	}();
	var createChildrenSection = function createChildrenSection() {
		if (!node.children || node.expanded === false) return null;
		return chunkArray(node.children, MAX_CHILDREN_PER_ROW).map(function(row, rowIndex) {
			return /*#__PURE__*/ import_react.createElement(import_react.Fragment, { key: rowIndex }, createLinesDown(), createLinesMiddle(), createChildNodes());
		});
	};
	var tableProps = mergeProps({ className: cx("table") }, _ptm("table"));
	return /*#__PURE__*/ import_react.createElement("table", tableProps, /*#__PURE__*/ import_react.createElement("tbody", null, nodeContent, createChildrenSection()));
});
OrganizationChartNode.displayName = "OrganizationChartNode";
var OrganizationChart = /*#__PURE__*/ import_react.memo(/*#__PURE__*/ import_react.forwardRef(function(inProps, ref) {
	var mergeProps = useMergeProps();
	var context = import_react.useContext(PrimeReactContext);
	var props = OrganizationChartBase.getProps(inProps, context);
	var _OrganizationChartBas = OrganizationChartBase.setMetaData({ props }), ptm = _OrganizationChartBas.ptm, cx = _OrganizationChartBas.cx, sx = _OrganizationChartBas.sx, isUnstyled = _OrganizationChartBas.isUnstyled;
	useHandleStyle(OrganizationChartBase.css.styles, isUnstyled, { name: "orgchart" });
	var elementRef = import_react.useRef(null);
	var root = props.value && props.value.length ? props.value[0] : null;
	var onNodeClick = function onNodeClick(event, node) {
		if (props.selectionMode) {
			var target = event.target;
			if (node.selectable === false || DomHandler.hasClass(target, "p-node-toggler") || DomHandler.hasClass(target, "p-node-toggler-icon")) return;
			var index = findIndexInSelection(node);
			var selected = index >= 0;
			var selection;
			if (props.selectionMode === "single") {
				if (selected) {
					selection = null;
					props.onNodeUnselect && props.onNodeUnselect({
						originalEvent: event,
						node
					});
				} else {
					selection = node;
					props.onNodeSelect && props.onNodeSelect({
						originalEvent: event,
						node
					});
				}
			} else if (props.selectionMode === "multiple") {
				if (selected) {
					selection = props.selection.filter(function(_, i) {
						return i !== index;
					});
					props.onNodeUnselect && props.onNodeUnselect({
						originalEvent: event,
						node
					});
				} else {
					selection = [].concat(_toConsumableArray(props.selection || []), [node]);
					props.onNodeSelect && props.onNodeSelect({
						originalEvent: event,
						node
					});
				}
			}
			if (props.onSelectionChange) props.onSelectionChange({
				originalEvent: event,
				data: selection
			});
		}
	};
	var findIndexInSelection = function findIndexInSelection(node) {
		if (props.selectionMode && props.selection) {
			if (props.selectionMode === "single") return props.selection === node ? 0 : -1;
			else if (props.selectionMode === "multiple") return props.selection.findIndex(function(selectedNode) {
				return selectedNode === node;
			});
		}
		return -1;
	};
	var isSelected = function isSelected(node) {
		return findIndexInSelection(node) !== -1;
	};
	import_react.useImperativeHandle(ref, function() {
		return {
			props,
			getElement: function getElement() {
				return elementRef.current;
			}
		};
	});
	var rootProps = mergeProps({
		id: props.id,
		ref: elementRef,
		style: props.style,
		className: classNames(props.className, cx("root"))
	}, OrganizationChartBase.getOtherProps(props), ptm("root"));
	return /*#__PURE__*/ import_react.createElement("div", rootProps, /*#__PURE__*/ import_react.createElement(OrganizationChartNode, {
		hostName: "OrganizationChart",
		node: root,
		nodeTemplate: props.nodeTemplate,
		selectionMode: props.selectionMode,
		onNodeClick,
		isSelected,
		togglerIcon: props.togglerIcon,
		ptm,
		cx,
		sx
	}));
}));
OrganizationChart.displayName = "OrganizationChart";
// src/crewLegacy/DepartmentChart.jsx
var import_jsx_runtime = require_jsx_runtime();
var photoUrl = (value) => {
	if (!value) return "/default-avatar.png";
	if (/^(https?:|data:|blob:)/i.test(value)) return value;
	return `${value.startsWith("/") ? "" : "/"}${value}`;
};
function DepartmentChart() {
	const [data, setData] = (0, import_react.useState)([]);
	const [verticals, setVerticals] = (0, import_react.useState)([]);
	const [selectedVertical, setSelectedVertical] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const fetchOrg = async (vertical = selectedVertical) => {
		setLoading(true);
		setError("");
		try {
			const [hierarchyResponse, unitResponse] = await Promise.all([api.get("/admin/organization/tree"), api.get("/admin/organization/units")]);
			const formatTree = (nodes) => (nodes || []).filter((node) => node && node.data).map((node) => ({
				...node,
				expanded: node.expanded ?? true,
				data: {
					...node.data,
					image: node.type === "person" ? photoUrl(node.data.image) : node.data.image
				},
				children: formatTree(node.children)
			}));
			if ((hierarchyResponse.data || []).length) {
				const roots = vertical ? hierarchyResponse.data.filter((node) => node.data?.id === vertical) : hierarchyResponse.data;
				setData(formatTree(roots));
				setVerticals((unitResponse.data || []).filter((item) => item.unitType === "department").map((item) => ({
					id: item.id,
					value: item.name
				})));
			} else {
				const params = vertical ? { vertical } : {};
				const [legacyTree, legacyVerticals] = await Promise.all([api.get("/roster/employees/org-tree", { params }), api.get("/admin/dropdown/vertical")]);
				setData(formatTree(legacyTree.data));
				setVerticals((legacyVerticals.data || []).map((item) => ({
					...item,
					id: item.value
				})));
			}
		} catch (requestError) {
			setData([]);
			setError(requestError?.response?.data?.detail || "Organizational chart could not be loaded.");
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		fetchOrg("");
	}, []);
	const handleVerticalChange = (event) => {
		const value = event.target.value;
		setSelectedVertical(value);
		fetchOrg(value);
	};
	const nodeTemplate = (node) => {
		if (node.type === "unit") {
			const typeLabel = node.data.unitType === "vertical" ? "Vertical" : `${node.data.unitType?.[0]?.toUpperCase() || ""}${node.data.unitType?.slice(1) || ""}`;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					minWidth: 230,
					maxWidth: 280,
					px: 2,
					py: 1.5,
					textAlign: "left"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, {
							size: 17,
							color: "#0057B7"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontWeight: 900,
								fontSize: 13,
								color: "#0F172A"
							},
							children: node.data.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 9.5,
								fontWeight: 800,
								color: "#0057B7",
								textTransform: "uppercase"
							},
							children: typeLabel
						})] })]
					}),
					!!node.data.heads?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							mt: 1,
							fontSize: 10.5,
							color: "#334155"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [typeLabel, " Head:"] }),
							" ",
							node.data.heads.map((item) => item.name).join(", ")
						]
					}),
					!!node.data.juniors?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							mt: .4,
							fontSize: 10.5,
							color: "#475569"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Function Junior:" }),
							" ",
							node.data.juniors.map((item) => item.name).join(", ")
						]
					}),
					!!node.data.shiftGroups?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
						direction: "row",
						spacing: .5,
						flexWrap: "wrap",
						useFlexGap: true,
						sx: { mt: 1 },
						children: node.data.shiftGroups.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							label: name,
							size: "small",
							sx: {
								height: 20,
								fontSize: 9,
								fontWeight: 900,
								bgcolor: "#E8F5F1",
								color: "#03624C"
							}
						}, name))
					})
				]
			});
		}
		if (node.type === "vertical") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				minWidth: 220,
				px: 2.5,
				py: 1.5,
				color: "white"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: 1,
				alignItems: "center",
				justifyContent: "center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { size: 18 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontWeight: 900,
						fontSize: 15
					},
					children: node.data.name
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					mt: .35,
					fontSize: 11,
					opacity: .85
				},
				children: node.data.title
			})]
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			sx: {
				minWidth: 190,
				maxWidth: 230,
				px: 1.5,
				py: 1.25
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: 1.25,
				alignItems: "center",
				textAlign: "left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					component: "img",
					alt: node.data.name,
					src: node.data.image,
					onError: (event) => {
						event.currentTarget.src = "/default-avatar.png";
					},
					sx: {
						width: 46,
						height: 46,
						borderRadius: "50%",
						objectFit: "cover",
						border: "2px solid #D9E8FF"
					}
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: { minWidth: 0 },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontWeight: 900,
								fontSize: 12.5,
								color: "#0F172A",
								lineHeight: 1.25
							},
							children: node.data.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								mt: .25,
								fontSize: 10.5,
								color: "#475569",
								lineHeight: 1.25
							},
							children: node.data.title || "Designation not set"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							label: node.data.role || node.data.department || "General",
							size: "small",
							sx: {
								mt: .75,
								height: 20,
								bgcolor: "#EAF2FF",
								color: "#0057B7",
								fontSize: 9,
								fontWeight: 800
							}
						})
					]
				})]
			})
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			width: "100%",
			p: {
				xs: 1.5,
				md: 2.5
			}
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				elevation: 0,
				sx: {
					p: {
						xs: 2,
						md: 2.5
					},
					mb: 2,
					borderRadius: 3,
					color: "white",
					background: "linear-gradient(110deg, #071F5A 0%, #0057B7 62%, #1676DE 100%)"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						md: "row"
					},
					spacing: 2,
					justifyContent: "space-between",
					alignItems: { md: "center" },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 22 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							variant: "h5",
							sx: { fontWeight: 900 },
							children: "Departmental Organizational Chart"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: .5,
							fontSize: 12.5,
							opacity: .88
						},
						children: "Department → Vertical/Section → Function → attached employees, with mapped unit heads."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						sx: { minWidth: { md: 370 } },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
							select: true,
							fullWidth: true,
							size: "small",
							label: "Department / Vertical",
							value: selectedVertical,
							onChange: handleVerticalChange,
							sx: {
								bgcolor: "white",
								borderRadius: 1
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "",
								children: "All branches"
							}), verticals.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: item.id || item.value,
								children: item.value
							}, item.id))]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outlined",
							onClick: () => fetchOrg(),
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 16 }),
							sx: {
								color: "white",
								borderColor: "rgba(255,255,255,.65)",
								whiteSpace: "nowrap"
							},
							children: "Refresh"
						})]
					})]
				})
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "error",
				sx: { mb: 2 },
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				elevation: 0,
				sx: {
					minHeight: 460,
					p: 2,
					border: "1px solid #CFE0F5",
					borderRadius: 3,
					overflow: "auto"
				},
				children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						minHeight: 420,
						display: "grid",
						placeItems: "center"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
				}) : data.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						minWidth: "max-content",
						"& .p-organizationchart-table": { margin: "0 auto" },
						"& .p-organizationchart-node-content": {
							p: 0,
							border: "1px solid #CFE0F5",
							borderRadius: 2,
							overflow: "hidden",
							boxShadow: "0 6px 18px rgba(15,23,42,.08)"
						},
						"& .p-organizationchart-node-content:has(.lucide-building-2)": {
							bgcolor: "#0057B7",
							borderColor: "#0057B7"
						},
						"& .p-organizationchart-line-down": { bgcolor: "#8AAFE0" },
						"& .p-organizationchart-line-left": { borderRightColor: "#8AAFE0" },
						"& .p-organizationchart-line-top": { borderTopColor: "#8AAFE0" }
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrganizationChart, {
						value: data,
						nodeTemplate
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						minHeight: 420,
						display: "grid",
						placeItems: "center",
						color: "#64748B"
					},
					children: "No organization mapping is available for this branch."
				})
			})
		]
	});
}
export { DepartmentChart as default };
