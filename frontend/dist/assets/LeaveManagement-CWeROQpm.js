import { A as Check, D as Clock3, Gn as __esmMin, H as require_dayjs_min, Hn as require_react_dom, Jn as __toESM, Jt as Paper, Kn as __exportAll, Nt as Chip, O as ClipboardList, P as AlertTriangle, Q as Select, R as api, St as Box, Un as require_react, Ut as IconButton, Vt as Alert, Wn as __commonJSMin, Wt as CircularProgress, X as TextField, Z as Stack, _t as Checkbox, ct as InputLabel, dt as FormControl, ft as DialogTitle, g as RefreshCw, ht as Dialog, k as ChevronDown, l as X, mt as DialogActions, o as HalfDutyDeclarationWidget, pt as DialogContent, qn as __toCommonJS, ut as FormControlLabel, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-GYm6gZE8.js";
import { t as Autocomplete } from "./Autocomplete-BuF9w9tI.js";
import { t as Collapse } from "./Collapse-CqZGGxZT.js";
import { t as MenuItem } from "./MenuItem-njYqNOA8.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-B157BrvX.js";
import { t as TableContainer } from "./TableContainer-Dy1PHGEU.js";
import { t as Tooltip } from "./Tooltip-jSyn3Tg4.js";
import { t as CalendarDays } from "./calendar-days-CFbjEEvo.js";
import { t as CheckCircle2 } from "./check-circle-2-DgG6ifsp.js";
import { t as ChevronUp } from "./chevron-up-B3wU23Xg.js";
import { n as Plane, r as GraduationCap, t as TravelOffManager } from "./TravelOffManager-Cwg_TQJ7.js";
import { t as GripVertical } from "./grip-vertical-DeydD08c.js";
import { t as Send } from "./send-CC1Sx_7G.js";
import { t as ShieldCheck } from "./shield-check-C5e9ogMn.js";
import { t as User } from "./user-CcW1t2hi.js";
import { t as DutyReassignmentPanel } from "./DutyReassignmentPanel-DVOHzKBz.js";
import { t as RotateCcw } from "./rotate-ccw-LQ2t6XUI.js";
import { t as Download } from "./download-Bq_cJz82.js";
import { t as Eye } from "./eye-C6Y9z4_C.js";
import { n as CalendarRange, t as LeaveBlockedPeriods } from "./LeaveBlockedPeriods-DadnHFMp.js";
import { t as Divider } from "./Divider-a6E2QkN6.js";
import { t as AlertCircle } from "./alert-circle-BSFOIm09.js";
import { t as Clock } from "./clock-fv3kjiv5.js";
import { t as Trash2 } from "./trash-2-XwixSdwb.js";
import { t as WorkflowHeader } from "./WorkflowHeader-424NXJqD.js";
// node_modules/react-element-popper/build/browser.min.js
var require_browser_min = /* @__PURE__ */ __commonJSMin(((exports, module, this$1) => {
	var define;
	(function(t, e) {
		"object" == typeof exports && "undefined" != typeof module ? module.exports = e(require_react_dom(), require_react()) : "function" == typeof define && define.amd ? define(["react-dom", "react"], e) : (t = "undefined" != typeof globalThis ? globalThis : t || self).ElementPopper = e(t.ReactDOM, t.React);
	})(this$1, (function(t, e) {
		"use strict";
		function r(t) {
			return t && "object" == typeof t && "default" in t ? t : { default: t };
		}
		var o = r(e);
		function n(t, e) {
			var r = Object.keys(t);
			if (Object.getOwnPropertySymbols) {
				var o = Object.getOwnPropertySymbols(t);
				e && (o = o.filter((function(e) {
					return Object.getOwnPropertyDescriptor(t, e).enumerable;
				}))), r.push.apply(r, o);
			}
			return r;
		}
		function i(t) {
			for (var e = 1; e < arguments.length; e++) {
				var r = null != arguments[e] ? arguments[e] : {};
				e % 2 ? n(Object(r), !0).forEach((function(e) {
					a(t, e, r[e]);
				})) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : n(Object(r)).forEach((function(e) {
					Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e));
				}));
			}
			return t;
		}
		function a(t, e, r) {
			return e in t ? Object.defineProperty(t, e, {
				value: r,
				enumerable: !0,
				configurable: !0,
				writable: !0
			}) : t[e] = r, t;
		}
		function l(t, e) {
			return function(t) {
				if (Array.isArray(t)) return t;
			}(t) || function(t, e) {
				var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
				if (null == r) return;
				var o, n, i = [], a = !0, l = !1;
				try {
					for (r = r.call(t); !(a = (o = r.next()).done) && (i.push(o.value), !e || i.length !== e); a = !0);
				} catch (t) {
					l = !0, n = t;
				} finally {
					try {
						a || null == r.return || r.return();
					} finally {
						if (l) throw n;
					}
				}
				return i;
			}(t, e) || function(t, e) {
				if (!t) return;
				if ("string" == typeof t) return c(t, e);
				var r = Object.prototype.toString.call(t).slice(8, -1);
				"Object" === r && t.constructor && (r = t.constructor.name);
				if ("Map" === r || "Set" === r) return Array.from(t);
				if ("Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return c(t, e);
			}(t, e) || function() {
				throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
			}();
		}
		function c(t, e) {
			(null == e || e > t.length) && (e = t.length);
			for (var r = 0, o = new Array(e); r < e; r++) o[r] = t[r];
			return o;
		}
		function u(r, n) {
			var a = r.element, l = r.popper, c = r.position, u = void 0 === c ? "bottom-center" : c, s = r.containerStyle, d = r.containerClassName, p = void 0 === d ? "" : d, h = r.arrow, m = r.arrowStyle, v = void 0 === m ? {} : m, b = r.arrowClassName, y = void 0 === b ? "" : b, g = r.fixMainPosition, w = r.fixRelativePosition, O = r.offsetY, E = r.offsetX, P = r.animations, x = r.zIndex, j = void 0 === x ? 0 : x, M = r.popperShadow, T = r.onChange, S = r.active, C = void 0 === S || S, N = r.portal, L = r.portalTarget, R = "undefined" != typeof window, A = R && L instanceof HTMLElement, z = !0 === h, I = l && !0 === C, X = e.useRef(), D = e.useRef(), H = e.useRef(), Y = e.useRef(), k = e.useMemo((function() {
				return {
					position: u,
					fixMainPosition: g,
					fixRelativePosition: w,
					offsetY: O,
					offsetX: E,
					defaultArrow: z,
					animations: P,
					zIndex: j,
					onChange: T
				};
			}), [
				u,
				g,
				w,
				O,
				E,
				z,
				P,
				T,
				j
			]), V = e.useCallback((function() {
				H.current && (H.current.style.transition = ""), D.current && (D.current.parentNode.style.transition = "");
			}), []), W = {
				element: i({
					display: "inline-block",
					height: "max-content"
				}, s),
				arrow: i({
					visibility: "hidden",
					left: "0",
					top: "0",
					position: "absolute"
				}, v),
				popper: {
					position: "absolute",
					left: "0",
					top: "0",
					willChange: "transform",
					visibility: "hidden",
					zIndex: j
				}
			};
			R && !Y.current && (Y.current = document.createElement("div"), Y.current.data = {
				portal: N,
				isValidPortalTarget: A
			}), e.useEffect((function() {
				if (N && !A) {
					var t = Y.current;
					return document.body.appendChild(t), function() {
						document.body.contains(t) && document.body.removeChild(t);
					};
				}
			}), [N, A]), e.useEffect((function() {
				if (!I) return V(), D.current.parentNode.style.visibility = "hidden", void (H.current && (H.current.style.visibility = "hidden"));
				function t(t) {
					t && "resize" !== t.type && !t.target.contains(X.current) || (t && V(), f(X, D, H, k, t));
				}
				return t(), document.addEventListener("scroll", t, !0), window.addEventListener("resize", t), function() {
					document.removeEventListener("scroll", t, !0), window.removeEventListener("resize", t);
				};
			}), [
				I,
				k,
				V
			]), e.useEffect((function() {
				var t = {
					portal: N,
					isValidPortalTarget: A
				}, e = Y.current.data;
				JSON.stringify(t) !== JSON.stringify(e) && (Y.current.data = t, X.current.refreshPosition());
			}), [N, A]);
			var q = o.default.createElement(o.default.Fragment, null, function() {
				if (!h || !I) return null;
				var t = o.default.createElement("div", {
					ref: H,
					style: W.arrow
				}), r = e.isValidElement(h) ? { children: h } : { className: "ep-arrow ".concat(M ? "ep-shadow" : "", " ").concat(y) };
				return e.cloneElement(t, r);
			}(), o.default.createElement("div", {
				className: M ? "ep-popper-shadow" : "",
				style: W.popper
			}, o.default.createElement("div", { ref: D }, l)));
			return o.default.createElement("div", {
				ref: function(t) {
					t && (t.removeTransition = V, t.refreshPosition = function() {
						return setTimeout((function() {
							return f(X, D, H, k, {});
						}), 10);
					});
					if (X.current = t, n instanceof Function) return n(t);
					n && (n.current = t);
				},
				className: p,
				style: W.element
			}, a, N && R ? t.createPortal(q, A ? L : Y.current) : q);
		}
		function f(t, e, r, o, n) {
			var a = o.position, c = o.fixMainPosition, u = o.fixRelativePosition, f = o.offsetY, h = void 0 === f ? 0 : f, m = o.offsetX, v = void 0 === m ? 0 : m, b = o.defaultArrow, y = o.animations, g = void 0 === y ? [] : y, w = o.zIndex, O = o.onChange;
			if (t.current && e.current) {
				var E, P, x, j, M = (P = void 0 !== window.pageXOffset, x = "CSS1Compat" === (document.compatMode || ""), {
					scrollLeft: P ? window.pageXOffset : x ? document.documentElement.scrollLeft : document.body.scrollLeft,
					scrollTop: P ? window.pageYOffset : x ? document.documentElement.scrollTop : document.body.scrollTop
				}), T = M.scrollLeft, S = M.scrollTop, C = s(t.current, T, S), N = C.top, L = C.left, R = C.height, A = C.width, z = C.right, I = C.bottom, X = s(e.current, T, S), D = X.top, H = X.left, Y = X.height, k = X.width, V = document.documentElement, W = V.clientHeight, q = V.clientWidth, F = e.current.parentNode, B = l(function(t) {
					if (!t) return [0, 0];
					var e = l((t.style.transform.match(/translate\((.*?)px,\s(.*?)px\)/) || []).map((function(t) {
						return Number(t);
					})), 3), r = e[1], o = void 0 === r ? 0 : r, n = e[2];
					return [o, void 0 === n ? 0 : n];
				}(F), 2), U = B[0], $ = B[1], K = l(function(t) {
					var e = l(t.split("-"), 2), r = e[0], o = void 0 === r ? "bottom" : r, n = e[1], i = void 0 === n ? "center" : n;
					"auto" === o && (o = "bottom");
					"auto" === i && (i = "center");
					var a = "top" === o || "bottom" === o, c = "left" === o || "right" === o;
					c && ("start" === i && (i = "top"), "end" === i && (i = "bottom"));
					a && ("start" === i && (i = "left"), "end" === i && (i = "right"));
					return [
						o,
						i,
						a,
						c
					];
				}(a), 4), Q = K[0], Z = K[1], _ = K[2], tt = K[3], et = Q, rt = function(t, e) {
					return "translate(".concat(t, "px, ").concat(e, "px)");
				}, ot = A - k, nt = R - Y, it = "left" === Z ? 0 : "right" === Z ? ot : ot / 2, at = ot - it, lt = "top" === Z ? 0 : "bottom" === Z ? nt : nt / 2, ct = nt - lt, ut = L - H + U, ft = N - D + $, st = 0, dt = 0, pt = d(t.current), ht = [], mt = r.current, vt = s(mt, T, S) || {}, bt = vt.height, yt = void 0 === bt ? 0 : bt, gt = vt.width, wt = void 0 === gt ? 0 : gt, Ot = ut, Et = ft, Pt = {
					top: "bottom",
					bottom: "top",
					left: "right",
					right: "left"
				};
				for (_ && (ut += it, ft += "top" === Q ? -Y : R, b && (yt = 11, wt = 20)), tt && (ut += "left" === Q ? -k : A, ft += lt, b && (yt = 20, wt = 11)); pt;) ht.push(pt), jt(s(pt, T, S)), pt = d(pt.parentNode);
				if (jt({
					top: S,
					bottom: S + W,
					left: T,
					right: T + q,
					height: W,
					width: q
				}), _ && (ft += "bottom" === et ? h : -h), tt && (ut += "right" === et ? v : -v), ut -= st, ft -= dt, E = Pt[et], mt) _ && ((j = A < k) ? Ot += A / 2 : Ot = ut + k / 2, Ot -= wt / 2, "bottom" === et && (Et = ft, ft += yt), "top" === et && (Et = (ft -= yt) + Y), st < 0 && st - it < 0 && (j ? Ot += (it - st) / 2 : A - it + st < k && (Ot += (A - it + st - k) / 2)), st > 0 && st + at > 0 && (j ? Ot -= (st + at) / 2 : A - st - at < k && (Ot -= (A - st - at - k) / 2))), tt && ((j = R < Y) ? Et += R / 2 : Et = ft + Y / 2, Et -= yt / 2, "left" === et && (Ot = (ut -= wt) + k), "right" === et && (Ot = ut, ut += wt), dt < 0 && dt - lt < 0 && (j ? Et += (lt - dt) / 2 : R - lt + dt < Y && (Et += (R - lt + dt - Y) / 2)), dt > 0 && dt + ct > 0 && (j ? Et -= (dt + ct) / 2 : R - dt - ct < Y && (Et -= (R - dt - ct - Y) / 2))), mt.setAttribute("direction", E), mt.style.height = yt + "px", mt.style.width = wt + "px", mt.style.transform = rt(Ot, Et), mt.style.visibility = "visible", mt.style.zIndex = w + 1;
				F.style.transform = rt(ut, ft);
				var xt = {
					popper: {
						top: ft,
						bottom: ft + Y,
						left: ut,
						right: ut + k,
						height: Y,
						width: k
					},
					element: {
						top: N,
						bottom: I,
						left: L,
						right: z,
						height: R,
						width: A
					},
					arrow: {
						top: Et,
						bottom: Et + yt,
						left: Ot,
						right: Ot + wt,
						height: yt,
						width: wt,
						direction: E
					},
					position: et + "-" + (0 !== st ? "auto" : Z),
					scroll: {
						scrollLeft: T,
						scrollTop: S
					},
					scrollableParents: ht,
					event: n
				};
				n || g.forEach((function(t) {
					t({
						popper: F,
						arrow: mt,
						data: i(i({}, xt), {}, {
							getTransform: rt,
							mirror: Pt
						})
					});
				})), F.style.visibility = "visible", "function" == typeof O && O(xt);
			}
			function jt(t) {
				var e = t.top, r = t.bottom, o = t.left, n = t.right, i = t.height, a = t.width;
				if (_) {
					var l = Math.round(N - e + R / 2), f = Math.round(i / 2);
					c || (N - (Y + h + yt) < e && l <= f && "top" === et ? (ft += Y + R, et = "bottom") : I + Y + h + yt > i + e && l >= f && "bottom" === et && (ft -= Y + R, et = "top")), u || (L + it < o && (st = p(z - wt > o ? L + it - o : -A + it + wt, st)), z - at > n && (st = p(L + wt < n ? z - at - n : A - at - wt, st)));
				}
				if (tt) {
					var s = Math.round(L - o + A / 2), d = Math.round(a / 2);
					c || (L - (k + v + wt) < o && s < d && "left" === et ? (ut += A + k, et = "right") : z + k + v + wt > n && s > d && "right" === et && (ut -= A + k, et = "left")), u || (N + lt < e && (dt = p(I - yt > e ? N + lt - e : -R + lt + yt, dt)), I - ct > r && (dt = p(N + yt < r ? I - ct - r : R - ct - yt, dt)));
				}
			}
		}
		function s(t, e, r) {
			if (t) {
				var o = t.getBoundingClientRect(), n = o.top, i = o.left, a = o.width, l = o.height, c = n + r, u = i + e;
				return {
					top: c,
					bottom: c + l,
					left: u,
					right: u + a,
					width: a,
					height: l
				};
			}
		}
		function d(t) {
			if (t && "HTML" !== t.tagName) {
				var e = window.getComputedStyle(t), r = function(t) {
					return ["auto", "scroll"].includes(t);
				};
				return t.clientHeight < t.scrollHeight && r(e.overflowX) || t.clientWidth < t.scrollWidth && r(e.overflowY) ? t : d(t.parentNode);
			}
		}
		function p(t, e) {
			return Math.round(Math.abs(t)) > Math.round(Math.abs(e)) ? t : e;
		}
		return e.forwardRef(u);
	}));
}));
// node_modules/react-date-object/dist/index.module.js
var index_module_exports = /* @__PURE__ */ __exportAll({ default: () => $ });
function t(e) {
	return t = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
		return typeof t;
	} : function(t) {
		return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
	}, t(e);
}
function e(t) {
	return function(t) {
		if (Array.isArray(t)) return c(t);
	}(t) || n(t) || h(t) || function() {
		throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}();
}
function n(t) {
	if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t);
}
function r(t, e) {
	var n = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
	if (!n) {
		if (Array.isArray(t) || (n = h(t)) || e && t && "number" == typeof t.length) {
			n && (t = n);
			var r = 0, i = function() {};
			return {
				s: i,
				n: function() {
					return r >= t.length ? { done: !0 } : {
						done: !1,
						value: t[r++]
					};
				},
				e: function(t) {
					throw t;
				},
				f: i
			};
		}
		throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}
	var a, s = !0, u = !1;
	return {
		s: function() {
			n = n.call(t);
		},
		n: function() {
			var t = n.next();
			return s = t.done, t;
		},
		e: function(t) {
			u = !0, a = t;
		},
		f: function() {
			try {
				s || null == n.return || n.return();
			} finally {
				if (u) throw a;
			}
		}
	};
}
function i(t, e) {
	var n = Object.keys(t);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(t);
		e && (r = r.filter((function(e) {
			return Object.getOwnPropertyDescriptor(t, e).enumerable;
		}))), n.push.apply(n, r);
	}
	return n;
}
function a(t) {
	for (var e = 1; e < arguments.length; e++) {
		var n = null != arguments[e] ? arguments[e] : {};
		e % 2 ? i(Object(n), !0).forEach((function(e) {
			s(t, e, n[e]);
		})) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : i(Object(n)).forEach((function(e) {
			Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
		}));
	}
	return t;
}
function s(t, e, n) {
	return (e = y(e)) in t ? Object.defineProperty(t, e, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : t[e] = n, t;
}
function u(t, e) {
	return l(t) || function(t, e) {
		var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
		if (null != n) {
			var r, i, a, s, u = [], o = !0, h = !1;
			try {
				if (a = (n = n.call(t)).next, 0 === e) {
					if (Object(n) !== n) return;
					o = !1;
				} else for (; !(o = (r = a.call(n)).done) && (u.push(r.value), u.length !== e); o = !0);
			} catch (t) {
				h = !0, i = t;
			} finally {
				try {
					if (!o && null != n.return && (s = n.return(), Object(s) !== s)) return;
				} finally {
					if (h) throw i;
				}
			}
			return u;
		}
	}(t, e) || h(t, e) || o();
}
function o() {
	throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function h(t, e) {
	if (t) {
		if ("string" == typeof t) return c(t, e);
		var n = Object.prototype.toString.call(t).slice(8, -1);
		return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? c(t, e) : void 0;
	}
}
function c(t, e) {
	(null == e || e > t.length) && (e = t.length);
	for (var n = 0, r = new Array(e); n < e; n++) r[n] = t[n];
	return r;
}
function l(t) {
	if (Array.isArray(t)) return t;
}
function f(t, e) {
	for (var n = 0; n < e.length; n++) {
		var r = e[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(t, y(r.key), r);
	}
}
function y(e) {
	var n = function(e, n) {
		if ("object" !== t(e) || null === e) return e;
		var r = e[Symbol.toPrimitive];
		if (void 0 !== r) {
			var i = r.call(e, n || "default");
			if ("object" !== t(i)) return i;
			throw new TypeError("@@toPrimitive must return a primitive value.");
		}
		return ("string" === n ? String : Number)(e);
	}(e, "string");
	return "symbol" === t(n) ? n : String(n);
}
function d(t, e, n) {
	(function(t, e) {
		if (e.has(t)) throw new TypeError("Cannot initialize the same private elements twice on an object");
	})(t, e), e.set(t, n);
}
function m(t, e) {
	return function(t, e) {
		if (e.get) return e.get.call(t);
		return e.value;
	}(t, g(t, e, "get"));
}
function v(t, e, n) {
	return function(t, e, n) {
		if (e.set) e.set.call(t, n);
		else {
			if (!e.writable) throw new TypeError("attempted to set read only private field");
			e.value = n;
		}
	}(t, g(t, e, "set"), n), n;
}
function g(t, e, n) {
	if (!e.has(t)) throw new TypeError("attempted to " + n + " private field on non-instance");
	return e.get(t);
}
function p(t) {
	return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
function k(t) {
	return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
function D(t) {
	return t && t.constructor === Object;
}
function M(t) {
	if (!isNaN(t)) return parseInt(t);
}
function O(t) {
	return Array.isArray(t);
}
function S(t, e, n) {
	return void 0 === t || t < e || t > n;
}
var b, w, Y, L, W, j, x, N, A, I, P, T, F, E, H, V, J, _, C, U, R, $;
var init_index_module = __esmMin((() => {
	b = {
		name: "gregorian_en",
		months: [
			["January", "Jan"],
			["February", "Feb"],
			["March", "Mar"],
			["April", "Apr"],
			["May", "May"],
			["June", "Jun"],
			["July", "Jul"],
			["August", "Aug"],
			["September", "Sep"],
			["October", "Oct"],
			["November", "Nov"],
			["December", "Dec"]
		],
		weekDays: [
			["Saturday", "Sat"],
			["Sunday", "Sun"],
			["Monday", "Mon"],
			["Tuesday", "Tue"],
			["Wednesday", "Wed"],
			["Thursday", "Thu"],
			["Friday", "Fri"]
		],
		digits: [
			"0",
			"1",
			"2",
			"3",
			"4",
			"5",
			"6",
			"7",
			"8",
			"9"
		],
		meridiems: [["AM", "am"], ["PM", "pm"]]
	};
	w = {
		name: "gregorian",
		startYear: 1,
		yearLength: 365,
		epoch: 1721424,
		century: 20,
		weekStartDayIndex: 1,
		getMonthLengths: function(t) {
			return [
				31,
				t ? 29 : 28,
				31,
				30,
				31,
				30,
				31,
				31,
				30,
				31,
				30,
				31
			];
		},
		isLeap: function(t) {
			return t % 4 == 0 && t % 100 != 0 || t % 400 == 0;
		},
		getLeaps: function(t) {
			if (0 !== t) {
				for (var e = t > 0 ? 1 : -1, n = []; t > 0 ? e <= t : t <= e;) this.isLeap(e) && n.push(e), t > 0 ? e++ : e--;
				return n;
			}
		},
		getDayOfYear: function(t) {
			for (var e = t.year, n = t.month, r = t.day, i = this.getMonthLengths(this.isLeap(e)), a = 0; a < n.index; a++) r += i[a];
			return r;
		},
		getAllDays: function(t) {
			var e = t.year;
			return this.yearLength * (e - 1) + this.leapsLength(e) + this.getDayOfYear(t);
		},
		leapsLength: function(t) {
			return ((t - 1) / 4 | 0) + (-(t - 1) / 100 | 0) + ((t - 1) / 400 | 0);
		},
		guessYear: function(t, e) {
			return ~~(t / 365.24) + (e > 0 ? 1 : -1);
		}
	};
	Y = /* @__PURE__ */ new WeakMap();
	L = /* @__PURE__ */ new WeakMap();
	W = /* @__PURE__ */ new WeakMap();
	j = /* @__PURE__ */ new WeakMap();
	x = /* @__PURE__ */ new WeakMap();
	N = /* @__PURE__ */ new WeakMap();
	A = /* @__PURE__ */ new WeakMap();
	I = /* @__PURE__ */ new WeakMap();
	P = /* @__PURE__ */ new WeakMap();
	T = /* @__PURE__ */ new WeakMap();
	F = /* @__PURE__ */ new WeakMap();
	E = /* @__PURE__ */ new WeakMap();
	H = /* @__PURE__ */ new WeakMap();
	V = /* @__PURE__ */ new WeakMap();
	J = /* @__PURE__ */ new WeakMap();
	_ = /* @__PURE__ */ new WeakMap();
	C = /* @__PURE__ */ new WeakMap();
	U = /* @__PURE__ */ new WeakMap();
	R = /* @__PURE__ */ new WeakMap();
	$ = p(k(function() {
		function i(t) {
			var e = this;
			(function(t, e) {
				if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
			})(this, i), d(this, Y, {
				writable: !0,
				value: void 0
			}), d(this, L, {
				writable: !0,
				value: void 0
			}), d(this, W, {
				writable: !0,
				value: void 0
			}), d(this, j, {
				writable: !0,
				value: void 0
			}), d(this, x, {
				writable: !0,
				value: void 0
			}), d(this, N, {
				writable: !0,
				value: void 0
			}), d(this, A, {
				writable: !0,
				value: void 0
			}), d(this, I, {
				writable: !0,
				value: void 0
			}), d(this, P, {
				writable: !0,
				value: b
			}), d(this, T, {
				writable: !0,
				value: w
			}), d(this, F, {
				writable: !0,
				value: !1
			}), d(this, E, {
				writable: !0,
				value: {}
			}), d(this, H, {
				writable: !0,
				value: /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d\d\dZ$/
			}), d(this, V, {
				writable: !0,
				value: []
			}), d(this, J, {
				writable: !0,
				value: !0
			}), d(this, _, {
				writable: !0,
				value: function(t, n) {
					switch (t) {
						case "YYYY": return ["year", n];
						case "YY": return ["year", "".concat(m(e, T).century).concat(n)];
						case "MMMM":
						case "MMM": return ["month", e.months.findIndex((function(t) {
							var e = t.name, r = t.shortName;
							return new RegExp(n, "i").test(e + r);
						})) + 1];
						case "MM":
						case "M": return ["month", n];
						case "DD":
						case "D": return ["day", n];
						case "HH":
						case "H": return ["hour", n];
						case "hh":
						case "h":
							var r = M(n);
							return ["hour", r > 12 ? r - 12 : r];
						case "mm":
						case "m": return ["minute", n];
						case "ss":
						case "s": return ["second", n];
						case "SSS":
						case "SS":
						case "S": return ["millisecond", n];
						default: return [];
					}
				}
			}), d(this, C, {
				writable: !0,
				value: function() {
					return 0 === m(e, Y) && 0 !== m(e, T).startYear;
				}
			}), d(this, U, {
				writable: !0,
				value: function() {
					if (m(e, J) && e.isValid) {
						var t = Math.floor, n = function(e, n) {
							return [(a = e, (a < 0 ? -1 : 1) * Math.abs(t(e / n))), (r = e, i = n, (r < 0 && -0 !== t(r % i) ? i : 0) + t(e % n))];
							var r, i, a;
						}, r = function() {
							if (m(e, L) < 0 || m(e, L) > 11) {
								var t = m(e, L) < 0 ? -1 : 1, r = u(n(m(e, L), 12), 2), i = r[0], a = r[1];
								v(e, Y, m(e, Y) + i), v(e, L, a), m(e, C).call(e) && v(e, Y, t);
							}
						};
						for (v(e, J, !1), [
							[
								"millisecond",
								"second",
								1e3
							],
							[
								"second",
								"minute",
								60
							],
							[
								"minute",
								"hour",
								60
							],
							[
								"hour",
								"day",
								24
							]
						].forEach((function(t) {
							var r = u(t, 3), i = r[0], a = r[1], s = r[2];
							if (function(t, e) {
								return t >= e || t < 0;
							}(e[i], s)) {
								var o = u(n(e[i], s), 2), h = o[0], c = o[1];
								e[a] += h, e[i] = c;
							}
						})), v(e, J, !0), r(); m(e, W) < -m(e, T).yearLength || m(e, W) > m(e, T).yearLength;) {
							if (m(e, L) > 0) {
								for (var i = m(e, T).getMonthLengths(e.isLeap), a = 0; a < m(e, L); a++) v(e, W, m(e, W) + i[a]);
								v(e, L, 0);
							}
							var s = e.isLeap ? e.calendar.yearLength + 1 : e.calendar.yearLength;
							v(e, W, m(e, W) + s * (m(e, W) < 0 ? 1 : -1)), v(e, Y, m(e, Y) + (m(e, W) < 0 ? -1 : 1));
						}
						for (;;) {
							var o;
							for (r(); m(e, W) < 1;) v(e, L, m(e, L) - 1), r(), v(e, W, e.month.length + m(e, W));
							if (m(e, W) <= e.month.length || isNaN(m(e, W))) break;
							v(e, W, m(e, W) - e.month.length), v(e, L, (o = m(e, L), o++, o));
						}
						m(e, j) || v(e, j, 0), m(e, x) || v(e, x, 0), m(e, N) || v(e, N, 0), m(e, A) || v(e, A, 0);
					}
				}
			}), d(this, R, {
				writable: !0,
				value: function() {
					return (m(e, E).weekDays || m(e, P).weekDays).map((function(t, n) {
						var r = u(t, 2), i = r[0], a = r[1], s = n - e.weekStartDayIndex;
						return s < 0 && (s += 7), {
							name: i,
							shortName: a,
							index: s,
							number: s + 1,
							toString: function() {
								return this.number.toString();
							},
							valueOf: function() {
								return this.number;
							}
						};
					}));
				}
			});
			var n = D(t) ? a({}, t) : t, r = !0;
			if (n && "boolean" != typeof n || (n = { date: /* @__PURE__ */ new Date() }), D(n) || (n = { date: n }), 0 !== Object.keys(n).length) {
				for (var s in D(n.calendar) && v(this, T, n.calendar), D(n.locale) && v(this, P, n.locale), isNaN(n.year) && isNaN(n.month) && isNaN(n.day) && !n.date && (n.date = /* @__PURE__ */ new Date()), n.date && ("string" == typeof n.date && n.format && v(this, I, n.format), this.setDate(n.date), n.calendar && this.convert(n.calendar), r = !1), delete n.calendar, delete n.locale, delete n.date, n) this.set(s, n[s]);
				m(this, C).call(this) && v(this, Y, -1), r && m(this, U).call(this);
			}
		}
		var s = i, c = [
			{
				key: "parse",
				value: function(t) {
					if (!t) return this;
					var i, a, s = m(this, I), c = m(this, P).digits, f = r(c);
					try {
						for (f.s(); !(i = f.n()).done;) {
							var y = i.value;
							t = t.replace(new RegExp(y, "g"), c.indexOf(y));
						}
					} catch (t) {
						f.e(t);
					} finally {
						f.f();
					}
					if (s) for (var d = s.split(/[^\w\u0600-\u06FF]/), g = t.split(/[^\w\u0600-\u06FF]/), p = 0; p < d.length; p++) this.set.apply(this, e(m(this, _).call(this, d[p], g[p])));
					else {
						var b = (l(a = t.match(/(-?\d{2,4})?\W?([A-z]{3,9}|\d{1,2})?\W?(\d{1,2})?\W?(\d{1,2})?\W?(\d{1,2})?\W?(\d{1,2})?\W?(\d{1,3})?\W?(am|pm)?/)) || n(a) || h(a) || o()).slice(1), w = b[1];
						w && (w = /\d+/.test(w) ? M(w) - 1 : this.months.findIndex((function(t) {
							return new RegExp(w, "i").test(t.name);
						}))), b[1] = w;
						var D = u(b.map(M), 7), O = D[0], S = D[1], T = D[2], F = D[3], E = D[4], H = D[5], V = D[6];
						v(this, Y, O), v(this, L, S), v(this, W, T), v(this, j, F), v(this, x, E), v(this, N, H), v(this, A, V);
					}
					var J = u(m(this, P).meridiems[1], 2), C = J[0], R = J[1];
					return m(this, j) < 12 && (t.includes(C) || t.includes(R)) && v(this, j, m(this, j) + 12), m(this, U).call(this), this;
				}
			},
			{
				key: "convert",
				value: function() {
					var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : w, e = arguments.length > 1 ? arguments[1] : void 0;
					if (D(e) && v(this, P, e), !D(t) || t.name === m(this, T).name) return this;
					var n = this.toJulianDay() - t.epoch, r = new i({
						calendar: t,
						year: t.guessYear(n, m(this, Y)),
						month: 1,
						day: 1
					});
					return r.day += n - r.toDays(), v(this, Y, r.year), v(this, L, r.month.index), v(this, W, r.day), v(this, T, t), this;
				}
			},
			{
				key: "format",
				value: function(e, n) {
					if (!this.isValid || e && "string" != typeof e) return "";
					e || (e = m(this, I) || "YYYY/MM/DD"), O(n) || (n = []), n = (n = n.concat(m(this, V))).filter((function(e) {
						return "string" == typeof e || (console.warn("type of all items in the ignore list must be string, found", t(e)), !1);
					})).map((function(t) {
						return t.replace(/[*/+\-()[\]{}\s$^]/g, (function(t) {
							return "\\" + t;
						}));
					}));
					var i, a = new RegExp("".concat(n.join("|")).concat(n.length > 0 ? "|" : "", "YYYY|YY|MMMM|MMM|MM|M|WW|W|DDDD|DDD|DD|D|dddd|ddd|dd|d|HH|H|hh|h|mm|m|ss|s|SSS|SS|S|A|a|."), "g"), s = "", u = r(e.match(a) || []);
					try {
						for (u.s(); !(i = u.n()).done;) {
							var o = i.value, h = this.getValue(o);
							s += n.includes(o) ? o : 0 === h ? h : h || o;
						}
					} catch (t) {
						u.e(t);
					} finally {
						u.f();
					}
					var c = this.digits;
					return s.replace(/[0-9]/g, (function(t) {
						return c[t];
					}));
				}
			},
			{
				key: "getProperty",
				value: function(t) {
					return this.getValue(t);
				}
			},
			{
				key: "getValue",
				value: function(t) {
					var e = function(t) {
						return t < 10 ? "0" + t : t;
					};
					switch (t) {
						case "YYYY": return this.year;
						case "YY": return this.year.toString().substring(2, 4);
						case "MMMM": return this.month.name;
						case "MMM": return this.month.shortName;
						case "MM": return e(this.month.number);
						case "M": return this.month.number;
						case "WW": return e(this.weekOfYear);
						case "W": return this.weekOfYear;
						case "DDDD":
						case "DDD": return this.dayOfYear;
						case "DD": return e(this.day);
						case "D": return this.day;
						case "HH": return e(this.hour);
						case "H": return this.hour;
						case "dddd": return this.weekDay.name;
						case "ddd": return this.weekDay.shortName;
						case "dd": return e(this.weekDay.number);
						case "d": return this.weekDay.number;
						case "hh": return e(this.hour > 12 ? this.hour - 12 : this.hour || 12);
						case "h": return this.hour > 12 ? this.hour - 12 : this.hour || 12;
						case "mm": return e(this.minute);
						case "m": return this.minute;
						case "ss": return e(this.second);
						case "s": return this.second;
						case "SSS": return m(this, A) < 10 ? "00".concat(m(this, A)) : m(this, A) < 100 ? "0".concat(m(this, A)) : m(this, A);
						case "SS": return m(this, A) < 10 ? "00" : m(this, A) < 100 ? ("0" + m(this, A)).substring(2, 0) : m(this, A).toString().substring(0, 2);
						case "S": return m(this, A) < 10 || m(this, A) < 100 ? "0" : m(this, A).toString().substring(0, 1);
						case "a": return this.hour >= 12 ? m(this, P).meridiems[1][1] : m(this, P).meridiems[0][1];
						case "A": return this.hour >= 12 ? m(this, P).meridiems[1][0] : m(this, P).meridiems[0][0];
						default: return "";
					}
				}
			},
			{
				key: "setYear",
				value: function(t) {
					return this.year = t, this;
				}
			},
			{
				key: "setMonths",
				value: function(t) {
					return this.months = t, this;
				}
			},
			{
				key: "setMonth",
				value: function(t) {
					return this.month = t, this;
				}
			},
			{
				key: "setWeekDays",
				value: function(t) {
					return this.weekDays = t, this;
				}
			},
			{
				key: "setDigits",
				value: function(t) {
					return this.digits = t, this;
				}
			},
			{
				key: "setDay",
				value: function(t) {
					return this.day = t, this;
				}
			},
			{
				key: "setHour",
				value: function(t) {
					return this.hour = t, this;
				}
			},
			{
				key: "setMinute",
				value: function(t) {
					return this.minute = t, this;
				}
			},
			{
				key: "setSecond",
				value: function(t) {
					return this.second = t, this;
				}
			},
			{
				key: "setMillisecond",
				value: function(t) {
					return this.millisecond = t, this;
				}
			},
			{
				key: "setFormat",
				value: function(t) {
					return v(this, I, t), this;
				}
			},
			{
				key: "setLocale",
				value: function(t) {
					return this.locale = t, this;
				}
			},
			{
				key: "setCalendar",
				value: function(t) {
					return this.calendar = t, this;
				}
			},
			{
				key: "setDate",
				value: function(t) {
					if ("string" == typeof t) {
						if (!m(this, H).test(t)) return this.parse(t);
						t = new Date(t);
					}
					return "number" == typeof t && (t = new Date(t)), t instanceof Date && (v(this, T, w), v(this, Y, t.getFullYear()), v(this, L, t.getMonth()), v(this, W, t.getDate()), v(this, j, t.getHours()), v(this, x, t.getMinutes()), v(this, N, t.getSeconds()), v(this, A, t.getMilliseconds()), v(this, F, !1)), t instanceof i && (v(this, Y, t.year), v(this, L, t.month.index), v(this, W, t.day), v(this, j, t.hour), v(this, x, t.minute), v(this, N, t.second), v(this, A, t.millisecond), v(this, P, t.locale), v(this, I, t._format), v(this, T, t.calendar), v(this, F, t.isUTC), v(this, V, t.ignoreList), v(this, E, t.custom)), this;
				}
			},
			{
				key: "setIgnoreList",
				value: function(t) {
					return this.ignoreList = t, this;
				}
			},
			{
				key: "set",
				value: function(t, e) {
					if (null == t) return this;
					if (D(t)) {
						var n = a({}, t);
						for (var r in n.date && (this.setDate(n.date), delete n.date), n.calendar && (this.convert(n.calendar), delete n.calendar), n.locale && (this.setLocale(n.locale), delete n.locale), v(this, J, !1), n) this.set(r, n[r]);
						return v(this, J, !0), m(this, U).call(this), this;
					}
					"format" === t && (t = "_format");
					try {
						this[t] = e;
					} catch (t) {}
					return this;
				}
			},
			{
				key: "add",
				value: function(t, e) {
					if (!(t = M(t)) || !e) return this;
					switch (e) {
						case "years":
						case "y":
							e = "year";
							break;
						case "months":
						case "M":
							e = "month";
							break;
						case "days":
						case "d":
							e = "day";
							break;
						case "hours":
						case "h":
							e = "hour";
							break;
						case "minutes":
						case "m":
							e = "minute";
							break;
						case "seconds":
						case "s":
							e = "second";
							break;
						case "milliseconds":
						case "ms": e = "millisecond";
					}
					return this[e] += t, this;
				}
			},
			{
				key: "subtract",
				value: function(t, e) {
					return this.add(-t, e);
				}
			},
			{
				key: "toFirstOfYear",
				value: function() {
					return this.month = 1, this.day = 1, this;
				}
			},
			{
				key: "toLastOfYear",
				value: function() {
					return this.day >= 29 && (this.day = 29), this.month = 12, this.toLastOfMonth(), this;
				}
			},
			{
				key: "toFirstOfMonth",
				value: function() {
					return v(this, W, 1), this;
				}
			},
			{
				key: "toLastOfMonth",
				value: function() {
					return v(this, W, 0), v(this, L, m(this, L) + 1), m(this, U).call(this), this;
				}
			},
			{
				key: "toFirstOfWeek",
				value: function() {
					return this.day -= this.weekDay.index, this;
				}
			},
			{
				key: "toLastOfWeek",
				value: function() {
					return this.day += 6 - this.weekDay.index, this;
				}
			},
			{
				key: "toFirstWeekOfYear",
				value: function() {
					return this.toFirstOfYear(), 0 === this.weekDay.index ? this : this.toLastOfWeek().setDay(this.day + 1);
				}
			},
			{
				key: "toLastWeekOfYear",
				value: function() {
					return this.toLastOfYear().toFirstOfWeek();
				}
			},
			{
				key: "toString",
				value: function() {
					return this.format();
				}
			},
			{
				key: "toDate",
				value: function() {
					var t = new i(this);
					return "gregorian" !== m(this, T).name && t.convert(w), new Date(t.year, t.month.index, t.day, t.hour, t.minute, t.second, t.millisecond);
				}
			},
			{
				key: "toUTC",
				value: function() {
					return m(this, F) || (this.minute += this.toDate().getTimezoneOffset(), v(this, F, !0)), this;
				}
			},
			{
				key: "toUnix",
				value: function() {
					return this.unix;
				}
			},
			{
				key: "toJulianDay",
				value: function() {
					return this.toDays() + m(this, T).epoch;
				}
			},
			{
				key: "toObject",
				value: function() {
					return {
						year: m(this, Y),
						month: this.month,
						day: m(this, W),
						weekDay: this.weekDay,
						hour: m(this, j),
						minute: m(this, x),
						second: m(this, N),
						millisecond: m(this, A),
						weekOfYear: this.weekOfYear,
						dayOfYear: this.dayOfYear,
						daysLeft: this.daysLeft,
						calendar: m(this, T),
						locale: m(this, P),
						format: m(this, I) || "YYYY/MM/DD",
						ignoreList: m(this, V)
					};
				}
			},
			{
				key: "toJSON",
				value: function() {
					return this.valueOf();
				}
			},
			{
				key: "valueOf",
				value: function() {
					return this.toDate().valueOf();
				}
			},
			{
				key: "toDays",
				value: function() {
					if (this.isValid) return m(this, T).getAllDays(this);
				}
			},
			{
				key: "dayOfBeginning",
				get: function() {
					return this.toDays();
				}
			},
			{
				key: "dayOfYear",
				get: function() {
					if (this.isValid) return m(this, T).getDayOfYear(this);
				}
			},
			{
				key: "weekOfYear",
				get: function() {
					if (this.isValid) return 1 + ~~(this.dayOfYear / 7);
				}
			},
			{
				key: "daysLeft",
				get: function() {
					if (this.isValid) {
						var t = m(this, T).yearLength;
						return (this.isLeap ? t + 1 : t) - this.dayOfYear;
					}
				}
			},
			{
				key: "year",
				get: function() {
					return m(this, Y);
				},
				set: function(t) {
					v(this, Y, M(t)), m(this, U).call(this);
				}
			},
			{
				key: "month",
				get: function() {
					return this.months[m(this, L)] || {};
				},
				set: function(t) {
					var e;
					t = null !== (e = M(t.valueOf()) - 1) && void 0 !== e ? e : void 0, v(this, L, t), S(t, 0, 11) && m(this, U).call(this);
				}
			},
			{
				key: "monthIndex",
				get: function() {
					return m(this, L);
				}
			},
			{
				key: "day",
				get: function() {
					return m(this, W);
				},
				set: function(t) {
					t = M(t), v(this, W, t), S(t, 1, 28) && m(this, U).call(this);
				}
			},
			{
				key: "weekDay",
				get: function() {
					if (!this.isValid) return {};
					var t = (this.toJulianDay() + 3) % 7;
					return m(this, R).call(this)[t];
				}
			},
			{
				key: "hour",
				get: function() {
					return m(this, j);
				},
				set: function(t) {
					t = M(t), v(this, j, t), S(t, 0, 23) && m(this, U).call(this);
				}
			},
			{
				key: "minute",
				get: function() {
					return m(this, x);
				},
				set: function(t) {
					t = M(t), v(this, x, t), S(t, 0, 59) && m(this, U).call(this);
				}
			},
			{
				key: "second",
				get: function() {
					return m(this, N);
				},
				set: function(t) {
					t = M(t), v(this, N, t), S(t, 0, 59) && m(this, U).call(this);
				}
			},
			{
				key: "millisecond",
				get: function() {
					return m(this, A);
				},
				set: function(t) {
					t = M(t), v(this, A, t), S(t, 0, 999) && m(this, U).call(this);
				}
			},
			{
				key: "months",
				get: function() {
					var t = m(this, T).getMonthLengths(this.isLeap);
					return (m(this, E).months || m(this, P).months).map((function(e, n) {
						var r = u(e, 2);
						return {
							name: r[0],
							shortName: r[1],
							length: t[n],
							index: n,
							number: n + 1,
							toString: function() {
								return this.number.toString();
							},
							valueOf: function() {
								return this.number;
							}
						};
					}));
				},
				set: function(t) {
					if (!t) return delete m(this, E).months;
					O(t) && 12 === t.length && t.every((function(t) {
						return O(t) && 2 === t.length && t.every((function(t) {
							return "string" == typeof t;
						}));
					})) && (m(this, E).months = t);
				}
			},
			{
				key: "weekDays",
				get: function() {
					return m(this, R).call(this).sort((function(t, e) {
						return t.index - e.index;
					}));
				},
				set: function(t) {
					if (!t) return delete m(this, E).weekDays;
					O(t) && 7 === t.length && t.every((function(t) {
						return O(t) && 2 === t.length && t.every((function(t) {
							return "string" == typeof t;
						}));
					})) && (m(this, E).weekDays = t);
				}
			},
			{
				key: "leaps",
				get: function() {
					return m(this, T).getLeaps(m(this, Y));
				}
			},
			{
				key: "calendar",
				get: function() {
					return m(this, T);
				},
				set: function(t) {
					this.convert(t);
				}
			},
			{
				key: "locale",
				get: function() {
					return m(this, P);
				},
				set: function() {
					var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : b;
					D(t) && v(this, P, t);
				}
			},
			{
				key: "custom",
				get: function() {
					return m(this, E);
				}
			},
			{
				key: "meridiems",
				get: function() {
					return m(this, P).meridiems;
				}
			},
			{
				key: "digits",
				get: function() {
					return m(this, E).digits || m(this, P).digits;
				},
				set: function(t) {
					if (!t) return delete m(this, E).digits;
					O(t) && 10 === t.length && (m(this, E).digits = t);
				}
			},
			{
				key: "_format",
				get: function() {
					return m(this, I);
				},
				set: function(t) {
					"string" == typeof t && v(this, I, t);
				}
			},
			{
				key: "isLeap",
				get: function() {
					return m(this, T).isLeap(m(this, Y));
				}
			},
			{
				key: "isValid",
				get: function() {
					return !isNaN(m(this, Y)) && !isNaN(m(this, L)) && !isNaN(m(this, W));
				}
			},
			{
				key: "isUTC",
				get: function() {
					return m(this, F);
				}
			},
			{
				key: "unix",
				get: function() {
					return (this.valueOf() - this.millisecond) / 1e3;
				}
			},
			{
				key: "ignoreList",
				get: function() {
					return m(this, V);
				},
				set: function(t) {
					O(t) && v(this, V, t);
				}
			},
			{
				key: "weekStartDayIndex",
				get: function() {
					return m(this, T).weekStartDayIndex;
				},
				set: function(t) {
					void 0 !== (t = M(t)) && (m(this, T).weekStartDayIndex = Math.abs(t) % 7);
				}
			},
			{
				key: "date",
				set: function(t) {
					this.setDate(t);
				}
			}
		], y;
		return c && f(s.prototype, c), y && f(s, y), Object.defineProperty(s, "prototype", { writable: !1 }), i;
	}()));
}));
// node_modules/react-multi-date-picker/build/index.js
var require_build = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: !0 });
	var e = require_react();
	var r = require_browser_min();
	var t = (init_index_module(), __toCommonJS(index_module_exports));
	function n(e) {
		return e && "object" == typeof e && "default" in e ? e : { default: e };
	}
	var a = n(e);
	var o = n(r);
	var d = n(t);
	function i(e, r) {
		var t = Object.keys(e);
		if (Object.getOwnPropertySymbols) {
			var n = Object.getOwnPropertySymbols(e);
			r && (n = n.filter((function(r) {
				return Object.getOwnPropertyDescriptor(e, r).enumerable;
			}))), t.push.apply(t, n);
		}
		return t;
	}
	function l(e) {
		for (var r = 1; r < arguments.length; r++) {
			var t = null != arguments[r] ? arguments[r] : {};
			r % 2 ? i(Object(t), !0).forEach((function(r) {
				c(e, r, t[r]);
			})) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : i(Object(t)).forEach((function(r) {
				Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
			}));
		}
		return e;
	}
	function c(e, r, t) {
		return (r = function(e) {
			var r = function(e, r) {
				if ("object" != typeof e || null === e) return e;
				var t = e[Symbol.toPrimitive];
				if (void 0 !== t) {
					var n = t.call(e, r || "default");
					if ("object" != typeof n) return n;
					throw new TypeError("@@toPrimitive must return a primitive value.");
				}
				return ("string" === r ? String : Number)(e);
			}(e, "string");
			return "symbol" == typeof r ? r : String(r);
		}(r)) in e ? Object.defineProperty(e, r, {
			value: t,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = t, e;
	}
	function u() {
		return u = Object.assign ? Object.assign.bind() : function(e) {
			for (var r = 1; r < arguments.length; r++) {
				var t = arguments[r];
				for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
			}
			return e;
		}, u.apply(this, arguments);
	}
	function s(e, r) {
		if (null == e) return {};
		var t, n, a = function(e, r) {
			if (null == e) return {};
			var t, n, a = {}, o = Object.keys(e);
			for (n = 0; n < o.length; n++) t = o[n], r.indexOf(t) >= 0 || (a[t] = e[t]);
			return a;
		}(e, r);
		if (Object.getOwnPropertySymbols) {
			var o = Object.getOwnPropertySymbols(e);
			for (n = 0; n < o.length; n++) t = o[n], r.indexOf(t) >= 0 || Object.prototype.propertyIsEnumerable.call(e, t) && (a[t] = e[t]);
		}
		return a;
	}
	function f(e, r) {
		return function(e) {
			if (Array.isArray(e)) return e;
		}(e) || function(e, r) {
			var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
			if (null != t) {
				var n, a, o, d, i = [], l = !0, c = !1;
				try {
					if (o = (t = t.call(e)).next, 0 === r) {
						if (Object(t) !== t) return;
						l = !1;
					} else for (; !(l = (n = o.call(t)).done) && (i.push(n.value), i.length !== r); l = !0);
				} catch (e) {
					c = !0, a = e;
				} finally {
					try {
						if (!l && null != t.return && (d = t.return(), Object(d) !== d)) return;
					} finally {
						if (c) throw a;
					}
				}
				return i;
			}
		}(e, r) || m(e, r) || function() {
			throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
		}();
	}
	function p(e) {
		return function(e) {
			if (Array.isArray(e)) return h(e);
		}(e) || function(e) {
			if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e);
		}(e) || m(e) || function() {
			throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
		}();
	}
	function m(e, r) {
		if (e) {
			if ("string" == typeof e) return h(e, r);
			var t = Object.prototype.toString.call(e).slice(8, -1);
			return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? h(e, r) : void 0;
		}
	}
	function h(e, r) {
		(null == r || r > e.length) && (r = e.length);
		for (var t = 0, n = new Array(r); t < r; t++) n[t] = e[t];
		return n;
	}
	function y(e, r) {
		var t = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
		if (!t) {
			if (Array.isArray(e) || (t = m(e)) || r && e && "number" == typeof e.length) {
				t && (e = t);
				var n = 0, a = function() {};
				return {
					s: a,
					n: function() {
						return n >= e.length ? { done: !0 } : {
							done: !1,
							value: e[n++]
						};
					},
					e: function(e) {
						throw e;
					},
					f: a
				};
			}
			throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
		}
		var o, d = !0, i = !1;
		return {
			s: function() {
				t = t.call(e);
			},
			n: function() {
				var e = t.next();
				return d = e.done, e;
			},
			e: function(e) {
				i = !0, o = e;
			},
			f: function() {
				try {
					d || null == t.return || t.return();
				} finally {
					if (i) throw o;
				}
			}
		};
	}
	function g(e) {
		return Array.isArray(e);
	}
	function v(r) {
		var t = r.state.date, n = t.calendar, o = t.locale, i = r.customWeekDays, l = r.weekStartDayIndex, c = r.displayWeekNumbers, u = r.weekNumber, s = e.useMemo((function() {
			var e = i;
			return g(e) && e.length >= 7 ? (e.length = 7, e = e.map((function(e) {
				return g(e) & e.length > 1 ? e = e[1] : g(e) && (e = e[0]), e;
			}))) : e = new d.default({
				year: 1,
				calendar: n,
				locale: o
			}).weekDays.map((function(e) {
				return e.shortName;
			})), e;
		}), [
			n,
			o,
			i
		]);
		return s = p(s).slice(l).concat(p(s).splice(0, l)), a.default.createElement("div", { className: "rmdp-week" }, c && a.default.createElement("div", { className: "rmdp-week-day" }, u), s.map((function(e, r) {
			return a.default.createElement("div", {
				key: r,
				className: "rmdp-week-day"
			}, e);
		})));
	}
	function b(e, r) {
		var t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], n = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
		if (!e || !r) return !1;
		if (e.year === r.year) {
			if (n) return !0;
			if (e.monthIndex === r.monthIndex) return !!t || e.day === r.day;
		}
	}
	function x(e) {
		var r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "YYYY/MM/DD";
		return e.format(r);
	}
	function w(e, r, t) {
		var n = t.multiple, a = t.range, o = t.selectedDate, i = t.onlyMonthPicker, l = t.onlyYearPicker, c = t.format, u = t.focused, s = t.weekPicker;
		e.setFormat(c);
		var m = new d.default(e);
		return o = n && a ? function() {
			var e = !0;
			g(o) || (o = [[o]]);
			var r = o.find((function(e) {
				return 1 === e.length;
			})), t = i ? "YYYY/MM" : "YYYY/MM/DD", n = o;
			if (r) {
				var a = r[0];
				n = n.filter((function(e) {
					if (1 === e.length) return !0;
					var r = f(e, 2), n = r[0], o = r[1], d = f([a, m].sort((function(e, r) {
						return e - r;
					})), 2), l = f([
						n,
						o,
						d[0],
						d[1]
					].map((function(e) {
						return x(e, t);
					})), 4), c = l[0], u = l[1], s = l[2], p = l[3];
					return !(s <= c && p >= u || s >= c && p >= u && s <= u || s <= c && p <= u && p >= c);
				}));
			} else n = n.filter((function(e) {
				if (!g(e)) return !0;
				if (0 === e.length) return !1;
				var r = f(e, 2), a = f([
					r[0],
					r[1],
					m
				].map((function(e) {
					return x(e, t);
				})), 3), o = a[0], d = a[1], i = a[2];
				return !(i >= o && i <= d);
			}));
			n = n.map((function(r) {
				var t;
				return g(r) ? 1 === r.length ? (e = !1, t = r.concat(m)) : t = r : (e = !1, t = [r, m]), t.sort((function(e, r) {
					return e - r;
				}));
			})), e && (n = [].concat(p(n), [[m]]));
			return n;
		}() : n ? function() {
			var t = o.filter((function(r) {
				return !b(e, r, i, l);
			}));
			t.length === o.length ? t.push(m) : m = t.find((function(e) {
				return b(e, u);
			}));
			r && t.sort((function(e, r) {
				return e - r;
			}));
			return t;
		}() : a ? function() {
			if (s) return [new d.default(m).toFirstOfWeek(), new d.default(m).toLastOfWeek()];
			if (2 === o.length || 0 === o.length) return [m];
			if (1 === o.length) return [o[0], m].sort((function(e, r) {
				return e - r;
			}));
		}() : m, [o, m];
	}
	function k(e, r, t, n) {
		var a = [], o = t ? "YYYY/MM" : "YYYY/MM/DD", d = x(e, o);
		function i(r) {
			var n = r[0], i = r[1];
			if (1 === r.length) b(e, n, t) && a.push("rmdp-range");
			else if (2 === r.length) {
				var c = f([n, i].map((function(e) {
					return x(e, o);
				})), 2), u = c[0], s = c[1];
				d >= u && d <= s && a.push("rmdp-range"), d === u && a.push("start"), d === s && a.push("end");
			}
		}
		return n ? (g(r) ? r : [[r]]).forEach(i) : i(r), a.join(" ");
	}
	function D(e, r, t, n) {
		var a = arguments.length > 5 ? arguments[5] : void 0, o = [];
		if (n && t) {
			var d, i = "day" === (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "day") ? "YYYY/MM/DD" : "YYYY/MM", l = t.format(i), c = e.format(i);
			if (a || 1 !== (null == r ? void 0 : r.length)) {
				if (a && g(r)) {
					var u, s = y(r);
					try {
						for (s.s(); !(u = s.n()).done;) {
							var f = u.value;
							if (g(f) && 1 === f.length) {
								d = f[0].format(i);
								break;
							}
						}
					} catch (e) {
						s.e(e);
					} finally {
						s.f();
					}
				}
			} else d = r[0].format(i);
			(c > d && c <= l || c < d && c >= l) && (o.push("rmdp-range-hover"), c === l && o.push(l > d ? "end" : "start"), g(r) && r.flat().some((function(e) {
				return e.format(i) === c;
			})) && o.push("force"));
		}
		return o;
	}
	function Y(e, r, t) {
		if (e) {
			var n = E(e);
			return t ? Array.from(n.querySelectorAll(r)) : n.querySelector(r);
		}
	}
	function E(e) {
		return e.closest(".rmdp-calendar");
	}
	var O = [
		"selected",
		"today",
		"day:not(.rmdp-day-hidden):not(.rmdp-disabled)"
	];
	function M(e, r, t) {
		var n = t.type, a = void 0 === n ? "day" : n, o = t.format;
		e.preventDefault();
		var i = e.currentTarget, c = e.key, u = e.code, s = "day" === a ? 7 : 3, f = E(i), p = f && f.classList.contains("rmdp-rtl"), m = {
			ArrowRight: p ? -1 : 1,
			ArrowLeft: p ? 1 : -1,
			ArrowUp: -s,
			ArrowDown: s
		};
		if ("Space" === u || " " === c) i.click();
		else if (Object.keys(m).includes(c)) {
			var h = function() {
				if ("month" === a) return S(f, [O[2]]);
				var e = Y(i, y < 0 ? ".rmdp-left" : ".rmdp-right");
				e && (e.click(), S(f));
			}, y = m[c], g = new d.default(r.date).add(y, a);
			(function(t) {
				if (!t) return h();
				var n = t.getAttribute("class");
				n.includes("hidden") || n.includes("disabled") ? M(e, l(l({}, r), {}, { date: g }), {
					type: a,
					format: o
				}) : t.focus();
			})(Y(i, "[aria-label*=\"".concat(r.year ? "year ".concat(r.year + y) : g.format(o), "\"]")));
		} else {
			var v = Y(i, ".rmdp-arrow-container");
			v && v.focus();
		}
	}
	function S(e) {
		var r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : O, t = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], n = "[data-active='true']";
		e.querySelectorAll("".concat(n, " [tabindex='0']")).forEach((function(e) {
			return e.setAttribute("tabindex", "-1");
		})), setTimeout((function() {
			var a, o = y(r);
			try {
				for (o.s(); !(a = o.n()).done;) {
					var d = a.value, i = e.querySelector("".concat(n, " .rmdp-").concat(d));
					if (i) {
						i.setAttribute("tabindex", "0"), t && i.focus();
						break;
					}
				}
			} catch (e) {
				o.e(e);
			} finally {
				o.f();
			}
		}), 10);
	}
	var P = "dddd MMMM DD of YYYY";
	function C(r) {
		var t = r.state, n = r.onChange, o = r.showOtherDays, i = void 0 !== o && o, s = r.mapDays, p = r.onlyShowInRangeDates, m = r.customWeekDays, h = r.sort, y = r.numberOfMonths, g = r.isRTL, x = r.weekStartDayIndex, Y = r.handleFocusedDate, E = r.hideWeekDays, O = r.fullYear, S = f(r.monthAndYears, 1)[0], C = r.displayWeekNumbers, N = r.weekNumber, I = void 0 === N ? "" : N, j = r.rangeHover, T = r.highlightToday, A = e.useRef({}), R = e.useRef(), L = t.today, F = t.minDate, V = t.maxDate, W = t.range, B = t.multiple, K = t.date, _ = t.selectedDate, z = t.onlyMonthPicker, H = t.onlyYearPicker, q = t.mustShowMonthPicker, J = t.mustShowYearPicker, U = !z && !H, $ = f(e.useState(), 2), G = $[0], Q = $[1];
		A.current.date = K;
		var X = e.useMemo((function() {
			return U ? function(e, r, t, n) {
				if (!e) return [];
				for (var a = [], o = 0; o < t; o++) {
					var i = (e = new d.default(e).toFirstOfMonth()).monthIndex, l = [];
					e.toFirstOfWeek().add(n, "day"), e.monthIndex === i && e.day > 1 && e.subtract(7, "days");
					for (var c = 0; c < 6; c++) {
						for (var u = [], s = 0; s < 7; s++) u.push({
							date: new d.default(e),
							day: e.format("D"),
							current: e.monthIndex === i
						}), e.day += 1;
						if (l.push(u), c > 2 && e.monthIndex !== i) break;
					}
					a.push(l);
				}
				return a;
			}(A.current.date, 0, y, x) : [];
		}), [
			K.monthIndex,
			K.year,
			K.calendar,
			K.locale,
			U,
			i,
			y,
			x
		]);
		return U && a.default.createElement("div", {
			ref: R,
			className: "rmdp-day-picker ".concat(O ? "rmdp-full-year" : ""),
			style: { display: O ? "grid" : "flex" },
			onMouseLeave: function() {
				return j && Q();
			},
			"data-active": U && !q && !J
		}, X.map((function(e, r) {
			return a.default.createElement("div", {
				key: r,
				style: c({}, g ? "marginLeft" : "marginRight", r + (O ? 0 : 1) < y ? "10px" : "")
			}, O && a.default.createElement("div", { className: "rmdp-month-name" }, S[r]), !E && a.default.createElement(v, {
				state: t,
				customWeekDays: m,
				weekStartDayIndex: x,
				displayWeekNumbers: C,
				weekNumber: I
			}), e.map((function(e, o) {
				return a.default.createElement("div", {
					key: o,
					className: "rmdp-week"
				}, C && a.default.createElement("div", { className: "rmdp-day rmdp-disabled" }, a.default.createElement("span", null, e[0].date.format("WW"))), e.map((function(e, o) {
					var c = function(e) {
						if (!e.current && !i) return {};
						var r = {};
						return s.forEach((function(n) {
							var a, o = n({
								date: e.date,
								today: L,
								currentMonth: t.date.month,
								selectedDate: t.selectedDate,
								isSameDate: b
							});
							(null === (a = o) || void 0 === a ? void 0 : a.constructor) !== Object && (o = {}), (o.disabled || o.hidden) && (e.disabled = !0), o.hidden && (e.hidden = !0), r = l(l({}, r), o);
						})), delete r.disabled, delete r.hidden, r;
					}(e = {
						date: e.date,
						day: e.day,
						current: e.current
					}), m = Z(e) && !e.disabled, g = "".concat(m ? "sd" : ""), v = c.children;
					m && (g = "".concat(g, " ").concat(c.className || "")), delete c.className, delete c.children;
					var x = function(e, r) {
						var t = ["rmdp-day"], n = e.date, a = e.hidden, o = e.current;
						if (!Z(e) || a) t.push("rmdp-day-hidden");
						else {
							(F && n < F || V && n > V || e.disabled) && (t.push("rmdp-disabled"), e.disabled || (e.disabled = !0)), o || t.push("rmdp-deactive");
							var d = r > 1 && o || 1 === r;
							e.disabled && p || (b(n, L) && T && t.push("rmdp-today"), i = n, [].concat(_).some((function(e) {
								return b(e, i);
							})) && d && !W && t.push("rmdp-selected")), W && !e.disabled && d && (t.push(k(n, _, void 0, B)), t = t.concat(D(n, _, G, j, void 0, B)));
						}
						var i;
						return t.join(" ");
					}(e, y);
					return (e.hidden || e.disabled) && (g = g.replace("sd", "")), a.default.createElement("div", {
						key: o,
						tabIndex: -1,
						"aria-label": "Choose ".concat(e.date.format(P)),
						className: x,
						onMouseEnter: function() {
							return j && Q(e.date);
						},
						onKeyDown: function(r) {
							return M(r, e, { format: P });
						},
						onClick: function() {
							Z(e) && !e.disabled && function(e, r, a) {
								var o, i, c, u = e.date, s = e.current, p = t.selectedDate, m = t.focused, y = t.date, g = y, v = g.hour, b = g.minute, x = g.second;
								u.set({
									hour: (null === (o = p) || void 0 === o ? void 0 : o.hour) || v,
									minute: (null === (i = p) || void 0 === i ? void 0 : i.minute) || b,
									second: (null === (c = p) || void 0 === c ? void 0 : c.second) || x
								}), 1 !== a || s ? a > 1 && !s && (0 === r && u < y && (y = new d.default(y).toFirstOfMonth()), r > 0 && u.monthIndex > y.monthIndex + r && r + 1 === a && (y = new d.default(y).toFirstOfMonth().add(1, "month"))) : y = new d.default(y).toFirstOfMonth();
								var k = f(w(u, h, t), 2);
								p = k[0], m = k[1], n(p, l(l({}, t), {}, {
									date: y,
									focused: m,
									selectedDate: p
								})), Y(m, u);
							}(e, r, y);
						}
					}, a.default.createElement("span", u({ className: g }, c), Z(e) && !e.hidden ? null != v ? v : e.day : ""));
				})));
			})));
		})));
		function Z(e) {
			return !!e.current || i;
		}
	}
	function N(e) {
		var r = e.direction, t = e.onClick, n = e.disabled, o = e.onKeyDown;
		return a.default.createElement("button", {
			type: "button",
			className: "rmdp-arrow-container ".concat(r, " ").concat(n ? "disabled" : ""),
			onClick: t,
			onKeyDown: o,
			"aria-roledescription": "button to navigate ".concat(r.replace("rmdp-", ""))
		}, a.default.createElement("i", { className: "rmdp-arrow" }));
	}
	function I(r) {
		var t = r.state, n = r.setState, o = r.disableYearPicker, i = r.disableMonthPicker, c = r.buttons, u = r.renderButton, s = r.handleMonthChange, p = r.disabled, m = r.hideMonth, h = r.hideYear, y = r.isRTL, g = r.fullYear, v = f(r.monthAndYears, 2), b = v[0], x = v[1], w = r.monthYearSeparator, k = r.formatMonth, D = r.formatYear, Y = r.headerOrder, O = r.onYearChange, M = {}, P = t.date, C = t.onlyMonthPicker, I = t.onlyYearPicker, j = t.mustShowYearPicker, T = t.minDate, A = t.maxDate, R = t.year, L = t.today, F = T && P.year <= T.year && T.monthIndex > P.monthIndex - 1, V = A && P.year >= A.year && A.monthIndex < P.monthIndex + 1, W = L.year + 7;
		if (W -= 12 * Math.floor((W - R) / 12), (m || g) && h && !c) return null;
		if ((C || g) && (T && T.year >= P.year && (F = !0), A && A.year <= P.year && (V = !0)), j || I) {
			var B = W - 11;
			F = T && T.year > B, V = A && A.year < W;
		}
		return p && (F = !0, V = !0), a.default.createElement("div", { className: "rmdp-header" }, a.default.createElement("div", { style: {
			position: "relative",
			display: "flex",
			alignItems: "center"
		} }, Array.from(new Set(Y)).map((function(r, t) {
			return a.default.createElement(e.Fragment, { key: t }, function(r) {
				switch (r) {
					case "LEFT_BUTTON": return c && z("left");
					case "RIGHT_BUTTON": return c && z("right");
					case "MONTH_YEAR":
					case "YEAR_MONTH":
						if (g) return a.default.createElement("div", {
							className: "rmdp-header-values",
							style: M
						}, !h && P.format("YYYY"));
						var t = r.split("_").filter((function(e) {
							return "MONTH" === e && !m || "YEAR" === e && !h;
						}));
						return t.length > 1 && (t = [
							t[0],
							_(),
							t[1]
						]), b.map((function(r, n) {
							return a.default.createElement("div", {
								key: n,
								className: "rmdp-header-values",
								style: M
							}, t.map((function(t, d) {
								return a.default.createElement(e.Fragment, { key: d }, function(e, r, t) {
									switch (e) {
										case "MONTH": return a.default.createElement("span", {
											tabIndex: 0,
											onKeyDown: K,
											style: { cursor: p || i || C ? "default" : "pointer" },
											onClick: function(e) {
												return !i && q("mustShowMonthPicker", e);
											}
										}, function(e, r) {
											return "function" == typeof k ? k(e, r) : e;
										}(r, x[t]));
										case "YEAR": return a.default.createElement("span", {
											tabIndex: 0,
											onKeyDown: K,
											style: { cursor: p || o || I ? "default" : "pointer" },
											onClick: function(e) {
												return !o && q("mustShowYearPicker", e);
											}
										}, function(e, r) {
											return "function" == typeof k ? D(e, r) : e;
										}(x[t], r));
										default: return e;
									}
								}(t, r, n));
							})));
						}));
					default: return;
				}
			}(r));
		}))));
		function K(e) {
			var r = e.currentTarget, t = e.key, n = e.code;
			"Space" === n || " " === t ? (e.preventDefault(), r.click()) : "ArrowDown" === n && (e.preventDefault(), S(E(e.target)));
		}
		function _() {
			return w ? a.default.createElement("span", null, w) : y ? "،" : ",";
		}
		function z(r) {
			var t = function(e) {
				e.preventDefault(), H("right" === r ? 1 : -1, e);
			}, n = "left" === r && F || "right" === r && V;
			return u instanceof Function ? u(r, t, n, K) : e.isValidElement(u) ? e.cloneElement(u, {
				direction: r,
				handleClick: t,
				disabled: n,
				onKeyDown: K
			}) : a.default.createElement(N, {
				direction: "rmdp-".concat(r),
				onClick: t,
				onKeyDown: K,
				disabled: n
			});
		}
		function H(e, r) {
			p || e < 0 && F || e > 0 && V || (g ? (P.year += e, O?.(new d.default(P))) : j || I ? (R += 12 * e, e < 0 && T && R < T.year && (R = T.year), e > 0 && A && R > A.year && (R = A.year)) : (P.toFirstOfMonth(), C ? P.year += e : (P.month += e, s(P))), n(l(l({}, t), {}, {
				date: P,
				year: R
			})), S(E(r.target), void 0, !1));
		}
		function q(e, r) {
			if (!p) {
				var a = {
					mustShowMonthPicker: !1,
					mustShowYearPicker: !1
				};
				a[e] = !t[e], n(l(l({}, t), a)), S(E(r.target), void 0, !1);
			}
		}
	}
	function j(e) {
		return g(e) || (e = []), JSON.stringify(e);
	}
	var T = "MMMM of YYYY";
	function A(r) {
		var t = r.state, n = r.onChange, o = r.customMonths, i = r.sort, c = r.handleMonthChange, u = r.handleFocusedDate, s = r.rangeHover, p = r.highlightToday, m = r.numberOfMonths, h = t.date, y = t.today, v = t.minDate, x = t.maxDate, Y = t.calendar, O = t.locale, P = t.onlyMonthPicker, C = t.onlyYearPicker, N = t.range, I = t.onlyShowInRangeDates, A = (t.mustShowMonthPicker || P) && !C, R = f(e.useState(), 2), L = R[0], F = R[1];
		o = o && j(o);
		var V = e.useMemo((function() {
			var e = [], r = P ? m : 1, n = o && JSON.parse(o), a = new d.default({
				calendar: Y,
				locale: O,
				format: t.date._format,
				year: t.date.year,
				month: 1,
				day: 1
			});
			g(n) && n.length >= 12 ? (n.length = 12, n = n.map((function(e) {
				return g(e) ? e[0] : e;
			}))) : n = a.locale.months.map((function(e) {
				return f(e, 1)[0];
			}));
			for (var i = 0; i < r; i++) {
				for (var l = [], c = 0, u = 0; u < 4; u++) {
					for (var s = [], p = 0; p < 3; p++) s.push({
						date: new d.default(a),
						name: n[c]
					}), c++, a.add(1, "month");
					l.push(s);
				}
				e.push(l);
			}
			return e;
		}), [
			Y,
			O,
			o,
			t.date.year,
			t.date._format,
			m,
			P
		]);
		return a.default.createElement("div", {
			className: "".concat(P ? "only " : "", "rmdp-month-picker"),
			style: { display: A ? "flex" : "none" },
			"data-active": A,
			onMouseLeave: function() {
				return s && F();
			}
		}, V.map((function(e, r) {
			return a.default.createElement("div", {
				key: r,
				style: {
					margin: "0 5px",
					flex: 1
				}
			}, e.map((function(e, r) {
				return a.default.createElement("div", {
					key: r,
					className: "rmdp-ym"
				}, e.map((function(e, r) {
					var t = e.date, n = e.name;
					return a.default.createElement("div", {
						key: r,
						"aria-label": "Select ".concat(t.format(T)),
						tabIndex: -1,
						onKeyDown: function(e) {
							return M(e, { date: t }, {
								format: T,
								type: "month"
							});
						},
						className: B(t),
						onClick: function(e) {
							return W(t, e);
						},
						onMouseEnter: function() {
							return s && F(t);
						}
					}, a.default.createElement("span", { className: P ? "sd" : "" }, n));
				})));
			})));
		})));
		function W(e, r) {
			var a = t.selectedDate, o = t.focused, d = e.year, s = e.monthIndex;
			if (!(v && d <= v.year && s < v.monthIndex || x && d >= x.year && s > x.monthIndex)) {
				if (h.setMonth(s + 1), P) {
					var p = f(w(e, i, t), 2);
					a = p[0], o = p[1];
				} else c(h), S(E(r.target));
				n(P ? a : void 0, l(l({}, t), {}, {
					date: h,
					focused: o,
					selectedDate: a,
					mustShowMonthPicker: !1
				})), P && u(o, e);
			}
		}
		function B(e) {
			var r = ["rmdp-day"], n = e.year, a = e.monthIndex, o = t.selectedDate, d = t.multiple;
			if ((v && (n < v.year || n === v.year && a < v.monthIndex) || x && (n > x.year || n === x.year && a > x.monthIndex)) && r.push("rmdp-disabled"), !r.includes("rmdp-disabled") || !I) return b(y, e, !0) && p && r.push("rmdp-today"), P ? N ? (r.push(k(e, o, !0, d)), r = r.concat(D(e, o, L, s, "month", d))) : [].concat(o).some((function(r) {
				return b(r, e, !0);
			})) && r.push("rmdp-selected") : h.monthIndex === a && r.push("rmdp-selected"), r.join(" ");
		}
	}
	function R(e, r) {
		return e.replace(/[0-9]/g, (function(e) {
			return r[e];
		}));
	}
	var L = "YYYY";
	function F(r) {
		var t = r.state, n = r.onChange, o = r.sort, i = r.handleFocusedDate, c = r.onYearChange, u = r.rangeHover, s = r.highlightToday, p = t.date, m = t.today, h = t.minDate, y = t.maxDate, v = t.onlyYearPicker, b = t.range, x = t.onlyShowInRangeDates, k = t.year, D = t.mustShowYearPicker || v, Y = p.digits, O = f(e.useState(), 2), P = O[0], C = O[1], N = m.year - 4;
		N -= 12 * Math.ceil((N - k) / 12);
		var I = e.useMemo((function() {
			for (var e = [], r = N, t = 0; t < 4; t++) {
				for (var n = [], a = 0; a < 3; a++) n.push(r), r++;
				e.push(n);
			}
			return e;
		}), [N]);
		return a.default.createElement("div", {
			className: "".concat(v ? "only " : "", "rmdp-year-picker"),
			style: { display: D ? "block" : "none" },
			"data-active": D
		}, I.map((function(e, r) {
			return a.default.createElement("div", {
				key: r,
				className: "rmdp-ym",
				onMouseLeave: function() {
					return u && C();
				}
			}, e.map((function(e, r) {
				return a.default.createElement("div", {
					key: r,
					"aria-label": "Select year ".concat(e),
					tabIndex: -1,
					onKeyDown: function(r) {
						return M(r, {
							year: e,
							date: p
						}, {
							format: L,
							type: "year"
						});
					},
					className: j(e),
					onClick: function(r) {
						return function(e, r) {
							if (T(e)) return;
							var a = new d.default(t.date).setYear(e), u = t.selectedDate, s = t.focused;
							if (v) {
								var p = f(w(a, o, t), 2);
								u = p[0], s = p[1];
							} else h && a.monthIndex < h.monthIndex ? a = a.setMonth(h.monthIndex + 1) : y && a.monthIndex > y.monthIndex && (a = a.setMonth(y.monthIndex + 1)), c?.(a), S(E(r.target));
							n(v ? u : void 0, l(l({}, t), {}, {
								date: a,
								focused: s,
								selectedDate: u,
								mustShowYearPicker: !1
							})), v && i(s, a);
						}(e, r);
					},
					onMouseEnter: function() {
						return u && C(e);
					}
				}, a.default.createElement("span", { className: v ? "sd" : "" }, R(e.toString(), Y)));
			})));
		})));
		function j(e) {
			var r = ["rmdp-day"], n = t.date, a = t.selectedDate, o = t.multiple;
			if (T(e) && r.push("rmdp-disabled"), !r.includes("rmdp-disabled") || !x) {
				if (m.year === e && s && r.push("rmdp-today"), v) if (b) {
					var d = function(t) {
						var n = t[0], a = t[1];
						if (1 === t.length) {
							if (e === n.year && r.push("rmdp-range"), u) {
								var o = t[0].year;
								(e > o && e <= P || e < o && e >= P) && (r.push("rmdp-range-hover"), e === P && r.push(P > o ? "end" : "start"));
							}
						} else 2 === t.length && (e >= n.year && e <= a.year && r.push("rmdp-range"), e === n.year && r.push("start"), e === a.year && r.push("end"));
					};
					o ? (g(a) ? a : [[a]]).forEach((function(e) {
						return d(e);
					})) : d(a);
				} else [].concat(a).some((function(r) {
					return r && r.year === e;
				})) && r.push("rmdp-selected");
				else e === n.year && r.push("rmdp-selected");
				return r.join(" ");
			}
		}
		function T(e) {
			return h && e < h.year || y && e > y.year;
		}
	}
	function V(e, r, t) {
		return t || (e ? "MM/YYYY" : r ? "YYYY" : "YYYY/MM/DD");
	}
	function W(e, r) {
		var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "YYYY/MM/DD";
		return e instanceof d.default ? e.set({
			calendar: r,
			format: t
		}) : e = new d.default({
			date: e,
			calendar: r,
			format: t
		}), e;
	}
	function B(e) {
		"_self" in a.default.createElement("div") && console.warn(e.join("\n"));
	}
	var K = new d.default();
	var _ = K.calendar;
	var z = K.locale;
	function H(e, r) {
		return e && e.constructor !== Object && (B(q("calendar")), e = void 0), r && r.constructor !== Object && (B(q("locale")), r = void 0), [e || _, r || z];
	}
	function q(e) {
		return ["".concat(e, " must be an object"), "https://shahabyazdi.github.io/react-multi-date-picker/calendars/"];
	}
	function J(e) {
		return e && e.name ? e.name.split("_")[1] : "";
	}
	function U(e) {
		return ["fa", "ar"].includes(J(e));
	}
	function $(e, r) {
		void 0 === r && (r = {});
		var t = r.insertAt;
		if (e && "undefined" != typeof document) {
			var n = document.head || document.getElementsByTagName("head")[0], a = document.createElement("style");
			a.type = "text/css", "top" === t && n.firstChild ? n.insertBefore(a, n.firstChild) : n.appendChild(a), a.styleSheet ? a.styleSheet.cssText = e : a.appendChild(document.createTextNode(e));
		}
	}
	$(".rmdp-wrapper{background-color:#fff;border-radius:5px;direction:ltr;text-align:center;width:max-content}.rmdp-shadow{box-shadow:0 0 5px #8798ad}.rmdp-border{border:1px solid #cfd8e2}.rmdp-calendar{height:max-content;padding:4px}.rmdp-border-top{border-top:1px solid #cfd8e2}.rmdp-border-bottom{border-bottom:1px solid #cfd8e2}.rmdp-border-left{border-left:1px solid #cfd8e2}.rmdp-border-right{border-right:1px solid #cfd8e2}.rmdp-week,.rmdp-ym{display:flex;justify-content:space-between}.rmdp-ym{height:25%}.rmdp-day,.rmdp-week-day{color:#000;cursor:pointer;height:34px;position:relative;width:34px}.rmdp-calendar :focus{outline-color:#00539c}.rmdp-day:not(.rmdp-range):focus{border-radius:50%}.rmdp-ym .rmdp-day:not(.rmdp-range):focus{border-radius:15px}.rmdp-week-day{color:#0074d9;cursor:default;font-size:13px;font-weight:500}.rmdp-day span,.rmdp-week-day{display:flex;flex-direction:column;justify-content:center}.rmdp-day span{border-radius:50%;bottom:3px;font-size:14px;left:3px;position:absolute;right:3px;top:3px}.rmdp-day.rmdp-today span{background-color:#7fdbff;color:#fff}.rmdp-day.rmdp-selected span:not(.highlight){background-color:#0074d9;box-shadow:0 0 3px #8798ad;color:#fff}.rmdp-day.rmdp-deactive,.rmdp-day.rmdp-disabled{color:#8798ad}.rmdp-day.rmdp-deactive.rmdp-selected span{background-color:#4ca6f5;box-shadow:0 0 3px #bac5d3}.rmdp-ym .rmdp-day{flex:1;margin:auto}.rmdp-ym .rmdp-day span{border-radius:12px;padding:2px 0}.rmdp-range{background-color:#0074d9;box-shadow:0 0 3px #8798ad;color:#fff}.rmdp-range-hover{background-color:#7ea6f0;color:#fff}.rmdp-range-hover.start:not(.force),.rmdp-range.start:not(.force){border-bottom-left-radius:50%;border-top-left-radius:50%}.rmdp-range-hover.end:not(.force),.rmdp-range.end:not(.force){border-bottom-right-radius:50%;border-top-right-radius:50%}.rmdp-ym .rmdp-range-hover.start:not(.force),.rmdp-ym .rmdp-range.start:not(.force){border-bottom-left-radius:15px;border-top-left-radius:15px}.rmdp-ym .rmdp-range-hover.end:not(.force),.rmdp-ym .rmdp-range.end:not(.force){border-bottom-right-radius:15px;border-top-right-radius:15px}@media (hover:hover){.rmdp-day:not(.rmdp-disabled,.rmdp-day-hidden) span:hover{background-color:#7ea6f0;color:#fff}}.rmdp-day-picker{padding:5px}.rmdp-header{font-size:14px;margin-top:5px;padding:9px 0}.rmdp-month-picker,.rmdp-year-picker{background-color:#fff;border-radius:0 0 5px 5px;bottom:2px;left:2px;position:absolute;right:2px;top:2px}.only.rmdp-month-picker,.only.rmdp-year-picker{height:240px;position:static;width:240px}.rmdp-header-values{color:#000;margin:auto}.rmdp-header-values span{padding:0 0 0 5px}.rmdp-arrow{border:solid #0074d9;border-width:0 2px 2px 0;display:inline-block;height:3px;margin-top:5px;padding:2px;width:3px}.rmdp-right i{margin-right:3px;transform:rotate(-45deg);-webkit-transform:rotate(-45deg)}.rmdp-left i{margin-left:3px;transform:rotate(135deg);-webkit-transform:rotate(135deg)}.rmdp-left{left:0}.rmdp-right{right:0}.rmdp-arrow-container{background:transparent;border:none;border-radius:50%;cursor:pointer;display:flex;height:20px;justify-content:center;margin:0 5px;padding:0;width:20px}.rmdp-arrow-container:hover{background-color:#0074d9;box-shadow:0 0 3px #8798ad}.rmdp-arrow-container:hover .rmdp-arrow{border:solid #fff;border-width:0 2px 2px 0}.rmdp-arrow-container.disabled{cursor:default}.rmdp-arrow-container.disabled:hover{background-color:inherit;box-shadow:inherit}.rmdp-arrow-container.disabled .rmdp-arrow,.rmdp-arrow-container.disabled:hover .rmdp-arrow{border:solid gray;border-width:0 2px 2px 0}.rmdp-rtl{direction:rtl}.rmdp-rtl .rmdp-left i{margin-left:0;margin-right:3px;transform:rotate(-45deg);-webkit-transform:rotate(-45deg)}.rmdp-rtl .rmdp-right i{margin-left:3px;margin-right:0;transform:rotate(135deg);-webkit-transform:rotate(135deg)}.rmdp-rtl .rmdp-right{left:0;right:auto}.rmdp-rtl .rmdp-left{left:auto;right:0}.rmdp-rtl .rmdp-range-hover.start:not(.force),.rmdp-rtl .rmdp-range.start:not(.force){border-bottom-left-radius:unset;border-bottom-right-radius:50%;border-top-left-radius:unset;border-top-right-radius:50%}.rmdp-rtl .rmdp-range-hover.end:not(.force),.rmdp-rtl .rmdp-range.end:not(.force){border-bottom-left-radius:50%;border-bottom-right-radius:unset;border-top-left-radius:50%;border-top-right-radius:unset}.rmdp-rtl .rmdp-range.start.end:not(.force){border-radius:50%}.rmdp-rtl .rmdp-ym .rmdp-range-hover.start:not(.force),.rmdp-rtl .rmdp-ym .rmdp-range.start:not(.force){border-bottom-right-radius:15px;border-top-right-radius:15px}.rmdp-rtl .rmdp-ym .rmdp-range-hover.end:not(.force),.rmdp-rtl .rmdp-ym .rmdp-range.end:not(.force){border-bottom-left-radius:15px;border-top-left-radius:15px}.rmdp-day-hidden,.rmdp-day.rmdp-disabled{cursor:default}.rmdp-selected .highlight{box-shadow:0 0 3px #8798ad}.rmdp-day:not(.rmdp-disabled):not(.rmdp-day-hidden) .highlight-red:hover{background-color:#ff6687}.rmdp-day:not(.rmdp-deactive) .highlight-red{color:#cc0303}.rmdp-day.rmdp-deactive .highlight-red{color:#e08e8e}.rmdp-day.rmdp-selected .highlight-red{background-color:#ea0034;color:#fff}.rmdp-day.rmdp-deactive.rmdp-selected .highlight-red{background-color:#e4b0ba;color:#fff}.rmdp-day:not(.rmdp-disabled):not(.rmdp-day-hidden) .highlight-green:hover{background-color:#4db6ac}.rmdp-day:not(.rmdp-deactive) .highlight-green{color:#00796b}.rmdp-day.rmdp-deactive .highlight-green{color:#7ab3ac}.rmdp-day.rmdp-selected .highlight-green{background-color:#009688;color:#fff}.rmdp-day.rmdp-deactive.rmdp-selected .highlight-green{background-color:#749c98;color:#fff}.rmdp-day-hidden,.rmdp-day-hidden:hover span{background-color:unset;color:transparent}.rmdp-month-name{cursor:default;font-size:14px;margin:3px 0}.rmdp-full-year{grid-template-columns:1fr 1fr 1fr}@media (max-height:450px),(max-width:450px){.rmdp-day,.rmdp-week-day{height:28px;width:28px}.rmdp-day span{font-size:12px;padding-left:.5px}.only.rmdp-month-picker,.only.rmdp-year-picker{height:200px;width:230px}.rmdp-header{padding:3px 0 0}.rmdp-header,.rmdp-month-name{font-size:12px}.rmdp-full-year{grid-template-columns:1fr 1fr}}");
	var G = ["datePickerProps", "DatePicker"];
	function Q(r, t) {
		var n, o = r.value, i = r.calendar, c = r.locale, p = r.format, m = r.onlyMonthPicker, h = r.onlyYearPicker, y = r.range, v = void 0 !== y && y, b = r.multiple, x = void 0 !== b && b, w = r.className, k = r.role, D = r.weekDays, Y = r.months, E = r.children, O = r.onChange, M = r.showOtherDays, P = r.minDate, N = r.maxDate, T = r.mapDays, L = r.disableMonthPicker, B = r.disableYearPicker, K = r.formattingIgnoreList, _ = r.onReady, z = r.onlyShowInRangeDates, q = void 0 === z || z, J = r.zIndex, $ = void 0 === J ? 100 : J, Q = r.plugins, X = void 0 === Q ? [] : Q, ee = r.sort, re = r.numberOfMonths, te = void 0 === re ? 1 : re, ne = r.currentDate, ae = r.digits, oe = r.buttons, de = void 0 === oe || oe, ie = r.renderButton, le = r.weekStartDayIndex, ce = void 0 === le ? 0 : le, ue = r.disableDayPicker, se = r.onPropsChange, fe = r.onMonthChange, pe = r.onYearChange, me = r.onFocusedDateChange, he = r.readOnly, ye = r.disabled, ge = r.hideMonth, ve = r.hideYear, be = r.hideWeekDays, xe = r.shadow, we = void 0 === xe || xe, ke = r.fullYear, De = r.displayWeekNumbers, Ye = r.weekNumber, Ee = r.weekPicker, Oe = r.rangeHover, Me = r.monthYearSeparator, Se = r.formatMonth, Pe = r.formatYear, Ce = r.highlightToday, Ne = void 0 === Ce || Ce, Ie = r.headerOrder, je = void 0 === Ie ? [
			"LEFT_BUTTON",
			"MONTH_YEAR",
			"RIGHT_BUTTON"
		] : Ie, Te = r.style, Ae = void 0 === Te ? {} : Te, Re = r.autoFocus, Le = void 0 !== Re && Re;
		!ne || ne instanceof d.default || (console.warn("currentDate must be instance of DateObject"), ne = void 0), ("number" != typeof ce || ce < 0 || ce > 6) && (ce = 0), ("number" != typeof te || te < 1 || h) && (te = 1), !(x || v || g(o)) || v || x || (x = !0), Ee && (v = !0, x = !1), ke && (te = 12, m = !1, h = !1), h && !ge && (ge = !0);
		var Fe = f(H(i, c), 2);
		i = Fe[0], c = Fe[1], p = V(m, h, p), K = j(K), T = [].concat(T).filter(Boolean), X = [].concat.apply([], X);
		var Ve = f(e.useState({}), 2), We = Ve[0], Be = Ve[1], Ke = {}, _e = e.useRef({
			mustCallOnReady: !0,
			currentDate: ne
		});
		e.useEffect((function() {
			Be((function(e) {
				var r = _e.current.currentDate, t = e.date, n = e.selectedDate, a = e.initialValue, u = e.focused, s = e.mustSortDates;
				function f(e) {
					if (e) return e.calendar.name !== i.name && e.setCalendar(i), e.locale.name !== c.name && e.setLocale(c), e._format !== p && e.setFormat(p), e.digits = ae, e.ignoreList = JSON.parse(K), e;
				}
				function y(e) {
					return new d.default(r || e);
				}
				if (o) if (g(n = Z(o, i, c, p))) t || (t = y(n.flat()[0]));
				else if (t && 1 !== te) {
					var b = new d.default(t).toFirstOfMonth(), w = new d.default(t).add(te - 1, m ? "years" : "months").toLastOfMonth();
					(n < b || n > w) && (t = new d.default(n));
				} else t = y(n);
				else t || (t = y({
					calendar: i,
					locale: c,
					format: p
				})), a && (n = void 0);
				if ([].concat(n).flat().forEach(f), f(t), x || v || g(o)) {
					if (n || (n = []), g(n) || (n = x && v ? [[n]] : [n]), v && !x && n.length > 2) {
						var k = n[n.length - 1];
						n = [n[0], k], u = k;
					}
					x && !v && ee && !s ? (s = !0, n.sort((function(e, r) {
						return e - r;
					}))) : v && !x && n.sort((function(e, r) {
						return e - r;
					}));
				} else g(n) && (n = n.flat()[n.length - 1]);
				return ke && t.toFirstOfYear(), delete _e.current.currentDate, l(l({}, e), {}, {
					date: t,
					selectedDate: n,
					multiple: x,
					range: v,
					onlyMonthPicker: m,
					onlyYearPicker: h,
					initialValue: e.initialValue || o,
					value: o,
					focused: u,
					calendar: i,
					locale: c,
					format: p,
					mustSortDates: s,
					year: t.year,
					today: f(e.today) || new d.default({ calendar: i }),
					weekPicker: Ee
				});
			}));
		}), [
			o,
			i,
			c,
			p,
			m,
			h,
			v,
			x,
			ee,
			te,
			ae,
			K,
			ke,
			Ee
		]), e.useEffect((function() {
			(P || N) && Be((function(e) {
				var r = e.calendar, t = e.locale, n = e.format, d = f(function(e, r, t, n, a) {
					r && (r = W(r, n, a).set({
						hour: 0,
						minute: 0,
						second: 0,
						millisecond: 0
					}));
					t && (t = W(t, n, a).set({
						hour: 23,
						minute: 59,
						second: 59,
						millisecond: 999
					}));
					g(e) && (e = e.filter((function(e) {
						return !(r && e < r) && !(t && e > t);
					})));
					return [
						e,
						r,
						t
					];
				}(Z(o, r, t, n), P, N, r, n), 3), i = d[0], c = d[1], u = d[2];
				return l(l({}, e), {}, {
					inRangeDates: q ? i : e.selectedDate,
					minDate: c,
					maxDate: u
				});
			}));
		}), [
			P,
			N,
			q,
			o
		]), We.today && !_e.current.isReady && (_e.current.isReady = !0), e.useEffect((function() {
			_e.current.isReady && _e.current.mustCallOnReady && _ instanceof Function && (_e.current.mustCallOnReady = !1, _());
		}), [_e.current.isReady, _]);
		var ze = "rmdp-top-class " + tr(["top", "bottom"]), He = {
			top: [],
			bottom: [],
			left: [],
			right: []
		}, qe = U(null === (n = We.date) || void 0 === n ? void 0 : n.locale), Je = {
			state: We,
			setState: Be,
			onChange: Xe,
			sort: ee,
			handleFocusedDate: er,
			isRTL: qe,
			fullYear: ke,
			monthAndYears: function() {
				var e = We.date;
				if (!e) return [];
				for (var r = [], t = [], n = e.digits, a = 0; a < te; a++) {
					var o = void 0, d = e.year, i = e.monthIndex + a;
					if (m && (d += a), i > 11 && (i -= 12, m || d++), g(Y) && Y.length >= 12) {
						var l = Y[i];
						o = g(l) ? l[0] : l;
					} else o = e.months[i].name;
					d = R(d.toString(), n), r.push(o), t.push(d);
				}
				return [r, t];
			}(),
			rangeHover: Oe,
			highlightToday: Ne,
			numberOfMonths: te
		}, Ue = arguments[0], $e = Ue.datePickerProps, Ge = Ue.DatePicker, Qe = s(Ue, G);
		return e.useEffect((function() {
			var e = _e.current.Calendar;
			e && S(e, void 0, Le && !Ge);
		}), [
			Le,
			We.today,
			Ge
		]), function() {
			if (!_e.current.isReady || !g(X)) return;
			var r = {
				state: We,
				setState: Be,
				registerListener: nr,
				calendarProps: Qe,
				datePickerProps: $e,
				handleChange: Xe,
				Calendar: _e.current.Calendar,
				DatePicker: Ge,
				handlePropsChange: Ze,
				handleFocusedDate: function(e) {
					return er(e);
				},
				minDate: P,
				maxDate: N
			}, t = function(e) {
				return ue ? "bottom" : e.props.position || "right";
			};
			X.forEach((function(n, a) {
				if ("string" != typeof n.type) {
					var o = {}, d = t(n);
					if (He[d] && !n.props.disabled) {
						for (var i = 0; i < X.length; i++) if ("string" != typeof X[i].type && !X[i].props.disabled) {
							if (4 === Object.keys(o).length) break;
							var c = t(X[i]);
							["top", "bottom"].includes(d) ? (c === d && i > a && (o.bottom = !0), c === d && i < a && (o.top = !0)) : (ze.includes("border-top") && (o.top = !0), ze.includes("border-bottom") && (o.bottom = !0), c === d && i > a && (o.right = !0), c === d && i < a && (o.left = !0));
						}
						He[d].push(e.cloneElement(n, l({
							key: a,
							position: d,
							nodes: o
						}, r)));
					}
				} else "mapDays" === n.type && T.push(n.fn(r));
			}));
		}(), We.today ? a.default.createElement("div", {
			ref: function(e) {
				e && (e.date = We.date, e.set = function(e, r) {
					ye || Be(l(l({}, We), {}, { date: new d.default(We.date.set(e, r)) }));
				});
				if (_e.current.Calendar = e, t instanceof Function) return t(e);
				t && (t.current = e);
			},
			role: k || "dialog",
			className: "rmdp-wrapper rmdp-".concat(we ? "shadow" : "border", " ").concat(w || ""),
			style: l({ zIndex: $ }, Ae)
		}, He.top, a.default.createElement("div", {
			style: { display: "flex" },
			className: ze
		}, He.left, !ue && a.default.createElement("div", { className: "rmdp-calendar ".concat(qe ? "rmdp-rtl" : "", " ").concat(tr(["left", "right"])) }, a.default.createElement(I, l(l({}, Je), {}, {
			disableYearPicker: B,
			disableMonthPicker: L,
			buttons: de,
			renderButton: ie,
			handleMonthChange: rr,
			disabled: ye,
			hideMonth: ge,
			hideYear: ve,
			monthYearSeparator: Me,
			formatMonth: Se,
			formatYear: Pe,
			headerOrder: je,
			onYearChange: pe
		})), a.default.createElement("div", { style: { position: "relative" } }, a.default.createElement(C, l(l({}, Je), {}, {
			showOtherDays: M,
			mapDays: T,
			onlyShowInRangeDates: q,
			customWeekDays: D,
			weekStartDayIndex: ce,
			hideWeekDays: be,
			displayWeekNumbers: De,
			weekNumber: Ye
		})), !ke && a.default.createElement(a.default.Fragment, null, !L && a.default.createElement(A, u({}, Je, {
			customMonths: Y,
			handleMonthChange: rr
		})), !B && a.default.createElement(F, u({}, Je, { onYearChange: pe }))))), He.right), He.bottom, E) : null;
		function Xe(e, r) {
			if (e instanceof d.default && (e = new d.default(e)), !ye) {
				if (e || null === e) {
					if (he) return;
					Ke.change && Ke.change.forEach((function(r) {
						return r(e);
					}));
				}
				if (e || null === e) {
					var t = null == O ? void 0 : O(e);
					r && !1 !== t && Be(r);
				} else r && Be(r);
				Ze({ value: e });
			}
		}
		function Ze() {
			var e, r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
			if (!he && !ye) {
				var t = l(l(l(l({}, Qe), $e), r), {}, { value: null !== (e = r.value) && void 0 !== e ? e : We.selectedDate });
				delete t.onPropsChange, se?.(t);
			}
		}
		function er(e, r) {
			he || ye || null == me || me(e, r);
		}
		function rr(e) {
			fe?.(e);
		}
		function tr(e) {
			return ue || !g(X) ? "" : Array.from(new Set(X.map((function(r) {
				if (!r.props) return "";
				var t = r.props.position || "right";
				return e.includes(t) && !r.props.disabled ? "rmdp-border-" + t : "";
			})))).join(" ");
		}
		function nr(e, r) {
			Ke[e] || (Ke[e] = []), Ke[e].push(r);
		}
	}
	var X = e.forwardRef(Q);
	function Z(e, r, t, n) {
		var a = [].concat(e).map((function(e) {
			return g(e) ? e.map(o).filter(i) : o(e);
		})).filter(i);
		return g(e) ? a : a.flat()[0];
		function o(e) {
			return e ? e instanceof d.default ? e : new d.default({
				date: e,
				calendar: r,
				locale: t,
				format: n
			}) : {};
		}
		function i(e) {
			return g(e) || e.isValid;
		}
	}
	$(".rmdp-visible{visibility:visible}.rmdp-invisible{visibility:hidden}.rmdp-input{border:1px solid #c0c4d6;border-radius:5px;height:22px;margin:1px 0;padding:2px 5px}.rmdp-input:focus{border:1px solid #a4b3c5;box-shadow:0 0 2px #a4b3c5;outline:none!important}.rmdp-button{background-color:#0074d9;border:none;border-radius:5px;color:#fff;cursor:pointer;display:inline-block;padding:7px 16px;text-align:center;text-decoration:none;transition:.3s}.rmdp-button:hover{background-color:#143ac5;transition:.4s}.rmdp-button:disabled{background-color:#8798ad}.rmdp-action-button{border-radius:unset;color:#2682d3;float:right;font-weight:700;margin:15px 10px 15px 0}.rmdp-action-button,.rmdp-action-button:hover{background-color:transparent}.rmdp-ep-arrow{overflow:hidden;will-change:transform}.rmdp-ep-arrow:after{background-color:#fff;content:\"\";height:12px;position:absolute;transform:rotate(45deg);width:12px}.rmdp-ep-shadow:after{box-shadow:0 0 6px #8798ad}.rmdp-ep-border:after{border:1px solid #cfd8e2}.rmdp-ep-arrow[direction=top]{border-bottom:1px solid #fff}.rmdp-ep-arrow[direction=left]{border-right:1px solid #fff}.rmdp-ep-arrow[direction=right]{border-left:1px solid #fff;margin-left:-1px}.rmdp-ep-arrow[direction=bottom]{border-top:1px solid #fff;margin-top:-1.5px}.rmdp-ep-arrow[direction=top]:after{left:4px;top:5px}.rmdp-ep-arrow[direction=bottom]:after{left:4px;top:-6px}.rmdp-ep-arrow[direction=left]:after{left:5px;top:3px}.rmdp-ep-arrow[direction=right]:after{left:-6px;top:3px}");
	var ee = [
		"value",
		"calendar",
		"locale",
		"format",
		"onlyMonthPicker",
		"onlyYearPicker",
		"onChange",
		"range",
		"multiple",
		"name",
		"id",
		"title",
		"placeholder",
		"required",
		"style",
		"className",
		"inputClass",
		"disabled",
		"render",
		"weekDays",
		"months",
		"children",
		"inputMode",
		"scrollSensitive",
		"hideOnScroll",
		"minDate",
		"maxDate",
		"formattingIgnoreList",
		"containerClassName",
		"calendarPosition",
		"editable",
		"onOpen",
		"onClose",
		"arrowClassName",
		"zIndex",
		"arrow",
		"fixMainPosition",
		"onPositionChange",
		"onPropsChange",
		"digits",
		"readOnly",
		"shadow",
		"onFocusedDateChange",
		"type",
		"weekPicker",
		"mobileLabels",
		"onOpenPickNewDate",
		"mobileButtons",
		"dateSeparator",
		"multipleRangeSeparator",
		"typingTimeout"
	];
	var re = ["label"];
	function te(r, t) {
		var n = r.value, i = r.calendar, c = r.locale, p = r.format, m = r.onlyMonthPicker, h = r.onlyYearPicker, v = r.onChange, b = r.range, x = void 0 !== b && b, w = r.multiple, k = void 0 !== w && w, D = r.name, Y = r.id, E = r.title, O = r.placeholder, M = r.required, S = r.style, P = void 0 === S ? {} : S, C = r.className, N = void 0 === C ? "" : C, I = r.inputClass, T = r.disabled, A = r.render, L = r.weekDays, F = r.months, B = r.children, K = r.inputMode, _ = r.scrollSensitive, z = void 0 === _ || _, q = r.hideOnScroll, $ = r.minDate, G = r.maxDate, Q = r.formattingIgnoreList, Z = r.containerClassName, te = void 0 === Z ? "" : Z, ne = r.calendarPosition, de = void 0 === ne ? "bottom-left" : ne, ie = r.editable, le = void 0 === ie || ie, ce = r.onOpen, ue = r.onClose, se = r.arrowClassName, fe = void 0 === se ? "" : se, pe = r.zIndex, me = void 0 === pe ? 100 : pe, he = r.arrow, ye = void 0 === he || he, ge = r.fixMainPosition, ve = r.onPositionChange, be = r.onPropsChange, xe = r.digits, we = r.readOnly, ke = r.shadow, De = void 0 === ke || ke, Ye = r.onFocusedDateChange, Ee = r.type, Oe = r.weekPicker, Me = r.mobileLabels, Se = r.onOpenPickNewDate, Pe = void 0 === Se || Se, Ce = r.mobileButtons, Ne = void 0 === Ce ? [] : Ce, Ie = r.dateSeparator, je = r.multipleRangeSeparator, Te = void 0 === je ? "," : je, Ae = r.typingTimeout, Re = void 0 === Ae ? 700 : Ae, Le = s(r, ee), Fe = f(e.useState(), 2), Ve = Fe[0], We = Fe[1], Be = f(e.useState(), 2), Ke = Be[0], _e = Be[1], ze = f(e.useState(""), 2), He = ze[0], qe = ze[1], Je = f(e.useState(!1), 2), Ue = Je[0], $e = Je[1], Ge = f(e.useState(!1), 2), Qe = Ge[0], Xe = Ge[1], Ze = e.useRef(), er = e.useRef(), rr = e.useRef(), tr = e.useRef({ isTyping: !1 }), nr = Ie || (x || Oe ? " ~ " : ", "), ar = arguments[0], or = "string" == typeof N && N.includes("rmdp-mobile"), dr = e.useCallback((function() {
			if (!1 !== (null == ue ? void 0 : ue())) {
				var e = oe(er);
				if (e && e.forEach((function(e) {
					return e.blur();
				})), tr.current.mobile) {
					var r = rr.current.parentNode.parentNode;
					r.classList.remove("rmdp-calendar-container-mobile"), r.style.position = "absolute", r.style.visibility = "hidden";
				}
				void 0 !== tr.current.validInputValue && (qe(tr.current.validInputValue), tr.current.validInputValue = void 0), $e(!1), Xe(!1);
			}
		}), [ue]), ir = [{
			type: "button",
			className: "rmdp-button rmdp-action-button",
			onClick: function() {
				_e(void 0), dr();
			},
			label: ur("CANCEL")
		}, {
			type: "button",
			className: "rmdp-button rmdp-action-button",
			onClick: function() {
				Ke && (pr(Ke, !0), _e(void 0)), dr();
			},
			label: ur("OK")
		}];
		or && !tr.current.mobile && (tr.current = l(l({}, tr.current), {}, { mobile: !0 })), !or && tr.current.mobile && (tr.current = l(l({}, tr.current), {}, { mobile: !1 })), Q = j(Q), p = V(m, h, p);
		var lr, cr = f(H(i, c), 2);
		return i = cr[0], c = cr[1], e.useEffect((function() {
			function e(e) {
				if (Ue && !tr.current.mobile) {
					var r = [];
					if ([er.current, rr.current].forEach((function(t) {
						var n, a;
						!t || t.contains(e.target) || e.target.classList.contains("b-deselect") || null !== (n = e.target.parentNode) && void 0 !== n && null !== (n = n.classList) && void 0 !== n && null !== (a = n.contains) && void 0 !== a && a.call(n, "b-deselect") || r.push(t);
					})), 2 === r.length) return dr();
					rr.current && rr.current.contains(e.target) && (Ze.current.removeTransition(), Ze.current.refreshPosition());
				}
			}
			function r() {
				q && Ue && dr();
			}
			return document.addEventListener("click", e, !1), document.addEventListener("scroll", r, !0), function() {
				document.removeEventListener("click", e, !1), document.removeEventListener("scroll", r, !0);
			};
		}), [
			dr,
			t,
			Ue,
			q
		]), e.useEffect((function() {
			var e = n, r = tr.current, t = r.date, a = r.initialValue, o = function() {
				return e[e.length - 1];
			};
			function u(e) {
				if (e) return e instanceof d.default || (e = new d.default({
					date: e,
					calendar: i,
					locale: c,
					format: p
				})), e.calendar !== i && e.setCalendar(i), e.set({
					weekDays: L,
					months: F,
					digits: xe,
					locale: c,
					format: p,
					ignoreList: JSON.parse(Q)
				}), e;
			}
			n || a || !t ? a && !n && (a = void 0) : e = t;
			var s = "";
			if (x || k || g(e)) {
				var m = function(e) {
					return e = e.map(u).filter((function(e) {
						return void 0 !== e;
					})), x && e.length > 2 && (e = [e[0], o()]), [e, ae(e, nr)];
				};
				if (g(e) || (e = x && k ? e ? [[e]] : [] : [e]), k && x) e = e.map((function(r, t) {
					var n = f(m(g(r) ? r : [r]), 2), a = n[0], o = n[1];
					return s += o + (t < e.length - 1 ? " ".concat(Te, " ") : ""), a;
				}));
				else {
					var h = f(m(e), 2);
					e = h[0], s = h[1];
				}
				s = s.toString().replace(/\s,\s$/, "");
			} else g(e) && (e = o()), (e = u(e)) && (s = e.format());
			tr.current.isTyping || qe(s), tr.current = l(l({}, tr.current), {}, {
				date: e,
				separator: nr,
				initialValue: a || n
			}), tr.current.mobile && Ze.current.isOpen ? _e(e) : (tr.current.validInputValue = void 0, We(e));
		}), [
			n,
			i,
			c,
			p,
			x,
			k,
			nr,
			m,
			h,
			L,
			F,
			xe,
			Q
		]), e.useEffect((function() {
			var e = tr.current.selection;
			if (e) {
				var r = oe(er);
				0 !== r.length && (r.forEach((function(r) {
					document.activeElement === r && (r.setSelectionRange(e, e), tr.current.selection = void 0);
				})), Ze.current.refreshPosition());
			}
		}), [He]), (k || x || g(Ve) || !le) && (K = "none"), a.default.createElement(o.default, u({
			ref: function(e) {
				e && (e.openCalendar = function() {
					return setTimeout((function() {
						return sr();
					}), 10);
				}, e.closeCalendar = dr, e.isOpen = Ue && Qe);
				if (Ze.current = e, t instanceof Function) return t(e);
				t && (t.current = e);
			},
			element: A ? a.default.createElement("div", { ref: er }, e.isValidElement(A) ? e.cloneElement(A, {
				value: He,
				openCalendar: sr,
				onFocus: sr,
				handleValueChange: mr,
				onChange: mr,
				locale: c,
				separator: nr
			}) : A instanceof Function ? A(He, sr, mr, c, nr) : null) : a.default.createElement("input", {
				ref: er,
				type: Ee || "text",
				name: D,
				id: Y,
				title: E,
				required: M,
				onFocus: sr,
				className: I || "rmdp-input",
				placeholder: O,
				value: He,
				onChange: mr,
				style: P,
				autoComplete: "off",
				disabled: !!T,
				inputMode: K || (or ? "none" : void 0),
				readOnly: we
			}),
			popper: Ue && a.default.createElement(X, u({
				ref: rr,
				value: Ke || Ve,
				onChange: pr,
				range: x,
				multiple: k,
				calendar: i,
				locale: c,
				format: p,
				onlyMonthPicker: m,
				onlyYearPicker: h,
				className: N + (or ? " rmdp-mobile" : ""),
				weekDays: L,
				months: F,
				digits: xe,
				minDate: $,
				maxDate: G,
				formattingIgnoreList: JSON.parse(Q),
				onPropsChange: be,
				shadow: De,
				onReady: hr,
				DatePicker: Ze.current,
				datePickerProps: ar,
				onFocusedDateChange: yr,
				weekPicker: Oe
			}, Le), B, or && (lr = [].concat.apply([], ar.plugins || []).some((function(e) {
				var r = e.props;
				return !(void 0 === r ? {} : r).disabled;
			})), g(Ne) && a.default.createElement("div", { className: "rmdp-action-buttons ".concat(U(c) ? "rmdp-rtl" : "", " ").concat(lr ? "rmdp-border-top" : "") }, Ne.concat(ir).map((function(e, r) {
				var t = e.label, n = s(e, re);
				return a.default.createElement("button", u({ key: r }, n), t);
			}))))),
			active: !or && Qe,
			position: de,
			arrow: !or && ye,
			fixMainPosition: !z || ge,
			zIndex: me,
			onChange: !or && ve,
			containerClassName: "rmdp-container ".concat(te),
			arrowClassName: [
				"rmdp-ep-arrow",
				"rmdp-ep-".concat(De ? "shadow" : "border"),
				N,
				fe
			].join(" ")
		}, Le));
		function ur(e) {
			var r, t = c || new d.default().locale;
			if ("string" != typeof t.name) return e;
			return (null == Me ? void 0 : Me[e]) || (null === (r = {
				en: {
					OK: "OK",
					CANCEL: "CANCEL"
				},
				fa: {
					OK: "تأیید",
					CANCEL: "لغو"
				},
				ar: {
					OK: "تأكيد",
					CANCEL: "الغاء"
				},
				hi: {
					OK: "पुष्टि",
					CANCEL: "रद्द करें"
				}
			}[J(t)]) || void 0 === r ? void 0 : r[e]) || e;
		}
		function sr() {
			if (!T && !we && !1 !== (null == ce ? void 0 : ce())) {
				if (Pe && !n && !tr.current.date && !x && !k && !or) {
					var e = new d.default({
						calendar: i,
						locale: c,
						format: p,
						months: F,
						weekDays: L,
						digits: xe,
						ignoreList: JSON.parse(Q)
					});
					(!$ || e > W($, i, p)) && (!G || e < W(G, i, p)) && (pr(e), be?.(l(l({}, ar), {}, { value: e })), tr.current.date = e);
				}
				var r = oe(er);
				or && r.length > 0 && r.forEach((function(e) {
					return e.blur();
				})), r.length > 0 || !Ue ? $e(!0) : dr();
			}
		}
		function fr(e) {
			var r = "";
			return e && (r = k && x && g(e) ? e.map((function(e) {
				return ae(e, nr);
			})).join(" ".concat(Te, " ")) : ae(e, nr)), r;
		}
		function pr(e, r, t) {
			if (or && !r) return _e(e);
			var a = fr(e), o = t || a.toString().replace(/\s,\s$/, "");
			return e && [].concat(e).flat().some((function(e) {
				return $ && e < W($, i, p) || G && e > W(G, i, p);
			})) ? (tr.current.validInputValue = fr(n || tr.current.date), qe(o)) : (tr.current.validInputValue = a, !1 === (null == v ? void 0 : v(e, {
				validatedValue: a,
				input: er.current,
				isTyping: !!t
			})) ? (qe(He), !1) : (We(e), qe(o), void (tr.current = l(l({}, tr.current), {}, { date: e }))));
		}
		function mr(e) {
			if (le) {
				tr.current.isTyping = !0, setTimeout((function() {
					tr.current.isTyping = !1;
				}), Re), tr.current.selection = e.target.selectionStart;
				var r = e.target.value, t = {
					calendar: i,
					locale: c,
					format: p,
					ignoreList: JSON.parse(Q)
				};
				if (xe = g(xe) ? xe : c.digits, !r) return qe(""), pr(null);
				if (xe) {
					var n, a, o = y(xe);
					try {
						for (o.s(); !(n = o.n()).done;) {
							var u = n.value;
							r = r.replace(new RegExp(u, "g"), xe.indexOf(u));
						}
					} catch (e) {
						o.e(e);
					} finally {
						o.f();
					}
					a = g(Ve) ? k && x ? (r || "").split(Te).filter(Boolean).map(f) : f(r) : s(r), pr(g(Ve) || a.isValid ? a : null, void 0, R(r, xe));
				}
			}
			function s(e) {
				return /(?=.*Y)(?=.*M)(?=.*D)/.test(p) ? new d.default(l(l({}, t), {}, { date: e })) : new d.default(t).parse(e);
			}
			function f(e) {
				return (e || "").split(nr).filter(Boolean).map((function(e) {
					return s(e.trim());
				}));
			}
		}
		function hr() {
			if (Xe(!0), or) {
				var e = rr.current.parentNode.parentNode;
				e.className = "rmdp-calendar-container-mobile", e.style.position = "fixed", e.style.transform = "", setTimeout((function() {
					e.style.visibility = "visible";
				}), 50);
			}
		}
		function yr(e, r) {
			g(tr.current.date) || !r || or || dr(), Ye?.(e, r);
		}
	}
	var ne = e.forwardRef(te);
	function ae(e, r) {
		var t = [].concat(e).map((function(e) {
			return null != e && e.isValid ? e.format() : "";
		}));
		return t.toString = function() {
			return this.filter(Boolean).join(r);
		}, t;
	}
	function oe(e) {
		return e.current ? "INPUT" === e.current.tagName ? [e.current] : Array.from(e.current.querySelectorAll("input")) : [];
	}
	Object.defineProperty(exports, "DateObject", {
		enumerable: !0,
		get: function() {
			return d.default;
		}
	}), exports.Calendar = X, exports.default = ne, exports.getAllDatesInRange = function() {
		var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], r = arguments.length > 1 ? arguments[1] : void 0;
		if (!Array.isArray(e)) return [];
		var t = e[0], n = e[e.length - 1], a = [];
		if (!(t instanceof d.default && n instanceof d.default && t.isValid && n.isValid && !(t > n))) return [];
		for (t = new d.default(t), n = new d.default(n); t <= n; t.day++) a.push(r ? t.toDate() : new d.default(t));
		return a;
	}, exports.toDateObject = W;
}));
// src/components/crew/groupLeaveApplications.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var import_build = /* @__PURE__ */ __toESM(require_build(), 1);
var import_dayjs_min = /* @__PURE__ */ __toESM(require_dayjs_min(), 1);
function groupLeaveApplications(leaves = []) {
	const buckets = /* @__PURE__ */ new Map();
	leaves.forEach((leave) => {
		const key = leave.leaveGroupId ? `g:${leave.leaveGroupId}` : `l:${leave.employeeId}:${leave.leaveType || ""}:${Boolean(leave.stationLeaveOnly)}:${leave.id}`;
		if (!buckets.has(key)) buckets.set(key, []);
		buckets.get(key).push(leave);
	});
	const legacyGroups = /* @__PURE__ */ new Map();
	Array.from(buckets.entries()).forEach(([key, rowsInGroup]) => {
		if (key.startsWith("g:")) return;
		const anchor = rowsInGroup[0];
		const legacyKey = `l:${anchor.employeeId}:${anchor.leaveType || ""}:${Boolean(anchor.stationLeaveOnly)}`;
		if (!legacyGroups.has(legacyKey)) legacyGroups.set(legacyKey, []);
		legacyGroups.get(legacyKey).push(...rowsInGroup);
	});
	legacyGroups.forEach((legacyRows, legacyKey) => {
		const sortedLegacy = [...legacyRows].sort((a, b) => String(a.date).localeCompare(String(b.date)));
		const runs = [];
		sortedLegacy.forEach((row) => {
			const lastRun = runs[runs.length - 1];
			if (lastRun && (0, import_dayjs_min.default)(row.date).diff((0, import_dayjs_min.default)(lastRun[lastRun.length - 1].date), "day") === 1) lastRun.push(row);
			else runs.push([row]);
		});
		runs.forEach((run) => buckets.set(`run:${legacyKey}:${run[0].id}`, run));
		legacyRows.forEach((row) => buckets.delete(`l:${row.employeeId}:${row.leaveType || ""}:${Boolean(row.stationLeaveOnly)}:${row.id}`));
	});
	return Array.from(buckets.values()).map((rowsInGroup) => {
		const sorted = [...rowsInGroup].sort((a, b) => String(a.date).localeCompare(String(b.date)));
		const anchor = sorted[0];
		const statuses = new Set(sorted.map((row) => row.finalStatus));
		const overallStatus = statuses.has("Applied") ? "Applied" : statuses.has("Forwarded by SIC") ? "Forwarded by SIC" : statuses.has("Approved") && !statuses.has("Applied") ? "Approved" : anchor.finalStatus;
		return {
			id: anchor.leaveGroupId || anchor.id,
			leaveGroupId: anchor.leaveGroupId,
			anchor,
			rows: sorted,
			name: anchor.name,
			employeeId: anchor.employeeId,
			groupName: anchor.groupName,
			leaveType: anchor.leaveType,
			stationLeave: sorted.some((row) => row.stationLeave),
			stationLeaveOnly: sorted.every((row) => row.stationLeaveOnly),
			startDate: anchor.date,
			endDate: sorted[sorted.length - 1].date,
			dayCount: sorted.length,
			finalStatus: overallStatus,
			urgencyTag: anchor.urgencyTag || sorted.find((r) => r.urgencyTag)?.urgencyTag,
			canSICAct: sorted.some((row) => row.canSICAct),
			canFinalAct: sorted.some((row) => row.canFinalAct),
			canCancel: sorted.some((row) => row.canCancel),
			isOwner: sorted.some((row) => row.isOwner),
			othersOnLeave: [...new Set(sorted.flatMap((row) => (row.othersOnLeave || []).map((person) => person.name || person.employeeId)))].filter(Boolean)
		};
	}).sort((a, b) => String(b.startDate).localeCompare(String(a.startDate)));
}
// src/components/crew/LeaveProgress.jsx
function leaveSteps(leave) {
	const terminal = [
		"Rejected",
		"Cancelled",
		"Withdrawn"
	].includes(leave.finalStatus);
	const chain = leave.approvalChain?.length ? leave.approvalChain : [{
		name: leave.firstApproverNames?.join(", ") || "Shift-in-Charge",
		status: leave.sicApprovalStatus,
		stage: "SIC"
	}, {
		name: leave.finalApproverNames?.join(", ") || "Final authority",
		status: leave.deptApprovalStatus,
		stage: "DIC"
	}];
	const steps = [{
		name: "Application submitted",
		status: "Approved",
		actedOn: leave.createdOn
	}, ...chain.map((step, idx) => ({
		...step,
		name: step.name || step.names?.join(", ") || step.approverNames?.join(", ") || step.level || "Reporting authority",
		stage: step.stage || (idx === 0 ? "SIC" : "DIC")
	}))];
	const firstPending = steps.findIndex((step) => ![
		"Approved",
		"Forwarded",
		"Not Applicable"
	].includes(step.status));
	return steps.map((step, index) => {
		const repDecision = index === 0 ? null : (leave.replacementDecisionHistory || []).find((d) => {
			if (step.stage && String(d.stage).toUpperCase() === String(step.stage).toUpperCase()) return true;
			if (step.level && String(d.stage).toLowerCase() === String(step.level).toLowerCase()) return true;
			if (d.decidedBy && step.actedBy && String(d.decidedBy) === String(step.actedBy)) return true;
			if (index === 1 && String(d.stage).toUpperCase() === "SIC") return true;
			if (index === 2 && String(d.stage).toUpperCase() === "DIC") return true;
			return false;
		});
		return {
			...step,
			completed: [
				"Approved",
				"Forwarded",
				"Not Applicable"
			].includes(step.status) || !terminal && leave.finalStatus === "Approved",
			current: !terminal && index === firstPending,
			stopped: terminal && index === firstPending,
			closedAfterStop: terminal && firstPending >= 0 && index > firstPending,
			repDecision
		};
	});
}
function LeaveProgress({ leave, compact = false }) {
	const steps = leaveSteps(leave);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
		direction: compact ? "row" : "column",
		"aria-label": "Leave approval progress",
		sx: {
			gap: compact ? 0 : 2.5,
			overflowX: compact ? "auto" : void 0,
			py: compact ? 1.2 : 2
		},
		children: steps.map((step, index) => {
			const color = step.completed ? "#16A77A" : step.stopped ? "#D56376" : step.current ? "#6355DB" : "#B0B7C8";
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					position: "relative",
					flex: compact ? 1 : void 0,
					minWidth: compact ? 115 : 0,
					pr: compact ? 1 : 0,
					"&:not(:last-child)::after": {
						content: "\"\"",
						position: "absolute",
						bgcolor: step.completed ? "#79D7B5" : "#E2E3EE",
						...compact ? {
							height: 2,
							top: 15,
							left: 37,
							right: 6
						} : {
							width: 2,
							left: 15,
							top: 37,
							height: "calc(100% - 11px)"
						}
					}
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: compact ? "column" : "row",
					spacing: 1.2,
					alignItems: compact ? "flex-start" : "center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							width: 32,
							height: 32,
							flexShrink: 0,
							borderRadius: "50%",
							display: "grid",
							placeItems: "center",
							color: step.completed || step.current || step.stopped ? "white" : color,
							bgcolor: step.completed || step.current || step.stopped ? color : "#F1F2F7",
							boxShadow: step.current ? "0 0 0 5px #ECE9FE" : void 0
						},
						children: step.completed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
							size: 17,
							strokeWidth: 3
						}) : step.stopped ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 }) : step.current ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { size: 16 }) : index + 1
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontSize: compact ? 10 : 10,
								color,
								fontWeight: 800,
								textTransform: "uppercase",
								letterSpacing: .8
							},
							children: [
								"Step ",
								index + 1,
								" · ",
								step.completed ? "Completed" : step.stopped ? leave.finalStatus : step.closedAfterStop ? "Closed" : step.current ? "In progress" : "Upcoming"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: compact ? 11 : 14,
								mt: .3,
								fontWeight: 750,
								color: "#344057"
							},
							children: step.name
						}),
						!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontSize: 12,
								mt: .5,
								color: "#7B8498"
							},
							children: [
								step.level,
								step.actedOn || step.approvedOn ? ` · ${new Date(step.actedOn || step.approvedOn).toLocaleString()}` : "",
								step.comment || step.reason ? ` · ${step.comment || step.reason}` : "",
								step.repDecision && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									component: "span",
									sx: {
										ml: .5,
										fontWeight: 750,
										color: step.repDecision.required ? "#D97706" : "#475569"
									},
									children: ` · Replacement: ${step.repDecision.required ? "Required" : "Not required"}${step.repDecision.decidedByName ? ` (by ${step.repDecision.decidedByName})` : ""}`
								})
							]
						})
					] })]
				})
			}, index);
		})
	});
}
// src/components/crew/UrgencyChip.jsx
function computeUrgencyTag(applicationDate, leaveDate) {
	if (!leaveDate) return "Urgent";
	const appDate = (0, import_dayjs_min.default)(applicationDate || void 0).startOf("day");
	const diffDays = (0, import_dayjs_min.default)(leaveDate).startOf("day").diff(appDate, "day");
	if (diffDays > 7) return "Planned";
	if (diffDays >= 2) return "Urgent";
	return "Emergency";
}
var URGENCY_CONFIG = {
	Planned: {
		color: "#166534",
		bg: "#DCFCE7",
		border: "#86EFAC",
		tooltip: "Planned leave (applied > 7 days in advance)"
	},
	Urgent: {
		color: "#854D0E",
		bg: "#FEF9C3",
		border: "#FDE047",
		tooltip: "Urgent leave (applied 2–7 days in advance)"
	},
	Emergency: {
		color: "#991B1B",
		bg: "#FEE2E2",
		border: "#FCA5A5",
		tooltip: "Emergency leave (applied < 2 days in advance)"
	}
};
function UrgencyChip({ value, size = "small", sx = {} }) {
	if (!value) return null;
	const tag = String(value).trim();
	const config = URGENCY_CONFIG[tag] || {
		color: "#475569",
		bg: "#F1F5F9",
		border: "#CBD5E1",
		tooltip: `Urgency: ${tag}`
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
		title: config.tooltip,
		arrow: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
			size,
			label: tag,
			sx: {
				fontWeight: 900,
				fontSize: size === "small" ? "0.72rem" : "0.78rem",
				height: size === "small" ? 22 : 26,
				color: config.color,
				backgroundColor: config.bg,
				border: `1px solid ${config.border}`,
				borderRadius: 1.5,
				letterSpacing: "0.02em",
				...sx
			}
		})
	});
}
// src/components/crew/UrgencyPromptDialog.jsx
function UrgencyPromptDialog({ open, onClose, onConfirm, rows = [], reason = "", employeeName = "", submitting = false }) {
	if (!open || !rows.length) return null;
	const today = (0, import_dayjs_min.default)().startOf("day");
	const categorizedRows = rows.map((row) => {
		const diffDays = (0, import_dayjs_min.default)(row.date).startOf("day").diff(today, "day");
		const tag = computeUrgencyTag(today, row.date);
		return {
			...row,
			diffDays,
			tag
		};
	});
	const hasEmergency = categorizedRows.some((r) => r.tag === "Emergency");
	categorizedRows.some((r) => r.tag === "Urgent");
	const primaryTag = hasEmergency ? "Emergency" : "Urgent";
	const accentColor = hasEmergency ? "#DC2626" : "#D97706";
	const bgHeader = hasEmergency ? "#FEF2F2" : "#FFFBEB";
	const borderHeader = hasEmergency ? "#FECACA" : "#FDE68A";
	const noticeText = (diffDays) => {
		if (diffDays < 0) return `${Math.abs(diffDays)} day(s) back-dated`;
		if (diffDays === 0) return "Same day (0 days notice)";
		if (diffDays === 1) return "1 day in advance";
		return `${diffDays} days in advance`;
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onClose: !submitting ? onClose : void 0,
		fullWidth: true,
		maxWidth: "sm",
		PaperProps: { sx: {
			borderRadius: 3.5,
			overflow: "hidden",
			border: `1.5px solid ${borderHeader}`,
			boxShadow: "0 20px 60px rgba(15, 23, 42, 0.18)"
		} },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
				sx: {
					background: bgHeader,
					borderBottom: `1px solid ${borderHeader}`,
					px: 3,
					py: 2,
					display: "flex",
					alignItems: "center",
					gap: 1.5
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						width: 38,
						height: 38,
						borderRadius: 2,
						display: "grid",
						placeItems: "center",
						background: hasEmergency ? "#FEE2E2" : "#FEF3C7",
						color: accentColor,
						flexShrink: 0
					},
					children: hasEmergency ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertCircle, { size: 22 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertTriangle, { size: 22 })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						minWidth: 0,
						flex: 1
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontWeight: 950,
							fontSize: 16.5,
							color: "#0F172A"
						},
						children: hasEmergency ? "Emergency Leave Notice" : "Urgent Leave Notice"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							fontSize: 11,
							color: "#64748B",
							fontWeight: 700
						},
						children: [employeeName ? `For ${employeeName} · ` : "", "Advance notice verification required before submission"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				sx: {
					p: 3,
					display: "grid",
					gap: 2
				},
				children: [
					hasEmergency ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
						severity: "error",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertCircle, { size: 20 }),
						sx: {
							borderRadius: 2,
							fontWeight: 750,
							fontSize: 12,
							border: "1px solid #FCA5A5",
							background: "#FFF1F2"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Emergency Leave (< 2 days notice):" }), " You are requesting leave on very short notice. Emergency leaves bypass normal planning cycles and notify the Shift-in-Charge / Reporting Officer immediately."]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
						severity: "warning",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 20 }),
						sx: {
							borderRadius: 2,
							fontWeight: 750,
							fontSize: 12,
							border: "1px solid #FDE047",
							background: "#FEFCE8"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Urgent Leave (2–7 days notice):" }),
							" You are requesting leave between 2 and 7 days ahead. This application will be flagged as ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Urgent" }),
							" on the approval queue for expedited action."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 11.5,
							fontWeight: 900,
							color: "#334155",
							mb: .8
						},
						children: "Selected Date(s) & Urgency Classification:"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
						sx: {
							border: "1px solid #E2E8F0",
							borderRadius: 2,
							maxHeight: 220,
							overflow: "auto"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
							size: "small",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
								sx: { background: "#F8FAFC" },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											fontWeight: 900,
											fontSize: 11
										},
										children: "Date"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											fontWeight: 900,
											fontSize: 11
										},
										children: "Leave Type"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											fontWeight: 900,
											fontSize: 11
										},
										children: "Advance Notice"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										sx: {
											fontWeight: 900,
											fontSize: 11
										},
										children: "Tag"
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: categorizedRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
								sx: { background: row.tag === "Emergency" ? "#FFF5F5" : row.tag === "Urgent" ? "#FFFDF5" : "#FFFFFF" },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											fontWeight: 850,
											fontSize: 12
										},
										children: (0, import_dayjs_min.default)(row.date).format("ddd, DD MMM YYYY")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											fontSize: 11.5,
											fontWeight: 750
										},
										children: row.stationLeaveOnlyAllowed ? "Station Leave" : `${row.leaveType || "-"}${row.stationLeave ? " + Station Leave" : ""}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											fontSize: 11,
											color: "#64748B",
											fontWeight: 700
										},
										children: noticeText(row.diffDays)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UrgencyChip, { value: row.tag })
									})
								]
							}, row.date)) })]
						})
					})] }),
					reason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							p: 1.4,
							borderRadius: 2,
							background: "#F8FAFC",
							border: "1px solid #E2E8F0"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 10.5,
								fontWeight: 900,
								color: "#64748B",
								textTransform: "uppercase"
							},
							children: "Reason for Leave:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 12,
								fontWeight: 700,
								color: "#1E293B",
								mt: .3
							},
							children: reason
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							fontSize: 11,
							color: "#64748B",
							fontStyle: "italic",
							textAlign: "center"
						},
						children: [
							"Please confirm you want to proceed with this ",
							primaryTag.toLowerCase(),
							" leave request."
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
				sx: {
					p: 2.2,
					gap: 1,
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: onClose,
					disabled: submitting,
					variant: "outlined",
					color: "inherit",
					startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 15 }),
					sx: {
						textTransform: "none",
						fontWeight: 800,
						borderRadius: 2
					},
					children: "Review & Edit Dates"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: onConfirm,
					disabled: submitting,
					variant: "contained",
					startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 15 }),
					sx: {
						textTransform: "none",
						fontWeight: 900,
						borderRadius: 2,
						px: 2.5,
						background: hasEmergency ? "#DC2626" : "#D97706",
						"&:hover": { background: hasEmergency ? "#B91C1C" : "#B45309" }
					},
					children: submitting ? "Submitting..." : `Yes, Submit ${primaryTag} Leave`
				})]
			})
		]
	});
}
// src/components/crew/LeavePeriodEditor.jsx
var canEditLeavePeriod = (leave, rows) => Boolean(leave.isOwner) && rows.every((row) => row.finalStatus === "Applied" && [
	void 0,
	null,
	"Pending",
	"Not Applicable"
].includes(row.sicApprovalStatus) && [
	void 0,
	null,
	"Pending",
	"Not Applicable"
].includes(row.deptApprovalStatus) && !row.currentApprovalIndex && !row.editToken && (row.approvalChain || []).every((step) => step.status === "Pending" && !step.actedOn && !step.actedBy) && ![
	"rejectionHistory",
	"replacementDecisionHistory",
	"sicApprovedOn",
	"approvedOn"
].some((key) => Array.isArray(row[key]) ? row[key].length : row[key]));
function LeavePeriodEditor({ leave, groupRows, demo = false, onUpdated, onDemoEdit }) {
	const [open, setOpen] = (0, import_react.useState)(false), [from, setFrom] = (0, import_react.useState)(""), [to, setTo] = (0, import_react.useState)("");
	const [reason, setReason] = (0, import_react.useState)(""), [rows, setRows] = (0, import_react.useState)([]), [types, setTypes] = (0, import_react.useState)([]), [credits, setCredits] = (0, import_react.useState)([]);
	const [busy, setBusy] = (0, import_react.useState)(false), [error, setError] = (0, import_react.useState)("");
	const [promptOpen, setPromptOpen] = (0, import_react.useState)(false);
	const originals = groupRows?.length ? groupRows : [leave];
	if (!canEditLeavePeriod(leave, originals)) return null;
	const start = () => {
		const dates = originals.map((row) => row.date).sort();
		setFrom(dates[0]);
		setTo(dates.at(-1));
		setReason(leave.reason || "");
		setRows([]);
		setError("");
		setOpen(true);
	};
	const preview = async () => {
		setError("");
		setRows([]);
		if (!from || !to || to < from || (0, import_dayjs_min.default)(to).diff((0, import_dayjs_min.default)(from), "day") > 92) {
			setError("Choose a valid period of at most 93 dates.");
			return;
		}
		setBusy(true);
		try {
			let duties, choices, available;
			if (demo) {
				duties = Array.from({ length: (0, import_dayjs_min.default)(to).diff((0, import_dayjs_min.default)(from), "day") + 1 }, (_, i) => ({
					date: (0, import_dayjs_min.default)(from).add(i, "day").format("YYYY-MM-DD"),
					assignedDuty: "Sample duty"
				}));
				choices = [
					"CL",
					"HPL",
					"EL"
				].map((value) => ({
					value,
					label: value
				}));
				available = [];
			} else {
				const results = await Promise.all([
					api.get("/leave/duty-detailed", { params: {
						employeeId: leave.employeeId,
						startDate: from,
						endDate: to
					} }),
					api.get("/leave/leave-types"),
					api.get("/leave/comp-off/available", { params: { employeeId: leave.employeeId } })
				]);
				[duties, choices, available] = results.map((result) => result.data);
			}
			if (!duties?.length || duties.length !== (0, import_dayjs_min.default)(to).diff((0, import_dayjs_min.default)(from), "day") + 1) throw new Error("A published duty roster is required for every date in this period.");
			setTypes(choices || []);
			setCredits(available || []);
			const defaultType = originals.find((row) => !row.stationLeaveOnly)?.leaveType || choices?.[0]?.value || "";
			setRows((duties || []).map((duty) => {
				const previous = originals.find((row) => row.date === duty.date);
				return {
					...duty,
					leaveType: duty.stationLeaveOnlyAllowed ? "" : previous?.leaveType || (defaultType === "C-OFF" ? "" : defaultType),
					stationLeave: duty.stationLeaveOnlyAllowed || Boolean(previous?.stationLeave),
					compOffId: previous?.compOffId || ""
				};
			}));
		} catch (failure) {
			setError(failure.response?.data?.detail || failure.message);
		} finally {
			setBusy(false);
		}
	};
	const update = (index, values) => setRows((current) => current.map((row, i) => i === index ? {
		...row,
		...values
	} : row));
	const executeSave = async () => {
		setBusy(true);
		setError("");
		const applications = rows.map(({ date, leaveType, stationLeave, compOffId }) => ({
			date,
			leaveType,
			stationLeave,
			compOffId: leaveType === "C-OFF" ? compOffId : null
		}));
		try {
			if (!reason.trim() || rows.some((row) => !row.stationLeaveOnlyAllowed && !row.leaveType)) throw new Error("Provide a reason and a leave type for every working date.");
			if (demo) onDemoEdit?.(leave, originals, applications, reason.trim());
			else {
				await api.put(`/leave/period/${leave.id}`, {
					applications,
					reason: reason.trim()
				});
				window.dispatchEvent(new Event("crew-workflows-changed"));
				localStorage.setItem("crew-workflows-changed", String(Date.now()));
				onUpdated?.();
			}
			setPromptOpen(false);
			setOpen(false);
		} catch (failure) {
			setError(failure.response?.data?.detail || failure.message);
		} finally {
			setBusy(false);
		}
	};
	const save = async () => {
		if (!reason.trim() || rows.some((row) => !row.stationLeaveOnlyAllowed && !row.leaveType)) {
			setError("Provide a reason and a leave type for every working date.");
			return;
		}
		const today = (0, import_dayjs_min.default)().startOf("day");
		if (rows.filter((r) => {
			const tag = computeUrgencyTag(today, r.date);
			return tag === "Urgent" || tag === "Emergency";
		}).length > 0) {
			setPromptOpen(true);
			return;
		}
		await executeSave();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
			title: "Edit leave period",
			arrow: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
				size: "small",
				color: "primary",
				"aria-label": "Edit leave period",
				onClick: start,
				sx: { p: .45 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarRange, { size: 15 })
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open,
			onClose: () => !busy && setOpen(false),
			fullWidth: true,
			maxWidth: "md",
			slotProps: { paper: { sx: { borderRadius: 5 } } },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						bgcolor: "#F0EDFF",
						p: 3
					},
					children: ["Edit leave period", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						variant: "body2",
						color: "text.secondary",
						children: [leave.name, " · Approval has not started"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					sx: { pt: "24px !important" },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 2,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "info",
								children: "Review the new dates before saving. Approved or already reviewed applications cannot be edited."
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "error",
								children: error
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: {
									xs: "column",
									sm: "row"
								},
								spacing: 2,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Start date",
										type: "date",
										value: from,
										onChange: (e) => {
											setFrom(e.target.value);
											setRows([]);
										},
										slotProps: { inputLabel: { shrink: true } }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "End date",
										type: "date",
										value: to,
										onChange: (e) => {
											setTo(e.target.value);
											setRows([]);
										},
										slotProps: { inputLabel: { shrink: true } }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outlined",
										disabled: busy,
										onClick: preview,
										children: "Review dates"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Reason",
								value: reason,
								onChange: (e) => setReason(e.target.value),
								multiline: true,
								minRows: 2
							}),
							busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 22 }),
							rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									p: 1.5,
									bgcolor: "#F7F8FC",
									borderRadius: 3
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: {
										xs: "column",
										sm: "row"
									},
									spacing: 2,
									alignItems: { sm: "center" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: { minWidth: 155 },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
												direction: "row",
												spacing: .8,
												alignItems: "center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													fontWeight: 800,
													children: (0, import_dayjs_min.default)(row.date).format("DD MMM YYYY")
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UrgencyChip, { value: computeUrgencyTag((0, import_dayjs_min.default)(), row.date) })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												variant: "caption",
												color: "text.secondary",
												children: [
													row.assignedDuty,
													" · ",
													row.groupName
												]
											})]
										}),
										row.stationLeaveOnlyAllowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												flex: 1,
												color: "#80728C"
											},
											children: "Station leave only · Non-working day"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											select: true,
											size: "small",
											label: "Leave type",
											value: row.leaveType,
											sx: { minWidth: 140 },
											onChange: (e) => update(index, {
												leaveType: e.target.value,
												compOffId: ""
											}),
											children: types.map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: type.value,
												children: type.label
											}, type.value))
										}),
										row.leaveType === "C-OFF" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											select: true,
											size: "small",
											label: "C-OFF credit",
											value: row.compOffId,
											sx: { minWidth: 180 },
											onChange: (e) => update(index, { compOffId: e.target.value }),
											children: [...credits, ...originals.filter((item) => item.compOffId).map((item) => ({
												id: item.compOffId,
												earnedDate: "Existing reservation"
											}))].filter((credit, i, all) => all.findIndex((item) => item.id === credit.id) === i).map((credit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
												value: credit.id,
												children: [credit.earnedDate, credit.expiryDate ? ` · expires ${credit.expiryDate}` : ""]
											}, credit.id))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
											label: "Station leave",
											control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
												checked: row.stationLeave,
												disabled: row.stationLeaveOnlyAllowed,
												onChange: (e) => update(index, { stationLeave: e.target.checked })
											})
										})
									]
								})
							}, row.date))
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
					sx: { p: 3 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: busy,
						onClick: () => setOpen(false),
						children: "Close"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						disabled: busy || !rows.length,
						onClick: save,
						sx: {
							bgcolor: "#6355DB",
							borderRadius: 3
						},
						children: "Save revised period"
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UrgencyPromptDialog, {
			open: promptOpen,
			onClose: () => setPromptOpen(false),
			onConfirm: executeSave,
			rows,
			reason,
			employeeName: leave.name,
			submitting: busy
		})
	] });
}
// src/components/crew/LeaveDelete.jsx
function LeaveDelete({ rows = [], busy, demo, onUpdated, onDemoDelete }) {
	const eligible = rows.filter((row) => row.canDeleteMaster === true);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [selected, setSelected] = (0, import_react.useState)([]);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	if (!eligible.length) return null;
	const remove = async () => {
		setSaving(true);
		setError("");
		const deleted = [];
		try {
			for (const id of selected) {
				if (!demo) await api.delete(`/leave/master/${id}`);
				deleted.push(id);
			}
			setOpen(false);
		} catch (failure) {
			setError(failure.response?.data?.detail || "Could not delete all selected dates. Successfully deleted dates have been removed; retry the remaining dates.");
			setSelected((current) => current.filter((id) => !deleted.includes(id)));
		} finally {
			if (deleted.length) {
				if (demo) onDemoDelete?.(deleted);
				else {
					window.dispatchEvent(new Event("crew-workflows-changed"));
					localStorage.setItem("crew-workflows-changed", String(Date.now()));
					onUpdated?.();
				}
			}
			setSaving(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
		title: "Delete leave",
		arrow: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
			size: "small",
			color: "error",
			"aria-label": "Delete leave",
			disabled: busy || saving,
			onClick: () => {
				setSelected(eligible.map((row) => row.id));
				setError("");
				setOpen(true);
			},
			sx: { p: .45 },
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 15 })
		}) })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onClose: () => !saving && setOpen(false),
		fullWidth: true,
		maxWidth: "sm",
		PaperProps: { sx: { borderRadius: 4 } },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Delete leave records" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
				dividers: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					spacing: 1.5,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							fontWeight: 800,
							children: [
								rows[0]?.name || rows[0]?.employeeName,
								" (",
								rows[0]?.employeeId,
								")"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
							severity: "warning",
							children: "Selected dates will be removed from active leave records and their duty effects cleared. A deletion audit is retained. This action cannot be undone."
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
							severity: "error",
							children: error
						}),
						eligible.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
							control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								disabled: saving,
								checked: selected.includes(row.id),
								onChange: (event) => setSelected((current) => event.target.checked ? [...current, row.id] : current.filter((id) => id !== row.id))
							}),
							label: `${row.date} · ${row.leaveType || "Leave"} · ${row.finalStatus}`
						}, row.id))
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				disabled: saving,
				onClick: () => setOpen(false),
				children: "Keep leave"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				color: "error",
				variant: "contained",
				disabled: saving || !selected.length,
				onClick: remove,
				children: saving ? "Deleting…" : `Delete ${selected.length} date(s)`
			})] })
		]
	})] });
}
// src/components/crew/LeaveTracking.jsx
var when = (value) => value ? new Date(value).toLocaleString() : "";
var activeStatuses = [
	"Applied",
	"Forwarded",
	"Forwarded by SIC",
	"Approved"
];
function LeaveTracking({ leave, onCancel, onCancelGroup, busy, groupRows = [], demo = false, onUpdated, onDemoEdit, selectedDatesOnly = false, onReapply, onDemoDelete }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	const [selectedDates, setSelectedDates] = (0, import_react.useState)([]);
	const [downloadingCopy, setDownloadingCopy] = (0, import_react.useState)(false);
	const [isAdminUser, setIsAdminUser] = (0, import_react.useState)(false);
	const [chronologyOpen, setChronologyOpen] = (0, import_react.useState)(false);
	const [chronologyLoading, setChronologyLoading] = (0, import_react.useState)(false);
	const [chronologyEvents, setChronologyEvents] = (0, import_react.useState)([]);
	const [chronologyError, setChronologyError] = (0, import_react.useState)("");
	const isFinalized = (0, import_react.useMemo)(() => [
		"Approved",
		"Rejected",
		"Cancelled"
	].includes(leave?.finalStatus) || (groupRows || []).some((r) => [
		"Approved",
		"Rejected",
		"Cancelled"
	].includes(r.finalStatus)), [leave, groupRows]);
	const downloadFinalCopy = async () => {
		if (!leave?.id || demo) return;
		setDownloadingCopy(true);
		try {
			const response = await api.get(`/leave/download-copy/${leave.id}`, { responseType: "blob" });
			const blob = new Blob([response.data], { type: "application/pdf" });
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = `Leave_Application_${leave.employeeId || "copy"}_${leave.date || "final"}.pdf`;
			document.body.appendChild(link);
			link.click();
			link.remove();
			URL.revokeObjectURL(url);
		} catch (err) {
			alert(err.response?.data?.detail || "Unable to download leave application copy.");
		} finally {
			setDownloadingCopy(false);
		}
	};
	const applicationRows = (0, import_react.useMemo)(() => {
		return [...groupRows && groupRows.length ? groupRows : [leave]].sort((a, b) => String(a.date).localeCompare(String(b.date)));
	}, [groupRows, leave]);
	const activeRows = (0, import_react.useMemo)(() => applicationRows.filter((row) => (selectedDatesOnly ? row.finalStatus === "Approved" : activeStatuses.includes(row.finalStatus)) && row.canCancel === true), [applicationRows, selectedDatesOnly]);
	const isMultiDay = applicationRows.length > 1;
	const hasGroupCancel = typeof onCancelGroup === "function";
	const showDateManagement = hasGroupCancel && (isMultiDay || selectedDatesOnly || applicationRows.some((row) => row.finalStatus === "Approved"));
	const [reviewDialogOpen, setReviewDialogOpen] = (0, import_react.useState)(false);
	const [reviewDates, setReviewDates] = (0, import_react.useState)([]);
	const [reviewRequired, setReviewRequired] = (0, import_react.useState)(false);
	const [reviewComment, setReviewComment] = (0, import_react.useState)("");
	const [savingReview, setSavingReview] = (0, import_react.useState)(false);
	const [reviewNotice, setReviewNotice] = (0, import_react.useState)(null);
	const replacementHistoryRows = (0, import_react.useMemo)(() => {
		const raw = [];
		const rows = applicationRows && applicationRows.length ? applicationRows : [leave];
		for (const r of rows) {
			const leaveDate = r.date || leave?.date;
			const history = r.replacementDecisionHistory || [];
			if (history.length > 0) for (const d of history) raw.push({
				leaveDate,
				leaveId: r.id || r._id,
				stage: d.stage || "Approver",
				required: Boolean(d.required),
				decidedBy: d.decidedByName || d.decidedBy || "Approving Officer",
				decidedById: d.decidedBy || "",
				decidedOn: d.decidedOn,
				comment: d.comment || d.reason || "",
				changedFromSIC: Boolean(d.changedFromSIC),
				isReview: Boolean(d.review || d.isReview)
			});
			else {
				if (r.sicApprovalStatus === "Forwarded" && r.sicReplacementRequired !== void 0 && r.sicReplacementRequired !== null) raw.push({
					leaveDate,
					leaveId: r.id || r._id,
					stage: "SIC",
					required: Boolean(r.sicReplacementRequired),
					decidedBy: r.sicApprovedByName || r.sicApprovedBy || "SIC",
					decidedById: r.sicApprovedBy || "",
					decidedOn: r.sicApprovedOn || r.updatedOn,
					comment: "",
					changedFromSIC: false
				});
				if (r.deptApprovalStatus === "Approved" && (r.replacementRequired !== void 0 || r.dicReplacementRequired !== void 0)) raw.push({
					leaveDate,
					leaveId: r.id || r._id,
					stage: "DIC",
					required: Boolean(r.dicReplacementRequired !== void 0 ? r.dicReplacementRequired : r.replacementRequired),
					decidedBy: r.deptApprovedByName || r.approvedBy || "DIC",
					decidedById: r.approvedBy || "",
					decidedOn: r.deptApprovedOn || r.updatedOn,
					comment: "",
					changedFromSIC: false
				});
			}
		}
		const groups = [];
		for (const item of raw) {
			let matched = false;
			for (const g of groups) if (g.stage === item.stage && g.required === item.required && g.decidedById === item.decidedById && g.comment === item.comment) {
				g.dates.push(item.leaveDate);
				if (item.decidedOn && (!g.decidedOn || item.decidedOn > g.decidedOn)) g.decidedOn = item.decidedOn;
				matched = true;
				break;
			}
			if (!matched) groups.push({
				stage: item.stage,
				required: item.required,
				decidedBy: item.decidedBy,
				decidedById: item.decidedById,
				decidedOn: item.decidedOn,
				comment: item.comment,
				changedFromSIC: item.changedFromSIC,
				isReview: item.isReview,
				dates: [item.leaveDate]
			});
		}
		return groups.map((g) => {
			const datesSorted = [...new Set(g.dates)].filter(Boolean).sort();
			let dateLabel = "-";
			if (datesSorted.length === 1) dateLabel = (0, import_dayjs_min.default)(datesSorted[0]).format("DD MMM YYYY");
			else if (datesSorted.length > 1) {
				const first = datesSorted[0];
				const last = datesSorted[datesSorted.length - 1];
				dateLabel = `${(0, import_dayjs_min.default)(first).format("DD MMM")} → ${(0, import_dayjs_min.default)(last).format("DD MMM YYYY")} (${datesSorted.length} days)`;
			}
			return {
				...g,
				dateLabel,
				datesList: datesSorted
			};
		});
	}, [applicationRows, leave]);
	const isReplacementRequired = Boolean(leave.replacementRequired || leave.dicReplacementRequired || leave.sicReplacementRequired || replacementHistoryRows.some((d) => d.required));
	const hasReplacementAssigned = Boolean(leave.replacementAssigned || leave.replacementEmployee?.name);
	const handleSaveReview = async () => {
		if (!reviewDates.length) {
			setReviewNotice({
				severity: "warning",
				text: "Please select at least one date."
			});
			return;
		}
		setSavingReview(true);
		setReviewNotice(null);
		try {
			const payload = {
				leaveIds: applicationRows.filter((r) => reviewDates.includes(r.date)).map((r) => r.id || r._id).filter(Boolean),
				dates: reviewDates,
				leaveGroupId: leave.leaveGroupId,
				employeeId: leave.employeeId,
				replacementRequired: reviewRequired,
				comment: reviewComment.trim()
			};
			await api.put("/leave/review-replacement-requirement", payload);
			for (const r of applicationRows) if (reviewDates.includes(r.date)) {
				r.replacementRequired = reviewRequired;
				r.dicReplacementRequired = reviewRequired;
				r.replacementDecisionHistory = [...r.replacementDecisionHistory || [], {
					stage: "Review",
					required: reviewRequired,
					decidedByName: "Reviewer",
					decidedBy: "Reviewer",
					decidedOn: (/* @__PURE__ */ new Date()).toISOString(),
					comment: reviewComment.trim(),
					isReview: true
				}];
			}
			leave.replacementRequired = reviewRequired;
			leave.dicReplacementRequired = reviewRequired;
			setSavingReview(false);
			setReviewDialogOpen(false);
			if (onUpdated) onUpdated();
			window.dispatchEvent(new Event("crew-workflows-changed"));
		} catch (err) {
			setSavingReview(false);
			const msg = err.response?.data?.detail || err.message || "Failed to update replacement requirement.";
			setReviewNotice({
				severity: "error",
				text: msg
			});
		}
	};
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setSelectedDates([]);
		setChronologyOpen(false);
		setChronologyEvents([]);
		setChronologyError("");
		if (!demo) api.get("/leave/my-role").then((res) => setIsAdminUser(Boolean(res.data?.isAdmin))).catch(() => setIsAdminUser(false));
	}, [
		open,
		activeRows,
		demo
	]);
	const loadExtendedChronology = async () => {
		if (!leave?.id || demo) return;
		if (chronologyOpen && chronologyEvents.length > 0) {
			setChronologyOpen(false);
			return;
		}
		setChronologyOpen(true);
		setChronologyLoading(true);
		setChronologyError("");
		try {
			const res = await api.get(`/leave/admin-chronology/${leave.id}`);
			setChronologyEvents(res.data?.events || []);
		} catch (err) {
			setChronologyError(err.response?.data?.detail || "Unable to load extended chronology.");
		} finally {
			setChronologyLoading(false);
		}
	};
	const toggleDate = (date, checked) => setSelectedDates((current) => checked ? Array.from(/* @__PURE__ */ new Set([...current, date])) : current.filter((value) => value !== date));
	const cancelWhole = () => {
		if (!window.confirm(`Cancel all ${activeRows.length} day(s) of this leave application for ${leave.name}?`)) return;
		setOpen(false);
		(onCancelGroup || onCancel)({
			leave,
			dates: activeRows.map((row) => row.date),
			scope: "all"
		});
	};
	const cancelSelected = () => {
		if (!selectedDates.length) return;
		const wholeApplication = selectedDates.length === activeRows.length;
		const label = wholeApplication && !selectedDatesOnly ? `Cancel all ${activeRows.length} day(s) of this leave application?` : `Cancel ${selectedDates.length} selected date(s): ${selectedDates.join(", ")}?`;
		if (!window.confirm(label)) return;
		setOpen(false);
		(onCancelGroup || onCancel)({
			leave,
			dates: selectedDates,
			scope: !selectedDatesOnly && wholeApplication ? "all" : "dates"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
		direction: "row",
		spacing: .25,
		alignItems: "center",
		justifyContent: "center",
		flexWrap: "nowrap",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveDelete, {
				rows: applicationRows,
				busy,
				demo,
				onUpdated,
				onDemoDelete
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
				title: "Track leave & dates",
				arrow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					size: "small",
					color: "primary",
					"aria-label": "Track leave & dates",
					onClick: () => {
						setExpanded(Boolean(showDateManagement && activeRows.length > 0));
						setOpen(true);
					},
					sx: { p: .45 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 15 })
				})
			}),
			!demo && isFinalized && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
				title: downloadingCopy ? "Downloading..." : "Download Final Copy",
				arrow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					size: "small",
					color: "primary",
					"aria-label": "Download Final Copy",
					disabled: downloadingCopy,
					onClick: downloadFinalCopy,
					sx: { p: .45 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 })
				}) })
			}),
			!selectedDatesOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeavePeriodEditor, {
				leave,
				groupRows: applicationRows,
				demo,
				onUpdated,
				onDemoEdit
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onClose: () => setOpen(false),
		fullWidth: true,
		maxWidth: "md",
		slotProps: { paper: { sx: {
			borderRadius: 5,
			overflow: "hidden",
			boxShadow: "0 24px 80px #32305730"
		} } },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
				sx: {
					bgcolor: "#F0EDFF",
					p: 3,
					color: "#343055",
					fontWeight: 850
				},
				children: ["Leave tracking", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					variant: "body2",
					color: "text.secondary",
					children: [
						leave.name,
						" (",
						leave.employeeId,
						") · ",
						leave.date
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
				dividers: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					sx: { gap: 2 },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: 1,
								alignItems: "center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { label: leave.finalStatus || "Applied" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UrgencyChip, { value: leave.urgencyTag })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: { mt: 1 },
								children: leave.leaveType || "Station leave"
							}),
							leave.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								color: "text.secondary",
								children: leave.reason
							})
						] }),
						!selectedDatesOnly && onReapply && leave.isOwner && applicationRows.some((row) => row.finalStatus === "Approved") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
							severity: "info",
							children: "To change an approved period, cancel the dates you no longer need and apply for revised dates. The new dates require approval."
						}),
						leave.createdOn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							variant: "body2",
							children: ["Submitted ", when(leave.createdOn)]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								p: 2.5,
								bgcolor: "#F7F7FE",
								borderRadius: 4
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveProgress, { leave })
						}),
						leave.currentApproverNames?.length > 0 && ![
							"Approved",
							"Cancelled",
							"Rejected",
							"Withdrawn"
						].includes(leave.finalStatus) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
							severity: "info",
							children: ["Awaiting ", leave.currentApproverNames.join(", ")]
						}),
						(leave.rejectionHistory || []).map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
							severity: "warning",
							children: [
								item.comment || item.reason || "Rejected",
								" · ",
								item.rejectedBy || item.employeeId,
								" ",
								when(item.rejectedOn || item.date)
							]
						}, i)),
						leave.cancelledBy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
							severity: "info",
							children: [
								"Cancelled by ",
								leave.cancelledBy,
								" (",
								leave.cancelledByRole,
								") · ",
								when(leave.cancelledOn)
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
							variant: "outlined",
							sx: {
								p: 1.8,
								borderRadius: 3,
								border: "1px solid #D9E2EC",
								bgcolor: "#F8FAFC"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								spacing: 1.2,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										alignItems: "center",
										justifyContent: "space-between",
										spacing: 1,
										flexWrap: "wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											alignItems: "center",
											spacing: 1,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
												sx: {
													width: 26,
													height: 26,
													borderRadius: 1.5,
													display: "grid",
													placeItems: "center",
													color: isReplacementRequired ? "#B45309" : "#475569",
													bgcolor: isReplacementRequired ? "#FEF3C7" : "#E2E8F0",
													fontWeight: 950,
													fontSize: 12
												},
												children: "R"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 13,
													fontWeight: 900,
													color: "#0F172A"
												},
												children: "Replacement Requirement Option"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 10.5,
													color: "#64748B"
												},
												children: "Decisions marked during approval and subsequent reviews"
											})] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											spacing: .8,
											alignItems: "center",
											flexWrap: "wrap",
											children: [![
												"Rejected",
												"Cancelled",
												"Canceled",
												"Withdrawn"
											].includes(leave.finalStatus) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "outlined",
												color: "primary",
												startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 13 }),
												onClick: () => {
													setReviewDates(applicationRows.map((r) => r.date));
													setReviewRequired(isReplacementRequired);
													setReviewComment("");
													setReviewNotice(null);
													setReviewDialogOpen(true);
												},
												sx: {
													height: 26,
													fontSize: 11,
													fontWeight: 800,
													textTransform: "none",
													borderRadius: 1.8
												},
												children: "Review / Change Option"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: [
													"Rejected",
													"Cancelled",
													"Canceled",
													"Withdrawn"
												].includes(leave.finalStatus) ? `Closed (${leave.finalStatus})` : hasReplacementAssigned ? "Replacement Assigned" : isReplacementRequired ? "Replacement Required" : [
													"Approved",
													"Forwarded",
													"Forwarded by SIC"
												].includes(leave.finalStatus) ? "No Replacement Required" : "Pending Review",
												color: hasReplacementAssigned ? "success" : isReplacementRequired ? "warning" : "default",
												sx: { fontWeight: 850 }
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
										component: Paper,
										variant: "outlined",
										sx: {
											maxHeight: 220,
											borderRadius: 2,
											border: "1px solid #E2E8F0"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
											size: "small",
											stickyHeader: true,
											sx: { "& .MuiTableCell-root": {
												py: .6,
												px: 1,
												fontSize: 11.5
											} },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														fontWeight: 850,
														bgcolor: "#F8FAFC",
														color: "#334155"
													},
													children: "Leave Date(s)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														fontWeight: 850,
														bgcolor: "#F8FAFC",
														color: "#334155"
													},
													children: "Stage"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														fontWeight: 850,
														bgcolor: "#F8FAFC",
														color: "#334155"
													},
													children: "Option"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														fontWeight: 850,
														bgcolor: "#F8FAFC",
														color: "#334155"
													},
													children: "Decided By"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														fontWeight: 850,
														bgcolor: "#F8FAFC",
														color: "#334155"
													},
													children: "Action Time"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														fontWeight: 850,
														bgcolor: "#F8FAFC",
														color: "#334155"
													},
													children: "Remarks"
												})
											] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [replacementHistoryRows.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
												hover: true,
												sx: { bgcolor: row.required ? "#FFFDF7" : "inherit" },
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
														sx: {
															fontWeight: 800,
															whiteSpace: "nowrap",
															color: "#0F172A"
														},
														children: row.dateLabel
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
														size: "small",
														label: row.stage,
														sx: {
															height: 20,
															fontSize: 10,
															fontWeight: 900,
															bgcolor: row.stage === "Review" ? "#E0E7FF" : "#E2E8F0",
															color: row.stage === "Review" ? "#3730A3" : "#1E293B"
														}
													}) }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
														size: "small",
														label: row.required ? "Required" : "Not Required",
														color: row.required ? "warning" : "default",
														sx: {
															height: 20,
															fontSize: 10,
															fontWeight: 850
														}
													}) }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
														sx: { whiteSpace: "nowrap" },
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															sx: {
																fontSize: 11.5,
																fontWeight: 700,
																color: "#1E293B"
															},
															children: row.decidedBy
														}), row.decidedById && row.decidedById !== row.decidedBy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
															sx: {
																fontSize: 10,
																color: "#64748B"
															},
															children: ["ID: ", row.decidedById]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
														sx: {
															fontSize: 10.5,
															color: "#64748B",
															whiteSpace: "nowrap"
														},
														children: row.decidedOn ? (0, import_dayjs_min.default)(row.decidedOn).format("DD/MM/YYYY, hh:mm A") : "—"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
														sx: {
															maxWidth: 180,
															overflow: "hidden",
															textOverflow: "ellipsis",
															whiteSpace: "nowrap"
														},
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
															title: row.comment || "",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.comment || "—" })
														})
													})
												]
											}, idx)), !replacementHistoryRows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												colSpan: 6,
												align: "center",
												sx: {
													py: 2,
													color: "#94A3B8"
												},
												children: "No replacement decisions recorded yet."
											}) })] })]
										})
									}),
									hasReplacementAssigned && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
										severity: "success",
										sx: {
											py: .3,
											px: 1.2,
											borderRadius: 2,
											fontSize: 12
										},
										children: [
											"Replacement assigned to: ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: leave.replacementEmployee?.name || "Assigned" }),
											" ",
											leave.replacementEmployee?.employeeId ? `(${leave.replacementEmployee.employeeId})` : ""
										]
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
							open: reviewDialogOpen,
							onClose: () => !savingReview && setReviewDialogOpen(false),
							fullWidth: true,
							maxWidth: "xs",
							slotProps: { paper: { sx: {
								borderRadius: 3,
								p: 1
							} } },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
									sx: {
										fontWeight: 900,
										fontSize: 16,
										pb: 1
									},
									children: ["Review Replacement Requirement", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											fontSize: 11.5,
											color: "#64748B",
											mt: .2
										},
										children: [
											leave.name,
											" (",
											leave.employeeId,
											")"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
									dividers: true,
									sx: {
										display: "grid",
										gap: 1.8,
										py: 2
									},
									children: [
										reviewNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
											severity: reviewNotice.severity,
											children: reviewNotice.text
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 11.5,
												fontWeight: 850,
												color: "#334155",
												mb: .6
											},
											children: "Select Leave Date(s) to Review:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											sx: {
												maxHeight: 130,
												overflowY: "auto",
												border: "1px solid #E2E8F0",
												borderRadius: 1.5,
												p: .8,
												bgcolor: "#F8FAFC"
											},
											children: [applicationRows.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
												sx: { m: 0 },
												control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
													size: "small",
													checked: reviewDates.length === applicationRows.length,
													indeterminate: reviewDates.length > 0 && reviewDates.length < applicationRows.length,
													onChange: (e) => setReviewDates(e.target.checked ? applicationRows.map((r) => r.date) : [])
												}),
												label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 11.5,
														fontWeight: 800
													},
													children: "Select All Dates"
												})
											}), applicationRows.map((r) => {
												const isDateSelected = reviewDates.includes(r.date);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
													sx: { m: 0 },
													control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
														size: "small",
														checked: isDateSelected,
														onChange: (e) => setReviewDates((curr) => e.target.checked ? [...curr, r.date] : curr.filter((d) => d !== r.date))
													}),
													label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
														sx: { fontSize: 11.5 },
														children: [
															(0, import_dayjs_min.default)(r.date).format("DD MMM YYYY"),
															" · ",
															r.replacementRequired ? "Cover Required" : "Cover Not Required"
														]
													})
												}, r.date);
											})]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 11.5,
												fontWeight: 850,
												color: "#334155",
												mb: .8
											},
											children: "Replacement Requirement Option:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											spacing: 1,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												fullWidth: true,
												size: "small",
												variant: reviewRequired ? "contained" : "outlined",
												color: reviewRequired ? "warning" : "inherit",
												onClick: () => setReviewRequired(true),
												sx: {
													fontWeight: 850,
													fontSize: 11.5,
													textTransform: "none",
													py: 1
												},
												children: "Replacement Required"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												fullWidth: true,
												size: "small",
												variant: !reviewRequired ? "contained" : "outlined",
												onClick: () => setReviewRequired(false),
												sx: {
													fontWeight: 850,
													fontSize: 11.5,
													textTransform: "none",
													py: 1,
													bgcolor: !reviewRequired ? "#334155" : "inherit",
													color: !reviewRequired ? "#FFF" : "inherit",
													"&:hover": { bgcolor: !reviewRequired ? "#1E293B" : void 0 }
												},
												children: "No Replacement"
											})]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											fullWidth: true,
											multiline: true,
											minRows: 2,
											size: "small",
											label: "Review Remarks / Reason",
											placeholder: "e.g. Cover required due to shift shortage, or not required after review...",
											value: reviewComment,
											onChange: (e) => setReviewComment(e.target.value),
											inputProps: { maxLength: 1e3 }
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
									sx: {
										px: 2,
										pb: 1.5
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										disabled: savingReview,
										onClick: () => setReviewDialogOpen(false),
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "contained",
										color: "primary",
										disabled: savingReview || !reviewDates.length,
										onClick: handleSaveReview,
										sx: { fontWeight: 850 },
										children: savingReview ? "Saving..." : "Save Review"
									})]
								})
							]
						}),
						!demo && isAdminUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
							variant: "outlined",
							sx: {
								p: 1.5,
								borderRadius: 3,
								border: "1px solid #C7D2FE",
								bgcolor: "#EEF2FF"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								alignItems: "center",
								justifyContent: "space-between",
								spacing: 1,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 13,
										fontWeight: 900,
										color: "#312E81"
									},
									children: "Extended Chronology & Audit Trail (Admin Only)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 11,
										color: "#4338CA"
									},
									children: "Complete timeline of approvals, replacement assignments, cancellations, exclusions, and trailing mails"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									variant: "contained",
									onClick: loadExtendedChronology,
									sx: {
										bgcolor: "#4338CA",
										fontWeight: 850,
										textTransform: "none"
									},
									children: chronologyOpen ? "Hide Chronology" : "View Full Chronology"
								})]
							}), chronologyOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: { mt: 1.5 },
								children: chronologyLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12,
										color: "#4338CA"
									},
									children: "Loading full chronology..."
								}) : chronologyError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
									severity: "error",
									children: chronologyError
								}) : chronologyEvents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12,
										color: "#64748B"
									},
									children: "No chronology events recorded."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
									component: Paper,
									variant: "outlined",
									sx: {
										maxHeight: 320,
										borderRadius: 2
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
										size: "small",
										stickyHeader: true,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													fontWeight: 900,
													fontSize: 11
												},
												children: "Time"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													fontWeight: 900,
													fontSize: 11
												},
												children: "Date"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													fontWeight: 900,
													fontSize: 11
												},
												children: "Event"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													fontWeight: 900,
													fontSize: 11
												},
												children: "Actor"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													fontWeight: 900,
													fontSize: 11
												},
												children: "Detail / Reason"
											})
										] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: chronologyEvents.map((ev, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											hover: true,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														fontSize: 11,
														whiteSpace: "nowrap"
													},
													children: ev.displayTime || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														fontSize: 11,
														whiteSpace: "nowrap"
													},
													children: ev.date || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: { fontSize: 11 },
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
														size: "small",
														label: ev.category,
														sx: {
															height: 18,
															fontSize: 10,
															fontWeight: 800,
															mr: .5
														}
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: ev.title })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: { fontSize: 11 },
													children: [ev.actor || "-", ev.role ? ` (${ev.role})` : ""]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontSize: 11 },
													children: ev.detail || "-"
												})
											]
										}, idx)) })]
									})
								})
							})]
						}),
						showDateManagement && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								border: "1px solid #BFDBFE",
								borderRadius: 2,
								background: "#F8FBFF",
								p: 1.2
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								alignItems: "center",
								justifyContent: "space-between",
								spacing: 1,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										fontSize: 12,
										fontWeight: 900,
										color: "#0057B7"
									},
									children: [
										"Application dates (",
										applicationRows.length,
										" day(s))"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 11,
										color: "#64748B"
									},
									children: "Keep your approved dates, or select only the dates you want to cancel."
								})] }), hasGroupCancel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									variant: "outlined",
									onClick: () => setExpanded((value) => !value),
									children: expanded ? "Hide dates" : "Choose dates"
								})]
							}), expanded && hasGroupCancel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								sx: {
									mt: 1,
									gap: .3
								},
								children: [!selectedDatesOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
									sx: { m: 0 },
									control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										size: "small",
										checked: selectedDates.length === activeRows.length && activeRows.length > 0,
										indeterminate: selectedDates.length > 0 && selectedDates.length < activeRows.length,
										onChange: (event) => setSelectedDates(event.target.checked ? activeRows.map((row) => row.date) : [])
									}),
									label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 13,
											fontWeight: 850
										},
										children: "Select all active dates"
									})
								}), applicationRows.map((row) => {
									const cancellable = (selectedDatesOnly ? row.finalStatus === "Approved" : activeStatuses.includes(row.finalStatus)) && row.canCancel === true;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
										sx: {
											m: 0,
											opacity: cancellable ? 1 : .55
										},
										control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											size: "small",
											disabled: !cancellable,
											checked: selectedDates.includes(row.date),
											onChange: (event) => toggleDate(row.date, event.target.checked)
										}),
										label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 13,
												fontWeight: 700
											},
											children: [
												row.date,
												" · ",
												row.finalStatus || "Applied",
												!cancellable ? " (locked)" : ""
											]
										})
									}, row.id || row.date);
								})]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
				sx: {
					p: 2.5,
					flexWrap: "wrap",
					gap: 1
				},
				children: [
					!selectedDatesOnly && isMultiDay && hasGroupCancel && activeRows.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: busy,
						color: "warning",
						variant: "contained",
						onClick: cancelWhole,
						children: "Cancel whole application"
					}),
					showDateManagement && expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						disabled: busy || !selectedDates.length,
						color: "warning",
						onClick: cancelSelected,
						children: [
							"Cancel selected (",
							selectedDates.length,
							")"
						]
					}),
					!showDateManagement && !isMultiDay && leave.canCancel && onCancel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: busy,
						color: "warning",
						onClick: () => {
							setOpen(false);
							onCancel(leave);
						},
						children: "Cancel leave"
					}),
					!selectedDatesOnly && onReapply && leave.isOwner && applicationRows.some((row) => row.finalStatus === "Approved") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => {
							setOpen(false);
							onReapply();
						},
						children: "Apply revised dates"
					}),
					!demo && isFinalized && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outlined",
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 }),
						disabled: downloadingCopy,
						onClick: downloadFinalCopy,
						sx: { fontWeight: 800 },
						children: downloadingCopy ? "Downloading..." : "Download Final Copy"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setOpen(false),
						children: "Close"
					})
				]
			})
		]
	})] });
}
// src/crewLegacy/LeaveManagement.jsx
var LeaveManagement_exports = /* @__PURE__ */ __exportAll({ default: () => LeaveManagement });
var DatePicker = import_build.default?.default || import_build.default;
var employeeIdOf = (employee) => String(employee?.employeeId || employee?.userId || "").trim();
var statusColor = (status) => ({
	Approved: "success",
	Forwarded: "info",
	Rejected: "error",
	Withdrawn: "default",
	Cancelled: "default",
	Applied: "warning",
	Pending: "warning"
})[status] || "default";
var stationLeaveLabel = (record = {}) => {
	if (record.stationLeaveOnly) return "Station Leave";
	const leaveType = record.leaveType || "Leave";
	return record.stationLeave ? `${leaveType} + Station Leave` : leaveType;
};
var compactDutyStyle = (duty = {}, employeeType = "Shift") => {
	const leave = String(duty.leaveStatus || "").toLowerCase();
	const shift = String(duty.shift || "").toUpperCase();
	const activeLeave = leave && ![
		"rejected",
		"cancelled",
		"canceled",
		"withdrawn"
	].includes(leave);
	if (duty.isHoliday && employeeType === "Non-shift") return {
		bg: "#E9D5FF",
		color: "#581C87",
		border: "#A855F7"
	};
	if (leave === "approved") return {
		bg: "#FEE2E2",
		color: "#B91C1C",
		border: "#F87171"
	};
	if (activeLeave) return {
		bg: "#FFEDD5",
		color: "#C2410C",
		border: "#FB923C"
	};
	if (duty.trainingName || shift.includes("TRAINING") || shift.includes("TOUR")) return {
		bg: "#F3E8FF",
		color: "#6B21A8",
		border: "#C4B5FD"
	};
	if ([
		"MORNING",
		"M1",
		"M2"
	].includes(shift)) return {
		bg: "#DCFCE7",
		color: "#14532D",
		border: "#86EFAC"
	};
	if ([
		"EVENING",
		"E1",
		"E2"
	].includes(shift)) return {
		bg: "#FEF3C7",
		color: "#78350F",
		border: "#FCD34D"
	};
	if ([
		"NIGHT",
		"N1",
		"N2"
	].includes(shift)) return {
		bg: "#DBEAFE",
		color: "#1E3A8A",
		border: "#93C5FD"
	};
	if ([
		"OFF",
		"O1",
		"O2"
	].includes(shift)) return {
		bg: "#E5E7EB",
		color: "#111827",
		border: "#9CA3AF"
	};
	return {
		bg: "#F8FAFC",
		color: "#000",
		border: "#D6DEE8"
	};
};
function StatusChip({ value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
		size: "small",
		label: value === "Forwarded" ? "Approved & Forwarded" : value || "Pending",
		color: statusColor(value),
		variant: "outlined",
		sx: { fontWeight: 800 }
	});
}
function ReplacementFlag({ required, assigned, title }) {
	if (!required && !assigned) return null;
	const green = Boolean(assigned);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
		title: title || (green ? "Replacement assigned" : "Replacement required and awaiting assignment"),
		arrow: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			sx: {
				width: 22,
				height: 22,
				borderRadius: .9,
				display: "grid",
				placeItems: "center",
				color: "#FFFFFF",
				background: green ? "#15803D" : "#D97706",
				fontSize: 10,
				fontWeight: 950,
				boxShadow: green ? "0 0 0 3px #DCFCE7" : "0 0 0 3px #FEF3C7",
				animation: green ? "none" : "replacementPulse 1.05s ease-in-out infinite",
				"@keyframes replacementPulse": {
					"0%,100%": {
						opacity: 1,
						transform: "scale(1)"
					},
					"50%": {
						opacity: .42,
						transform: "scale(.86)"
					}
				}
			},
			children: "R"
		})
	});
}
function SectionTitle({ icon: Icon, title, subtitle, count }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			display: "flex",
			alignItems: "center",
			gap: 1.2,
			mb: 1.5
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					width: 34,
					height: 34,
					borderRadius: 2,
					display: "grid",
					placeItems: "center",
					color: "#0057B7",
					background: "#E8F1FB"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 18 })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: { flex: 1 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 16,
						fontWeight: 900,
						color: "#0F172A"
					},
					children: title
				}), subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 11.5,
						color: "#64748B",
						fontWeight: 650
					},
					children: subtitle
				})]
			}),
			count !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
				label: count,
				size: "small",
				sx: {
					fontWeight: 900,
					color: "#0057B7",
					background: "#E8F1FB"
				}
			})
		]
	});
}
function LeaveManagement({ embeddedApproval = false, embeddedApplication = false, initialApprovalDate = "", initialLeaveId = "", initialEmployeeId = "", initialApplicationDates = [], onApprovalChanged, onApplicationChanged } = {}) {
	const [employees, setEmployees] = (0, import_react.useState)([]);
	const [selectedEmployee, setSelectedEmployee] = (0, import_react.useState)(null);
	const [leaveTypes, setLeaveTypes] = (0, import_react.useState)([]);
	const [dateRange, setDateRange] = (0, import_react.useState)(() => {
		if (initialApplicationDates.length) {
			const sortedDates = [...initialApplicationDates].sort();
			return [/* @__PURE__ */ new Date(`${sortedDates[0]}T00:00:00`), /* @__PURE__ */ new Date(`${sortedDates[sortedDates.length - 1]}T00:00:00`)];
		}
		const params = new URLSearchParams(window.location.search);
		const from = params.get("from");
		const to = params.get("to") || from;
		return from ? [/* @__PURE__ */ new Date(`${from}T00:00:00`), /* @__PURE__ */ new Date(`${to}T00:00:00`)] : [];
	});
	const [rows, setRows] = (0, import_react.useState)([]);
	const [compOffs, setCompOffs] = (0, import_react.useState)([]);
	const [reason, setReason] = (0, import_react.useState)("");
	const [role, setRole] = (0, import_react.useState)({});
	const [leaves, setLeaves] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [working, setWorking] = (0, import_react.useState)(false);
	const [notice, setNotice] = (0, import_react.useState)(() => new URLSearchParams(window.location.search).get("reviseLeaveId") ? {
		severity: "info",
		text: "Select revised dates and submit a new application for approval. Cancel any existing approved dates you no longer need before reusing those dates."
	} : null);
	const dragFill = (0, import_react.useRef)(null);
	const [selectedWorkflowIds, setSelectedWorkflowIds] = (0, import_react.useState)(() => initialLeaveId ? [initialLeaveId] : []);
	const [replacementChoices, setReplacementChoices] = (0, import_react.useState)({});
	const [completedFrom, setCompletedFrom] = (0, import_react.useState)((0, import_dayjs_min.default)().subtract(1, "day").format("YYYY-MM-DD"));
	const [completedTo, setCompletedTo] = (0, import_react.useState)("");
	const [trackingSearch, setTrackingSearch] = (0, import_react.useState)("");
	const [trackingScope, setTrackingScope] = (0, import_react.useState)("own");
	const [trackingView, setTrackingView] = (0, import_react.useState)("table");
	const [workflowView, setWorkflowView] = (0, import_react.useState)(() => embeddedApproval || new URLSearchParams(window.location.search).get("view") === "calendar" ? "calendar" : "table");
	const [expandedWorkflowApp, setExpandedWorkflowApp] = (0, import_react.useState)("");
	const [pendingClubbed, setPendingClubbed] = (0, import_react.useState)(true);
	const [approvalRoster, setApprovalRoster] = (0, import_react.useState)([]);
	const [approvalDates, setApprovalDates] = (0, import_react.useState)([]);
	const [approvalFrom, setApprovalFrom] = (0, import_react.useState)(() => initialApprovalDate || new URLSearchParams(window.location.search).get("from") || "");
	const [approvalTo, setApprovalTo] = (0, import_react.useState)(() => initialApprovalDate || new URLSearchParams(window.location.search).get("to") || "");
	const [calendarRevision, setCalendarRevision] = (0, import_react.useState)(0);
	const [approvalCalendarLoading, setApprovalCalendarLoading] = (0, import_react.useState)(false);
	const [approvalCalendarError, setApprovalCalendarError] = (0, import_react.useState)("");
	const [approvalDepartment, setApprovalDepartment] = (0, import_react.useState)("");
	const [rejectDialog, setRejectDialog] = (0, import_react.useState)({
		open: false,
		stage: "sic",
		leaves: []
	});
	const [rejectComment, setRejectComment] = (0, import_react.useState)("");
	const [approveDialog, setApproveDialog] = (0, import_react.useState)({
		open: false,
		stage: "sic",
		leaves: []
	});
	const [approveComment, setApproveComment] = (0, import_react.useState)("");
	const [urgencyPrompt, setUrgencyPrompt] = (0, import_react.useState)({
		open: false,
		rows: []
	});
	const [activeSection] = (0, import_react.useState)(() => embeddedApplication ? "apply" : new URLSearchParams(window.location.search).get("section") || "apply");
	const [applyPopupOpen, setApplyPopupOpen] = (0, import_react.useState)(embeddedApplication);
	const [trackingPopupOpen, setTrackingPopupOpen] = (0, import_react.useState)(() => !embeddedApplication && !embeddedApproval && new URLSearchParams(window.location.search).get("section") === "tracking");
	const [approvedPopupOpen, setApprovedPopupOpen] = (0, import_react.useState)(false);
	const [approvedPopupLoading, setApprovedPopupLoading] = (0, import_react.useState)(false);
	const [approvedPopupLeaves, setApprovedPopupLeaves] = (0, import_react.useState)([]);
	const [approvedCancelDates, setApprovedCancelDates] = (0, import_react.useState)({});
	const notificationLeaveRef = (0, import_react.useMemo)(() => new URLSearchParams(window.location.search).get("leaveRef") || "", []);
	const notificationRequestId = (0, import_react.useMemo)(() => new URLSearchParams(window.location.search).get("requestId") || "", []);
	const [approvedTraining, setApprovedTraining] = (0, import_react.useState)([]);
	const [pendingTrainingApprovals, setPendingTrainingApprovals] = (0, import_react.useState)([]);
	const [selectedTrainingApprovalIds, setSelectedTrainingApprovalIds] = (0, import_react.useState)([]);
	const [trainingOffChoices, setTrainingOffChoices] = (0, import_react.useState)({});
	const [expandedTrainingApprovalId, setExpandedTrainingApprovalId] = (0, import_react.useState)("");
	const [delegations, setDelegations] = (0, import_react.useState)([]);
	const [delegationEmployees, setDelegationEmployees] = (0, import_react.useState)([]);
	const [delegationForm, setDelegationForm] = (0, import_react.useState)({
		delegateEmployeeId: "",
		startDate: (0, import_dayjs_min.default)().format("YYYY-MM-DD"),
		endDate: (0, import_dayjs_min.default)().format("YYYY-MM-DD"),
		reason: ""
	});
	(0, import_react.useEffect)(() => {
		if (!activeSection || loading) return;
		const targetId = activeSection === "exchange" && notificationRequestId ? `duty-exchange-request-${notificationRequestId}` : activeSection === "pending" && notificationLeaveRef ? `leave-workflow-${notificationLeaveRef}` : `leave-workspace-${activeSection}`;
		window.setTimeout(() => document.getElementById(targetId)?.scrollIntoView({
			behavior: "smooth",
			block: "center"
		}), 240);
	}, [
		activeSection,
		loading,
		notificationLeaveRef,
		notificationRequestId
	]);
	const loadLeaves = async () => {
		const { data } = await api.get("/leave/list", { params: {
			completedFrom: activeSection === "tracking" ? "2000-01-01" : completedFrom || void 0,
			completedTo: completedTo || void 0,
			focusLeaveId: embeddedApproval ? initialLeaveId || void 0 : void 0,
			focusEmployeeId: embeddedApproval ? initialEmployeeId || void 0 : void 0,
			focusDate: embeddedApproval ? initialApprovalDate || void 0 : void 0
		} });
		setLeaves(data || []);
	};
	const loadApprovedLeaveList = async () => {
		setApprovedPopupLoading(true);
		try {
			const { data } = await api.get("/leave/list", { params: { completedFrom: "2000-01-01" } });
			setApprovedPopupLeaves((data || []).filter((leave) => leave.finalStatus === "Approved" && leave.canCancel));
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Approved leave could not be loaded."
			});
			setApprovedPopupLeaves([]);
		} finally {
			setApprovedPopupLoading(false);
		}
	};
	const openApprovedLeaveList = async () => {
		setApprovedPopupOpen(true);
		setApprovedCancelDates({});
		await loadApprovedLeaveList();
	};
	const loadDelegations = async () => {
		try {
			const { data } = await api.get("/leave/delegations");
			setDelegations(data || []);
		} catch {
			setDelegations([]);
		}
	};
	const loadDelegationEmployees = async () => {
		try {
			const { data } = await api.get("/leave/delegation-employees");
			setDelegationEmployees(data || []);
		} catch {
			setDelegationEmployees([]);
		}
	};
	const loadPage = async () => {
		setLoading(true);
		try {
			if (embeddedApproval) {
				const [roleResult, leaveResult] = await Promise.all([api.get("/leave/my-role"), api.get("/leave/list", { params: {
					focusLeaveId: initialLeaveId || void 0,
					focusEmployeeId: initialEmployeeId || void 0,
					focusDate: initialApprovalDate || void 0
				} })]);
				setRole(roleResult.data || {});
				setLeaves(leaveResult.data || []);
				return;
			}
			if (embeddedApplication) {
				const [employeeResult, typeResult, roleResult] = await Promise.all([
					api.get("/leave/employees"),
					api.get("/leave/leave-types"),
					api.get("/leave/my-role")
				]);
				const people = employeeResult.data || [];
				const currentId = initialEmployeeId || new URLSearchParams(window.location.search).get("employeeId") || roleResult.data?.employeeId;
				setEmployees(people);
				setLeaveTypes(typeResult.data || []);
				setRole(roleResult.data || {});
				const requestedEmployee = people.find((item) => employeeIdOf(item) === currentId);
				setSelectedEmployee((current) => current || requestedEmployee || (initialEmployeeId ? null : people[0]) || null);
				return;
			}
			const [employeeResult, typeResult, roleResult, leaveResult] = await Promise.all([
				api.get("/leave/employees"),
				api.get("/leave/leave-types"),
				api.get("/leave/my-role"),
				api.get("/leave/list", { params: {
					completedFrom: activeSection === "tracking" ? "2000-01-01" : completedFrom,
					completedTo: completedTo || void 0
				} })
			]);
			const people = employeeResult.data || [];
			const currentId = initialEmployeeId || new URLSearchParams(window.location.search).get("employeeId") || roleResult.data?.employeeId;
			setEmployees(people);
			setLeaveTypes(typeResult.data || []);
			setRole(roleResult.data || {});
			setLeaves(leaveResult.data || []);
			if (!embeddedApplication) {
				loadDelegations();
				loadDelegationEmployees();
			}
			const requestedEmployee = people.find((item) => employeeIdOf(item) === currentId);
			setSelectedEmployee((current) => current || requestedEmployee || (initialEmployeeId ? null : people[0]) || null);
			if (initialEmployeeId && !requestedEmployee) setNotice({
				severity: "warning",
				text: "You cannot apply leave for the selected employee. Choose an employee available to your account."
			});
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Unable to load leave management."
			});
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadPage();
	}, []);
	(0, import_react.useEffect)(() => {
		const refresh = () => {
			setCalendarRevision((value) => value + 1);
			loadLeaves().catch(() => {});
			loadApprovedTraining();
		};
		window.addEventListener("crew-workflows-changed", refresh);
		const storageRefresh = (event) => {
			if (event.key === "crew-workflows-changed") refresh();
		};
		window.addEventListener("storage", storageRefresh);
		return () => {
			window.removeEventListener("crew-workflows-changed", refresh);
			window.removeEventListener("storage", storageRefresh);
		};
	}, [completedFrom, completedTo]);
	const saveDelegation = async () => {
		try {
			setWorking(true);
			await api.post("/leave/delegations", delegationForm);
			setNotice({
				severity: "success",
				text: "Temporary leave-approval delegation saved."
			});
			setDelegationForm({
				delegateEmployeeId: "",
				startDate: (0, import_dayjs_min.default)().format("YYYY-MM-DD"),
				endDate: (0, import_dayjs_min.default)().format("YYYY-MM-DD"),
				reason: ""
			});
			await Promise.all([loadDelegations(), loadLeaves()]);
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Unable to save delegation."
			});
		} finally {
			setWorking(false);
		}
	};
	const revokeDelegation = async (id) => {
		try {
			setWorking(true);
			await api.put(`/leave/delegations/${id}/revoke`);
			setNotice({
				severity: "success",
				text: "Leave-approval delegation revoked."
			});
			await Promise.all([loadDelegations(), loadLeaves()]);
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Unable to revoke delegation."
			});
		} finally {
			setWorking(false);
		}
	};
	const loadApprovedTraining = async () => {
		try {
			const { data } = await api.get("/training-assign/my-approved");
			setApprovedTraining(data || []);
		} catch (error) {
			setApprovedTraining([]);
		}
	};
	const loadPendingTrainingApprovals = async () => {
		try {
			const { data } = await api.get("/training-assign/pending");
			const approvable = (data || []).filter((item) => item.canApprove);
			setPendingTrainingApprovals(approvable);
			setSelectedTrainingApprovalIds((current) => current.filter((id) => approvable.some((item) => item.id === id)));
		} catch (error) {
			setPendingTrainingApprovals([]);
		}
	};
	(0, import_react.useEffect)(() => {
		if (embeddedApproval || embeddedApplication) return;
		loadApprovedTraining();
		loadPendingTrainingApprovals();
	}, [embeddedApproval, embeddedApplication]);
	(0, import_react.useEffect)(() => {
		const stopDrag = () => {
			dragFill.current = null;
		};
		window.addEventListener("pointerup", stopDrag);
		return () => window.removeEventListener("pointerup", stopDrag);
	}, []);
	(0, import_react.useEffect)(() => {
		const targetId = employeeIdOf(selectedEmployee);
		if (!targetId) {
			setCompOffs([]);
			return;
		}
		api.get("/leave/comp-off/available", { params: { employeeId: targetId } }).then(({ data }) => setCompOffs(data || [])).catch(() => setCompOffs([]));
	}, [selectedEmployee]);
	const fetchDuty = async () => {
		if (!selectedEmployee || dateRange.length !== 2) {
			setNotice({
				severity: "warning",
				text: "Select an employee and one continuous date range."
			});
			return;
		}
		const asNativeDate = (value) => typeof value?.toDate === "function" ? value.toDate() : value;
		const startDateValue = (0, import_dayjs_min.default)(asNativeDate(dateRange[0]));
		const endDateValue = (0, import_dayjs_min.default)(asNativeDate(dateRange[1]));
		if (!startDateValue.isValid() || !endDateValue.isValid()) {
			setNotice({
				severity: "warning",
				text: "Select a valid continuous date range."
			});
			return;
		}
		const startDate = startDateValue.format("YYYY-MM-DD");
		const endDate = endDateValue.format("YYYY-MM-DD");
		setWorking(true);
		try {
			const { data } = await api.get("/leave/duty-detailed", { params: {
				employeeId: employeeIdOf(selectedEmployee),
				startDate,
				endDate
			} });
			const calendarDateSet = new Set(initialApplicationDates);
			setRows((data || []).map((row) => ({
				...row,
				selected: !row.stationLeaveOnlyAllowed && (!embeddedApplication || calendarDateSet.size === 0 || calendarDateSet.has(row.date)),
				leaveType: "",
				compOffId: "",
				stationLeave: false
			})));
			if (!data?.length) setNotice({
				severity: "warning",
				text: "No roster or General duty rows exist in this range."
			});
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Duty could not be loaded."
			});
		} finally {
			setWorking(false);
		}
	};
	const updateRow = (index, patch) => setRows((current) => current.map((row, rowIndex) => rowIndex === index ? {
		...row,
		...patch
	} : row));
	(0, import_react.useEffect)(() => {
		if (embeddedApplication && selectedEmployee && dateRange.length === 2) fetchDuty();
	}, [
		embeddedApplication,
		selectedEmployee,
		dateRange
	]);
	const setLeaveType = (index, leaveType) => {
		if (rows[index]?.stationLeaveOnlyAllowed) return;
		updateRow(index, {
			leaveType,
			compOffId: leaveType === "C-OFF" ? rows[index]?.compOffId || "" : "",
			selected: true
		});
	};
	const startFill = (event, index) => {
		const leaveType = rows[index]?.leaveType;
		if (!leaveType || leaveType === "C-OFF" || rows[index]?.stationLeaveOnlyAllowed) return;
		event.preventDefault();
		dragFill.current = { leaveType };
		updateRow(index, { selected: true });
	};
	const continueFill = (index) => {
		if (!dragFill.current || rows[index]?.stationLeaveOnlyAllowed) return;
		updateRow(index, {
			leaveType: dragFill.current.leaveType,
			compOffId: "",
			selected: true
		});
	};
	const executeSubmit = async (selectedRows) => {
		setWorking(true);
		try {
			const { data } = await api.post("/leave/apply", {
				employeeId: employeeIdOf(selectedEmployee),
				reason: reason.trim(),
				applications: selectedRows.map(({ date, leaveType, compOffId, stationLeave }) => ({
					date,
					leaveType,
					compOffId: compOffId || null,
					stationLeave: Boolean(stationLeave)
				}))
			});
			setNotice({
				severity: "success",
				text: data.message
			});
			setRows([]);
			setReason("");
			setDateRange([]);
			setUrgencyPrompt({
				open: false,
				rows: []
			});
			await loadLeaves();
			onApplicationChanged?.(data);
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Leave application failed."
			});
		} finally {
			setWorking(false);
		}
	};
	const submit = async () => {
		const selectedRows = rows.filter((row) => row.selected);
		if (!selectedRows.length) return setNotice({
			severity: "warning",
			text: "Select at least one duty row."
		});
		const invalidNonWorkingType = selectedRows.find((row) => row.stationLeaveOnlyAllowed && row.leaveType);
		if (invalidNonWorkingType) return setNotice({
			severity: "warning",
			text: `Remove the leave type from ${invalidNonWorkingType.date}; only Station Leave is allowed.`
		});
		const missingType = selectedRows.find((row) => !row.stationLeaveOnlyAllowed && !row.leaveType);
		if (missingType) return setNotice({
			severity: "warning",
			text: `Select a leave type for working day ${missingType.date}.`
		});
		const missingCompOff = selectedRows.find((row) => row.leaveType === "C-OFF" && !row.compOffId);
		if (missingCompOff) return setNotice({
			severity: "warning",
			text: `Select a C-OFF credit for ${missingCompOff.date}.`
		});
		if (!reason.trim()) return setNotice({
			severity: "warning",
			text: "Enter the reason for leave."
		});
		const today = (0, import_dayjs_min.default)().startOf("day");
		if (selectedRows.filter((r) => {
			const tag = computeUrgencyTag(today, r.date);
			return tag === "Urgent" || tag === "Emergency";
		}).length > 0) {
			setUrgencyPrompt({
				open: true,
				rows: selectedRows
			});
			return;
		}
		await executeSubmit(selectedRows);
	};
	const act = async (endpoint, payload, successText) => {
		setWorking(true);
		try {
			const { data } = await api.put(endpoint, payload);
			setNotice({
				severity: "success",
				text: data.message || successText
			});
			setSelectedWorkflowIds([]);
			await Promise.all([loadLeaves(), selectedEmployee ? api.get("/leave/comp-off/available", { params: { employeeId: employeeIdOf(selectedEmployee) } }).then(({ data: credits }) => setCompOffs(credits || [])) : Promise.resolve()]);
			window.dispatchEvent(new Event("crew-workflows-changed"));
			localStorage.setItem("crew-workflows-changed", String(Date.now()));
			onApprovalChanged?.();
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Action could not be completed."
			});
		} finally {
			setWorking(false);
		}
	};
	const cancelLeave = (leave) => {
		if (!window.confirm(`Cancel leave for ${leave.name} on ${(0, import_dayjs_min.default)(leave.date).format("DD MMM YYYY")}?`)) return;
		return act(`/leave/cancel/${leave.id}`, {}, "Leave cancelled.");
	};
	const cancelLeaveGroup = async ({ leave, dates = [], scope = "all" } = {}) => {
		if (!leave) return;
		setWorking(true);
		try {
			const { data } = await api.put("/leave/cancel-group", {
				leaveId: leave.id,
				leaveGroupId: leave.leaveGroupId || void 0,
				dates: scope === "dates" ? dates : void 0
			});
			setNotice({
				severity: "success",
				text: data.message || "Leave cancelled."
			});
			setSelectedWorkflowIds([]);
			await loadLeaves();
			if (approvedPopupOpen) await loadApprovedLeaveList();
			if (selectedEmployee) try {
				const { data: credits } = await api.get("/leave/comp-off/available", { params: { employeeId: employeeIdOf(selectedEmployee) } });
				setCompOffs(credits || []);
			} catch {}
			window.dispatchEvent(new Event("crew-workflows-changed"));
			localStorage.setItem("crew-workflows-changed", String(Date.now()));
			onApprovalChanged?.();
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Leave could not be cancelled."
			});
		} finally {
			setWorking(false);
		}
	};
	const requestTrainingOff = async (training) => {
		const choice = trainingOffChoices[training.id] || {
			before: false,
			after: false
		};
		if (!choice.before && !choice.after) {
			setNotice({
				severity: "warning",
				text: "Select the day before, the day after, or both."
			});
			return;
		}
		setWorking(true);
		try {
			const { data } = await api.post(`/training-assign/request-adjacent-off/${training.id}`, choice);
			setNotice({
				severity: "success",
				text: data.message || "Training OFF request sent for approval."
			});
			setTrainingOffChoices((current) => ({
				...current,
				[training.id]: {
					before: false,
					after: false
				}
			}));
			await loadApprovedTraining();
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || error.message || "Training OFF request could not be submitted."
			});
		} finally {
			setWorking(false);
		}
	};
	const approveTrainingFromLeave = async () => {
		if (!selectedTrainingApprovalIds.length) {
			setNotice({
				severity: "warning",
				text: "Select at least one training nomination to approve."
			});
			return;
		}
		setWorking(true);
		try {
			const { data } = await api.post("/training-assign/approve", { ids: selectedTrainingApprovalIds });
			setNotice({
				severity: "success",
				text: data.message || "Training nominations approved and forwarded."
			});
			setSelectedTrainingApprovalIds([]);
			await Promise.all([
				loadPendingTrainingApprovals(),
				loadApprovedTraining(),
				loadLeaves()
			]);
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || error.message || "Training approval could not be completed."
			});
		} finally {
			setWorking(false);
		}
	};
	const deleteMaster = async (leave) => {
		if (!window.confirm(`Permanently delete this leave master record for ${leave.name} on ${(0, import_dayjs_min.default)(leave.date).format("DD MMM YYYY")}? This cannot be undone.`)) return;
		setWorking(true);
		try {
			const { data } = await api.delete(`/leave/master/${leave.id}`);
			setNotice({
				severity: "success",
				text: data.message || "Leave master record deleted."
			});
			setSelectedWorkflowIds([]);
			await loadLeaves();
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Leave master record could not be deleted."
			});
		} finally {
			setWorking(false);
		}
	};
	const replacementChoice = (leave, stage) => {
		const key = `${stage}:${leave.id}`;
		if (Object.prototype.hasOwnProperty.call(replacementChoices, key)) return replacementChoices[key];
		if (stage === "dic" && typeof leave.dicReplacementRequired === "boolean") return leave.dicReplacementRequired;
		return Boolean(leave.sicReplacementRequired);
	};
	const setReplacementChoice = (leave, stage, checked) => {
		setReplacementChoices((current) => ({
			...current,
			[`${stage}:${leave.id}`]: checked
		}));
	};
	const openApproveDialog = (stage, targetLeaves) => {
		setApproveComment("");
		setApproveDialog({
			open: true,
			stage,
			leaves: targetLeaves
		});
	};
	const confirmApprove = async () => {
		const targetLeaves = approveDialog.leaves || [];
		if (!targetLeaves.length) return;
		if (!approveComment.trim()) return setNotice({
			severity: "warning",
			text: "Enter remarks before approving leave."
		});
		const isSicStage = approveDialog.stage === "sic";
		setApproveDialog((current) => ({
			...current,
			open: false
		}));
		await act(isSicStage ? "/leave/sic-forward-bulk" : "/leave/approve-bulk", {
			leaves: targetLeaves.map((leave) => ({
				id: leave.id,
				replacementRequired: replacementChoice(leave, isSicStage ? "sic" : "dic")
			})),
			comment: approveComment.trim()
		}, isSicStage ? "Approved and forwarded to the next configured approver." : "Leave approved.");
	};
	const sicForward = (leave) => openApproveDialog("sic", [leave]);
	const openRejectDialog = (stage, targetLeaves) => {
		setRejectComment("");
		setRejectDialog({
			open: true,
			stage,
			leaves: targetLeaves
		});
	};
	const confirmReject = async () => {
		const targetLeaves = rejectDialog.leaves || [];
		if (!targetLeaves.length) return;
		if (!rejectComment.trim()) return setNotice({
			severity: "warning",
			text: "Enter remarks before rejecting leave."
		});
		const isSicStage = rejectDialog.stage === "sic";
		setRejectDialog((current) => ({
			...current,
			open: false
		}));
		await act(isSicStage ? "/leave/sic-reject-bulk" : "/leave/reject-bulk", {
			leaveIds: targetLeaves.map((leave) => leave.id),
			comment: rejectComment.trim()
		}, "Leave rejected by the current approver.");
	};
	const sicReject = (leave) => openRejectDialog("sic", [leave]);
	const finalApprove = (leave) => openApproveDialog("dic", [leave]);
	const finalReject = (leave) => openRejectDialog("dic", [leave]);
	const embeddedScopeLeaves = (0, import_react.useMemo)(() => {
		if (!embeddedApproval) return leaves;
		const target = leaves.find((leave) => String(leave.id) === String(initialLeaveId)) || leaves.find((leave) => String(leave.employeeId) === String(initialEmployeeId) && leave.date === initialApprovalDate);
		if (!target) return [];
		if (target.leaveGroupId) return leaves.filter((leave) => String(leave.leaveGroupId || "") === String(target.leaveGroupId));
		const sameKind = leaves.filter((leave) => String(leave.employeeId) === String(target.employeeId) && Boolean(leave.stationLeaveOnly) === Boolean(target.stationLeaveOnly) && String(leave.leaveType || "") === String(target.leaveType || "")).sort((a, b) => String(a.date).localeCompare(String(b.date)));
		const targetIndex = sameKind.findIndex((leave) => String(leave.id) === String(target.id));
		if (targetIndex < 0) return [target];
		let start = targetIndex;
		let end = targetIndex;
		while (start > 0 && (0, import_dayjs_min.default)(sameKind[start].date).diff((0, import_dayjs_min.default)(sameKind[start - 1].date), "day") === 1) start -= 1;
		while (end < sameKind.length - 1 && (0, import_dayjs_min.default)(sameKind[end + 1].date).diff((0, import_dayjs_min.default)(sameKind[end].date), "day") === 1) end += 1;
		return sameKind.slice(start, end + 1);
	}, [
		embeddedApproval,
		leaves,
		initialApprovalDate,
		initialEmployeeId,
		initialLeaveId
	]);
	const workflowLeaves = embeddedApproval ? embeddedScopeLeaves : leaves;
	(0, import_react.useEffect)(() => {
		if (!embeddedApproval) return;
		if (!embeddedScopeLeaves.length) return;
		const actionable = embeddedScopeLeaves.filter((l) => l.canSICAct || l.canFinalAct).map((l) => l.id);
		if (actionable.length > 0) setSelectedWorkflowIds((current) => current.length ? current : actionable);
	}, [embeddedApproval, embeddedScopeLeaves]);
	const pending = (0, import_react.useMemo)(() => workflowLeaves.filter((leave) => ![
		"Approved",
		"Rejected",
		"Withdrawn",
		"Cancelled"
	].includes(leave.finalStatus)), [workflowLeaves]);
	const completed = (0, import_react.useMemo)(() => workflowLeaves.filter((leave) => [
		"Approved",
		"Rejected",
		"Withdrawn",
		"Cancelled"
	].includes(leave.finalStatus)), [workflowLeaves]);
	const trackedLeaves = (0, import_react.useMemo)(() => {
		const query = trackingSearch.trim().toLowerCase();
		return workflowLeaves.filter((leave) => trackingScope === "own" ? String(leave.employeeId || "") === String(role.employeeId || "") : String(leave.employeeId || "") !== String(role.employeeId || "")).filter((leave) => `${leave.name || ""} ${leave.employeeId || ""} ${leave.groupName || ""} ${leave.date || ""} ${leave.finalStatus || ""}`.toLowerCase().includes(query)).sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
	}, [
		workflowLeaves,
		trackingSearch,
		trackingScope,
		role.employeeId
	]);
	const ownLeaveCount = (0, import_react.useMemo)(() => workflowLeaves.filter((leave) => String(leave.employeeId || "") === String(role.employeeId || "")).length, [workflowLeaves, role.employeeId]);
	const subordinateLeaveCount = workflowLeaves.length - ownLeaveCount;
	const selectedWorkflowLeaves = (0, import_react.useMemo)(() => pending.filter((leave) => selectedWorkflowIds.includes(leave.id)), [pending, selectedWorkflowIds]);
	const selectedSicLeaves = (0, import_react.useMemo)(() => selectedWorkflowLeaves.filter((leave) => leave.canSICAct), [selectedWorkflowLeaves]);
	const selectedFinalLeaves = (0, import_react.useMemo)(() => selectedWorkflowLeaves.filter((leave) => leave.canFinalAct), [selectedWorkflowLeaves]);
	const calendarLeaves = pending;
	const calendarOverlayLeaves = workflowLeaves;
	const pendingCalendarRange = (0, import_react.useMemo)(() => {
		const dates = (embeddedApproval ? calendarOverlayLeaves : calendarLeaves).map((leave) => leave.date).filter(Boolean).sort();
		const fallback = initialApprovalDate || (0, import_dayjs_min.default)().format("YYYY-MM-DD");
		return {
			start: dates[0] || fallback,
			end: dates[dates.length - 1] || dates[0] || fallback
		};
	}, [
		calendarLeaves,
		calendarOverlayLeaves,
		embeddedApproval,
		initialApprovalDate
	]);
	const effectiveApprovalFrom = embeddedApproval ? pendingCalendarRange.start : approvalFrom || pendingCalendarRange.start;
	const effectiveApprovalTo = embeddedApproval ? pendingCalendarRange.end : approvalTo || pendingCalendarRange.end;
	const visibleCalendarLeaves = (0, import_react.useMemo)(() => calendarLeaves.filter((leave) => (!effectiveApprovalFrom || leave.date >= effectiveApprovalFrom) && (!effectiveApprovalTo || leave.date <= effectiveApprovalTo) && (!approvalDepartment || (leave.departments || []).includes(approvalDepartment))), [
		calendarLeaves,
		effectiveApprovalFrom,
		effectiveApprovalTo,
		approvalDepartment
	]);
	const visibleCalendarOverlayLeaves = (0, import_react.useMemo)(() => calendarOverlayLeaves.filter((leave) => !approvalDepartment || (leave.departments || []).includes(approvalDepartment)), [calendarOverlayLeaves, approvalDepartment]);
	(0, import_react.useMemo)(() => Array.from(new Set(calendarLeaves.map((leave) => leave.date).filter(Boolean))).sort(), [calendarLeaves]);
	(0, import_react.useMemo)(() => Array.from(new Set(calendarLeaves.map((leave) => leave.groupName || "Unmapped"))).sort((a, b) => a.localeCompare(b, void 0, { numeric: true })), [calendarLeaves]);
	(0, import_react.useEffect)(() => {
		if (workflowView !== "calendar") return;
		let cancelled = false;
		const loadApprovalRoster = async () => {
			setApprovalCalendarLoading(true);
			setApprovalCalendarError("");
			try {
				const start = effectiveApprovalFrom;
				const end = effectiveApprovalTo >= start ? effectiveApprovalTo : start;
				const chunks = [];
				let cursor = (0, import_dayjs_min.default)(start);
				const finalDate = (0, import_dayjs_min.default)(end);
				while (cursor.isBefore(finalDate) || cursor.isSame(finalDate, "day")) {
					const proposedEnd = cursor.add(44, "day");
					const chunkEnd = proposedEnd.isAfter(finalDate) ? finalDate : proposedEnd;
					chunks.push([cursor.format("YYYY-MM-DD"), chunkEnd.format("YYYY-MM-DD")]);
					cursor = chunkEnd.add(1, "day");
				}
				const responses = await Promise.all(chunks.map(([from, to]) => api.get("/leave/approval-calendar", { params: {
					startDate: from,
					endDate: to,
					employeeId: embeddedApproval ? initialEmployeeId || void 0 : void 0
				} }).then(({ data }) => data || [])));
				if (cancelled) return;
				const groupMap = /* @__PURE__ */ new Map();
				responses.flat().forEach((group) => {
					if (!groupMap.has(group.groupName)) groupMap.set(group.groupName, {
						departments: /* @__PURE__ */ new Set(),
						employees: /* @__PURE__ */ new Map()
					});
					const groupEntry = groupMap.get(group.groupName);
					(group.departments || []).forEach((department) => groupEntry.departments.add(department));
					const employeeMap = groupEntry.employees;
					(group.employees || []).forEach((person) => {
						const key = String(person.employeeId || "");
						const current = employeeMap.get(key) || {
							...person,
							duties: {}
						};
						current.duties = {
							...current.duties || {},
							...person.duties || {}
						};
						employeeMap.set(key, current);
					});
				});
				const groups = Array.from(groupMap.entries()).map(([groupName, groupEntry]) => ({
					groupName,
					departments: Array.from(groupEntry.departments).sort(),
					employees: Array.from(groupEntry.employees.values()).sort((a, b) => Number(Boolean(b.IsSIC)) - Number(Boolean(a.IsSIC)))
				})).sort((a, b) => a.groupName.localeCompare(b.groupName, void 0, { numeric: true }));
				const dates = [];
				let dateCursor = (0, import_dayjs_min.default)(start);
				while (dateCursor.isBefore(finalDate) || dateCursor.isSame(finalDate, "day")) {
					dates.push(dateCursor.format("YYYY-MM-DD"));
					dateCursor = dateCursor.add(1, "day");
				}
				setApprovalRoster(groups);
				setApprovalDates(dates);
			} catch (error) {
				if (!cancelled) {
					setApprovalRoster([]);
					setApprovalDates([]);
					setApprovalCalendarError(error.response?.data?.detail || "Leave calendar could not be loaded.");
				}
			} finally {
				if (!cancelled) setApprovalCalendarLoading(false);
			}
		};
		loadApprovalRoster();
		return () => {
			cancelled = true;
		};
	}, [
		workflowView,
		effectiveApprovalFrom,
		effectiveApprovalTo,
		role,
		embeddedApproval,
		initialEmployeeId,
		calendarRevision
	]);
	const approvalDepartments = (0, import_react.useMemo)(() => Array.from(new Set(approvalRoster.flatMap((group) => [...group.departments || [], ...(group.employees || []).flatMap((employee) => employee.departments || [])]).filter(Boolean))).sort(), [approvalRoster]);
	const visibleApprovalRoster = (0, import_react.useMemo)(() => {
		const scopedRoster = embeddedApproval ? approvalRoster.map((group) => ({
			...group,
			employees: (group.employees || []).filter((employee) => String(employee.employeeId) === String(initialEmployeeId))
		})).filter((group) => group.employees.length) : approvalRoster;
		if (!approvalDepartment) return scopedRoster;
		return scopedRoster.map((group) => ({
			...group,
			employees: (group.employees || []).filter((employee) => (employee.departments || []).includes(approvalDepartment))
		})).filter((group) => group.employees.length);
	}, [
		approvalRoster,
		approvalDepartment,
		embeddedApproval,
		initialEmployeeId
	]);
	const approvalHolidayMap = (0, import_react.useMemo)(() => {
		const result = {};
		approvalRoster.forEach((group) => (group.employees || []).forEach((employee) => Object.entries(employee.duties || {}).forEach(([date, duty]) => {
			if (duty?.isHoliday) result[date] = duty.holidayName || "Holiday";
		})));
		return result;
	}, [approvalRoster]);
	const usedCompOffIds = rows.map((row) => row.compOffId).filter(Boolean);
	const leaveApplications = (0, import_react.useMemo)(() => groupLeaveApplications(workflowLeaves), [workflowLeaves]);
	const groupRowsForLeave = (leave) => leave?.leaveGroupId ? workflowLeaves.filter((row) => String(row.leaveGroupId || "") === String(leave.leaveGroupId)) : leaveApplications.find((application) => application.rows.some((row) => row.id === leave?.id))?.rows || [leave];
	const trackedApplications = (0, import_react.useMemo)(() => {
		const trackedIds = new Set(trackedLeaves.map((leave) => leave.id));
		return leaveApplications.map((application) => ({
			...application,
			rows: application.rows.filter((row) => trackedIds.has(row.id))
		})).filter((application) => application.rows.length).map((application) => ({
			...application,
			anchor: application.rows[0],
			finalStatus: application.rows[0].finalStatus,
			startDate: application.rows[0].date,
			endDate: application.rows[application.rows.length - 1].date,
			dayCount: application.rows.length,
			canCancel: application.rows.some((row) => row.canCancel)
		}));
	}, [leaveApplications, trackedLeaves]);
	const approvedApplications = (0, import_react.useMemo)(() => {
		const groups = /* @__PURE__ */ new Map();
		approvedPopupLeaves.forEach((leave) => {
			const key = leave.leaveGroupId || `single:${leave.id}`;
			if (!groups.has(key)) groups.set(key, []);
			groups.get(key).push(leave);
		});
		return Array.from(groups.entries()).map(([id, records]) => {
			const rows = [...records].sort((a, b) => String(a.date).localeCompare(String(b.date)));
			return {
				id,
				anchor: rows[0],
				rows
			};
		}).sort((a, b) => String(b.anchor.date).localeCompare(String(a.anchor.date)));
	}, [approvedPopupLeaves]);
	const toggleApprovedCancelDate = (applicationId, date, checked) => {
		setApprovedCancelDates((current) => {
			const selected = new Set(current[applicationId] || []);
			if (checked) selected.add(date);
			else selected.delete(date);
			return {
				...current,
				[applicationId]: Array.from(selected)
			};
		});
	};
	const selectAllApprovedDates = (application, checked) => {
		setApprovedCancelDates((current) => ({
			...current,
			[application.id]: checked ? application.rows.map((row) => row.date) : []
		}));
	};
	const cancelApprovedSelection = async (application, all = false) => {
		const dates = all ? application.rows.map((row) => row.date) : approvedCancelDates[application.id] || [];
		if (!dates.length) return setNotice({
			severity: "warning",
			text: "Select at least one approved date to cancel."
		});
		const scopeText = all || dates.length === application.rows.length ? "the whole approved leave" : `${dates.length} selected approved date(s)`;
		if (!window.confirm(`Cancel ${scopeText} for ${application.anchor.name}? Approved duties and linked replacement effects will be restored.`)) return;
		await cancelLeaveGroup({
			leave: application.anchor,
			dates,
			scope: "dates"
		});
		setApprovedCancelDates((current) => ({
			...current,
			[application.id]: []
		}));
	};
	const pendingApplications = (0, import_react.useMemo)(() => {
		const pendingIds = new Set(pending.map((leave) => leave.id));
		return leaveApplications.map((application) => {
			const rows = application.rows.filter((row) => pendingIds.has(row.id));
			return {
				...application,
				rows
			};
		}).filter((application) => application.rows.length).map((application) => ({
			...application,
			anchor: application.rows[0],
			finalStatus: application.rows[0].finalStatus,
			startDate: application.rows[0].date,
			endDate: application.rows[application.rows.length - 1].date,
			dayCount: application.rows.length,
			canSICAct: application.rows.some((row) => row.canSICAct),
			canFinalAct: application.rows.some((row) => row.canFinalAct),
			canCancel: application.rows.some((row) => row.canCancel),
			isOwner: application.rows.some((row) => row.isOwner)
		}));
	}, [leaveApplications, pending]);
	const compactApprovalProgress = (application) => {
		const row = application.anchor || application.rows?.[0] || {};
		if (row.approvalMode === "Organization") {
			const chain = row.approvalChain || [];
			const approved = chain.filter((step) => step.status === "Approved").length;
			return row.finalStatus === "Approved" ? `${chain.length || approved}/${chain.length || approved} approved` : `${approved}/${chain.length} approved · ${row.currentApproverLevel ? `Awaiting ${row.currentApproverLevel}` : row.organizationApprovalStatus || "In progress"}`;
		}
		const sicDone = application.rows.every((item) => item.sicApprovalStatus === "Forwarded" || item.deptApprovalStatus === "Approved");
		return application.rows.every((item) => item.deptApprovalStatus === "Approved" || item.finalStatus === "Approved") ? "2/2 approved" : sicDone ? "1/2 approved · Awaiting final authority" : "0/2 approved · Awaiting SIC";
	};
	const toggleApplicationSelection = (application, checked) => {
		const ids = application.rows.filter((row) => row.canSICAct || row.canFinalAct).map((row) => row.id);
		setSelectedWorkflowIds((current) => checked ? Array.from(/* @__PURE__ */ new Set([...current, ...ids])) : current.filter((id) => !ids.includes(id)));
	};
	const toggleWorkflowSelection = (leaveId, checked) => {
		setSelectedWorkflowIds((current) => checked ? Array.from(/* @__PURE__ */ new Set([...current, leaveId])) : current.filter((item) => item !== leaveId));
	};
	const toggleAllPendingSelection = (checked) => {
		if (!checked) {
			setSelectedWorkflowIds([]);
			return;
		}
		setSelectedWorkflowIds(pending.filter((leave) => leave.canSICAct || leave.canFinalAct).map((leave) => leave.id));
	};
	const toggleCalendarDate = (date, checked) => {
		const ids = visibleCalendarLeaves.filter((leave) => leave.date === date).map((leave) => leave.id);
		setSelectedWorkflowIds((current) => checked ? Array.from(/* @__PURE__ */ new Set([...current, ...ids])) : current.filter((id) => !ids.includes(id)));
	};
	const toggleAllCalendarSelection = (checked) => {
		const ids = visibleCalendarLeaves.map((leave) => leave.id);
		setSelectedWorkflowIds((current) => checked ? Array.from(/* @__PURE__ */ new Set([...current, ...ids])) : current.filter((id) => !ids.includes(id)));
	};
	const calendarEmployeeLeaveIds = (employeeId) => visibleCalendarLeaves.filter((leave) => String(leave.employeeId) === String(employeeId)).map((leave) => leave.id);
	const toggleCalendarEmployee = (employeeId, checked) => {
		const ids = calendarEmployeeLeaveIds(employeeId);
		setSelectedWorkflowIds((current) => checked ? Array.from(/* @__PURE__ */ new Set([...current, ...ids])) : current.filter((id) => !ids.includes(id)));
	};
	const sicForwardBulk = () => {
		if (!selectedSicLeaves.length) return setNotice({
			severity: "warning",
			text: "Select one or more SIC-pending leaves first."
		});
		return openApproveDialog("sic", selectedSicLeaves);
	};
	const sicRejectBulk = () => {
		if (!selectedSicLeaves.length) return setNotice({
			severity: "warning",
			text: "Select one or more SIC-pending leaves first."
		});
		return openRejectDialog("sic", selectedSicLeaves);
	};
	const finalApproveBulk = () => {
		if (!selectedFinalLeaves.length) return setNotice({
			severity: "warning",
			text: "Select one or more forwarded leaves first."
		});
		return openApproveDialog("dic", selectedFinalLeaves);
	};
	const finalRejectBulk = () => {
		if (!selectedFinalLeaves.length) return setNotice({
			severity: "warning",
			text: "Select one or more forwarded leaves first."
		});
		return openRejectDialog("dic", selectedFinalLeaves);
	};
	const sicForwardOne = (leave) => openApproveDialog("sic", [leave]);
	const finalApproveOne = (leave) => openApproveDialog("dic", [leave]);
	const sicRejectOne = (leave) => openRejectDialog("sic", [leave]);
	const finalRejectOne = (leave) => openRejectDialog("dic", [leave]);
	const refreshCompleted = async () => {
		if (completedFrom && completedTo && completedTo < completedFrom) return setNotice({
			severity: "warning",
			text: "Completed Leave end date cannot be before the start date."
		});
		setWorking(true);
		try {
			await loadLeaves();
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Completed Leave could not be loaded."
			});
		} finally {
			setWorking(false);
		}
	};
	const rosterWorkflowCalendar = () => {
		const hasSicActions = visibleCalendarLeaves.some((leave) => leave.canSICAct);
		const hasFinalActions = visibleCalendarLeaves.some((leave) => leave.canFinalAct);
		const selectedVisibleCount = visibleCalendarLeaves.filter((leave) => selectedWorkflowIds.includes(leave.id)).length;
		const allVisibleSelected = visibleCalendarLeaves.length > 0 && selectedVisibleCount === visibleCalendarLeaves.length;
		const leaveByEmployeeDate = new Map(visibleCalendarOverlayLeaves.map((leave) => [`${leave.employeeId}:${leave.date}`, leave]));
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				display: "grid",
				gap: 1.1
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						gap: 1,
						flexWrap: "wrap"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: .7,
							useFlexGap: true,
							flexWrap: "wrap",
							alignItems: "center",
							children: [
								embeddedApproval ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										color: "#0F172A",
										fontSize: 11.5,
										fontWeight: 900
									},
									children: [
										embeddedScopeLeaves[0]?.name || initialEmployeeId,
										" · continuous leave from ",
										(0, import_dayjs_min.default)(effectiveApprovalFrom).format("DD MMM YYYY"),
										" to ",
										(0, import_dayjs_min.default)(effectiveApprovalTo).format("DD MMM YYYY")
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										size: "small",
										type: "date",
										label: "From",
										value: effectiveApprovalFrom,
										onChange: (event) => {
											const value = event.target.value;
											setApprovalFrom(value);
											if (effectiveApprovalTo < value) setApprovalTo(value);
										},
										InputLabelProps: { shrink: true },
										inputProps: { max: effectiveApprovalTo || void 0 },
										sx: { width: 145 }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										size: "small",
										type: "date",
										label: "To",
										value: effectiveApprovalTo,
										onChange: (event) => {
											const value = event.target.value;
											setApprovalTo(value);
											if (value < effectiveApprovalFrom) setApprovalFrom(value);
										},
										InputLabelProps: { shrink: true },
										inputProps: { min: effectiveApprovalFrom || void 0 },
										sx: { width: 145 }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "text",
										onClick: () => {
											setApprovalFrom("");
											setApprovalTo("");
										},
										children: "Pending dates"
									})
								] }),
								!embeddedApproval && role.canViewAll && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormControl, {
									size: "small",
									sx: { minWidth: 190 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputLabel, { children: "Department" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: approvalDepartment,
										label: "Department",
										onChange: (event) => setApprovalDepartment(event.target.value),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "",
											children: "All departments"
										}), approvalDepartments.map((department) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: department,
											children: department
										}, department))]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
									sx: {
										ml: .25,
										mr: 0
									},
									control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										size: "small",
										checked: allVisibleSelected,
										indeterminate: selectedVisibleCount > 0 && !allVisibleSelected,
										disabled: !visibleCalendarLeaves.length,
										onChange: (event) => toggleAllCalendarSelection(event.target.checked)
									}),
									label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											fontSize: 10.8,
											fontWeight: 900
										},
										children: [
											"Select all leaves (",
											visibleCalendarLeaves.length,
											")"
										]
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								color: "#64748B",
								fontSize: 10.8,
								fontWeight: 750,
								display: role.canViewAll ? "none" : "block"
							},
							children: [role.isSIC && !role.isAdmin && !role.isDeptIC ? `${role.groupName || "Your shift"} · complete crew view` : "All shift groups · complete crew view", ". Tick only highlighted leave cells."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: .7,
							useFlexGap: true,
							flexWrap: "wrap",
							children: [hasSicActions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "small",
								variant: "contained",
								disabled: !selectedSicLeaves.length,
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 13 }),
								onClick: sicForwardBulk,
								children: [
									"Approve & Forward (",
									selectedSicLeaves.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "small",
								color: "error",
								variant: "outlined",
								disabled: !selectedSicLeaves.length,
								onClick: sicRejectBulk,
								children: [
									"Reject (",
									selectedSicLeaves.length,
									")"
								]
							})] }), hasFinalActions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "small",
								color: "success",
								variant: "contained",
								disabled: !selectedFinalLeaves.length,
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 13 }),
								onClick: finalApproveBulk,
								children: [
									"Approve Current Stage (",
									selectedFinalLeaves.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "small",
								color: "error",
								variant: "outlined",
								disabled: !selectedFinalLeaves.length,
								onClick: finalRejectBulk,
								children: [
									"Reject (",
									selectedFinalLeaves.length,
									")"
								]
							})] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 1.2,
						flexWrap: "wrap",
						px: 1,
						py: .65,
						borderRadius: 1.5,
						border: "1px solid #BFDBFE",
						background: "#F8FBFF"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							alignItems: "center",
							spacing: .25,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								size: "small",
								disabled: true,
								sx: {
									p: 0,
									"& .MuiSvgIcon-root": { fontSize: 15 }
								}
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 10,
									color: "#475569"
								},
								children: "Tick a leave cell, date heading, or employee checkbox to select visible leave for approval/rejection."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							alignItems: "center",
							spacing: .45,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									width: 17,
									height: 17,
									borderRadius: .7,
									display: "grid",
									placeItems: "center",
									color: "#FFF",
									background: "#D97706",
									fontSize: 8,
									fontWeight: 950
								},
								children: "R"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 10,
									color: "#475569"
								},
								children: "Amber R = replacement required; grey R = not required. DIC may change SIC's choice."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							alignItems: "center",
							spacing: .4,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, {
								size: 15,
								color: "#15803D",
								strokeWidth: 3
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 10,
									color: "#475569"
								},
								children: "Green tick = leave finally approved."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							alignItems: "center",
							spacing: .4,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									width: 17,
									height: 17,
									borderRadius: .7,
									display: "grid",
									placeItems: "center",
									background: "#E9D5FF",
									border: "1px solid #A855F7",
									color: "#6B21A8",
									fontSize: 8,
									fontWeight: 950
								},
								children: "H"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 10,
									color: "#475569"
								},
								children: "Purple block = non-shift holiday; purple H = shift holiday with duty continuing."
							})]
						})
					]
				}),
				approvalCalendarError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
					severity: "error",
					children: approvalCalendarError
				}),
				approvalCalendarLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						minHeight: 220,
						display: "grid",
						placeItems: "center"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 28 })
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
					sx: {
						maxHeight: "min(68vh, 700px)",
						border: "1px solid #CBD5E1",
						borderRadius: 2,
						background: "#FFFFFF"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						size: "small",
						stickyHeader: true,
						sx: {
							minWidth: Math.max(900, 170 + approvalDates.length * 92),
							tableLayout: "fixed"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: {
								width: 170,
								position: "sticky",
								left: 0,
								zIndex: 5,
								py: .4,
								background: "#EAF2FF",
								color: "#0057B7",
								fontSize: 10.5,
								fontWeight: 950
							},
							children: "Employee"
						}), approvalDates.map((date) => {
							const ids = visibleCalendarLeaves.filter((leave) => leave.date === date).map((leave) => leave.id);
							const selectedCount = ids.filter((id) => selectedWorkflowIds.includes(id)).length;
							const holidayName = approvalHolidayMap[date];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								title: holidayName || void 0,
								align: "center",
								sx: {
									width: 92,
									p: .25,
									background: holidayName ? "#F3E8FF" : "#EAF2FF",
									borderBottom: holidayName ? "3px solid #A855F7" : void 0
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									justifyContent: "center",
									alignItems: "center",
									spacing: 0,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										size: "small",
										disabled: !ids.length,
										checked: ids.length > 0 && selectedCount === ids.length,
										indeterminate: selectedCount > 0 && selectedCount < ids.length,
										onChange: (event) => toggleCalendarDate(date, event.target.checked),
										sx: { p: .2 }
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 9.5,
											fontWeight: 950,
											color: holidayName ? "#6B21A8" : void 0
										},
										children: (0, import_dayjs_min.default)(date).format("DD MMM")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											color: holidayName ? "#7E22CE" : "#64748B",
											fontSize: 8
										},
										children: [(0, import_dayjs_min.default)(date).format("ddd"), holidayName ? " · Holiday" : ""]
									})] })]
								})
							}, date);
						})] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [visibleApprovalRoster.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							colSpan: approvalDates.length + 1,
							sx: {
								position: "sticky",
								left: 0,
								zIndex: 2,
								py: .3,
								px: 1,
								background: "#EAF8F3",
								color: "#03624C",
								fontSize: 10.5,
								fontWeight: 950
							},
							children: group.groupName
						}) }, `${group.groupName}-heading`), (group.employees || []).map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							sx: { height: 31 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								sx: {
									position: "sticky",
									left: 0,
									zIndex: 2,
									py: .25,
									px: .7,
									background: person.IsSIC ? "#ECFDF5" : "#FFFFFF",
									borderRight: "1px solid #CBD5E1"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									alignItems: "center",
									spacing: .25,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											size: "small",
											disabled: !calendarEmployeeLeaveIds(person.employeeId).length,
											checked: calendarEmployeeLeaveIds(person.employeeId).length > 0 && calendarEmployeeLeaveIds(person.employeeId).every((id) => selectedWorkflowIds.includes(id)),
											indeterminate: calendarEmployeeLeaveIds(person.employeeId).some((id) => selectedWorkflowIds.includes(id)) && !calendarEmployeeLeaveIds(person.employeeId).every((id) => selectedWorkflowIds.includes(id)),
											onChange: (event) => toggleCalendarEmployee(person.employeeId, event.target.checked),
											inputProps: { "aria-label": `Select all visible leave for ${person.name || person.employeeId}` },
											sx: {
												p: 0,
												mr: .15,
												"& .MuiSvgIcon-root": { fontSize: 14 }
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: { minWidth: 0 },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												noWrap: true,
												title: person.name,
												sx: {
													fontSize: 9.7,
													fontWeight: 950
												},
												children: person.name || person.employeeId
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												noWrap: true,
												sx: {
													color: "#64748B",
													fontSize: 7.8
												},
												children: person.designation || "-"
											})]
										}),
										person.IsSIC && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											label: "SIC",
											size: "small",
											sx: {
												height: 15,
												fontSize: 7.5,
												fontWeight: 950,
												background: "#D1FAE5",
												color: "#03624C"
											}
										})
									]
								})
							}), approvalDates.map((date) => {
								const duty = person.duties?.[date] || { shift: "-" };
								const palette = compactDutyStyle(duty, person.employeeType);
								const isHoliday = Boolean(duty.isHoliday);
								const isNonShiftHoliday = isHoliday && person.employeeType === "Non-shift";
								const leave = leaveByEmployeeDate.get(`${person.employeeId}:${date}`);
								const actionable = Boolean(leave?.canSICAct || leave?.canFinalAct);
								const selected = actionable && selectedWorkflowIds.includes(leave.id);
								const sicForwarded = leave?.sicApprovalStatus === "Forwarded" || duty.leaveStatus === "Forwarded by SIC";
								const finallyApproved = leave?.finalStatus === "Approved" || leave?.deptApprovalStatus === "Approved" || duty.leaveStatus === "Approved";
								const decisions = leave?.replacementDecisionHistory || [];
								const sicDecision = decisions.find((entry) => entry.stage === "SIC");
								const dicDecision = decisions.find((entry) => entry.stage === "DIC");
								const rejection = (leave?.rejectionHistory || []).slice(-1)[0];
								const replacementStage = leave?.canSICAct ? "sic" : "dic";
								const replacementChecked = actionable ? replacementChoice(leave, replacementStage) : false;
								const timeline = leave ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: { p: .35 },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 11,
												fontWeight: 950
											},
											children: [
												leave.name,
												" · ",
												stationLeaveLabel(leave)
											]
										}),
										leave.urgencyTag && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												mt: .2,
												fontSize: 10,
												color: leave.urgencyTag === "Emergency" ? "#EF4444" : leave.urgencyTag === "Urgent" ? "#F59E0B" : "#10B981",
												fontWeight: 900
											},
											children: ["Urgency: ", leave.urgencyTag]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												mt: .45,
												fontSize: 10
											},
											children: ["Applied: ", leave.createdOn ? (0, import_dayjs_min.default)(leave.createdOn).format("DD MMM YYYY, HH:mm") : "Time not recorded"]
										}),
										leave.approvalMode === "Organization" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: { fontSize: 10 },
											children: [
												"Hierarchy: ",
												(leave.approvalChain || []).map((step) => `${step.level}: ${step.status}`).join(" → "),
												" · ",
												leave.approvalProgress
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 10,
												display: leave.approvalMode === "Organization" ? "none" : "block"
											},
											children: [
												"SIC: ",
												sicForwarded ? "Approved & Forwarded" : leave.sicApprovalStatus || "Pending",
												sicDecision?.decidedOn ? ` · ${(0, import_dayjs_min.default)(sicDecision.decidedOn).format("DD MMM YYYY, HH:mm")}` : ""
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 10,
												display: leave.approvalMode === "Organization" ? "none" : "block"
											},
											children: [
												"DIC: ",
												leave.deptApprovalStatus || "Pending",
												dicDecision?.decidedOn ? ` · ${(0, import_dayjs_min.default)(dicDecision.decidedOn).format("DD MMM YYYY, HH:mm")}` : ""
											]
										}),
										rejection && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												mt: .35,
												color: "#FCA5A5",
												fontSize: 10
											},
											children: [
												"Rejected by ",
												rejection.rejectedByRole || rejection.stage,
												": ",
												rejection.comment || "No comment",
												rejection.rejectedOn ? ` · ${(0, import_dayjs_min.default)(rejection.rejectedOn).format("DD MMM YYYY, HH:mm")}` : ""
											]
										})
									]
								}) : "";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
									align: "center",
									sx: { p: .2 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
										title: timeline,
										arrow: true,
										placement: "top",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												position: "relative",
												minHeight: 27,
												px: .18,
												py: .18,
												borderRadius: 1,
												display: "flex",
												alignItems: "center",
												justifyContent: "center",
												gap: .05,
												backgroundColor: selected ? "#DBEAFE" : palette.bg,
												backgroundImage: isHoliday && !isNonShiftHoliday ? "linear-gradient(90deg,#A855F7 0 3px,transparent 3px)" : "none",
												color: palette.color,
												border: `1px solid ${actionable ? selected ? "#0057B7" : "#EF4444" : isHoliday ? "#A855F7" : palette.border}`
											},
											children: [
												isHoliday && !isNonShiftHoliday && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
													title: `${duty.holidayName || "Holiday"} · shift duty continues`,
													arrow: true,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
														sx: {
															position: "absolute",
															top: 1,
															right: 1,
															width: 12,
															height: 12,
															borderRadius: "50%",
															display: "grid",
															placeItems: "center",
															background: "#9333EA",
															color: "#FFF",
															fontSize: 6.5,
															fontWeight: 950
														},
														children: "H"
													})
												}),
												actionable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
													size: "small",
													checked: Boolean(selected),
													onChange: (event) => toggleWorkflowSelection(leave.id, event.target.checked),
													sx: {
														p: 0,
														color: "#DC2626",
														"&.Mui-checked": { color: "#0057B7" },
														"& .MuiSvgIcon-root": { fontSize: 14 }
													}
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
													sx: {
														minWidth: 0,
														flex: 1
													},
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															sx: {
																fontSize: 8.6,
																lineHeight: 1.05,
																fontWeight: 950
															},
															children: isNonShiftHoliday ? "Holiday" : duty.shift || "-"
														}),
														isNonShiftHoliday && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															noWrap: true,
															title: duty.holidayName,
															sx: {
																maxWidth: 62,
																mx: "auto",
																fontSize: 6.5,
																lineHeight: 1.05,
																fontWeight: 800
															},
															children: duty.holidayName
														}),
														duty.leaveStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
															noWrap: true,
															sx: {
																maxWidth: 72,
																mx: "auto",
																fontSize: 6.5,
																lineHeight: 1.05,
																fontWeight: 900
															},
															children: [
																stationLeaveLabel(duty),
																" · ",
																sicForwarded ? "Approved & Forwarded" : duty.leaveStatus
															]
														})
													]
												}),
												finallyApproved && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
													title: "Leave finally approved",
													arrow: true,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, {
														size: 15,
														color: "#15803D",
														strokeWidth: 3,
														"aria-label": "Leave finally approved"
													})
												}),
												leave?.replacementAssigned ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReplacementFlag, {
													required: true,
													assigned: true,
													title: `Replacement assigned: ${leave.replacementEmployee?.name || leave.replacementEmployee?.employeeId || "Employee"}`
												}) : actionable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
													title: `Replacement required: ${replacementChecked ? "Yes" : "No"}`,
													arrow: true,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
														component: "button",
														type: "button",
														"aria-label": "Toggle replacement required",
														"aria-pressed": replacementChecked,
														onClick: (event) => {
															event.stopPropagation();
															setReplacementChoice(leave, replacementStage, !replacementChecked);
														},
														sx: {
															width: 17,
															minWidth: 17,
															height: 17,
															p: 0,
															borderRadius: .7,
															border: `1px solid ${replacementChecked ? "#D97706" : "#94A3B8"}`,
															color: replacementChecked ? "#FFFFFF" : "#64748B",
															background: replacementChecked ? "#D97706" : "#FFFFFF",
															fontSize: 8,
															fontWeight: 950,
															cursor: "pointer",
															animation: replacementChecked ? "replacementPulse 1.05s ease-in-out infinite" : "none",
															"@keyframes replacementPulse": {
																"0%,100%": { opacity: 1 },
																"50%": { opacity: .4 }
															}
														},
														children: "R"
													})
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReplacementFlag, {
													required: leave?.replacementRequired,
													assigned: leave?.replacementAssigned
												})
											]
										})
									}), leave && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveTracking, {
										leave,
										onCancel: cancelLeave,
										onCancelGroup: cancelLeaveGroup,
										groupRows: groupRowsForLeave(leave),
										busy: working
									})]
								}, `${person.employeeId}-${date}`);
							})]
						}, `${group.groupName}-${person.employeeId}`))] }, group.groupName)), !visibleApprovalRoster.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							colSpan: Math.max(2, approvalDates.length + 1),
							align: "center",
							sx: {
								py: 5,
								color: "#64748B"
							},
							children: "No employee is available in this authorized scope and period."
						}) })] })]
					})
				})
			]
		});
	};
	const workflowTable = (items, completedTable = false) => {
		const selectionEnabled = !completedTable;
		const selectableItems = items.filter((leave) => leave.canSICAct || leave.canFinalAct);
		const hasSicActions = items.some((leave) => leave.canSICAct);
		const hasFinalActions = items.some((leave) => leave.canFinalAct);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				display: "grid",
				gap: 1.2
			},
			children: [!completedTable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: 1.5,
					flexWrap: "wrap"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 12.5,
						color: "#64748B",
						fontWeight: 700
					},
					children: "Select multiple rows to approve and forward, or to finalize them in one step."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
					direction: "row",
					spacing: 1,
					sx: { flexWrap: "wrap" },
					children: (hasSicActions || hasFinalActions) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [hasSicActions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "small",
						variant: "contained",
						disabled: !selectedSicLeaves.length,
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 14 }),
						onClick: sicForwardBulk,
						children: [
							"Approve & Forward Selected (",
							selectedSicLeaves.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "small",
						color: "error",
						variant: "outlined",
						disabled: !selectedSicLeaves.length,
						onClick: sicRejectBulk,
						children: "Reject Selected"
					})] }), hasFinalActions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "small",
						color: "success",
						variant: "contained",
						disabled: !selectedFinalLeaves.length,
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 14 }),
						onClick: finalApproveBulk,
						children: [
							"Approve Current Stage (",
							selectedFinalLeaves.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "small",
						color: "error",
						variant: "outlined",
						disabled: !selectedFinalLeaves.length,
						onClick: finalRejectBulk,
						children: "Reject Selected"
					})] })] })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
				sx: {
					maxHeight: completedTable ? 360 : 480,
					border: "1px solid #E2E8F0",
					borderRadius: 2
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					size: "small",
					stickyHeader: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						selectionEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							padding: "checkbox",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								checked: selectableItems.length > 0 && selectableItems.every((leave) => selectedWorkflowIds.includes(leave.id)),
								indeterminate: selectableItems.some((leave) => selectedWorkflowIds.includes(leave.id)) && !selectableItems.every((leave) => selectedWorkflowIds.includes(leave.id)),
								onChange: (event) => toggleAllPendingSelection(event.target.checked)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Employee" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Date" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Group" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Duty Type" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Other persons on leave" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Leave" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "First Approver" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Subsequent / Final Approval" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Replacement" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Final Status" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							align: "right",
							children: "Action"
						})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [items.map((leave) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						id: `leave-workflow-${leave.leaveGroupId || leave.id}`,
						hover: true,
						sx: leave.leaveGroupId === notificationLeaveRef || leave.id === notificationLeaveRef ? {
							background: "#FFF7D6",
							outline: "2px solid #F59E0B",
							outlineOffset: -2
						} : void 0,
						children: [
							selectionEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								padding: "checkbox",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									disabled: !leave.canSICAct && !leave.canFinalAct,
									checked: selectedWorkflowIds.includes(leave.id),
									onChange: (event) => toggleWorkflowSelection(leave.id, event.target.checked)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 12.5,
									fontWeight: 850
								},
								children: leave.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 10.5,
									color: "#64748B"
								},
								children: leave.employeeId
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								sx: { whiteSpace: "nowrap" },
								children: (0, import_dayjs_min.default)(leave.date).format("DD MMM YYYY")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: leave.groupName }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
								sx: { whiteSpace: "nowrap" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12,
										fontWeight: 800,
										color: "#0F172A"
									},
									children: leave.dutyType || leave.assignedDuty || "-"
								}), leave.assignedDuty && leave.dutyType && leave.assignedDuty !== leave.dutyType && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 10.5,
										color: "#64748B"
									},
									children: leave.assignedDuty
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								sx: { minWidth: 170 },
								children: leave.othersOnLeave?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
									direction: "row",
									spacing: .5,
									useFlexGap: true,
									flexWrap: "wrap",
									children: leave.othersOnLeave.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										label: `${person.name || person.employeeId}${person.employeeId ? ` (${person.employeeId})` : ""}`,
										size: "small",
										sx: {
											height: 23,
											color: "#B91C1C",
											background: "#FFF1F2",
											border: "1px solid #FECDD3",
											fontWeight: 800,
											fontSize: 10.5
										}
									}, `${leave.id}-${person.employeeId}`))
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										color: "#94A3B8",
										fontSize: 11
									},
									children: "None"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								sx: { fontWeight: 800 },
								children: leave.stationLeaveOnly ? "Station Leave" : `${leave.leaveType || "-"}${leave.stationLeave ? " + Station Leave" : ""}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								spacing: .2,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: leave.approvalMode === "Organization" ? (leave.approvalChain || [])[0]?.status || "Pending" : leave.sicApprovalStatus }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 9,
											color: "#64748B"
										},
										children: leave.approvalMode === "Organization" ? (leave.approvalChain || [])[0]?.level || "Reporting Officer" : "Group SIC / Reporting Officer"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 9.5,
											lineHeight: 1.2,
											color: "#334155",
											fontWeight: 750
										},
										children: (leave.firstApproverNames || (leave.approvalChain || [])[0]?.names || []).join(", ") || "Approver not configured"
									})
								]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								spacing: .2,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: leave.approvalMode === "Organization" ? leave.finalStatus === "Approved" ? "Approved" : leave.organizationApprovalStatus || "Pending" : leave.deptApprovalStatus }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 9,
											color: "#64748B"
										},
										children: leave.approvalMode === "Organization" ? leave.currentApproverLevel ? `Awaiting ${leave.currentApproverLevel}` : `Hierarchy ${leave.approvalProgress || ""}` : "Final approving authority"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 9.5,
											lineHeight: 1.2,
											color: "#334155",
											fontWeight: 750
										},
										children: (leave.finalApproverNames || []).join(", ") || (leave.currentApproverNames || []).join(", ") || "Final approver not configured"
									})
								]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
								sx: { minWidth: 190 },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										spacing: .8,
										alignItems: "center",
										sx: { mb: .35 },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReplacementFlag, {
											required: leave.replacementRequired || leave.sicReplacementRequired || leave.canSICAct && replacementChoice(leave, "sic") || leave.canFinalAct && replacementChoice(leave, "dic"),
											assigned: leave.replacementAssigned,
											title: leave.replacementAssigned ? `Replacement assigned: ${leave.replacementEmployee?.name || leave.replacementEmployee?.employeeId || "Employee"}` : "Replacement required; assignment is pending"
										}), leave.replacementAssigned && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 10.5,
												color: "#15803D",
												fontWeight: 850
											},
											children: leave.replacementEmployee?.name || leave.replacementEmployee?.employeeId
										})]
									}),
									leave.approvalMode === "Organization" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 10.5,
											color: "#64748B"
										},
										children: "Not applicable for non-shift workflow"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [leave.canSICAct && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										alignItems: "center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											size: "small",
											checked: replacementChoice(leave, "sic"),
											onChange: (event) => setReplacementChoice(leave, "sic", event.target.checked)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 11.5,
												fontWeight: 750
											},
											children: "Replacement required"
										})]
									}), leave.canFinalAct && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											fontSize: 10.5,
											color: "#64748B"
										},
										children: ["SIC decision: ", leave.sicReplacementRequired ? "Required" : "Not required"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										alignItems: "center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											size: "small",
											checked: replacementChoice(leave, "dic"),
											onChange: (event) => setReplacementChoice(leave, "dic", event.target.checked)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 11.5,
												fontWeight: 750
											},
											children: "DIC final decision"
										})]
									})] })] }),
									leave.approvalMode !== "Organization" && !leave.canSICAct && !leave.canFinalAct && (completedTable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										spacing: .2,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 10.5,
												color: "#64748B"
											},
											children: ["SIC: ", leave.sicReplacementRequired ? "Required" : "Not required"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 11,
												color: leave.replacementRequired ? "#B45309" : "#64748B",
												fontWeight: 800
											},
											children: ["DIC final: ", leave.replacementRequired ? "Required" : "Not required"]
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 11,
											color: leave.replacementRequired ? "#B45309" : "#64748B",
											fontWeight: 700
										},
										children: leave.replacementRequired ? "Required" : "Not required"
									}))
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: leave.finalStatus }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: { minWidth: 280 },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: .7,
									justifyContent: "flex-end",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveTracking, {
											leave,
											onCancel: cancelLeave,
											onCancelGroup: cancelLeaveGroup,
											groupRows: groupRowsForLeave(leave),
											busy: working
										}),
										leave.canCancel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											disabled: working,
											size: "small",
											color: "warning",
											variant: "outlined",
											onClick: () => cancelLeave(leave),
											children: "Cancel leave"
										}),
										completedTable && leave.isSIC && leave.finalStatus === "Approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: "outlined",
											startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 14 }),
											onClick: () => {
												const params = new URLSearchParams({
													action: "assign-sic",
													leaveId: String(leave.id),
													date: leave.date || ""
												});
												window.location.assign(`/crew/replacement?${params.toString()}`);
											},
											children: "Assign acting SIC"
										}),
										leave.canSICAct && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: "contained",
											startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 14 }),
											onClick: () => sicForward(leave),
											children: leave.approvalMode === "Organization" ? "Approve as Reporting Officer" : "Approve & Forward"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											color: "error",
											variant: "outlined",
											onClick: () => sicReject(leave),
											children: "Reject"
										})] }),
										leave.canFinalAct && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											color: "success",
											variant: "contained",
											startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 14 }),
											onClick: () => finalApprove(leave),
											children: leave.approvalMode === "Organization" && Number(leave.currentApprovalIndex) < (leave.approvalChain || []).length - 1 ? "Approve & Forward" : "Final approve"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											color: "error",
											variant: "outlined",
											onClick: () => finalReject(leave),
											children: "Reject"
										})] }),
										leave.canDeleteMaster && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											color: "error",
											variant: "contained",
											onClick: () => deleteMaster(leave),
											children: "Delete master"
										}),
										!leave.canCancel && !leave.canDeleteMaster && !leave.isOwner && !leave.canSICAct && !leave.canFinalAct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 11,
												color: "#94A3B8"
											},
											children: "Awaiting action"
										})
									]
								})
							})
						]
					}, leave.id)), !items.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						colSpan: completedTable ? 11 : 12,
						align: "center",
						sx: {
							py: 4,
							color: "#94A3B8"
						},
						children: "No records"
					}) })] })]
				})
			})]
		});
	};
	const workflowApplicationsTable = () => {
		const hasSicActions = pendingApplications.some((app) => app.canSICAct);
		const hasFinalActions = pendingApplications.some((app) => app.canFinalAct);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				display: "grid",
				gap: 1.2
			},
			children: [!embeddedApproval && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: 1.5,
					flexWrap: "wrap"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 12.5,
						color: "#64748B",
						fontWeight: 700
					},
					children: "Each row is one continuous application. Expand a row for day-wise approval."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
					direction: "row",
					spacing: 1,
					sx: { flexWrap: "wrap" },
					children: (hasSicActions || hasFinalActions) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [hasSicActions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "small",
						variant: "contained",
						disabled: !selectedSicLeaves.length,
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 14 }),
						onClick: sicForwardBulk,
						children: [
							"Approve & Forward Selected (",
							selectedSicLeaves.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "small",
						color: "error",
						variant: "outlined",
						disabled: !selectedSicLeaves.length,
						onClick: sicRejectBulk,
						children: "Reject Selected"
					})] }), hasFinalActions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "small",
						color: "success",
						variant: "contained",
						disabled: !selectedFinalLeaves.length,
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 14 }),
						onClick: finalApproveBulk,
						children: [
							"Approve Current Stage (",
							selectedFinalLeaves.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "small",
						color: "error",
						variant: "outlined",
						disabled: !selectedFinalLeaves.length,
						onClick: finalRejectBulk,
						children: "Reject Selected"
					})] })] })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
				sx: {
					maxHeight: 520,
					border: "1px solid #E2E8F0",
					borderRadius: 2
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					size: "small",
					stickyHeader: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { padding: "checkbox" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { fontWeight: 900 },
							children: "Employee"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { fontWeight: 900 },
							children: "Application dates"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { fontWeight: 900 },
							children: "Days"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { fontWeight: 900 },
							children: "Group"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { fontWeight: 900 },
							children: "Leave"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { fontWeight: 900 },
							children: "Urgency"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { fontWeight: 900 },
							children: "Other persons on leave"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { fontWeight: 900 },
							children: "Approval progress"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { fontWeight: 900 },
							children: "Final Status"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							align: "right",
							sx: {
								fontWeight: 900,
								minWidth: 150
							},
							children: "Action"
						})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [pendingApplications.map((application) => {
						const expanded = expandedWorkflowApp === application.id;
						const actionable = application.canSICAct || application.canFinalAct;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							id: `leave-workflow-${application.leaveGroupId || application.anchor.id}`,
							hover: true,
							sx: application.leaveGroupId && application.leaveGroupId === notificationLeaveRef || application.anchor.id === notificationLeaveRef ? {
								background: "#FFF7D6",
								outline: "2px solid #F59E0B",
								outlineOffset: -2
							} : void 0,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									padding: "checkbox",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										alignItems: "center",
										spacing: .1,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											size: "small",
											disabled: !actionable,
											checked: actionable && application.rows.filter((row) => row.canSICAct || row.canFinalAct).every((row) => selectedWorkflowIds.includes(row.id)),
											indeterminate: application.rows.some((row) => selectedWorkflowIds.includes(row.id)) && !application.rows.filter((row) => row.canSICAct || row.canFinalAct).every((row) => selectedWorkflowIds.includes(row.id)),
											onChange: (event) => toggleApplicationSelection(application, event.target.checked),
											inputProps: { "aria-label": `Select all actionable dates for ${application.name}` }
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
											title: actionable ? expanded ? "Collapse dates" : "Approve separate dates" : "No action available",
											arrow: true,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												disabled: !actionable,
												onClick: () => setExpandedWorkflowApp((current) => current === application.id ? "" : application.id),
												sx: {
													minWidth: 0,
													p: .4,
													color: "#0057B7",
													fontWeight: 950
												},
												"aria-label": expanded ? "Collapse application" : "Expand application",
												children: expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 16 })
											}) })
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12.5,
										fontWeight: 850
									},
									children: application.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 10.5,
										color: "#64748B"
									},
									children: application.employeeId
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { whiteSpace: "nowrap" },
									children: application.dayCount > 1 ? `${(0, import_dayjs_min.default)(application.startDate).format("DD MMM YYYY")} → ${(0, import_dayjs_min.default)(application.endDate).format("DD MMM YYYY")}` : (0, import_dayjs_min.default)(application.startDate).format("DD MMM YYYY")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: application.dayCount,
									sx: { fontWeight: 900 }
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: application.groupName }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 800 },
									children: application.stationLeaveOnly ? "Station Leave" : `${application.leaveType || "-"}${application.stationLeave ? " + Station Leave" : ""}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UrgencyChip, { value: application.urgencyTag || application.anchor?.urgencyTag }) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { minWidth: 150 },
									children: application.othersOnLeave.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 10.5,
											color: "#B45309",
											fontWeight: 800
										},
										children: application.othersOnLeave.join(", ")
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											color: "#94A3B8",
											fontSize: 11
										},
										children: "None"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									variant: "outlined",
									label: compactApprovalProgress(application),
									sx: {
										maxWidth: 220,
										fontWeight: 850,
										color: "#334155",
										background: "#F8FAFC"
									}
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: application.finalStatus }) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "right",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										spacing: .7,
										justifyContent: "flex-end",
										children: [
											application.canSICAct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "contained",
												onClick: () => openApproveDialog("sic", application.rows.filter((row) => row.canSICAct)),
												children: "Approve all"
											}),
											application.canFinalAct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												color: "success",
												variant: "contained",
												onClick: () => openApproveDialog("dic", application.rows.filter((row) => row.canFinalAct)),
												children: "Approve all"
											}),
											actionable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "outlined",
												onClick: () => setExpandedWorkflowApp((current) => current === application.id ? "" : application.id),
												children: "Separate dates"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveTracking, {
												leave: application.anchor,
												onCancel: cancelLeave,
												onCancelGroup: cancelLeaveGroup,
												groupRows: application.rows,
												busy: working
											}),
											application.canCancel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												color: "warning",
												variant: "outlined",
												onClick: () => cancelLeaveGroup({
													leave: application.anchor,
													scope: "all"
												}),
												children: "Cancel all"
											})
										]
									})
								})
							]
						}), expanded && application.rows.map((leave) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							sx: { background: "#F8FBFF" },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: {
										pl: 3,
										color: "#475569",
										fontSize: 11,
										fontWeight: 800
									},
									children: (0, import_dayjs_min.default)(leave.date).format("ddd")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: {
										whiteSpace: "nowrap",
										fontSize: 11.5,
										fontWeight: 800
									},
									children: (0, import_dayjs_min.default)(leave.date).format("DD MMM YYYY")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 10.5,
										color: "#64748B"
									},
									children: leave.groupName
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontSize: 11.5 },
									children: stationLeaveLabel(leave)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UrgencyChip, { value: leave.urgencyTag }) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: leave.finalStatus }) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 10.5,
										color: "#64748B"
									},
									children: leave.approvalMode === "Organization" ? leave.currentApproverLevel || "Reporting Officer" : leave.canSICAct ? "SIC review" : "Final authority"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: leave.canSICAct ? leave.sicApprovalStatus || "Pending" : leave.deptApprovalStatus || "Pending" }) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "right",
									sx: { minWidth: 260 },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										spacing: .6,
										justifyContent: "flex-end",
										alignItems: "center",
										sx: { flexWrap: "wrap" },
										children: [
											leave.approvalMode !== "Organization" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
												title: "Replacement required for this date",
												arrow: true,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
													size: "small",
													checked: replacementChoice(leave, leave.canSICAct ? "sic" : "dic"),
													onChange: (event) => setReplacementChoice(leave, leave.canSICAct ? "sic" : "dic", event.target.checked),
													sx: { p: .2 }
												})
											}),
											leave.canSICAct && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "contained",
												startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 13 }),
												onClick: () => sicForwardOne(leave),
												children: leave.approvalMode === "Organization" ? "Approve" : "Approve & Forward"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												color: "error",
												variant: "outlined",
												onClick: () => sicRejectOne(leave),
												children: "Reject"
											})] }),
											leave.canFinalAct && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												color: "success",
												variant: "contained",
												startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 13 }),
												onClick: () => finalApproveOne(leave),
												children: leave.approvalMode === "Organization" && Number(leave.currentApprovalIndex) < (leave.approvalChain || []).length - 1 ? "Approve & Forward" : "Final approve"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												color: "error",
												variant: "outlined",
												onClick: () => finalRejectOne(leave),
												children: "Reject"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveTracking, {
												leave,
												onCancel: cancelLeave,
												onCancelGroup: cancelLeaveGroup,
												groupRows: groupRowsForLeave(leave),
												busy: working
											}),
											!leave.canSICAct && !leave.canFinalAct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 10.5,
													color: "#94A3B8"
												},
												children: "Awaiting action"
											})
										]
									})
								})
							]
						}, `${application.id}-${leave.id}`))] }, application.id);
					}), !pendingApplications.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						colSpan: 11,
						align: "center",
						sx: {
							py: 4,
							color: "#94A3B8"
						},
						children: "No leave is awaiting your approval."
					}) })] })]
				})
			})]
		});
	};
	const workflowApplicationTiles = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			display: "grid",
			gap: 1.3,
			gridTemplateColumns: {
				xs: "1fr",
				sm: "repeat(2, minmax(0, 1fr))",
				xl: "repeat(3, minmax(0, 1fr))"
			}
		},
		children: [pendingApplications.map((application) => {
			const actionableRows = application.rows.filter((row) => row.canSICAct || row.canFinalAct);
			const selectedCount = actionableRows.filter((row) => selectedWorkflowIds.includes(row.id)).length;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				variant: "outlined",
				sx: {
					p: 1.5,
					borderRadius: 2.5,
					borderTop: "5px solid #0057B7",
					display: "grid",
					gap: .8
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						alignItems: "flex-start",
						justifyContent: "space-between",
						spacing: 1,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							alignItems: "center",
							spacing: .4,
							sx: { minWidth: 0 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								size: "small",
								disabled: !actionableRows.length,
								checked: actionableRows.length > 0 && selectedCount === actionableRows.length,
								indeterminate: selectedCount > 0 && selectedCount < actionableRows.length,
								onChange: (event) => toggleApplicationSelection(application, event.target.checked)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: { minWidth: 0 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									noWrap: true,
									sx: {
										fontSize: 13.5,
										fontWeight: 950
									},
									children: application.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									noWrap: true,
									sx: {
										fontSize: 10.5,
										color: "#64748B"
									},
									children: [
										application.employeeId,
										" · ",
										application.groupName
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: application.finalStatus })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: .6,
						useFlexGap: true,
						flexWrap: "wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								label: application.dayCount > 1 ? `${(0, import_dayjs_min.default)(application.startDate).format("DD MMM")} → ${(0, import_dayjs_min.default)(application.endDate).format("DD MMM YYYY")}` : (0, import_dayjs_min.default)(application.startDate).format("DD MMM YYYY"),
								sx: { fontWeight: 800 }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								variant: "outlined",
								label: `${application.dayCount} day(s)`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								variant: "outlined",
								label: application.stationLeaveOnly ? "Station Leave" : application.leaveType || "Leave"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 10.8,
							color: "#475569",
							fontWeight: 850
						},
						children: compactApprovalProgress(application)
					}),
					application.othersOnLeave.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							fontSize: 10.3,
							color: "#B45309",
							fontWeight: 800
						},
						children: ["Also on leave: ", application.othersOnLeave.join(", ")]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: .6,
						useFlexGap: true,
						flexWrap: "wrap",
						children: [
							application.canSICAct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								variant: "contained",
								onClick: () => openApproveDialog("sic", application.rows.filter((row) => row.canSICAct)),
								children: "Approve all"
							}),
							application.canFinalAct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								color: "success",
								variant: "contained",
								onClick: () => openApproveDialog("dic", application.rows.filter((row) => row.canFinalAct)),
								children: "Approve all"
							}),
							application.canSICAct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								color: "error",
								variant: "outlined",
								onClick: () => openRejectDialog("sic", application.rows.filter((row) => row.canSICAct)),
								children: "Reject all"
							}),
							application.canFinalAct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								color: "error",
								variant: "outlined",
								onClick: () => openRejectDialog("dic", application.rows.filter((row) => row.canFinalAct)),
								children: "Reject all"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								variant: "text",
								onClick: () => {
									setWorkflowView("table");
									setExpandedWorkflowApp(application.id);
								},
								children: "Separate dates"
							})
						]
					})
				]
			}, application.id);
		}), !pendingApplications.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
			variant: "outlined",
			sx: {
				gridColumn: "1 / -1",
				p: 4,
				textAlign: "center",
				color: "#94A3B8"
			},
			children: "No leave is awaiting your approval."
		})]
	});
	const getReplacementSummary = (application) => {
		const anchor = application?.anchor || application;
		const history = anchor?.replacementDecisionHistory || [];
		const latestDecision = history.length > 0 ? history[history.length - 1] : null;
		const isRequired = anchor?.replacement_required === true || anchor?.replacementRequired === true || latestDecision?.required === true;
		const replacementAssigned = anchor?.replacement_employee_name || anchor?.replacementEmployeeName || anchor?.assignedReplacementName;
		if (replacementAssigned) return {
			label: `Cover: ${replacementAssigned}`,
			status: "assigned",
			officer: latestDecision?.decidedByName || latestDecision?.decidedBy || null,
			stage: latestDecision?.stage || null,
			required: true
		};
		if (latestDecision) return {
			label: latestDecision.required ? "Required" : "Not required",
			status: latestDecision.required ? "required" : "not_required",
			officer: latestDecision.decidedByName || latestDecision.decidedBy || "Approver",
			stage: latestDecision.stage || "Approver",
			required: latestDecision.required
		};
		if (isRequired) return {
			label: "Required",
			status: "required",
			officer: anchor.deptApprovedByName || anchor.sicApprovedByName || null,
			stage: anchor.deptApprovedByName ? "DIC" : anchor.sicApprovedByName ? "SIC" : null,
			required: true
		};
		if ([
			"Approved",
			"Forwarded",
			"Forwarded by SIC"
		].includes(anchor?.finalStatus)) return {
			label: "Not required",
			status: "not_required",
			officer: anchor.deptApprovedByName || anchor.sicApprovedByName || null,
			stage: anchor.deptApprovedByName ? "DIC" : anchor.sicApprovedByName ? "SIC" : null,
			required: false
		};
		return null;
	};
	const groupedTrackingTable = (applications) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
		sx: {
			maxHeight: 520,
			border: "1px solid #E2E8F0",
			borderRadius: 2
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
			size: "small",
			stickyHeader: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					sx: { fontWeight: 900 },
					children: "Employee"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					sx: { fontWeight: 900 },
					children: "Application dates"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					sx: { fontWeight: 900 },
					children: "Days"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					sx: { fontWeight: 900 },
					children: "Leave"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					sx: { fontWeight: 900 },
					children: "Urgency"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					sx: { fontWeight: 900 },
					children: "Group"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					sx: { fontWeight: 900 },
					children: "Status"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					sx: { fontWeight: 900 },
					children: "Approval progress"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					sx: { fontWeight: 900 },
					children: "Replacement Option"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					align: "right",
					sx: {
						fontWeight: 900,
						minWidth: 220
					},
					children: "Action"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [applications.map((application) => {
				const rep = getReplacementSummary(application);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
					hover: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 12.5,
								fontWeight: 850
							},
							children: application.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 10.5,
								color: "#64748B"
							},
							children: application.employeeId
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { whiteSpace: "nowrap" },
							children: application.dayCount > 1 ? `${(0, import_dayjs_min.default)(application.startDate).format("DD MMM YYYY")} → ${(0, import_dayjs_min.default)(application.endDate).format("DD MMM YYYY")}` : (0, import_dayjs_min.default)(application.startDate).format("DD MMM YYYY")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							size: "small",
							label: application.dayCount,
							sx: { fontWeight: 900 }
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { fontWeight: 800 },
							children: application.stationLeaveOnly ? "Station Leave" : `${application.leaveType || "-"}${application.stationLeave ? " + Station Leave" : ""}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UrgencyChip, { value: application.urgencyTag || application.anchor?.urgencyTag }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: application.groupName }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: application.finalStatus }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 11,
								color: "#64748B",
								fontWeight: 750
							},
							children: application.rows.map((row) => `${(0, import_dayjs_min.default)(row.date).format("DD MMM")}: ${row.finalStatus}`).join(" · ")
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { minWidth: 160 },
							children: rep ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								label: rep.label,
								color: rep.status === "assigned" ? "success" : rep.required ? "warning" : "default",
								sx: {
									height: 21,
									fontSize: 10.5,
									fontWeight: 850
								}
							}), rep.officer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									fontSize: 10.5,
									color: "#64748B",
									fontWeight: 700,
									mt: .3
								},
								children: [
									"by ",
									rep.officer,
									rep.stage ? ` (${rep.stage})` : ""
								]
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11,
									color: "#94A3B8"
								},
								children: "-"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							align: "right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: .7,
								justifyContent: "flex-end",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveTracking, {
									leave: application.anchor,
									onCancel: cancelLeave,
									onCancelGroup: cancelLeaveGroup,
									groupRows: application.rows,
									busy: working
								}), application.canCancel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									color: "warning",
									variant: "outlined",
									onClick: () => cancelLeaveGroup({
										leave: application.anchor,
										scope: "all"
									}),
									children: "Cancel all"
								})]
							})
						})
					]
				}, application.id);
			}), !applications.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				colSpan: 10,
				align: "center",
				sx: {
					py: 4,
					color: "#94A3B8"
				},
				children: "No leave records"
			}) })] })]
		})
	});
	const trackingTiles = (applications) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			display: "grid",
			gap: 1.4,
			gridTemplateColumns: {
				xs: "1fr",
				sm: "repeat(2, minmax(0, 1fr))",
				lg: "repeat(3, minmax(0, 1fr))"
			}
		},
		children: [applications.map((application) => {
			const accent = application.finalStatus === "Approved" ? "#15803D" : application.finalStatus === "Rejected" ? "#DC2626" : application.finalStatus === "Applied" ? "#D97706" : "#0057B7";
			const rep = getReplacementSummary(application);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				variant: "outlined",
				sx: {
					p: 1.6,
					borderRadius: 2.5,
					borderTop: `5px solid ${accent}`,
					display: "grid",
					gap: .7
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						alignItems: "flex-start",
						justifyContent: "space-between",
						spacing: 1,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: { minWidth: 0 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								noWrap: true,
								sx: {
									fontWeight: 950,
									fontSize: 13.5
								},
								children: application.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								noWrap: true,
								sx: {
									fontSize: 10.5,
									color: "#64748B"
								},
								children: [
									application.employeeId,
									" · ",
									application.groupName
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: .6,
							alignItems: "center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UrgencyChip, { value: application.urgencyTag || application.anchor?.urgencyTag }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: application.finalStatus })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: .7,
						useFlexGap: true,
						flexWrap: "wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								label: application.dayCount > 1 ? `${(0, import_dayjs_min.default)(application.startDate).format("DD MMM")} → ${(0, import_dayjs_min.default)(application.endDate).format("DD MMM YYYY")}` : (0, import_dayjs_min.default)(application.startDate).format("DD MMM YYYY"),
								sx: { fontWeight: 800 }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								label: `${application.dayCount} day(s)`,
								variant: "outlined",
								sx: { fontWeight: 800 }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								label: application.stationLeaveOnly ? "Station Leave" : `${application.leaveType || "-"}${application.stationLeave ? " + Station Leave" : ""}`,
								variant: "outlined",
								sx: { fontWeight: 800 }
							})
						]
					}),
					rep && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: .6,
						alignItems: "center",
						flexWrap: "wrap",
						sx: {
							bgcolor: rep.required ? "#FEF3C725" : "#F8FAFC",
							p: .6,
							px: 1,
							borderRadius: 1.5,
							border: "1px dashed #E2E8F0"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11,
									fontWeight: 800,
									color: rep.required ? "#B45309" : "#475569"
								},
								children: "Replacement:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								label: rep.label,
								color: rep.status === "assigned" ? "success" : rep.required ? "warning" : "default",
								sx: {
									height: 19,
									fontSize: 10,
									fontWeight: 850
								}
							}),
							rep.officer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									fontSize: 10.5,
									color: "#64748B",
									fontWeight: 700
								},
								children: [
									"· by ",
									rep.officer,
									rep.stage ? ` (${rep.stage})` : ""
								]
							})
						]
					}),
					application.othersOnLeave.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							fontSize: 10.5,
							color: "#B45309",
							fontWeight: 800
						},
						children: ["Also on leave: ", application.othersOnLeave.join(", ")]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 10.5,
							color: "#64748B",
							fontWeight: 700
						},
						children: application.rows.map((row) => `${(0, import_dayjs_min.default)(row.date).format("DD MMM")}: ${row.finalStatus}`).join(" · ")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: .7,
						sx: { mt: .3 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveTracking, {
							leave: application.anchor,
							onCancel: cancelLeave,
							onCancelGroup: cancelLeaveGroup,
							groupRows: application.rows,
							busy: working
						}), application.canCancel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							color: "warning",
							variant: "outlined",
							onClick: () => cancelLeaveGroup({
								leave: application.anchor,
								scope: "all"
							}),
							children: "Cancel all"
						})]
					})
				]
			}, application.id);
		}), !applications.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
			variant: "outlined",
			sx: {
				gridColumn: "1 / -1",
				p: 4,
				textAlign: "center",
				color: "#94A3B8"
			},
			children: "No leave records"
		})]
	});
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
		sx: {
			minHeight: 420,
			display: "grid",
			placeItems: "center"
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
	});
	if (embeddedApproval) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			display: "grid",
			gap: 1.5
		},
		children: [
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: notice.severity,
				onClose: () => setNotice(null),
				children: notice.text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				variant: "outlined",
				sx: {
					p: {
						xs: 1,
						md: 1.5
					},
					borderColor: "#B8CDEA"
				},
				children: rosterWorkflowCalendar()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: rejectDialog.open,
				onClose: () => setRejectDialog((current) => ({
					...current,
					open: false
				})),
				fullWidth: true,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: { fontWeight: 950 },
						children: "Reject leave at current approval stage"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							mb: 1.5,
							color: "#64748B",
							fontSize: 12
						},
						children: [rejectDialog.leaves.length, " leave record(s) selected. The comment will be recorded with the rejecting officer and timestamp."]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						autoFocus: true,
						required: true,
						fullWidth: true,
						multiline: true,
						minRows: 3,
						label: "Rejection remarks",
						value: rejectComment,
						onChange: (event) => setRejectComment(event.target.value),
						inputProps: { maxLength: 1e3 }
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
						sx: {
							px: 3,
							pb: 2
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setRejectDialog((current) => ({
								...current,
								open: false
							})),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							color: "error",
							variant: "contained",
							onClick: confirmReject,
							children: "Reject leave"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: approveDialog.open,
				onClose: () => setApproveDialog((current) => ({
					...current,
					open: false
				})),
				fullWidth: true,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: { fontWeight: 950 },
						children: "Approve leave at current stage"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								mb: 1.2,
								color: "#64748B",
								fontSize: 12
							},
							children: [approveDialog.leaves.length, " selected date(s). To approve only particular dates, select or expand those dates before opening this dialog."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
							direction: "row",
							spacing: .6,
							useFlexGap: true,
							flexWrap: "wrap",
							sx: { mb: 1.5 },
							children: approveDialog.leaves.map((leave) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								label: (0, import_dayjs_min.default)(leave.date).format("DD MMM YYYY")
							}, leave.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							autoFocus: true,
							required: true,
							fullWidth: true,
							multiline: true,
							minRows: 3,
							label: "Approval remarks",
							placeholder: "Enter remarks for approval...",
							value: approveComment,
							onChange: (event) => setApproveComment(event.target.value),
							inputProps: { maxLength: 1e3 }
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
						sx: {
							px: 3,
							pb: 2
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setApproveDialog((current) => ({
								...current,
								open: false
							})),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							color: "success",
							variant: "contained",
							disabled: !approveComment.trim(),
							onClick: confirmApprove,
							children: "Approve selected dates"
						})]
					})
				]
			}),
			working && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					position: "absolute",
					inset: 0,
					zIndex: 2,
					display: "grid",
					placeItems: "center",
					background: "rgba(255,255,255,.58)",
					pointerEvents: "none"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
			})
		]
	});
	const leaveSectionMeta = {
		apply: {
			title: "Apply leave",
			subtitle: "Select the employee, continuous dates and applicable leave type.",
			accent: "#0057B7"
		},
		tracking: {
			title: "Leave tracking",
			subtitle: "See leave requests in your authorised scope, their approval stage and cancellation options.",
			accent: "#0369A1",
			count: trackedLeaves.length
		},
		pending: {
			title: "Leave approval inbox",
			subtitle: "Review only the leave records awaiting action in your approval scope.",
			accent: "#17876D",
			count: pending.length
		},
		completed: {
			title: "Leave records",
			subtitle: "Approved, rejected, cancelled and withdrawn applications.",
			accent: "#4338CA"
		},
		delegation: {
			title: "Approval delegation",
			subtitle: "Temporarily authorize another officer while the configured approver is unavailable.",
			accent: "#B45309"
		},
		exchange: {
			title: "Duty exchange application",
			subtitle: "Select the affected duty and send the exchange through its approval route.",
			accent: "#0369A1"
		},
		training: {
			title: "Training approval",
			subtitle: "Training nominations awaiting action and approved adjacent-OFF requests.",
			accent: "#7C3AED",
			count: pendingTrainingApprovals.length
		},
		travel: {
			title: "Travel OFF (Training & Sports)",
			subtitle: "Apply for and track day-before and day-after travel OFF for approved training and sports events.",
			accent: "#4F46E5"
		}
	};
	const currentLeaveSection = leaveSectionMeta[activeSection] || leaveSectionMeta.apply;
	const renderApplyForm = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			display: "grid",
			gap: 2.5
		},
		children: [
			embeddedApplication && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveBlockedPeriods, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				sx: { p: 2.5 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						display: "flex",
						justifyContent: "space-between",
						alignItems: "flex-start",
						gap: 1,
						flexWrap: "wrap"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						icon: User,
						title: "Apply Leave",
						subtitle: role.isSIC && !role.isAdmin ? `As SIC, you may apply for members of ${role.groupName}.` : "Select one continuous duty-date range."
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						display: "grid",
						gridTemplateColumns: {
							xs: "1fr",
							md: "1fr 1fr auto"
						},
						gap: 1.5,
						alignItems: "center"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
							options: employees,
							value: selectedEmployee,
							disabled: employees.length === 1,
							onChange: (_, value) => {
								setSelectedEmployee(value);
								setRows([]);
							},
							getOptionLabel: (item) => `${item.name || employeeIdOf(item)} — ${item.designation || "Employee"}`,
							isOptionEqualToValue: (a, b) => employeeIdOf(a) === employeeIdOf(b),
							renderInput: (params) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								...params,
								label: "Employee",
								helperText: employees.length === 1 ? "Only your own name is available" : "Current group members"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DatePicker, {
							range: true,
							rangeHover: true,
							portal: true,
							zIndex: 1600,
							calendarPosition: "bottom-center",
							fixMainPosition: true,
							minDate: role.isAdmin ? void 0 : /* @__PURE__ */ new Date(),
							value: dateRange,
							onChange: (value) => {
								setDateRange(value || []);
								setRows([]);
							},
							format: "DD MMM YYYY",
							numberOfMonths: 2,
							showOtherDays: true,
							render: (value, openCalendar) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								label: "Continuous date range",
								value: value || "",
								onClick: openCalendar,
								helperText: role.isAdmin ? "Administrators may enter earlier dates" : "Past dates are not allowed",
								InputProps: { readOnly: true }
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1,
							alignItems: "center",
							flexWrap: "wrap",
							useFlexGap: true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								onClick: fetchDuty,
								disabled: working,
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 16 }),
								sx: {
									minHeight: 48,
									px: 3
								},
								children: "Load duty"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HalfDutyDeclarationWidget, { alwaysShow: true })]
						})
					]
				})]
			}),
			!!rows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				sx: { p: 2.5 },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						icon: CalendarDays,
						title: "Leave Entry Grid",
						subtitle: "For shift staff, Station Leave-only applies only on OFF. For General duty, it applies on holidays and weekends. Tick it only when required; working-day Station Leave is optional.",
						count: rows.filter((row) => row.selected).length
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
						sx: {
							border: "1px solid #CBD5E1",
							borderRadius: 2,
							maxHeight: 520
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
							size: "small",
							stickyHeader: true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									padding: "checkbox",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										checked: rows.some((row) => !row.stationLeaveOnlyAllowed) && rows.filter((row) => !row.stationLeaveOnlyAllowed).every((row) => row.selected),
										indeterminate: rows.filter((row) => !row.stationLeaveOnlyAllowed).some((row) => row.selected) && !rows.filter((row) => !row.stationLeaveOnlyAllowed).every((row) => row.selected),
										onChange: (event) => setRows((current) => current.map((row) => row.stationLeaveOnlyAllowed ? row : {
											...row,
											selected: event.target.checked
										}))
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Date" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Duty" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Group" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Others on Leave" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { minWidth: 260 },
									children: "Leave Type / C-OFF Credit"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { minWidth: 150 },
									children: "Station Leave"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									width: 48,
									children: "Fill"
								})
							] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((row, index) => {
								const nonShiftHoliday = row.isHoliday && !row.isShiftEmployee;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									hover: true,
									onPointerEnter: () => continueFill(index),
									title: row.isHoliday ? row.holidayName || "Holiday" : void 0,
									sx: {
										background: nonShiftHoliday ? "#E9D5FF" : row.selected ? "#F8FBFF" : "#fff",
										boxShadow: row.isHoliday && !nonShiftHoliday ? "inset 4px 0 #A855F7" : void 0
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											padding: "checkbox",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
												disabled: row.stationLeaveOnlyAllowed,
												checked: row.stationLeaveOnlyAllowed ? Boolean(row.stationLeave) : row.selected,
												onChange: (event) => updateRow(index, { selected: event.target.checked })
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												fontWeight: 850,
												whiteSpace: "nowrap",
												color: row.isHoliday ? "#6B21A8" : void 0
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
												direction: "row",
												spacing: .7,
												alignItems: "center",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: (0, import_dayjs_min.default)(row.date).format("ddd, DD MMM YYYY") }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UrgencyChip, { value: computeUrgencyTag((0, import_dayjs_min.default)(), row.date) }),
													row.isHoliday && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
														size: "small",
														label: nonShiftHoliday ? "Holiday" : "H · duty continues",
														sx: {
															height: 19,
															background: "#F3E8FF",
															color: "#6B21A8",
															border: "1px solid #A855F7",
															fontSize: 8.5,
															fontWeight: 900
														}
													})
												]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: nonShiftHoliday ? "Holiday" : row.assignedDuty || "-" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.groupName }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.othersOnLeave?.length ? row.othersOnLeave.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											label: person.name,
											size: "small",
											color: "warning",
											variant: "outlined",
											sx: { mr: .5 }
										}, person.employeeId)) : "-" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											spacing: .8,
											children: [row.stationLeaveOnlyAllowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												size: "small",
												fullWidth: true,
												disabled: true,
												value: "No leave required",
												helperText: "Station Leave only"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormControl, {
												size: "small",
												fullWidth: true,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputLabel, { children: "Leave type" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
													value: row.leaveType,
													label: "Leave type",
													onChange: (event) => setLeaveType(index, event.target.value),
													children: leaveTypes.map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
														value: type.value,
														children: type.label
													}, type.value))
												})]
											}), row.leaveType === "C-OFF" && !row.stationLeaveOnlyAllowed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormControl, {
												size: "small",
												fullWidth: true,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputLabel, { children: "C-OFF credit" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
													value: row.compOffId,
													label: "C-OFF credit",
													onChange: (event) => updateRow(index, { compOffId: event.target.value }),
													children: compOffs.filter((credit) => !usedCompOffIds.includes(credit.id) || credit.id === row.compOffId).map((credit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
														value: credit.id,
														children: [
															(0, import_dayjs_min.default)(credit.earnedDate).format("DD MMM YYYY"),
															" · expires ",
															(0, import_dayjs_min.default)(credit.expiryDate).format("DD MMM YYYY")
														]
													}, credit.id))
												})]
											})]
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
											control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
												checked: Boolean(row.stationLeave),
												onChange: (event) => {
													const checked = event.target.checked;
													updateRow(index, {
														stationLeave: checked,
														...row.stationLeaveOnlyAllowed ? {
															selected: checked,
															leaveType: "",
															compOffId: ""
														} : {}
													});
												}
											}),
											label: row.stationLeaveOnlyAllowed ? "Required" : "",
											sx: {
												m: 0,
												"& .MuiFormControlLabel-label": {
													fontSize: 11,
													fontWeight: 800,
													color: "#B45309"
												}
											}
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
											onPointerDown: (event) => startFill(event, index),
											title: row.stationLeaveOnlyAllowed ? "Tick Station Leave to include this non-working day" : row.leaveType === "C-OFF" ? "C-OFF cannot be drag-filled" : "Drag to fill this leave type",
											sx: {
												width: 30,
												height: 30,
												borderRadius: 1.5,
												display: "grid",
												placeItems: "center",
												color: row.leaveType && row.leaveType !== "C-OFF" && !row.stationLeaveOnlyAllowed ? "#fff" : "#94A3B8",
												background: row.leaveType && row.leaveType !== "C-OFF" && !row.stationLeaveOnlyAllowed ? "#0057B7" : "#E2E8F0",
												cursor: row.leaveType && row.leaveType !== "C-OFF" && !row.stationLeaveOnlyAllowed ? "ns-resize" : "not-allowed",
												touchAction: "none"
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GripVertical, { size: 16 })
										}) })
									]
								}, row.date);
							}) })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						fullWidth: true,
						multiline: true,
						minRows: 2,
						label: "Reason",
						value: reason,
						onChange: (event) => setReason(event.target.value),
						sx: { mt: 2 }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							display: "flex",
							justifyContent: "flex-end",
							mt: 1.5
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 16 }),
							onClick: submit,
							disabled: working,
							children: "Submit for approval"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UrgencyPromptDialog, {
				open: urgencyPrompt.open,
				onClose: () => setUrgencyPrompt({
					open: false,
					rows: []
				}),
				onConfirm: () => executeSubmit(urgencyPrompt.rows),
				rows: urgencyPrompt.rows,
				reason,
				employeeName: selectedEmployee?.name || employeeIdOf(selectedEmployee),
				submitting: working
			})
		]
	});
	const renderTrackingPanel = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			display: "grid",
			gap: 2
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				icon: ClipboardList,
				title: "Leave requests",
				subtitle: "Track your own leave separately from all leave in your subordinate reporting scope.",
				count: trackedLeaves.length
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: 1,
				sx: { mb: 1.25 },
				useFlexGap: true,
				flexWrap: "wrap",
				alignItems: "center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "small",
						variant: trackingScope === "own" ? "contained" : "outlined",
						onClick: () => setTrackingScope("own"),
						sx: {
							textTransform: "none",
							fontWeight: 900
						},
						children: [
							"My leave (",
							ownLeaveCount,
							")"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "small",
						variant: trackingScope === "subordinates" ? "contained" : "outlined",
						onClick: () => setTrackingScope("subordinates"),
						sx: {
							textTransform: "none",
							fontWeight: 900
						},
						children: [
							"Subordinate leave (",
							subordinateLeaveCount,
							")"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							ml: "auto",
							display: "flex",
							gap: .6,
							p: .4,
							borderRadius: 2,
							background: "#EEF2FF"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: trackingView === "table" ? "contained" : "text",
							onClick: () => setTrackingView("table"),
							sx: {
								textTransform: "none",
								fontWeight: 900
							},
							children: "Grouped table"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: trackingView === "tiles" ? "contained" : "text",
							onClick: () => setTrackingView("tiles"),
							sx: {
								textTransform: "none",
								fontWeight: 900
							},
							children: "Tile view"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				size: "small",
				fullWidth: true,
				label: "Search employee name, ID, group, date or status",
				value: trackingSearch,
				onChange: (event) => setTrackingSearch(event.target.value),
				sx: { mb: 1.5 }
			}),
			trackingView === "tiles" ? trackingTiles(trackedApplications) : groupedTrackingTable(trackedApplications)
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		className: "ui-kit-page",
		sx: {
			display: "grid",
			gap: embeddedApplication ? 1.5 : 2.5
		},
		children: [
			!embeddedApplication && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkflowHeader, {
				title: currentLeaveSection.title,
				subtitle: currentLeaveSection.subtitle,
				accent: currentLeaveSection.accent,
				count: currentLeaveSection.count,
				onRefresh: loadLeaves,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: .7,
					flexWrap: "wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: activeSection === "apply" ? "contained" : "outlined",
							onClick: () => window.location.assign("/crew/leave?section=apply"),
							sx: {
								textTransform: "none",
								fontWeight: 800
							},
							children: "Apply"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: activeSection === "tracking" ? "contained" : "outlined",
							onClick: () => window.location.assign("/crew/leave?section=tracking"),
							sx: {
								textTransform: "none",
								fontWeight: 800
							},
							children: "Track Leave"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "small",
							variant: activeSection === "pending" ? "contained" : "outlined",
							onClick: () => window.location.assign("/crew/leave?section=pending"),
							sx: {
								textTransform: "none",
								fontWeight: 800
							},
							children: ["Inbox ", pending.length ? `(${pending.length})` : ""]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: activeSection === "travel" ? "contained" : "outlined",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plane, { size: 14 }),
							onClick: () => window.location.assign("/crew/leave?section=travel"),
							sx: {
								textTransform: "none",
								fontWeight: 850
							},
							children: "Travel OFF"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: activeSection === "training" ? "contained" : "outlined",
							onClick: () => window.location.assign("/crew/leave?section=training"),
							sx: {
								textTransform: "none",
								fontWeight: 800
							},
							children: "Training"
						})
					]
				})
			}), !embeddedApproval && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				variant: "outlined",
				sx: {
					px: 1.5,
					py: 1,
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: 1.5,
					borderColor: "#86EFAC",
					background: "#F0FDF4"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						color: "#166534",
						fontSize: 12.5,
						fontWeight: 950
					},
					children: "Approved leave"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						color: "#475569",
						fontSize: 10.5
					},
					children: "Open the approved list and cancel a whole application or only selected dates."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					color: "success",
					variant: "contained",
					startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 15 }),
					onClick: openApprovedLeaveList,
					sx: {
						flexShrink: 0,
						textTransform: "none",
						fontWeight: 900
					},
					children: "View approved leave"
				})]
			})] }),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: notice.severity,
				onClose: () => setNotice(null),
				children: notice.text
			}),
			activeSection === "apply" && !embeddedApplication && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveBlockedPeriods, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeSection === "apply",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "leave-workspace-apply",
					sx: {
						display: "grid",
						gap: 2.5,
						scrollMarginTop: 110
					},
					children: embeddedApplication ? renderApplyForm() : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						sx: {
							p: 2.5,
							display: "grid",
							gap: 1.5
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
							icon: User,
							title: "Apply Leave",
							subtitle: "Open the guided application popup, the same minimal flow used from the duty calendar."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1,
							useFlexGap: true,
							flexWrap: "wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 16 }),
								onClick: () => {
									setRows([]);
									setReason("");
									setApplyPopupOpen(true);
								},
								sx: {
									textTransform: "none",
									fontWeight: 900
								},
								children: "Apply Leave"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outlined",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { size: 16 }),
								onClick: () => setTrackingPopupOpen(true),
								sx: {
									textTransform: "none",
									fontWeight: 900
								},
								children: "Track Leave"
							})]
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeSection === "tracking",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "leave-workspace-tracking",
					sx: {
						display: "grid",
						gap: 2,
						scrollMarginTop: 110
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						sx: {
							p: 2.5,
							display: "grid",
							gap: 1.5
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
							icon: ClipboardList,
							title: "Leave tracking",
							subtitle: "Open the leave tracking popup for a compact grouped or tile view with cancellation options.",
							count: trackedLeaves.length
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1,
							useFlexGap: true,
							flexWrap: "wrap",
							alignItems: "center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { size: 16 }),
								onClick: () => setTrackingPopupOpen(true),
								sx: {
									textTransform: "none",
									fontWeight: 900
								},
								children: "Open leave tracking"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									fontSize: 11.5,
									color: "#64748B",
									fontWeight: 700
								},
								children: [
									"My leave ",
									ownLeaveCount,
									" · Subordinate leave ",
									subordinateLeaveCount
								]
							})]
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeSection === "delegation",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "leave-workspace-delegation",
					sx: { scrollMarginTop: 110 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						sx: { p: 2.5 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
								icon: ShieldCheck,
								title: "Temporary Leave-Approval Delegation",
								subtitle: "The configured Reporting Officer/HOD remains the approver. The delegate may act only for the selected dates; every action is retained against the original approver."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "info",
								sx: { mb: 2 },
								children: "Use this when you are unavailable. A second overlapping delegation is blocked to avoid two people approving the same leave."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "grid",
									gridTemplateColumns: {
										xs: "1fr",
										md: "2fr 1fr 1fr"
									},
									gap: 1.5
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
										options: delegationEmployees,
										value: delegationEmployees.find((item) => employeeIdOf(item) === delegationForm.delegateEmployeeId) || null,
										onChange: (_, value) => setDelegationForm((current) => ({
											...current,
											delegateEmployeeId: employeeIdOf(value)
										})),
										getOptionLabel: (item) => `${item.name || employeeIdOf(item)} (${employeeIdOf(item)})${item.designation ? ` · ${item.designation}` : ""}`,
										isOptionEqualToValue: (option, value) => employeeIdOf(option) === employeeIdOf(value),
										autoHighlight: true,
										openOnFocus: true,
										renderInput: (params) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											...params,
											label: "Search employee name or ID",
											placeholder: "Start typing a name",
											helperText: `${delegationEmployees.length} active employees available`
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "From",
										type: "date",
										value: delegationForm.startDate,
										onChange: (event) => setDelegationForm((current) => ({
											...current,
											startDate: event.target.value
										})),
										InputLabelProps: { shrink: true }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "To",
										type: "date",
										value: delegationForm.endDate,
										onChange: (event) => setDelegationForm((current) => ({
											...current,
											endDate: event.target.value
										})),
										InputLabelProps: { shrink: true }
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								sx: { mt: 1.5 },
								label: "Reason / absence note (optional)",
								value: delegationForm.reason,
								onChange: (event) => setDelegationForm((current) => ({
									...current,
									reason: event.target.value
								})),
								inputProps: { maxLength: 500 }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									display: "flex",
									justifyContent: "flex-end",
									mt: 1.5
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "contained",
									color: "warning",
									onClick: saveDelegation,
									disabled: working || !delegationForm.delegateEmployeeId,
									children: "Save delegation"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
								sx: {
									mt: 2.5,
									border: "1px solid #CBD5E1",
									borderRadius: 2
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									size: "small",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Delegated by" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Delegate" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Effective period" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Reason" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Status" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {})
									] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [delegations.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.delegatorName }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.delegateName }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
											(0, import_dayjs_min.default)(item.startDate).format("DD MMM YYYY"),
											" to ",
											(0, import_dayjs_min.default)(item.endDate).format("DD MMM YYYY")
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.reason || "-" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: item.status }) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.delegatorEmployeeId === role.employeeId && item.status === "Active" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											color: "error",
											onClick: () => revokeDelegation(item.id),
											children: "Revoke"
										}) })
									] }, item.id)), !delegations.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										colSpan: 6,
										align: "center",
										sx: {
											py: 3,
											color: "#94A3B8"
										},
										children: "No leave-approval delegations."
									}) })] })]
								})
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeSection === "exchange",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "leave-workspace-exchange",
					sx: { scrollMarginTop: 110 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DutyReassignmentPanel, {
						initialMode: "exchange",
						initialRequestId: notificationRequestId,
						onChanged: loadLeaves
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeSection === "travel",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "leave-workspace-travel",
					sx: { scrollMarginTop: 110 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TravelOffManager, { defaultScope: "all" })
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeSection === "training",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					id: "leave-workspace-training",
					sx: { scrollMarginTop: 110 },
					children: [!!pendingTrainingApprovals.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						sx: {
							p: 2.5,
							mb: 2.5,
							borderColor: "#DDD6FE",
							background: "#FCFAFF"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
								icon: ShieldCheck,
								title: "Training Approval Inbox",
								subtitle: "Training nominations assigned to you through the reporting hierarchy. Select one or more nominations to approve and forward.",
								count: pendingTrainingApprovals.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "info",
								sx: { mb: 1.5 },
								children: "If a shift employee needs a replacement duty or an Acting SIC, use the full Training module to make that assignment before approval."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
								sx: {
									border: "1px solid #DDD6FE",
									borderRadius: 2
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									size: "small",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										sx: { background: "#F5F3FF" },
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												padding: "checkbox",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
													checked: pendingTrainingApprovals.length > 0 && selectedTrainingApprovalIds.length === pendingTrainingApprovals.length,
													indeterminate: selectedTrainingApprovalIds.length > 0 && selectedTrainingApprovalIds.length < pendingTrainingApprovals.length,
													onChange: (event) => setSelectedTrainingApprovalIds(event.target.checked ? pendingTrainingApprovals.map((item) => item.id) : [])
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { fontWeight: 900 },
												children: "Employee / training days"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { fontWeight: 900 },
												children: "Training"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { fontWeight: 900 },
												children: "Period / location"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { fontWeight: 900 },
												children: "Your approval stage"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { fontWeight: 900 },
												children: "Shift cover"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: pendingTrainingApprovals.map((training) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										hover: true,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												padding: "checkbox",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
													checked: selectedTrainingApprovalIds.includes(training.id),
													onChange: (event) => setSelectedTrainingApprovalIds((current) => event.target.checked ? [...current, training.id] : current.filter((id) => id !== training.id))
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: { fontWeight: 850 },
													children: training.employeeName || training.employeeId
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 11,
														color: "#64748B"
													},
													children: training.employeeDesignation || training.employeeId
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "small",
													variant: "text",
													sx: {
														mt: .2,
														px: 0,
														minWidth: 0,
														fontSize: 10,
														fontWeight: 900
													},
													onClick: () => setExpandedTrainingApprovalId((current) => current === training.id ? "" : training.id),
													children: expandedTrainingApprovalId === training.id ? "Hide details" : `${training.financialYearTrainingDays || 0} / 7 training days`
												})
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { fontWeight: 800 },
												children: training.trainingName
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												sx: {
													fontSize: 12,
													fontWeight: 750
												},
												children: [
													(0, import_dayjs_min.default)(training.startDate).format("DD MMM YYYY"),
													" to ",
													(0, import_dayjs_min.default)(training.endDate).format("DD MMM YYYY")
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 11,
													color: "#64748B"
												},
												children: training.trainingLocation || "Location not specified"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: training.currentApproverLevel || "Reporting Officer",
												color: "warning",
												variant: "outlined",
												sx: { fontWeight: 800 }
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: training.isShiftEmployee ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
												spacing: .35,
												alignItems: "flex-start",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: training.groupName || "Shift group",
													variant: "outlined"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													sx: {
														fontSize: 10.5,
														color: training.replacementRequired ? "#D97706" : "#64748B",
														fontWeight: 800
													},
													children: [training.replacementRequired ? "Replacement required" : "No replacement marked", training.isGroupSIC ? " · SIC" : ""]
												})]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 12,
													color: "#64748B"
												},
												children: "Non-shift employee"
											}) })
										]
									}), expandedTrainingApprovalId === training.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										colSpan: 6,
										sx: {
											p: 1.2,
											bgcolor: "#FAFAFF"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												display: "grid",
												gap: .8
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													sx: {
														fontSize: 11,
														fontWeight: 950,
														color: "#4C1D95"
													},
													children: ["Training record · ", training.financialYear || "Current financial year"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
													direction: "row",
													spacing: .6,
													useFlexGap: true,
													flexWrap: "wrap",
													children: [(training.financialYearTrainingHistory || []).map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
														size: "small",
														label: `${item.trainingName}: ${(0, import_dayjs_min.default)(item.startDate).format("DD MMM")}–${(0, import_dayjs_min.default)(item.endDate).format("DD MMM")} · ${item.days} day(s)`,
														sx: {
															bgcolor: "#F3E8FF",
															color: "#6B21A8",
															fontWeight: 800
														}
													}, `${item.trainingName}-${index}`)), !(training.financialYearTrainingHistory || []).length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 10.5,
															color: "#64748B"
														},
														children: "No approved training in this financial year."
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 11,
														fontWeight: 950,
														color: "#334155"
													},
													children: "Approval hierarchy"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
													direction: "row",
													spacing: .6,
													useFlexGap: true,
													flexWrap: "wrap",
													alignItems: "center",
													children: (training.approvalChain || []).map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
														size: "small",
														label: `${step.level || "Approver"}: ${step.name || step.employeeId}`,
														sx: {
															bgcolor: step.status === "Approved" ? "#DCFCE7" : "#FFEDD5",
															color: step.status === "Approved" ? "#166534" : "#C2410C",
															border: `1px solid ${step.status === "Approved" ? "#86EFAC" : "#FDBA74"}`,
															fontWeight: 850
														}
													}), index < (training.approvalChain || []).length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															color: "#94A3B8",
															fontWeight: 900
														},
														children: "→"
													})] }, `${step.employeeId}-${index}`))
												})
											]
										})
									}) })] }, training.id)) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: {
									xs: "column",
									sm: "row"
								},
								spacing: 1,
								justifyContent: "flex-end",
								sx: { mt: 1.5 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outlined",
									onClick: () => window.location.assign("/crew/training?section=pending"),
									children: "Open detailed training approval"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									color: "success",
									variant: "contained",
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 16 }),
									onClick: approveTrainingFromLeave,
									disabled: working || !selectedTrainingApprovalIds.length,
									children: [
										"Approve & Forward selected (",
										selectedTrainingApprovalIds.length,
										")"
									]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						sx: { p: 2.5 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
								icon: GraduationCap,
								title: "Approved Training & Adjacent OFF",
								subtitle: "The before/after day is roster OFF, not a leave application. It follows the reporting approval workflow.",
								count: approvedTraining.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "info",
								sx: { mb: 1.5 },
								children: "OFF can be requested only after training is finally approved. The approved OFF is written to the duty roster and does not consume a leave balance."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TravelOffManager, { defaultScope: "training" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: { display: "none" },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
									sx: {
										border: "1px solid #CBD5E1",
										borderRadius: 2
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
										size: "small",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											sx: { background: "#F5F3FF" },
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 900 },
													children: "Training"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 900 },
													children: "Dates"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 900 },
													children: "Location"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 900 },
													children: "OFF approval status"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														fontWeight: 900,
														minWidth: 310
													},
													children: "Apply for OFF"
												})
											]
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [approvedTraining.map((training) => {
											const request = training.adjacentOffRequest;
											const choice = trainingOffChoices[training.id] || {
												before: false,
												after: false
											};
											const canApply = !request || request.status === "Rejected" || request.status === "Cancelled";
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
												hover: true,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
														sx: { fontWeight: 850 },
														children: training.trainingName
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
														sx: { whiteSpace: "nowrap" },
														children: [
															(0, import_dayjs_min.default)(training.startDate).format("DD MMM YYYY"),
															" to ",
															(0, import_dayjs_min.default)(training.endDate).format("DD MMM YYYY")
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: training.trainingLocation || "Not specified" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: request ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
														spacing: .5,
														alignItems: "flex-start",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															size: "small",
															color: request.status === "Approved" ? "success" : request.status === "Rejected" ? "error" : "warning",
															label: request.status
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
															sx: {
																fontSize: 10.5,
																fontWeight: 800
															},
															children: ["OFF: ", [request.adjacentOff?.before && "before", request.adjacentOff?.after && "after"].filter(Boolean).join(" & ")]
														})]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															color: "#64748B",
															fontSize: 12
														},
														children: "Not applied"
													}) }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: canApply && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
														direction: "row",
														spacing: .7,
														useFlexGap: true,
														flexWrap: "wrap",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																size: "small",
																variant: choice.before ? "contained" : "outlined",
																onClick: () => setTrainingOffChoices((current) => ({
																	...current,
																	[training.id]: {
																		before: !choice.before,
																		after: choice.after
																	}
																})),
																children: "Before"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																size: "small",
																variant: choice.after ? "contained" : "outlined",
																onClick: () => setTrainingOffChoices((current) => ({
																	...current,
																	[training.id]: {
																		before: choice.before,
																		after: !choice.after
																	}
																})),
																children: "After"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																size: "small",
																color: "success",
																variant: "contained",
																disabled: !choice.before && !choice.after,
																onClick: () => requestTrainingOff(training),
																children: "Submit for approval"
															})
														]
													}) })
												]
											}, training.id);
										}), !approvedTraining.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											colSpan: 5,
											align: "center",
											sx: {
												py: 4,
												color: "#94A3B8"
											},
											children: "No approved training is available for your employee account."
										}) })] })]
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									mt: 1.5,
									display: "flex",
									justifyContent: "flex-end"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outlined",
									onClick: () => window.location.assign("/crew/training"),
									children: "Open full Training module"
								})
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeSection === "pending",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "leave-workspace-pending",
					sx: { scrollMarginTop: 110 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						sx: { p: 2.5 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
								icon: ShieldCheck,
								title: "Pending Leave Workflow",
								subtitle: "SIC sees their shift; reporting officers see mapped subordinates; DIC and administrators retain approval controls.",
								count: pending.length
							}),
							(role.isSIC || role.isDeptIC || role.isLeaveAuthority || role.isReportingOfficer || role.isAdmin) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: 1,
								sx: { mb: 1.5 },
								useFlexGap: true,
								flexWrap: "wrap",
								alignItems: "center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: workflowView === "table" ? "contained" : "outlined",
										onClick: () => setWorkflowView("table"),
										children: "Table view"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: workflowView === "calendar" ? "contained" : "outlined",
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { size: 14 }),
										onClick: () => setWorkflowView("calendar"),
										children: "Leave calendar"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: workflowView === "tiles" ? "contained" : "outlined",
										onClick: () => setWorkflowView("tiles"),
										children: "Tile view"
									}),
									workflowView === "table" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											ml: "auto",
											display: "flex",
											gap: .6,
											p: .4,
											borderRadius: 2,
											background: "#EEF2FF"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: pendingClubbed ? "contained" : "text",
											onClick: () => setPendingClubbed(true),
											sx: {
												textTransform: "none",
												fontWeight: 900
											},
											children: "Clubbed by application"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: !pendingClubbed ? "contained" : "text",
											onClick: () => setPendingClubbed(false),
											sx: {
												textTransform: "none",
												fontWeight: 900
											},
											children: "Day-wise rows"
										})]
									})
								]
							}),
							workflowView === "calendar" && (role.isSIC || role.isDeptIC || role.isLeaveAuthority || role.isReportingOfficer || role.isAdmin) ? rosterWorkflowCalendar() : workflowView === "tiles" ? workflowApplicationTiles() : pendingClubbed ? workflowApplicationsTable() : workflowTable(pending)
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeSection === "completed",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "leave-workspace-completed",
					sx: { scrollMarginTop: 110 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						sx: { p: 2.5 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
								icon: CheckCircle2,
								title: "Completed Leave",
								subtitle: "Approved, rejected, withdrawn, and cancelled applications. Default view starts from yesterday.",
								count: completed.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: {
									xs: "column",
									sm: "row"
								},
								spacing: 1.2,
								alignItems: { sm: "center" },
								sx: { mb: 1.5 },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										size: "small",
										type: "date",
										label: "From date",
										value: completedFrom,
										onChange: (event) => setCompletedFrom(event.target.value),
										InputLabelProps: { shrink: true }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										size: "small",
										type: "date",
										label: "To date (optional)",
										value: completedTo,
										inputProps: { min: completedFrom || void 0 },
										onChange: (event) => setCompletedTo(event.target.value),
										InputLabelProps: { shrink: true }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outlined",
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 15 }),
										onClick: refreshCompleted,
										disabled: working,
										children: "Load completed leave"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 11.5,
											color: "#64748B"
										},
										children: completedTo ? "Showing selected date range" : "Showing from the start date onward"
									})
								]
							}),
							workflowTable(completed, true)
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: rejectDialog.open,
				onClose: () => setRejectDialog((current) => ({
					...current,
					open: false
				})),
				fullWidth: true,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: { fontWeight: 950 },
						children: "Reject leave at current approval stage"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							mb: 1.5,
							color: "#64748B",
							fontSize: 12
						},
						children: [rejectDialog.leaves.length, " leave record(s) selected. The comment will be recorded with the rejecting officer and timestamp."]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						autoFocus: true,
						fullWidth: true,
						multiline: true,
						minRows: 3,
						label: "Rejection comment (optional)",
						value: rejectComment,
						onChange: (event) => setRejectComment(event.target.value),
						inputProps: { maxLength: 1e3 }
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
						sx: {
							px: 3,
							pb: 2
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setRejectDialog((current) => ({
								...current,
								open: false
							})),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							color: "error",
							variant: "contained",
							disabled: !rejectComment.trim(),
							onClick: confirmReject,
							children: "Reject leave"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: approveDialog.open,
				onClose: () => setApproveDialog((current) => ({
					...current,
					open: false
				})),
				fullWidth: true,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: { fontWeight: 950 },
						children: "Approve leave at current stage"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								mb: 1.2,
								color: "#64748B",
								fontSize: 12
							},
							children: [approveDialog.leaves.length, " selected date(s). To approve only particular dates, select or expand those dates before opening this dialog."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
							direction: "row",
							spacing: .6,
							useFlexGap: true,
							flexWrap: "wrap",
							sx: { mb: 1.5 },
							children: approveDialog.leaves.map((leave) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								label: (0, import_dayjs_min.default)(leave.date).format("DD MMM YYYY")
							}, leave.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							autoFocus: true,
							required: true,
							fullWidth: true,
							multiline: true,
							minRows: 3,
							label: "Approval remarks",
							value: approveComment,
							onChange: (event) => setApproveComment(event.target.value),
							inputProps: { maxLength: 1e3 }
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
						sx: {
							px: 3,
							pb: 2
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setApproveDialog((current) => ({
								...current,
								open: false
							})),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							color: "success",
							variant: "contained",
							disabled: !approveComment.trim(),
							onClick: confirmApprove,
							children: "Approve selected dates"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: approvedPopupOpen,
				onClose: () => setApprovedPopupOpen(false),
				fullWidth: true,
				maxWidth: "md",
				PaperProps: { sx: {
					maxHeight: "90dvh",
					borderRadius: 3
				} },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						gap: 1,
						borderBottom: "1px solid #E2E8F0"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 18,
							fontWeight: 950
						},
						children: "Approved leave available for cancellation"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 10.8,
							color: "#64748B"
						},
						children: "Only approved leave in your authorised scope is shown."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setApprovedPopupOpen(false),
						sx: {
							textTransform: "none",
							fontWeight: 850
						},
						children: "Close"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					sx: {
						p: {
							xs: 1.2,
							md: 2
						},
						background: "#F8FAFC"
					},
					children: approvedPopupLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							minHeight: 220,
							display: "grid",
							placeItems: "center"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 1.2,
						children: [approvedApplications.map((application) => {
							const selected = approvedCancelDates[application.id] || [];
							const allSelected = application.rows.length > 0 && selected.length === application.rows.length;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								variant: "outlined",
								sx: {
									p: 1.5,
									borderRadius: 2.5,
									borderLeft: "5px solid #15803D"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: {
										xs: "column",
										sm: "row"
									},
									justifyContent: "space-between",
									spacing: 1,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											fontSize: 13.5,
											fontWeight: 950
										},
										children: [
											application.anchor.name,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												component: "span",
												sx: {
													color: "#64748B",
													fontSize: 10.5
												},
												children: [
													"(",
													application.anchor.employeeId,
													")"
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											mt: .2,
											color: "#475569",
											fontSize: 10.8,
											fontWeight: 750
										},
										children: [
											application.anchor.leaveType || "Leave",
											" · ",
											application.anchor.groupName || "Group not recorded"
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										spacing: .7,
										useFlexGap: true,
										flexWrap: "wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "small",
											color: "warning",
											variant: "outlined",
											disabled: !selected.length || working,
											onClick: () => cancelApprovedSelection(application),
											children: [
												"Cancel selected (",
												selected.length,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											color: "error",
											variant: "contained",
											disabled: working,
											onClick: () => cancelApprovedSelection(application, true),
											children: "Cancel whole leave"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: .6,
									useFlexGap: true,
									flexWrap: "wrap",
									sx: { mt: 1 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
										control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											size: "small",
											checked: allSelected,
											indeterminate: selected.length > 0 && !allSelected,
											onChange: (event) => selectAllApprovedDates(application, event.target.checked)
										}),
										label: "All dates",
										sx: {
											mr: .5,
											"& .MuiFormControlLabel-label": {
												fontSize: 11,
												fontWeight: 900
											}
										}
									}), application.rows.map((leave) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
										control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											size: "small",
											checked: selected.includes(leave.date),
											onChange: (event) => toggleApprovedCancelDate(application.id, leave.date, event.target.checked)
										}),
										label: (0, import_dayjs_min.default)(leave.date).format("DD MMM YYYY"),
										sx: {
											m: 0,
											px: .5,
											border: "1px solid #D7E3EE",
											borderRadius: 1.5,
											background: selected.includes(leave.date) ? "#FEF3C7" : "#FFF",
											"& .MuiFormControlLabel-label": {
												fontSize: 10.5,
												fontWeight: 800
											}
										}
									}, leave.id))]
								})]
							}, application.id);
						}), !approvedApplications.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
							variant: "outlined",
							sx: {
								p: 4,
								textAlign: "center",
								color: "#64748B"
							},
							children: "No approved leave is currently available for cancellation in your scope."
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: !embeddedApplication && applyPopupOpen,
				onClose: () => setApplyPopupOpen(false),
				fullWidth: true,
				maxWidth: "lg",
				PaperProps: { sx: {
					maxHeight: "92dvh",
					borderRadius: 3
				} },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						px: {
							xs: 1.5,
							md: 2.5
						},
						py: 1.3,
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						gap: 1,
						borderBottom: "1px solid #E2E8F0"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							color: "#0F172A",
							fontSize: 17,
							fontWeight: 950
						},
						children: "Apply leave"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: .1,
							color: "#64748B",
							fontSize: 10.5
						},
						children: "Select the employee and a continuous date range, then load duty."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setApplyPopupOpen(false),
						size: "small",
						sx: {
							textTransform: "none",
							fontWeight: 850
						},
						children: "Close"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					sx: {
						p: {
							xs: 1.2,
							md: 2
						},
						background: "#F8FAFC"
					},
					children: renderApplyForm()
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: !embeddedApplication && !embeddedApproval && trackingPopupOpen,
				onClose: () => setTrackingPopupOpen(false),
				fullWidth: true,
				maxWidth: "lg",
				PaperProps: { sx: {
					maxHeight: "92dvh",
					borderRadius: 3
				} },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						px: {
							xs: 1.5,
							md: 2.5
						},
						py: 1.3,
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						gap: 1,
						borderBottom: "1px solid #E2E8F0"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							color: "#0F172A",
							fontSize: 17,
							fontWeight: 950
						},
						children: "Leave tracking"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: .1,
							color: "#64748B",
							fontSize: 10.5
						},
						children: "Grouped one-row-per-application view with tile option and date-wise cancellation."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setTrackingPopupOpen(false),
						size: "small",
						sx: {
							textTransform: "none",
							fontWeight: 850
						},
						children: "Close"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					sx: {
						p: {
							xs: 1.2,
							md: 2
						},
						background: "#F8FAFC"
					},
					children: renderTrackingPanel()
				})]
			}),
			working && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					position: "fixed",
					inset: 0,
					zIndex: 1700,
					display: "grid",
					placeItems: "center",
					background: "rgba(8,16,58,.16)",
					pointerEvents: "none"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
			})
		]
	});
}
export { groupLeaveApplications as a, LeaveProgress as i, LeaveManagement_exports as n, LeaveTracking as r, LeaveManagement as t };
