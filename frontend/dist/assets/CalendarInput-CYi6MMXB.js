import { Hn as require_react_dom, I as createLucideIcon, Jn as __toESM, Un as require_react, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
import { t as ChevronLeft } from "./chevron-left-VklV3Hlv.js";
import { t as ChevronRight } from "./chevron-right-BqE9wYS4.js";
// node_modules/lucide-react/dist/esm/icons/chevrons-left.js
/**
* lucide-react v0.284.0 - ISC
*/
var ChevronsLeft = createLucideIcon("ChevronsLeft", [["path", {
	d: "m11 17-5-5 5-5",
	key: "13zhaf"
}], ["path", {
	d: "m18 17-5-5 5-5",
	key: "h8a8et"
}]]);
// node_modules/lucide-react/dist/esm/icons/chevrons-right.js
/**
* lucide-react v0.284.0 - ISC
*/
var ChevronsRight = createLucideIcon("ChevronsRight", [["path", {
	d: "m6 17 5-5-5-5",
	key: "xnjwq"
}], ["path", {
	d: "m13 17 5-5-5-5",
	key: "17xmmf"
}]]);
// src/components/ui/CalendarInput.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = /* @__PURE__ */ __toESM(require_react_dom(), 1);
var import_jsx_runtime = require_jsx_runtime();
var MONTHS = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
var WEEKDAYS = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
];
var toIsoDate = (date) => {
	if (!date || Number.isNaN(date.getTime())) return "";
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
var parseIsoDate = (value) => {
	if (!value) return null;
	const datePart = String(value).split("T")[0];
	const parsed = /* @__PURE__ */ new Date(`${datePart}T00:00:00`);
	return Number.isNaN(parsed.getTime()) ? null : parsed;
};
var getTimePart = (value) => {
	const match = String(value || "").match(/T(\d{2}:\d{2})/);
	return match ? match[1] : "00:00";
};
var splitTimePart = (value) => {
	const [hour = "00", minute = "00"] = getTimePart(value).split(":");
	return {
		hour,
		minute
	};
};
var formatDisplayDate = (value, includeTime = false) => {
	const parsed = parseIsoDate(value);
	if (!parsed) return "Select date";
	const dateText = parsed.toLocaleDateString("en-IN", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	});
	return includeTime ? `${dateText} ${getTimePart(value)}` : dateText;
};
var formatRangeDate = (value) => {
	const parsed = parseIsoDate(value);
	if (!parsed) return "";
	return parsed.toLocaleDateString("en-IN", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	});
};
function CalendarInput({ value, onChange, className = "", style = {}, placeholder = "Select date", disabled = false, includeTime = false, mode = "single", endValue = "", onRangeChange, minDate = "", maxDate = "" }) {
	const selectedDate = parseIsoDate(value);
	const endDate = parseIsoDate(endValue);
	const minimumDate = parseIsoDate(minDate);
	const maximumDate = parseIsoDate(maxDate);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [viewDate, setViewDate] = (0, import_react.useState)(selectedDate || /* @__PURE__ */ new Date());
	const [rangeStep, setRangeStep] = (0, import_react.useState)("start");
	const [popoverPosition, setPopoverPosition] = (0, import_react.useState)({
		top: 0,
		left: 0
	});
	const wrapRef = (0, import_react.useRef)(null);
	const popoverRef = (0, import_react.useRef)(null);
	const isRange = mode === "range";
	(0, import_react.useEffect)(() => {
		if (selectedDate) setViewDate(selectedDate);
	}, [value]);
	(0, import_react.useEffect)(() => {
		if (!open) return void 0;
		const handleClick = (event) => {
			const clickedTrigger = wrapRef.current?.contains(event.target);
			const clickedPopover = popoverRef.current?.contains(event.target);
			if (!clickedTrigger && !clickedPopover) setOpen(false);
		};
		document.addEventListener("mousedown", handleClick);
		return () => document.removeEventListener("mousedown", handleClick);
	}, [open]);
	(0, import_react.useEffect)(() => {
		if (!open) return void 0;
		const updatePosition = () => {
			const rect = wrapRef.current?.getBoundingClientRect();
			if (!rect) return;
			const width = 332;
			const margin = 12;
			const left = Math.min(Math.max(margin, rect.left), window.innerWidth - width - margin);
			const popoverHeight = includeTime ? 398 : isRange ? 392 : 342;
			const belowTop = rect.bottom + 8;
			const aboveTop = Math.max(margin, rect.top - popoverHeight - 8);
			const top = belowTop + popoverHeight > window.innerHeight && rect.top > popoverHeight ? aboveTop : belowTop;
			setPopoverPosition({
				top,
				left
			});
		};
		updatePosition();
		window.addEventListener("resize", updatePosition);
		window.addEventListener("scroll", updatePosition, true);
		return () => {
			window.removeEventListener("resize", updatePosition);
			window.removeEventListener("scroll", updatePosition, true);
		};
	}, [
		open,
		includeTime,
		isRange
	]);
	const days = (0, import_react.useMemo)(() => {
		const year = viewDate.getFullYear();
		const month = viewDate.getMonth();
		const first = new Date(year, month, 1);
		const start = new Date(year, month, 1 - first.getDay());
		return Array.from({ length: 42 }, (_, index) => {
			const date = new Date(start);
			date.setDate(start.getDate() + index);
			return date;
		});
	}, [viewDate]);
	const yearOptions = (0, import_react.useMemo)(() => {
		const baseYear = (/* @__PURE__ */ new Date()).getFullYear();
		const viewYear = viewDate.getFullYear();
		const startYear = Math.min(baseYear - 20, viewYear - 5);
		const endYear = Math.max(baseYear + 5, viewYear + 5);
		return Array.from({ length: endYear - startYear + 1 }, (_, index) => startYear + index);
	}, [viewDate]);
	const moveMonth = (delta) => {
		setViewDate((current) => new Date(current.getFullYear(), current.getMonth() + delta, 1));
	};
	const moveYear = (delta) => {
		setViewDate((current) => new Date(current.getFullYear() + delta, current.getMonth(), 1));
	};
	const changeMonth = (month) => {
		setViewDate((current) => new Date(current.getFullYear(), Number(month), 1));
	};
	const changeYear = (year) => {
		setViewDate((current) => new Date(Number(year), current.getMonth(), 1));
	};
	const selectDate = (date) => {
		if (minimumDate && date < minimumDate || maximumDate && date > maximumDate) return;
		const iso = toIsoDate(date);
		if (isRange) {
			if (rangeStep === "start" || !value || value && endValue) {
				onRangeChange?.(iso, "");
				setRangeStep("end");
				return;
			}
			const start = parseIsoDate(value);
			if (start && date < start) onRangeChange?.(iso, value);
			else onRangeChange?.(value, iso);
			setRangeStep("start");
			setOpen(false);
			return;
		}
		onChange?.(includeTime ? `${iso}T${getTimePart(value)}` : iso);
		if (!includeTime) setOpen(false);
	};
	const changeTime = (timeValue) => {
		const datePart = toIsoDate(selectedDate) || toIsoDate(/* @__PURE__ */ new Date());
		onChange?.(`${datePart}T${timeValue || "00:00"}`);
	};
	const changeTimePart = (part, nextValue) => {
		const current = splitTimePart(value);
		const hour = part === "hour" ? nextValue : current.hour;
		const minute = part === "minute" ? nextValue : current.minute;
		changeTime(`${hour}:${minute}`);
	};
	const selectedIso = toIsoDate(selectedDate);
	const endIso = toIsoDate(endDate);
	const todayIso = toIsoDate(/* @__PURE__ */ new Date());
	const rangeStartTime = selectedDate?.getTime();
	const rangeEndTime = endDate?.getTime();
	const triggerText = isRange ? value && endValue ? `${formatRangeDate(value)} - ${formatRangeDate(endValue)}` : value ? `${formatRangeDate(value)} - Select end` : placeholder : value ? formatDisplayDate(value, includeTime) : placeholder;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: styles.wrap,
		ref: wrapRef,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className,
			style: {
				...styles.trigger,
				...style
			},
			onClick: () => !disabled && setOpen((state) => !state),
			disabled,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: triggerText })
		}), open && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: popoverRef,
			style: {
				...styles.popover,
				top: popoverPosition.top,
				left: popoverPosition.left
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: styles.header,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							style: styles.iconButton,
							onClick: () => moveYear(-1),
							"aria-label": "Previous year",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsLeft, { size: 17 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							style: styles.iconButton,
							onClick: () => moveMonth(-1),
							"aria-label": "Previous month",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 18 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							"aria-label": "Select month",
							value: viewDate.getMonth(),
							onChange: (event) => changeMonth(event.target.value),
							style: styles.monthSelect,
							children: MONTHS.map((month, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: index,
								children: month
							}, month))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							"aria-label": "Select year",
							value: viewDate.getFullYear(),
							onChange: (event) => changeYear(event.target.value),
							style: styles.yearSelect,
							children: yearOptions.map((year) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: year,
								children: year
							}, year))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							style: styles.iconButton,
							onClick: () => moveMonth(1),
							"aria-label": "Next month",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 18 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							style: styles.iconButton,
							onClick: () => moveYear(1),
							"aria-label": "Next year",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsRight, { size: 17 })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: styles.weekGrid,
					children: WEEKDAYS.map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: styles.weekDay,
						children: day
					}, day))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: styles.dayGrid,
					children: days.map((date) => {
						const iso = toIsoDate(date);
						const inMonth = date.getMonth() === viewDate.getMonth();
						const selected = iso === selectedIso;
						const rangeEnd = iso === endIso;
						const inRange = isRange && rangeStartTime && rangeEndTime && date.getTime() > Math.min(rangeStartTime, rangeEndTime) && date.getTime() < Math.max(rangeStartTime, rangeEndTime);
						const today = iso === todayIso;
						const dateDisabled = minimumDate && date < minimumDate || maximumDate && date > maximumDate;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							style: {
								...styles.dayButton,
								...!inMonth ? styles.mutedDay : {},
								...inRange ? styles.rangeDay : {},
								...today ? styles.todayDay : {},
								...selected || rangeEnd ? styles.selectedDay : {},
								...dateDisabled ? styles.disabledDay : {}
							},
							onClick: () => selectDate(date),
							disabled: dateDisabled,
							children: date.getDate()
						}, iso);
					})
				}),
				includeTime && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: styles.timeFooter,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: styles.timeGroup,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							style: styles.timeLabel,
							children: ["Hour", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: splitTimePart(value).hour,
								onChange: (event) => changeTimePart("hour", event.target.value),
								style: styles.timeSelect,
								children: Array.from({ length: 24 }, (_, index) => String(index).padStart(2, "0")).map((hour) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: hour,
									children: hour
								}, hour))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							style: styles.timeLabel,
							children: ["Minute", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: splitTimePart(value).minute,
								onChange: (event) => changeTimePart("minute", event.target.value),
								style: styles.timeSelect,
								children: Array.from({ length: 60 }, (_, index) => String(index).padStart(2, "0")).map((minute) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: minute,
									children: minute
								}, minute))
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						style: styles.doneButton,
						onClick: () => setOpen(false),
						children: "Done"
					})]
				}),
				isRange && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: styles.rangeFooter,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rangeStep === "end" ? "Select end date" : "Select start date" }), (value || endValue) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						style: styles.clearButton,
						onClick: () => {
							onRangeChange?.("", "");
							setRangeStep("start");
						},
						children: "Clear"
					})]
				})
			]
		}), document.body)]
	});
}
var styles = {
	wrap: {
		position: "relative",
		width: "100%"
	},
	trigger: {
		width: "100%",
		minHeight: 38,
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		border: "1px solid #cbd5e1",
		borderRadius: 8,
		background: "#fff",
		color: "#0f172a",
		fontWeight: 800,
		cursor: "pointer"
	},
	popover: {
		position: "fixed",
		zIndex: 5e3,
		width: 332,
		borderRadius: 12,
		background: "#fff",
		border: "1px solid #dbe5ee",
		boxShadow: "0 24px 60px rgba(15,23,42,0.18)",
		padding: 14
	},
	header: {
		display: "grid",
		gridTemplateColumns: "32px 32px minmax(0, 1fr) 86px 32px 32px",
		alignItems: "center",
		gap: 4,
		marginBottom: 12
	},
	iconButton: {
		width: 32,
		height: 32,
		border: 0,
		borderRadius: 9,
		background: "#f8fafc",
		color: "#0f172a",
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		cursor: "pointer"
	},
	monthSelect: {
		height: 32,
		border: "1px solid #e2e8f0",
		borderRadius: 9,
		background: "#fff",
		fontSize: 14,
		fontWeight: 900,
		color: "#0f172a",
		cursor: "pointer",
		padding: "0 8px"
	},
	yearSelect: {
		height: 32,
		border: "1px solid #e2e8f0",
		borderRadius: 9,
		background: "#fff",
		fontSize: 13,
		fontWeight: 900,
		color: "#0f172a",
		cursor: "pointer",
		padding: "0 8px"
	},
	weekGrid: {
		display: "grid",
		gridTemplateColumns: "repeat(7, 1fr)",
		gap: 4,
		marginBottom: 6
	},
	weekDay: {
		textAlign: "center",
		fontSize: 11,
		fontWeight: 800,
		color: "#334155"
	},
	dayGrid: {
		display: "grid",
		gridTemplateColumns: "repeat(7, 1fr)",
		gap: 5
	},
	dayButton: {
		height: 32,
		border: 0,
		borderRadius: 9,
		background: "transparent",
		color: "#0f172a",
		fontSize: 12,
		fontWeight: 900,
		cursor: "pointer"
	},
	mutedDay: {
		color: "#a7b0bd",
		fontWeight: 800
	},
	disabledDay: {
		color: "#cbd5e1",
		background: "#f8fafc",
		cursor: "not-allowed",
		boxShadow: "none"
	},
	todayDay: { boxShadow: "inset 0 -2px 0 #facc15" },
	selectedDay: {
		background: "#21c6b8",
		color: "#fff",
		boxShadow: "0 8px 18px rgba(33,198,184,0.35)"
	},
	rangeDay: {
		background: "rgba(33,198,184,0.18)",
		color: "#04756d",
		borderRadius: 6
	},
	timeFooter: {
		display: "flex",
		alignItems: "end",
		justifyContent: "space-between",
		gap: 10,
		borderTop: "1px solid #e2e8f0",
		marginTop: 12,
		paddingTop: 12
	},
	timeGroup: {
		display: "flex",
		alignItems: "end",
		gap: 8
	},
	timeLabel: {
		display: "grid",
		gap: 4,
		fontSize: 11,
		fontWeight: 900,
		color: "#334155"
	},
	timeSelect: {
		height: 34,
		minWidth: 72,
		borderRadius: 8,
		border: "1px solid #cbd5e1",
		padding: "0 8px",
		fontWeight: 800,
		color: "#0f172a",
		background: "#fff",
		cursor: "pointer"
	},
	doneButton: {
		height: 34,
		border: 0,
		borderRadius: 8,
		background: "#03624C",
		color: "#fff",
		padding: "0 12px",
		fontWeight: 900,
		cursor: "pointer"
	},
	rangeFooter: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		borderTop: "1px solid #e2e8f0",
		marginTop: 12,
		paddingTop: 10,
		fontSize: 12,
		fontWeight: 900,
		color: "#03624C"
	},
	clearButton: {
		border: 0,
		background: "transparent",
		color: "#b42318",
		fontWeight: 900,
		cursor: "pointer"
	}
};
export { CalendarInput as t };
