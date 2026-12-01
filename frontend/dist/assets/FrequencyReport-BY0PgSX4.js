import { C as FileText, D as Clock3, En as composeClasses, Fn as clsx, I as createLucideIcon, J as Fe, Jn as __toESM, Jt as Paper, L as motion, Nn as generateUtilityClasses, Nt as Chip, P as AlertTriangle, Pn as generateUtilityClass, St as Box, T as Database, Un as require_react, Ut as IconButton, Vt as Alert, Wt as CircularProgress, X as TextField, Y as zt, Z as Stack, _ as MessageSquare, _n as useDefaultProps, _t as Checkbox, c as Zap, ft as DialogTitle, g as RefreshCw, ht as Dialog, k as ChevronDown, l as X, m as Search, mt as DialogActions, n as AppShell, p as Settings2, pt as DialogContent, ut as FormControlLabel, w as FileSpreadsheet, xn as styled, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { n as echarts_exports, r as getInstanceByDom, t as EChartsReact } from "./esm-CMvP8fQL.js";
import { t as PlantMappingGrid } from "./PlantMappingGrid-C4lFQ2lZ.js";
import { t as ChevronUp } from "./chevron-up-DHu1765T.js";
import { t as PencilLine } from "./pencil-line-BCZwEEXu.js";
import { t as CheckCircle2 } from "./check-circle-2-Dp2fX_gS.js";
import { t as API } from "./api-vfkz3Qb2.js";
import { t as showModernPopup } from "./ModernPopup-C1b4n4UB.js";
import { t as AlertCircle } from "./alert-circle-DCtMvIfg.js";
import { t as CalendarDays } from "./calendar-days-D21JSzS0.js";
import { t as History } from "./history-DBRWLOrn.js";
import { t as Play } from "./play-DGKMFUyf.js";
import { t as Plus } from "./plus-76vJzxh6.js";
import { t as Trash2 } from "./trash-2-woUC0FPC.js";
import { t as CalendarInput } from "./CalendarInput-CYi6MMXB.js";
import { a as Tablelvl2Context, i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as TableContainer } from "./TableContainer-CGXtb2DT.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as MousePointer2 } from "./mouse-pointer-2-BKdRffLC.js";
import { n as GradientButton, t as SectionAccordion } from "./SectionAccordion-CeyMcZ9r.js";
import { t as Collapse } from "./Collapse-DihJOjI5.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { n as Tab, t as Tabs } from "./Tabs-8KoQEttD.js";
import { t as ChevronRight } from "./chevron-right-BqE9wYS4.js";
import { t as Divider } from "./Divider-CxcBsH4A.js";
import { t as Layers } from "./layers-BXOvx4qI.js";
import { t as Maximize2 } from "./maximize-2-CoTKKcLM.js";
import { t as Tooltip } from "./Tooltip-DEgxCZ9V.js";
import { t as RotateCcw } from "./rotate-ccw-Dr-Wxo02.js";
import { t as Sparkles } from "./sparkles-CLwXdRlI.js";
import { t as Grid3x3 } from "./grid-3x3-C9TYPIke.js";
import { t as Autocomplete } from "./Autocomplete-C4iiUB99.js";
import { t as ShieldCheck } from "./shield-check-BeQdMK9g.js";
import { t as Table2 } from "./table-2-E9YucmJs.js";
import { t as Save } from "./save-MLaMCxoA.js";
// node_modules/@mui/material/TableFooter/tableFooterClasses.mjs
function getTableFooterUtilityClass(slot) {
	return generateUtilityClass("MuiTableFooter", slot);
}
generateUtilityClasses("MuiTableFooter", ["root"]);
// node_modules/@mui/material/TableFooter/TableFooter.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var useUtilityClasses = (ownerState) => {
	const { classes } = ownerState;
	return composeClasses({ root: ["root"] }, getTableFooterUtilityClass, classes);
};
var TableFooterRoot = styled("tfoot", {
	name: "MuiTableFooter",
	slot: "Root"
})({ display: "table-footer-group" });
var tablelvl2 = { variant: "footer" };
var defaultComponent = "tfoot";
var TableFooter = /*#__PURE__*/ import_react.forwardRef(function TableFooter(inProps, ref) {
	const props = useDefaultProps({
		props: inProps,
		name: "MuiTableFooter"
	});
	const { className, component = defaultComponent, ...other } = props;
	const ownerState = {
		...props,
		component
	};
	const classes = useUtilityClasses(ownerState);
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Tablelvl2Context.Provider, {
		value: tablelvl2,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(TableFooterRoot, {
			as: component,
			className: clsx(classes.root, className),
			ref,
			role: component === defaultComponent ? null : "rowgroup",
			ownerState,
			...other
		})
	});
});
// node_modules/lucide-react/dist/esm/icons/circle-dashed.js
/**
* lucide-react v0.284.0 - ISC
*/
var CircleDashed = createLucideIcon("CircleDashed", [
	["path", {
		d: "M10.1 2.18a9.93 9.93 0 0 1 3.8 0",
		key: "1qdqn0"
	}],
	["path", {
		d: "M17.6 3.71a9.95 9.95 0 0 1 2.69 2.7",
		key: "1bq7p6"
	}],
	["path", {
		d: "M21.82 10.1a9.93 9.93 0 0 1 0 3.8",
		key: "1rlaqf"
	}],
	["path", {
		d: "M20.29 17.6a9.95 9.95 0 0 1-2.7 2.69",
		key: "1xk03u"
	}],
	["path", {
		d: "M13.9 21.82a9.94 9.94 0 0 1-3.8 0",
		key: "l7re25"
	}],
	["path", {
		d: "M6.4 20.29a9.95 9.95 0 0 1-2.69-2.7",
		key: "1v18p6"
	}],
	["path", {
		d: "M2.18 13.9a9.93 9.93 0 0 1 0-3.8",
		key: "xdo6bj"
	}],
	["path", {
		d: "M3.71 6.4a9.95 9.95 0 0 1 2.7-2.69",
		key: "1jjmaz"
	}]
]);
// node_modules/lucide-react/dist/esm/icons/clipboard.js
/**
* lucide-react v0.284.0 - ISC
*/
var Clipboard = createLucideIcon("Clipboard", [["rect", {
	width: "8",
	height: "4",
	x: "8",
	y: "2",
	rx: "1",
	ry: "1",
	key: "tgr4d6"
}], ["path", {
	d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
	key: "116196"
}]]);
// node_modules/lucide-react/dist/esm/icons/expand.js
/**
* lucide-react v0.284.0 - ISC
*/
var Expand = createLucideIcon("Expand", [
	["path", {
		d: "m21 21-6-6m6 6v-4.8m0 4.8h-4.8",
		key: "1c15vz"
	}],
	["path", {
		d: "M3 16.2V21m0 0h4.8M3 21l6-6",
		key: "1fsnz2"
	}],
	["path", {
		d: "M21 7.8V3m0 0h-4.8M21 3l-6 6",
		key: "hawz9i"
	}],
	["path", {
		d: "M3 7.8V3m0 0h4.8M3 3l6 6",
		key: "u9ee12"
	}]
]);
// node_modules/lucide-react/dist/esm/icons/file-archive.js
/**
* lucide-react v0.284.0 - ISC
*/
var FileArchive = createLucideIcon("FileArchive", [
	["path", {
		d: "M4 22V4c0-.5.2-1 .6-1.4C5 2.2 5.5 2 6 2h8.5L20 7.5V20c0 .5-.2 1-.6 1.4-.4.4-.9.6-1.4.6h-2",
		key: "1u864v"
	}],
	["polyline", {
		points: "14 2 14 8 20 8",
		key: "1ew0cm"
	}],
	["circle", {
		cx: "10",
		cy: "20",
		r: "2",
		key: "1xzdoj"
	}],
	["path", {
		d: "M10 7V6",
		key: "dljcrl"
	}],
	["path", {
		d: "M10 12v-1",
		key: "v7bkov"
	}],
	["path", {
		d: "M10 18v-2",
		key: "1cjy8d"
	}]
]);
// node_modules/lucide-react/dist/esm/icons/file-up.js
/**
* lucide-react v0.284.0 - ISC
*/
var FileUp = createLucideIcon("FileUp", [
	["path", {
		d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z",
		key: "1nnpy2"
	}],
	["polyline", {
		points: "14 2 14 8 20 8",
		key: "1ew0cm"
	}],
	["path", {
		d: "M12 12v6",
		key: "3ahymv"
	}],
	["path", {
		d: "m15 15-3-3-3 3",
		key: "15xj92"
	}]
]);
// node_modules/lucide-react/dist/esm/icons/image.js
/**
* lucide-react v0.284.0 - ISC
*/
var Image = createLucideIcon("Image", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		ry: "2",
		key: "1m3agn"
	}],
	["circle", {
		cx: "9",
		cy: "9",
		r: "2",
		key: "af1f0g"
	}],
	["path", {
		d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",
		key: "1xmnt7"
	}]
]);
// node_modules/lucide-react/dist/esm/icons/layout.js
/**
* lucide-react v0.284.0 - ISC
*/
var Layout = createLucideIcon("Layout", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		ry: "2",
		key: "1m3agn"
	}],
	["line", {
		x1: "3",
		x2: "21",
		y1: "9",
		y2: "9",
		key: "1vqk6q"
	}],
	["line", {
		x1: "9",
		x2: "9",
		y1: "21",
		y2: "9",
		key: "wpwpyp"
	}]
]);
// node_modules/lucide-react/dist/esm/icons/list-filter.js
/**
* lucide-react v0.284.0 - ISC
*/
var ListFilter = createLucideIcon("ListFilter", [
	["path", {
		d: "M3 6h18",
		key: "d0wm0j"
	}],
	["path", {
		d: "M7 12h10",
		key: "b7w52i"
	}],
	["path", {
		d: "M10 18h4",
		key: "1ulq68"
	}]
]);
// node_modules/lucide-react/dist/esm/icons/loader-2.js
/**
* lucide-react v0.284.0 - ISC
*/
var Loader2 = createLucideIcon("Loader2", [["path", {
	d: "M21 12a9 9 0 1 1-6.219-8.56",
	key: "13zald"
}]]);
// node_modules/lucide-react/dist/esm/icons/terminal.js
/**
* lucide-react v0.284.0 - ISC
*/
var Terminal = createLucideIcon("Terminal", [["polyline", {
	points: "4 17 10 11 4 5",
	key: "akl6gq"
}], ["line", {
	x1: "12",
	x2: "20",
	y1: "19",
	y2: "19",
	key: "q2wloq"
}]]);
// src/components/frequency/SourceStatusCell.jsx
var palette = {
	RTG: {
		bg: "#ECFDF5",
		fg: "#047857",
		border: "#BBF7D0"
	},
	WBES: {
		bg: "#EFF6FF",
		fg: "#1D4ED8",
		border: "#BFDBFE"
	},
	"SCADA File": {
		bg: "#FFF7ED",
		fg: "#C2410C",
		border: "#FED7AA"
	},
	Manual: {
		bg: "#F8FAFC",
		fg: "#475569",
		border: "#CBD5E1"
	}
};
function SourceStatusCell({ sources = {}, selected = "" }) {
	const entries = Object.entries(sources);
	if (!entries.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		style: {
			color: "#94A3B8",
			fontSize: "0.72rem"
		},
		children: "No source status"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		style: {
			display: "flex",
			gap: "6px",
			alignItems: "center",
			flexWrap: "wrap"
		},
		children: entries.map(([name, info = {}]) => {
			const active = selected === name || !selected && info.available;
			const colors = palette[name] || palette.Manual;
			const available = !!info.available;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				title: `${name}: ${available ? `${info.points || 0} points across ${info.days || 0}/${info.total_days || 0} days` : "No data found"}`,
				style: {
					display: "inline-flex",
					alignItems: "center",
					gap: "4px",
					minHeight: "22px",
					padding: "2px 7px",
					borderRadius: "999px",
					border: `1px solid ${active ? colors.border : "#E2E8F0"}`,
					background: available ? colors.bg : "#F8FAFC",
					color: available ? colors.fg : "#94A3B8",
					fontSize: "0.66rem",
					fontWeight: active ? 850 : 700,
					opacity: active || available ? 1 : .72,
					whiteSpace: "nowrap"
				},
				children: [available ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleDashed, { size: 12 }), name]
			}, name);
		})
	});
}
// src/components/frequency/DataSourceAuditPanel.jsx
var normalizeSelectedSource = (value) => {
	if (value === "SCADA") return "SCADA File";
	return value || "";
};
function DataSourceAuditPanel({ rows = [], open = false, onToggle = () => {}, onEditRow = () => {} }) {
	if (!rows.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		style: {
			background: "#FFFFFF",
			border: "1px solid #DDE7F0",
			borderRadius: "8px",
			marginBottom: "20px",
			overflow: "hidden",
			boxShadow: "0 8px 24px rgba(15, 23, 42, 0.06)"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: onToggle,
			style: {
				width: "100%",
				display: "flex",
				justifyContent: "space-between",
				alignItems: "center",
				padding: "14px 18px",
				background: "linear-gradient(90deg, #ECFDF5 0%, #EFF6FF 55%, #FFF7ED 100%)",
				border: "none",
				borderBottom: open ? "1px solid #DDE7F0" : "none",
				cursor: "pointer",
				textAlign: "left"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					alignItems: "center",
					gap: "10px"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					style: {
						width: 34,
						height: 34,
						borderRadius: "8px",
						background: "#FFFFFF",
						color: "#03624C",
						display: "inline-flex",
						alignItems: "center",
						justifyContent: "center",
						border: "1px solid rgba(3, 98, 76, 0.18)"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { size: 17 })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					style: {
						margin: 0,
						fontSize: "0.88rem",
						fontWeight: 900,
						color: "#0F172A"
					},
					children: "Data Source Audit Panel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					style: {
						margin: "2px 0 0",
						fontSize: "0.7rem",
						color: "#475569"
					},
					children: "Review RTG, WBES, and SCADA-file availability for each plant before editing raw data."
				})] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				style: {
					display: "inline-flex",
					alignItems: "center",
					gap: "6px",
					color: "#334155",
					fontSize: "0.74rem",
					fontWeight: 800
				},
				children: [open ? "Collapse" : "Expand", open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 15 })]
			})]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			style: { padding: "16px 18px 18px" },
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: { overflowX: "auto" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					style: {
						width: "100%",
						borderCollapse: "collapse",
						fontSize: "0.76rem",
						minWidth: "1180px"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						style: {
							borderBottom: "2px solid #E2E8F0",
							textAlign: "left"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "9px 10px",
									color: "#475569",
									fontWeight: 800
								},
								children: "Plant Name"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "9px 10px",
									color: "#475569",
									fontWeight: 800
								},
								children: "Type"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "9px 10px",
									color: "#475569",
									fontWeight: 800
								},
								children: "Actual Status"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "9px 10px",
									color: "#475569",
									fontWeight: 800
								},
								children: "Schedule Status"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "9px 10px",
									color: "#475569",
									fontWeight: 800
								},
								children: "DC Status"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "9px 10px",
									color: "#475569",
									fontWeight: 800
								},
								children: "Identifier / Acronym"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "9px 10px",
									color: "#475569",
									fontWeight: 800,
									textAlign: "right"
								},
								children: "Data"
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((row, idx) => {
						const status = row.source_status || {};
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							style: {
								borderBottom: "1px solid #EEF2F7",
								background: idx % 2 === 0 ? "#FFFFFF" : "#F8FAFC"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										padding: "10px",
										fontWeight: 800,
										color: "#0F172A"
									},
									children: row.plant_name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										padding: "10px",
										color: "#64748B"
									},
									children: row.type || (row.is_state ? "State" : "Generator")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: { padding: "10px" },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceStatusCell, {
										sources: status.actual,
										selected: normalizeSelectedSource(row.actual_source || "RTG")
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: { padding: "10px" },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceStatusCell, {
										sources: status.schedule,
										selected: normalizeSelectedSource(row.sched_src || row.schedule_source || "RTG")
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: { padding: "10px" },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourceStatusCell, {
										sources: status.dc,
										selected: normalizeSelectedSource(row.dc_src || row.dc_source || "RTG")
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									style: {
										padding: "10px",
										color: "#475569",
										fontFamily: "monospace",
										fontSize: "0.7rem"
									},
									children: [
										"RTG: ",
										row.rtg_plant_id || row.plant_id || "-",
										" | WBES: ",
										row.wbes_name || "-"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										padding: "10px",
										textAlign: "right"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onEditRow(row),
										style: {
											border: "1px solid #CBD5E1",
											background: "#FFFFFF",
											color: "#03624C",
											borderRadius: "7px",
											height: "30px",
											padding: "0 10px",
											display: "inline-flex",
											alignItems: "center",
											gap: "6px",
											fontSize: "0.72rem",
											fontWeight: 850,
											cursor: "pointer"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PencilLine, { size: 13 }), "View / Edit"]
									})
								})
							]
						}, `${row.plant_id}-${row.stage_id || idx}`);
					}) })]
				})
			})
		})]
	});
}
// src/pages/FrequencyReport/components/ReportHeader.jsx
/**
* ReportHeader.jsx
* Simple event-first controls for the Frequency Compliance Report.
*/
function ReportHeader({ startTime, setStartTime, endTime, setEndTime, eventType = "low", onEventTypeChange = () => {}, rtgStatusMsg, rtgStatusOk, rtgStatusLoading, wbesLoaded, rtgLoaded, scadaLoaded, scadaFile, onUploadClick, onProcessReport, dataLoading, onViewLogsClick, availableEvents = [], selectedEventId = "", onSelectEvent = () => {}, onDeleteEvent = () => {}, useDatabase = false, setUseDatabase = () => {}, onNewEvent = () => {}, includeGenerationComparison = true, setIncludeGenerationComparison = () => {} }) {
	const isHistorical = useDatabase;
	const isHigh = eventType === "high";
	const canProcess = (isHistorical ? !!selectedEventId : !!scadaFile) && !dataLoading;
	const savedEvents = availableEvents.filter((event) => event?.event_id);
	const switchMode = (historical) => {
		setUseDatabase(historical);
		if (!historical) {
			onSelectEvent("");
			onNewEvent();
		}
	};
	const fieldStyle = {
		height: "36px",
		border: "1px solid #AFC4EA",
		borderRadius: "12px",
		background: "#FFFFFF",
		color: "#0F172A",
		fontSize: "0.78rem",
		outline: "none",
		padding: "0 10px",
		boxSizing: "border-box"
	};
	const iconFieldStyle = {
		height: "36px",
		border: "1px solid #AFC4EA",
		borderRadius: "12px",
		background: "#FFFFFF",
		display: "inline-flex",
		alignItems: "center",
		gap: "8px",
		padding: "0 10px"
	};
	const modeButton = (active) => ({
		height: "34px",
		border: active ? "1px solid #03624C" : "1px solid transparent",
		borderRadius: "11px",
		display: "inline-flex",
		alignItems: "center",
		gap: "7px",
		padding: "0 12px",
		background: active ? "linear-gradient(135deg, #022726 0%, #03624C 100%)" : "rgba(255, 255, 255, 0.78)",
		color: active ? "#FFFFFF" : "#03624C",
		fontSize: "0.78rem",
		fontWeight: 850,
		cursor: "pointer"
	});
	const status = useDatabase ? [
		["WBES", wbesLoaded],
		["RTG", rtgLoaded],
		[rtgStatusOk ? "Frequency" : "SCADA", scadaLoaded]
	] : [["SCADA workbook", scadaLoaded]];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		style: { marginBottom: "14px" },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				y: 6
			},
			animate: {
				opacity: 1,
				y: 0
			},
			style: {
				background: "linear-gradient(180deg, #E8F5F1 0%, #FFFFFF 56px)",
				border: "1px solid rgba(184, 228, 211, 0.72)",
				borderRadius: "16px",
				padding: "10px 12px",
				boxShadow: "0 12px 30px rgba(3, 98, 76, 0.07)"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					display: "grid",
					gridTemplateColumns: "1fr auto auto minmax(260px, auto) auto",
					alignItems: "center",
					gap: "10px"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: { minWidth: 0 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: {
								color: "#0F172A",
								fontSize: "1rem",
								fontWeight: 900,
								lineHeight: 1.1
							},
							children: "Frequency Event Analysis"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								color: "#64748B",
								fontSize: "0.68rem",
								overflow: "hidden",
								textOverflow: "ellipsis",
								whiteSpace: "nowrap"
							},
							children: [
								isHigh ? "High Frequency Event" : "Low Frequency Event",
								" · ",
								isHistorical ? "Historical event" : "New event"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							display: "inline-flex",
							alignItems: "center",
							gap: "4px",
							background: "#F1F5F9",
							border: "1px solid #E2E8F0",
							borderRadius: "10px",
							padding: "3px"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onEventTypeChange("low"),
							style: modeButton(!isHigh),
							children: "Low"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onEventTypeChange("high"),
							style: modeButton(isHigh),
							children: "High"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							display: "inline-flex",
							alignItems: "center",
							gap: "4px",
							background: "#F1F5F9",
							border: "1px solid #E2E8F0",
							borderRadius: "10px",
							padding: "3px"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => switchMode(false),
							style: modeButton(!isHistorical),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 14 }), "New Event"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => switchMode(true),
							style: modeButton(isHistorical),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { size: 14 }), "Historical Event"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: "8px",
							minWidth: 0,
							overflow: "hidden"
						},
						children: isHistorical ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: selectedEventId,
								onChange: (e) => onSelectEvent(e.target.value),
								style: {
									...fieldStyle,
									width: "min(420px, 100%)"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: savedEvents.length ? "Select saved event" : "No saved events found"
								}), savedEvents.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: event.event_id,
									children: event.name || "Low_Freq_duration"
								}, event.event_id))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onDeleteEvent(selectedEventId),
								disabled: !selectedEventId,
								title: "Delete selected historical event",
								style: {
									height: "36px",
									width: "36px",
									border: "1px solid #CBD5E1",
									borderRadius: "12px",
									background: selectedEventId ? "#FEE2E2" : "#F8FAFC",
									color: selectedEventId ? "#B91C1C" : "#94A3B8",
									display: "inline-flex",
									alignItems: "center",
									justifyContent: "center",
									cursor: selectedEventId ? "pointer" : "not-allowed",
									padding: 0
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 16 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								title: "Refresh Purulia PSP generation + pumping comparison from the dated source workbook",
								style: {
									...iconFieldStyle,
									cursor: "pointer",
									flex: "0 0 auto",
									color: "#075985",
									fontWeight: 800,
									fontSize: "0.7rem"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: includeGenerationComparison,
									onChange: (event) => setIncludeGenerationComparison(event.target.checked),
									style: {
										width: "15px",
										height: "15px",
										accentColor: "#0284C7"
									}
								}), "Fetch generation comparison"]
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								style: iconFieldStyle,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
									size: 15,
									style: { color: "#03624C" }
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
									includeTime: true,
									value: startTime,
									onChange: setStartTime,
									style: {
										border: "none",
										minHeight: 26,
										outline: "none",
										color: "#0F172A",
										fontSize: "0.76rem",
										padding: 0
									}
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								style: iconFieldStyle,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, {
									size: 15,
									style: { color: "#03624C" }
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
									includeTime: true,
									value: endTime,
									onChange: setEndTime,
									style: {
										border: "none",
										minHeight: 26,
										outline: "none",
										color: "#0F172A",
										fontSize: "0.76rem",
										padding: 0
									}
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onUploadClick,
								style: {
									...fieldStyle,
									display: "inline-flex",
									alignItems: "center",
									gap: "7px",
									cursor: "pointer",
									fontWeight: 800,
									color: "#03624C",
									flex: "0 0 auto"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileUp, { size: 15 }), scadaFile ? "Change File" : "Upload Data"]
							})
						] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: "8px",
							justifyContent: "flex-end"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onProcessReport,
							disabled: !canProcess,
							style: {
								height: "36px",
								border: "none",
								borderRadius: "8px",
								background: canProcess ? "#10B981" : "#CBD5E1",
								color: canProcess ? "#022726" : "#64748B",
								display: "inline-flex",
								alignItems: "center",
								gap: "7px",
								padding: "0 14px",
								fontWeight: 900,
								fontSize: "0.78rem",
								cursor: canProcess ? "pointer" : "not-allowed"
							},
							children: [dataLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loader2, {
								size: 15,
								className: "animate-spin"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 15 }), dataLoading ? isHistorical ? "Loading" : "Processing" : isHistorical ? "Load" : "Process"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onViewLogsClick,
							title: "View logs",
							style: {
								width: "36px",
								height: "36px",
								border: "1px solid #CBD5E1",
								borderRadius: "8px",
								background: "#FFFFFF",
								color: "#475569",
								display: "inline-flex",
								alignItems: "center",
								justifyContent: "center",
								cursor: "pointer"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, { size: 16 })
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					alignItems: "center",
					gap: "8px",
					marginTop: "8px",
					flexWrap: "wrap"
				},
				children: [status.map(([label, ok]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					style: {
						display: "inline-flex",
						alignItems: "center",
						gap: "5px",
						color: ok ? "#15803D" : "#B91C1C",
						background: ok ? "#DCFCE7" : "#FEE2E2",
						borderRadius: "999px",
						padding: "3px 8px",
						fontSize: "0.66rem",
						fontWeight: 850
					},
					children: [ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertCircle, { size: 12 }), label]
				}, label)), rtgStatusMsg && useDatabase && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					style: {
						color: rtgStatusOk ? "#065F46" : "#92400E",
						fontSize: "0.7rem",
						fontWeight: 700
					},
					children: rtgStatusLoading ? "Checking RTG..." : rtgStatusMsg
				})]
			})]
		})
	});
}
// src/pages/FrequencyReport/components/ThresholdPerformanceTable.jsx
var LEVELS = [
	"49.90",
	"49.70",
	"49.50"
];
var metricValue = (value) => value == null ? "—" : typeof value === "number" ? Number(value.toFixed(3)).toLocaleString("en-IN") : value;
var fixedValue = (value, digits) => value == null ? "—" : typeof value === "number" ? value.toLocaleString("en-IN", {
	minimumFractionDigits: digits,
	maximumFractionDigits: digits
}) : value;
var frequencyValue = (value) => fixedValue(value, 3);
var overdrawalValue = (value) => fixedValue(value, 0);
var stamp$3 = (value) => String(value || "").replace("T", " ");
function ThresholdPerformanceTable({ rows = [], levels = LEVELS, high = false, report = false, summary = {} }) {
	if (report) {
		const thresholds = [
			"49.50",
			"49.70",
			"49.90"
		];
		const header = {
			bgcolor: "#17365D",
			color: "#FFFFFF !important",
			"& *": { color: "#FFFFFF !important" },
			fontWeight: 850,
			border: "1px solid #17365D",
			position: "static"
		};
		const subheader = {
			...header,
			bgcolor: "#DBE5F1",
			color: "#17365D !important",
			"& *": { color: "#17365D !important" },
			fontSize: 11
		};
		const cell = {
			border: "1px solid #CBD5E1",
			fontSize: 11
		};
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
			sx: {
				overflowX: "auto",
				border: "1px solid #CBD5E1"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
				size: "small",
				sx: { minWidth: 1500 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableHead, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							rowSpan: 3,
							sx: header,
							children: "Reporting Period"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							rowSpan: 3,
							sx: header,
							children: "Entity Name"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							rowSpan: 3,
							sx: header,
							children: "Min. Freq. (Hz) & Time"
						}),
						thresholds.map((level) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							colSpan: 4,
							align: "center",
							sx: header,
							children: [
								"Freq <",
								Number(level),
								" Hz"
							]
						}, level))
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: thresholds.map((level) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						colSpan: 4,
						align: "center",
						sx: subheader,
						children: [
							"Duration: ",
							metricValue(summary.thresholds?.[level]?.frequency_minutes),
							" Min"
						]
					}, level)) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: thresholds.flatMap((level) => [
						"OD/UI Duration (Min & %)",
						"Avg. OD/UI (MW)",
						"Max OD/UI (MW)",
						"Violation Messages"
					].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						align: "center",
						sx: subheader,
						children: label
					}, `${level}-${label}`))) })
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						sx: cell,
						children: [
							stamp$3(row.period_start),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							stamp$3(row.period_end)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						sx: cell,
						children: row.entity
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						sx: cell,
						children: [
							frequencyValue(summary.minimum_frequency),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							stamp$3(summary.minimum_timestamp)
						]
					}),
					thresholds.flatMap((level) => {
						const metrics = row.thresholds?.[level] || {};
						return [
							metrics.unknown_deviation_minutes > 0 ? "Data not available" : `${metricValue(metrics.adverse_minutes)} min / ${metricValue(metrics.adverse_pct)}%`,
							overdrawalValue(metrics.average_od_ui_mw),
							overdrawalValue(metrics.maximum_od_ui_mw),
							metricValue(metrics.message_count)
						].map((value, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: cell,
							children: value
						}, `${level}-${index}`));
					})
				] }, row.entity_id)), !rows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: 15,
					children: "Data not available for the selected entities."
				}) })] })]
			})
		});
	}
	const sticky = {
		position: "sticky",
		left: 0,
		minWidth: 190,
		maxWidth: 240,
		bgcolor: "#FFFFFF",
		zIndex: 2,
		boxShadow: "1px 0 #DCE9E5"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
		sx: {
			maxHeight: 480,
			border: "1px solid #DCE9E5",
			borderRadius: 1
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
			size: "small",
			stickyHeader: true,
			sx: { minWidth: 1880 },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableHead, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					rowSpan: 2,
					sx: {
						...sticky,
						bgcolor: "#F1F7F5",
						zIndex: 5,
						fontWeight: 850
					},
					children: "Entity"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					rowSpan: 2,
					sx: {
						minWidth: 210,
						bgcolor: "#F1F7F5",
						fontWeight: 850
					},
					children: "Period (IST)"
				}),
				levels.map((level, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
					colSpan: 5,
					align: "center",
					sx: {
						bgcolor: [
							"#FFF7ED",
							"#FFEDD5",
							"#FEE2E2"
						][index],
						fontWeight: 850
					},
					children: [
						"Frequency ",
						high ? ">" : "<",
						level,
						" Hz"
					]
				}, level)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					rowSpan: 2,
					sx: {
						bgcolor: "#F1F7F5",
						fontWeight: 850
					},
					children: "Lowest Hz"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					rowSpan: 2,
					sx: {
						bgcolor: "#F1F7F5",
						fontWeight: 850
					},
					children: "Messages"
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: levels.flatMap((level) => [
				"Freq Minutes",
				"OD/UI Minutes",
				"OD/UI %",
				"15-Min Avg OD/UI (MW)",
				"Max OD/UI (MW)"
			].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				sx: {
					top: 38,
					minWidth: 95,
					bgcolor: "#F8FAFC",
					fontWeight: 750
				},
				children: label
			}, `${level}-${label}`))) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					sx: sticky,
					children: row.entity
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
					sx: { fontSize: 11 },
					children: [
						stamp$3(row.period_start),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						stamp$3(row.period_end)
					]
				}),
				levels.flatMap((level) => [
					"frequency_minutes",
					"adverse_minutes",
					"adverse_pct",
					"average_od_ui_mw",
					"maximum_od_ui_mw"
				].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					title: row.thresholds?.[level]?.unknown_deviation_minutes > 0 ? `${metricValue(row.thresholds[level].unknown_deviation_minutes)} frequency minutes have unknown deviation; adverse minutes are observed coverage only.` : void 0,
					sx: { fontSize: 12 },
					children: key.endsWith("_od_ui_mw") ? overdrawalValue(row.thresholds?.[level]?.[key]) : metricValue(row.thresholds?.[level]?.[key])
				}, `${level}-${key}`))),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: frequencyValue(row.lowest_frequency) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: metricValue(row.message_count) })
			] }, `${row.entity_id}-${row.period_start}-${index}`)), !rows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				colSpan: 19,
				children: "No performance rows for the selected group/period."
			}) })] })]
		})
	});
}
// src/pages/FrequencyReport/components/FrequencyPeriodStatistics.jsx
var time = (value) => value ? value.slice(11, 19) : "—";
var head = {
	bgcolor: "#203B63",
	color: "white",
	fontWeight: 800,
	whiteSpace: "nowrap"
};
var dateCell = {
	position: "sticky",
	left: 0,
	width: 120,
	minWidth: 120,
	bgcolor: "white",
	zIndex: 2,
	whiteSpace: "nowrap"
};
var entityCell = {
	position: "sticky",
	left: 120,
	minWidth: 180,
	bgcolor: "white",
	zIndex: 2,
	borderRight: "1px solid #CBD5E1"
};
var baseMetrics = [
	"Period (IST)",
	"Min Hz",
	"At",
	"Duration (min)",
	"Freq min",
	"OD/UI min",
	"OD/UI %",
	"Avg OD/UI MW",
	"Max OD/UI MW",
	"Messages"
];
var baseValues = (row, level) => row ? [
	row.selected_ranges?.map(([start, end]) => `${time(start)}–${time(end)}`).join(" / ") || `${time(row.period_start)}–${time(row.period_end)}`,
	frequencyValue(row.lowest_frequency),
	time(row.minimum_timestamp),
	row.selected_minutes,
	...[
		"frequency_minutes",
		"adverse_minutes",
		"adverse_pct"
	].map((key) => row.thresholds[level][key]),
	overdrawalValue(row.thresholds[level].average_od_ui_mw),
	overdrawalValue(row.thresholds[level].maximum_od_ui_mw),
	row.thresholds[level].message_count
] : Array(baseMetrics.length).fill(null);
function FrequencyPeriodStatistics({ result, group }) {
	const levels = result.event_type === "high" ? ["50.05"] : LEVELS;
	const [view, setView] = (0, import_react.useState)("compare");
	const [layout, setLayout] = (0, import_react.useState)("all");
	const [level, setLevel] = (0, import_react.useState)("all");
	const [dayPage, setDayPage] = (0, import_react.useState)(0);
	const [entityPage, setEntityPage] = (0, import_react.useState)(0);
	const [data, setData] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const cache = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const basis = view === "monthly" ? "monthly" : view === "day" ? "day" : "event";
	const sign = result.event_type === "high" ? ">" : "<";
	const metrics = level === "all" ? [
		"Period (IST)",
		"Min Hz",
		"At",
		"Duration (min)",
		...levels.flatMap((item) => [
			`${sign}${item} Freq min (%)`,
			`${sign}${item} Adverse min (%)`,
			`${sign}${item} Avg / Max MW`
		]),
		"Messages"
	] : baseMetrics;
	const values = (row, selectedLevel) => selectedLevel !== "all" ? baseValues(row, selectedLevel) : row ? [
		row.selected_ranges?.map(([start, end]) => `${time(start)}?${time(end)}`).join(" / "),
		frequencyValue(row.lowest_frequency),
		time(row.minimum_timestamp),
		row.selected_minutes,
		...levels.flatMap((item) => {
			const value = row.thresholds[item];
			return [
				`${metricValue(value.frequency_minutes)} (${metricValue(row.selected_minutes ? value.frequency_minutes / row.selected_minutes * 100 : null)}%)`,
				`${metricValue(value.adverse_minutes)} (${metricValue(value.adverse_pct)}%)`,
				`${overdrawalValue(value.average_od_ui_mw)} / ${overdrawalValue(value.maximum_od_ui_mw)}`
			];
		}),
		row.message_count
	] : Array(metrics.length).fill(null);
	(0, import_react.useEffect)(() => {
		setDayPage(0);
		setEntityPage(0);
		setData(null);
		cache.current.clear();
	}, [result.result_token, group]);
	(0, import_react.useEffect)(() => {
		let active = true;
		const key = `${result.result_token}:${group}:${basis}:${dayPage}:${entityPage}`;
		setLoading(true);
		setError("");
		setData(null);
		(cache.current.has(key) ? Promise.resolve(cache.current.get(key)) : API.getFrequencyAnalysisTable({
			session_token: result.session_token,
			result_token: result.result_token,
			group,
			period_view: basis,
			offset: dayPage * 7,
			limit: 7,
			entity_offset: entityPage * 10,
			entity_limit: 10
		})).then((response) => {
			if (active) {
				cache.current.set(key, response);
				if (cache.current.size > 12) cache.current.delete(cache.current.keys().next().value);
				setData(response);
			}
		}).catch((err) => active && setError(err?.response?.data?.detail || err.message)).finally(() => active && setLoading(false));
		return () => {
			active = false;
		};
	}, [
		result.session_token,
		result.result_token,
		group,
		basis,
		dayPage,
		entityPage
	]);
	const lookup = (0, import_react.useMemo)(() => new Map((data?.rows || []).map((row) => [`${row.entity_id}:${row.period_id}`, row])), [data]);
	const periodsByDay = (0, import_react.useMemo)(() => (data?.periods || []).reduce((days, period) => {
		(days[period.date] ||= []).push(period);
		return days;
	}, {}), [data]);
	const maxEvents = Math.max(1, ...Object.values(periodsByDay).map((periods) => periods.length));
	const renderTable = (entities) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
		sx: {
			maxHeight: 480,
			border: "1px solid #CBD5E1",
			borderRadius: 1,
			mb: 2
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
			size: "small",
			stickyHeader: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableHead, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					rowSpan: 2,
					sx: {
						...dateCell,
						...head,
						zIndex: 5
					},
					children: "Date"
				}),
				layout === "all" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					rowSpan: 2,
					sx: {
						...entityCell,
						...head,
						zIndex: 5
					},
					children: "Entity"
				}),
				Array.from({ length: view === "compare" ? maxEvents : 1 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
					colSpan: metrics.length,
					align: "center",
					sx: head,
					children: [
						view === "compare" ? `Event ${index + 1}` : view === "day" ? "Daily total" : view === "monthly" ? "Monthly total" : "Event",
						" · f <",
						level,
						" Hz"
					]
				}, index))
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: Array.from({ length: view === "compare" ? maxEvents : 1 }, (_, index) => metrics.map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				sx: {
					...head,
					top: 38
				},
				children: label
			}, `${index}:${label}`))) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [data.days.flatMap((day) => {
				const periods = periodsByDay[day] || [];
				return (view === "compare" ? [periods] : periods.map((period) => [period])).flatMap((window, index) => entities.map((entity) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
					sx: { "&:nth-of-type(even)": { bgcolor: "#F1F5F9" } },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							sx: dateCell,
							children: [day, view === "event" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: { fontSize: 10 },
								children: ["Event ", window[0]?.event]
							})]
						}),
						layout === "all" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: entityCell,
							children: entity.entity
						}),
						Array.from({ length: view === "compare" ? maxEvents : 1 }, (_, at) => values(lookup.get(`${entity.entity_id}:${window[at]?.id}`), level).map((value, column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: {
								whiteSpace: "nowrap",
								borderLeft: column === 0 ? "2px solid #CBD5E1" : void 0
							},
							children: metricValue(value)
						}, `${at}:${column}`)))
					]
				}, `${day}:${index}:${entity.entity_id}`)));
			}), !entities.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
				colSpan: 2 + metrics.length * maxEvents,
				children: [
					"No classified ",
					group,
					" entities in this dataset."
				]
			}) })] })]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: { mt: 2 },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: 1,
				flexWrap: "wrap",
				useFlexGap: true,
				sx: { mb: 1 },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
						select: true,
						size: "small",
						label: "Statistics",
						value: view,
						onChange: (event) => {
							setView(event.target.value);
							setDayPage(0);
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "compare",
								children: "Daily events side by side"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "day",
								children: "Day-wise totals"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "event",
								children: "Event-wise rows"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "monthly",
								children: "Monthly totals"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
						select: true,
						size: "small",
						label: "Tables",
						value: layout,
						onChange: (event) => setLayout(event.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
							value: "all",
							children: [
								"All ",
								group,
								" together"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
							value: "separate",
							children: ["Separate table per ", group === "State" ? "State" : "plant / stage"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
						select: true,
						size: "small",
						label: "Threshold",
						value: level,
						onChange: (event) => setLevel(event.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
							value: "all",
							children: "All thresholds in same row"
						}), levels.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
							value: item,
							children: [
								"Frequency ",
								result.event_type === "high" ? ">" : "<",
								item,
								" Hz"
							]
						}, item))]
					})
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "error",
				children: error
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 22 }) : data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					sx: {
						color: "#64748B",
						fontSize: 11,
						mb: 1
					},
					children: [data.note, " Average MW is the signed duration-weighted average within the selected threshold."]
				}),
				view === "day" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontWeight: 850,
						mb: 1
					},
					children: "Day-wise frequency statistics — selected periods"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
					sx: { mb: 2 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						size: "small",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: [
							"Date",
							"Minimum Hz",
							"At (IST)",
							"Covered min",
							...levels.map((item) => `${sign}${item} min (% selected)`),
							`Longest ${sign}${levels[0]} spell (IST)`,
							`15-min mean ${sign}${levels[0]} (%)`
						].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: head,
							children: label
						}, label)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: data.periods.map((period) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: period.date }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: frequencyValue(period.summary?.minimum_frequency) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: time(period.summary?.minimum_timestamp) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: metricValue(period.summary?.covered_frequency_minutes) }),
							levels.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: `${metricValue(period.summary?.thresholds[item].frequency_minutes)} (${metricValue(period.summary?.thresholds[item].selected_time_pct)}%)` }, item)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: period.summary?.thresholds[levels[0]].longest_start ? `${time(period.summary.thresholds[levels[0]].longest_start)}–${time(period.summary.thresholds[levels[0]].longest_end)} (${metricValue(period.summary.thresholds[levels[0]].longest_minutes)} min)` : "—" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: metricValue(period.summary?.thresholds[levels[0]].block_mean_below_pct) })
						] }, period.id)) })]
					})
				})] }),
				layout === "separate" ? data.entities.map((entity) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontWeight: 850,
						mb: 1
					},
					children: entity.entity
				}), renderTable([entity])] }, entity.entity_id)) : renderTable(data.entities),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: 1,
					alignItems: "center",
					flexWrap: "wrap",
					useFlexGap: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: !dayPage,
							onClick: () => setDayPage((page) => page - 1),
							children: "Previous days"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: { fontSize: 12 },
							children: [
								data.days[0] || "—",
								" to ",
								data.days.at(-1) || "—",
								" · ",
								data.total_days,
								" days"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: (dayPage + 1) * 7 >= data.total_days,
							onClick: () => setDayPage((page) => page + 1),
							children: "Next days"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: !entityPage,
							onClick: () => setEntityPage((page) => page - 1),
							children: "Previous entities"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: { fontSize: 12 },
							children: [
								data.entities.length ? entityPage * 10 + 1 : 0,
								"–",
								Math.min((entityPage + 1) * 10, data.total_entities),
								" of ",
								data.total_entities,
								" entities"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: (entityPage + 1) * 10 >= data.total_entities,
							onClick: () => setEntityPage((page) => page + 1),
							children: "Next entities"
						})
					]
				})
			] })
		]
	});
}
// src/pages/FrequencyReport/components/FrequencyEventTables.jsx
var ALL_THRESHOLDS = [
	{
		value: 49.5,
		label: "Min <49.5 Hz"
	},
	{
		value: 49.7,
		label: "Min <49.7 Hz"
	},
	{
		value: 49.9,
		label: "Min <49.9 Hz"
	}
];
var PRESETS = [
	{
		label: "All 3 Conditions (<49.5, <49.7, <49.9)",
		thresholds: [
			49.5,
			49.7,
			49.9
		]
	},
	{
		label: "<49.50 Hz Only",
		thresholds: [49.5]
	},
	{
		label: "<49.70 Hz Only",
		thresholds: [49.7]
	},
	{
		label: "<49.90 Hz Only",
		thresholds: [49.9]
	}
];
var ALL_CONSTITUENTS = [
	"Bihar",
	"Jharkhand",
	"Odisha",
	"West Bengal",
	"DVC"
];
function FrequencyEventTables({ result, sessionToken, saveBlob }) {
	const session = sessionToken || result?.session_token;
	const token = result?.result_token;
	const defaultStart = result?.summary?.analysis_start?.slice(0, 10) || "";
	const defaultEnd = result?.summary?.analysis_end?.slice(0, 10) || "";
	const [startDate, setStartDate] = (0, import_react.useState)(defaultStart);
	const [endDate, setEndDate] = (0, import_react.useState)(defaultEnd);
	const [selectedThresholds, setSelectedThresholds] = (0, import_react.useState)([
		49.5,
		49.7,
		49.9
	]);
	const [selectedConstituents, setSelectedConstituents] = (0, import_react.useState)(ALL_CONSTITUENTS);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [downloading, setDownloading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [tablesData, setTablesData] = (0, import_react.useState)(null);
	const [collapsedTables, setCollapsedTables] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		if (result?.summary?.analysis_start) setStartDate(result.summary.analysis_start.slice(0, 10));
		if (result?.summary?.analysis_end) setEndDate(result.summary.analysis_end.slice(0, 10));
	}, [
		result?.result_token,
		result?.summary?.analysis_start,
		result?.summary?.analysis_end
	]);
	const toggleThreshold = (val) => {
		setSelectedThresholds((prev) => prev.includes(val) ? prev.filter((t) => t !== val) : [...prev, val].sort((a, b) => a - b));
	};
	const toggleConstituent = (state) => {
		setSelectedConstituents((prev) => prev.includes(state) ? prev.filter((s) => s !== state) : [...prev, state]);
	};
	const toggleCollapse = (tableId) => {
		setCollapsedTables((prev) => ({
			...prev,
			[tableId]: !prev[tableId]
		}));
	};
	const setAllCollapsed = (collapsed) => {
		if (!tablesData?.tables) return;
		const next = {};
		tablesData.tables.forEach((t) => {
			next[t.table_id] = collapsed;
		});
		setCollapsedTables(next);
	};
	const handleGenerate = async (overrideThresholds = null) => {
		if (!session) {
			setError("Active session not found. Please upload or run an analysis first.");
			return;
		}
		const threshToUse = overrideThresholds || selectedThresholds;
		if (!threshToUse.length) {
			setError("Please select at least one frequency event threshold.");
			return;
		}
		if (!selectedConstituents.length) {
			setError("Please select at least one constituent.");
			return;
		}
		setLoading(true);
		setError("");
		try {
			const res = await API.getFrequencyEventTables({
				session_token: session,
				result_token: token,
				start_date: startDate || null,
				end_date: endDate || null,
				thresholds: threshToUse,
				constituents: selectedConstituents
			});
			setTablesData(res);
			const initialCollapse = {};
			(res?.tables || []).forEach((t) => {
				initialCollapse[t.table_id] = true;
			});
			setCollapsedTables(initialCollapse);
		} catch (err) {
			const msg = err?.response?.data?.detail || err.message;
			setError(msg);
		} finally {
			setLoading(false);
		}
	};
	const handleApplyPreset = (thresholds) => {
		setSelectedThresholds(thresholds);
		handleGenerate(thresholds);
	};
	const handleDownloadExcel = async () => {
		if (!session) return;
		setDownloading(true);
		setError("");
		try {
			const blob = await API.downloadFrequencyEventTablesExcel({
				session_token: session,
				result_token: token,
				start_date: startDate || null,
				end_date: endDate || null,
				thresholds: selectedThresholds,
				constituents: selectedConstituents
			});
			if (saveBlob) await saveBlob(blob, "Frequency_Event_Analysis_Tables.xlsx");
			else {
				const url = URL.createObjectURL(blob);
				const a = document.createElement("a");
				a.href = url;
				a.download = "Frequency_Event_Analysis_Tables.xlsx";
				document.body.appendChild(a);
				a.click();
				document.body.removeChild(a);
				URL.revokeObjectURL(url);
			}
		} catch (err) {
			let msg = err?.response?.data?.detail || err.message;
			if (err?.response?.data instanceof Blob) try {
				msg = JSON.parse(await err.response.data.text()).detail || msg;
			} catch {}
			setError(msg);
		} finally {
			setDownloading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		if (session && !tablesData && !loading && !error) handleGenerate();
	}, [session]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: { mt: 2 },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				elevation: 0,
				variant: "outlined",
				sx: {
					p: 2.5,
					borderRadius: 2.5,
					bgcolor: "#F8FAFC",
					borderColor: "#CBD5E1",
					mb: 3
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 16,
							fontWeight: 900,
							color: "#17365D",
							mb: .5
						},
						children: "Frequency Event Tables"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 12,
							color: "#64748B",
							mb: 2
						},
						children: "Identify continuous 1-minute frequency-dip events below operational thresholds with constituent Maximum Overdrawal (OD > 0 MW) and Average Deviation (signed MW)."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: { mb: 2 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 12,
								fontWeight: 800,
								color: "#334155",
								mb: 1
							},
							children: "Date Range"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1.5,
							alignItems: "center",
							flexWrap: "wrap",
							useFlexGap: true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
									value: startDate,
									onChange: (val) => setStartDate(val),
									placeholder: "Start Date",
									disabled: loading
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12,
										color: "#64748B"
									},
									children: "to"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
									value: endDate,
									onChange: (val) => setEndDate(val),
									placeholder: "End Date",
									disabled: loading
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: { mb: 2 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1,
							flexWrap: "wrap",
							useFlexGap: true,
							alignItems: "center",
							sx: { mb: 1 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 12,
									fontWeight: 800,
									color: "#334155",
									mr: .5
								},
								children: "Frequency Event Threshold:"
							}), PRESETS.map((p) => {
								const isSelected = p.thresholds.length === selectedThresholds.length && p.thresholds.every((val) => selectedThresholds.includes(val));
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									label: p.label,
									size: "small",
									clickable: true,
									variant: isSelected ? "filled" : "outlined",
									onClick: () => handleApplyPreset(p.thresholds),
									disabled: loading,
									sx: {
										fontWeight: 700,
										fontSize: 11,
										bgcolor: isSelected ? "#17365D" : "white",
										color: isSelected ? "white" : "#17365D",
										borderColor: isSelected ? "#17365D" : "#CBD5E1",
										"&:hover": { bgcolor: isSelected ? "#204B7D" : "#F1F5F9" }
									}
								}, p.label);
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
							direction: "row",
							spacing: 1,
							flexWrap: "wrap",
							useFlexGap: true,
							children: ALL_THRESHOLDS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
								control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									size: "small",
									checked: selectedThresholds.includes(t.value),
									onChange: () => toggleThreshold(t.value),
									disabled: loading
								}),
								label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12.5,
										fontWeight: 600
									},
									children: t.label
								})
							}, t.value))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: { mb: 2.5 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 12,
								fontWeight: 800,
								color: "#334155",
								mb: .5
							},
							children: "Constituents"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
							direction: "row",
							spacing: 1,
							flexWrap: "wrap",
							useFlexGap: true,
							children: ALL_CONSTITUENTS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
								control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									size: "small",
									checked: selectedConstituents.includes(c),
									onChange: () => toggleConstituent(c),
									disabled: loading
								}),
								label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12.5,
										fontWeight: 600
									},
									children: c
								})
							}, c))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1.5,
						alignItems: "center",
						flexWrap: "wrap",
						useFlexGap: true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							size: "small",
							startIcon: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
								size: 16,
								color: "inherit"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 16 }),
							disabled: loading || !selectedThresholds.length || !selectedConstituents.length,
							onClick: () => handleGenerate(),
							sx: {
								bgcolor: "#17365D",
								"&:hover": { bgcolor: "#204B7D" },
								fontWeight: 800,
								textTransform: "none",
								px: 2,
								py: .8
							},
							children: loading ? "Calculating Events…" : "Generate Event Tables"
						}), tablesData && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							size: "small",
							startIcon: downloading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
								size: 16,
								color: "inherit"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }),
							disabled: downloading,
							onClick: handleDownloadExcel,
							sx: {
								bgcolor: "#059669",
								"&:hover": { bgcolor: "#047857" },
								fontWeight: 800,
								textTransform: "none",
								px: 2,
								py: .8
							},
							children: downloading ? "Exporting…" : "Download Tables (.xlsx)"
						})]
					})
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "warning",
				sx: { mb: 3 },
				children: error
			}),
			loading && !tablesData && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				alignItems: "center",
				sx: { py: 6 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
					size: 36,
					sx: { color: "#17365D" }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: 1.5,
						fontSize: 13,
						color: "#64748B",
						fontWeight: 600
					},
					children: "Scanning 1-minute frequency data and identifying continuous event windows…"
				})]
			}),
			tablesData && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: { mb: 2 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					justifyContent: "space-between",
					alignItems: "center",
					flexWrap: "wrap",
					useFlexGap: true,
					sx: {
						p: 1.5,
						mb: 2,
						bgcolor: "#F8FAFC",
						border: "1px solid #E2E8F0",
						borderRadius: 2
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 12,
									fontWeight: 800,
									color: "#17365D"
								},
								children: "Table View Options:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								variant: "outlined",
								onClick: () => setAllCollapsed(false),
								sx: {
									textTransform: "none",
									py: .3,
									px: 1.2,
									fontSize: 11.5,
									fontWeight: 700
								},
								children: "Expand All"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								variant: "outlined",
								onClick: () => setAllCollapsed(true),
								sx: {
									textTransform: "none",
									py: .3,
									px: 1.2,
									fontSize: 11.5,
									fontWeight: 700
								},
								children: "Collapse All"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 11,
							color: "#64748B"
						},
						children: "Click any table header bar to toggle collapse/expand"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
					spacing: 3,
					children: tablesData.tables?.map((table) => {
						const constituents = table.constituents || ALL_CONSTITUENTS;
						const rows = table.rows || [];
						const isCollapsed = Boolean(collapsedTables[table.table_id]);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
							variant: "outlined",
							sx: {
								borderRadius: 2.5,
								overflow: "hidden",
								borderColor: "#CBD5E1",
								boxShadow: "0 2px 8px rgba(15, 23, 42, 0.05)"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								onClick: () => toggleCollapse(table.table_id),
								sx: {
									bgcolor: "#17365D",
									color: "white",
									p: 1.8,
									display: "flex",
									justifyContent: "space-between",
									alignItems: "center",
									flexWrap: "wrap",
									gap: 1.5,
									cursor: "pointer",
									userSelect: "none",
									"&:hover": { bgcolor: "#204B7D" },
									transition: "background-color 0.15s ease"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1.2,
									alignItems: "center",
									sx: { maxWidth: "80%" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
										size: "small",
										sx: {
											color: "white",
											p: .4
										},
										children: isCollapsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 18 })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 13.5,
											fontWeight: 900,
											lineHeight: 1.4
										},
										children: table.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 11,
											color: "#93C5FD"
										},
										children: isCollapsed ? "Collapsed — Click to expand" : "Expanded — Click to collapse"
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
									direction: "row",
									spacing: 1,
									alignItems: "center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											fontSize: 11.5,
											fontWeight: 700,
											bgcolor: "rgba(255,255,255,0.18)",
											px: 1.5,
											py: .4,
											borderRadius: 1,
											whiteSpace: "nowrap"
										},
										children: [
											table.total_events,
											" Event",
											table.total_events === 1 ? "" : "s",
											" (",
											table.total_minutes,
											" min)"
										]
									})
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
								in: !isCollapsed,
								timeout: "auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
									sx: { maxHeight: 600 },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
										size: "small",
										stickyHeader: true,
										sx: { "& td, & th": { borderBottom: "1px solid #E2E8F0" } },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableHead, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											sx: { bgcolor: "#204B7D" },
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													rowSpan: 2,
													align: "center",
													sx: {
														color: "white",
														fontWeight: 800,
														fontSize: 11.5,
														bgcolor: "#204B7D",
														width: 55,
														borderRight: "1px solid #336199",
														py: 1
													},
													children: "Sr. No"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													rowSpan: 2,
													align: "center",
													sx: {
														color: "white",
														fontWeight: 800,
														fontSize: 11.5,
														bgcolor: "#204B7D",
														width: 80,
														borderRight: "1px solid #336199",
														py: 1
													},
													children: "Date"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													rowSpan: 2,
													align: "center",
													sx: {
														color: "white",
														fontWeight: 800,
														fontSize: 11.5,
														bgcolor: "#204B7D",
														width: 105,
														borderRight: "1px solid #336199",
														py: 1
													},
													children: "Window (Hrs)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													rowSpan: 2,
													align: "center",
													sx: {
														color: "white",
														fontWeight: 800,
														fontSize: 11.5,
														bgcolor: "#204B7D",
														width: 90,
														borderRight: "1px solid #336199",
														py: 1
													},
													children: table.threshold_col_name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													rowSpan: 2,
													align: "center",
													sx: {
														color: "white",
														fontWeight: 800,
														fontSize: 11.5,
														bgcolor: "#204B7D",
														width: 90,
														borderRight: "1px solid #336199",
														py: 1
													},
													children: "Lowest (Hz)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													rowSpan: 2,
													align: "center",
													sx: {
														color: "white",
														fontWeight: 800,
														fontSize: 11.5,
														bgcolor: "#204B7D",
														width: 80,
														borderRight: "1px solid #336199",
														py: 1
													},
													children: "At (Hrs)"
												}),
												constituents.map((state) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													colSpan: 2,
													align: "center",
													sx: {
														color: "white",
														fontWeight: 800,
														fontSize: 12,
														bgcolor: "#204B7D",
														borderRight: "1px solid #336199",
														py: .8
													},
													children: state
												}, state))
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, {
											sx: { bgcolor: "#2B5E99" },
											children: constituents.map((state) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												component: "span",
												sx: { display: "contents" },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													align: "right",
													sx: {
														color: "white",
														fontWeight: 800,
														fontSize: 10.5,
														bgcolor: "#2B5E99",
														py: .6,
														width: 70
													},
													children: "Max OD"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													align: "right",
													sx: {
														color: "white",
														fontWeight: 800,
														fontSize: 10.5,
														bgcolor: "#2B5E99",
														py: .6,
														width: 70,
														borderRight: "1px solid #3d72b0"
													},
													children: "Avg Dev"
												})]
											}, state))
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
											colSpan: 6 + constituents.length * 2,
											align: "center",
											sx: {
												py: 3,
												color: "#64748B",
												fontSize: 13
											},
											children: [
												"No continuous frequency dips below ",
												table.threshold_display,
												" Hz recorded in the selected period."
											]
										}) }) : rows.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											sx: {
												bgcolor: idx % 2 ? "#F8FAFC" : "#FFFFFF",
												"&:hover": { bgcolor: "#F1F5F9" }
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													align: "center",
													sx: {
														fontWeight: 800,
														fontSize: 11.5,
														py: .6
													},
													children: row.sr_no
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													align: "center",
													sx: {
														fontSize: 11.5,
														py: .6,
														whiteSpace: "nowrap"
													},
													children: row.date
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													align: "center",
													sx: {
														fontSize: 11.5,
														py: .6,
														fontFamily: "monospace"
													},
													children: row.window_hrs
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													align: "right",
													sx: {
														fontWeight: 800,
														fontSize: 11.5,
														py: .6
													},
													children: row.duration_min
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													align: "right",
													sx: {
														fontWeight: 900,
														color: "#DC2626",
														fontSize: 11.5,
														py: .6
													},
													children: row.lowest_freq?.toFixed(3)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													align: "center",
													sx: {
														fontSize: 11.5,
														py: .6,
														fontFamily: "monospace"
													},
													children: row.lowest_at_time
												}),
												constituents.map((state) => {
													const cData = row.constituents_data?.[state] || {};
													const maxOd = cData.max_od;
													const avgDev = cData.avg_dev;
													const hasOd = maxOd !== "–" && maxOd != null;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
														component: "span",
														sx: { display: "contents" },
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
															align: "right",
															sx: {
																fontSize: 11.5,
																fontWeight: hasOd ? 800 : 500,
																color: hasOd ? "#B91C1C" : "#64748B",
																py: .6
															},
															children: maxOd ?? "–"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
															align: "right",
															sx: {
																fontSize: 11.5,
																py: .6,
																borderRight: "1px solid #E2E8F0",
																fontWeight: 600
															},
															children: avgDev ?? "–"
														})]
													}, state);
												})
											]
										}, row.sr_no)) })]
									})
								})
							})]
						}, table.table_id);
					})
				})]
			})
		]
	});
}
// src/pages/FrequencyReport/components/FrequencyCurvesPanel.jsx
var PRESET_COMPARISONS = [
	{
		id: "sep",
		label: "September 2026",
		start_date: "2026-09-01",
		end_date: "2026-09-30"
	},
	{
		id: "sep_oct8",
		label: "01 Sep – 08 Oct 2026",
		start_date: "2026-09-01",
		end_date: "2026-10-08"
	},
	{
		id: "oct",
		label: "October 2026",
		start_date: "2026-10-01",
		end_date: "2026-10-31"
	}
];
function FrequencyCurvesPanel({ result, sessionToken, saveBlob }) {
	const session = sessionToken || result?.session_token;
	const token = result?.result_token;
	const defaultStart = result?.summary?.analysis_start?.slice(0, 10) || "2026-09-01";
	const defaultEnd = result?.summary?.analysis_end?.slice(0, 10) || "2026-10-31";
	const [startDate, setStartDate] = (0, import_react.useState)(defaultStart);
	const [endDate, setEndDate] = (0, import_react.useState)(defaultEnd);
	const [selectedComparisons, setSelectedComparisons] = (0, import_react.useState)([
		"sep",
		"sep_oct8",
		"oct"
	]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [downloadingZip, setDownloadingZip] = (0, import_react.useState)(false);
	const [downloadingCurve, setDownloadingCurve] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [curvesData, setCurvesData] = (0, import_react.useState)(null);
	const [enlargedModal, setEnlargedModal] = (0, import_react.useState)(null);
	const [showDailyTable, setShowDailyTable] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (result?.summary?.analysis_start) setStartDate(result.summary.analysis_start.slice(0, 10));
		if (result?.summary?.analysis_end) setEndDate(result.summary.analysis_end.slice(0, 10));
	}, [result?.summary?.analysis_start, result?.summary?.analysis_end]);
	const fetchCurves = async (overrideStart = null, overrideEnd = null, overrideComps = null) => {
		if (!session) {
			setError("Active session not found. Please upload or run an analysis first.");
			return;
		}
		setLoading(true);
		setError("");
		const sDate = overrideStart !== null ? overrideStart : startDate;
		const eDate = overrideEnd !== null ? overrideEnd : endDate;
		const comps = overrideComps !== null ? overrideComps : selectedComparisons;
		const activeComparisonObjects = PRESET_COMPARISONS.filter((p) => comps.includes(p.id)).map((p) => ({
			label: p.label,
			start_date: p.start_date,
			end_date: p.end_date
		}));
		try {
			const res = await API.getFrequencyCurves({
				session_token: session,
				result_token: token,
				start_date: sDate || null,
				end_date: eDate || null,
				comparison_periods: activeComparisonObjects.length > 0 ? activeComparisonObjects : null,
				dpi: 300
			});
			setCurvesData(res);
		} catch (err) {
			const msg = err?.response?.data?.detail || err.message;
			setError(msg);
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		if (session && !curvesData && !loading && !error) fetchCurves();
	}, [session]);
	const handleDownloadSingle = async (curveType, filename) => {
		if (!session) return;
		setDownloadingCurve(curveType);
		setError("");
		const activeComparisonObjects = PRESET_COMPARISONS.filter((p) => selectedComparisons.includes(p.id)).map((p) => ({
			label: p.label,
			start_date: p.start_date,
			end_date: p.end_date
		}));
		try {
			const blob = await API.downloadFrequencyCurvePlot(curveType, {
				session_token: session,
				result_token: token,
				start_date: startDate || null,
				end_date: endDate || null,
				comparison_periods: activeComparisonObjects.length > 0 ? activeComparisonObjects : null,
				dpi: 400
			});
			if (saveBlob) await saveBlob(blob, filename);
			else {
				const url = URL.createObjectURL(blob);
				const a = document.createElement("a");
				a.href = url;
				a.download = filename;
				document.body.appendChild(a);
				a.click();
				document.body.removeChild(a);
				URL.revokeObjectURL(url);
			}
		} catch (err) {
			let msg = err?.response?.data?.detail || err.message;
			if (err?.response?.data instanceof Blob) try {
				msg = JSON.parse(await err.response.data.text()).detail || msg;
			} catch {}
			setError(msg);
		} finally {
			setDownloadingCurve("");
		}
	};
	const handleDownloadZip = async () => {
		if (!session) return;
		setDownloadingZip(true);
		setError("");
		const activeComparisonObjects = PRESET_COMPARISONS.filter((p) => selectedComparisons.includes(p.id)).map((p) => ({
			label: p.label,
			start_date: p.start_date,
			end_date: p.end_date
		}));
		try {
			const blob = await API.downloadFrequencyCurvesZip({
				session_token: session,
				result_token: token,
				start_date: startDate || null,
				end_date: endDate || null,
				comparison_periods: activeComparisonObjects.length > 0 ? activeComparisonObjects : null,
				dpi: 400
			});
			if (saveBlob) await saveBlob(blob, "Frequency_Analysis_Curves.zip");
			else {
				const url = URL.createObjectURL(blob);
				const a = document.createElement("a");
				a.href = url;
				a.download = "Frequency_Analysis_Curves.zip";
				document.body.appendChild(a);
				a.click();
				document.body.removeChild(a);
				URL.revokeObjectURL(url);
			}
		} catch (err) {
			let msg = err?.response?.data?.detail || err.message;
			if (err?.response?.data instanceof Blob) try {
				msg = JSON.parse(await err.response.data.text()).detail || msg;
			} catch {}
			setError(msg);
		} finally {
			setDownloadingZip(false);
		}
	};
	const handleApplyPreset = (s, e) => {
		setStartDate(s);
		setEndDate(e);
		fetchCurves(s, e);
	};
	const toggleComparison = (id) => {
		const next = selectedComparisons.includes(id) ? selectedComparisons.filter((item) => item !== id) : [...selectedComparisons, id];
		setSelectedComparisons(next);
	};
	const statsG1 = curvesData?.statistics?.daily_min_duration;
	const statsG2 = curvesData?.statistics?.duration_curve;
	const statsG3 = curvesData?.statistics?.daily_profile;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: { mt: 2 },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				elevation: 0,
				variant: "outlined",
				sx: {
					p: 2.5,
					borderRadius: 2.5,
					bgcolor: "#F8FAFC",
					borderColor: "#CBD5E1",
					mb: 3
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						justifyContent: "space-between",
						alignItems: "flex-start",
						flexWrap: "wrap",
						useFlexGap: true,
						sx: { mb: 1 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 17,
								fontWeight: 900,
								color: "#17365D",
								mb: .5
							},
							children: "Frequency Analysis Curves (ERLDC / GRID-INDIA Publication)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 12,
								color: "#64748B",
								maxWidth: 920
							},
							children: "Three publication-ready analytical frequency curves computed strictly from continuous 1-minute SCADA frequency data for monthly and long-period operational reporting."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1,
							sx: { mt: {
								xs: 1.5,
								sm: 0
							} },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								size: "small",
								startIcon: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
									size: 14,
									color: "inherit"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 14 }),
								onClick: () => fetchCurves(),
								disabled: loading,
								sx: {
									bgcolor: "#17365D",
									"&:hover": { bgcolor: "#0f243e" },
									fontWeight: 700,
									textTransform: "none",
									fontSize: 12.5,
									px: 2
								},
								children: loading ? "Generating Curves…" : "Generate Curves"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outlined",
								size: "small",
								startIcon: downloadingZip ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileArchive, { size: 14 }),
								onClick: handleDownloadZip,
								disabled: loading || downloadingZip || !curvesData,
								sx: {
									borderColor: "#059669",
									color: "#059669",
									"&:hover": {
										borderColor: "#047857",
										bgcolor: "#ECFDF5"
									},
									fontWeight: 700,
									textTransform: "none",
									fontSize: 12.5
								},
								children: downloadingZip ? "Packaging…" : "Download All Curves (ZIP)"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, { sx: {
						my: 1.5,
						borderColor: "#E2E8F0"
					} }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: { mb: 2 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 12,
								fontWeight: 800,
								color: "#334155",
								mb: 1
							},
							children: "Primary Analysis Period (Applies to all 3 graphs)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1.5,
							alignItems: "center",
							flexWrap: "wrap",
							useFlexGap: true,
							sx: { mb: 1 },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
									value: startDate,
									onChange: (val) => setStartDate(val),
									placeholder: "Start Date",
									disabled: loading
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12,
										color: "#64748B"
									},
									children: "to"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
									value: endDate,
									onChange: (val) => setEndDate(val),
									placeholder: "End Date",
									disabled: loading
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: .8,
									alignItems: "center",
									flexWrap: "wrap",
									useFlexGap: true,
									sx: { ml: { sm: 1 } },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 11,
												fontWeight: 700,
												color: "#64748B",
												mr: .5
											},
											children: "Presets:"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											label: "Full Period (Sep–Oct)",
											size: "small",
											clickable: true,
											variant: startDate === "2026-09-01" && endDate === "2026-10-31" ? "filled" : "outlined",
											onClick: () => handleApplyPreset("2026-09-01", "2026-10-31"),
											disabled: loading,
											sx: {
												fontSize: 11,
												fontWeight: 700
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											label: "September 2026",
											size: "small",
											clickable: true,
											variant: startDate === "2026-09-01" && endDate === "2026-09-30" ? "filled" : "outlined",
											onClick: () => handleApplyPreset("2026-09-01", "2026-09-30"),
											disabled: loading,
											sx: {
												fontSize: 11,
												fontWeight: 700
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											label: "01 Sep – 08 Oct 2026",
											size: "small",
											clickable: true,
											variant: startDate === "2026-09-01" && endDate === "2026-10-08" ? "filled" : "outlined",
											onClick: () => handleApplyPreset("2026-09-01", "2026-10-08"),
											disabled: loading,
											sx: {
												fontSize: 11,
												fontWeight: 700
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											label: "October 2026",
											size: "small",
											clickable: true,
											variant: startDate === "2026-10-01" && endDate === "2026-10-31" ? "filled" : "outlined",
											onClick: () => handleApplyPreset("2026-10-01", "2026-10-31"),
											disabled: loading,
											sx: {
												fontSize: 11,
												fontWeight: 700
											}
										})
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							bgcolor: "#FFFFFF",
							p: 1.5,
							borderRadius: 1.5,
							border: "1px solid #E2E8F0"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							alignItems: "center",
							spacing: 1,
							sx: { mb: .8 },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {
									size: 15,
									color: "#17365D"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12,
										fontWeight: 800,
										color: "#17365D"
									},
									children: "Graph 2 Multi-Period Comparison Overlays:"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 11,
										color: "#64748B"
									},
									children: "(Select benchmark periods to compare cumulative frequency distribution against primary curve)"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1.5,
							flexWrap: "wrap",
							useFlexGap: true,
							alignItems: "center",
							children: [PRESET_COMPARISONS.map((comp) => {
								const isChecked = selectedComparisons.includes(comp.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
									control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										size: "small",
										checked: isChecked,
										onChange: () => toggleComparison(comp.id),
										disabled: loading
									}),
									label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 11.5,
											fontWeight: isChecked ? 700 : 500,
											color: isChecked ? "#17365D" : "#475569"
										},
										children: comp.label
									})
								}, comp.id);
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								variant: "text",
								onClick: () => fetchCurves(),
								disabled: loading,
								sx: {
									fontSize: 11,
									textTransform: "none",
									color: "#17365D",
									fontWeight: 700
								},
								children: "Update Graph 2 Overlays"
							})]
						})]
					})
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "error",
				sx: { mb: 3 },
				children: error
			}),
			loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				alignItems: "center",
				sx: { py: 6 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
					size: 36,
					sx: { color: "#17365D" }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: 2,
						fontSize: 13,
						fontWeight: 700,
						color: "#475569"
					},
					children: "Computing 1-minute frequency duration distributions and rendering publication graphs…"
				})]
			}),
			!loading && curvesData && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				spacing: 4,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						elevation: 0,
						variant: "outlined",
						sx: {
							p: 2.5,
							borderRadius: 2.5,
							borderColor: "#CBD5E1",
							bgcolor: "#FFFFFF",
							boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.05)"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								justifyContent: "space-between",
								alignItems: "center",
								flexWrap: "wrap",
								useFlexGap: true,
								sx: { mb: 1.5 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1,
									alignItems: "center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 15.5,
											fontWeight: 900,
											color: "#17365D"
										},
										children: "Graph 1 – Daily Minimum Frequency & Low-Frequency Duration"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										label: curvesData.period || "Selected Period",
										size: "small",
										sx: {
											fontSize: 11,
											fontWeight: 700,
											bgcolor: "#EFF6FF",
											color: "#1D4ED8",
											borderColor: "#BFDBFE"
										},
										variant: "outlined"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 11.5,
										color: "#64748B",
										mt: .3
									},
									children: "Combined two-panel chart: Upper panel shows daily minimum frequency line with reference levels (49.90, 49.50, 49.40 Hz) and reported UFR events. Lower panel shows stacked duration bars for low-frequency bands with month transition separators."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "outlined",
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { size: 13 }),
										onClick: () => setEnlargedModal({
											title: "Daily Minimum Frequency & Low-Frequency Duration",
											imgUri: curvesData.plots_base64.daily_min_duration,
											curveType: "daily_min_duration",
											filename: "Daily_Minimum_and_Duration.png"
										}),
										sx: {
											textTransform: "none",
											fontSize: 11.5,
											fontWeight: 700
										},
										children: "Enlarge"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "contained",
										startIcon: downloadingCurve === "daily_min_duration" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
											size: 13,
											color: "inherit"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 13 }),
										onClick: () => handleDownloadSingle("daily_min_duration", "Daily_Minimum_and_Duration.png"),
										disabled: downloadingCurve === "daily_min_duration",
										sx: {
											bgcolor: "#17365D",
											"&:hover": { bgcolor: "#0f243e" },
											textTransform: "none",
											fontSize: 11.5,
											fontWeight: 700
										},
										children: "Download PNG (400 DPI)"
									})]
								})]
							}),
							statsG1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "grid",
									gridTemplateColumns: {
										xs: "repeat(2, 1fr)",
										sm: "repeat(5, 1fr)"
									},
									gap: 1.5,
									mb: 2,
									p: 1.5,
									bgcolor: "#F8FAFC",
									borderRadius: 1.5,
									border: "1px solid #E2E8F0"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 10.5,
											color: "#64748B",
											textTransform: "uppercase",
											fontWeight: 700
										},
										children: "Days Analyzed"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											fontSize: 16,
											fontWeight: 900,
											color: "#17365D"
										},
										children: [statsG1.days_analyzed, " Days"]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 10.5,
												color: "#64748B",
												textTransform: "uppercase",
												fontWeight: 700
											},
											children: "Absolute Lowest Min"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 16,
												fontWeight: 900,
												color: "#DC2626"
											},
											children: [statsG1.min_frequency?.toFixed(3), " Hz"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 10,
												color: "#94A3B8"
											},
											children: ["on ", statsG1.min_frequency_date]
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 10.5,
												color: "#64748B",
												textTransform: "uppercase",
												fontWeight: 700
											},
											children: "Days Min < 49.90 Hz"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 16,
												fontWeight: 900,
												color: "#7B2CBF"
											},
											children: [statsG1.days_below_49_90, " Days"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 10,
												color: "#94A3B8"
											},
											children: [
												"(",
												statsG1.days_analyzed > 0 ? (statsG1.days_below_49_90 / statsG1.days_analyzed * 100).toFixed(1) : 0,
												"%)"
											]
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 10.5,
												color: "#64748B",
												textTransform: "uppercase",
												fontWeight: 700
											},
											children: "Days Min < 49.50 Hz"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 16,
												fontWeight: 900,
												color: "#EA580C"
											},
											children: [statsG1.days_below_49_50, " Days"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 10,
												color: "#94A3B8"
											},
											children: "(Severe dip condition)"
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 10.5,
												color: "#64748B",
												textTransform: "uppercase",
												fontWeight: 700
											},
											children: "UFR Events Reported"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 16,
												fontWeight: 900,
												color: "#B91C1C"
											},
											children: [statsG1.ufr_events_count, " Events"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 10,
												color: "#94A3B8"
											},
											children: "Stage 1 (49.50) / Stage 2 (49.40)"
										})
									] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									width: "100%",
									borderRadius: 1.5,
									border: "1px solid #E2E8F0",
									bgcolor: "#FFFFFF",
									p: 1,
									textAlign: "center",
									cursor: "zoom-in"
								},
								onClick: () => setEnlargedModal({
									title: "Daily Minimum Frequency & Low-Frequency Duration",
									imgUri: curvesData.plots_base64.daily_min_duration,
									curveType: "daily_min_duration",
									filename: "Daily_Minimum_and_Duration.png"
								}),
								title: "Click to view full-resolution plot",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									component: "img",
									src: curvesData.plots_base64.daily_min_duration,
									alt: "Daily Minimum Frequency and Low-Frequency Duration",
									sx: {
										width: "100%",
										maxHeight: 640,
										objectFit: "contain",
										display: "block",
										margin: "0 auto"
									}
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: { mt: 2 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									variant: "text",
									startIcon: showDailyTable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 14 }),
									onClick: () => setShowDailyTable((v) => !v),
									sx: {
										textTransform: "none",
										fontSize: 11.5,
										fontWeight: 700,
										color: "#17365D"
									},
									children: showDailyTable ? "Hide Daily Breakdown Table" : "View Daily Minimum & Band Duration Breakdown Table"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
									in: showDailyTable,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
										sx: {
											mt: 1.5,
											maxHeight: 360,
											border: "1px solid #E2E8F0",
											borderRadius: 1.5
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
											size: "small",
											stickyHeader: true,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
												sx: { bgcolor: "#17365D" },
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
														sx: {
															color: "white",
															fontWeight: 800,
															fontSize: 11,
															py: .8,
															bgcolor: "#17365D"
														},
														children: "Date"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
														sx: {
															color: "white",
															fontWeight: 800,
															fontSize: 11,
															py: .8,
															bgcolor: "#17365D"
														},
														children: "Min Freq (Hz)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
														sx: {
															color: "white",
															fontWeight: 800,
															fontSize: 11,
															py: .8,
															bgcolor: "#17365D"
														},
														children: "Time of Min"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
														sx: {
															color: "white",
															fontWeight: 800,
															fontSize: 11,
															py: .8,
															bgcolor: "#17365D"
														},
														children: "<49.50 Hz (% & min)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
														sx: {
															color: "white",
															fontWeight: 800,
															fontSize: 11,
															py: .8,
															bgcolor: "#17365D"
														},
														children: "49.50–49.70 Hz (%)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
														sx: {
															color: "white",
															fontWeight: 800,
															fontSize: 11,
															py: .8,
															bgcolor: "#17365D"
														},
														children: "49.70–49.85 Hz (%)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
														sx: {
															color: "white",
															fontWeight: 800,
															fontSize: 11,
															py: .8,
															bgcolor: "#17365D"
														},
														children: "49.85–49.90 Hz (%)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
														sx: {
															color: "white",
															fontWeight: 800,
															fontSize: 11,
															py: .8,
															bgcolor: "#17365D"
														},
														children: "Total <49.90 Hz (%)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
														sx: {
															color: "white",
															fontWeight: 800,
															fontSize: 11,
															py: .8,
															bgcolor: "#17365D"
														},
														children: "UFR Event"
													})
												]
											}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: statsG1?.daily_records?.map((r) => {
												const isSevere = r.min_freq < 49.5;
												const hasUfr = r.ufr_reported;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
													hover: true,
													sx: {
														bgcolor: isSevere ? "#FEF2F2" : "inherit",
														"&:hover": { bgcolor: "#F1F5F9" }
													},
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
															sx: {
																fontSize: 11,
																fontWeight: 700,
																py: .5
															},
															children: r.date
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
															sx: {
																fontSize: 11,
																fontWeight: 800,
																py: .5,
																color: r.min_freq < 49.5 ? "#DC2626" : r.min_freq < 49.9 ? "#B45309" : "#059669"
															},
															children: r.min_freq?.toFixed(3)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
															sx: {
																fontSize: 11,
																py: .5,
																color: "#64748B"
															},
															children: r.time_of_min || "—"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
															sx: {
																fontSize: 11,
																py: .5,
																color: r.pct_below_49_50 > 0 ? "#DC2626" : "#64748B",
																fontWeight: r.pct_below_49_50 > 0 ? 700 : 400
															},
															children: [
																r.pct_below_49_50?.toFixed(2),
																"% (",
																r.min_below_49_50 || 0,
																" m)"
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
															sx: {
																fontSize: 11,
																py: .5
															},
															children: [r.pct_49_50_49_70?.toFixed(2), "%"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
															sx: {
																fontSize: 11,
																py: .5
															},
															children: [r.pct_49_70_49_85?.toFixed(2), "%"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
															sx: {
																fontSize: 11,
																py: .5
															},
															children: [r.pct_49_85_49_90?.toFixed(2), "%"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
															sx: {
																fontSize: 11,
																py: .5,
																fontWeight: 800,
																color: r.pct_total_below_49_90 > 2 ? "#9333EA" : "#17365D"
															},
															children: [r.pct_total_below_49_90?.toFixed(2), "%"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
															sx: {
																fontSize: 11,
																py: .5
															},
															children: hasUfr ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
																label: "Reported",
																size: "small",
																sx: {
																	fontSize: 10,
																	height: 20,
																	bgcolor: "#DC2626",
																	color: "white",
																	fontWeight: 700
																}
															}) : "—"
														})
													]
												}, r.date);
											}) })]
										})
									})
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						elevation: 0,
						variant: "outlined",
						sx: {
							p: 2.5,
							borderRadius: 2.5,
							borderColor: "#CBD5E1",
							bgcolor: "#FFFFFF",
							boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.05)"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								justifyContent: "space-between",
								alignItems: "center",
								flexWrap: "wrap",
								useFlexGap: true,
								sx: { mb: 1.5 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1,
									alignItems: "center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 15.5,
											fontWeight: 900,
											color: "#17365D"
										},
										children: "Graph 2 – Frequency Duration Curve / Cumulative Distribution"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										label: "P(Frequency ≤ f)",
										size: "small",
										sx: {
											fontSize: 11,
											fontWeight: 700,
											bgcolor: "#F0FDF4",
											color: "#166534",
											borderColor: "#BBF7D0"
										},
										variant: "outlined"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 11.5,
										color: "#64748B",
										mt: .3
									},
									children: "X-axis: Frequency (Hz), Y-axis: Share of time below frequency (%). Highlighting IEGC normal band (49.90–50.05 Hz), key operational threshold lines, and multi-period comparisons."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "outlined",
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { size: 13 }),
										onClick: () => setEnlargedModal({
											title: "Frequency Duration Curve / Cumulative Distribution",
											imgUri: curvesData.plots_base64.duration_curve,
											curveType: "duration_curve",
											filename: "Frequency_Duration_Curve.png"
										}),
										sx: {
											textTransform: "none",
											fontSize: 11.5,
											fontWeight: 700
										},
										children: "Enlarge"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "contained",
										startIcon: downloadingCurve === "duration_curve" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
											size: 13,
											color: "inherit"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 13 }),
										onClick: () => handleDownloadSingle("duration_curve", "Frequency_Duration_Curve.png"),
										disabled: downloadingCurve === "duration_curve",
										sx: {
											bgcolor: "#17365D",
											"&:hover": { bgcolor: "#0f243e" },
											textTransform: "none",
											fontSize: 11.5,
											fontWeight: 700
										},
										children: "Download PNG (400 DPI)"
									})]
								})]
							}),
							statsG2?.primary_curve?.thresholds && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: { mb: 2 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										fontSize: 11,
										fontWeight: 800,
										color: "#64748B",
										textTransform: "uppercase",
										mb: 1
									},
									children: [
										"Dynamically Calculated Thresholds (",
										statsG2.primary_curve.label || "Selected Period",
										"):"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										display: "grid",
										gridTemplateColumns: {
											xs: "repeat(2, 1fr)",
											sm: "repeat(6, 1fr)"
										},
										gap: 1.5
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												p: 1.2,
												bgcolor: "#FEF2F2",
												borderRadius: 1.5,
												border: "1px solid #FECACA"
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 10,
														fontWeight: 800,
														color: "#991B1B"
													},
													children: "Below 49.50 Hz"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													sx: {
														fontSize: 16,
														fontWeight: 900,
														color: "#DC2626"
													},
													children: [statsG2.primary_curve.thresholds["49.50"]?.percentage?.toFixed(2), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													sx: {
														fontSize: 9.5,
														color: "#7F1D1D"
													},
													children: [statsG2.primary_curve.thresholds["49.50"]?.count?.toLocaleString(), " minutes"]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												p: 1.2,
												bgcolor: "#FFF7ED",
												borderRadius: 1.5,
												border: "1px solid #FFEDD5"
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 10,
														fontWeight: 800,
														color: "#9A3412"
													},
													children: "Below 49.70 Hz"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													sx: {
														fontSize: 16,
														fontWeight: 900,
														color: "#EA580C"
													},
													children: [statsG2.primary_curve.thresholds["49.70"]?.percentage?.toFixed(2), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													sx: {
														fontSize: 9.5,
														color: "#7C2D12"
													},
													children: [statsG2.primary_curve.thresholds["49.70"]?.count?.toLocaleString(), " minutes"]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												p: 1.2,
												bgcolor: "#FAF5FF",
												borderRadius: 1.5,
												border: "1px solid #F3E8FF"
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 10,
														fontWeight: 800,
														color: "#6B21A8"
													},
													children: "Below 49.90 Hz"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													sx: {
														fontSize: 16,
														fontWeight: 900,
														color: "#7B2CBF"
													},
													children: [statsG2.primary_curve.thresholds["49.90"]?.percentage?.toFixed(2), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 9.5,
														color: "#581C87"
													},
													children: "IEGC lower band"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												p: 1.2,
												bgcolor: "#EFF6FF",
												borderRadius: 1.5,
												border: "1px solid #DBEAFE"
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 10,
														fontWeight: 800,
														color: "#1E40AF"
													},
													children: "Below 50.00 Hz"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													sx: {
														fontSize: 16,
														fontWeight: 900,
														color: "#2563EB"
													},
													children: [statsG2.primary_curve.thresholds["50.00"]?.percentage?.toFixed(2), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 9.5,
														color: "#1E3A8A"
													},
													children: "Nominal grid center"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												p: 1.2,
												bgcolor: "#F0FDF4",
												borderRadius: 1.5,
												border: "1px solid #DCFCE7"
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 10,
														fontWeight: 800,
														color: "#166534"
													},
													children: "Below 50.05 Hz"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													sx: {
														fontSize: 16,
														fontWeight: 900,
														color: "#16A34A"
													},
													children: [statsG2.primary_curve.thresholds["50.05"]?.percentage?.toFixed(2), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 9.5,
														color: "#14532D"
													},
													children: "IEGC upper band"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												p: 1.2,
												bgcolor: "#ECFDF5",
												borderRadius: 1.5,
												border: "1px solid #A7F3D0"
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 10,
														fontWeight: 800,
														color: "#065F46"
													},
													children: "Within IEGC Band"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													sx: {
														fontSize: 16,
														fontWeight: 900,
														color: "#059669"
													},
													children: [((statsG2.primary_curve.thresholds["50.05"]?.percentage || 0) - (statsG2.primary_curve.thresholds["49.90"]?.percentage || 0)).toFixed(2), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 9.5,
														color: "#064E3B"
													},
													children: "49.90–50.05 Hz"
												})
											]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									width: "100%",
									borderRadius: 1.5,
									border: "1px solid #E2E8F0",
									bgcolor: "#FFFFFF",
									p: 1,
									textAlign: "center",
									cursor: "zoom-in"
								},
								onClick: () => setEnlargedModal({
									title: "Frequency Duration Curve / Cumulative Distribution",
									imgUri: curvesData.plots_base64.duration_curve,
									curveType: "duration_curve",
									filename: "Frequency_Duration_Curve.png"
								}),
								title: "Click to view full-resolution plot",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									component: "img",
									src: curvesData.plots_base64.duration_curve,
									alt: "Frequency Duration Curve",
									sx: {
										width: "100%",
										maxHeight: 640,
										objectFit: "contain",
										display: "block",
										margin: "0 auto"
									}
								})
							}),
							statsG2?.comparison_curves?.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: { mt: 2 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 11.5,
										fontWeight: 800,
										color: "#334155",
										mb: 1
									},
									children: "Comparison Period Threshold Breakdown:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
									sx: {
										border: "1px solid #E2E8F0",
										borderRadius: 1.5
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
										size: "small",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											sx: { bgcolor: "#17365D" },
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														color: "white",
														fontWeight: 800,
														fontSize: 11,
														py: .8,
														bgcolor: "#17365D"
													},
													children: "Period"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														color: "white",
														fontWeight: 800,
														fontSize: 11,
														py: .8,
														bgcolor: "#17365D"
													},
													children: "Minutes"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														color: "white",
														fontWeight: 800,
														fontSize: 11,
														py: .8,
														bgcolor: "#17365D"
													},
													children: "<49.50 Hz (%)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														color: "white",
														fontWeight: 800,
														fontSize: 11,
														py: .8,
														bgcolor: "#17365D"
													},
													children: "<49.70 Hz (%)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														color: "white",
														fontWeight: 800,
														fontSize: 11,
														py: .8,
														bgcolor: "#17365D"
													},
													children: "<49.90 Hz (%)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														color: "white",
														fontWeight: 800,
														fontSize: 11,
														py: .8,
														bgcolor: "#17365D"
													},
													children: "<50.00 Hz (%)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														color: "white",
														fontWeight: 800,
														fontSize: 11,
														py: .8,
														bgcolor: "#17365D"
													},
													children: "<50.05 Hz (%)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														color: "white",
														fontWeight: 800,
														fontSize: 11,
														py: .8,
														bgcolor: "#17365D"
													},
													children: "In Band (49.90–50.05)"
												})
											]
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [statsG2.primary_curve && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											sx: { bgcolor: "#F8FAFC" },
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: {
														fontSize: 11,
														fontWeight: 800,
														color: "#17365D",
														py: .6
													},
													children: [statsG2.primary_curve.label, " (Primary)"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														fontSize: 11,
														py: .6
													},
													children: statsG2.primary_curve.total_points?.toLocaleString()
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: {
														fontSize: 11,
														py: .6,
														fontWeight: 700,
														color: "#DC2626"
													},
													children: [statsG2.primary_curve.thresholds["49.50"]?.percentage?.toFixed(2), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: {
														fontSize: 11,
														py: .6,
														fontWeight: 700,
														color: "#EA580C"
													},
													children: [statsG2.primary_curve.thresholds["49.70"]?.percentage?.toFixed(2), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: {
														fontSize: 11,
														py: .6,
														fontWeight: 700,
														color: "#7B2CBF"
													},
													children: [statsG2.primary_curve.thresholds["49.90"]?.percentage?.toFixed(2), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: {
														fontSize: 11,
														py: .6,
														fontWeight: 700,
														color: "#2563EB"
													},
													children: [statsG2.primary_curve.thresholds["50.00"]?.percentage?.toFixed(2), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: {
														fontSize: 11,
														py: .6,
														fontWeight: 700,
														color: "#16A34A"
													},
													children: [statsG2.primary_curve.thresholds["50.05"]?.percentage?.toFixed(2), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: {
														fontSize: 11,
														py: .6,
														fontWeight: 800,
														color: "#059669"
													},
													children: [((statsG2.primary_curve.thresholds["50.05"]?.percentage || 0) - (statsG2.primary_curve.thresholds["49.90"]?.percentage || 0)).toFixed(2), "%"]
												})
											]
										}), statsG2.comparison_curves.map((comp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											hover: true,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														fontSize: 11,
														fontWeight: 700,
														color: "#334155",
														py: .6
													},
													children: comp.label
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														fontSize: 11,
														py: .6
													},
													children: comp.total_points?.toLocaleString()
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: {
														fontSize: 11,
														py: .6
													},
													children: [comp.thresholds["49.50"]?.percentage?.toFixed(2), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: {
														fontSize: 11,
														py: .6
													},
													children: [comp.thresholds["49.70"]?.percentage?.toFixed(2), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: {
														fontSize: 11,
														py: .6
													},
													children: [comp.thresholds["49.90"]?.percentage?.toFixed(2), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: {
														fontSize: 11,
														py: .6
													},
													children: [comp.thresholds["50.00"]?.percentage?.toFixed(2), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: {
														fontSize: 11,
														py: .6
													},
													children: [comp.thresholds["50.05"]?.percentage?.toFixed(2), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: {
														fontSize: 11,
														py: .6,
														fontWeight: 700,
														color: "#059669"
													},
													children: [((comp.thresholds["50.05"]?.percentage || 0) - (comp.thresholds["49.90"]?.percentage || 0)).toFixed(2), "%"]
												})
											]
										}, comp.label))] })]
									})
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						elevation: 0,
						variant: "outlined",
						sx: {
							p: 2.5,
							borderRadius: 2.5,
							borderColor: "#CBD5E1",
							bgcolor: "#FFFFFF",
							boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.05)"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								justifyContent: "space-between",
								alignItems: "center",
								flexWrap: "wrap",
								useFlexGap: true,
								sx: { mb: 1.5 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1,
									alignItems: "center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 15.5,
											fontWeight: 900,
											color: "#17365D"
										},
										children: "Graph 3 – Average Daily Frequency Profile (24-Hour Diurnal)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										label: "00:00 – 24:00 (1440 mins)",
										size: "small",
										sx: {
											fontSize: 11,
											fontWeight: 700,
											bgcolor: "#F5F3FF",
											color: "#6D28D9",
											borderColor: "#DDD6FE"
										},
										variant: "outlined"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 11.5,
										color: "#64748B",
										mt: .3
									},
									children: "Minute-by-minute diurnal average frequency across all days in the period, with shaded middle 80% range (10th to 90th percentile), reference lines (50.05, 49.90, 49.50 Hz), and dynamic dip annotations."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "outlined",
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { size: 13 }),
										onClick: () => setEnlargedModal({
											title: "Average Daily Frequency Profile (24-Hour)",
											imgUri: curvesData.plots_base64.daily_profile,
											curveType: "daily_profile",
											filename: "Average_Daily_Frequency_Profile.png"
										}),
										sx: {
											textTransform: "none",
											fontSize: 11.5,
											fontWeight: 700
										},
										children: "Enlarge"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "contained",
										startIcon: downloadingCurve === "daily_profile" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
											size: 13,
											color: "inherit"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 13 }),
										onClick: () => handleDownloadSingle("daily_profile", "Average_Daily_Frequency_Profile.png"),
										disabled: downloadingCurve === "daily_profile",
										sx: {
											bgcolor: "#17365D",
											"&:hover": { bgcolor: "#0f243e" },
											textTransform: "none",
											fontSize: 11.5,
											fontWeight: 700
										},
										children: "Download PNG (400 DPI)"
									})]
								})]
							}),
							statsG3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "grid",
									gridTemplateColumns: {
										xs: "repeat(2, 1fr)",
										sm: "repeat(4, 1fr)"
									},
									gap: 1.5,
									mb: 2,
									p: 1.5,
									bgcolor: "#F8FAFC",
									borderRadius: 1.5,
									border: "1px solid #E2E8F0"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 10.5,
												color: "#64748B",
												textTransform: "uppercase",
												fontWeight: 700
											},
											children: "Global Average Frequency"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 16,
												fontWeight: 900,
												color: "#17365D"
											},
											children: [statsG3.global_mean?.toFixed(3), " Hz"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 10,
												color: "#94A3B8"
											},
											children: [
												"across ",
												statsG3.days_counted,
												" days"
											]
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 10.5,
												color: "#64748B",
												textTransform: "uppercase",
												fontWeight: 700
											},
											children: "Morning Trough (Average)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 16,
												fontWeight: 900,
												color: "#DC2626"
											},
											children: statsG3.morning_dip ? `${statsG3.morning_dip.mean_freq?.toFixed(3)} Hz` : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 10,
												color: "#94A3B8"
											},
											children: [
												"at ",
												statsG3.morning_dip?.time || "—",
												" IST"
											]
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 10.5,
												color: "#64748B",
												textTransform: "uppercase",
												fontWeight: 700
											},
											children: "Evening Trough (Average)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 16,
												fontWeight: 900,
												color: "#EA580C"
											},
											children: statsG3.evening_dip ? `${statsG3.evening_dip.mean_freq?.toFixed(3)} Hz` : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 10,
												color: "#94A3B8"
											},
											children: [
												"at ",
												statsG3.evening_dip?.time || "—",
												" IST"
											]
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 10.5,
												color: "#64748B",
												textTransform: "uppercase",
												fontWeight: 700
											},
											children: "10th Percentile Severity"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 16,
												fontWeight: 900,
												color: "#7B2CBF"
											},
											children: statsG3.lowest_p10 ? `${statsG3.lowest_p10.p10_freq?.toFixed(3)} Hz` : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 10,
												color: "#94A3B8"
											},
											children: ["1 day in 10 below this at ", statsG3.lowest_p10?.time || "—"]
										})
									] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									width: "100%",
									borderRadius: 1.5,
									border: "1px solid #E2E8F0",
									bgcolor: "#FFFFFF",
									p: 1,
									textAlign: "center",
									cursor: "zoom-in"
								},
								onClick: () => setEnlargedModal({
									title: "Average Daily Frequency Profile (24-Hour)",
									imgUri: curvesData.plots_base64.daily_profile,
									curveType: "daily_profile",
									filename: "Average_Daily_Frequency_Profile.png"
								}),
								title: "Click to view full-resolution plot",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									component: "img",
									src: curvesData.plots_base64.daily_profile,
									alt: "Average Daily Frequency Profile",
									sx: {
										width: "100%",
										maxHeight: 640,
										objectFit: "contain",
										display: "block",
										margin: "0 auto"
									}
								})
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(enlargedModal),
				onClose: () => setEnlargedModal(null),
				maxWidth: "xl",
				fullWidth: true,
				PaperProps: { sx: {
					borderRadius: 2.5,
					p: 1,
					maxHeight: "92vh"
				} },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						m: 0,
						p: 2,
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 16,
							fontWeight: 900,
							color: "#17365D"
						},
						children: enlargedModal?.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 11,
							color: "#64748B"
						},
						children: "Publication-Quality High-Resolution View (400 DPI)"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [enlargedModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: "contained",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 }),
							onClick: () => handleDownloadSingle(enlargedModal.curveType, enlargedModal.filename),
							sx: {
								bgcolor: "#17365D",
								"&:hover": { bgcolor: "#0f243e" },
								textTransform: "none",
								fontSize: 12
							},
							children: "Download PNG"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							onClick: () => setEnlargedModal(null),
							size: "small",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					sx: {
						p: 1,
						textAlign: "center",
						bgcolor: "#FAFAFA"
					},
					children: enlargedModal?.imgUri && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						component: "img",
						src: enlargedModal.imgUri,
						alt: enlargedModal.title,
						sx: {
							width: "100%",
							height: "auto",
							maxHeight: "80vh",
							objectFit: "contain",
							borderRadius: 1.5,
							bgcolor: "#FFFFFF",
							boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
						}
					})
				})]
			})
		]
	});
}
// src/pages/FrequencyReport/components/StateOverdrawalPanel.jsx
var CRMS_COLORS = {
	alert: "#FACC15",
	emergency: "#F97316",
	"extreme emergency": "#DC2626",
	"non-compliance": "#111827",
	noncompliance: "#111827",
	"message-a": "#2563EB",
	"message-b": "#D97706",
	"message-c": "#EA580C",
	"message-d": "#DC2626"
};
var crmsCategory$1 = (m) => {
	const raw = Array.isArray(m.category) ? m.category[0] : m.category;
	return String(raw || m.violation_type || "CRMS Message").trim();
};
var crmsColor = (m) => CRMS_COLORS[crmsCategory$1(m).toLowerCase()] || "#2563EB";
var CRMS_SYMBOL = "path://M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z";
var TOWER_SYMBOL = "path://M11 1h2l1.4 5H18v2h-3l1 4H20v2h-3.4L19 23h-3l-.8-3H8.8L8 23H5l2.4-9H4v-2h4l1-4H6V6h3.6L11 1zm-.4 7-1 4h4.8l-1-4h-2.8zm-1.5 6-1 4h5.8l-1-4H9.1z";
function formatCrmsTooltip(m) {
	let html = `<div style="min-width:240px;font-size:12px;line-height:1.45"><div style="font-weight:900;color:${crmsColor(m)};margin-bottom:5px">CRMS Violation: ${crmsCategory$1(m)}</div>`;
	const issued = m.timestamp || m.message_date || "";
	if (issued) html += `<div><span style="color:#64748B">Issue time:</span> <strong>${issued}</strong></div>`;
	if (m.message_no) html += `<div><span style="color:#64748B">Message no:</span> <strong>${m.message_no}</strong></div>`;
	if (Array.isArray(m.issued_to) && m.issued_to.length) html += `<div><span style="color:#64748B">Issued to:</span> <strong>${m.issued_to.join(", ")}</strong></div>`;
	if (m.issued_by) html += `<div><span style="color:#64748B">Issued by:</span> ${m.issued_by}</div>`;
	if (m.remarks) html += `<div style="margin-top:5px;font-weight:700;color:#334155">${m.remarks}</div>`;
	return html + "</div>";
}
function formatTransmissionTooltip(ev) {
	let html = `<div style="min-width:260px;font-size:12px;line-height:1.45"><div style="font-weight:900;color:#0F172A;margin-bottom:5px">⚡ Physical Regulation — Transmission Line</div>`;
	html += `<div style="font-weight:900;color:#1E293B">${ev.line_name || "Transmission line"}</div>`;
	html += `<div><span style="color:#64748B">Time:</span> <strong>${ev.timestamp || ev.outage_date_time || "-"}</strong></div>`;
	if (Array.isArray(ev.owners) && ev.owners.length) html += `<div><span style="color:#64748B">Owner(s):</span> <strong>${ev.owners.join(", ")}</strong></div>`;
	if (ev.agency_name) html += `<div><span style="color:#64748B">Agency:</span> ${ev.agency_name}</div>`;
	if (ev.reason || ev.remarks) html += `<div style="margin-top:5px;font-weight:700;color:#334155">${ev.reason || ev.remarks}</div>`;
	return html + "</div>";
}
/**
* Detect all frequency dips below 49.90 Hz and qualify using user criteria:
* F < 49.90 Hz for > 15 min OR F < 49.50 Hz for > 5 min.
*/
function detectAllFrequencyDips(timestamps, frequency) {
	if (!timestamps || !frequency || !timestamps.length) return [];
	const dips = [];
	let inDip = false;
	let startIdx = 0;
	const n = Math.min(timestamps.length, frequency.length);
	for (let i = 0; i < n; i++) {
		const f = frequency[i];
		if (f != null && f < 49.9) {
			if (!inDip) {
				inDip = true;
				startIdx = i;
			}
		} else if (inDip) {
			inDip = false;
			const duration = i - startIdx;
			let minVal = 50;
			let minIdx = startIdx;
			let c495 = 0;
			for (let k = startIdx; k < i; k++) {
				const val = frequency[k];
				if (val != null) {
					if (val < minVal) {
						minVal = val;
						minIdx = k;
					}
					if (val < 49.5) c495++;
				}
			}
			const isAuto = duration > 15 || c495 > 5;
			let reason = "";
			if (duration > 15 && c495 > 5) reason = `F < 49.9 for ${duration}m & F < 49.5 for ${c495}m`;
			else if (duration > 15) reason = `F < 49.9 for ${duration}m (>15 min)`;
			else if (c495 > 5) reason = `F < 49.5 for ${c495}m (>5 min)`;
			else reason = `Dip < 49.90 (${duration}m)`;
			dips.push({
				id: `dip-${startIdx}-${i - 1}`,
				start_idx: startIdx,
				end_idx: i - 1,
				start_time: timestamps[startIdx],
				end_time: timestamps[i - 1],
				date: timestamps[startIdx].slice(0, 10),
				time_window: `${timestamps[startIdx].slice(11, 16)} – ${timestamps[i - 1].slice(11, 16)}`,
				duration_min: duration,
				min_freq: Number(minVal.toFixed(3)),
				min_time: timestamps[minIdx]?.slice(11, 16) || "",
				c495_min: c495,
				auto_qualified: isAuto,
				qualification_reason: reason,
				label: `Dip #${dips.length + 1} (${timestamps[startIdx].slice(5, 10)} ${timestamps[startIdx].slice(11, 16)}–${timestamps[i - 1].slice(11, 16)} | Min ${minVal.toFixed(3)} Hz)`
			});
		}
	}
	if (inDip) {
		const i = n;
		const duration = i - startIdx;
		let minVal = 50;
		let minIdx = startIdx;
		let c495 = 0;
		for (let k = startIdx; k < i; k++) {
			const val = frequency[k];
			if (val != null) {
				if (val < minVal) {
					minVal = val;
					minIdx = k;
				}
				if (val < 49.5) c495++;
			}
		}
		const isAuto = duration > 15 || c495 > 5;
		let reason = "";
		if (duration > 15 && c495 > 5) reason = `F < 49.9 for ${duration}m & F < 49.5 for ${c495}m`;
		else if (duration > 15) reason = `F < 49.9 for ${duration}m (>15 min)`;
		else if (c495 > 5) reason = `F < 49.5 for ${c495}m (>5 min)`;
		else reason = `Dip < 49.90 (${duration}m)`;
		dips.push({
			id: `dip-${startIdx}-${i - 1}`,
			start_idx: startIdx,
			end_idx: i - 1,
			start_time: timestamps[startIdx],
			end_time: timestamps[i - 1],
			date: timestamps[startIdx].slice(0, 10),
			time_window: `${timestamps[startIdx].slice(11, 16)} – ${timestamps[i - 1].slice(11, 16)}`,
			duration_min: duration,
			min_freq: Number(minVal.toFixed(3)),
			min_time: timestamps[minIdx]?.slice(11, 16) || "",
			c495_min: c495,
			auto_qualified: isAuto,
			qualification_reason: reason,
			label: `Dip #${dips.length + 1} (${timestamps[startIdx].slice(5, 10)} ${timestamps[startIdx].slice(11, 16)}–${timestamps[i - 1].slice(11, 16)} | Min ${minVal.toFixed(3)} Hz)`
		});
	}
	return dips;
}
/**
* Generate discrete dual-axis event curves for each constituent state given specific event windows.
*/
function buildEventChartsFromSlots(slots, continuousData) {
	if (!continuousData || !slots || !slots.length) return [];
	const timestamps = continuousData.timestamps || [];
	const totalPoints = timestamps.length;
	if (!totalPoints) return [];
	const states = Object.keys(continuousData.states || {});
	const charts = [];
	slots.forEach((slot, slotIdx) => {
		const eventIndex = slotIdx + 1;
		let sIdx = -1;
		let eIdx = -1;
		if (slot.start_idx != null && slot.end_idx != null) {
			sIdx = slot.start_idx;
			eIdx = slot.end_idx;
		} else {
			const sTarget = (slot.start_time || "").slice(0, 16);
			const eTarget = (slot.end_time || "").slice(0, 16);
			sIdx = timestamps.findIndex((t) => t.startsWith(sTarget) || sTarget.startsWith(t));
			eIdx = timestamps.findIndex((t) => t.startsWith(eTarget) || eTarget.startsWith(t));
			if (sIdx < 0 && slot.date && slot.start_time) {
				const combinedStart = `${slot.date} ${slot.start_time.slice(0, 5)}`;
				sIdx = timestamps.findIndex((t) => t.startsWith(combinedStart));
			}
			if (eIdx < 0 && slot.date && slot.end_time) {
				const combinedEnd = `${slot.date} ${slot.end_time.slice(0, 5)}`;
				eIdx = timestamps.findIndex((t) => t.startsWith(combinedEnd));
			}
		}
		if (sIdx < 0) sIdx = 0;
		if (eIdx < 0 || eIdx < sIdx) eIdx = Math.min(sIdx + 60, totalPoints - 1);
		const padStart = Math.max(0, sIdx - 15);
		const padEnd = Math.min(totalPoints - 1, eIdx + 15);
		const sliceTs = timestamps.slice(padStart, padEnd + 1);
		const sliceFreq = (continuousData.frequency || []).slice(padStart, padEnd + 1);
		const startTimeStr = timestamps[sIdx] || slot.start_time || "";
		const endTimeStr = timestamps[eIdx] || slot.end_time || "";
		const eventName = slot.label || `Event ${eventIndex} | ${startTimeStr.slice(0, 10)} | ${startTimeStr.slice(11, 16)} - ${endTimeStr.slice(11, 16)}`;
		states.forEach((stateName) => {
			const stData = continuousData.states[stateName] || {};
			const sliceDev = (stData.deviation || []).slice(padStart, padEnd + 1);
			const sliceSch = (stData.schedule || []).slice(padStart, padEnd + 1);
			const sliceAct = (stData.actual || []).slice(padStart, padEnd + 1);
			const padStartTs = timestamps[padStart];
			const padEndTs = timestamps[padEnd];
			const relevantCrms = (stData.crms_messages || []).filter((m) => {
				const mTs = (m.timestamp || m.message_date || "").slice(0, 16);
				return mTs >= padStartTs && mTs <= padEndTs;
			});
			const relevantTrans = (stData.transmission_line_events || []).filter((ev) => {
				const evTs = (ev.timestamp || ev.outage_date_time || "").slice(0, 16);
				return evTs >= padStartTs && evTs <= padEndTs;
			});
			charts.push({
				event_id: `${stateName}:${eventIndex}`,
				event_index: eventIndex,
				event_name: eventName,
				event_type: "low",
				state: stateName,
				start_time: startTimeStr,
				end_time: endTimeStr,
				series: {
					timestamps: sliceTs,
					frequency: sliceFreq,
					deviation: sliceDev,
					schedule: sliceSch,
					actual: sliceAct
				},
				transmission_line_events: relevantTrans,
				crms_messages: relevantCrms
			});
		});
	});
	return charts;
}
function StateOverdrawalPanel({ result, sessionToken, saveBlob }) {
	const session = sessionToken || result?.session_token;
	const token = result?.result_token;
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [data, setData] = (0, import_react.useState)(null);
	const [eventCharts, setEventCharts] = (0, import_react.useState)([]);
	const [slotMode, setSlotMode] = (0, import_react.useState)("auto");
	const [candidateDips, setCandidateDips] = (0, import_react.useState)([]);
	const [selectedDipIds, setSelectedDipIds] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [manualSlots, setManualSlots] = (0, import_react.useState)([]);
	const [activeSlots, setActiveSlots] = (0, import_react.useState)([]);
	const [selectModalOpen, setSelectModalOpen] = (0, import_react.useState)(false);
	const [manualModalOpen, setManualModalOpen] = (0, import_react.useState)(false);
	const [manualDate, setManualDate] = (0, import_react.useState)("");
	const [manualStartTime, setManualStartTime] = (0, import_react.useState)("17:00");
	const [manualEndTime, setManualEndTime] = (0, import_react.useState)("18:00");
	const [manualLabel, setManualLabel] = (0, import_react.useState)("");
	const [manualError, setManualError] = (0, import_react.useState)("");
	const [dipsSearchTerm, setDipsSearchTerm] = (0, import_react.useState)("");
	const [selectedState, setSelectedState] = (0, import_react.useState)("West Bengal");
	const [selectedDate, setSelectedDate] = (0, import_react.useState)("");
	const [activeChip, setActiveChip] = (0, import_react.useState)(null);
	const [visibleStats, setVisibleStats] = (0, import_react.useState)({
		odMinutes: 0,
		lowMinutes: 0,
		maxOd: 0,
		rangeText: ""
	});
	const [discreteStateFilter, setDiscreteStateFilter] = (0, import_react.useState)("ALL");
	const [discreteEventFilter, setDiscreteEventFilter] = (0, import_react.useState)("ALL");
	const [openCards, setOpenCards] = (0, import_react.useState)({});
	const echartsRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!session) return;
		let active = true;
		setLoading(true);
		setError("");
		API.getContinuousDrawal({
			session_token: session,
			result_token: token
		}).then((res) => {
			if (!active) return;
			if (res.success && res.continuous_data) {
				setData(res.continuous_data);
				const dips = res.continuous_data.candidate_dips || detectAllFrequencyDips(res.continuous_data.timestamps, res.continuous_data.frequency);
				setCandidateDips(dips);
				const autoDips = dips.filter((d) => d.auto_qualified);
				const initialSlots = autoDips.length ? autoDips : dips.length ? dips.slice(0, 3) : [];
				setActiveSlots(initialSlots);
				setSelectedDipIds(new Set(autoDips.map((d) => d.id)));
				setSlotMode("auto");
				if (initialSlots.length > 0) setEventCharts(buildEventChartsFromSlots(initialSlots, res.continuous_data));
				else if (res.event_charts?.length) setEventCharts(res.event_charts);
				const states = Object.keys(res.continuous_data.states || {});
				if (states.length) {
					const hasWb = states.find((s) => s.toLowerCase().includes("west bengal"));
					setSelectedState(hasWb || states[0]);
				}
				if (res.continuous_data.unique_dates?.length) setManualDate(res.continuous_data.unique_dates[0]);
			} else setError("Failed to retrieve continuous drawal data.");
		}).catch((err) => {
			if (!active) return;
			setError(err?.response?.data?.detail || err.message || "Error loading continuous drawal data");
		}).finally(() => {
			if (active) setLoading(false);
		});
		return () => {
			active = false;
		};
	}, [session, token]);
	const timestamps = data?.timestamps || [];
	const totalPoints = timestamps.length;
	const statesList = (0, import_react.useMemo)(() => Object.keys(data?.states || {}), [data]);
	const uniqueDates = data?.unique_dates || [];
	const detectedEvents = data?.detected_events || [];
	const calculateFootnote = (sIdx, eIdx) => {
		if (!data || !data.states) return;
		const dev = (data.states[selectedState] || {}).deviation || [];
		const freq = data.frequency || [];
		const total = timestamps.length;
		if (!total) return;
		const safeStart = Math.max(0, Math.min(sIdx, total - 1));
		const safeEnd = Math.max(safeStart, Math.min(eIdx, total - 1));
		let lowCount = 0;
		let odCount = 0;
		let maxOd = 0;
		for (let i = safeStart; i <= safeEnd; i++) {
			const f = freq[i];
			const d = dev[i];
			if (f != null && f <= 49.9) {
				lowCount++;
				if (d != null && d > 0) {
					odCount++;
					if (d > maxOd) maxOd = d;
				}
			}
		}
		setVisibleStats({
			odMinutes: odCount,
			lowMinutes: lowCount,
			maxOd: Math.round(maxOd),
			rangeText: `Visible Window: ${timestamps[safeStart] || ""} to ${timestamps[safeEnd] || ""} (${safeEnd - safeStart + 1} min)`
		});
	};
	const continuousChartOption = (0, import_react.useMemo)(() => {
		if (!data || !timestamps.length) return null;
		const stData = data.states?.[selectedState] || {};
		const schedule = stData.schedule || [];
		const actual = stData.actual || [];
		const deviation = stData.deviation || [];
		const frequency = data.frequency || [];
		const lowFreqIntervals = data.low_freq_intervals || [];
		const overDrawal = deviation.map((v) => v != null && v > 0 ? v : 0);
		const underDrawal = deviation.map((v) => v != null && v < 0 ? v : 0);
		const crmsPoints = [];
		(stData.crms_messages || []).forEach((m, mIdx) => {
			const mTs = (m.timestamp || m.message_date || "").slice(0, 16);
			const idx = timestamps.indexOf(mTs);
			if (idx >= 0) {
				const yVal = (deviation[idx] ?? 0) + (mIdx % 5 - 2) * 25;
				crmsPoints.push({
					value: [mTs, yVal],
					crms: m,
					itemStyle: {
						color: crmsColor(m),
						borderColor: "#FFFFFF",
						borderWidth: 1.5
					}
				});
			}
		});
		const transPoints = [];
		(stData.transmission_line_events || []).forEach((ev, eIdx) => {
			const evTs = (ev.timestamp || ev.outage_date_time || "").slice(0, 16);
			const idx = timestamps.indexOf(evTs);
			if (idx >= 0) {
				const yVal = (deviation[idx] ?? 0) + (eIdx % 4 - 1.5) * 30;
				transPoints.push({
					value: [evTs, yVal],
					transmission: ev
				});
			}
		});
		const markAreaData = lowFreqIntervals.map((i) => [{
			xAxis: i[0].xAxis,
			itemStyle: { color: "rgba(254, 226, 226, 0.45)" }
		}, { xAxis: i[1].xAxis }]);
		const defaultEndPct = totalPoints > 0 ? Math.min(2880, totalPoints) / totalPoints * 100 : 100;
		return {
			animation: false,
			title: {
				text: `${selectedState}: schedule, actual drawal and over drawal vs frequency`,
				left: 75,
				top: 6,
				textStyle: {
					fontSize: 15,
					fontWeight: 900,
					color: "#0F172A"
				}
			},
			tooltip: {
				trigger: "axis",
				axisPointer: {
					type: "cross",
					link: [{ xAxisIndex: "all" }],
					label: { backgroundColor: "#17365D" }
				},
				formatter: (params) => {
					const list = Array.isArray(params) ? params : [params];
					if (!list.length) return "";
					const t = list[0].axisValue || "";
					const crmsItem = list.find((item) => item.data && item.data.crms);
					const transItem = list.find((item) => item.data && item.data.transmission);
					let html = `<div style="font-size: 11.5px; line-height: 1.45; min-width: 220px;">`;
					html += `<div style="font-weight: 800; color: #17365D; border-bottom: 1px solid #E2E8F0; padding-bottom: 4px; margin-bottom: 5px;">${t} IST</div>`;
					if (crmsItem) {
						html += formatCrmsTooltip(crmsItem.data.crms);
						html += `<div style="border-top: 1px dashed #E2E8F0; margin-top: 6px; padding-top: 4px;"></div>`;
					}
					if (transItem) {
						html += formatTransmissionTooltip(transItem.data.transmission);
						html += `<div style="border-top: 1px dashed #E2E8F0; margin-top: 6px; padding-top: 4px;"></div>`;
					}
					list.forEach((p) => {
						if ([
							"Over drawal",
							"Under drawal",
							"CRMS Violation Messages",
							"Physical Regulation (Line)",
							"markArea"
						].includes(p.seriesName)) return;
						const val = Array.isArray(p.value) ? p.value[1] : p.value;
						if (val != null) {
							const formatted = p.seriesName.includes("Frequency") ? Number(val).toFixed(3) + " Hz" : Number(val).toFixed(1) + " MW";
							html += `<div style="display:flex; justify-content:space-between; gap:12px;">
                <span>${p.marker} <strong>${p.seriesName}:</strong></span>
                <span style="font-weight: 800;">${formatted}</span>
              </div>`;
						}
					});
					html += `</div>`;
					return html;
				}
			},
			legend: [{
				top: 28,
				left: 75,
				data: ["Schedule (MW)", "Actual drawal (MW)"],
				textStyle: {
					fontSize: 11,
					fontWeight: 700,
					color: "#334155"
				}
			}, {
				top: "35.5%",
				left: 75,
				data: ["Over drawal (Adverse)", "Under drawal (Helping Grid)"],
				textStyle: {
					fontSize: 11,
					fontWeight: 700,
					color: "#334155"
				}
			}],
			grid: [
				{
					left: 75,
					right: 35,
					top: 52,
					height: "24%"
				},
				{
					left: 75,
					right: 35,
					top: "38%",
					height: "24%"
				},
				{
					left: 75,
					right: 35,
					top: "69%",
					height: "17%"
				}
			],
			xAxis: [
				{
					type: "category",
					gridIndex: 0,
					boundaryGap: false,
					data: timestamps,
					axisLabel: { show: false },
					axisTick: { show: false },
					axisLine: { lineStyle: { color: "#94A3B8" } }
				},
				{
					type: "category",
					gridIndex: 1,
					boundaryGap: false,
					data: timestamps,
					axisLabel: { show: false },
					axisTick: { show: false },
					axisLine: { lineStyle: { color: "#94A3B8" } }
				},
				{
					type: "category",
					gridIndex: 2,
					boundaryGap: false,
					data: timestamps,
					axisLabel: {
						show: true,
						fontSize: 10,
						formatter: (t) => t.slice(11, 16)
					},
					axisTick: { show: true },
					axisLine: { lineStyle: { color: "#94A3B8" } }
				}
			],
			yAxis: [
				{
					type: "value",
					gridIndex: 0,
					name: "Drawal (MW)",
					nameTextStyle: {
						fontWeight: 800,
						color: "#0F172A",
						fontSize: 11
					},
					axisLabel: { fontSize: 10 },
					splitLine: { lineStyle: {
						color: "#E2E8F0",
						type: "dashed"
					} }
				},
				{
					type: "value",
					gridIndex: 1,
					name: "Deviation (MW)",
					nameTextStyle: {
						fontWeight: 800,
						color: "#0F172A",
						fontSize: 11
					},
					axisLabel: { fontSize: 10 },
					splitLine: { lineStyle: {
						color: "#E2E8F0",
						type: "dashed"
					} }
				},
				{
					type: "value",
					gridIndex: 2,
					name: "Frequency (Hz)",
					nameTextStyle: {
						fontWeight: 800,
						color: "#7C3AED",
						fontSize: 11
					},
					scale: true,
					min: 49.4,
					max: 50.35,
					axisLabel: {
						fontSize: 10,
						color: "#7C3AED",
						formatter: (v) => v.toFixed(2)
					},
					splitLine: { lineStyle: {
						color: "#E2E8F0",
						type: "dashed"
					} }
				}
			],
			dataZoom: [{
				type: "inside",
				xAxisIndex: [
					0,
					1,
					2
				],
				start: 0,
				end: defaultEndPct
			}, {
				type: "slider",
				xAxisIndex: [
					0,
					1,
					2
				],
				bottom: 8,
				height: 20,
				start: 0,
				end: defaultEndPct
			}],
			series: [
				{
					name: "Schedule (MW)",
					type: "line",
					xAxisIndex: 0,
					yAxisIndex: 0,
					data: schedule,
					step: "end",
					showSymbol: false,
					lineStyle: {
						width: 2.2,
						color: "#4F46E5"
					},
					itemStyle: { color: "#4F46E5" },
					markArea: {
						silent: true,
						data: markAreaData
					}
				},
				{
					name: "Actual drawal (MW)",
					type: "line",
					xAxisIndex: 0,
					yAxisIndex: 0,
					data: actual,
					showSymbol: false,
					lineStyle: {
						width: 2.2,
						color: "#059669"
					},
					itemStyle: { color: "#059669" }
				},
				{
					name: "Over drawal (Adverse)",
					type: "line",
					xAxisIndex: 1,
					yAxisIndex: 1,
					data: overDrawal,
					showSymbol: false,
					lineStyle: { width: 0 },
					itemStyle: { color: "#D97706" },
					areaStyle: {
						color: "rgba(234, 179, 8, 0.38)",
						origin: 0
					},
					markArea: {
						silent: true,
						data: markAreaData
					}
				},
				{
					name: "Under drawal (Helping Grid)",
					type: "line",
					xAxisIndex: 1,
					yAxisIndex: 1,
					data: underDrawal,
					showSymbol: false,
					lineStyle: { width: 0 },
					itemStyle: { color: "#0284C7" },
					areaStyle: {
						color: "rgba(6, 182, 212, 0.35)",
						origin: 0
					}
				},
				{
					name: "Deviation (MW)",
					type: "line",
					xAxisIndex: 1,
					yAxisIndex: 1,
					data: deviation,
					showSymbol: false,
					lineStyle: {
						width: 1.6,
						color: "#059669"
					},
					itemStyle: { color: "#059669" },
					markLine: {
						silent: true,
						symbol: "none",
						data: [{ yAxis: 0 }],
						lineStyle: {
							color: "#17365D",
							width: 1.5
						}
					}
				},
				{
					name: "CRMS Violation Messages",
					type: "scatter",
					xAxisIndex: 1,
					yAxisIndex: 1,
					data: crmsPoints,
					symbol: CRMS_SYMBOL,
					symbolSize: 22,
					itemStyle: {
						borderColor: "#FFFFFF",
						borderWidth: 1.5,
						shadowColor: "rgba(0,0,0,0.3)",
						shadowBlur: 6
					},
					emphasis: { scale: 1.4 },
					z: 15
				},
				{
					name: "Physical Regulation (Line)",
					type: "scatter",
					xAxisIndex: 1,
					yAxisIndex: 1,
					data: transPoints,
					symbol: TOWER_SYMBOL,
					symbolSize: 24,
					itemStyle: {
						color: "#0F172A",
						borderColor: "#FACC15",
						borderWidth: 1.5,
						shadowColor: "rgba(250,204,21,0.8)",
						shadowBlur: 8
					},
					emphasis: { scale: 1.45 },
					z: 16
				},
				{
					name: "Frequency (Hz)",
					type: "line",
					xAxisIndex: 2,
					yAxisIndex: 2,
					data: frequency,
					showSymbol: false,
					lineStyle: {
						width: 1.8,
						color: "#7C3AED"
					},
					itemStyle: { color: "#7C3AED" },
					markLine: {
						silent: true,
						symbol: "none",
						data: [
							{
								yAxis: 50.05,
								lineStyle: {
									color: "#D97706",
									type: "dotted",
									width: 1
								},
								label: {
									formatter: "50.05",
									position: "insideStartTop"
								}
							},
							{
								yAxis: 49.9,
								lineStyle: {
									color: "#DC2626",
									type: "dashed",
									width: 1.5
								},
								label: {
									formatter: "49.90",
									position: "insideStartTop"
								}
							},
							{
								yAxis: 49.5,
								lineStyle: {
									color: "#991B1B",
									type: "dashed",
									width: 1.5
								},
								label: {
									formatter: "49.50",
									position: "insideStartTop"
								}
							}
						]
					},
					markArea: {
						silent: true,
						data: markAreaData
					}
				}
			]
		};
	}, [
		data,
		selectedState,
		timestamps,
		totalPoints
	]);
	(0, import_react.useEffect)(() => {
		if (totalPoints > 0) calculateFootnote(0, Math.min(2880, totalPoints) - 1);
	}, [
		selectedState,
		data,
		totalPoints
	]);
	const handleDataZoom = (evt) => {
		const inst = echartsRef.current?.getEchartsInstance();
		if (!inst) return;
		const dz = inst.getOption().dataZoom?.[0];
		if (!dz) return;
		let sIdx = 0;
		let eIdx = totalPoints - 1;
		if (dz.startValue != null && dz.endValue != null) {
			sIdx = dz.startValue;
			eIdx = dz.endValue;
		} else if (dz.start != null && dz.end != null) {
			sIdx = Math.floor(dz.start / 100 * totalPoints);
			eIdx = Math.ceil(dz.end / 100 * totalPoints);
		}
		calculateFootnote(sIdx, eIdx);
	};
	const handleDateJump = (dt) => {
		setSelectedDate(dt);
		if (!dt) return;
		const idx = timestamps.findIndex((t) => t.startsWith(dt));
		if (idx >= 0 && echartsRef.current) {
			const inst = echartsRef.current.getEchartsInstance();
			const pointsIn2Days = Math.min(2880, totalPoints - idx);
			inst.dispatchAction({
				type: "dataZoom",
				startValue: idx,
				endValue: idx + pointsIn2Days - 1
			});
			calculateFootnote(idx, idx + pointsIn2Days - 1);
		}
	};
	const handleEventChipClick = (ev, idx) => {
		setActiveChip(idx);
		const sIdx = Math.max(0, (ev.start_idx != null ? ev.start_idx : timestamps.indexOf(ev.start_time)) - 120);
		const eIdx = Math.min(totalPoints - 1, (ev.end_idx != null ? ev.end_idx : timestamps.indexOf(ev.end_time)) + 120);
		if (echartsRef.current) {
			echartsRef.current.getEchartsInstance().dispatchAction({
				type: "dataZoom",
				startValue: sIdx,
				endValue: eIdx
			});
			calculateFootnote(sIdx, eIdx);
		}
	};
	const handleResetZoom = () => {
		setActiveChip(null);
		setSelectedDate("");
		if (echartsRef.current) {
			const inst = echartsRef.current.getEchartsInstance();
			const twoDays = Math.min(2880, totalPoints);
			inst.dispatchAction({
				type: "dataZoom",
				startValue: 0,
				endValue: twoDays - 1
			});
			calculateFootnote(0, twoDays - 1);
		}
	};
	const handleDownloadVisibleWindow = () => {
		if (!echartsRef.current) return;
		const inst = echartsRef.current.getEchartsInstance();
		const dataUrl = inst.getDataURL({
			pixelRatio: 3,
			backgroundColor: "#FFFFFF",
			excludeComponents: ["dataZoom"]
		});
		const dz = inst.getOption().dataZoom?.[0];
		let startTs = (timestamps[0] || "").slice(0, 10);
		if (dz?.startValue != null && timestamps[dz.startValue]) startTs = timestamps[dz.startValue].slice(0, 10);
		const a = document.createElement("a");
		a.href = dataUrl;
		a.download = `${selectedState.replace(/[^A-Za-z0-9_-]+/g, "_")}_Drawal_vs_Frequency_${startTs}.png`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
	};
	const handleSetAutoMode = () => {
		setSlotMode("auto");
		const autoDips = candidateDips.filter((d) => d.auto_qualified);
		const chosen = autoDips.length ? autoDips : candidateDips.slice(0, 3);
		setActiveSlots(chosen);
		setSelectedDipIds(new Set(autoDips.map((d) => d.id)));
		if (data) setEventCharts(buildEventChartsFromSlots(chosen, data));
	};
	const handleOpenSelectModal = () => {
		setSelectModalOpen(true);
	};
	const handleToggleDipSelect = (id) => {
		setSelectedDipIds((prev) => {
			const next = new Set(prev);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			return next;
		});
	};
	const handleSelectAllAuto = () => {
		const autoIds = candidateDips.filter((d) => d.auto_qualified).map((d) => d.id);
		setSelectedDipIds(new Set(autoIds));
	};
	const handleSelectAllDips = () => {
		setSelectedDipIds(new Set(candidateDips.map((d) => d.id)));
	};
	const handleClearDipSelections = () => {
		setSelectedDipIds(/* @__PURE__ */ new Set());
	};
	const handleApplyDipsSelection = () => {
		const chosen = candidateDips.filter((d) => selectedDipIds.has(d.id));
		if (!chosen.length) {
			alert("Please select at least one frequency dip.");
			return;
		}
		setSlotMode("select");
		setActiveSlots(chosen);
		if (data) setEventCharts(buildEventChartsFromSlots(chosen, data));
		setSelectModalOpen(false);
	};
	const handleOpenManualModal = () => {
		if (!manualDate && uniqueDates.length) setManualDate(uniqueDates[0]);
		setManualError("");
		setManualModalOpen(true);
	};
	const handleAddManualSlot = () => {
		setManualError("");
		if (!manualDate) {
			setManualError("Please select a date.");
			return;
		}
		if (!manualStartTime || !manualEndTime) {
			setManualError("Please enter both start and end time.");
			return;
		}
		if (manualStartTime >= manualEndTime) {
			setManualError("Start time must be before end time.");
			return;
		}
		const newSlot = {
			id: `manual-${Date.now()}-${manualSlots.length + 1}`,
			date: manualDate,
			start_time: `${manualDate} ${manualStartTime}`,
			end_time: `${manualDate} ${manualEndTime}`,
			label: manualLabel.trim() || `Manual Event #${manualSlots.length + 1} (${manualDate.slice(5)} ${manualStartTime}–${manualEndTime})`
		};
		setManualSlots((prev) => [...prev, newSlot]);
		setManualLabel("");
	};
	const handleDeleteManualSlot = (id) => {
		setManualSlots((prev) => prev.filter((s) => s.id !== id));
	};
	const handleApplyManualSlots = () => {
		if (!manualSlots.length) {
			setManualError("Please add at least one manual slot before applying.");
			return;
		}
		setSlotMode("manual");
		setActiveSlots(manualSlots);
		if (data) setEventCharts(buildEventChartsFromSlots(manualSlots, data));
		setManualModalOpen(false);
	};
	const filteredEventCharts = (0, import_react.useMemo)(() => {
		return eventCharts.filter((e) => {
			if (discreteStateFilter !== "ALL" && e.state !== discreteStateFilter) return false;
			if (discreteEventFilter !== "ALL" && String(e.event_index) !== discreteEventFilter) return false;
			return true;
		});
	}, [
		eventCharts,
		discreteStateFilter,
		discreteEventFilter
	]);
	const discreteSlots = (0, import_react.useMemo)(() => {
		return [...new Set(eventCharts.map((e) => e.event_index))].sort((a, b) => a - b);
	}, [eventCharts]);
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		variant: "outlined",
		sx: {
			p: 5,
			textAlign: "center",
			borderRadius: 2,
			mt: 2
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 32 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
			sx: {
				mt: 1.5,
				fontSize: 13,
				color: "#64748B",
				fontWeight: 700
			},
			children: "Generating continuous 3-panel drawal vs frequency curves & event mappings…"
		})]
	});
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
		severity: "warning",
		sx: { mt: 2 },
		children: error
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: { mt: 2 },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				variant: "outlined",
				sx: {
					borderRadius: 2.5,
					overflow: "hidden",
					border: "1px solid #CBD5E1",
					boxShadow: "0 4px 14px rgba(15,23,42,0.04)",
					mb: 4
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							p: 2,
							bgcolor: "#F8FAFC",
							borderBottom: "1px solid #E2E8F0",
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center",
							flexWrap: "wrap",
							gap: 2
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontSize: 16,
								fontWeight: 900,
								color: "#17365D"
							},
							children: [selectedState, ": schedule, actual drawal and over drawal vs frequency"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 11.5,
								color: "#64748B"
							},
							children: "Continuous 1-minute SCADA data · 2-day scrollable window by default · Shaded zones: f ≤ 49.90 Hz"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1,
							alignItems: "center",
							flexWrap: "wrap",
							useFlexGap: true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									select: true,
									size: "small",
									label: "State",
									value: selectedState,
									onChange: (e) => setSelectedState(e.target.value),
									sx: {
										minWidth: 140,
										bgcolor: "white"
									},
									children: statesList.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: st,
										children: st
									}, st))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
									select: true,
									size: "small",
									label: "Jump to Date",
									value: selectedDate,
									onChange: (e) => handleDateJump(e.target.value),
									sx: {
										minWidth: 150,
										bgcolor: "white"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: "",
										children: "Select Date..."
									}), uniqueDates.map((dt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: dt,
										children: dt
									}, dt))]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									variant: "outlined",
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 14 }),
									onClick: handleResetZoom,
									sx: {
										textTransform: "none",
										fontWeight: 700
									},
									children: "2-Day View"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									variant: "contained",
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 }),
									onClick: handleDownloadVisibleWindow,
									sx: {
										bgcolor: "#17365D",
										"&:hover": { bgcolor: "#0F233D" },
										textTransform: "none",
										fontWeight: 700
									},
									children: "Download Visible Window (PNG)"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							px: 2,
							py: 1,
							bgcolor: "#F1F5F9",
							borderBottom: "1px solid #E2E8F0",
							display: "flex",
							alignItems: "center",
							gap: 1.5,
							overflowX: "auto"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontSize: 11.5,
								fontWeight: 800,
								color: "#17365D",
								whiteSpace: "nowrap",
								display: "flex",
								alignItems: "center",
								gap: .5
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
								size: 14,
								color: "#EA580C"
							}), " Frequency overview & event selection:"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
							direction: "row",
							spacing: 1,
							sx: {
								overflowX: "auto",
								py: .5
							},
							children: detectedEvents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11,
									color: "#64748B",
									fontStyle: "italic"
								},
								children: "No critical frequency dips (<49.75 Hz or ≥4 min <49.90 Hz) detected."
							}) : detectedEvents.map((ev, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								label: ev.label || `Dip #${idx + 1}: ${ev.start_time.slice(5, 16)} (Min ${ev.min_freq} Hz)`,
								size: "small",
								clickable: true,
								color: activeChip === idx ? "error" : "default",
								variant: activeChip === idx ? "filled" : "outlined",
								onClick: () => handleEventChipClick(ev, idx),
								sx: {
									fontWeight: 700,
									fontSize: 11,
									bgcolor: activeChip === idx ? "#DC2626" : "white",
									borderColor: activeChip === idx ? "#DC2626" : "#CBD5E1",
									"&:hover": { bgcolor: activeChip === idx ? "#B91C1C" : "#E2E8F0" }
								}
							}, idx))
						})]
					}),
					continuousChartOption && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							p: 1,
							bgcolor: "#FFFFFF"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EChartsReact, {
							ref: echartsRef,
							option: continuousChartOption,
							style: {
								width: "100%",
								height: "640px"
							},
							onEvents: { datazoom: handleDataZoom }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							p: 1.5,
							bgcolor: "#F8FAFC",
							borderTop: "1px solid #E2E8F0",
							display: "flex",
							alignItems: "center",
							gap: 2,
							fontSize: 11.5,
							color: "#334155",
							flexWrap: "wrap"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								component: "span",
								sx: { fontSize: 11.5 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									style: { color: "#DC2626" },
									children: "Shaded"
								}), " = f ≤ 49.90 Hz."]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								component: "span",
								sx: { fontSize: 11.5 },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Over drawing at f ≤ 49.90 Hz:" }),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										style: { color: "#0F172A" },
										children: visibleStats.odMinutes.toLocaleString()
									}),
									" of",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										style: { color: "#0F172A" },
										children: visibleStats.lowMinutes.toLocaleString()
									}),
									" min;"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								component: "span",
								sx: { fontSize: 11.5 },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "max over drawal at f ≤ 49.90 Hz:" }),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										style: { color: "#DC2626" },
										children: visibleStats.maxOd.toLocaleString()
									}),
									" MW"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								component: "span",
								sx: {
									ml: "auto",
									fontSize: 11,
									color: "#64748B",
									fontWeight: 700
								},
								children: visibleStats.rangeText
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: { mb: 2 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: { mb: 2 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						justifyContent: "space-between",
						alignItems: "center",
						flexWrap: "wrap",
						useFlexGap: true,
						spacing: 2,
						sx: { mb: 1.5 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 16,
								fontWeight: 900,
								color: "#17365D"
							},
							children: "3.2 Discrete Event Detail Plots & Regulatory Breakup"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 11.5,
								color: "#64748B"
							},
							children: "Interactive dual-axis event curves with plotted CRMS violation messages and Physical Regulatory transmission line operations."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1,
							alignItems: "center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
								select: true,
								size: "small",
								label: "Filter State",
								value: discreteStateFilter,
								onChange: (e) => setDiscreteStateFilter(e.target.value),
								sx: {
									minWidth: 150,
									bgcolor: "white"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "ALL",
									children: "All States"
								}), statesList.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: st,
									children: st
								}, st))]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
								select: true,
								size: "small",
								label: "Filter Event",
								value: discreteEventFilter,
								onChange: (e) => setDiscreteEventFilter(e.target.value),
								sx: {
									minWidth: 140,
									bgcolor: "white"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "ALL",
									children: "All Events"
								}), discreteSlots.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
									value: String(s),
									children: ["Event ", s]
								}, s))]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						variant: "outlined",
						sx: {
							p: 1.5,
							bgcolor: "#F8FAFC",
							borderRadius: 2,
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center",
							flexWrap: "wrap",
							gap: 1.5,
							border: "1px solid #CBD5E1"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1,
							alignItems: "center",
							flexWrap: "wrap",
							useFlexGap: true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12,
										fontWeight: 800,
										color: "#1E293B",
										mr: .5
									},
									children: "Event Slotting:"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									title: "Auto detects frequency events: F < 49.90 Hz for > 15 min OR F < 49.50 Hz for > 5 min",
									arrow: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "small",
										variant: slotMode === "auto" ? "contained" : "outlined",
										onClick: handleSetAutoMode,
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 14 }),
										sx: {
											textTransform: "none",
											fontWeight: 700,
											fontSize: 12,
											bgcolor: slotMode === "auto" ? "#059669" : "white",
											borderColor: slotMode === "auto" ? "#047857" : "#CBD5E1",
											color: slotMode === "auto" ? "white" : "#059669",
											"&:hover": {
												bgcolor: slotMode === "auto" ? "#047857" : "#ECFDF5",
												borderColor: "#059669"
											}
										},
										children: [
											"⚡ Auto Detect (",
											candidateDips.filter((d) => d.auto_qualified).length,
											")"
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									title: "View all detected frequency dips and check the events you want to plot",
									arrow: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "small",
										variant: slotMode === "select" ? "contained" : "outlined",
										onClick: handleOpenSelectModal,
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListFilter, { size: 14 }),
										sx: {
											textTransform: "none",
											fontWeight: 700,
											fontSize: 12,
											bgcolor: slotMode === "select" ? "#2563EB" : "white",
											borderColor: slotMode === "select" ? "#1D4ED8" : "#CBD5E1",
											color: slotMode === "select" ? "white" : "#2563EB",
											"&:hover": {
												bgcolor: slotMode === "select" ? "#1D4ED8" : "#EFF6FF",
												borderColor: "#2563EB"
											}
										},
										children: [
											"📋 Select from Frequency Dips (",
											candidateDips.length,
											")"
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									title: "Specify custom time slots (Date, Start Time, End Time, Label)",
									arrow: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "small",
										variant: slotMode === "manual" ? "contained" : "outlined",
										onClick: handleOpenManualModal,
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 14 }),
										sx: {
											textTransform: "none",
											fontWeight: 700,
											fontSize: 12,
											bgcolor: slotMode === "manual" ? "#7C3AED" : "white",
											borderColor: slotMode === "manual" ? "#6D28D9" : "#CBD5E1",
											color: slotMode === "manual" ? "white" : "#7C3AED",
											"&:hover": {
												bgcolor: slotMode === "manual" ? "#6D28D9" : "#F5F3FF",
												borderColor: "#7C3AED"
											}
										},
										children: ["➕ Slot Manually ", manualSlots.length > 0 && `(${manualSlots.length})`]
									})
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							size: "small",
							label: slotMode === "auto" ? `⚡ Auto Detect: ${activeSlots.length} Qualified (F<49.9 >15m or <49.5 >5m)` : slotMode === "select" ? `📋 Selected: ${activeSlots.length} of ${candidateDips.length} Dips` : `➕ Manual Slots: ${activeSlots.length} Configured`,
							sx: {
								fontWeight: 800,
								fontSize: 11,
								bgcolor: slotMode === "auto" ? "#ECFDF5" : slotMode === "select" ? "#EFF6FF" : "#F5F3FF",
								color: slotMode === "auto" ? "#065F46" : slotMode === "select" ? "#1E40AF" : "#5B21B6",
								border: "1px solid",
								borderColor: slotMode === "auto" ? "#A7F3D0" : slotMode === "select" ? "#BFDBFE" : "#DDD6FE"
							}
						})]
					})]
				}), filteredEventCharts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
					variant: "outlined",
					sx: {
						p: 4,
						textAlign: "center",
						borderRadius: 2
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							color: "#64748B",
							fontSize: 13
						},
						children: "No discrete event curves matching the selected filter."
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
					spacing: 2,
					children: filteredEventCharts.map((event, idx) => {
						const isOpen = openCards[event.event_id] !== false;
						const timestamps = event.series?.timestamps || [];
						const deviation = event.series?.deviation || [];
						const frequency = event.series?.frequency || [];
						let maxOd = -1e400;
						let maxOdIdx = -1;
						let lowestFreq = 1e400;
						let lowestFreqIdx = -1;
						deviation.forEach((val, i) => {
							if (val != null && val > maxOd) {
								maxOd = val;
								maxOdIdx = i;
							}
						});
						frequency.forEach((val, i) => {
							if (val != null && val < lowestFreq) {
								lowestFreq = val;
								lowestFreqIdx = i;
							}
						});
						const odAtLowestFreq = lowestFreqIdx >= 0 ? deviation[lowestFreqIdx] : null;
						const crmsCount = (event.crms_messages || []).length;
						const regCount = (event.transmission_line_events || []).length;
						const maxDev = Math.max(100, ...deviation.filter((v) => v != null).map((v) => Math.abs(v)));
						const extent = Math.ceil(maxDev / 100) * 100;
						const positiveShade = deviation.map((v, i) => frequency[i] < 49.9 && v != null && v > 0 ? v : 0);
						const negativeShade = deviation.map((v, i) => frequency[i] < 49.9 && v != null && v < 0 ? v : 0);
						const freqDipArea = frequency.map((f) => f != null && f < 49.9 ? f : 49.9);
						const crmsSeriesList = [];
						const crmsGroups = /* @__PURE__ */ new Map();
						(event.crms_messages || []).forEach((m, mIdx) => {
							const mTs = (m.timestamp || m.message_date || "").slice(11, 16);
							const nearestIdx = timestamps.map((t) => t.slice(11, 16)).indexOf(mTs);
							const cat = crmsCategory$1(m);
							if (!crmsGroups.has(cat)) crmsGroups.set(cat, []);
							const yVal = nearestIdx >= 0 ? (deviation[nearestIdx] ?? 0) + (mIdx % 5 - 2) * Math.max(extent * .03, 10) : 0;
							crmsGroups.get(cat).push({
								value: [mTs, yVal],
								crms: m
							});
						});
						Array.from(crmsGroups.entries()).forEach(([cat, points]) => {
							crmsSeriesList.push({
								name: `CRMS: ${cat}`,
								type: "scatter",
								yAxisIndex: 0,
								data: points,
								symbol: CRMS_SYMBOL,
								symbolSize: 22,
								itemStyle: {
									color: crmsColor({ category: cat }),
									borderColor: "#FFFFFF",
									borderWidth: 1.5,
									shadowColor: "rgba(0,0,0,0.3)",
									shadowBlur: 6
								},
								emphasis: { scale: 1.4 },
								z: 20
							});
						});
						const transMarkers = [];
						(event.transmission_line_events || []).forEach((pe, eIdx) => {
							const peTs = (pe.timestamp || pe.outage_date_time || "").slice(11, 16);
							const nearestIdx = timestamps.map((t) => t.slice(11, 16)).indexOf(peTs);
							const yVal = nearestIdx >= 0 ? (deviation[nearestIdx] ?? 0) + (eIdx % 4 - 1.5) * Math.max(extent * .035, 12) : 0;
							transMarkers.push({
								value: [peTs, yVal],
								transmission: pe
							});
						});
						const transSeries = transMarkers.length ? [{
							name: "Physical Regulation (Line)",
							type: "scatter",
							yAxisIndex: 0,
							data: transMarkers,
							symbol: TOWER_SYMBOL,
							symbolSize: 24,
							itemStyle: {
								color: "#0F172A",
								borderColor: "#FACC15",
								borderWidth: 1.5,
								shadowColor: "rgba(250,204,21,0.8)",
								shadowBlur: 8
							},
							emphasis: { scale: 1.45 },
							z: 22
						}] : [];
						const cardChartOption = {
							animation: false,
							tooltip: {
								trigger: "axis",
								axisPointer: { type: "cross" },
								formatter: (params) => {
									const list = Array.isArray(params) ? params : [params];
									const msgParam = list.find((item) => item.data && item.data.crms);
									if (msgParam) return formatCrmsTooltip(msgParam.data.crms);
									const transParam = list.find((item) => item.data && item.data.transmission);
									if (transParam) return formatTransmissionTooltip(transParam.data.transmission);
									let html = `<div style="font-size:12px;font-weight:800;margin-bottom:5px;color:#17365D;">${list[0]?.axisValue || ""}</div>`;
									list.forEach((item) => {
										if (item.value == null || item.seriesName.includes("Overdrawal") || item.seriesName.includes("Helping Grid") || item.seriesName.includes("CRMS:") || item.seriesName.includes("Physical Regulation")) return;
										const value = Array.isArray(item.value) ? item.value[1] : item.value;
										html += `<div>${item.marker} ${item.seriesName}: <strong>${Number(value).toFixed(item.seriesName.includes("Frequency") ? 3 : 1)}</strong></div>`;
									});
									return html;
								}
							},
							legend: {
								top: 4,
								textStyle: {
									fontSize: 11,
									fontWeight: 700
								}
							},
							grid: {
								top: 45,
								left: 65,
								right: 65,
								bottom: 55
							},
							dataZoom: [{ type: "inside" }, {
								type: "slider",
								height: 20,
								bottom: 10
							}],
							xAxis: {
								type: "category",
								boundaryGap: false,
								data: timestamps.map((t) => t.slice(11, 16)),
								axisLabel: { fontSize: 10 }
							},
							yAxis: [{
								type: "value",
								name: "Deviation (MW)",
								min: -extent,
								max: extent,
								axisLabel: { fontSize: 10 }
							}, {
								type: "value",
								name: "Frequency (Hz)",
								min: 49.4,
								max: 50.6,
								position: "right",
								axisLabel: {
									fontSize: 10,
									color: "#7C3AED"
								},
								nameTextStyle: { color: "#7C3AED" }
							}],
							series: [
								{
									name: "Overdrawal (f < 49.9 Hz)",
									type: "line",
									data: positiveShade,
									yAxisIndex: 0,
									symbol: "none",
									lineStyle: { width: 0 },
									areaStyle: {
										color: "rgba(234,179,8,0.35)",
										origin: 0
									}
								},
								{
									name: "Helping Grid (f < 49.9 Hz)",
									type: "line",
									data: negativeShade,
									yAxisIndex: 0,
									symbol: "none",
									lineStyle: { width: 0 },
									areaStyle: {
										color: "rgba(6,182,212,0.30)",
										origin: 0
									}
								},
								{
									name: `${event.state} Deviation`,
									type: "line",
									data: deviation,
									yAxisIndex: 0,
									symbol: "none",
									lineStyle: {
										width: 2.5,
										color: "#059669"
									}
								},
								{
									name: "Frequency Dip (<49.90 Hz)",
									type: "line",
									data: freqDipArea,
									yAxisIndex: 1,
									symbol: "none",
									lineStyle: { width: 0 },
									areaStyle: {
										color: "rgba(220, 38, 38, 0.28)",
										origin: 49.9
									},
									z: 1
								},
								{
									name: "Frequency (Hz)",
									type: "line",
									data: frequency,
									yAxisIndex: 1,
									symbol: "none",
									lineStyle: {
										width: 2,
										color: "#7C3AED"
									},
									markLine: {
										silent: true,
										symbol: "none",
										data: [
											{
												yAxis: 49.9,
												lineStyle: {
													color: "#DC2626",
													type: "dashed"
												},
												label: { formatter: "49.90 Hz" }
											},
											{
												yAxis: 49.7,
												lineStyle: {
													color: "#EA580C",
													type: "dashed"
												},
												label: { formatter: "49.70 Hz" }
											},
											{
												yAxis: 49.5,
												lineStyle: {
													color: "#991B1B",
													type: "dashed"
												},
												label: { formatter: "49.50 Hz" }
											}
										]
									}
								},
								...crmsSeriesList,
								...transSeries
							]
						};
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
							variant: "outlined",
							sx: {
								borderRadius: 2,
								overflow: "hidden"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								onClick: () => setOpenCards((prev) => ({
									...prev,
									[event.event_id]: !isOpen
								})),
								sx: {
									p: 1.5,
									bgcolor: "#F8FAFC",
									cursor: "pointer",
									display: "flex",
									justifyContent: "space-between",
									alignItems: "center",
									borderBottom: isOpen ? "1px solid #E2E8F0" : "none"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1,
									alignItems: "center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
										size: "small",
										children: isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 18 })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											fontSize: 13.5,
											fontWeight: 800,
											color: "#17365D"
										},
										children: [
											event.state,
											" — ",
											event.event_name
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										fontSize: 11,
										color: "#64748B",
										fontWeight: 700
									},
									children: [
										event.start_time,
										" to ",
										event.end_time
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
								in: isOpen,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: { p: 2 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											display: "grid",
											gridTemplateColumns: {
												xs: "1fr 1fr",
												md: "repeat(4, 1fr)"
											},
											gap: 1.5,
											mb: 2
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
												variant: "outlined",
												sx: {
													p: 1.2,
													bgcolor: "#F8FAFC",
													borderRadius: 1.5
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 10,
															color: "#64748B",
															textTransform: "uppercase",
															fontWeight: 700
														},
														children: "Maximum OD"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 16,
															fontWeight: 900,
															color: "#0F172A"
														},
														children: maxOdIdx >= 0 ? `${maxOd.toFixed(0)} MW` : "—"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 10.5,
															color: "#64748B"
														},
														children: maxOdIdx >= 0 ? timestamps[maxOdIdx]?.slice(11, 19) : "-"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
												variant: "outlined",
												sx: {
													p: 1.2,
													bgcolor: "#F8FAFC",
													borderRadius: 1.5
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 10,
															color: "#64748B",
															textTransform: "uppercase",
															fontWeight: 700
														},
														children: "OD at Lowest Frequency"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 16,
															fontWeight: 900,
															color: "#0F172A"
														},
														children: odAtLowestFreq != null ? `${odAtLowestFreq.toFixed(0)} MW` : "—"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 10.5,
															color: "#64748B"
														},
														children: lowestFreqIdx >= 0 ? `${lowestFreq.toFixed(3)} Hz` : "-"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
												variant: "outlined",
												sx: {
													p: 1.2,
													bgcolor: "#F8FAFC",
													borderRadius: 1.5
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 10,
															color: "#64748B",
															textTransform: "uppercase",
															fontWeight: 700
														},
														children: "CRMS Messages"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 16,
															fontWeight: 900,
															color: "#0F172A"
														},
														children: crmsCount
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 10.5,
															color: "#64748B"
														},
														children: "Violation notices mapped"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
												variant: "outlined",
												sx: {
													p: 1.2,
													bgcolor: "#F8FAFC",
													borderRadius: 1.5
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 10,
															color: "#64748B",
															textTransform: "uppercase",
															fontWeight: 700
														},
														children: "Physical Regulations"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 16,
															fontWeight: 900,
															color: "#0F172A"
														},
														children: regCount
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 10.5,
															color: "#64748B"
														},
														children: "Transmission line actions"
													})
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EChartsReact, {
										option: cardChartOption,
										style: {
											width: "100%",
											height: "460px"
										}
									})]
								})
							})]
						}, event.event_id || idx);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: selectModalOpen,
				onClose: () => setSelectModalOpen(false),
				maxWidth: "md",
				fullWidth: true,
				PaperProps: { sx: { borderRadius: 2.5 } },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: {
							pb: 1,
							bgcolor: "#F8FAFC",
							borderBottom: "1px solid #E2E8F0"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontSize: 17,
								fontWeight: 900,
								color: "#17365D",
								display: "flex",
								alignItems: "center",
								gap: 1
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListFilter, {
								size: 20,
								color: "#2563EB"
							}), " Select Frequency Events from Uploaded SCADA Data"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 12,
								color: "#64748B",
								mt: .5
							},
							children: "Check the frequency events you want to generate in Section 3.2. Auto-detection rule marks dips with F < 49.90 Hz for > 15 min OR F < 49.50 Hz for > 5 min."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						sx: { p: 2 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								display: "flex",
								justifyContent: "space-between",
								alignItems: "center",
								flexWrap: "wrap",
								gap: 1.5,
								my: 1.5,
								p: 1.2,
								bgcolor: "#F1F5F9",
								borderRadius: 1.5
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: 1,
								alignItems: "center",
								flexWrap: "wrap",
								useFlexGap: true,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "small",
										variant: "contained",
										onClick: handleSelectAllAuto,
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 14 }),
										sx: {
											bgcolor: "#059669",
											"&:hover": { bgcolor: "#047857" },
											textTransform: "none",
											fontWeight: 700,
											fontSize: 11.5
										},
										children: [
											"Select Auto-Qualified (",
											candidateDips.filter((d) => d.auto_qualified).length,
											")"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "small",
										variant: "outlined",
										onClick: handleSelectAllDips,
										sx: {
											textTransform: "none",
											fontWeight: 700,
											fontSize: 11.5
										},
										children: [
											"Select All (",
											candidateDips.length,
											")"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "outlined",
										color: "inherit",
										onClick: handleClearDipSelections,
										sx: {
											textTransform: "none",
											fontWeight: 700,
											fontSize: 11.5
										},
										children: "Clear All"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								label: `${selectedDipIds.size} of ${candidateDips.length} events selected`,
								color: selectedDipIds.size > 0 ? "primary" : "default",
								sx: {
									fontWeight: 800,
									fontSize: 11
								}
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
							component: Paper,
							variant: "outlined",
							sx: {
								maxHeight: 420,
								borderRadius: 1.5
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								size: "small",
								stickyHeader: true,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										padding: "checkbox",
										sx: {
											bgcolor: "#F8FAFC",
											fontWeight: 800
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											bgcolor: "#F8FAFC",
											fontWeight: 800,
											fontSize: 11.5
										},
										children: "#"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											bgcolor: "#F8FAFC",
											fontWeight: 800,
											fontSize: 11.5
										},
										children: "Date"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											bgcolor: "#F8FAFC",
											fontWeight: 800,
											fontSize: 11.5
										},
										children: "Time Window (IST)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											bgcolor: "#F8FAFC",
											fontWeight: 800,
											fontSize: 11.5
										},
										children: "Duration"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											bgcolor: "#F8FAFC",
											fontWeight: 800,
											fontSize: 11.5
										},
										children: "Lowest Freq"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											bgcolor: "#F8FAFC",
											fontWeight: 800,
											fontSize: 11.5
										},
										children: "Time < 49.50 Hz"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											bgcolor: "#F8FAFC",
											fontWeight: 800,
											fontSize: 11.5
										},
										children: "Qualification Status"
									})
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: candidateDips.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									colSpan: 8,
									align: "center",
									sx: {
										py: 4,
										color: "#64748B"
									},
									children: "No frequency dips below 49.90 Hz detected in the current dataset."
								}) }) : candidateDips.map((dip, idx) => {
									const isSelected = selectedDipIds.has(dip.id);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										hover: true,
										onClick: () => handleToggleDipSelect(dip.id),
										sx: {
											cursor: "pointer",
											bgcolor: isSelected ? "rgba(37, 99, 235, 0.05)" : dip.auto_qualified ? "rgba(5, 150, 105, 0.03)" : "inherit"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												padding: "checkbox",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
													checked: isSelected,
													size: "small",
													onChange: () => handleToggleDipSelect(dip.id),
													onClick: (e) => e.stopPropagation()
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													fontSize: 11.5,
													fontWeight: 700
												},
												children: idx + 1
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													fontSize: 11.5,
													fontWeight: 700
												},
												children: dip.date
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													fontSize: 11.5,
													fontWeight: 800,
													color: "#17365D"
												},
												children: dip.time_window
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
												sx: {
													fontSize: 11.5,
													fontWeight: 700
												},
												children: [dip.duration_min, " min"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { fontSize: 11.5 },
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													style: {
														fontWeight: 900,
														color: dip.min_freq < 49.5 ? "#DC2626" : dip.min_freq < 49.7 ? "#EA580C" : "#7C3AED"
													},
													children: [dip.min_freq.toFixed(3), " Hz"]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													fontSize: 11.5,
													fontWeight: 700,
													color: dip.c495_min > 0 ? "#DC2626" : "#64748B"
												},
												children: dip.c495_min > 0 ? `${dip.c495_min} min` : "—"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { fontSize: 11 },
												children: dip.auto_qualified ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: dip.qualification_reason || "✓ Auto-Qualified",
													sx: {
														bgcolor: "#ECFDF5",
														color: "#065F46",
														fontWeight: 800,
														fontSize: 10.5,
														border: "1px solid #A7F3D0"
													}
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: `Dip < 49.90 (${dip.duration_min}m)`,
													sx: {
														bgcolor: "#F1F5F9",
														color: "#475569",
														fontWeight: 600,
														fontSize: 10.5,
														border: "1px solid #CBD5E1"
													}
												})
											})
										]
									}, dip.id);
								}) })]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
						sx: {
							p: 2,
							bgcolor: "#F8FAFC",
							borderTop: "1px solid #E2E8F0"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setSelectModalOpen(false),
							sx: {
								textTransform: "none",
								fontWeight: 700
							},
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "contained",
							onClick: handleApplyDipsSelection,
							disabled: selectedDipIds.size === 0,
							sx: {
								bgcolor: "#2563EB",
								"&:hover": { bgcolor: "#1D4ED8" },
								textTransform: "none",
								fontWeight: 800,
								px: 2.5
							},
							children: [
								"Apply Selection (",
								selectedDipIds.size,
								" Events)"
							]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: manualModalOpen,
				onClose: () => setManualModalOpen(false),
				maxWidth: "sm",
				fullWidth: true,
				PaperProps: { sx: { borderRadius: 2.5 } },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: {
							pb: 1,
							bgcolor: "#F8FAFC",
							borderBottom: "1px solid #E2E8F0"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontSize: 17,
								fontWeight: 900,
								color: "#17365D",
								display: "flex",
								alignItems: "center",
								gap: 1
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
								size: 20,
								color: "#7C3AED"
							}), " Manual Event Slotting"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 12,
								color: "#64748B",
								mt: .5
							},
							children: "Specify custom event time slots to plot state overdrawal vs frequency curves, mapped CRMS messages, and transmission line regulatory actions."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						sx: { p: 2 },
						children: [
							manualError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "error",
								sx: {
									mb: 2,
									fontSize: 12
								},
								children: manualError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								variant: "outlined",
								sx: {
									p: 2,
									bgcolor: "#FAF5FF",
									borderRadius: 2,
									border: "1px solid #E9D5FF",
									mb: 2
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12.5,
										fontWeight: 800,
										color: "#5B21B6",
										mb: 1.5
									},
									children: "Add New Custom Slot"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									spacing: 1.5,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										spacing: 1.5,
										alignItems: "center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												select: true,
												size: "small",
												label: "Date",
												value: manualDate,
												onChange: (e) => setManualDate(e.target.value),
												sx: {
													flex: 1,
													bgcolor: "white"
												},
												children: uniqueDates.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
													value: d,
													children: d
												}, d))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												size: "small",
												label: "Start Time",
												type: "time",
												value: manualStartTime,
												onChange: (e) => setManualStartTime(e.target.value),
												InputLabelProps: { shrink: true },
												inputProps: { step: 60 },
												sx: {
													width: 130,
													bgcolor: "white"
												}
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												size: "small",
												label: "End Time",
												type: "time",
												value: manualEndTime,
												onChange: (e) => setManualEndTime(e.target.value),
												InputLabelProps: { shrink: true },
												inputProps: { step: 60 },
												sx: {
													width: 130,
													bgcolor: "white"
												}
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										spacing: 1.5,
										alignItems: "center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											size: "small",
											label: "Event Label / Description (Optional)",
											placeholder: "e.g. Evening Peak Overdrawal or Line Trip",
											value: manualLabel,
											onChange: (e) => setManualLabel(e.target.value),
											sx: {
												flex: 1,
												bgcolor: "white"
											}
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "contained",
											onClick: handleAddManualSlot,
											startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 15 }),
											sx: {
												bgcolor: "#7C3AED",
												"&:hover": { bgcolor: "#6D28D9" },
												textTransform: "none",
												fontWeight: 800,
												whiteSpace: "nowrap"
											},
											children: "Add Slot"
										})]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									fontSize: 13,
									fontWeight: 800,
									color: "#17365D",
									mb: 1
								},
								children: [
									"Configured Manual Slots (",
									manualSlots.length,
									")"
								]
							}),
							manualSlots.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
								variant: "outlined",
								sx: {
									p: 3,
									textAlign: "center",
									borderRadius: 1.5,
									color: "#64748B"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: { fontSize: 12 },
									children: [
										"No manual slots added yet. Fill out the date and times above and click ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "\"Add Slot\"" }),
										"."
									]
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
								component: Paper,
								variant: "outlined",
								sx: {
									maxHeight: 220,
									borderRadius: 1.5
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									size: "small",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										sx: { bgcolor: "#F8FAFC" },
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													fontWeight: 800,
													fontSize: 11
												},
												children: "#"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													fontWeight: 800,
													fontSize: 11
												},
												children: "Date"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													fontWeight: 800,
													fontSize: 11
												},
												children: "Time Window"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													fontWeight: 800,
													fontSize: 11
												},
												children: "Label"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												align: "right",
												sx: {
													fontWeight: 800,
													fontSize: 11
												},
												children: "Action"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: manualSlots.map((s, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												fontSize: 11.5,
												fontWeight: 700
											},
											children: idx + 1
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												fontSize: 11.5,
												fontWeight: 700
											},
											children: s.date
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
											sx: {
												fontSize: 11.5,
												fontWeight: 800,
												color: "#17365D"
											},
											children: [
												s.start_time.slice(11, 16),
												" – ",
												s.end_time.slice(11, 16)
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontSize: 11.5 },
											children: s.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
												size: "small",
												color: "error",
												onClick: () => handleDeleteManualSlot(s.id),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 15 })
											})
										})
									] }, s.id)) })]
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
						sx: {
							p: 2,
							bgcolor: "#F8FAFC",
							borderTop: "1px solid #E2E8F0"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setManualModalOpen(false),
							sx: {
								textTransform: "none",
								fontWeight: 700
							},
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "contained",
							onClick: handleApplyManualSlots,
							disabled: manualSlots.length === 0,
							sx: {
								bgcolor: "#7C3AED",
								"&:hover": { bgcolor: "#6D28D9" },
								textTransform: "none",
								fontWeight: 800,
								px: 2.5
							},
							children: [
								"Apply Manual Slots (",
								manualSlots.length,
								" Slots)"
							]
						})]
					})
				]
			})
		]
	});
}
// src/pages/FrequencyReport/components/StateHeatmapPanel.jsx
function blockTimeLabel(block) {
	const startMin = (block - 1) * 15;
	const endMin = block * 15;
	return `${String(Math.floor(startMin / 60)).padStart(2, "0")}:${String(startMin % 60).padStart(2, "0")}–${String(Math.floor(endMin / 60)).padStart(2, "0")}:${String(endMin % 60).padStart(2, "0")}`;
}
function StateHeatmapPanel({ result, sessionToken, saveBlob }) {
	const [data, setData] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [selectedState, setSelectedState] = (0, import_react.useState)("");
	const [viewMode, setViewMode] = (0, import_react.useState)("publication");
	const [enlarged, setEnlarged] = (0, import_react.useState)(false);
	const [downloading, setDownloading] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!sessionToken) return;
		setLoading(true);
		setError("");
		API.getStateHeatmaps(sessionToken).then((res) => {
			setData(res);
			if (res.states && res.states.length > 0) setSelectedState(res.states[0]);
		}).catch((err) => {
			setError(err?.response?.data?.detail || err.message || "Failed to load state heatmaps");
		}).finally(() => setLoading(false));
	}, [sessionToken]);
	const activeStats = (0, import_react.useMemo)(() => {
		if (!data || !selectedState) return null;
		return data.state_stats?.[selectedState] || null;
	}, [data, selectedState]);
	const activeInteractive = (0, import_react.useMemo)(() => {
		if (!data || !selectedState) return null;
		return data.interactive_data?.[selectedState] || null;
	}, [data, selectedState]);
	const echartsOption = (0, import_react.useMemo)(() => {
		if (!activeInteractive) return {};
		const { days, blocks, matrix, schedule_matrix, actual_matrix, raw_deviation_matrix } = activeInteractive;
		const seriesData = [];
		let maxVal = 100;
		for (let dIdx = 0; dIdx < days.length; dIdx++) for (let bIdx = 0; bIdx < blocks.length; bIdx++) {
			const val = matrix[dIdx]?.[bIdx] ?? 0;
			const sch = schedule_matrix?.[dIdx]?.[bIdx] ?? 0;
			const act = actual_matrix?.[dIdx]?.[bIdx] ?? 0;
			const rawDev = raw_deviation_matrix?.[dIdx]?.[bIdx] ?? 0;
			if (val > maxVal) maxVal = val;
			seriesData.push([
				bIdx,
				dIdx,
				Math.round(val),
				Math.round(sch),
				Math.round(act),
				Math.round(rawDev)
			]);
		}
		const xTicks = [
			0,
			4,
			8,
			12,
			16,
			20,
			24,
			28,
			32,
			36,
			40,
			44,
			48,
			52,
			56,
			60,
			64,
			68,
			72,
			76,
			80,
			84,
			88,
			92
		];
		return {
			tooltip: {
				position: "top",
				formatter: (params) => {
					const [bIdx, dIdx, val, sch, act, rawDev] = params.data;
					const day = days[dIdx];
					const block = blocks[bIdx];
					const timeRange = blockTimeLabel(block);
					return `<div style="font-family: sans-serif; font-size: 12px; line-height: 1.5;">
            <div style="font-weight: 800; color: #17365D; border-bottom: 1px solid #CBD5E1; padding-bottom: 3px; margin-bottom: 4px;">
              ${selectedState} — Day ${day}, Block ${block} (${timeRange} IST)
            </div>
            <div>Positive Deviation (OD/UI): <strong style="color: ${val >= 500 ? "#DC2626" : val > 0 ? "#D97706" : "#10B981"};">${val.toLocaleString()} MW</strong></div>
            <div>Average Actual: <strong>${act.toLocaleString()} MW</strong></div>
            <div>Average Schedule: <strong>${sch.toLocaleString()} MW</strong></div>
            <div>Net Deviation: <strong>${rawDev > 0 ? `+${rawDev.toLocaleString()}` : rawDev.toLocaleString()} MW</strong></div>
          </div>`;
				}
			},
			grid: {
				top: 45,
				left: 60,
				right: 80,
				bottom: 60
			},
			xAxis: {
				type: "category",
				data: blocks.map((b) => String(b)),
				name: "Time Block (1-96; 15-minute blocks)",
				nameLocation: "middle",
				nameGap: 36,
				nameTextStyle: {
					fontWeight: "bold",
					fontSize: 11,
					color: "#1E293B"
				},
				splitArea: { show: false },
				splitLine: {
					show: true,
					lineStyle: {
						color: "#FFFFFF",
						width: .5
					}
				},
				axisLabel: {
					interval: (index) => xTicks.includes(index),
					formatter: (value) => value,
					fontSize: 10
				}
			},
			yAxis: {
				type: "category",
				data: days.map((d) => String(d)),
				name: "Day of the Month",
				nameLocation: "middle",
				nameGap: 42,
				nameTextStyle: {
					fontWeight: "bold",
					fontSize: 11,
					color: "#1E293B"
				},
				splitArea: { show: false },
				splitLine: {
					show: true,
					lineStyle: {
						color: "#FFFFFF",
						width: .5
					}
				},
				axisLabel: { fontSize: 10 }
			},
			visualMap: {
				min: 0,
				max: Math.ceil(maxVal / 100) * 100,
				calculable: true,
				orient: "vertical",
				right: 5,
				top: "middle",
				itemHeight: 180,
				inRange: { color: [
					"#FFFFD4",
					"#FED976",
					"#FEB24C",
					"#FD8D3C",
					"#F03B20",
					"#BD0026",
					"#800026"
				] },
				text: ["High MW", "0 MW"],
				textStyle: {
					fontSize: 10,
					fontWeight: "bold"
				}
			},
			series: [{
				name: "OD/UI (MW)",
				type: "heatmap",
				data: seriesData,
				label: {
					show: true,
					formatter: (params) => {
						const val = params.data[2];
						return val >= 500 ? String(val) : "";
					},
					fontSize: 8.5,
					fontWeight: "bold",
					color: "#FFFFFF",
					backgroundColor: "rgba(0,0,0,0.85)",
					padding: [2, 3],
					borderRadius: 3
				},
				itemStyle: {
					borderColor: "#FFFFFF",
					borderWidth: .5
				},
				emphasis: { itemStyle: {
					shadowBlur: 10,
					shadowColor: "rgba(0, 0, 0, 0.5)",
					borderColor: "#1E3A8A",
					borderWidth: 1.5
				} }
			}]
		};
	}, [activeInteractive, selectedState]);
	const handleDownloadPlot = async (state) => {
		try {
			setDownloading(true);
			await saveBlob(await API.downloadStateHeatmapPlot(sessionToken, state), `${state.replace(/[^A-Za-z0-9_-]+/g, "_")}_OD_UI_Heatmap.png`);
		} catch (e) {
			setError(e?.message || "Failed to download heatmap image");
		} finally {
			setDownloading(false);
		}
	};
	const handleDownloadZip = async () => {
		try {
			setDownloading(true);
			await saveBlob(await API.downloadStateHeatmapsZip(sessionToken), "State_OD_UI_Heatmaps.zip");
		} catch (e) {
			setError(e?.message || "Failed to download heatmaps ZIP");
		} finally {
			setDownloading(false);
		}
	};
	const handleDownloadExcel = async () => {
		try {
			setDownloading(true);
			await saveBlob(await API.downloadStateHeatmapsExcel(sessionToken), `State_OD_UI_Heatmap_Data_${data?.period || "month"}.xlsx`);
		} catch (e) {
			setError(e?.message || "Failed to download heatmap Excel");
		} finally {
			setDownloading(false);
		}
	};
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		variant: "outlined",
		sx: {
			p: 4,
			mt: 2,
			textAlign: "center",
			borderRadius: 3
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
				size: 36,
				sx: { color: "#17365D" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					mt: 1.5,
					fontSize: 14,
					fontWeight: 700,
					color: "#17365D"
				},
				children: "Generating 15-minute time block OD/UI heatmaps for constituent states…"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					fontSize: 12,
					color: "#64748B"
				},
				children: "Calculating 96 block averages across each calendar day"
			})
		]
	});
	if (error && !data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
		severity: "warning",
		sx: {
			mt: 2,
			borderRadius: 2
		},
		children: error
	});
	if (!data || !data.states?.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
		variant: "outlined",
		sx: {
			p: 3,
			mt: 2,
			textAlign: "center",
			borderRadius: 3
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
			sx: { color: "#64748B" },
			children: "No State Heatmap data available. Ensure the uploaded workbook contains State actual and schedule columns."
		})
	});
	const states = data.states || [];
	const currentImgUri = data.plots_base64?.[selectedState];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: { mt: 2 },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				elevation: 0,
				sx: {
					p: 2.5,
					border: "1px solid #CBD5E1",
					borderRadius: 3,
					background: "linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)",
					mb: 2
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					justifyContent: "space-between",
					alignItems: "flex-start",
					flexWrap: "wrap",
					useFlexGap: true,
					gap: 2,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 18,
								fontWeight: 900,
								color: "#17365D"
							},
							children: "State Performance by Heatmap"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							size: "small",
							label: data.period || "Uploaded Period",
							sx: {
								bgcolor: "#EFF6FF",
								color: "#1D4ED8",
								fontWeight: 800,
								fontSize: 11
							}
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							fontSize: 12,
							color: "#64748B",
							mt: .5,
							maxWidth: 900
						},
						children: [
							"15-minute time block average Overdrawal / Positive Deviation (OD/UI in MW) across each day of the month.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: " X-axis:" }),
							" 1-96 Time Blocks (15-min intervals). ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Y-axis:" }),
							" Day of the Month (1 to ",
							activeInteractive?.days?.length || 30,
							"). Severe overdrawal spikes (≥ 500 MW) are highlighted with value badges."
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						flexWrap: "wrap",
						useFlexGap: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outlined",
								size: "small",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 }),
								disabled: downloading,
								onClick: () => handleDownloadPlot(selectedState),
								sx: {
									textTransform: "none",
									fontSize: 12,
									fontWeight: 700
								},
								children: "Download PNG"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outlined",
								size: "small",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 }),
								disabled: downloading,
								onClick: handleDownloadZip,
								sx: {
									textTransform: "none",
									fontSize: 12,
									fontWeight: 700
								},
								children: "All States (ZIP)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								size: "small",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 }),
								disabled: downloading,
								onClick: handleDownloadExcel,
								sx: {
									bgcolor: "#059669",
									"&:hover": { bgcolor: "#047857" },
									textTransform: "none",
									fontSize: 12,
									fontWeight: 700
								},
								children: "Download Data (.xlsx)"
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					justifyContent: "space-between",
					alignItems: "center",
					flexWrap: "wrap",
					useFlexGap: true,
					sx: {
						mt: 2,
						pt: 1.5,
						borderTop: "1px solid #E2E8F0"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
						value: selectedState,
						onChange: (_, val) => setSelectedState(val),
						variant: "scrollable",
						scrollButtons: "auto",
						sx: {
							minHeight: 38,
							"& .MuiTab-root": {
								minHeight: 38,
								py: .5,
								px: 2,
								textTransform: "none",
								fontWeight: 750,
								fontSize: 12.5
							}
						},
						children: states.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
							value: st,
							label: st
						}, st))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11,
									fontWeight: 700,
									color: "#64748B"
								},
								children: "View Mode:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								variant: viewMode === "publication" ? "contained" : "outlined",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { size: 14 }),
								onClick: () => setViewMode("publication"),
								sx: {
									textTransform: "none",
									fontSize: 11,
									py: .3
								},
								children: "Publication Chart"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								variant: viewMode === "interactive" ? "contained" : "outlined",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layout, { size: 14 }),
								onClick: () => setViewMode("interactive"),
								sx: {
									textTransform: "none",
									fontSize: 11,
									py: .3
								},
								children: "Interactive ECharts"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								variant: viewMode === "grid" ? "contained" : "outlined",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid3x3, { size: 14 }),
								onClick: () => setViewMode("grid"),
								sx: {
									textTransform: "none",
									fontSize: 11,
									py: .3
								},
								children: "All States Grid"
							})
						]
					})]
				})]
			}),
			activeStats && viewMode !== "grid" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
				direction: "row",
				flexWrap: "wrap",
				useFlexGap: true,
				spacing: 1.5,
				sx: { mb: 2 },
				children: [
					[
						"Peak 15-min OD/UI",
						`${activeStats.max_od?.toLocaleString()} MW`,
						"#DC2626",
						`Day ${activeStats.max_od_day}, Block ${activeStats.max_od_block} (${activeStats.max_od_time} IST)`
					],
					[
						"Average Positive OD",
						`${activeStats.avg_od?.toLocaleString()} MW`,
						"#D97706",
						"Mean overdrawal during adverse blocks"
					],
					[
						"Overdrawal Blocks",
						`${activeStats.od_blocks_count?.toLocaleString()} / ${activeStats.total_blocks?.toLocaleString()}`,
						"#17365D",
						`${activeStats.od_percentage}% of total 15-min intervals`
					],
					[
						"Severe Blocks (≥500 MW)",
						`${activeStats.severe_blocks_count?.toLocaleString()} blocks`,
						activeStats.severe_blocks_count > 0 ? "#DC2626" : "#059669",
						"Annotated with bold badges"
					]
				].map(([title, val, color, sub]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						flex: "1 1 200px",
						p: 1.5,
						bgcolor: "#FFFFFF",
						border: "1px solid #CBD5E1",
						borderRadius: 2,
						boxShadow: "0 1px 3px rgba(15,23,42,0.03)"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 10.5,
								fontWeight: 800,
								color: "#64748B",
								textTransform: "uppercase"
							},
							children: title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 18,
								fontWeight: 900,
								color,
								mt: .2
							},
							children: val
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 10.5,
								color: "#64748B",
								mt: .2
							},
							children: sub
						})
					]
				}, title))
			}),
			viewMode === "publication" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				variant: "outlined",
				sx: {
					p: 2,
					borderRadius: 3,
					bgcolor: "#FFFFFF",
					position: "relative",
					overflow: "hidden"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					justifyContent: "space-between",
					alignItems: "center",
					sx: { mb: 1 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							fontSize: 14,
							fontWeight: 800,
							color: "#17365D"
						},
						children: [
							selectedState,
							" — ",
							data.period,
							": OD/UI Heatmap (15-minute Time Blocks)"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: "outlined",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Expand, { size: 14 }),
							onClick: () => setEnlarged(true),
							sx: {
								textTransform: "none",
								fontSize: 11
							},
							children: "Enlarge View"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: "outlined",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 }),
							onClick: () => handleDownloadPlot(selectedState),
							sx: {
								textTransform: "none",
								fontSize: 11
							},
							children: "Save Image"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						display: "flex",
						justifyContent: "center",
						alignItems: "center",
						bgcolor: "#FFFFFF",
						borderRadius: 2,
						p: 1,
						cursor: "zoom-in"
					},
					onClick: () => setEnlarged(true),
					title: "Click to enlarge",
					children: currentImgUri ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: currentImgUri,
						alt: `${selectedState} OD/UI Heatmap`,
						style: {
							width: "100%",
							maxHeight: "720px",
							objectFit: "contain",
							borderRadius: 4
						}
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							p: 4,
							color: "#64748B"
						},
						children: ["No heatmap image generated for ", selectedState]
					})
				})]
			}),
			viewMode === "interactive" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				variant: "outlined",
				sx: {
					p: 2,
					borderRadius: 3,
					bgcolor: "#FFFFFF"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					justifyContent: "space-between",
					alignItems: "center",
					sx: { mb: 1 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							fontSize: 14,
							fontWeight: 800,
							color: "#17365D"
						},
						children: [
							"Interactive Heatmap — ",
							selectedState,
							" (",
							data.period,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 11,
							color: "#64748B"
						},
						children: "Hover over any 15-minute cell to view detailed schedule, actual, and net deviation readings"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						height: 600,
						width: "100%"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EChartsReact, {
						option: echartsOption,
						style: {
							height: "100%",
							width: "100%"
						}
					})
				})]
			}),
			viewMode === "grid" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					display: "grid",
					gridTemplateColumns: {
						xs: "1fr",
						lg: "1fr 1fr"
					},
					gap: 2
				},
				children: states.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					variant: "outlined",
					sx: {
						p: 2,
						borderRadius: 2
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						justifyContent: "space-between",
						alignItems: "center",
						sx: { mb: 1 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 13,
								fontWeight: 800,
								color: "#17365D"
							},
							children: st
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								variant: "outlined",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Expand, { size: 13 }),
								onClick: () => {
									setSelectedState(st);
									setEnlarged(true);
								},
								sx: {
									textTransform: "none",
									fontSize: 11,
									py: .2
								},
								children: "Enlarge"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								variant: "outlined",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 13 }),
								onClick: () => handleDownloadPlot(st),
								sx: {
									textTransform: "none",
									fontSize: 11,
									py: .2
								},
								children: "Save"
							})]
						})]
					}), data.plots_base64?.[st] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: data.plots_base64[st],
						alt: `${st} OD/UI Heatmap`,
						style: {
							width: "100%",
							height: "auto",
							cursor: "zoom-in"
						},
						onClick: () => {
							setSelectedState(st);
							setEnlarged(true);
						}
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							p: 3,
							textAlign: "center",
							color: "#64748B"
						},
						children: "No image available"
					})]
				}, st))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: enlarged,
				onClose: () => setEnlarged(false),
				maxWidth: "xl",
				fullWidth: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						py: 1.5
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							fontWeight: 800,
							fontSize: 16,
							color: "#17365D"
						},
						children: [
							selectedState,
							" — ",
							data.period,
							": OD/UI Heatmap (15-minute Time Blocks)"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: "outlined",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 }),
							onClick: () => handleDownloadPlot(selectedState),
							sx: {
								textTransform: "none",
								fontSize: 11.5
							},
							children: "Download High-Res PNG"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							size: "small",
							onClick: () => setEnlarged(false),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					sx: {
						p: 1,
						textAlign: "center",
						bgcolor: "#FFFFFF"
					},
					children: currentImgUri && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: currentImgUri,
						alt: `${selectedState} OD/UI Heatmap enlarged`,
						style: {
							width: "100%",
							maxHeight: "85vh",
							objectFit: "contain"
						}
					})
				})]
			})
		]
	});
}
// src/pages/FrequencyReport/components/OptimizedWarnings.jsx
/**
* OptimizedWarnings: An executive, compact, world-class UI component for displaying
* data availability notes, generator schedule notices, and coverage warnings without
* cluttering the interface with dozens of repetitive bulky warning banners.
*/
function OptimizedWarnings({ warnings = [], title = "Data Availability & Entity Notes" }) {
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	const parsed = (0, import_react.useMemo)(() => {
		if (!warnings || !Array.isArray(warnings) || !warnings.length) return {
			total: 0,
			scheduleStations: [],
			excludedGenerators: [],
			generalNotices: []
		};
		const uniqueRaw = Array.from(new Set(warnings.filter(Boolean)));
		const scheduleStations = [];
		const excludedGenerators = [];
		const generalNotices = [];
		uniqueRaw.forEach((w) => {
			const text = String(w).trim();
			const groupedScheduleMatch = text.match(/^(\d+)\s+generating station\(s\)\s+without separate schedule column[^:]*:\s*(.*)$/i);
			if (groupedScheduleMatch) {
				const stationList = groupedScheduleMatch[2].split(",").map((s) => s.trim()).filter(Boolean);
				scheduleStations.push(...stationList);
				return;
			}
			const singleScheduleMatch = text.match(/^(.*?):\s*no separate schedule column;\s*OD\/UI remains unavailable\.?$/i);
			if (singleScheduleMatch) {
				scheduleStations.push(singleScheduleMatch[1].trim());
				return;
			}
			const excludedMatch = text.match(/^(?:State-sector or unclassified generators excluded[^:]*):\s*(.*)$/i);
			if (excludedMatch) {
				const genList = excludedMatch[1].split(",").map((s) => s.trim()).filter(Boolean);
				excludedGenerators.push(...genList);
				return;
			}
			generalNotices.push(text);
		});
		const uniqStations = Array.from(new Set(scheduleStations));
		const uniqExcluded = Array.from(new Set(excludedGenerators));
		return {
			total: uniqStations.length + uniqExcluded.length + generalNotices.length,
			scheduleStations: uniqStations,
			excludedGenerators: uniqExcluded,
			generalNotices
		};
	}, [warnings]);
	if (!parsed.total) return null;
	const summaryParts = [];
	if (parsed.scheduleStations.length > 0) summaryParts.push(`${parsed.scheduleStations.length} station(s) lack separate schedule (OD/UI unavailable)`);
	if (parsed.excludedGenerators.length > 0) summaryParts.push(`${parsed.excludedGenerators.length} state-sector generator(s) excluded from ISGS/IPP drawal`);
	if (parsed.generalNotices.length > 0) summaryParts.push(`${parsed.generalNotices.length} system notice(s)`);
	const summaryText = summaryParts.join(" · ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			my: 1.5,
			borderRadius: "9px",
			border: "1px solid #FCD34D",
			background: "linear-gradient(135deg, #FEFCE8 0%, #FFFBEB 100%)",
			p: "7px 14px",
			boxShadow: "0 1px 3px rgba(217, 119, 6, 0.05)"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: 1.5,
				flexWrap: "wrap"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					display: "flex",
					alignItems: "center",
					gap: 1,
					minWidth: 0,
					flex: "1 1 auto"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertTriangle, {
					size: 15,
					color: "#D97706",
					style: { flexShrink: 0 }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: { minWidth: 0 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							display: "flex",
							alignItems: "center",
							gap: 1,
							flexWrap: "wrap"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 12.5,
								fontWeight: 800,
								color: "#92400E"
							},
							children: title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							size: "small",
							label: `${parsed.total} Notice${parsed.total > 1 ? "s" : ""}`,
							sx: {
								height: 18,
								fontSize: 10,
								fontWeight: 800,
								bgcolor: "#FDE68A",
								color: "#78350F"
							}
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 11,
							color: "#B45309",
							mt: .1,
							overflow: "hidden",
							textOverflow: "ellipsis",
							whiteSpace: "nowrap",
							maxWidth: {
								xs: "260px",
								sm: "500px",
								md: "750px"
							}
						},
						title: summaryText,
						children: summaryText
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "small",
				onClick: () => setExpanded((v) => !v),
				endIcon: expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 13 }),
				sx: {
					textTransform: "none",
					fontSize: 11,
					fontWeight: 800,
					color: "#92400E",
					bgcolor: "rgba(251, 191, 36, 0.22)",
					"&:hover": { bgcolor: "rgba(251, 191, 36, 0.38)" },
					px: 1.25,
					py: .25,
					minHeight: 24,
					borderRadius: "6px",
					border: "1px solid #FCD34D"
				},
				children: expanded ? "Hide Details" : "View Details"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
			in: expanded,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					mt: 1.25,
					pt: 1,
					borderTop: "1px solid #FDE68A"
				},
				children: [
					parsed.scheduleStations.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: { mb: 1 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontSize: 10.5,
								fontWeight: 800,
								color: "#78350F",
								textTransform: "uppercase",
								letterSpacing: .4,
								mb: .5
							},
							children: [
								"Generating Stations Without Separate Schedule (",
								parsed.scheduleStations.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								display: "flex",
								flexWrap: "wrap",
								gap: .5,
								maxHeight: 110,
								overflowY: "auto",
								p: .75,
								bgcolor: "rgba(255, 255, 255, 0.75)",
								borderRadius: "6px",
								border: "1px solid #FDE68A"
							},
							children: parsed.scheduleStations.map((station) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								label: station,
								sx: {
									bgcolor: "#FFFFFF",
									color: "#92400E",
									border: "1px solid #FCD34D",
									fontSize: 10,
									fontWeight: 700,
									height: 20
								}
							}, station))
						})]
					}),
					parsed.excludedGenerators.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: { mb: 1 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontSize: 10.5,
								fontWeight: 800,
								color: "#78350F",
								textTransform: "uppercase",
								letterSpacing: .4,
								mb: .5
							},
							children: [
								"State-Sector / Unclassified Units Excluded from State Drawal (",
								parsed.excludedGenerators.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								display: "flex",
								flexWrap: "wrap",
								gap: .5,
								maxHeight: 80,
								overflowY: "auto",
								p: .75,
								bgcolor: "rgba(255, 255, 255, 0.75)",
								borderRadius: "6px",
								border: "1px solid #FDE68A"
							},
							children: parsed.excludedGenerators.map((gen) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								label: gen,
								sx: {
									bgcolor: "#FFFFFF",
									color: "#92400E",
									border: "1px solid #FCD34D",
									fontSize: 10,
									fontWeight: 700,
									height: 20
								}
							}, gen))
						})]
					}),
					parsed.generalNotices.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							display: "flex",
							flexDirection: "column",
							gap: .4,
							mt: .5
						},
						children: parsed.generalNotices.map((notice, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontSize: 11,
								color: "#92400E",
								lineHeight: 1.4
							},
							children: ["• ", notice]
						}, idx))
					})
				]
			})
		})]
	});
}
// src/pages/FrequencyReport/components/FrequencyAnalysisResults.jsx
var GROUPS$1 = [
	"State",
	"ISGS",
	"IPP"
];
var reportMonth = (month) => /^\d{4}-\d{2}$/.test(month || "") ? `${[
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
][Number(month.slice(5)) - 1]}-${month.slice(0, 4)}` : "";
var stamp$2 = (text) => String(text || "").replace("T", " ");
function FrequencyAnalysisResults({ result, saveBlob, onHtmlReport }) {
	const levels = result?.event_type === "high" ? ["50.05"] : LEVELS;
	const high = result?.event_type === "high";
	const [group, setGroup] = (0, import_react.useState)("State");
	const [detail, setDetail] = (0, import_react.useState)(false);
	const [page, setPage] = (0, import_react.useState)(0);
	const [table, setTable] = (0, import_react.useState)({
		rows: [],
		total: 0
	});
	const [state, setState] = (0, import_react.useState)("");
	const [chart, setChart] = (0, import_react.useState)(null);
	const [loadingTable, setLoadingTable] = (0, import_react.useState)(false);
	const [loadingChart, setLoadingChart] = (0, import_react.useState)(false);
	const [exporting, setExporting] = (0, import_react.useState)(false);
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [sections, setSections] = (0, import_react.useState)({
		include_chronology: true,
		include_entity_performance: true,
		performance_groups: GROUPS$1
	});
	const [reportText, setReportText] = (0, import_react.useState)({
		executive_summary: "",
		general_notes: "",
		state_observations: "",
		generator_observations: "",
		chronology_notes: "",
		adms_ufr_remarks: ""
	});
	const [editReportText, setEditReportText] = (0, import_react.useState)(false);
	const [reportingMonth, setReportingMonth] = (0, import_react.useState)(result?.summary?.analysis_start?.slice(0, 7) || "");
	(0, import_react.useEffect)(() => {
		setReportingMonth(result?.summary?.analysis_start?.slice(0, 7) || "");
	}, [result?.result_token]);
	const chartCache = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const tableCache = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const session = result?.session_token, token = result?.result_token;
	const [odData, setOdData] = (0, import_react.useState)(null);
	const [loadingOd, setLoadingOd] = (0, import_react.useState)(false);
	const [odError, setOdError] = (0, import_react.useState)("");
	const [enlargedScatterState, setEnlargedScatterState] = (0, import_react.useState)(null);
	const [chronoStateFilter, setChronoStateFilter] = (0, import_react.useState)("ALL");
	(0, import_react.useEffect)(() => {
		setPage(0);
		setState(result?.states?.[0]?.entity_id || "");
		setChart(null);
		setError("");
		setOdData(null);
		chartCache.current.clear();
		tableCache.current.clear();
	}, [session, token]);
	(0, import_react.useEffect)(() => {
		if (group === "State Scatter" && !odData && session) {
			setLoadingOd(true);
			setOdError("");
			API.getOdFrequencyPlots(session).then((data) => setOdData(data)).catch((err) => setOdError(err?.response?.data?.detail || err.message)).finally(() => setLoadingOd(false));
		}
	}, [
		group,
		session,
		odData
	]);
	(0, import_react.useEffect)(() => {
		if (!session || !detail && !["Chronology", "Message Categories"].includes(group) || group === "State Scatter" || group === "State Overdrawal Plots" || group === "State Heatmap" || group === "Frequency Event Tables" || group === "Frequency Curves") return;
		let active = true;
		const key = `${token}:${group}:${page}`;
		setLoadingTable(true);
		setTable({
			rows: [],
			total: 0
		});
		(tableCache.current.get(key) ? Promise.resolve(tableCache.current.get(key)) : API.getFrequencyAnalysisTable({
			session_token: session,
			result_token: token,
			group,
			offset: page * 50,
			limit: 50
		})).then((response) => {
			if (active) {
				tableCache.current.set(key, response);
				if (tableCache.current.size > 30) tableCache.current.delete(tableCache.current.keys().next().value);
				setTable(response);
			}
		}).catch((err) => active && setError(err?.response?.data?.detail || err.message)).finally(() => active && setLoadingTable(false));
		return () => {
			active = false;
		};
	}, [
		session,
		token,
		group,
		detail,
		page
	]);
	(0, import_react.useEffect)(() => {
		if (!session || !state) return;
		let active = true;
		const key = `${token}:${state}`;
		setLoadingChart(true);
		setChart(null);
		(chartCache.current.get(key) ? Promise.resolve(chartCache.current.get(key)) : API.getFrequencyAnalysisChart({
			session_token: session,
			result_token: token,
			entity_id: state
		})).then((response) => {
			if (active) {
				chartCache.current.set(key, response);
				setChart(response);
			}
		}).catch((err) => active && setError(err?.response?.data?.detail || err.message)).finally(() => active && setLoadingChart(false));
		return () => {
			active = false;
		};
	}, [
		session,
		token,
		state
	]);
	const option = (0, import_react.useMemo)(() => {
		const points = chart?.points || [];
		const colors = [
			"#F59E0B",
			"#EA580C",
			"#DC2626"
		];
		return {
			animation: false,
			legend: {
				top: 0,
				type: "scroll"
			},
			grid: {
				top: 55,
				left: 65,
				right: 70,
				bottom: 65
			},
			tooltip: {
				trigger: "axis",
				formatter: (params) => {
					const index = params[0]?.dataIndex, point = points[index];
					return point ? `${stamp$2(point.timestamp)} IST<br/>Frequency: ${frequencyValue(point.frequency)} Hz<br/>State ${high ? "UD" : "OD"}: ${overdrawalValue(high ? point.deviation_mw == null ? null : Math.max(-point.deviation_mw, 0) : point.od_mw)} MW` : "";
				}
			},
			xAxis: {
				type: "category",
				boundaryGap: false,
				data: points.map((point) => stamp$2(point.timestamp)),
				axisLabel: { formatter: (text) => text.slice(5, 16) }
			},
			yAxis: [{
				type: "value",
				name: high ? "State UD (MW)" : "State OD (MW)",
				min: 0,
				axisLabel: { formatter: (value) => overdrawalValue(value) }
			}, {
				type: "value",
				name: "Frequency (Hz)",
				scale: true,
				min: (value) => Math.min(49.45, value.min - .03),
				max: (value) => Math.max(50.08, value.max + .03),
				axisLabel: { formatter: (value) => frequencyValue(value) }
			}],
			dataZoom: [{ type: "inside" }, {
				type: "slider",
				bottom: 10,
				height: 23
			}],
			series: [
				{
					name: high ? "State UD" : "State OD",
					type: "line",
					showSymbol: false,
					connectNulls: false,
					data: points.map((point) => high ? point.deviation_mw == null ? null : Math.max(-point.deviation_mw, 0) : point.od_mw),
					lineStyle: {
						color: "#059669",
						width: 2
					}
				},
				...levels.map((level, index) => ({
					name: `${high ? "UD at f >" : "OD at f <"}${level}`,
					type: "line",
					showSymbol: false,
					connectNulls: false,
					data: points.map((point) => point.frequency == null || point.od_mw == null ? null : (high ? point.frequency > Number(level) : point.frequency < Number(level)) ? high ? Math.max(-point.deviation_mw, 0) : point.od_mw : 0),
					lineStyle: { width: 0 },
					areaStyle: {
						color: colors[index],
						opacity: .2
					},
					z: index + 1
				})),
				{
					name: "Frequency Dip (<49.90 Hz)",
					type: "line",
					showSymbol: false,
					connectNulls: false,
					yAxisIndex: 1,
					data: points.map((point) => point.frequency != null && point.frequency < 49.9 ? point.frequency : 49.9),
					lineStyle: { width: 0 },
					areaStyle: {
						color: "rgba(220, 38, 38, 0.28)",
						origin: 49.9
					},
					z: 1
				},
				{
					name: "Frequency",
					type: "line",
					showSymbol: false,
					connectNulls: false,
					yAxisIndex: 1,
					data: points.map((point) => point.frequency),
					lineStyle: {
						color: "#7C3AED",
						width: 1.8
					},
					markLine: {
						silent: true,
						symbol: "none",
						data: levels.map((level, index) => ({
							yAxis: Number(level),
							name: `${level} Hz`,
							lineStyle: {
								color: colors[index],
								type: "dashed"
							},
							label: { formatter: `${level} Hz` }
						}))
					}
				}
			]
		};
	}, [chart, high]);
	if (!result) return null;
	const summary = result.summary;
	const generate = async (format, downloadHtml = false) => {
		setExporting(true);
		setError("");
		try {
			const response = await API.exportFrequencyAnalysis({
				session_token: session,
				result_token: token,
				format,
				layout: ["pdf", "docx"].includes(format) ? "monthly-template" : "compact",
				reporting_month: !high && ["pdf", "docx"].includes(format) ? reportingMonth || null : null,
				report_text: reportText,
				...sections
			});
			if (format === "html" && downloadHtml) await saveBlob(new Blob([response.html_document], { type: "text/html;charset=utf-8" }), `Frequency_Analysis_${result.event_type || "low"}.html`);
			else if (format === "html") await onHtmlReport(response);
			else await saveBlob(response, ["pdf", "docx"].includes(format) ? `Frequency_Operation_Report_${!high && reportingMonth ? reportMonth(reportingMonth) : summary.analysis_start?.slice(0, 10)}.${format}` : `Consolidated_Frequency_Analysis.${format}`);
		} catch (err) {
			let detail = err?.response?.data?.detail || err.message;
			if (err?.response?.data instanceof Blob) try {
				detail = JSON.parse(await err.response.data.text()).detail || detail;
			} catch {}
			setError(detail);
		} finally {
			setExporting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			p: 2,
			border: "1px solid #BFE2D9",
			borderRadius: 3,
			mt: 2
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
				sx: {
					fontSize: 19,
					fontWeight: 900,
					color: "#0F2F4F"
				},
				children: [high ? "High" : "Low", " frequency performance"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
				sx: {
					fontSize: 12,
					color: "#64748B",
					mb: 1
				},
				children: [
					stamp$2(summary.analysis_start),
					" to ",
					stamp$2(summary.analysis_end),
					" IST · ",
					(result.event_windows || result.ranges).length,
					" selected event period(s)"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
				direction: "row",
				flexWrap: "wrap",
				useFlexGap: true,
				spacing: 1.5,
				sx: { my: 1.5 },
				children: [
					["Selected duration", `${metricValue(summary.selected_minutes)} min`],
					["Covered frequency", `${metricValue(summary.covered_frequency_minutes)} min`],
					["Minimum frequency", `${frequencyValue(summary.minimum_frequency)} Hz`],
					["Minimum at", stamp$2(summary.minimum_timestamp)],
					["Average frequency", `${frequencyValue(summary.average_frequency)} Hz`],
					[high ? "High-frequency events" : "Low-frequency events", high ? summary.high_frequency_events : summary.low_frequency_events]
				].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						px: 1.5,
						py: 1,
						border: "1px solid #CBD5E1",
						bgcolor: "#FFFFFF",
						borderRadius: 2,
						boxShadow: "0 1px 3px rgba(15,23,42,0.04)",
						minWidth: 140
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 10.5,
							fontWeight: 700,
							color: "#64748B",
							textTransform: "uppercase",
							letterSpacing: .3
						},
						children: label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 14,
							fontWeight: 850,
							color: "#0F2F4F",
							mt: .2
						},
						children: value
					})]
				}, label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
				sx: {
					borderRadius: 1.5,
					border: "1px solid #CBD5E1",
					overflow: "hidden",
					mb: 1
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					size: "small",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, {
						sx: { bgcolor: "#17365D" },
						children: [
							"Nested threshold",
							"Frequency minutes",
							"Occurrences",
							"Longest continuous (min)",
							"Lowest Hz"
						].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: {
								fontWeight: 800,
								color: "#FFFFFF",
								fontSize: 11.5,
								py: 1
							},
							children: label
						}, label))
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: levels.map((level, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						sx: { bgcolor: idx % 2 === 1 ? "#F8FAFC" : "#FFFFFF" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							sx: {
								fontWeight: 700,
								fontSize: 11.5
							},
							children: [
								high ? ">" : "<",
								level,
								" Hz"
							]
						}), [
							"frequency_minutes",
							"occurrences",
							"longest_minutes",
							"lowest_frequency"
						].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: {
								fontSize: 11.5,
								fontWeight: key === "lowest_frequency" ? 800 : 500,
								color: key === "lowest_frequency" ? "#DC2626" : "inherit"
							},
							children: key === "lowest_frequency" ? frequencyValue(summary.thresholds[level][key]) : metricValue(summary.thresholds[level][key])
						}, key))]
					}, level)) })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OptimizedWarnings, { warnings: result.warnings }),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "error",
				sx: { mt: 1 },
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					fontSize: 11,
					color: "#64748B",
					my: 1
				},
				children: result.calculation_note
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: 1,
				flexWrap: "wrap",
				useFlexGap: true,
				children: [[["include_chronology", "Chronology"], ["include_entity_performance", "Entity Performance"]].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
					control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
						size: "small",
						checked: sections[key],
						disabled: exporting,
						onChange: (event) => setSections((current) => ({
							...current,
							[key]: event.target.checked
						}))
					}),
					label
				}, key)), GROUPS$1.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
					control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
						size: "small",
						checked: sections.performance_groups.includes(item),
						disabled: exporting || !sections.include_entity_performance,
						onChange: () => setSections((current) => ({
							...current,
							performance_groups: current.performance_groups.includes(item) ? current.performance_groups.filter((group) => group !== item) : [...current.performance_groups, item]
						}))
					}),
					label: item
				}, item))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "small",
				disabled: exporting,
				onClick: () => setEditReportText((value) => !value),
				children: editReportText ? "Hide report text" : "Edit Word / PDF report text"
			}),
			!high && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				type: "month",
				size: "small",
				label: "Word / PDF reporting month",
				value: reportingMonth,
				disabled: exporting,
				onChange: (event) => setReportingMonth(event.target.value),
				InputLabelProps: { shrink: true },
				helperText: "Uses prepared data for this calendar month and only the selected reporting slots.",
				sx: {
					my: 1,
					minWidth: 280
				}
			}),
			editReportText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					display: "grid",
					gridTemplateColumns: {
						xs: "1fr",
						md: "1fr 1fr"
					},
					gap: 2,
					my: 2
				},
				children: [
					["executive_summary", "Executive summary"],
					["general_notes", "General notes"],
					["state_observations", "State performance observations"],
					["generator_observations", "ISGS / IPP observations"],
					["chronology_notes", "Actions and chronology notes"],
					["adms_ufr_remarks", "ADMS / UFR remarks"]
				].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label,
					multiline: true,
					minRows: 3,
					value: reportText[key],
					disabled: exporting,
					inputProps: { maxLength: 6e3 },
					helperText: "Included in Word and PDF. Leave blank to omit optional commentary.",
					onChange: (event) => setReportText((current) => ({
						...current,
						[key]: event.target.value
					}))
				}, key))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: 1,
				flexWrap: "wrap",
				useFlexGap: true,
				sx: { mb: 2 },
				children: [
					[
						"html",
						"pdf",
						"xlsx",
						"docx"
					].map((format) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "small",
						variant: "outlined",
						disabled: exporting,
						onClick: () => generate(format),
						children: format === "html" ? "HTML Report" : format === "pdf" ? "Download PDF" : format === "xlsx" ? "Download Excel" : "Download Word"
					}, format)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "small",
						variant: "outlined",
						disabled: exporting,
						onClick: () => generate("html", true),
						children: "Download HTML"
					}),
					exporting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 20 })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				justifyContent: "space-between",
				alignItems: "center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
					value: group,
					onChange: (_, value) => {
						setGroup(value);
						setPage(0);
					},
					children: [
						...GROUPS$1,
						"Chronology",
						"Message Categories",
						"State Scatter",
						"State Overdrawal Plots",
						"State Heatmap",
						"Frequency Event Tables",
						"Frequency Curves"
					].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
						value: item,
						label: item
					}, item))
				}), GROUPS$1.includes(group) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
					control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
						checked: detail,
						onChange: (event) => {
							setDetail(event.target.checked);
							setPage(0);
						},
						size: "small"
					}),
					label: "15-minute detail"
				})]
			}),
			group === "State Overdrawal Plots" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StateOverdrawalPanel, {
				result,
				sessionToken: session,
				saveBlob
			}),
			group === "State Heatmap" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StateHeatmapPanel, {
				result,
				sessionToken: session,
				saveBlob
			}),
			group === "Frequency Event Tables" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrequencyEventTables, {
				result,
				sessionToken: session,
				saveBlob
			}),
			group === "Frequency Curves" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrequencyCurvesPanel, {
				result,
				sessionToken: session,
				saveBlob
			}),
			group === "State Scatter" && (loadingOd ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				alignItems: "center",
				sx: { py: 4 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 32 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: 1,
						fontSize: 13,
						color: "#64748B"
					},
					children: "Generating State Overdrawal vs Frequency scatter plots…"
				})]
			}) : odError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "warning",
				sx: { my: 2 },
				children: odError
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: { mt: 2 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					justifyContent: "space-between",
					alignItems: "center",
					flexWrap: "wrap",
					useFlexGap: true,
					sx: { mb: 2 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							fontSize: 16,
							fontWeight: 900,
							color: "#17365D"
						},
						children: [
							"State-wise Overdrawal vs Frequency Analysis (",
							odData?.period || "Uploaded Period",
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 12,
							color: "#64748B"
						},
						children: "Positive Actual - Schedule deviations (>0 MW; Overdrawal for states, Under-injection for DVC) versus Frequency (Hz). Bands: <49.50 Hz (Red), 49.50–<49.70 Hz (Orange), 49.70–<49.90 Hz (Purple), ≥49.90 Hz (Green)."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							size: "small",
							sx: {
								bgcolor: "#059669",
								"&:hover": { bgcolor: "#047857" }
							},
							onClick: async () => {
								try {
									await saveBlob(await API.downloadOdFrequencyStatistics(session), "OD_Frequency_Statistics.xlsx");
								} catch (e) {
									setError(e.message);
								}
							},
							children: "Download Statistics (Excel)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outlined",
							size: "small",
							onClick: async () => {
								try {
									await saveBlob(await API.downloadOdFrequencyZip(session), "OD_Frequency_Plots.zip");
								} catch (e) {
									setError(e.message);
								}
							},
							children: "Download All (ZIP)"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						display: "grid",
						gridTemplateColumns: {
							xs: "1fr",
							md: "1fr 1fr"
						},
						gap: 3
					},
					children: Object.entries(odData?.plots_base64 || {}).map(([stateName, imgUri]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						variant: "outlined",
						sx: {
							p: 2,
							borderRadius: 2
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							justifyContent: "space-between",
							alignItems: "center",
							sx: { mb: 1 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 14,
									fontWeight: 800,
									color: "#17365D"
								},
								children: stateName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: 1,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									variant: "outlined",
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Expand, { size: 14 }),
									onClick: () => setEnlargedScatterState({
										name: stateName,
										img: imgUri,
										stats: odData?.state_stats?.[stateName]
									}),
									sx: {
										textTransform: "none",
										fontSize: 11.5
									},
									children: "Enlarge"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									variant: "outlined",
									onClick: async () => {
										try {
											await saveBlob(await API.downloadOdFrequencyPlot(session, stateName), `${stateName}_OD_Frequency.png`);
										} catch (e) {
											setError(e.message);
										}
									},
									sx: {
										textTransform: "none",
										fontSize: 11.5
									},
									children: "Download"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							component: "img",
							src: imgUri,
							alt: `${stateName} OD vs Frequency`,
							onClick: () => setEnlargedScatterState({
								name: stateName,
								img: imgUri,
								stats: odData?.state_stats?.[stateName]
							}),
							sx: {
								width: "100%",
								borderRadius: 1,
								border: "1px solid #E2E8F0",
								cursor: "zoom-in"
							},
							title: "Click to enlarge plot"
						})]
					}, stateName))
				})]
			})),
			group === "Message Categories" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCategoriesView, {
				rows: table.rows,
				loading: loadingTable
			}),
			group !== "Message Categories" && group !== "State Scatter" && group !== "Frequency Event Tables" && group !== "Frequency Curves" && (loadingTable && (detail || group === "Chronology") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 22 }) : group === "Chronology" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: 1.5,
				alignItems: "center",
				sx: {
					mb: 1.5,
					mt: 1
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
					select: true,
					size: "small",
					label: "Filter State",
					value: chronoStateFilter,
					onChange: (e) => setChronoStateFilter(e.target.value),
					sx: { minWidth: 200 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
						value: "ALL",
						children: "All States / Entities"
					}), (result?.states || []).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
						value: s.entity,
						children: s.entity
					}, s.entity_id))]
				}), chronoStateFilter !== "ALL" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "small",
					variant: "outlined",
					onClick: () => setChronoStateFilter("ALL"),
					children: "Clear Filter"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
				sx: { maxHeight: 400 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					size: "small",
					stickyHeader: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: [
						"Time (IST)",
						"Entity",
						"Frequency",
						"OD/UI (MW)",
						"Type",
						"Message No.",
						"Details"
					].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: label }, label)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [table.rows.filter((row) => chronoStateFilter === "ALL" || row.state === chronoStateFilter || row.entity === chronoStateFilter).map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: stamp$2(row.timestamp) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { fontWeight: 700 },
							children: row.state || row.entity
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: frequencyValue(row.frequency_hz) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { fontWeight: 700 },
							children: overdrawalValue(row.deviation_mw)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.message_type }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.message_no }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.message_details })
					] }, index)), !table.rows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						colSpan: 7,
						children: "No chronology rows available."
					}) })] })]
				})
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThresholdPerformanceTable, {
				levels,
				high,
				rows: detail ? table.rows : result.overall_performance[group]
			})),
			(detail || ["Chronology", "Message Categories"].includes(group)) && group !== "Frequency Event Tables" && group !== "Frequency Curves" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: 1,
				alignItems: "center",
				sx: { mt: 1 },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: !page || loadingTable,
						onClick: () => setPage((current) => current - 1),
						children: "Previous"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: { fontSize: 12 },
						children: [
							table.total ? page * 50 + 1 : 0,
							"–",
							Math.min((page + 1) * 50, table.total),
							" of ",
							table.total
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: (page + 1) * 50 >= table.total || loadingTable,
						onClick: () => setPage((current) => current + 1),
						children: "Next"
					})
				]
			}),
			GROUPS$1.includes(group) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrequencyPeriodStatistics, {
				result,
				group
			}, `${session}:${token}:${group}`),
			!!result.states.length && group !== "State Scatter" && group !== "Frequency Event Tables" && group !== "Frequency Curves" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: 1,
				alignItems: "center",
				sx: { mt: 2 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					select: true,
					size: "small",
					label: "State timeline",
					value: state,
					onChange: (event) => setState(event.target.value),
					sx: { minWidth: 220 },
					children: result.states.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
						value: item.entity_id,
						children: item.entity
					}, item.entity_id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "small",
					startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Expand, { size: 16 }),
					disabled: !chart,
					onClick: () => setExpanded(true),
					children: "Expand"
				})]
			}), loadingChart ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
				size: 22,
				sx: { m: 2 }
			}) : chart && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EChartsReact, {
				option,
				notMerge: true,
				style: { height: 420 }
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					fontSize: 11,
					color: "#64748B"
				},
				children: chart.note
			})] })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				maxWidth: "lg",
				fullWidth: true,
				open: Boolean(enlargedScatterState),
				onClose: () => setEnlargedScatterState(null),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						bgcolor: "#17365D",
						color: "white",
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						py: 1.5
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							fontWeight: 800,
							fontSize: 15
						},
						children: [enlargedScatterState?.name, " — Overdrawal vs Frequency Analysis (High Resolution)"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						sx: { color: "white" },
						size: "small",
						onClick: () => setEnlargedScatterState(null),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					sx: {
						p: 2.5,
						bgcolor: "#F8FAFC"
					},
					children: enlargedScatterState && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
						spacing: 2,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								textAlign: "center",
								bgcolor: "white",
								p: 1.5,
								borderRadius: 2,
								border: "1px solid #CBD5E1"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								component: "img",
								src: enlargedScatterState.img,
								alt: enlargedScatterState.name,
								sx: {
									maxWidth: "100%",
									maxHeight: "82vh",
									objectFit: "contain",
									borderRadius: 1
								}
							})
						})
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				fullScreen: true,
				open: expanded,
				onClose: () => setExpanded(false),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: [
					chart?.entity,
					" · State OD and frequency",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						sx: { float: "right" },
						onClick: () => setExpanded(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EChartsReact, {
					option,
					notMerge: true,
					style: { height: "calc(100vh - 110px)" }
				}) })]
			})
		]
	});
}
function MessageCategoriesView({ rows, loading }) {
	const [showDetailed, setShowDetailed] = (0, import_react.useState)(false);
	const [filterQuery, setFilterQuery] = (0, import_react.useState)("");
	const summary = (0, import_react.useMemo)(() => {
		if (!rows || !rows.length) return {
			entities: [],
			distinctCategories: [],
			totalMessages: 0,
			categoryTotals: {},
			topEntity: null,
			dominantCategory: null,
			dominantCount: 0
		};
		const catSet = /* @__PURE__ */ new Set();
		const entMap = /* @__PURE__ */ new Map();
		let totalMessages = 0;
		rows.forEach((r) => {
			const grp = String(r.group || "-").trim();
			const ent = String(r.entity || "-").trim();
			const cat = String(r.category || "Unspecified").trim();
			const count = Number(r.message_count) || 0;
			catSet.add(cat);
			totalMessages += count;
			const key = `${grp}:::${ent}`;
			if (!entMap.has(key)) entMap.set(key, {
				group: grp,
				entity: ent,
				categories: {},
				total: 0
			});
			const item = entMap.get(key);
			item.categories[cat] = (item.categories[cat] || 0) + count;
			item.total += count;
		});
		const priorityOrder = [
			"Alert",
			"Emergency",
			"Physical Regulation",
			"Warning",
			"Non-compliance"
		];
		const distinctCategories = [...priorityOrder.filter((c) => catSet.has(c)), ...Array.from(catSet).filter((c) => !priorityOrder.includes(c)).sort()];
		const categoryTotals = {};
		distinctCategories.forEach((c) => {
			categoryTotals[c] = Array.from(entMap.values()).reduce((sum, item) => sum + (item.categories[c] || 0), 0);
		});
		const entities = Array.from(entMap.values()).sort((a, b) => b.total - a.total || a.entity.localeCompare(b.entity));
		const topEntity = entities[0] || null;
		let dominantCategory = null;
		let dominantCount = 0;
		Object.entries(categoryTotals).forEach(([c, cnt]) => {
			if (cnt > dominantCount) {
				dominantCount = cnt;
				dominantCategory = c;
			}
		});
		return {
			entities,
			distinctCategories,
			totalMessages,
			categoryTotals,
			topEntity,
			dominantCategory,
			dominantCount
		};
	}, [rows]);
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
		sx: {
			display: "flex",
			justifyContent: "center",
			py: 4
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 28 })
	});
	const filteredDetailedRows = (rows || []).filter((r) => {
		if (!filterQuery) return true;
		const q = filterQuery.toLowerCase();
		return String(r.entity || "").toLowerCase().includes(q) || String(r.group || "").toLowerCase().includes(q) || String(r.category || "").toLowerCase().includes(q);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: { mt: 1.5 },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					display: "grid",
					gridTemplateColumns: {
						xs: "1fr",
						sm: "1fr 1fr",
						md: "repeat(4, 1fr)"
					},
					gap: 1.5,
					mb: 2.5
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						variant: "outlined",
						sx: {
							p: 1.5,
							borderRadius: 2,
							background: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)",
							borderColor: "#BFDBFE"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 10.5,
									fontWeight: 700,
									color: "#1E40AF",
									textTransform: "uppercase"
								},
								children: "Total Messages Issued"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 22,
									fontWeight: 900,
									color: "#1E3A8A",
									mt: .5
								},
								children: summary.totalMessages.toLocaleString()
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11,
									color: "#3B82F6"
								},
								children: "Across all recipients & categories"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						variant: "outlined",
						sx: {
							p: 1.5,
							borderRadius: 2,
							background: "linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)",
							borderColor: "#A7F3D0"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 10.5,
									fontWeight: 700,
									color: "#047857",
									textTransform: "uppercase"
								},
								children: "Entities Addressed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 22,
									fontWeight: 900,
									color: "#065F46",
									mt: .5
								},
								children: summary.entities.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11,
									color: "#059669"
								},
								children: "States, regional entities & generators"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						variant: "outlined",
						sx: {
							p: 1.5,
							borderRadius: 2,
							background: "linear-gradient(135deg, #FEF2F2 0%, #FEE2E2 100%)",
							borderColor: "#FECACA"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 10.5,
									fontWeight: 700,
									color: "#B91C1C",
									textTransform: "uppercase"
								},
								children: "Top Recipient Entity"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 18,
									fontWeight: 900,
									color: "#991B1B",
									mt: .5,
									overflow: "hidden",
									textOverflow: "ellipsis",
									whiteSpace: "nowrap"
								},
								title: summary.topEntity?.entity || "–",
								children: summary.topEntity?.entity || "–"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11,
									color: "#DC2626"
								},
								children: summary.topEntity && summary.totalMessages > 0 ? `${summary.topEntity.total} msgs (${(summary.topEntity.total / summary.totalMessages * 100).toFixed(1)}% share)` : "No messages"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						variant: "outlined",
						sx: {
							p: 1.5,
							borderRadius: 2,
							background: "linear-gradient(135deg, #FAF5FF 0%, #F3E8FF 100%)",
							borderColor: "#E9D5FF"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 10.5,
									fontWeight: 700,
									color: "#6D28D9",
									textTransform: "uppercase"
								},
								children: "Dominant Category"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 18,
									fontWeight: 900,
									color: "#581C87",
									mt: .5,
									overflow: "hidden",
									textOverflow: "ellipsis",
									whiteSpace: "nowrap"
								},
								title: summary.dominantCategory || "–",
								children: summary.dominantCategory || "–"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11,
									color: "#7C3AED"
								},
								children: summary.dominantCategory ? `${summary.dominantCount} messages issued` : "None"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				variant: "outlined",
				sx: {
					borderRadius: 2,
					overflow: "hidden",
					mb: 2.5
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						p: 1.5,
						bgcolor: "#F8FAFC",
						borderBottom: "1px solid #E2E8F0",
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						flexWrap: "wrap",
						gap: 1
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
							width: 8,
							height: 8,
							bgcolor: "#2563EB",
							borderRadius: "50%"
						} }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 13.5,
								fontWeight: 800,
								color: "#1E293B"
							},
							children: "Total Messages Against Each Entity"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 11,
							color: "#64748B",
							fontWeight: 600
						},
						children: "Aggregated across all categories"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
					sx: { maxHeight: 500 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						size: "small",
						stickyHeader: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
								sx: { "& th": {
									bgcolor: "#17365D",
									color: "#FFFFFF",
									fontWeight: 700,
									fontSize: 11.5
								} },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											width: 45,
											textAlign: "center"
										},
										children: "#"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Recipient Entity" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											textAlign: "center",
											width: 110
										},
										children: "Group"
									}),
									summary.distinctCategories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											textAlign: "right",
											minWidth: 90
										},
										children: c
									}, c)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											textAlign: "right",
											width: 130,
											bgcolor: "#0F233D !important",
											color: "#93C5FD !important"
										},
										children: "Total Messages"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											textAlign: "right",
											width: 120
										},
										children: "Share (%)"
									})
								]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [summary.entities.map((item, idx) => {
								const share = summary.totalMessages > 0 ? item.total / summary.totalMessages * 100 : 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									sx: {
										bgcolor: idx % 2 === 1 ? "#F8FAFC" : "#FFFFFF",
										"&:hover": { bgcolor: "#F1F5F9" }
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												textAlign: "center",
												fontWeight: 700,
												color: "#64748B",
												fontSize: 11
											},
											children: idx + 1
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												fontWeight: 800,
												color: "#0F172A",
												fontSize: 12
											},
											children: item.entity
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { textAlign: "center" },
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												label: item.group,
												size: "small",
												sx: {
													fontSize: 10,
													height: 20,
													bgcolor: "#F1F5F9",
													color: "#334155",
													border: "1px solid #CBD5E1",
													fontWeight: 700
												}
											})
										}),
										summary.distinctCategories.map((c) => {
											const cnt = item.categories[c] || 0;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													textAlign: "right",
													fontSize: 11.5,
													fontWeight: cnt > 0 ? 700 : 400,
													color: cnt > 0 ? "#0F172A" : "#94A3B8"
												},
												children: cnt > 0 ? cnt.toLocaleString() : "–"
											}, c);
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												textAlign: "right",
												bgcolor: "rgba(219, 234, 254, 0.35)"
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
												component: "span",
												sx: {
													display: "inline-block",
													bgcolor: "#DBEAFE",
													color: "#1E40AF",
													px: 1,
													py: .25,
													borderRadius: 2,
													fontWeight: 850,
													fontSize: 12,
													border: "1px solid #BFDBFE"
												},
												children: item.total.toLocaleString()
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { textAlign: "right" },
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
												direction: "row",
												spacing: 1,
												alignItems: "center",
												justifyContent: "flex-end",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
													sx: {
														flex: 1,
														maxWidth: 50,
														height: 6,
														bgcolor: "#E2E8F0",
														borderRadius: 3,
														overflow: "hidden"
													},
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
														width: `${Math.min(share, 100)}%`,
														height: "100%",
														bgcolor: "#2563EB"
													} })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													sx: {
														fontWeight: 800,
														fontSize: 11,
														minWidth: 40,
														textAlign: "right",
														color: "#334155"
													},
													children: [share.toFixed(1), "%"]
												})]
											})
										})
									]
								}, `${item.group}-${item.entity}`);
							}), !summary.entities.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								colSpan: 5 + summary.distinctCategories.length,
								sx: {
									textAlign: "center",
									py: 3,
									color: "#64748B"
								},
								children: "No mapped message records available."
							}) })] }),
							summary.entities.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableFooter, {
								sx: {
									bgcolor: "#F8FAFC",
									borderTop: "2px solid #CBD5E1"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									sx: { "& td": {
										fontWeight: 800,
										fontSize: 11.5
									} },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											colSpan: 3,
											sx: {
												textAlign: "right",
												color: "#0F172A"
											},
											children: "Grand Total:"
										}),
										summary.distinctCategories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												textAlign: "right",
												color: "#1E293B"
											},
											children: (summary.categoryTotals[c] || 0).toLocaleString()
										}, c)),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												textAlign: "right",
												bgcolor: "#EFF6FF"
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
												component: "span",
												sx: {
													display: "inline-block",
													bgcolor: "#1E3A8A",
													color: "#FFFFFF",
													px: 1.2,
													py: .3,
													borderRadius: 2,
													fontWeight: 900,
													fontSize: 12.5
												},
												children: summary.totalMessages.toLocaleString()
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												textAlign: "right",
												color: "#0F172A"
											},
											children: "100.0%"
										})
									]
								})
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				variant: "outlined",
				sx: {
					borderRadius: 2,
					overflow: "hidden"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					onClick: () => setShowDetailed((prev) => !prev),
					sx: {
						p: 1.5,
						bgcolor: "#F8FAFC",
						cursor: "pointer",
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						"&:hover": { bgcolor: "#F1F5F9" }
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontSize: 13,
								fontWeight: 750,
								color: "#334155"
							},
							children: [
								"📑 Detailed Recipient & Category Log (",
								(rows || []).length,
								" line items)"
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 11,
								color: "#64748B",
								fontWeight: 600
							},
							children: showDetailed ? "Hide details" : "Show details"
						}), showDetailed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 16 })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
					in: showDetailed,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							p: 1.5,
							borderTop: "1px solid #E2E8F0"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1.5,
							alignItems: "center",
							sx: { mb: 1.5 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								placeholder: "Filter by entity, group, or category...",
								value: filterQuery,
								onChange: (e) => setFilterQuery(e.target.value),
								sx: { maxWidth: 320 },
								InputProps: { startAdornment: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
									size: 15,
									style: {
										marginRight: 6,
										color: "#64748B"
									}
								}) }
							}), filterQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								variant: "outlined",
								onClick: () => setFilterQuery(""),
								children: "Clear Filter"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
							sx: {
								maxHeight: 380,
								borderRadius: 1,
								border: "1px solid #E2E8F0"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								size: "small",
								stickyHeader: true,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									sx: { "& th": {
										bgcolor: "#17365D",
										color: "#FFFFFF",
										fontWeight: 700,
										fontSize: 11
									} },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Recipient group" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Recipient" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Category" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { textAlign: "right" },
											children: "Messages"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [filteredDetailedRows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									sx: { "&:hover": { bgcolor: "#F8FAFC" } },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontSize: 11.5 },
											children: metricValue(row.group)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												fontSize: 11.5,
												fontWeight: 700
											},
											children: metricValue(row.entity)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontSize: 11.5 },
											children: metricValue(row.category)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												textAlign: "right",
												fontSize: 11.5,
												fontWeight: 700
											},
											children: metricValue(row.message_count)
										})
									]
								}, index)), !filteredDetailedRows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									colSpan: 4,
									sx: {
										textAlign: "center",
										py: 2,
										color: "#64748B"
									},
									children: "No records match the filter."
								}) })] })]
							})
						})]
					})
				})]
			})
		]
	});
}
// src/pages/FrequencyReport/components/frequencyIntervals.js
var LOW_HZ = 49.9;
var HIGH_HZ = 50.05;
var createSelectionId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
var validCurveFrequency = (value) => Number.isFinite(value) && value >= 45;
var istMillis = (timestamp) => Date.parse(`${timestamp.slice(0, 19)}+05:30`);
function nearestPoint(points, millis) {
	if (!points.length || !Number.isFinite(millis)) return null;
	let low = 0;
	let high = points.length - 1;
	while (low < high) {
		const mid = Math.floor((low + high) / 2);
		if (istMillis(points[mid].timestamp) < millis) low = mid + 1;
		else high = mid;
	}
	if (low > 0 && Math.abs(istMillis(points[low - 1].timestamp) - millis) < Math.abs(istMillis(points[low].timestamp) - millis)) low -= 1;
	return points[low];
}
function summarizeInterval(points, startTime, endTime) {
	const start = istMillis(startTime || "");
	const end = istMillis(endTime || "");
	if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) throw new Error("Choose an end time after the start time.");
	const samples = points.filter((point) => {
		const stamp = istMillis(point.timestamp);
		return stamp >= start && stamp <= end;
	});
	if (!samples.length || istMillis(samples[0].timestamp) !== start || istMillis(samples.at(-1).timestamp) !== end) throw new Error("Use timestamps on the loaded 30-second timeline.");
	if (samples.some((point, index) => index > 0 && istMillis(point.timestamp) - istMillis(samples[index - 1].timestamp) !== 3e4)) throw new Error("This interval crosses a day with unavailable Curve data. Select separate intervals.");
	const valid = samples.filter((point) => validCurveFrequency(point.frequency));
	if (!valid.length) throw new Error("This interval contains no valid frequency readings.");
	return {
		start_time: startTime,
		end_time: endTime,
		min_frequency: valid.reduce((value, point) => Math.min(value, point.frequency), 1e400),
		max_frequency: valid.reduce((value, point) => Math.max(value, point.frequency), -1e400),
		duration_seconds: (end - start) / 1e3,
		missing_readings: samples.length - valid.length
	};
}
function formatIstDateTime(timestamp) {
	if (!timestamp) return "—";
	try {
		const clean = String(timestamp).replace("T", " ");
		const millis = istMillis(timestamp);
		if (!Number.isFinite(millis)) return clean;
		return new Date(millis).toLocaleString("en-GB", {
			timeZone: "Asia/Kolkata",
			day: "2-digit",
			month: "short",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit"
		}) + " IST";
	} catch {
		return String(timestamp).replace("T", " ");
	}
}
function calculateFrequencyStats(points = [], sampleSeconds = 30) {
	const stepMinutes = sampleSeconds / 60;
	const valid = points.filter((p) => validCurveFrequency(p.frequency));
	if (!valid.length) return null;
	let minPoint = valid[0];
	let maxPoint = valid[0];
	let sumFreq = 0;
	let bandNormalCount = 0;
	let below49_9Count = 0;
	let below49_7Count = 0;
	let below49_5Count = 0;
	let above50_05Count = 0;
	let above50_10Count = 0;
	let above50_20Count = 0;
	let above50_30Count = 0;
	let above50_50Count = 0;
	for (let i = 0; i < valid.length; i++) {
		const p = valid[i];
		const f = p.frequency;
		sumFreq += f;
		if (f < minPoint.frequency) minPoint = p;
		if (f > maxPoint.frequency) maxPoint = p;
		if (f >= 49.9 && f <= 50.05) bandNormalCount++;
		if (f < 49.9) below49_9Count++;
		if (f < 49.7) below49_7Count++;
		if (f < 49.5) below49_5Count++;
		if (f > 50.05) above50_05Count++;
		if (f > 50.1) above50_10Count++;
		if (f > 50.2) above50_20Count++;
		if (f > 50.3) above50_30Count++;
		if (f > 50.5) above50_50Count++;
	}
	const validCount = valid.length;
	const totalMinutes = validCount * stepMinutes;
	const makeRow = (id, label, condition, category, count, color, bg) => ({
		id,
		label,
		condition,
		category,
		count,
		minutes: count * stepMinutes,
		percent: validCount > 0 ? count / validCount * 100 : 0,
		color,
		bg
	});
	const rows = [
		makeRow("normal", "49.90 – 50.05 Hz", "49.90 ≤ F ≤ 50.05", "Normal IEGC Band", bandNormalCount, "#047857", "#D1FAE5"),
		makeRow("lt49_9", "Frequency < 49.90 Hz", "F < 49.90", "Low Frequency", below49_9Count, "#DC2626", "#FEE2E2"),
		makeRow("lt49_7", "Frequency < 49.70 Hz", "F < 49.70", "Low Frequency (Emergency)", below49_7Count, "#EA580C", "#FFEDD5"),
		makeRow("lt49_5", "Frequency < 49.50 Hz", "F < 49.50", "Low Frequency (Extreme)", below49_5Count, "#991B1B", "#FFE4E6"),
		makeRow("gt50_05", "Frequency > 50.05 Hz", "F > 50.05", "High Frequency", above50_05Count, "#D97706", "#FEF3C7"),
		makeRow("gt50_10", "Frequency > 50.10 Hz", "F > 50.10", "High Frequency", above50_10Count, "#C2410C", "#FFEDD5"),
		makeRow("gt50_20", "Frequency > 50.20 Hz", "F > 50.20", "High Frequency (Alert)", above50_20Count, "#B91C1C", "#FEE2E2"),
		makeRow("gt50_30", "Frequency > 50.30 Hz", "F > 50.30", "High Frequency (Warning)", above50_30Count, "#991B1B", "#FFE4E6"),
		makeRow("gt50_50", "Frequency > 50.50 Hz", "F > 50.50", "High Frequency (Extreme)", above50_50Count, "#7F1D1D", "#FEE2E2")
	];
	return {
		totalSamples: points.length,
		validSamples: validCount,
		missingSamples: points.length - validCount,
		totalMinutes,
		averageFrequency: sumFreq / validCount,
		maxFrequency: maxPoint.frequency,
		maxTimestamp: maxPoint.timestamp,
		minFrequency: minPoint.frequency,
		minTimestamp: minPoint.timestamp,
		rows
	};
}
// src/pages/FrequencyReport/components/LongPeriodAnalysis.jsx
function LongPeriodAnalysis({ saveBlob, onHtmlReport, automatic = false, onSourceReady, preparationOnly = false, preparationDates, disabled = false, onBusyChange }) {
	const [eventType, setEventType] = (0, import_react.useState)("low");
	const [fetchFrom, setFetchFrom] = (0, import_react.useState)([
		"wbes",
		"rtg",
		"mis",
		"crms"
	]);
	const [source, setSource] = (0, import_react.useState)(null);
	const [startDate, setStartDate] = (0, import_react.useState)("");
	const [endDate, setEndDate] = (0, import_react.useState)("");
	const [slots, setSlots] = (0, import_react.useState)([{
		id: createSelectionId(),
		start: "17:00",
		end: "19:00"
	}]);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [status, setStatus] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [result, setResult] = (0, import_react.useState)(null);
	const uploadRequest = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		onBusyChange?.(busy);
	}, [busy, onBusyChange]);
	const fetch = async () => {
		setBusy(true);
		setError("");
		setResult(null);
		setStatus("Fetching selected sources using maintained mappings…");
		try {
			const response = await API.fetchFrequencySources({
				start_date: preparationDates?.start || startDate,
				end_date: preparationDates?.end || endDate,
				sources: fetchFrom,
				session_token: source?.session_token
			});
			const previous = source?.session_token;
			setSource(response);
			onSourceReady?.(response);
			if (previous) API.releaseFrequencyAnalysis(previous).catch(() => {});
			setStatus("Source fetch complete. Unavailable mappings/readings remain blank.");
		} catch (err) {
			setError(err?.response?.data?.detail || err.message);
			setStatus("");
		} finally {
			setBusy(false);
		}
	};
	const upload = async (file) => {
		if (!file) return;
		const sequence = ++uploadRequest.current;
		setBusy(true);
		setError("");
		setStatus("Uploading and parsing the base workbook once…");
		setResult(null);
		try {
			const response = await API.uploadFrequencyAnalysis(file);
			if (sequence !== uploadRequest.current) return;
			const previous = source?.session_token;
			setSource(response);
			onSourceReady?.(response);
			setStartDate(response.start_time.slice(0, 10));
			const end = /* @__PURE__ */ new Date(`${response.end_time}+05:30`);
			end.setTime(end.getTime() - 1e3);
			setEndDate(new Intl.DateTimeFormat("en-CA", {
				timeZone: "Asia/Kolkata",
				year: "numeric",
				month: "2-digit",
				day: "2-digit"
			}).format(end));
			if (previous) API.releaseFrequencyAnalysis(previous).catch(() => {});
			setStatus("Workbook ready. Date/slot changes reuse this temporary session.");
		} catch (err) {
			setError(err?.response?.data?.detail || err.message);
			setStatus("");
		} finally {
			if (sequence === uploadRequest.current) setBusy(false);
		}
	};
	const analyse = async () => {
		setBusy(true);
		setError("");
		setStatus("Calculating selected slots and matching CRMS messages…");
		try {
			const response = await API.runFrequencyAnalysis({
				session_token: source.session_token,
				start_date: startDate,
				end_date: endDate,
				event_type: eventType,
				slots: slots.map(({ start, end }) => ({
					start,
					end
				}))
			});
			setResult(response);
			setStatus("Consolidated analysis ready.");
		} catch (err) {
			setError(err?.response?.data?.detail || err.message);
		} finally {
			setBusy(false);
		}
	};
	const updateSlot = (id, patch) => {
		setSlots((current) => current.map((slot) => slot.id === id ? {
			...slot,
			...patch
		} : slot));
		setResult(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			p: 2,
			border: "1px solid #BFE2D9",
			borderRadius: 3,
			background: "linear-gradient(180deg,#EDF8F4,#FFFFFF 160px)"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					fontSize: 20,
					fontWeight: 900,
					color: "#0F2F4F"
				},
				children: automatic ? "Automatic event preparation / blanket upload" : "Long-period frequency analysis"
			}),
			!preparationOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
				select: true,
				size: "small",
				label: "Frequency category",
				value: eventType,
				onChange: (event) => {
					setEventType(event.target.value);
					setResult(null);
				},
				slotProps: { select: { native: true } },
				sx: {
					minWidth: 180,
					my: 1
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "low",
					children: "Low (<49.90 Hz)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "high",
					children: "High (>50.05 Hz)"
				})]
			}),
			automatic && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: { fontSize: 12 },
					children: "WBES: State/ISGS/IPP schedules. RTG: State IPP/State-generator schedules. MIS: mapped actuals. CRMS: messages and physical regulation."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
					direction: "row",
					flexWrap: "wrap",
					useFlexGap: true,
					children: [
						"wbes",
						"rtg",
						"mis",
						"crms"
					].map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
						label: name.toUpperCase(),
						control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							checked: fetchFrom.includes(name),
							disabled: busy || disabled,
							onChange: () => setFetchFrom((current) => current.includes(name) ? current.filter((value) => value !== name) : [...current, name])
						})
					}, name))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: 1,
					flexWrap: "wrap",
					useFlexGap: true,
					children: [!preparationOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
						value: startDate,
						onChange: (value) => {
							setStartDate(value);
							setSource(null);
							onSourceReady?.(null);
							setResult(null);
						},
						placeholder: "Fetch start date",
						disabled: busy || disabled
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
						value: endDate,
						onChange: (value) => {
							setEndDate(value);
							setSource(null);
							onSourceReady?.(null);
							setResult(null);
						},
						placeholder: "Fetch end date",
						disabled: busy || disabled
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: busy || disabled || !(preparationDates?.start || startDate) || !(preparationDates?.end || endDate) || !fetchFrom.length,
						variant: "contained",
						onClick: fetch,
						children: "Fetch selected sources"
					})]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					fontSize: 12,
					color: "#64748B",
					mb: 2
				},
				children: automatic ? "Upload a blanket workbook or fetch mapped sources for the Curve dates. The prepared dataset is shared by selected events; individual event files remain optional." : "Upload one workbook for the base period. Actual, schedule and frequency come from that workbook; messages come from CRMS. Choose any number of daily slots."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: 1,
				alignItems: "center",
				flexWrap: "wrap",
				useFlexGap: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						component: "label",
						variant: "outlined",
						disabled: busy || disabled,
						children: [automatic ? source ? "Replace blanket workbook" : "Upload blanket workbook" : source ? "Replace base workbook" : "Upload base workbook", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							hidden: true,
							type: "file",
							accept: ".xlsx,.xlsm",
							disabled: busy || disabled,
							onChange: (event) => {
								const file = event.target.files?.[0];
								event.target.value = "";
								upload(file);
							}
						})]
					}),
					source && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: { fontSize: 12 },
							children: source.filename
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							size: "small",
							label: `${source.row_count.toLocaleString()} readings · ${source.sampling_seconds}s sampling`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							size: "small",
							label: `${(source.file_bytes / 1048576).toFixed(2)} MB · temporary session`
						})
					] }),
					busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 22 })
				]
			}),
			!!status && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					fontSize: 12,
					color: "#03624C",
					mt: 1
				},
				children: status
			}),
			source?.source_status && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
				sx: {
					fontSize: 12,
					mt: 1,
					color: "#64748B"
				},
				children: [
					source.source_status.filter((row) => row.available).length,
					" source/entity/day fetches available; ",
					source.source_status.filter((row) => !row.available).length,
					" unavailable or unmapped. Existing uploaded/fetched readings are retained when a fetch has no valid replacement."
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "error",
				sx: { mt: 1 },
				children: error
			}),
			!result && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OptimizedWarnings, { warnings: source?.warnings }),
			source && !preparationOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: 1,
					sx: { mt: 2 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
						value: startDate,
						onChange: (value) => {
							setStartDate(value);
							setResult(null);
						},
						placeholder: "Analysis start date",
						disabled: busy || disabled
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
						value: endDate,
						onChange: (value) => {
							setEndDate(value);
							setResult(null);
						},
						placeholder: "Analysis end date",
						disabled: busy || disabled
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 13,
						fontWeight: 800,
						mt: 2,
						mb: 1
					},
					children: "Daily slots (IST)"
				}),
				slots.map((slot, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: 1,
					alignItems: "center",
					sx: { mb: 1 },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontSize: 12,
								minWidth: 50
							},
							children: ["Slot ", index + 1]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							label: "Start",
							type: "time",
							size: "small",
							value: slot.start,
							disabled: busy || disabled,
							onChange: (event) => updateSlot(slot.id, { start: event.target.value }),
							slotProps: { inputLabel: { shrink: true } }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							label: "End (HH:mm)",
							size: "small",
							value: slot.end,
							disabled: busy || disabled,
							onChange: (event) => updateSlot(slot.id, { end: event.target.value }),
							sx: { width: 150 },
							helperText: "24:00 = midnight"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							"aria-label": `Remove slot ${index + 1}`,
							disabled: busy || disabled,
							onClick: () => {
								setSlots((current) => current.filter((item) => item.id !== slot.id));
								setResult(null);
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 17 })
						})
					]
				}, slot.id)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: 1,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "small",
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 16 }),
						disabled: busy || disabled,
						onClick: () => {
							setSlots((current) => [...current, {
								id: createSelectionId(),
								start: "",
								end: ""
							}]);
							setResult(null);
						},
						children: "Add daily slot"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						disabled: busy || !startDate || !endDate || !slots.length || slots.some((slot) => !slot.start || !slot.end),
						onClick: analyse,
						children: "Consolidated Analysis"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: 1,
						fontSize: 11,
						color: "#64748B"
					},
					children: "Overlapping slots count once. Sessions expire after one hour of inactivity and are lost if the backend restarts."
				})
			] })
		]
	}), !preparationOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrequencyAnalysisResults, {
		result,
		saveBlob,
		onHtmlReport
	})] });
}
// src/pages/FrequencyReport/components/FrequencyPreAnalysis.jsx
var istToday = () => new Intl.DateTimeFormat("en-CA", {
	timeZone: "Asia/Kolkata",
	year: "numeric",
	month: "2-digit",
	day: "2-digit"
}).format(/* @__PURE__ */ new Date());
var displayTime = (stamp) => stamp.replace("T", " ");
var axisTime = (millis) => new Date(millis).toLocaleString("en-GB", {
	timeZone: "Asia/Kolkata",
	day: "2-digit",
	month: "short",
	hour: "2-digit",
	minute: "2-digit"
});
var duration = (seconds) => `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
function FrequencyPreAnalysis({ busy, onAnalyze, onViewResult, onConsolidate, onEventsSaved }) {
	const [automaticSource, setAutomaticSource] = (0, import_react.useState)(null);
	const [preparing, setPreparing] = (0, import_react.useState)(false);
	const [frequencyKind, setFrequencyKind] = (0, import_react.useState)("low");
	const [startDate, setStartDate] = (0, import_react.useState)(istToday);
	const [endDate, setEndDate] = (0, import_react.useState)(istToday);
	const [data, setData] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [events, setEvents] = (0, import_react.useState)([]);
	const [candidate, setCandidate] = (0, import_react.useState)({
		start_time: "",
		end_time: ""
	});
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [finalized, setFinalized] = (0, import_react.useState)(false);
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	const [selecting, setSelecting] = (0, import_react.useState)(false);
	const [runningId, setRunningId] = (0, import_react.useState)(null);
	const [downloadingExcel, setDownloadingExcel] = (0, import_react.useState)(false);
	const cache = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const request = (0, import_react.useRef)(null);
	const chartRef = (0, import_react.useRef)(null);
	const expandedChartRef = (0, import_react.useRef)(null);
	const drag = (0, import_react.useRef)(null);
	const interaction = (0, import_react.useRef)(null);
	const points = data?.points || [];
	const stats = (0, import_react.useMemo)(() => calculateFrequencyStats(points, data?.sample_seconds || 30), [points, data]);
	const locked = busy || preparing || runningId !== null;
	const visibleEvents = events.filter((event) => event.event_type === frequencyKind);
	const load = (0, import_react.useCallback)(async (from, to, refresh = false) => {
		request.current?.abort();
		const controller = new AbortController();
		request.current = controller;
		setLoading(true);
		setError("");
		setData(null);
		setAutomaticSource(null);
		setEvents([]);
		setFinalized(false);
		setCandidate({
			start_time: "",
			end_time: ""
		});
		setEditingId(null);
		drag.current?.cancel();
		try {
			if (!from || !to || to < from) throw new Error("Select a valid date range.");
			const key = `${from}:${to}`;
			const response = !refresh && cache.current.get(key) || await API.getCurveFrequencySeries(from, to, controller.signal, refresh);
			if (controller.signal.aborted) return;
			if (!response.success) throw new Error(response.diagnostics?.map((item) => `${item.date}: ${item.message}`).join("; ") || "Curve frequency is unavailable.");
			if (cache.current.size >= 5) cache.current.delete(cache.current.keys().next().value);
			cache.current.set(key, response);
			setData(response);
		} catch (err) {
			if (!controller.signal.aborted) setError(err?.response?.data?.detail || err.message || "Unable to load Curve frequency.");
		} finally {
			if (!controller.signal.aborted) setLoading(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		const day = istToday();
		load(day, day);
		return () => request.current?.abort();
	}, [load]);
	const periodsKey = JSON.stringify(events.map(({ id, start_time, end_time }) => ({
		id,
		start_time,
		end_time
	})));
	(0, import_react.useEffect)(() => {
		const periods = JSON.parse(periodsKey);
		if (!periods.length) return;
		const controller = new AbortController();
		setEvents((current) => current.map((event) => ({
			...event,
			db_status: "checking",
			stored_event_id: null,
			stored_event_name: null
		})));
		const timer = setTimeout(async () => {
			try {
				const response = await API.checkFrequencyPeriods(periods, controller.signal);
				if (!response.success) throw new Error(response.error || "Unable to verify saved data.");
				if (!controller.signal.aborted) setEvents((current) => current.map((event) => {
					const match = response.periods.find((item) => item.id === event.id);
					return match ? {
						...event,
						db_status: match.status,
						db_match: match,
						stored_event_id: match.event_id,
						stored_event_name: match.event_name
					} : {
						...event,
						db_status: "error"
					};
				}));
			} catch (err) {
				if (!controller.signal.aborted) {
					setError(err?.response?.data?.detail || err.message);
					setEvents((current) => current.map((event) => ({
						...event,
						db_status: "error"
					})));
				}
			}
		}, 150);
		return () => {
			clearTimeout(timer);
			controller.abort();
		};
	}, [periodsKey]);
	(0, import_react.useEffect)(() => () => drag.current?.cancel(), []);
	const changeDates = (from, to) => {
		setStartDate(from);
		setEndDate(to);
		if (from) load(from, to || from);
		else {
			request.current?.abort();
			setLoading(false);
			setData(null);
			setEvents([]);
			setFinalized(false);
			setEditingId(null);
			setCandidate({
				start_time: "",
				end_time: ""
			});
		}
	};
	const toggleSelection = (active) => {
		setSelecting(active);
		drag.current?.cancel();
	};
	const setRangeFromMillis = (from, to) => {
		const first = nearestPoint(points, Math.min(from, to));
		const last = nearestPoint(points, Math.max(from, to));
		if (first && last) saveInterval({
			start_time: first.timestamp,
			end_time: last.timestamp
		});
	};
	const bindSelection = (chart) => {
		const zr = chart.getZr();
		const coordinate = (event) => [event.offsetX, event.offsetY];
		const finish = (event) => {
			const active = drag.current;
			if (!active || active.chart !== chart) return;
			const bounds = chart.getDom()?.getBoundingClientRect();
			const releaseX = event?.event ? event.offsetX : bounds && Number.isFinite(event?.clientX) ? event.clientX - bounds.left : null;
			if (Number.isFinite(releaseX)) {
				const grid = chart.getModel().getComponent("grid").coordinateSystem.getRect();
				active.lastX = Math.max(grid.x, Math.min(grid.x + grid.width, releaseX));
				active.end = Number(chart.convertFromPixel({ xAxisIndex: 0 }, active.lastX));
			}
			active.cancel();
			if (Math.abs(active.lastX - active.startX) >= 3) interaction.current.setRange(active.start, active.end);
		};
		zr.on("mousedown", (event) => {
			const current = interaction.current;
			if (!current.selecting || current.locked || current.finalized || event.event?.button != null && event.event.button !== 0 || !chart.containPixel({ gridIndex: 0 }, coordinate(event))) return;
			drag.current?.cancel();
			const start = Number(chart.convertFromPixel({ xAxisIndex: 0 }, event.offsetX));
			if (!Number.isFinite(start)) return;
			const cancel = () => {
				window.removeEventListener("mouseup", finish);
				if (!chart.isDisposed()) chart.setOption({ graphic: [{
					id: "period-drag",
					$action: "remove"
				}] });
				drag.current = null;
			};
			drag.current = {
				chart,
				start,
				end: start,
				startX: event.offsetX,
				lastX: event.offsetX,
				cancel
			};
			window.addEventListener("mouseup", finish);
		});
		zr.on("mousemove", (event) => {
			const active = drag.current;
			if (!active || active.chart !== chart) return;
			const grid = chart.getModel().getComponent("grid").coordinateSystem.getRect();
			const x = Math.max(grid.x, Math.min(grid.x + grid.width, event.offsetX));
			active.lastX = x;
			active.end = Number(chart.convertFromPixel({ xAxisIndex: 0 }, x));
			chart.setOption({ graphic: [{
				id: "period-drag",
				type: "rect",
				silent: true,
				z: 100,
				shape: {
					x: Math.min(active.startX, x),
					y: grid.y,
					width: Math.abs(x - active.startX),
					height: grid.height
				},
				style: {
					fill: "rgba(37,99,235,.16)",
					stroke: "#2563EB",
					lineWidth: 1
				}
			}] });
		});
		zr.on("mouseup", finish);
	};
	interaction.current = {
		selecting,
		locked,
		finalized,
		setRange: setRangeFromMillis
	};
	const option = (0, import_react.useMemo)(() => {
		let lower = 49.45, upper = 50.1;
		const chartData = [];
		let previous = null;
		points.forEach((point) => {
			const stamp = istMillis(point.timestamp);
			if (previous !== null && stamp - previous > 3e4) chartData.push([previous + 3e4, null]);
			chartData.push([stamp, validCurveFrequency(point.frequency) ? point.frequency : null]);
			previous = stamp;
			if (validCurveFrequency(point.frequency)) {
				lower = Math.min(lower, point.frequency - .02);
				upper = Math.max(upper, point.frequency + .02);
			}
		});
		return {
			animation: false,
			grid: {
				left: 65,
				right: 28,
				top: 32,
				bottom: 75
			},
			tooltip: {
				trigger: "axis",
				confine: true,
				formatter: (items) => {
					const item = items.find((entry) => entry.seriesIndex === 0);
					if (!item) return "";
					return `${new Date(item.value[0]).toLocaleString("en-GB", { timeZone: "Asia/Kolkata" })} IST<br/>Frequency: <b>${item.value[1] == null ? "Unavailable" : `${Number(item.value[1]).toFixed(3)} Hz`}</b>`;
				}
			},
			xAxis: {
				type: "time",
				axisLabel: {
					formatter: axisTime,
					color: "#64748B"
				}
			},
			yAxis: {
				type: "value",
				name: "Frequency (Hz)",
				min: Number(lower.toFixed(3)),
				max: Number(upper.toFixed(3)),
				axisLabel: {
					formatter: (value) => Number(value).toFixed(2),
					color: "#64748B"
				},
				splitLine: { lineStyle: { color: "#E2E8F0" } }
			},
			dataZoom: [{
				type: "inside",
				filterMode: "none",
				moveOnMouseMove: !selecting
			}, {
				type: "slider",
				bottom: 12,
				height: 25,
				filterMode: "none"
			}],
			visualMap: {
				show: false,
				type: "piecewise",
				dimension: 1,
				seriesIndex: 0,
				pieces: [
					{
						lt: LOW_HZ,
						color: "#DC2626"
					},
					{
						gte: LOW_HZ,
						lte: HIGH_HZ,
						color: "#059669"
					},
					{
						gt: HIGH_HZ,
						color: "#D97706"
					}
				]
			},
			series: [{
				name: "Frequency",
				type: "line",
				data: chartData,
				showSymbol: false,
				connectNulls: false,
				sampling: "minmax",
				lineStyle: { width: 1.8 },
				areaStyle: {
					origin: 50,
					opacity: .14
				},
				markLine: {
					silent: true,
					symbol: "none",
					lineStyle: {
						type: "dashed",
						width: 1.5
					},
					label: {
						position: "insideEndTop",
						formatter: "{b}"
					},
					data: [
						{
							name: "49.50 Hz",
							yAxis: 49.5,
							lineStyle: { color: "#991B1B" }
						},
						{
							name: "49.70 Hz",
							yAxis: 49.7,
							lineStyle: { color: "#EA580C" }
						},
						{
							name: "49.90 Hz",
							yAxis: LOW_HZ,
							lineStyle: { color: "#DC2626" }
						},
						{
							name: "50.00 Hz",
							yAxis: 50,
							lineStyle: { color: "#64748B" }
						},
						{
							name: "50.05 Hz",
							yAxis: HIGH_HZ,
							lineStyle: { color: "#D97706" }
						}
					]
				}
			}, {
				name: "Selected events",
				type: "line",
				data: [],
				markArea: {
					silent: true,
					label: {
						position: "insideBottom",
						color: "#1D4ED8"
					},
					itemStyle: {
						color: "rgba(37,99,235,.08)",
						borderColor: "#2563EB",
						borderWidth: 1
					},
					data: events.map((event, index) => [{
						name: `${event.event_type.toUpperCase()} Event ${index + 1}`,
						xAxis: istMillis(event.start_time)
					}, { xAxis: istMillis(event.end_time) }])
				}
			}]
		};
	}, [
		points,
		events,
		selecting
	]);
	const saveInterval = (range = candidate) => {
		try {
			const summary = summarizeInterval(points, range.start_time, range.end_time);
			if (events.some((event) => event.id !== editingId && event.event_type === frequencyKind && event.start_time === summary.start_time && event.end_time === summary.end_time)) throw new Error("This interval is already selected.");
			const entry = {
				...summary,
				id: editingId || createSelectionId(),
				db_status: "checking",
				event_type: frequencyKind,
				file: null,
				file_id: null,
				result: null,
				status: "Selected"
			};
			setEvents((current) => editingId ? current.map((event) => event.id === editingId ? entry : event) : [...current, entry]);
			setEditingId(null);
			setCandidate({
				start_time: "",
				end_time: ""
			});
			setError("");
		} catch (err) {
			setError(err.message);
		}
	};
	const updateEvent = (id, changes) => setEvents((current) => current.map((event) => event.id === id ? {
		...event,
		...changes
	} : event));
	const saveEvents = async (selected) => {
		setRunningId("saving");
		setError("");
		try {
			const response = await API.savePreparedFrequencyEvents({ periods: selected.map((event) => ({
				id: event.id,
				start_time: event.start_time,
				end_time: event.end_time,
				event_type: event.event_type,
				session_token: event.stored_event_id ? null : event.analysis_token || automaticSource?.session_token || null,
				event_id: event.stored_event_id || null
			})) });
			response.periods.forEach((saved) => updateEvent(saved.id, saved.error ? {
				error: saved.error,
				status: "Save failed"
			} : {
				stored_event_id: saved.event_id,
				stored_event_name: saved.name,
				db_status: "existing",
				status: "Saved",
				error: ""
			}));
			if (response.periods.some((period) => period.error)) setError("Some events could not be saved. Review their errors and retry. Successfully saved events are retained.");
			await onEventsSaved?.();
		} catch (err) {
			setError(err?.response?.data?.detail || err.message);
		} finally {
			setRunningId(null);
		}
	};
	const upload = async (event, file) => {
		if (!file) return;
		setRunningId(event.id);
		updateEvent(event.id, {
			status: "Uploading",
			error: ""
		});
		try {
			const response = await API.uploadTempFile(file);
			if (!response.success || !response.file_id) throw new Error(response.error || "File upload failed.");
			let analysisToken = null, analysisError = "";
			try {
				analysisToken = (await API.createFrequencyAnalysisSession(response.file_id)).session_token;
			} catch (err) {
				analysisError = err?.response?.data?.detail || err.message;
			}
			updateEvent(event.id, {
				file,
				file_id: response.file_id,
				analysis_token: analysisToken,
				analysis_error: analysisError,
				result: null,
				status: "Ready"
			});
		} catch (err) {
			updateEvent(event.id, {
				status: event.file_id ? "Ready" : "Upload failed",
				error: err.message
			});
		} finally {
			setRunningId(null);
		}
	};
	const analyze = async (event) => {
		setRunningId(event.id);
		updateEvent(event.id, {
			status: "Analyzing",
			error: ""
		});
		try {
			const result = await onAnalyze(event);
			updateEvent(event.id, {
				status: "Complete",
				result
			});
		} catch (err) {
			updateEvent(event.id, {
				status: "Analysis failed",
				error: err.message
			});
		} finally {
			setRunningId(null);
		}
	};
	const handleDownloadExcel = async () => {
		if (!data) return;
		setDownloadingExcel(true);
		setError("");
		try {
			const blob = await API.downloadCurveFrequencyExcel(startDate, endDate || startDate, points);
			if (!blob || blob.size === 0) throw new Error("Generated Excel file is empty.");
			const url = window.URL.createObjectURL(new Blob([blob], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
			const a = document.createElement("a");
			a.href = url;
			a.download = `Frequency_Overview_${startDate}_${endDate || startDate}.xlsx`;
			document.body.appendChild(a);
			a.click();
			a.remove();
			setTimeout(() => window.URL.revokeObjectURL(url), 1e3);
		} catch (err) {
			setError(err?.response?.data?.detail || err.message || "Failed to download frequency Excel.");
		} finally {
			setDownloadingExcel(false);
		}
	};
	const verified = (event) => [
		"existing",
		"partial",
		"new"
	].includes(event.db_status);
	const sourcesFor = (event) => event.stored_event_id || event.analysis_token || automaticSource?.session_token ? [{
		event_id: event.stored_event_id || null,
		session_token: event.stored_event_id ? null : event.analysis_token || automaticSource?.session_token || null,
		start_time: event.start_time,
		end_time: event.end_time
	}] : (event.db_match?.matches || []).map((match) => ({
		event_id: match.event_id,
		start_time: match.coverage_start,
		end_time: match.coverage_end
	}));
	const consolidated = async (selected) => {
		setRunningId("consolidated");
		setError("");
		try {
			if (new Set(selected.map((event) => event.event_type)).size > 1) throw new Error("Process Low and High selections separately.");
			await onConsolidate(selected.flatMap(sourcesFor), selected[0]?.event_type || frequencyKind);
		} catch (err) {
			setError(err?.response?.data?.detail || err.message);
		} finally {
			setRunningId(null);
		}
	};
	const process = async (event) => {
		if (!verified(event)) return;
		if (!event.stored_event_id && !event.file_id && automaticSource?.session_token) return consolidated([event]);
		if (event.db_status === "existing" && !event.stored_event_id) return consolidated([event]);
		if (event.stored_event_id || event.file_id) return analyze(event);
		setFinalized(true);
		toggleSelection(false);
	};
	const processSelected = async () => {
		const selected = events.filter((event) => event.event_type === frequencyKind);
		if (automaticSource?.session_token && selected.length && selected.every(verified)) return consolidated(selected);
		if (selected.some((event) => !verified(event))) return;
		const ready = selected.filter((event) => event.db_status === "existing" || event.file_id);
		if (ready.length === selected.length && selected.every((event) => event.db_status === "existing" || event.analysis_token)) return consolidated(selected);
		setFinalized(true);
		toggleSelection(false);
		for (const event of ready) await process(event);
	};
	const statusLabel = (event) => ({
		existing: "✓ Data Available",
		partial: "Partially Available",
		new: "Data Not Available",
		checking: "Checking DB…",
		error: "DB check failed"
	})[event.db_status] || "Checking DB…";
	const processLabel = (event) => event.db_status === "existing" ? "Process Existing Data" : event.db_status === "partial" ? "Process / Complete Data" : "Process / Upload Data";
	const renderChart = (modal = false) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EChartsReact, {
		ref: modal ? expandedChartRef : chartRef,
		option,
		onChartReady: bindSelection,
		style: {
			width: "100%",
			height: modal ? "calc(100vh - 260px)" : 360
		}
	});
	const selectionControls = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
		direction: "row",
		spacing: 1,
		flexWrap: "wrap",
		useFlexGap: true,
		alignItems: "center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
				select: true,
				size: "small",
				label: "Select frequency category",
				value: frequencyKind,
				onChange: (event) => setFrequencyKind(event.target.value),
				slotProps: { select: { native: true } },
				disabled: locked,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "low",
					children: "Low frequency"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "high",
					children: "High frequency"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "small",
				variant: !selecting ? "contained" : "outlined",
				disabled: locked,
				onClick: () => toggleSelection(false),
				children: "Zoom/Pan"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "small",
				variant: selecting ? "contained" : "outlined",
				startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MousePointer2, { size: 15 }),
				disabled: finalized || locked,
				onClick: () => toggleSelection(true),
				children: "Select Period"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "Start (IST)",
				type: "datetime-local",
				size: "small",
				value: candidate.start_time,
				onChange: (event) => setCandidate((current) => ({
					...current,
					start_time: event.target.value.length === 16 ? `${event.target.value}:00` : event.target.value
				})),
				slotProps: {
					inputLabel: { shrink: true },
					htmlInput: { step: 30 }
				},
				disabled: finalized || locked
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "End (IST)",
				type: "datetime-local",
				size: "small",
				value: candidate.end_time,
				onChange: (event) => setCandidate((current) => ({
					...current,
					end_time: event.target.value.length === 16 ? `${event.target.value}:00` : event.target.value
				})),
				slotProps: {
					inputLabel: { shrink: true },
					htmlInput: { step: 30 }
				},
				disabled: finalized || locked
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "small",
				variant: "contained",
				startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 15 }),
				onClick: () => saveInterval(),
				disabled: finalized || locked || !candidate.start_time || !candidate.end_time,
				children: editingId ? "Save interval" : "Add interval"
			}),
			editingId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "small",
				onClick: () => {
					setEditingId(null);
					setCandidate({
						start_time: "",
						end_time: ""
					});
				},
				children: "Cancel edit"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			mb: 2,
			p: {
				xs: 1.5,
				md: 2
			},
			border: "1px solid #BFE2D9",
			borderRadius: 3,
			background: "linear-gradient(180deg,#EDF8F4 0%,#FFFFFF 120px)",
			boxShadow: "0 12px 30px rgba(3,98,76,.06)"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: {
					xs: "column",
					md: "row"
				},
				justifyContent: "space-between",
				alignItems: { md: "center" },
				spacing: 1.5,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 19,
						fontWeight: 900,
						color: "#0F2F4F"
					},
					children: "Frequency overview & event selection"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						color: "#64748B",
						fontSize: 12
					},
					children: "Select dates to review Curve frequency and reuse stored event datasets. All times are IST."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: 1,
					alignItems: "center",
					flexWrap: "wrap",
					useFlexGap: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
							mode: "range",
							value: startDate,
							endValue: endDate,
							onChange: (value) => changeDates(value, value),
							onRangeChange: (from, to) => changeDates(from, to),
							disabled: locked
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GradientButton, {
							size: "small",
							disabled: loading || locked,
							onClick: () => load(startDate, endDate || startDate, true),
							children: loading ? "Loading…" : data ? "Refresh Curve" : "Load Curve"
						}),
						data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: "contained",
							disabled: loading || locked || downloadingExcel,
							onClick: handleDownloadExcel,
							startIcon: downloadingExcel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
								size: 14,
								color: "inherit"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 15 }),
							sx: {
								bgcolor: "#059669",
								color: "#fff",
								fontWeight: 800,
								textTransform: "none",
								boxShadow: "0 2px 6px rgba(5,150,105,0.25)",
								"&:hover": { bgcolor: "#047857" }
							},
							children: downloadingExcel ? "Downloading Excel…" : "Download Excel"
						})
					]
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "error",
				sx: { mt: 1.5 },
				children: error
			}),
			loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: 1,
				alignItems: "center",
				sx: {
					py: 5,
					justifyContent: "center"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 22 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, { children: "Reading 30SEC frequency…" })]
			}),
			!data && !loading && !error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					py: 5,
					textAlign: "center",
					color: "#64748B"
				},
				children: "Choose a date or date range, then load the Curve frequency overview."
			}),
			data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				(data.diagnostics || []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
					severity: "warning",
					sx: { mt: 1 },
					children: [
						item.date,
						": ",
						item.message
					]
				}, item.date)),
				data.sources.some((source) => source.missing_readings || source.derived_timestamps) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
					severity: "info",
					sx: { mt: 1 },
					children: "Missing readings appear as gaps. Empty timestamp cells use the Curve date's 30-second timeline."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: 1,
					alignItems: "center",
					sx: { mt: 1.5 },
					flexWrap: "wrap",
					useFlexGap: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							size: "small",
							label: "LOW < 49.90 Hz",
							sx: {
								color: "#B91C1C",
								bgcolor: "#FEE2E2"
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							size: "small",
							label: "NORMAL 49.90–50.05 Hz",
							sx: {
								color: "#047857",
								bgcolor: "#D1FAE5"
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							size: "small",
							label: "HIGH > 50.05 Hz",
							sx: {
								color: "#B45309",
								bgcolor: "#FEF3C7"
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								flex: 1,
								fontSize: 11,
								color: "#64748B"
							},
							children: [
								data.start_date,
								" to ",
								data.end_date,
								" · ",
								points.length.toLocaleString(),
								" samples · 30SEC D8:D2887"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Expand, { size: 15 }),
							onClick: () => setExpanded(true),
							children: "Expand"
						})
					]
				}),
				renderChart(),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mb: 1,
						fontSize: 12,
						color: "#64748B"
					},
					children: selecting ? "Drag across the chart and release to add a period. DB availability is checked after release." : "Scroll to zoom; drag to pan or use the navigator. Choose Select Period to add events."
				}),
				stats && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					elevation: 0,
					sx: {
						my: 2,
						p: 2,
						borderRadius: 2.5,
						border: "1px solid #CBD5E1",
						background: "linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)",
						boxShadow: "0 4px 16px rgba(15, 23, 42, 0.04)"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: {
								xs: "column",
								sm: "row"
							},
							justifyContent: "space-between",
							alignItems: { sm: "center" },
							spacing: 1,
							sx: { mb: 1.5 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									fontSize: 16,
									fontWeight: 900,
									color: "#0F2F4F",
									display: "flex",
									alignItems: "center",
									gap: 1
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Frequency Statistics" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: `${stats.validSamples.toLocaleString()} valid samples`,
									sx: {
										bgcolor: "#E0F2FE",
										color: "#0369A1",
										fontWeight: 700,
										fontSize: 11
									}
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									color: "#64748B",
									fontSize: 11.5
								},
								children: [
									"IEGC operating band breakdown and extreme values for ",
									data.start_date,
									" to ",
									data.end_date,
									" (IST)"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								variant: "outlined",
								disabled: loading || locked || downloadingExcel,
								onClick: handleDownloadExcel,
								startIcon: downloadingExcel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
									size: 13,
									color: "inherit"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 15 }),
								sx: {
									color: "#047857",
									borderColor: "#059669",
									fontWeight: 800,
									textTransform: "none",
									"&:hover": {
										borderColor: "#047857",
										bgcolor: "rgba(5, 150, 105, 0.08)"
									}
								},
								children: downloadingExcel ? "Downloading Excel…" : "Download Excel"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								display: "grid",
								gridTemplateColumns: {
									xs: "1fr",
									sm: "1fr 1fr",
									lg: "repeat(4, 1fr)"
								},
								gap: 1.5,
								mb: 2
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
									elevation: 0,
									sx: {
										p: 1.5,
										borderRadius: 2,
										border: "1px solid #FED7AA",
										bgcolor: "#FFFBEB"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 11,
												fontWeight: 800,
												color: "#9A3412",
												textTransform: "uppercase",
												letterSpacing: .5
											},
											children: "Maximum Frequency"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 22,
												fontWeight: 950,
												color: "#C2410C",
												my: .2
											},
											children: [
												stats.maxFrequency.toFixed(3),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: {
														fontSize: 13,
														fontWeight: 600
													},
													children: "Hz"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 11,
												color: "#78350F",
												fontWeight: 600
											},
											children: formatIstDateTime(stats.maxTimestamp)
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
									elevation: 0,
									sx: {
										p: 1.5,
										borderRadius: 2,
										border: "1px solid #FECACA",
										bgcolor: "#FEF2F2"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 11,
												fontWeight: 800,
												color: "#991B1B",
												textTransform: "uppercase",
												letterSpacing: .5
											},
											children: "Minimum Frequency"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 22,
												fontWeight: 950,
												color: "#DC2626",
												my: .2
											},
											children: [
												stats.minFrequency.toFixed(3),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: {
														fontSize: 13,
														fontWeight: 600
													},
													children: "Hz"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 11,
												color: "#7F1D1D",
												fontWeight: 600
											},
											children: formatIstDateTime(stats.minTimestamp)
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
									elevation: 0,
									sx: {
										p: 1.5,
										borderRadius: 2,
										border: "1px solid #A7F3D0",
										bgcolor: "#ECFDF5"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 11,
												fontWeight: 800,
												color: "#065F46",
												textTransform: "uppercase",
												letterSpacing: .5
											},
											children: "IEGC Band (49.90–50.05 Hz)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 22,
												fontWeight: 950,
												color: "#047857",
												my: .2
											},
											children: [
												stats.rows[0].percent.toFixed(2),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: {
														fontSize: 13,
														fontWeight: 600
													},
													children: "%"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 11,
												color: "#064E3B",
												fontWeight: 600
											},
											children: [
												stats.rows[0].minutes.toLocaleString(void 0, {
													minimumFractionDigits: 1,
													maximumFractionDigits: 1
												}),
												" min (",
												stats.rows[0].count.toLocaleString(),
												" samples)"
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
									elevation: 0,
									sx: {
										p: 1.5,
										borderRadius: 2,
										border: "1px solid #BAE6FD",
										bgcolor: "#F0F9FF"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 11,
												fontWeight: 800,
												color: "#0369A1",
												textTransform: "uppercase",
												letterSpacing: .5
											},
											children: "Average Frequency"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 22,
												fontWeight: 950,
												color: "#0284C7",
												my: .2
											},
											children: [
												stats.averageFrequency.toFixed(3),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: {
														fontSize: 13,
														fontWeight: 600
													},
													children: "Hz"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 11,
												color: "#0C4A6E",
												fontWeight: 600
											},
											children: [
												"Covered: ",
												stats.totalMinutes.toLocaleString(void 0, {
													minimumFractionDigits: 1,
													maximumFractionDigits: 1
												}),
												" min (",
												(stats.totalMinutes / 60).toFixed(1),
												" hrs)"
											]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
							sx: {
								border: "1px solid #E2E8F0",
								borderRadius: 2,
								overflow: "hidden"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								size: "small",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									sx: { bgcolor: "#F1F5F9" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												fontWeight: 850,
												color: "#0F2F4F",
												fontSize: 12
											},
											children: "Frequency Band / Condition"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												fontWeight: 850,
												color: "#0F2F4F",
												fontSize: 12
											},
											children: "Category"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											sx: {
												fontWeight: 850,
												color: "#0F2F4F",
												fontSize: 12
											},
											children: "Time (Minutes)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											sx: {
												fontWeight: 850,
												color: "#0F2F4F",
												fontSize: 12
											},
											children: "% of Time"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												fontWeight: 850,
												color: "#0F2F4F",
												fontSize: 12,
												width: 140
											},
											children: "Distribution"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											sx: {
												fontWeight: 850,
												color: "#0F2F4F",
												fontSize: 12
											},
											children: "Samples (30s)"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: stats.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									sx: {
										"&:nth-of-type(even)": { bgcolor: "#FAFCFF" },
										"&:hover": { bgcolor: "#F1F7F5" }
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												fontWeight: 800,
												color: "#1E293B",
												fontSize: 12
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: {
													display: "flex",
													alignItems: "center",
													gap: 1
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
													width: 8,
													height: 8,
													borderRadius: "50%",
													bgcolor: row.color,
													flexShrink: 0
												} }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.label })]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontSize: 12 },
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: row.category,
												sx: {
													fontSize: 11,
													fontWeight: 700,
													bgcolor: row.bg,
													color: row.color,
													height: 22
												}
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
											align: "right",
											sx: {
												fontWeight: 800,
												fontSize: 12,
												color: "#0F172A"
											},
											children: [row.minutes.toLocaleString(void 0, {
												minimumFractionDigits: 1,
												maximumFractionDigits: 1
											}), " min"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
											align: "right",
											sx: {
												fontWeight: 900,
												fontSize: 12,
												color: row.color
											},
											children: [row.percent.toFixed(2), "%"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { py: 1 },
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
												sx: {
													display: "flex",
													alignItems: "center",
													gap: 1
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
													sx: {
														flex: 1,
														height: 6,
														bgcolor: "#E2E8F0",
														borderRadius: 3,
														overflow: "hidden"
													},
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
														width: `${Math.min(100, Math.max(0, row.percent))}%`,
														height: "100%",
														bgcolor: row.color,
														borderRadius: 3
													} })
												})
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											sx: {
												fontSize: 12,
												color: "#64748B",
												fontWeight: 600
											},
											children: row.count.toLocaleString()
										})
									]
								}, row.id)) })]
							})
						})
					]
				}),
				selectionControls,
				!!events.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						justifyContent: "space-between",
						alignItems: "center",
						sx: {
							mt: 2,
							mb: 1
						},
						flexWrap: "wrap",
						gap: 1,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontWeight: 850,
								color: "#0F2F4F"
							},
							children: [
								events.length,
								" selected event",
								events.length === 1 ? "" : "s"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1,
							flexWrap: "wrap",
							useFlexGap: true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									variant: "contained",
									disabled: locked || !visibleEvents.length || visibleEvents.some((event) => !verified(event)),
									onClick: processSelected,
									children: "Process Selected Events"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									disabled: locked || !visibleEvents.length || visibleEvents.some((event) => !verified(event) || event.db_status !== "existing" && !event.analysis_token && !automaticSource?.session_token),
									onClick: () => consolidated(events.filter((event) => event.event_type === frequencyKind)),
									children: "Consolidated Report"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									disabled: locked,
									onClick: () => {
										setEvents([]);
										setFinalized(false);
										setEditingId(null);
										setCandidate({
											start_time: "",
											end_time: ""
										});
										drag.current?.cancel();
									},
									children: "Clear all"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									variant: "outlined",
									disabled: locked || Boolean(editingId) || events.some((event) => !verified(event)),
									onClick: () => {
										setFinalized(!finalized);
										toggleSelection(false);
									},
									children: finalized ? "Edit periods" : "Finalize periods"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						size: "small",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: [
							"Event",
							"Start (IST)",
							"End (IST)",
							"Duration",
							"Min Hz",
							"DB Status",
							"Action"
						].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: {
								bgcolor: "#F1F7F5",
								fontWeight: 850,
								whiteSpace: "nowrap"
							},
							children: label
						}, label)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: visibleEvents.map((event, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
								"Event ",
								index + 1,
								event.missing_readings > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										fontSize: 10,
										color: "#B45309"
									},
									children: [event.missing_readings, " invalid/missing samples"]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								sx: { whiteSpace: "nowrap" },
								children: displayTime(event.start_time)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								sx: { whiteSpace: "nowrap" },
								children: displayTime(event.end_time)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								sx: { whiteSpace: "nowrap" },
								children: duration(event.duration_seconds)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: event.min_frequency.toFixed(3) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 12,
									color: event.db_status === "existing" ? "success.main" : "text.secondary"
								},
								children: statusLabel(event)
							}), event.db_match?.matches.map((match) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: { fontSize: 10 },
								children: [
									match.name || match.event_id,
									": ",
									displayTime(match.coverage_start),
									" – ",
									displayTime(match.coverage_end)
								]
							}, match.event_id))] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									disabled: locked || !verified(event),
									onClick: () => process(event),
									children: processLabel(event)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									disabled: finalized || locked,
									onClick: () => {
										setEditingId(event.id);
										setCandidate({
											start_time: event.start_time,
											end_time: event.end_time
										});
									},
									children: "Edit"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
									size: "small",
									"aria-label": `Remove Event ${index + 1}`,
									disabled: finalized || locked,
									onClick: () => {
										setEvents((current) => current.filter((item) => item.id !== event.id));
										if (editingId === event.id) {
											setEditingId(null);
											setCandidate({
												start_time: "",
												end_time: ""
											});
										}
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 15 })
								})
							] })
						] }, event.id)) })]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LongPeriodAnalysis, {
						automatic: true,
						preparationOnly: true,
						preparationDates: {
							start: data.start_date,
							end: data.end_date
						},
						onSourceReady: setAutomaticSource,
						onBusyChange: setPreparing,
						disabled: busy || runningId !== null
					}, `${data.start_date}:${data.end_date}`),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						sx: { my: 1 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							disabled: locked || !visibleEvents.length || visibleEvents.some((event) => !verified(event) || !event.stored_event_id && !event.analysis_token && !automaticSource?.session_token),
							onClick: () => saveEvents(visibleEvents),
							children: "Save selected events to database"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 12,
								color: "#64748B"
							},
							children: "Each period is saved separately for later verification and report downloads."
						})]
					})
				] }),
				finalized && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						mt: 2,
						borderTop: "1px solid #DCE9E5",
						pt: 1.5
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontWeight: 850,
								color: "#0F2F4F",
								mb: 1
							},
							children: "Event files & analysis"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#64748B",
								fontSize: 12,
								mb: 1
							},
							children: "Use the shared blanket workbook or fetched sources above, or attach a separate event workbook. Save the selected events to reopen reports later."
						}),
						visibleEvents.map((event, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: {
								xs: "column",
								md: "row"
							},
							spacing: 1,
							alignItems: { md: "center" },
							sx: {
								py: 1,
								borderBottom: "1px solid #EDF2F7"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										minWidth: 200,
										fontSize: 12,
										fontWeight: 800
									},
									children: [
										"Event ",
										index + 1,
										" · ",
										event.start_time.slice(11),
										"–",
										event.end_time.slice(11)
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
									select: true,
									size: "small",
									label: "Analysis type",
									value: event.event_type,
									onChange: (e) => updateEvent(event.id, {
										event_type: e.target.value,
										result: null,
										status: event.file_id ? "Ready" : "Selected"
									}),
									slotProps: { select: { native: true } },
									disabled: locked,
									sx: { minWidth: 135 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "low",
										children: "Low frequency"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "high",
										children: "High frequency"
									})]
								}),
								verified(event) && event.db_status !== "existing" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									component: "label",
									size: "small",
									variant: "outlined",
									disabled: locked,
									children: [event.file ? "Replace file" : "Upload file", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										hidden: true,
										type: "file",
										accept: ".xlsx,.xlsm",
										disabled: locked,
										onChange: (e) => {
											const file = e.target.files?.[0];
											e.target.value = "";
											upload(event, file);
										}
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										flex: 1,
										fontSize: 12,
										overflowWrap: "anywhere"
									},
									children: event.stored_event_name || event.file?.name || automaticSource?.filename || "No data prepared"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: event.status,
									color: event.status === "Complete" ? "success" : "default"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									variant: "contained",
									disabled: locked || !verified(event) || !event.file_id && !automaticSource?.session_token && event.db_status !== "existing",
									onClick: () => process(event),
									children: automaticSource?.session_token && event.db_status !== "existing" ? "Process fetched / blanket data" : processLabel(event)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									variant: "outlined",
									disabled: locked || !verified(event) || event.db_status !== "existing" && !event.analysis_token && !automaticSource?.session_token,
									onClick: () => consolidated([event]),
									children: "Threshold Analysis"
								}),
								event.stored_event_id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									disabled: locked,
									onClick: () => analyze(event),
									children: "View saved report"
								}),
								event.db_status === "partial" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: { maxWidth: 320 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: { fontSize: 11 },
										children: [
											"Missing: ",
											event.db_match.missing.map((range) => `${displayTime(range.start_time)} – ${displayTime(range.end_time)}`).join("; "),
											". Gap-only completion is unavailable in the current upload flow; use a workbook covering this period."
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										disabled: locked,
										onClick: () => consolidated([{
											...event,
											analysis_token: null
										}]),
										children: "Process Available Data"
									})]
								}),
								event.result && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									disabled: locked,
									onClick: () => onViewResult(event),
									children: "View result"
								}),
								event.analysis_error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									color: "warning.main",
									sx: { fontSize: 11 },
									children: ["Consolidation unavailable: ", event.analysis_error]
								}),
								event.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									color: "error",
									sx: { fontSize: 12 },
									children: event.error
								})
							]
						}, event.id))
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
					fullScreen: true,
					open: expanded,
					onClose: () => setExpanded(false),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: {
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: ["Frequency overview", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								color: "#64748B",
								fontSize: 12
							},
							children: [
								data.start_date,
								" to ",
								data.end_date,
								" · IST · LOW < 49.90 Hz · HIGH > 50.05 Hz"
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1,
							alignItems: "center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								variant: "outlined",
								color: "success",
								disabled: downloadingExcel,
								onClick: handleDownloadExcel,
								startIcon: downloadingExcel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
									size: 13,
									color: "inherit"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 }),
								sx: {
									textTransform: "none",
									fontWeight: 800
								},
								children: downloadingExcel ? "Exporting…" : "Download Excel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								"aria-label": "Close expanded chart",
								onClick: () => setExpanded(false),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
						renderChart(true),
						selectionControls,
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
							severity: "error",
							sx: { mt: 1 },
							children: error
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								mt: 1,
								color: "#64748B",
								fontSize: 12
							},
							children: [events.length, " intervals selected. Close the chart to review the list and attach event files."]
						})
					] })]
				})
			] })
		]
	});
}
// src/pages/FrequencyReport/components/SavedEventSectionEditor.jsx
var stamp$1 = (value) => String(value || "").replace("T", " ");
var display = (value) => value == null ? "Data not available" : value;
var header = {
	bgcolor: "#17365D",
	color: "#FFFFFF !important",
	"& *": { color: "#FFFFFF !important" },
	fontWeight: 850
};
function DataTable({ headers, rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
		sx: {
			maxHeight: 350,
			border: "1px solid #CBD5E1",
			my: 1
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
			size: "small",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: headers.map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				sx: header,
				children: label
			}, label)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: row.map((value, column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				sx: { verticalAlign: "top" },
				children: display(value)
			}, column)) }, index)), !rows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				colSpan: headers.length,
				children: "Data not available"
			}) })] })]
		})
	});
}
function EventGraphs({ source, entities, kinds, onRenderGraphs, title }) {
	const frame = (0, import_react.useRef)(null);
	const [error, setError] = (0, import_react.useState)("");
	const selectionKey = JSON.stringify([entities, kinds]);
	(0, import_react.useEffect)(() => {
		if (!source || !frame.current) return;
		setError("");
		const timer = setTimeout(() => {
			try {
				onRenderGraphs(frame.current, source, {
					entities,
					kinds
				});
			} catch {
				setError("These event curves could not be displayed. Reload the saved analysis to retry.");
			}
		}, 0);
		return () => clearTimeout(timer);
	}, [source, selectionKey]);
	if (!source) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
		sx: { my: 1 },
		children: "Loading event curves…"
	});
	if (!kinds.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
		sx: { my: 1 },
		children: "No curves selected for this section."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
		severity: "error",
		children: error
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
		ref: frame,
		title,
		style: {
			width: "100%",
			height: title.startsWith("System") ? 580 : 750,
			border: "1px solid #CBD5E1",
			borderRadius: 6
		}
	})] });
}
function SavedEventSectionEditor({ event, source, selection, sections, notes, defaultSummary, locked, onRenderGraphs, onNoteChange }) {
	const summary = event.threshold_analysis?.summary || {};
	const performance = event.threshold_analysis?.overall_performance || {};
	const entities = selection?.entities || [];
	const kinds = selection?.kinds || [];
	const selectedRows = (group) => (performance[group] || []).filter((row) => !selection || entities.includes(row.entity_id));
	const messages = event.report_chronology || event.chronology || [];
	const defence = messages.filter((row) => (Array.isArray(row.message_categories) ? row.message_categories : [row.message_type]).some((category) => [
		"ADMS",
		"UFR",
		"ADMS/UFR"
	].includes(String(category).toUpperCase().replaceAll(" ", ""))));
	const messageCategories = [
		"Alert",
		"Emergency",
		"Extreme Emergency",
		"Non-Compliance",
		"Warning"
	];
	const counts = messageCategories.map((category) => event.messages_complete ? new Set(messages.filter((row) => row.record_kind !== "physical" && (row.message_categories || [row.message_type]).includes(category)).map((row) => JSON.stringify([
		row.timestamp,
		row.message_no,
		row.message_details
	]))).size : null);
	const editor = (key, label, initial = "") => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
		fullWidth: true,
		multiline: true,
		minRows: 3,
		label,
		value: notes[key] ?? initial,
		disabled: locked,
		onChange: (change) => onNoteChange(key, change.target.value),
		sx: { my: 2 }
	});
	const section = (key, title, content) => sections.includes(key) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		variant: "outlined",
		sx: {
			p: 2,
			my: 2,
			borderColor: "#CBD5E1"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
			component: "h2",
			sx: {
				fontSize: 18,
				color: "#17365D",
				fontWeight: 850,
				mb: 1
			},
			children: title
		}), content]
	}, key);
	const stateEntities = (source?.rows || []).filter((row) => row.is_state && entities.includes(row.entity_id)).map((row) => row.entity_id);
	const generatorEntities = (source?.rows || []).filter((row) => !row.is_state && entities.includes(row.entity_id)).map((row) => row.entity_id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
			component: "h1",
			sx: {
				color: "#17365D",
				fontSize: 21,
				fontWeight: 850,
				mt: 2
			},
			children: source?.context?.title || event.event_name
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
			sx: {
				color: "#475569",
				my: 1
			},
			children: [
				stamp$1(event.start_time),
				" to ",
				stamp$1(event.end_time),
				" IST"
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OptimizedWarnings, { warnings: event.warnings }),
		section("summary", "1 Executive Summary & General Notes", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				headers: [
					"Reporting Period (IST)",
					"Duration below 49.9 Hz (Min)",
					"Minimum Frequency (Hz)",
					"Minimum Frequency at (IST)"
				],
				rows: [[
					`${stamp$1(event.start_time)} to ${stamp$1(event.end_time)}`,
					summary.thresholds?.["49.90"]?.frequency_minutes,
					frequencyValue(summary.minimum_frequency),
					stamp$1(summary.minimum_timestamp)
				]]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				headers: messageCategories,
				rows: [counts]
			}),
			editor("summary", "Executive summary and general notes", defaultSummary),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventGraphs, {
				source,
				entities: [],
				kinds: kinds.filter((kind) => kind === "System Frequency"),
				onRenderGraphs,
				title: "System frequency for the selected event"
			})
		] })),
		section("states", "2 State Performance Details", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThresholdPerformanceTable, {
			report: true,
			summary,
			rows: selectedRows("State")
		}), editor("states", "State performance observations")] })),
		section("generators", "3 Central Sector Generator Performance", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThresholdPerformanceTable, {
			report: true,
			summary,
			rows: ["ISGS", "IPP"].flatMap((group) => selectedRows(group).filter((row) => Object.values(row.thresholds || {}).some((metrics) => metrics.adverse_minutes > 0)).map((row) => ({
				...row,
				entity: `${row.entity} (${group})`
			})))
		}), editor("generators", "Generator performance observations")] })),
		section("actions", "4 Action & Chronology of Events", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			headers: [
				"Time (IST)",
				"Frequency (Hz)",
				"State / Entity",
				"OD/UI (MW)",
				"Message Type / Action",
				"Message No.",
				"Details"
			],
			rows: messages.map((row) => [
				stamp$1(row.timestamp),
				frequencyValue(row.frequency_hz),
				row.state,
				overdrawalValue(row.deviation_mw),
				row.message_type,
				row.message_no,
				row.message_details
			])
		}), editor("actions", "Action summary and chronology observations")] })),
		section("defence", "5 Action of Defence Mechanism (ADMS & UFR)", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			headers: [
				"Time (IST)",
				"Mechanism",
				"Entity",
				"CRMS Record"
			],
			rows: defence.map((row) => [
				stamp$1(row.timestamp),
				(row.message_categories || [row.message_type]).join(" / "),
				row.state,
				row.message_details
			])
		}), editor("defence", "ADMS and UFR observations")] })),
		section("annexure_states", "Annexure 1 State-wise Low Frequency Analysis", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [editor("annexure_states", "State annexure notes"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventGraphs, {
			source,
			entities: stateEntities,
			kinds: kinds.filter((kind) => [
				"Annexure - Deviation / Frequency",
				"Annexure - State Schedule / Actual",
				"Generation comparison"
			].includes(kind)),
			onRenderGraphs,
			title: "Selected state annexure curves and OD statistics"
		})] })),
		section("annexure_generators", "Annexure 2 Generator-wise Low Frequency Analysis", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [editor("annexure_generators", "Generator annexure notes"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventGraphs, {
			source,
			entities: generatorEntities,
			kinds: kinds.filter((kind) => ["Annexure - Deviation / Frequency", "Annexure - Generator Schedule / Actual"].includes(kind)),
			onRenderGraphs,
			title: "Selected ISGS IPP and State Gen annexure curves and UI statistics"
		})] }))
	] });
}
// src/pages/FrequencyReport/components/SavedEventReports.jsx
var GROUPS = [
	"State",
	"ISGS",
	"IPP"
];
var stamp = (text) => String(text || "").replace("T", " ");
function SavedEventReports({ availableEvents, busy, onOpenEvent, onViewHtml, saveBlob, onConsolidateAnalysis, onOperationReport, onLoadGraphs, onRenderGraphs }) {
	const [eventType, setEventType] = (0, import_react.useState)("low");
	const [selectedIds, setSelectedIds] = (0, import_react.useState)([]);
	const [analyses, setAnalyses] = (0, import_react.useState)([]);
	const [activeId, setActiveId] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [operationSections, setOperationSections] = (0, import_react.useState)([
		"summary",
		"states",
		"generators",
		"actions",
		"defence",
		"annexure_states",
		"annexure_generators"
	]);
	const [operationNotes, setOperationNotes] = (0, import_react.useState)({});
	const [graphSources, setGraphSources] = (0, import_react.useState)({});
	const [reportSelections, setReportSelections] = (0, import_react.useState)({});
	const [graphsLoading, setGraphsLoading] = (0, import_react.useState)(false);
	const graphKinds = [
		"System Frequency",
		"Annexure - Deviation / Frequency",
		"Annexure - State Schedule / Actual",
		"Annexure - Generator Schedule / Actual",
		"Generation comparison"
	];
	const graphSource = graphSources[activeId];
	const reportSelection = reportSelections[activeId];
	(0, import_react.useEffect)(() => {
		if (!activeId || graphSources[activeId]) return;
		let cancelled = false;
		setGraphsLoading(true);
		onLoadGraphs(activeId).then((source) => {
			if (cancelled) return;
			setGraphSources((current) => ({
				...current,
				[activeId]: source
			}));
			setReportSelections((current) => ({
				...current,
				[activeId]: current[activeId]?.revision === source.chart_revision ? current[activeId] : {
					revision: source.chart_revision,
					entities: source.rows.filter((row) => row.entity_id).map((row) => row.entity_id),
					kinds: graphKinds
				}
			}));
		}).catch(() => {
			if (!cancelled) setError("Event graphs could not be loaded. Please retry loading the saved analysis.");
		}).finally(() => {
			if (!cancelled) setGraphsLoading(false);
		});
		return () => {
			cancelled = true;
		};
	}, [activeId, graphSources]);
	const [consolidatedOpen, setConsolidatedOpen] = (0, import_react.useState)(false);
	const [sections, setSections] = (0, import_react.useState)({
		include_threshold_performance: true,
		include_existing_sections: true,
		include_chronology: true,
		include_entity_performance: true,
		performance_groups: GROUPS
	});
	const selected = availableEvents.filter((event) => selectedIds.includes(event.event_id));
	const active = analyses.find((event) => event.event_id === activeId);
	const locked = busy || loading || graphsLoading;
	const stats = active?.threshold_analysis?.summary;
	const defaultSummary = active ? `On ${active.start_time.slice(0, 10)}, a low-frequency event occurred from ${active.start_time.slice(11)} to ${active.end_time.slice(11)} IST. Frequency was below 49.9 Hz for ${stats?.thresholds?.["49.90"]?.frequency_minutes ?? "Data not available"} minutes. Minimum frequency was ${stats?.minimum_frequency ?? "Data not available"} Hz at ${stats?.minimum_timestamp ?? "Data not available"}.` : "";
	const operationExport = async (format, all = false) => {
		setLoading(true);
		setError("");
		try {
			for (const id of all ? selectedIds : [activeId]) await onOperationReport({
				event_ids: [id],
				format,
				operation_report: true,
				operation_sections: operationSections,
				operation_entity_ids: reportSelections[id]?.entities ?? null,
				operation_chart_kinds: reportSelections[id]?.kinds ?? null,
				executive_summary: operationNotes[id]?.summary ?? "",
				action_summary: operationNotes[id]?.actions ?? "",
				operation_section_notes: operationNotes[id] || {}
			});
		} catch (err) {
			setError("The operation report could not be generated. Please retry or check event data.");
		} finally {
			setLoading(false);
		}
	};
	const load = async () => {
		setLoading(true);
		setError("");
		try {
			if (eventType === "high") {
				await onConsolidateAnalysis(selected.map((event) => ({ event_id: event.event_id })), eventType);
				return;
			}
			const response = await API.getSavedFrequencyAnalysis(selectedIds);
			if (!response.success) throw new Error(response.error || "Saved event analysis is unavailable.");
			setAnalyses(response.events);
			setActiveId(response.events[0]?.event_id || "");
			setGraphSources({});
		} catch (err) {
			setError(err?.response?.data?.detail || err.message);
		} finally {
			setLoading(false);
		}
	};
	const generate = async (format, consolidated = false, overrides = {}) => {
		if (eventType === "low" && !consolidated && [
			"html",
			"docx",
			"pdf"
		].includes(format)) return operationExport(format);
		setLoading(true);
		setError("");
		try {
			if (eventType === "high") {
				const result = await onConsolidateAnalysis(selected.map((event) => ({ event_id: event.event_id })), eventType);
				if (format === "html") return;
				await saveBlob(await API.exportFrequencyAnalysis({
					session_token: result.session_token,
					result_token: result.result_token,
					format,
					layout: "compact",
					include_chronology: sections.include_chronology,
					include_entity_performance: sections.include_entity_performance,
					performance_groups: sections.performance_groups
				}), `High_Frequency_Analysis.${format}`);
				return;
			}
			const options = {
				...sections,
				...overrides,
				event_ids: consolidated ? selectedIds : [activeId],
				consolidated,
				format
			};
			if (consolidated) options.include_existing_sections = false;
			if (format === "html") await onViewHtml(activeId, options);
			else await saveBlob(await API.exportSavedFrequencyReport(options), `${(consolidated ? "Consolidated Frequency Event Analysis" : active?.event_name || "Frequency Event Analysis").replace(/[<>:"/\\|?*]/g, "_")}.${format}`);
		} catch (err) {
			let detail = err?.response?.data?.detail || err.message;
			if (err?.response?.data instanceof Blob) try {
				detail = JSON.parse(await err.response.data.text()).detail || detail;
			} catch {}
			setError(detail);
		} finally {
			setLoading(false);
		}
	};
	const toggleGroup = (next) => setSections((current) => ({
		...current,
		performance_groups: current.performance_groups.includes(next) ? current.performance_groups.filter((item) => item !== next) : [...current.performance_groups, next]
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			mb: 2,
			p: 2,
			border: "1px solid #BFE2D9",
			borderRadius: 3,
			background: "linear-gradient(180deg,#EDF8F4,#FFFFFF 130px)"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					fontSize: 19,
					fontWeight: 900,
					color: "#0F2F4F"
				},
				children: "Saved frequency event reports"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					color: "#64748B",
					fontSize: 12,
					mb: 1.5
				},
				children: "Select stored instances directly. Each event keeps its own report; consolidated reports contain chronology and entity performance only."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: {
					xs: "column",
					md: "row"
				},
				spacing: 1,
				alignItems: { md: "center" },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
						select: true,
						size: "small",
						label: "Frequency category",
						value: eventType,
						disabled: locked,
						onChange: (event) => {
							setEventType(event.target.value);
							setSelectedIds([]);
							setAnalyses([]);
							setActiveId("");
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
							value: "low",
							children: "Low frequency"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
							value: "high",
							children: "High frequency"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
						multiple: true,
						options: availableEvents.filter((event) => (event.event_type || (/^high/i.test(event.name || "") ? "high" : "low")) === eventType),
						value: selected,
						getOptionLabel: (event) => event.name || event.event_id,
						isOptionEqualToValue: (a, b) => a.event_id === b.event_id,
						onChange: (_, items) => {
							setSelectedIds(items.map((event) => event.event_id));
							setAnalyses([]);
							setActiveId("");
							setError("");
						},
						disabled: locked,
						sx: { flex: 1 },
						renderInput: (params) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							...params,
							label: "Stored event / instance",
							size: "small"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						disabled: locked || !selectedIds.length,
						onClick: load,
						children: loading ? "Preparing…" : "Load saved analysis"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outlined",
						disabled: locked || selectedIds.length < 2,
						onClick: () => setConsolidatedOpen(true),
						children: "Consolidated Report"
					})
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "error",
				sx: { mt: 1 },
				children: error
			}),
			!!analyses.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: {
					xs: "column",
					md: "row"
				},
				spacing: 1,
				alignItems: { md: "center" },
				sx: { mt: 2 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					select: true,
					label: "Event report",
					value: activeId,
					onChange: (event) => setActiveId(event.target.value),
					size: "small",
					disabled: locked,
					sx: { flex: 1 },
					children: analyses.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
						value: event.event_id,
						children: event.event_name
					}, event.event_id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "small",
					variant: "outlined",
					disabled: locked,
					onClick: async () => {
						setLoading(true);
						setError("");
						try {
							await onOpenEvent(activeId);
						} catch (err) {
							setError(err?.response?.data?.detail || err.message);
						} finally {
							setLoading(false);
						}
					},
					children: "Open existing report workspace"
				})]
			}), active && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontWeight: 850,
						color: "#17365D",
						mt: 2
					},
					children: "Daily event report — entire selected period"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 12,
						color: "#475569",
						mt: 1
					},
					children: "Select the entities and curves to include in the report. The preview uses the existing HTML analysis curves."
				}),
				graphsLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: { my: 1 },
					children: "Loading event graphs…"
				}),
				graphSource && reportSelection && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						flexWrap: "wrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							disabled: locked,
							onClick: () => setReportSelections((current) => ({
								...current,
								[activeId]: {
									...current[activeId],
									entities: graphSource.rows.filter((row) => row.entity_id).map((row) => row.entity_id)
								}
							})),
							children: "Select all entities"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							disabled: locked,
							onClick: () => setReportSelections((current) => ({
								...current,
								[activeId]: {
									...current[activeId],
									entities: []
								}
							})),
							children: "Clear entities"
						})]
					}),
					[
						"State",
						"ISGS",
						"IPP",
						"State Gen",
						"Other Generator"
					].filter((category) => graphSource.rows.some((row) => row.entity_id && row.type === category)).map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						flexWrap: "wrap",
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 12,
								fontWeight: 850,
								minWidth: 75
							},
							children: category
						}), graphSource.rows.filter((row) => row.entity_id && row.type === category).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
							control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								size: "small",
								disabled: locked,
								checked: reportSelection.entities.includes(row.entity_id),
								onChange: () => setReportSelections((current) => ({
									...current,
									[activeId]: {
										...current[activeId],
										entities: current[activeId].entities.includes(row.entity_id) ? current[activeId].entities.filter((id) => id !== row.entity_id) : [...current[activeId].entities, row.entity_id]
									}
								}))
							}),
							label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: { fontSize: 12 },
								children: row.plant_name
							})
						}, row.entity_id))]
					}, category)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
						direction: "row",
						flexWrap: "wrap",
						children: graphKinds.map((kind, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
							control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								size: "small",
								disabled: locked,
								checked: reportSelection.kinds.includes(kind),
								onChange: () => setReportSelections((current) => ({
									...current,
									[activeId]: {
										...current[activeId],
										kinds: current[activeId].kinds.includes(kind) ? current[activeId].kinds.filter((item) => item !== kind) : [...current[activeId].kinds, kind]
									}
								}))
							}),
							label: [
								"System frequency",
								"Frequency vs deviation",
								"State drawal vs schedule",
								"Generator actual vs schedule / capacity",
								"State generation comparison"
							][index]
						}, kind))
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
					direction: "row",
					flexWrap: "wrap",
					children: [
						["summary", "1 Executive Summary"],
						["states", "2 State Performance"],
						["generators", "3 Generator Performance"],
						["actions", "4 Action & Chronology"],
						["defence", "5 ADMS & UFR"],
						["annexure_states", "Annexure 1 States"],
						["annexure_generators", "Annexure 2 Generators"]
					].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
						control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							size: "small",
							checked: operationSections.includes(key),
							disabled: locked,
							onChange: () => setOperationSections((current) => current.includes(key) ? current.filter((item) => item !== key) : [...current, key])
						}),
						label
					}, key))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SavedEventSectionEditor, {
					event: active,
					source: graphSource,
					selection: reportSelection,
					sections: operationSections,
					notes: operationNotes[activeId] || {},
					defaultSummary,
					locked,
					onRenderGraphs,
					onNoteChange: (key, text) => setOperationNotes((current) => ({
						...current,
						[activeId]: {
							...current[activeId],
							[key]: text
						}
					}))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: 1,
					sx: { mb: 2 },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: locked || !operationSections.length,
							onClick: () => operationExport("html"),
							children: "Preview daily report"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: locked || !operationSections.length,
							onClick: () => operationExport("docx"),
							children: "Download daily Word"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: locked || !operationSections.length,
							onClick: () => operationExport("pdf"),
							children: "Download daily PDF"
						}),
						selectedIds.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: locked || !operationSections.length,
							onClick: () => operationExport("docx", true),
							children: "Word for each selected event"
						}),
						selectedIds.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: locked || !operationSections.length,
							onClick: () => operationExport("pdf", true),
							children: "PDF for each selected event"
						})
					]
				})
			] })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: consolidatedOpen,
				onClose: () => !loading && setConsolidatedOpen(false),
				maxWidth: "sm",
				fullWidth: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Consolidated Frequency Event Analysis", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					onClick: () => setConsolidatedOpen(false),
					disabled: loading,
					sx: { float: "right" },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 12,
							color: "#64748B",
							mb: 1
						},
						children: "The selected instances remain identifiable in every section. Existing full event reports are excluded."
					}),
					selected.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							fontSize: 12,
							mb: .5
						},
						children: [
							event.name,
							" · ",
							stamp(event.start_time),
							" to ",
							stamp(event.end_time)
						]
					}, event.event_id)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, { children: [["include_chronology", "Chronology of Messages"], ["include_entity_performance", "Entity Performance"]].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
						control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							checked: sections[key],
							disabled: locked,
							onChange: (event) => setSections((current) => ({
								...current,
								[key]: event.target.checked
							}))
						}),
						label
					}, key)) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
						direction: "row",
						children: GROUPS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
							control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								checked: sections.performance_groups.includes(item),
								disabled: locked || !sections.include_entity_performance,
								onChange: () => toggleGroup(item)
							}),
							label: item
						}, item))
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: "error",
						children: error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						sx: { mt: 1 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								disabled: locked,
								onClick: async () => {
									setLoading(true);
									setError("");
									try {
										await onConsolidateAnalysis(selected.map((event) => ({ event_id: event.event_id })), eventType);
										setConsolidatedOpen(false);
									} catch (err) {
										setError(err?.response?.data?.detail || err.message);
									} finally {
										setLoading(false);
									}
								},
								children: "Consolidated Analysis / HTML"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								disabled: locked,
								onClick: () => generate("xlsx", true),
								children: "Download Excel"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outlined",
								disabled: locked,
								onClick: () => generate("docx", true),
								children: "Download Word"
							})
						]
					})
				] })]
			})
		]
	});
}
// src/pages/FrequencyReport/components/ExecutiveSummary.jsx
/**
* ExecutiveSummary.jsx
* Editable executive summary block for the Frequency Compliance Report.
*/
function ExecutiveSummary({ value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionAccordion, {
		title: "1. Executive Summary & General Notes",
		subtitle: "General description of the low frequency event and operational notes",
		defaultExpanded: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			style: {
				background: "linear-gradient(180deg, #E8F5F1 0%, #FFFFFF 56px)",
				padding: "16px",
				borderRadius: "14px",
				border: "1px solid rgba(184, 228, 211, 0.72)",
				boxShadow: "0 8px 22px rgba(3, 98, 76, 0.055)"
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						display: "flex",
						alignItems: "center",
						gap: "8px",
						marginBottom: "8px"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
						size: 16,
						className: "text-secondary"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						style: {
							fontSize: "0.78rem",
							fontWeight: 700,
							color: "#1E293B"
						},
						children: "Report Executive Summary"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					value,
					onChange: (e) => onChange(e.target.value),
					rows: 5,
					style: {
						width: "100%",
						border: "1px solid #B8E4D3",
						borderRadius: "12px",
						padding: "12px",
						fontSize: "0.78rem",
						color: "#334155",
						outline: "none",
						resize: "vertical",
						fontFamily: "inherit",
						lineHeight: "1.5"
					},
					placeholder: "Enter the general executive summary or notes about this low-frequency event. These notes will be embedded at the beginning of the exported reports..."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: {
						fontSize: "0.68rem",
						color: "#64748B",
						marginTop: "6px"
					},
					children: "💡 This section is fully editable. Use it to specify the grid status, frequency values, and overall action points."
				})
			]
		})
	});
}
// src/pages/FrequencyReport/components/ComplianceChart.jsx
var COLORS = {
	state: {
		deviation: "#059669",
		frequency: "#7C3AED"
	},
	generator: {
		deviation: "#DC2626",
		frequency: "#1D4ED8"
	}
};
function fmtTick$1(ts) {
	if (!ts) return "";
	try {
		const [, time] = ts.split(" ");
		const [hh, mm] = time.split(":");
		return `${hh}:${mm}`;
	} catch {
		return ts;
	}
}
function fmtPeriodTs(ts) {
	if (!ts) return "";
	try {
		const [date, time] = ts.split(" ");
		const [y, m, d] = date.split("-");
		const [hh, mm] = time.split(":");
		return `${d}-${m}-${String(y).slice(-2)} ${hh}:${mm}`;
	} catch {
		return ts;
	}
}
function fmtDate(ts) {
	if (!ts) return "";
	try {
		const [date] = ts.split(" ");
		const [y, m, d] = date.split("-");
		return `${d}-${[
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
		][Number(m) - 1]}-${y}`;
	} catch {
		return ts;
	}
}
function eventMeta(eventType, type) {
	const high = eventType === "high";
	if (high && type === "state") return {
		threshold: 50.05,
		thresholdText: "50.05 Hz",
		badge: "HIGH FREQ",
		isEvent: (f) => f > 50.05,
		isHelping: (d) => d > 0,
		helping: {
			color: "rgba(234,179,8,0.30)",
			label: "Helping Grid (Gold Shade)"
		},
		adverse: {
			color: "rgba(6,182,212,0.30)",
			label: "Under Drawal (Cyan Shade)"
		}
	};
	if (high) return {
		threshold: 50.05,
		thresholdText: "50.05 Hz",
		badge: "HIGH FREQ",
		isEvent: (f) => f > 50.05,
		isHelping: (d) => d < 0,
		helping: {
			color: "rgba(16,185,129,0.30)",
			label: "Helping Grid (Green Shade)"
		},
		adverse: {
			color: "rgba(249,115,22,0.32)",
			label: "Over Injection (Orange Shade)"
		}
	};
	return {
		threshold: 49.9,
		thresholdText: "49.90 Hz",
		badge: "LOW FREQ",
		isEvent: (f) => f < 49.9,
		isHelping: (d) => type === "state" ? d < 0 : d > 0,
		helping: type === "state" ? {
			color: "rgba(6,182,212,0.30)",
			label: "Helping Grid (Cyan Shade)"
		} : {
			color: "rgba(16,185,129,0.30)",
			label: "Helping Grid (Green Shade)"
		},
		adverse: {
			color: type === "state" ? "rgba(234,179,8,0.30)" : "rgba(249,115,22,0.32)",
			label: type === "state" ? "Over Drawal (Gold Shade)" : "Under Injection (Orange Shade)"
		}
	};
}
var toCleanNumbers = (values = []) => values.map((v) => v !== null && v !== void 0 && !Number.isNaN(Number(v)) ? Number(v) : null);
var statValue = (row, key) => {
	const stats = row.statistics || {};
	return row[key] ?? stats[key] ?? null;
};
var fmtPct = (value) => {
	const parsed = Number(value);
	return Number.isFinite(parsed) ? `${parsed.toFixed(1)}%` : "0.0%";
};
var fmtMw = (value) => {
	const parsed = Number(value);
	return Number.isFinite(parsed) ? `${parsed.toFixed(0)} MW` : "-";
};
var fmtHz = (value) => {
	const parsed = Number(value);
	return Number.isFinite(parsed) ? `${parsed.toFixed(2)} Hz` : "-";
};
var parseTs = (value) => {
	if (!value) return null;
	const parsed = new Date(String(value).replace(" ", "T"));
	return Number.isNaN(parsed.getTime()) ? null : parsed;
};
var escapeHtml = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
var CRMS_CATEGORY_COLORS = {
	alert: "#FACC15",
	emergency: "#F97316",
	"extreme emergency": "#DC2626",
	"non-compliance": "#111827",
	noncompliance: "#111827"
};
var CRMS_CATEGORY_ORDER = [
	"Alert",
	"Emergency",
	"Extreme Emergency",
	"Non-compliance"
];
var CRMS_MESSAGE_SYMBOL = "path://M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z";
var TRANSMISSION_TOWER_SYMBOL = "path://M11 1h2l1.4 5H18v2h-3l1 4H20v2h-3.4L19 23h-3l-.8-3H8.8L8 23H5l2.4-9H4v-2h4l1-4H6V6h3.6L11 1zm-.4 7-1 4h4.8l-1-4h-2.8zm-1.5 6-1 4h5.8l-1-4H9.1z";
var crmsCategory = (message = {}) => {
	const raw = Array.isArray(message.category) ? message.category[0] : message.category;
	return String(raw || message.violation_type || "Message").trim();
};
var crmsLegendName = (message = {}) => {
	const category = crmsCategory(message);
	return CRMS_CATEGORY_ORDER.find((item) => item.toLowerCase() === category.toLowerCase()) || category || "CRMS Message";
};
var crmsCategoryColor = (message = {}) => {
	return CRMS_CATEGORY_COLORS[crmsCategory(message).toLowerCase()] || "#2563EB";
};
var crmsIssueTime = (message = {}) => {
	const raw = String(message.message_date || message.timestamp || "");
	const timePart = raw.includes(" ") ? raw.split(" ")[1] : raw.includes("T") ? raw.split("T")[1] : raw;
	const [hh = "", mm = ""] = String(timePart || "").split(":");
	return hh && mm ? `${hh}:${mm} hrs` : raw;
};
var crmsTooltipHtml = (message = {}) => {
	const category = crmsCategory(message);
	const color = crmsCategoryColor(message);
	let html = `<div style="font-size:11px;line-height:1.35;min-width:220px">`;
	html += `<div style="font-weight:900;color:${color};margin-bottom:4px">${escapeHtml(category)}</div>`;
	html += `<div><span style="color:#64748B">Issue time:</span> ${escapeHtml(crmsIssueTime(message))}</div>`;
	if (message.message_no) html += `<div><span style="color:#64748B">Message no:</span> ${escapeHtml(message.message_no)}</div>`;
	if (message.issued_to?.length) html += `<div><span style="color:#64748B">Issued to:</span> ${escapeHtml(message.issued_to.join(", "))}</div>`;
	if (message.issued_by) html += `<div><span style="color:#64748B">Issued by:</span> ${escapeHtml(message.issued_by)}</div>`;
	if (message.remarks) html += `<div style="margin-top:4px;color:#334155;font-weight:800">${escapeHtml(message.remarks)}</div>`;
	html += `</div>`;
	return html;
};
var transmissionTooltipHtml = (event = {}) => {
	let html = `<div style="font-size:11px;line-height:1.4;min-width:240px">`;
	html += `<div style="font-weight:900;color:#050505;margin-bottom:4px">Transmission Line — Physical Regulation</div>`;
	html += `<div style="font-weight:900;color:#0F172A">${escapeHtml(event.line_name || "Transmission line")}</div>`;
	html += `<div><span style="color:#64748B">Time:</span> ${escapeHtml(event.timestamp || event.outage_date_time || "-")}</div>`;
	if (event.owners?.length) html += `<div><span style="color:#64748B">Owner(s):</span> ${escapeHtml(event.owners.join(", "))}</div>`;
	if (event.agency_name) html += `<div><span style="color:#64748B">Agency:</span> ${escapeHtml(event.agency_name)}</div>`;
	if (event.reason) html += `<div style="margin-top:4px;color:#334155;font-weight:800">${escapeHtml(event.reason)}</div>`;
	html += `</div>`;
	return html;
};
var downloadUrl$1 = (url, filename) => {
	if (!url) return;
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	document.body.appendChild(link);
	link.click();
	link.remove();
};
var safeFileName$1 = (value) => String(value || "chart").replace(/[^\w.-]+/g, "_").replace(/^_+|_+$/g, "") || "chart";
var ComplianceChart = (0, import_react.forwardRef)(function ComplianceChart({ row, showSchAct = false, height = 480, compact = false, fontSize = 12, showDownloadButton = false, downloadFilename }, ref) {
	const eRef = (0, import_react.useRef)(null);
	(0, import_react.useImperativeHandle)(ref, () => ({ getDataURL: (opts = {}) => {
		const inst = eRef.current?.getEchartsInstance();
		if (!inst) return null;
		return inst.getDataURL({
			type: "png",
			pixelRatio: 2,
			backgroundColor: "#FFFFFF",
			...opts
		});
	} }));
	const type = row.is_state ? "state" : "generator";
	const eventType = row.event_type || "low";
	const palette = COLORS[type] || COLORS.state;
	const meta = eventMeta(eventType, type);
	const series = row.series || {};
	const timestamps = series.timestamps || [];
	const cleanFreqs = (0, import_react.useMemo)(() => toCleanNumbers(series.frequency || []), [series.frequency]);
	const cleanDevs = (0, import_react.useMemo)(() => toCleanNumbers(series.deviation || []), [series.deviation]);
	const cleanScheds = (0, import_react.useMemo)(() => toCleanNumbers(series.schedule || []), [series.schedule]);
	const cleanActuals = (0, import_react.useMemo)(() => toCleanNumbers(series.actual || []), [series.actual]);
	const cleanPuruliaNet = (0, import_react.useMemo)(() => toCleanNumbers(series.purulia_psp_net || []), [series.purulia_psp_net]);
	const hasDeviation = (0, import_react.useMemo)(() => cleanDevs.length > 0 && cleanDevs.some((v) => v !== null), [cleanDevs]);
	const hasPuruliaNet = type === "state" && cleanPuruliaNet.some((value) => value !== null);
	const annotationText = (0, import_react.useMemo)(() => {
		if (!hasDeviation) return "";
		if (eventType === "high" && type === "state") return [
			"+Ve Dev : Over Drawal (Gold Shade)",
			`% Duration (Freq>50.05 & Dev>0): ${fmtPct(statValue(row, "od_duration_pct"))}`,
			"-Ve Dev : Under Drawal (Cyan Shade)",
			`% Duration (Freq>50.05 & Dev<0): ${fmtPct(statValue(row, "helping_duration_pct"))}`,
			`Max UD = ${fmtMw(statValue(row, "max_ud"))}`,
			`(Time: ${statValue(row, "max_ud_time") || "-"} | Freq = ${fmtHz(statValue(row, "freq_at_max_ud"))})`
		].join("\n");
		if (eventType === "high") return [
			"+Ve Dev : Over Injection (Orange Shade)",
			`% Duration (Freq>50.05 & Dev>0): ${fmtPct(statValue(row, "helping_grid_pct"))}`,
			"-Ve Dev : Under Injection (Green Shade)",
			`% Duration (Freq>50.05 & Dev<0): ${fmtPct(statValue(row, "under_inj_pct"))}`
		].join("\n");
		if (type === "state") return [
			"+Ve Dev : Over Drawal (Gold Shade)",
			`% Duration (Freq<49.9 & Dev>0): ${fmtPct(statValue(row, "od_duration_pct"))}`,
			"-Ve Dev : Under Drawal (Cyan Shade)",
			`% Duration (Freq<49.9 & Dev<0): ${fmtPct(statValue(row, "helping_duration_pct"))}`,
			`Max OD = ${fmtMw(statValue(row, "max_od"))}`,
			`(Time: ${statValue(row, "max_od_time") || "-"} | Freq = ${fmtHz(statValue(row, "freq_at_max_od"))})`
		].join("\n");
		return [
			"+Ve Dev : Over Injection (Green Shade)",
			`% Duration (Freq<49.9 & Dev>0): ${fmtPct(statValue(row, "helping_grid_pct"))}`,
			"-Ve Dev : Under Injection (Orange Shade)",
			`% Duration (Freq<49.9 & Dev<0): ${fmtPct(statValue(row, "under_inj_pct"))}`
		].join("\n");
	}, [
		hasDeviation,
		eventType,
		type,
		row
	]);
	const { helpingData, adverseData } = (0, import_react.useMemo)(() => {
		const helping = [];
		const adverse = [];
		if (!hasDeviation) return {
			helpingData: helping,
			adverseData: adverse
		};
		timestamps.forEach((_, i) => {
			const f = cleanFreqs[i];
			const d = cleanDevs[i];
			if (f === null || d === null || !meta.isEvent(f)) {
				helping.push(0);
				adverse.push(0);
				return;
			}
			if (meta.isHelping(d)) {
				helping.push(d);
				adverse.push(0);
			} else {
				helping.push(0);
				adverse.push(d);
			}
		});
		return {
			helpingData: helping,
			adverseData: adverse
		};
	}, [
		timestamps,
		cleanFreqs,
		cleanDevs,
		meta,
		hasDeviation
	]);
	const maxDevAbs = (0, import_react.useMemo)(() => {
		const values = hasDeviation ? cleanDevs.filter((v) => v !== null).map(Math.abs) : cleanActuals.filter((v) => v !== null).map(Math.abs);
		if (showSchAct) values.push(...cleanScheds.filter((v) => v !== null).map(Math.abs));
		if (hasPuruliaNet) values.push(...cleanPuruliaNet.filter((v) => v !== null).map(Math.abs));
		const peak = Math.max(...values, 1);
		if (peak < 10) return Math.ceil(peak / 3) * 3;
		if (peak < 100) return Math.ceil(peak / 20) * 20;
		if (peak < 1e3) return Math.ceil(peak / 100) * 100;
		return Math.ceil(peak / 500) * 500;
	}, [
		cleanDevs,
		cleanScheds,
		cleanActuals,
		cleanPuruliaNet,
		showSchAct,
		hasDeviation,
		hasPuruliaNet
	]);
	const crmsMarkers = (0, import_react.useMemo)(() => {
		const messages = Array.isArray(row.crms_messages) ? row.crms_messages : [];
		if (!messages.length || !timestamps.length) return [];
		const parsedTimestamps = timestamps.map((ts) => parseTs(ts));
		const firstTs = parsedTimestamps.find(Boolean);
		const lastTs = [...parsedTimestamps].reverse().find(Boolean);
		if (!firstTs || !lastTs) return [];
		return messages.map((message, markerIndex) => {
			const msgTs = parseTs(message.timestamp || message.message_date);
			if (!msgTs || msgTs < firstTs || msgTs > lastTs) return null;
			let nearestIndex = -1;
			let nearestDiff = Number.POSITIVE_INFINITY;
			parsedTimestamps.forEach((ts, index) => {
				if (!ts) return;
				const diff = Math.abs(ts.getTime() - msgTs.getTime());
				if (diff < nearestDiff) {
					nearestDiff = diff;
					nearestIndex = index;
				}
			});
			if (nearestIndex < 0) return null;
			const baseValue = cleanDevs[nearestIndex] ?? cleanActuals[nearestIndex] ?? 0;
			const collisionOffset = (markerIndex % 5 - 2) * Math.max(maxDevAbs * .025, 1);
			return {
				value: [timestamps[nearestIndex], baseValue + collisionOffset],
				crms: message
			};
		}).filter(Boolean);
	}, [
		row.crms_messages,
		timestamps,
		cleanDevs,
		cleanActuals,
		maxDevAbs
	]);
	const crmsMarkersByCategory = (0, import_react.useMemo)(() => {
		const grouped = /* @__PURE__ */ new Map();
		crmsMarkers.forEach((marker) => {
			const name = crmsLegendName(marker.crms);
			if (!grouped.has(name)) grouped.set(name, []);
			grouped.get(name).push(marker);
		});
		return Array.from(grouped.entries()).sort(([a], [b]) => {
			const ai = CRMS_CATEGORY_ORDER.indexOf(a);
			const bi = CRMS_CATEGORY_ORDER.indexOf(b);
			return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi) || a.localeCompare(b);
		});
	}, [crmsMarkers]);
	const transmissionMarkers = (0, import_react.useMemo)(() => {
		const events = Array.isArray(row.transmission_line_events) ? row.transmission_line_events : [];
		if (!hasDeviation || !events.length || !timestamps.length) return [];
		const parsedTimestamps = timestamps.map((ts) => parseTs(ts));
		const firstTs = parsedTimestamps.find(Boolean);
		const lastTs = [...parsedTimestamps].reverse().find(Boolean);
		if (!firstTs || !lastTs) return [];
		return events.map((event, markerIndex) => {
			const eventTs = parseTs(event.timestamp || event.outage_date_time);
			if (!eventTs || eventTs < firstTs || eventTs > lastTs) return null;
			let nearestIndex = -1;
			let nearestDiff = Number.POSITIVE_INFINITY;
			parsedTimestamps.forEach((ts, index) => {
				if (!ts) return;
				const diff = Math.abs(ts.getTime() - eventTs.getTime());
				if (diff < nearestDiff) {
					nearestDiff = diff;
					nearestIndex = index;
				}
			});
			if (nearestIndex < 0) return null;
			const baseValue = cleanDevs[nearestIndex] ?? 0;
			const collisionOffset = (markerIndex % 4 - 1.5) * Math.max(maxDevAbs * .035, 1.5);
			return {
				value: [timestamps[nearestIndex], baseValue + collisionOffset],
				transmission: event
			};
		}).filter(Boolean);
	}, [
		row.transmission_line_events,
		hasDeviation,
		timestamps,
		cleanDevs,
		maxDevAbs
	]);
	const option = (0, import_react.useMemo)(() => {
		const baseFont = Math.max(8, Number(fontSize) || 12);
		const titleFont = baseFont + (compact ? 2 : 3);
		const smallFont = Math.max(8, baseFont - 2);
		const titleTop = compact ? 8 : 10;
		const legendTop = titleTop + titleFont + smallFont * 1.35 + 18;
		const gridTop = legendTop + (baseFont + 18) + 18;
		const zoomHeight = compact ? Math.max(16, baseFont) : Math.max(20, baseFont + 2);
		const gridBottom = compact ? Math.max(72, baseFont * 3.8) : Math.max(92, baseFont * 4.4);
		const zoomBottom = compact ? 18 : 24;
		const periodText = timestamps.length ? `${fmtPeriodTs(timestamps[0])} to ${fmtPeriodTs(timestamps[timestamps.length - 1])}` : "";
		const dateMarkers = [];
		let lastDate = "";
		timestamps.forEach((ts, index) => {
			const datePart = String(ts || "").split(" ")[0];
			if (datePart && datePart !== lastDate) {
				dateMarkers.push({
					xAxis: ts,
					label: {
						show: true,
						formatter: fmtDate(ts),
						position: "insideEndTop",
						color: "#334155",
						fontSize: smallFont,
						fontWeight: 800,
						backgroundColor: "rgba(255,255,255,0.84)",
						padding: [2, 4]
					},
					lineStyle: {
						color: "#CBD5E1",
						type: "dashed",
						width: 1
					}
				});
				lastDate = datePart;
			}
		});
		const chartSeries = [
			...hasDeviation ? [
				{
					name: meta.helping.label,
					type: "line",
					xAxisIndex: 0,
					yAxisIndex: 0,
					data: helpingData,
					symbol: "none",
					itemStyle: { color: meta.helping.color },
					lineStyle: { width: 0 },
					areaStyle: { color: meta.helping.color },
					emphasis: { disabled: true },
					z: 1
				},
				{
					name: meta.adverse.label,
					type: "line",
					xAxisIndex: 0,
					yAxisIndex: 0,
					data: adverseData,
					symbol: "none",
					itemStyle: { color: meta.adverse.color },
					lineStyle: { width: 0 },
					areaStyle: { color: meta.adverse.color },
					emphasis: { disabled: true },
					z: 1
				},
				{
					name: "Deviation (MW)",
					type: "line",
					xAxisIndex: 0,
					yAxisIndex: 0,
					data: cleanDevs,
					symbol: "none",
					itemStyle: { color: palette.deviation },
					lineStyle: {
						color: palette.deviation,
						width: compact ? 3.2 : 3.6
					},
					markLine: {
						silent: true,
						symbol: "none",
						lineStyle: {
							color: "#94A3B8",
							type: "dashed",
							width: 1.5
						},
						label: {
							formatter: "0 MW",
							position: "end",
							color: "#475569",
							fontSize: smallFont,
							fontWeight: "bold"
						},
						data: [{ yAxis: 0 }, ...dateMarkers]
					},
					z: 4
				}
			] : [],
			...hasPuruliaNet ? [{
				name: "Purulia PSP Net (G + P)",
				type: "line",
				xAxisIndex: 0,
				yAxisIndex: 0,
				data: cleanPuruliaNet,
				symbol: "none",
				connectNulls: false,
				itemStyle: { color: "#0284C7" },
				lineStyle: {
					color: "#0284C7",
					width: compact ? 2.8 : 3.2
				},
				z: 5
			}] : [],
			{
				name: "Frequency (Hz)",
				type: "line",
				xAxisIndex: 0,
				yAxisIndex: 1,
				data: cleanFreqs,
				symbol: "none",
				itemStyle: { color: palette.frequency },
				lineStyle: {
					color: palette.frequency,
					width: compact ? 2.8 : 3.2
				},
				markLine: {
					silent: true,
					symbol: "none",
					lineStyle: {
						color: eventType === "high" ? "#DC2626" : "#F97316",
						type: "dashed",
						width: 1.2
					},
					label: {
						formatter: meta.thresholdText,
						position: "insideEndTop",
						color: eventType === "high" ? "#B91C1C" : "#C2410C",
						fontSize: smallFont,
						fontWeight: "bold"
					},
					data: [{ yAxis: meta.threshold }]
				},
				z: 3
			},
			{
				name: "Frequency violation area",
				type: "line",
				xAxisIndex: 0,
				yAxisIndex: 1,
				data: cleanFreqs.map((value) => value !== null && meta.isEvent(value) ? value : null),
				symbol: "none",
				connectNulls: false,
				silent: true,
				lineStyle: {
					width: 0,
					opacity: 0
				},
				itemStyle: { color: "rgba(239,68,68,0.18)" },
				areaStyle: {
					color: "rgba(239,68,68,0.18)",
					origin: meta.threshold
				},
				tooltip: { show: false },
				z: 2
			},
			{
				name: `Event Threshold (${meta.thresholdText})`,
				type: "line",
				xAxisIndex: 0,
				yAxisIndex: 1,
				data: timestamps.map(() => meta.threshold),
				symbol: "none",
				silent: true,
				itemStyle: { color: eventType === "high" ? "#DC2626" : "#F97316" },
				lineStyle: {
					color: eventType === "high" ? "#DC2626" : "#F97316",
					type: "dashed",
					width: 1.2
				},
				tooltip: { show: false },
				z: 2
			},
			...!hasDeviation || showSchAct ? [...cleanScheds.some((v) => v !== null) ? [{
				name: "Schedule (MW)",
				type: "line",
				xAxisIndex: 0,
				yAxisIndex: 0,
				data: cleanScheds,
				symbol: "none",
				itemStyle: { color: "#6366F1" },
				lineStyle: {
					color: "#4F46E5",
					width: compact ? 2.4 : 2.8
				},
				z: 2
			}] : [], {
				name: "Actual (MW)",
				type: "line",
				xAxisIndex: 0,
				yAxisIndex: 0,
				data: cleanActuals,
				symbol: "none",
				itemStyle: { color: "#DB2777" },
				lineStyle: {
					color: "#DB2777",
					width: hasDeviation ? compact ? 2.4 : 2.8 : compact ? 3 : 3.4
				},
				z: 2
			}] : [],
			...crmsMarkersByCategory.map(([categoryName, markers]) => ({
				name: categoryName,
				type: "scatter",
				xAxisIndex: 0,
				yAxisIndex: 0,
				data: markers,
				symbol: CRMS_MESSAGE_SYMBOL,
				symbolSize: compact ? 24 : 28,
				itemStyle: {
					color: crmsCategoryColor({ category: categoryName }),
					borderColor: "#FFFFFF",
					borderWidth: 2.2,
					shadowColor: "rgba(15, 23, 42, 0.35)",
					shadowBlur: 8
				},
				label: { show: false },
				emphasis: {
					scale: 1.45,
					itemStyle: {
						borderColor: "#FACC15",
						borderWidth: 3
					}
				},
				tooltip: {
					trigger: "item",
					formatter: (params) => crmsTooltipHtml(params.data?.crms || {})
				},
				z: 12
			})),
			...hasDeviation && transmissionMarkers.length ? [{
				name: "Physical Regulation — Transmission Line",
				type: "scatter",
				xAxisIndex: 0,
				yAxisIndex: 0,
				data: transmissionMarkers,
				symbol: TRANSMISSION_TOWER_SYMBOL,
				symbolSize: compact ? 27 : 32,
				itemStyle: {
					color: "#050505",
					borderColor: "#FFFFFF",
					borderWidth: 1.8,
					shadowColor: "rgba(250,204,21,0.95)",
					shadowBlur: 16
				},
				emphasis: {
					scale: 1.55,
					itemStyle: {
						color: "#000000",
						borderColor: "#FACC15",
						borderWidth: 3,
						shadowColor: "rgba(250,204,21,1)",
						shadowBlur: 22
					}
				},
				tooltip: {
					trigger: "item",
					formatter: (params) => transmissionTooltipHtml(params.data?.transmission || {})
				},
				z: 14
			}] : []
		];
		const legendItems = [
			...hasDeviation ? [meta.helping.label, meta.adverse.label] : [],
			...hasDeviation ? ["Deviation (MW)"] : [],
			...hasPuruliaNet ? ["Purulia PSP Net (G + P)"] : [],
			"Frequency (Hz)",
			`Event Threshold (${meta.thresholdText})`,
			...!hasDeviation || showSchAct ? [...cleanScheds.some((v) => v !== null) ? ["Schedule (MW)"] : [], "Actual (MW)"] : [],
			...crmsMarkersByCategory.map(([categoryName]) => ({
				name: categoryName,
				icon: CRMS_MESSAGE_SYMBOL
			})),
			...hasDeviation && transmissionMarkers.length ? [{
				name: "Physical Regulation — Transmission Line",
				icon: TRANSMISSION_TOWER_SYMBOL
			}] : []
		];
		return {
			backgroundColor: "#FFFFFF",
			textStyle: {
				fontFamily: "Inter, sans-serif",
				fontWeight: 700
			},
			animation: false,
			tooltip: {
				trigger: "axis",
				backgroundColor: "rgba(255,255,255,0.98)",
				borderColor: "#CBD5E1",
				borderWidth: 1,
				padding: [10, 14],
				textStyle: {
					color: "#1E293B",
					fontSize: baseFont,
					fontWeight: 700
				},
				formatter: (params) => {
					const ts = params[0]?.axisValue || "";
					const map = {};
					const crmsParams = [];
					const transmissionParams = [];
					params.forEach((p) => {
						if (p.data?.transmission) {
							transmissionParams.push(p.data.transmission);
							return;
						}
						if (p.data?.crms) {
							crmsParams.push(p.data.crms);
							return;
						}
						map[p.seriesName] = Array.isArray(p.value) ? p.value[1] : p.value;
					});
					const freq = map["Frequency (Hz)"];
					const dev = map["Deviation (MW)"];
					const puruliaNet = map["Purulia PSP Net (G + P)"];
					const inEvent = freq != null && meta.isEvent(freq);
					const badge = inEvent ? `<span style="background:${eventType === "high" ? "#DC2626" : "#F97316"};color:#fff;border-radius:3px;padding:1px 5px;font-size:${smallFont}px;font-weight:800;margin-left:6px">${meta.badge}</span>` : "";
					let html = `<div style="border-bottom:1px solid #CBD5E1;padding-bottom:5px;margin-bottom:6px;font-size:${smallFont}px;color:#64748B">${ts}${badge}</div>`;
					html += `<div style="display:flex;justify-content:space-between;gap:16px;margin-bottom:3px"><span style="color:#64748B">Frequency:</span><span style="font-weight:700;color:${palette.frequency}">${freq != null ? Number(freq).toFixed(3) : "-"} Hz</span></div>`;
					if (hasDeviation) html += `<div style="display:flex;justify-content:space-between;gap:16px;margin-bottom:3px"><span style="color:#64748B">Deviation:</span><span style="font-weight:700;color:${dev >= 0 ? palette.deviation : "#EF4444"}">${dev != null ? (dev >= 0 ? "+" : "") + Number(dev).toFixed(0) : "-"} MW</span></div>`;
					if (hasPuruliaNet) html += `<div style="display:flex;justify-content:space-between;gap:16px;margin-bottom:3px"><span style="color:#64748B">Purulia PSP Net:</span><span style="font-weight:700;color:#0284C7">${puruliaNet != null ? Number(puruliaNet).toFixed(0) : "-"} MW</span></div>`;
					if (map["Schedule (MW)"] != null) html += `<div style="display:flex;justify-content:space-between;gap:16px;margin-bottom:3px"><span style="color:#64748B">Schedule:</span><span style="color:#6366F1;font-weight:600">${Number(map["Schedule (MW)"]).toFixed(0)} MW</span></div>`;
					if (map["Actual (MW)"] != null) html += `<div style="display:flex;justify-content:space-between;gap:16px"><span style="color:#64748B">Actual:</span><span style="color:#EC4899;font-weight:600">${Number(map["Actual (MW)"]).toFixed(0)} MW</span></div>`;
					if (hasDeviation && inEvent) html += `<div style="margin-top:5px;padding-top:5px;border-top:1px solid #E2E8F0;font-size:${smallFont}px;color:#475569;font-weight:600">${meta.isHelping(dev) ? meta.helping.label : meta.adverse.label}</div>`;
					if (crmsParams.length) {
						html += `<div style="margin-top:7px;padding-top:7px;border-top:1px solid #CBD5E1">`;
						crmsParams.forEach((message) => {
							html += crmsTooltipHtml(message);
						});
						html += `</div>`;
					}
					if (transmissionParams.length) {
						html += `<div style="margin-top:7px;padding-top:7px;border-top:1px solid #CBD5E1">`;
						transmissionParams.forEach((event) => {
							html += transmissionTooltipHtml(event);
						});
						html += `</div>`;
					}
					return html;
				}
			},
			legend: {
				show: true,
				type: "scroll",
				top: legendTop,
				left: 56,
				right: 48,
				textStyle: {
					color: "#1F2937",
					fontSize: baseFont,
					fontWeight: 800
				},
				itemWidth: Math.max(compact ? 18 : 20, baseFont + 2),
				itemHeight: Math.max(compact ? 12 : 14, baseFont - 4),
				pageIconSize: Math.max(10, smallFont),
				pageTextStyle: {
					color: "#64748B",
					fontSize: smallFont
				},
				selectedMode: true,
				selected: hasPuruliaNet ? { "Purulia PSP Net (G + P)": false } : void 0,
				data: legendItems
			},
			toolbox: {
				show: false,
				top: 0,
				right: 6,
				itemSize: 15,
				feature: { saveAsImage: {
					title: "Download image",
					name: `${row.name || row.entity || row.state || "frequency_compliance"}_trend`,
					pixelRatio: 2,
					backgroundColor: "#FFFFFF"
				} }
			},
			title: {
				text: `${row.plant_name || row.name || row.entity || row.state || "Entity"}: Frequency (Hz) vs Deviation (MW)`,
				subtext: `${eventType === "high" ? "High" : "Low"} Frequency Operation${periodText ? `: ${periodText}` : ""}`,
				left: 10,
				top: titleTop,
				textStyle: {
					color: "#0F172A",
					fontSize: titleFont,
					fontWeight: 900
				},
				subtextStyle: {
					color: "#475569",
					fontSize: smallFont,
					fontWeight: 800,
					lineHeight: smallFont + 4
				}
			},
			grid: [{
				top: gridTop,
				right: Math.max(72, baseFont * 4),
				bottom: gridBottom,
				left: Math.max(68, baseFont * 3.8),
				containLabel: false
			}],
			graphic: annotationText ? [{
				type: "text",
				right: Math.max(78, baseFont * 4.5),
				top: gridTop + 22,
				z: 20,
				style: {
					text: annotationText,
					font: `${smallFont}px monospace`,
					lineHeight: smallFont + 5,
					fill: "#0F172A",
					backgroundColor: "rgba(255,255,255,0.92)",
					borderColor: "#CBD5E1",
					borderWidth: 1,
					borderRadius: 6,
					padding: [8, 10],
					shadowColor: "rgba(15,23,42,0.12)",
					shadowBlur: 10
				}
			}] : [],
			dataZoom: [{
				type: "inside",
				xAxisIndex: 0,
				filterMode: "none"
			}, {
				type: "slider",
				xAxisIndex: 0,
				height: zoomHeight,
				bottom: zoomBottom,
				textStyle: {
					color: "#64748B",
					fontSize: smallFont
				},
				fillerColor: "rgba(3,98,76,0.08)",
				borderColor: "#CBD5E1",
				handleStyle: { color: "#03624C" },
				dataBackground: {
					lineStyle: { color: "#94A3B8" },
					areaStyle: { color: "rgba(148,163,184,0.18)" }
				}
			}],
			xAxis: [{
				type: "category",
				gridIndex: 0,
				data: timestamps,
				boundaryGap: false,
				axisLabel: {
					formatter: fmtTick$1,
					color: "#334155",
					fontSize: smallFont,
					fontWeight: 700,
					rotate: 0,
					margin: compact ? 12 : 16,
					interval: Math.max(Math.floor(timestamps.length / 5) - 1, 0)
				},
				axisLine: { lineStyle: {
					color: "#94A3B8",
					width: 1.4
				} },
				splitLine: { show: false }
			}],
			yAxis: [{
				type: "value",
				gridIndex: 0,
				name: "MW",
				min: hasDeviation ? -maxDevAbs : 0,
				max: maxDevAbs,
				interval: hasDeviation ? maxDevAbs / 3 : maxDevAbs / 4,
				nameTextStyle: {
					color: "#0F172A",
					fontWeight: 900,
					fontSize: baseFont,
					padding: [
						0,
						0,
						6,
						0
					]
				},
				axisLabel: {
					color: "#334155",
					fontSize: smallFont,
					fontWeight: 700,
					formatter: (v) => v.toFixed(0),
					margin: 10
				},
				splitLine: { lineStyle: {
					color: "#D7E1EA",
					width: 1.1
				} }
			}, {
				type: "value",
				gridIndex: 0,
				name: "Hz",
				position: "right",
				min: 49.4,
				max: 50.6,
				interval: .2,
				nameTextStyle: {
					color: palette.frequency,
					fontWeight: 900,
					fontSize: baseFont,
					padding: [
						0,
						0,
						6,
						0
					]
				},
				axisLabel: {
					color: palette.frequency,
					fontSize: smallFont,
					fontWeight: 800,
					formatter: (v) => v.toFixed(2),
					margin: 10
				},
				axisLine: {
					show: true,
					lineStyle: {
						color: palette.frequency,
						width: 1.6
					}
				},
				splitLine: { show: false }
			}],
			series: chartSeries
		};
	}, [
		timestamps,
		cleanDevs,
		cleanFreqs,
		cleanScheds,
		cleanActuals,
		cleanPuruliaNet,
		showSchAct,
		compact,
		fontSize,
		palette,
		meta,
		maxDevAbs,
		helpingData,
		adverseData,
		eventType,
		hasDeviation,
		hasPuruliaNet,
		row,
		crmsMarkersByCategory,
		transmissionMarkers,
		annotationText
	]);
	const handleDownload = (event) => {
		event?.stopPropagation();
		downloadUrl$1((eRef.current?.getEchartsInstance())?.getDataURL({
			type: "png",
			pixelRatio: 2,
			backgroundColor: "#FFFFFF"
		}), `${safeFileName$1(downloadFilename || `${row.plant_name || row.name || row.entity || "frequency_deviation"}_frequency_deviation`)}.png`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: { position: "relative" },
		children: [showDownloadButton && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: handleDownload,
			title: "Download chart",
			style: {
				position: "absolute",
				top: 6,
				right: 40,
				zIndex: 5,
				width: 30,
				height: 30,
				display: "inline-flex",
				alignItems: "center",
				justifyContent: "center",
				border: "1px solid #BFD3F8",
				borderRadius: 6,
				background: "#FFFFFF",
				color: "#03624C",
				cursor: "pointer",
				boxShadow: "0 4px 12px rgba(15,111,219,0.12)"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EChartsReact, {
			ref: eRef,
			option,
			style: {
				height,
				width: "100%"
			},
			opts: { renderer: "canvas" },
			notMerge: true
		})]
	});
});
// src/pages/FrequencyReport/components/GenerationDeviationChart.jsx
var numbers = (values = []) => values.map((value) => {
	if (value === null || value === void 0 || value === "") return null;
	const parsed = Number(value);
	return Number.isFinite(parsed) ? parsed : null;
});
var axisExtent = (values) => {
	const peak = Math.max(10, ...values.filter((value) => value !== null).map((value) => Math.abs(value)));
	const step = peak < 100 ? 20 : peak < 1e3 ? 100 : 500;
	return Math.ceil(peak / step) * step;
};
var GenerationDeviationChart = (0, import_react.forwardRef)(function GenerationDeviationChart({ row, height = 420, fontSize = 12 }, ref) {
	const [secondaryGeneration, setSecondaryGeneration] = (0, import_react.useState)([]);
	const option = (0, import_react.useMemo)(() => {
		const timestamps = row?.series?.timestamps || [];
		const deviation = numbers(row?.series?.deviation || []);
		const configuredCategories = Object.entries(row?.series?.generation_categories || {}).map(([label, values]) => [label, numbers(values)]).filter(([, values]) => values.some((value) => value !== null));
		const generationCategories = configuredCategories.length ? configuredCategories : [["Purulia PSP Net (G + P)", numbers(row?.series?.purulia_psp_net || [])]];
		const primaryGeneration = generationCategories.filter(([label]) => !secondaryGeneration.includes(label));
		const secondaryGenerationValues = generationCategories.filter(([label]) => secondaryGeneration.includes(label)).flatMap(([, values]) => values);
		const deviationExtent = axisExtent([...deviation, ...secondaryGenerationValues]);
		const generationExtent = axisExtent(primaryGeneration.flatMap(([, values]) => values));
		const baseFont = Math.max(10, Number(fontSize) || 12);
		const generationColors = [
			"#0284C7",
			"#F59E0B",
			"#7C3AED",
			"#DB2777",
			"#475569",
			"#0EA5E9",
			"#84CC16"
		];
		const frequency = numbers(row?.series?.frequency || []);
		const highFrequency = row?.event_type === "high";
		const inEvent = (value) => value !== null && (highFrequency ? value > 50.05 : value < 49.9);
		const positiveShade = deviation.map((value, index) => inEvent(frequency[index]) && value !== null && value > 0 ? value : 0);
		const negativeShade = deviation.map((value, index) => inEvent(frequency[index]) && value !== null && value < 0 ? value : 0);
		const positiveLabel = highFrequency ? "Helping Grid (+Ve deviation)" : "Over Drawal (Gold Shade)";
		const negativeLabel = highFrequency ? "Under Drawal (-Ve deviation)" : "Helping Grid (Cyan Shade)";
		return {
			animation: false,
			backgroundColor: "#FFFFFF",
			title: {
				text: `${row?.plant_name || row?.name || row?.state || "State"} Deviation vs State Generation`,
				subtext: "Configured Thermal, Hydro, Renewable, Others, Total and Purulia PSP Net generation",
				left: 10,
				top: 8,
				textStyle: {
					color: "#0F172A",
					fontSize: baseFont + 3,
					fontWeight: 900
				},
				subtextStyle: {
					color: "#64748B",
					fontSize: Math.max(9, baseFont - 2),
					fontWeight: 700
				}
			},
			legend: {
				top: 62,
				type: "scroll",
				textStyle: {
					color: "#334155",
					fontSize: baseFont,
					fontWeight: 800
				}
			},
			tooltip: {
				trigger: "axis",
				axisPointer: { type: "cross" },
				valueFormatter: (value) => value == null ? "-" : `${Number(value).toFixed(1)} MW`
			},
			toolbox: {
				right: 8,
				top: 8,
				feature: { saveAsImage: {
					title: "Download image",
					pixelRatio: 2
				} }
			},
			grid: {
				left: 72,
				right: 82,
				top: 104,
				bottom: 76
			},
			dataZoom: [{ type: "inside" }, {
				type: "slider",
				height: 20,
				bottom: 20
			}],
			xAxis: {
				type: "category",
				boundaryGap: false,
				data: timestamps,
				axisLabel: {
					color: "#475569",
					fontSize: Math.max(9, baseFont - 2),
					interval: Math.max(Math.floor(timestamps.length / 8) - 1, 0),
					formatter: (value) => String(value || "").replace("T", " ").slice(5, 16)
				}
			},
			yAxis: [{
				type: "value",
				name: "Generation (MW)",
				min: -generationExtent,
				max: generationExtent,
				axisLabel: {
					color: "#0369A1",
					fontWeight: 700
				},
				nameTextStyle: {
					color: "#0369A1",
					fontWeight: 900
				},
				splitLine: { lineStyle: { color: "#E2E8F0" } }
			}, {
				type: "value",
				name: "Deviation / selected generation (MW)",
				min: -deviationExtent,
				max: deviationExtent,
				position: "right",
				axisLabel: {
					color: "#047857",
					fontWeight: 700
				},
				nameTextStyle: {
					color: "#047857",
					fontWeight: 900
				},
				splitLine: { show: false }
			}],
			series: [
				{
					name: positiveLabel,
					type: "line",
					data: positiveShade,
					yAxisIndex: 1,
					symbol: "none",
					lineStyle: { width: 0 },
					itemStyle: { color: "rgba(234,179,8,0.30)" },
					areaStyle: {
						color: "rgba(234,179,8,0.30)",
						origin: 0
					},
					emphasis: { disabled: true },
					z: 1
				},
				{
					name: negativeLabel,
					type: "line",
					data: negativeShade,
					yAxisIndex: 1,
					symbol: "none",
					lineStyle: { width: 0 },
					itemStyle: { color: "rgba(6,182,212,0.30)" },
					areaStyle: {
						color: "rgba(6,182,212,0.30)",
						origin: 0
					},
					emphasis: { disabled: true },
					z: 1
				},
				{
					name: `${row?.plant_name || row?.name || row?.state || "State"} Deviation`,
					type: "line",
					data: deviation,
					yAxisIndex: 1,
					symbol: "none",
					lineStyle: {
						color: "#059669",
						width: 3
					},
					itemStyle: { color: "#059669" },
					markLine: {
						silent: true,
						symbol: "none",
						data: [{ yAxis: 0 }],
						lineStyle: {
							color: "#94A3B8",
							type: "dashed"
						},
						label: { formatter: "0 MW" }
					}
				},
				...generationCategories.map(([label, values], index) => ({
					name: label,
					type: "line",
					data: values,
					yAxisIndex: secondaryGeneration.includes(label) ? 1 : 0,
					symbol: "none",
					connectNulls: false,
					lineStyle: {
						color: generationColors[index % generationColors.length],
						width: label.includes("Total") ? 3.3 : 2.5
					},
					itemStyle: { color: generationColors[index % generationColors.length] }
				}))
			]
		};
	}, [
		fontSize,
		row,
		secondaryGeneration
	]);
	const generationLabels = Object.entries(row?.series?.generation_categories || {}).filter(([, values]) => numbers(values).some((value) => value !== null)).map(([label]) => label);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [generationLabels.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: {
			display: "flex",
			alignItems: "center",
			flexWrap: "wrap",
			gap: 6,
			padding: "6px 10px 0",
			fontSize: 11,
			color: "#475569"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
				style: { color: "#0F172A" },
				children: "Generation axis:"
			}),
			generationLabels.map((label) => {
				const secondary = secondaryGeneration.includes(label);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setSecondaryGeneration((current) => secondary ? current.filter((item) => item !== label) : [...current, label]),
					title: `Move ${label} to the ${secondary ? "primary" : "secondary"} axis`,
					style: {
						border: `1px solid ${secondary ? "#059669" : "#93C5FD"}`,
						borderRadius: 999,
						padding: "3px 8px",
						background: secondary ? "#ECFDF5" : "#EFF6FF",
						color: secondary ? "#047857" : "#1D4ED8",
						fontWeight: 800,
						cursor: "pointer"
					},
					children: [
						label,
						" · ",
						secondary ? "Secondary" : "Primary"
					]
				}, label);
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Deviation always remains on Secondary." })
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EChartsReact, {
		ref,
		option,
		notMerge: true,
		lazyUpdate: true,
		style: {
			width: "100%",
			height
		}
	})] });
});
// src/pages/FrequencyReport/components/StatisticsCard.jsx
var num = (value, fallback = 0) => {
	const parsed = Number(value);
	return Number.isFinite(parsed) ? parsed : fallback;
};
var pct = (value) => `${num(value).toFixed(1)}%`;
var mw = (value) => `${num(value).toFixed(0)} MW`;
function StatisticsCard({ row, compact = false }) {
	const isState = row.type === "state" || row.is_state;
	const isHigh = row.event_type === "high";
	const stats = row.statistics || {};
	const freqText = isHigh ? "Freq > 50.05" : "Freq < 49.9";
	const actualSeries = Array.isArray(row.series?.actual) ? row.series.actual.map(Number).filter(Number.isFinite) : [];
	const minActual = actualSeries.length ? Math.min(...actualSeries) : null;
	const highFreqReference = num(row.cap_on_bar, 0) * .94;
	const minGenerationPct = isHigh && minActual !== null && highFreqReference > 0 ? minActual / highFreqReference * 100 : null;
	const cardStyle = {
		background: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)",
		border: "1px solid rgba(100, 116, 139, 0.2)",
		borderRadius: compact ? "10px" : "12px",
		padding: compact ? "10px" : "12px",
		color: "#F1F5F9",
		boxShadow: compact ? "0 6px 16px -10px rgba(0,0,0,0.38)" : "0 8px 22px -8px rgba(0,0,0,0.35)",
		height: "auto"
	};
	const sectionTitleStyle = {
		fontSize: compact ? "0.62rem" : "0.68rem",
		fontWeight: 800,
		textTransform: "uppercase",
		color: "#94A3B8",
		borderBottom: "1px solid rgba(100, 116, 139, 0.2)",
		paddingBottom: compact ? "4px" : "5px",
		marginBottom: compact ? "6px" : "8px",
		display: "flex",
		alignItems: "center",
		gap: "6px"
	};
	const metricBoxStyle = {
		background: "rgba(15, 23, 42, 0.5)",
		border: "1px solid rgba(100, 116, 139, 0.1)",
		borderRadius: compact ? "8px" : "9px",
		padding: compact ? "7px 8px" : "8px 10px",
		marginBottom: compact ? "6px" : "8px"
	};
	const labelStyle = {
		fontSize: compact ? "0.61rem" : "0.68rem",
		color: "#94A3B8",
		fontWeight: 600,
		marginBottom: "2px"
	};
	const valueStyle = (color) => ({
		fontSize: compact ? "0.92rem" : "1rem",
		fontWeight: 900,
		color,
		lineHeight: 1.12
	});
	const subStyle = {
		fontSize: compact ? "0.58rem" : "0.65rem",
		color: "#64748B",
		marginTop: "2px",
		fontWeight: 600
	};
	if (isState) {
		const maxValue = isHigh ? stats.max_ud : stats.max_od;
		const maxTime = isHigh ? stats.max_ud_time : stats.max_od_time;
		const maxFreq = isHigh ? stats.freq_at_max_ud : stats.freq_at_max_od;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			style: cardStyle,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: sectionTitleStyle,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { size: compact ? 12 : 13 }), "Compliance Indicators (State)"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: metricBoxStyle,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: labelStyle,
							children: isHigh ? "Max Under Drawal (UD)" : "Peak Over Drawal (OD)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: valueStyle(isHigh ? "#06B6D4" : "#F59E0B"),
							children: mw(maxValue)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: subStyle,
							children: [
								"At ",
								maxTime || "-",
								" | Freq: ",
								num(maxFreq, 50).toFixed(3),
								" Hz"
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "row g-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								...metricBoxStyle,
								marginBottom: 0
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: labelStyle,
									children: isHigh ? "Over Drawal" : "Dev > 0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: valueStyle(isHigh ? "#EAB308" : "#F59E0B"),
									children: pct(stats.od_duration_pct)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: subStyle,
									children: [freqText, " & Dev > 0"]
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								...metricBoxStyle,
								marginBottom: 0
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: labelStyle,
									children: isHigh ? "Under Drawal" : "Under Drawal"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: valueStyle(isHigh ? "#06B6D4" : "#10B981"),
									children: pct(stats.helping_duration_pct)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: subStyle,
									children: [freqText, " & Dev < 0"]
								})
							]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: {
						...subStyle,
						borderTop: "1px solid rgba(100, 116, 139, 0.1)",
						paddingTop: 7,
						marginTop: 8
					},
					children: isHigh ? "Target: reduce drawal during high frequency operation." : "Target: limit drawal to schedule during low frequency operation."
				})
			]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: cardStyle,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: sectionTitleStyle,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: compact ? 12 : 13 }), "Compliance Indicators (Generator)"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: metricBoxStyle,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: labelStyle,
						children: isHigh ? "Under Injection" : "Under Injection"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: valueStyle("#10B981"),
						children: pct(stats.under_inj_pct)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: subStyle,
						children: [freqText, " & Dev < 0"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: metricBoxStyle,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: labelStyle,
						children: isHigh ? "Over Injection" : "Helping Grid"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: valueStyle(isHigh ? "#F97316" : "#10B981"),
						children: pct(stats.helping_grid_pct)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: subStyle,
						children: [freqText, " & Dev > 0"]
					})
				]
			}),
			!isHigh && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: metricBoxStyle,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: labelStyle,
						children: "Capacity on Bar"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: valueStyle("#FBBF24"),
						children: mw(row.cap_on_bar)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: subStyle,
						children: ["Actual average: ", pct(row.avg_capacity_on_bar_pct)]
					})
				]
			}),
			isHigh && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: metricBoxStyle,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: labelStyle,
						children: "Minimum Generation % Achieved"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: valueStyle(minGenerationPct !== null && minGenerationPct < 100 ? "#F97316" : "#10B981"),
						children: minGenerationPct !== null ? pct(minGenerationPct) : "-"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: subStyle,
						children: "Min generation / (94% x capacity on bar)"
					})
				]
			})
		]
	});
}
// src/pages/FrequencyReport/components/StateComplianceTable.jsx
/**
* StateComplianceTable.jsx
* Interactive table for state compliance with accordion rows.
*/
var fmt$1 = (v, dec = 0) => !Number.isFinite(Number(v)) ? "-" : v === null || v === void 0 ? "—" : Number(v).toFixed(dec);
function StateComplianceTable({ rows, expandedRowIds, onToggleExpand, onExpandAll, onCollapseAll, onUpdateRowField, showSchAct, onEditRawData, chartFontSize = 12 }) {
	if (rows.length === 0) return null;
	const totalMsgCount = rows.reduce((sum, row) => {
		return sum + (Number.isFinite(Number(row.crms_message_count)) ? Number(row.crms_message_count) : Array.isArray(row.crms_messages) ? row.crms_messages.length : 0);
	}, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionAccordion, {
		title: "State Drawal Compliance Details",
		subtitle: "State drawal schedules and compliance statistics (Click a state to view plot)",
		count: rows.length,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			style: {
				display: "flex",
				gap: "8px",
				alignItems: "center"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onExpandAll,
				style: {
					border: "1px solid rgba(255,255,255,0.25)",
					borderRadius: "6px",
					padding: "4px 9px",
					background: "rgba(255,255,255,0.14)",
					color: "#FFFFFF",
					fontSize: "0.72rem",
					fontWeight: 800,
					cursor: "pointer"
				},
				children: "Open all"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onCollapseAll,
				style: {
					border: "1px solid rgba(255,255,255,0.25)",
					borderRadius: "6px",
					padding: "4px 9px",
					background: "rgba(255,255,255,0.08)",
					color: "#FFFFFF",
					fontSize: "0.72rem",
					fontWeight: 800,
					cursor: "pointer"
				},
				children: "Close all"
			})]
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			style: {
				overflowX: "auto",
				borderRadius: "14px",
				border: "1px solid rgba(184, 228, 211, 0.72)",
				boxShadow: "0 8px 22px rgba(3, 98, 76, 0.055)",
				marginBottom: "16px",
				background: "linear-gradient(180deg, #E8F5F1 0%, #FFFFFF 56px)"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				style: {
					borderCollapse: "collapse",
					width: "100%",
					tableLayout: "fixed",
					minWidth: "980px"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("colgroup", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "180px" } }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "110px" } }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "110px" } }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "110px" } }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "120px" } }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "130px" } }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "150px" } }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "90px" } }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "200px" } })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						style: {
							background: "#0F172A",
							borderBottom: "2px solid #1E293B"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "12px 10px",
									fontSize: "0.72rem",
									color: "#94A3B8",
									fontWeight: 700,
									textAlign: "left"
								},
								children: "State Name"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "12px 10px",
									fontSize: "0.72rem",
									color: "#94A3B8",
									fontWeight: 700,
									textAlign: "center"
								},
								children: "Sch.Source"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "12px 10px",
									fontSize: "0.72rem",
									color: "#94A3B8",
									fontWeight: 700,
									textAlign: "right"
								},
								children: "Sched (MW)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "12px 10px",
									fontSize: "0.72rem",
									color: "#94A3B8",
									fontWeight: 700,
									textAlign: "right"
								},
								children: "Actual (MW)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "12px 10px",
									fontSize: "0.72rem",
									color: "#94A3B8",
									fontWeight: 700,
									textAlign: "right"
								},
								children: "Deviation (MW)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "12px 10px",
									fontSize: "0.72rem",
									color: "#94A3B8",
									fontWeight: 700,
									textAlign: "center"
								},
								children: "Max OD/UD (MW)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "12px 10px",
									fontSize: "0.72rem",
									color: "#94A3B8",
									fontWeight: 700,
									textAlign: "center"
								},
								children: "Max Time / Freq"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "12px 10px",
									fontSize: "0.72rem",
									color: "#94A3B8",
									fontWeight: 700,
									textAlign: "center"
								},
								children: "Msg Count"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								style: {
									padding: "12px 10px",
									fontSize: "0.72rem",
									color: "#94A3B8",
									fontWeight: 700,
									textAlign: "left"
								},
								children: "Reason / Comments"
							})
						]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [rows.map((row, ri) => {
						const hasActual = row.actual !== null && row.actual !== void 0;
						const hasDeviation = row.deviation !== null && row.deviation !== void 0;
						const devPos = hasDeviation && row.deviation >= 0;
						const isExpanded = expandedRowIds.includes(row.plant_id);
						const stats = row.statistics || {};
						const isHigh = row.event_type === "high";
						const maxStateDev = isHigh ? stats.max_ud : stats.max_od;
						const maxStateTime = isHigh ? stats.max_ud_time : stats.max_od_time;
						const maxStateFreq = isHigh ? stats.freq_at_max_ud : stats.freq_at_max_od;
						const msgCount = Number.isFinite(Number(row.crms_message_count)) ? Number(row.crms_message_count) : Array.isArray(row.crms_messages) ? row.crms_messages.length : 0;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							style: {
								background: ri % 2 === 0 ? "#FFFFFF" : "#F8FAFC",
								transition: "background 0.15s ease",
								cursor: "pointer",
								borderBottom: "1px solid #E2E8F0"
							},
							onClick: () => onToggleExpand(row.plant_id),
							onMouseEnter: (e) => {
								e.currentTarget.style.background = "rgba(52, 211, 153, 0.05)";
							},
							onMouseLeave: (e) => {
								e.currentTarget.style.background = ri % 2 === 0 ? "#FFFFFF" : "#F8FAFC";
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										padding: "10px 10px",
										fontSize: "0.76rem",
										fontWeight: 700,
										color: "#0F172A"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											display: "flex",
											alignItems: "center",
											gap: "6px"
										},
										children: [isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, {
											size: 14,
											className: "text-secondary"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
											size: 14,
											className: "text-secondary"
										}), row.plant_name]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										padding: "6px 10px",
										textAlign: "center"
									},
									onClick: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: row.sched_src || "RTG",
										onChange: (e) => onUpdateRowField(row.plant_id, "sched_src", e.target.value),
										style: {
											fontSize: "0.72rem",
											border: "1px solid #CBD5E1",
											borderRadius: "6px",
											padding: "2px 6px",
											background: "#FFFFFF",
											color: "#1E293B",
											fontWeight: "600"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "RTG",
												children: "RTG"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "WBES",
												children: "WBES"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "Manual",
												children: "Manual"
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										padding: "6px 10px",
										textAlign: "right"
									},
									onClick: (e) => e.stopPropagation(),
									children: row.sched_src === "Manual" && row.schedule !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										value: row.schedule ?? 0,
										onChange: (e) => onUpdateRowField(row.plant_id, "schedule", parseFloat(e.target.value) || 0),
										style: {
											width: "75px",
											fontSize: "0.72rem",
											border: "1px solid #CBD5E1",
											borderRadius: "6px",
											padding: "2px 6px",
											textAlign: "right"
										}
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: {
											fontSize: "0.75rem",
											color: row.schedule !== null ? "#3B82F6" : "#94A3B8",
											fontWeight: row.schedule !== null ? 700 : 400
										},
										children: fmt$1(row.schedule)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										padding: "10px 10px",
										textAlign: "right",
										fontSize: "0.75rem",
										color: hasActual ? "#0F172A" : "#94A3B8",
										fontWeight: hasActual ? 700 : 400
									},
									children: hasActual ? fmt$1(row.actual) : "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										padding: "10px 10px",
										textAlign: "right",
										fontSize: "0.75rem",
										fontWeight: 700,
										color: hasDeviation ? devPos ? "#10B981" : "#EF4444" : "#94A3B8"
									},
									children: hasDeviation ? (devPos ? "+" : "") + fmt$1(row.deviation) : "—"
								}),
								false,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										padding: "10px 10px",
										fontSize: "0.74rem",
										fontWeight: 700,
										color: "#B91C1C",
										textAlign: "center"
									},
									children: maxStateDev !== void 0 && maxStateDev !== null ? fmt$1(maxStateDev) : "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										padding: "10px 10px",
										fontSize: "0.68rem",
										color: "#475569",
										textAlign: "center",
										fontWeight: "500"
									},
									children: maxStateTime ? `${maxStateTime} | ${fmt$1(maxStateFreq, 3)} Hz` : "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										padding: "10px 10px",
										fontSize: "0.74rem",
										color: msgCount > 0 ? "#03624C" : "#94A3B8",
										textAlign: "center",
										fontWeight: 800
									},
									children: msgCount
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: { padding: "6px 10px" },
									onClick: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: row.reason || "",
										onChange: (e) => onUpdateRowField(row.plant_id, "reason", e.target.value),
										placeholder: "Specify deviation reason...",
										style: {
											border: "1px solid transparent",
											background: "transparent",
											outline: "none",
											fontSize: "0.74rem",
											color: "#475569",
											width: "100%",
											borderRadius: "4px",
											padding: "2px 4px"
										},
										onFocus: (e) => {
											e.target.style.border = "1px solid #CBD5E1";
											e.target.style.background = "#FFFFFF";
										},
										onBlur: (e) => {
											e.target.style.border = "1px solid transparent";
											e.target.style.background = "transparent";
										}
									})
								})
							]
						}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
							style: { background: "#F8FAFC" },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								colSpan: "9",
								style: {
									padding: "8px 10px 12px",
									borderBottom: "1px solid #E2E8F0"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										display: "none",
										justifyContent: "flex-end",
										marginBottom: "8px"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: (e) => {
											e.stopPropagation();
											onEditRawData(row);
										},
										style: {
											display: "flex",
											alignItems: "center",
											gap: "6px",
											background: "linear-gradient(135deg, #022726 0%, #03624C 100%)",
											color: "#FFFFFF",
											border: "none",
											borderRadius: "6px",
											padding: "5px 12px",
											fontSize: "0.74rem",
											fontWeight: 700,
											cursor: "pointer",
											boxShadow: "0 2px 4px rgba(3,98,76,0.2)",
											transition: "all 0.15s ease"
										},
										onMouseEnter: (e) => {
											e.currentTarget.style.background = "#024c3b";
										},
										onMouseLeave: (e) => {
											e.currentTarget.style.background = "#03624C";
										},
										children: "⚙️ Edit Raw Database Data"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										display: "grid",
										gridTemplateColumns: "minmax(0, 1fr) 224px",
										gap: "10px",
										alignItems: "stretch"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											minWidth: 0,
											background: "#FFFFFF",
											border: "1px solid #E2E8F0",
											borderRadius: "10px",
											padding: "4px 6px 0",
											boxShadow: "0 8px 20px -18px rgba(15,23,42,0.45)"
										},
										children: [row.series?.timestamps?.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComplianceChart, {
											row,
											showSchAct,
											height: 640,
											compact: true,
											fontSize: chartFontSize,
											showDownloadButton: true,
											downloadFilename: `${row.plant_name || row.name || "state"}_frequency_deviation`
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											style: {
												height: "300px",
												background: "#E2E8F0",
												borderRadius: "14px",
												display: "flex",
												alignItems: "center",
												justifyContent: "center",
												color: "#64748B",
												fontStyle: "italic",
												fontSize: "0.8rem"
											},
											children: "No time series data available. Please verify the SCADA file upload."
										}), (row.series?.purulia_psp_net || []).some((value) => value !== null && value !== void 0 && value !== "") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											style: {
												marginTop: 10,
												borderTop: "1px solid #D7E7E2",
												paddingTop: 8
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GenerationDeviationChart, {
												row,
												height: 440,
												fontSize: chartFontSize
											})
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											width: "224px",
											display: "flex",
											flexDirection: "column",
											gap: "8px"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: (e) => {
													e.stopPropagation();
													onEditRawData(row);
												},
												style: {
													display: "flex",
													alignItems: "center",
													justifyContent: "center",
													gap: "5px",
													background: "linear-gradient(135deg, #022726 0%, #03624C 100%)",
													color: "#FFFFFF",
													border: "none",
													borderRadius: "7px",
													padding: "6px 9px",
													fontSize: "0.68rem",
													fontWeight: 800,
													cursor: "pointer",
													boxShadow: "0 2px 4px rgba(3,98,76,0.16)",
													transition: "all 0.15s ease"
												},
												onMouseEnter: (e) => {
													e.currentTarget.style.background = "#024c3b";
												},
												onMouseLeave: (e) => {
													e.currentTarget.style.background = "#03624C";
												},
												children: "Edit Raw Data"
											}),
											row.schedule !== null && row.deviation !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatisticsCard, {
												row,
												compact: true
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												onClick: (e) => e.stopPropagation(),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													style: {
														display: "block",
														marginBottom: 4,
														fontSize: "0.68rem",
														fontWeight: 900,
														color: "#334155"
													},
													children: "Chart note"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													value: row.chart_note || "",
													onChange: (e) => onUpdateRowField(row.plant_id, "chart_note", e.target.value),
													placeholder: "Add chart-specific note for PDF/Word...",
													rows: 5,
													style: {
														width: "100%",
														minHeight: 96,
														resize: "vertical",
														border: "1px solid #BFD3F8",
														borderRadius: 8,
														padding: "7px 8px",
														fontSize: "0.7rem",
														fontFamily: "inherit",
														color: "#1E293B",
														background: "#FFFFFF",
														outline: "none"
													}
												})]
											})
										]
									})]
								})]
							})
						})] }, row.plant_id);
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						style: {
							background: "#EFF6FF",
							borderTop: "2px solid #BFDBFE"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: "7",
								style: {
									padding: "10px",
									textAlign: "right",
									fontSize: "0.74rem",
									fontWeight: 900,
									color: "#0F172A"
								},
								children: "Total CRMS Messages"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								style: {
									padding: "10px",
									textAlign: "center",
									fontSize: "0.76rem",
									fontWeight: 900,
									color: totalMsgCount > 0 ? "#03624C" : "#94A3B8"
								},
								children: totalMsgCount
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {})
						]
					})] })
				]
			})
		})
	});
}
// src/pages/FrequencyReport/components/CapacityFrequencyChart.jsx
function fmtTick(ts) {
	if (!ts) return "";
	try {
		const [, time] = ts.split(" ");
		const [hh, mm] = time.split(":");
		return `${hh}:${mm}`;
	} catch {
		return ts;
	}
}
var clean = (values = []) => values.map((v) => v !== null && v !== void 0 && !Number.isNaN(Number(v)) ? Number(v) : null);
var downloadUrl = (url, filename) => {
	if (!url) return;
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	document.body.appendChild(link);
	link.click();
	link.remove();
};
var safeFileName = (value) => String(value || "chart").replace(/[^\w.-]+/g, "_").replace(/^_+|_+$/g, "") || "chart";
var CapacityFrequencyChart = (0, import_react.forwardRef)(function CapacityFrequencyChart({ row, height = 360, compact = false, fontSize = 12, showDownloadButton = false, downloadFilename }, ref) {
	const eRef = (0, import_react.useRef)(null);
	(0, import_react.useImperativeHandle)(ref, () => ({ getDataURL: (opts = {}) => {
		const inst = eRef.current?.getEchartsInstance();
		if (!inst) return null;
		return inst.getDataURL({
			type: "png",
			pixelRatio: 2,
			backgroundColor: "#FFFFFF",
			...opts
		});
	} }));
	const timestamps = row.series?.timestamps || [];
	const actuals = (0, import_react.useMemo)(() => clean(row.series?.actual || []), [row.series?.actual]);
	const schedules = (0, import_react.useMemo)(() => clean(row.series?.schedule || []), [row.series?.schedule]);
	const isState = row.type === "state" || row.is_state;
	const capOnBar = Number(row.cap_on_bar || 0);
	const hasSchedule = schedules.some((v) => v !== null && Number.isFinite(Number(v)));
	const isLowFrequency = (row.event_type || "low") !== "high";
	const highFreqReference = capOnBar * .94;
	const modeLabel = isLowFrequency ? "Low Frequency" : "High Frequency";
	const minActual = (0, import_react.useMemo)(() => {
		const nums = actuals.filter((v) => v !== null && Number.isFinite(Number(v)));
		return nums.length ? Math.min(...nums) : null;
	}, [actuals]);
	const minGenerationPct = !isLowFrequency && minActual !== null && highFreqReference > 0 ? minActual / highFreqReference * 100 : null;
	const hasMinGenerationNote = !isState && !isLowFrequency && minActual !== null;
	const minGenerationSubtext = hasMinGenerationNote ? `Min Gen: ${minActual.toFixed(0)} MW | 94% Cap on Bar: ${highFreqReference ? highFreqReference.toFixed(0) : "-"} MW | Min Gen %: ${minGenerationPct !== null ? minGenerationPct.toFixed(1) : "-"}%` : "";
	const maxMw = Math.max(...actuals.filter((v) => v !== null), ...schedules.filter((v) => v !== null), !isLowFrequency ? 0 : capOnBar, hasMinGenerationNote ? highFreqReference : 0, 1);
	const yMax = maxMw < 1e3 ? Math.ceil(maxMw / 100) * 100 : Math.ceil(maxMw / 500) * 500;
	const option = (0, import_react.useMemo)(() => {
		const baseFont = Math.max(8, Number(fontSize) || 12);
		const titleFont = baseFont + (compact ? 2 : 3);
		const smallFont = Math.max(8, baseFont - 2);
		const titleTop = compact ? 8 : 10;
		const legendTop = titleTop + titleFont + (hasMinGenerationNote ? smallFont * 1.35 + 18 : 16);
		const gridTop = legendTop + (baseFont + 18) + 18;
		const gridBottom = compact ? Math.max(70, baseFont * 3.6) : Math.max(90, baseFont * 4.2);
		const zoomHeight = compact ? Math.max(16, baseFont) : Math.max(20, baseFont + 2);
		const series = [
			{
				name: isState ? "Actual Drawal (MW)" : "Actual Generation (MW)",
				type: "line",
				data: actuals,
				symbol: "none",
				itemStyle: { color: "#047857" },
				lineStyle: {
					color: "#047857",
					width: compact ? 3.2 : 3.6
				},
				areaStyle: { color: "rgba(4,120,87,0.14)" },
				yAxisIndex: 0,
				z: 4
			},
			...hasSchedule ? [{
				name: "Schedule (MW)",
				type: "line",
				data: schedules,
				symbol: "none",
				itemStyle: { color: "#4F46E5" },
				lineStyle: {
					color: "#4F46E5",
					width: compact ? 2.8 : 3.2,
					type: "dashed"
				},
				yAxisIndex: 0,
				z: 3
			}] : [],
			...!isState && isLowFrequency ? [{
				name: "Capacity on Bar (MW)",
				type: "line",
				data: timestamps.map(() => capOnBar || null),
				symbol: "none",
				itemStyle: { color: "#0F172A" },
				lineStyle: {
					color: "#0F172A",
					width: compact ? 2.3 : 2.6,
					type: "dotted"
				},
				yAxisIndex: 0,
				z: 2
			}] : []
		];
		return {
			backgroundColor: "#FFFFFF",
			textStyle: {
				fontFamily: "Inter, sans-serif",
				fontWeight: 700
			},
			animation: false,
			title: {
				text: `${row.plant_name}: ${modeLabel} ${isState ? "Drawal vs Schedule" : isLowFrequency ? "Generation vs Capacity on Bar" : "Generation vs Schedule"}`,
				subtext: minGenerationSubtext,
				left: 10,
				top: titleTop,
				textStyle: {
					fontSize: titleFont,
					fontWeight: 900,
					color: "#0F172A"
				},
				subtextStyle: {
					fontSize: smallFont,
					fontWeight: 800,
					color: "#B45309",
					lineHeight: smallFont + 5
				}
			},
			tooltip: {
				trigger: "axis",
				backgroundColor: "rgba(255,255,255,0.98)",
				borderColor: "#CBD5E1",
				borderWidth: 1,
				textStyle: {
					color: "#0F172A",
					fontSize: baseFont,
					fontWeight: 700
				}
			},
			legend: {
				type: "scroll",
				top: legendTop,
				left: 12,
				right: 12,
				textStyle: {
					color: "#1F2937",
					fontSize: baseFont,
					fontWeight: 800
				},
				icon: "roundRect",
				itemWidth: Math.max(compact ? 18 : 20, baseFont + 2),
				itemHeight: Math.max(8, baseFont - 6),
				pageIconSize: Math.max(10, smallFont),
				pageTextStyle: {
					color: "#64748B",
					fontSize: smallFont
				},
				data: series.map((item) => item.name)
			},
			grid: {
				top: gridTop,
				right: Math.max(34, baseFont * 2.1),
				bottom: gridBottom,
				left: Math.max(68, baseFont * 3.8)
			},
			dataZoom: [{
				type: "inside",
				filterMode: "none"
			}, {
				type: "slider",
				height: zoomHeight,
				bottom: compact ? 18 : 24,
				textStyle: {
					color: "#64748B",
					fontSize: smallFont
				},
				fillerColor: "rgba(37,99,235,0.08)",
				borderColor: "#CBD5E1"
			}],
			xAxis: {
				type: "category",
				data: timestamps,
				boundaryGap: false,
				axisLabel: {
					formatter: fmtTick,
					color: "#334155",
					fontSize: smallFont,
					fontWeight: 700,
					rotate: 0,
					margin: compact ? 12 : 16,
					interval: Math.max(Math.floor(timestamps.length / 8) - 1, 0)
				},
				axisLine: { lineStyle: {
					color: "#94A3B8",
					width: 1.4
				} }
			},
			yAxis: {
				type: "value",
				name: "MW",
				min: 0,
				max: yMax,
				nameTextStyle: {
					color: "#0F172A",
					fontWeight: 900,
					fontSize: baseFont,
					padding: [
						0,
						0,
						6,
						0
					]
				},
				axisLabel: {
					color: "#334155",
					fontSize: smallFont,
					fontWeight: 700,
					formatter: (v) => v.toFixed(0),
					margin: 10
				},
				splitLine: { lineStyle: {
					color: "#D7E1EA",
					width: 1.1
				} }
			},
			series
		};
	}, [
		actuals,
		capOnBar,
		hasMinGenerationNote,
		hasSchedule,
		isLowFrequency,
		compact,
		minGenerationSubtext,
		modeLabel,
		row.plant_name,
		schedules,
		timestamps,
		yMax,
		isState,
		fontSize
	]);
	const handleDownload = (event) => {
		event?.stopPropagation();
		downloadUrl((eRef.current?.getEchartsInstance())?.getDataURL({
			type: "png",
			pixelRatio: 2,
			backgroundColor: "#FFFFFF"
		}), `${safeFileName(downloadFilename || `${row.plant_name || row.name || "schedule_actual"}_schedule_actual`)}.png`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: { position: "relative" },
		children: [showDownloadButton && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: handleDownload,
			title: "Download chart",
			style: {
				position: "absolute",
				top: 6,
				right: 8,
				zIndex: 5,
				width: 30,
				height: 30,
				display: "inline-flex",
				alignItems: "center",
				justifyContent: "center",
				border: "1px solid #BFD3F8",
				borderRadius: 6,
				background: "#FFFFFF",
				color: "#03624C",
				cursor: "pointer",
				boxShadow: "0 4px 12px rgba(15,111,219,0.12)"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EChartsReact, {
			ref: eRef,
			option,
			style: {
				height,
				width: "100%"
			},
			opts: { renderer: "canvas" },
			notMerge: true
		})]
	});
});
// src/pages/FrequencyReport/components/GeneratorComplianceTable.jsx
/**
* GeneratorComplianceTable.jsx
* Unit-wise scheduling compliance details grouped by state.
*/
var fmt = (v, dec = 0) => !Number.isFinite(Number(v)) ? "-" : v === null || v === void 0 ? "—" : Number(v).toFixed(dec);
var generatorCategory = (row = {}) => {
	const type = String(row.type || "").toUpperCase();
	const state = String(row.state || row.state_name || "").toUpperCase();
	if (type === "ISGS") return "ISGS";
	if (type === "IPP") return "IPP";
	if (type === "STATE" || type === "STATE_IPP") return `State Generator (${state || "STATE"})`;
	return "IPP";
};
var categoryRank = (label = "") => {
	if (label === "ISGS") return 1;
	if (label === "IPP") return 2;
	if (label.startsWith("State Generator")) return 3;
	return 4;
};
function GeneratorComplianceTable({ rows, expandedRowIds, onToggleExpand, onExpandAll, onCollapseAll, onUpdateRowField, genDesc, onUpdateGenDesc, showSchAct, onEditRawData, chartFontSize = 12 }) {
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [fuelFilter, setFuelFilter] = (0, import_react.useState)("ALL_FUELS");
	const [stateFilter, setStateFilter] = (0, import_react.useState)("ALL_STATES");
	const fuelOptions = (0, import_react.useMemo)(() => {
		const fuels = /* @__PURE__ */ new Set();
		rows.forEach((r) => {
			if (r.fuel) fuels.add(r.fuel);
		});
		return ["ALL_FUELS", ...Array.from(fuels).sort()];
	}, [rows]);
	const stateOptions = (0, import_react.useMemo)(() => {
		const states = /* @__PURE__ */ new Set();
		rows.forEach((r) => {
			const state = r.state || r.state_name;
			if (state) states.add(String(state).toUpperCase());
		});
		return ["ALL_STATES", ...Array.from(states).sort()];
	}, [rows]);
	const filteredRows = (0, import_react.useMemo)(() => {
		return rows.filter((r) => {
			const matchesSearch = !searchQuery || r.plant_name && r.plant_name.toLowerCase().includes(searchQuery.toLowerCase());
			const matchesFuel = fuelFilter === "ALL_FUELS" || r.fuel === fuelFilter;
			const matchesState = stateFilter === "ALL_STATES" || (r.state || r.state_name) && String(r.state || r.state_name).toUpperCase() === stateFilter;
			return matchesSearch && matchesFuel && matchesState;
		});
	}, [
		rows,
		searchQuery,
		fuelFilter,
		stateFilter
	]);
	const generatorGroupList = (0, import_react.useMemo)(() => {
		return Array.from(new Set(filteredRows.map(generatorCategory))).sort((a, b) => categoryRank(a) - categoryRank(b) || a.localeCompare(b));
	}, [filteredRows]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionAccordion, {
		title: "Generator Compliance Details",
		subtitle: "Unit-wise scheduling compliance details sorted by ISGS, IPP and State Generator group",
		count: filteredRows.length,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			style: {
				display: "flex",
				gap: "8px",
				alignItems: "center"
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onExpandAll,
					style: {
						border: "1px solid rgba(255,255,255,0.25)",
						borderRadius: "6px",
						padding: "4px 9px",
						background: "rgba(255,255,255,0.14)",
						color: "#FFFFFF",
						fontSize: "0.72rem",
						fontWeight: 800,
						cursor: "pointer"
					},
					children: "Open all"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onCollapseAll,
					style: {
						border: "1px solid rgba(255,255,255,0.25)",
						borderRadius: "6px",
						padding: "4px 9px",
						background: "rgba(255,255,255,0.08)",
						color: "#FFFFFF",
						fontSize: "0.72rem",
						fontWeight: 800,
						cursor: "pointer"
					},
					children: "Close all"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						position: "relative",
						width: "180px"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						style: {
							position: "absolute",
							left: "8px",
							top: "50%",
							transform: "translateY(-50%)",
							display: "flex",
							alignItems: "center",
							color: "rgba(255,255,255,0.6)"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 13 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						placeholder: "Search plant...",
						value: searchQuery,
						onChange: (e) => setSearchQuery(e.target.value),
						style: {
							width: "100%",
							background: "rgba(255, 255, 255, 0.15)",
							border: "1px solid rgba(255, 255, 255, 0.2)",
							borderRadius: "6px",
							padding: "4px 10px 4px 28px",
							fontSize: "0.75rem",
							color: "#FFFFFF",
							outline: "none"
						}
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					value: fuelFilter,
					onChange: (e) => setFuelFilter(e.target.value),
					style: {
						border: "1px solid rgba(255, 255, 255, 0.2)",
						borderRadius: "6px",
						padding: "4px 8px",
						fontSize: "0.72rem",
						color: "#FFFFFF",
						background: "rgba(255, 255, 255, 0.15)",
						height: "28px",
						cursor: "pointer",
						outline: "none"
					},
					children: fuelOptions.map((fuel) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: fuel,
						style: { color: "#1E293B" },
						children: fuel === "ALL_FUELS" ? "All Fuels" : fuel
					}, fuel))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					value: stateFilter,
					onChange: (e) => setStateFilter(e.target.value),
					style: {
						border: "1px solid rgba(255, 255, 255, 0.2)",
						borderRadius: "6px",
						padding: "4px 8px",
						fontSize: "0.72rem",
						color: "#FFFFFF",
						background: "rgba(255, 255, 255, 0.15)",
						height: "28px",
						cursor: "pointer",
						outline: "none"
					},
					children: stateOptions.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: st,
						style: { color: "#1E293B" },
						children: st === "ALL_STATES" ? "All States" : st
					}, st))
				})
			]
		}),
		children: [filteredRows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			style: {
				borderRadius: "14px",
				border: "1px solid rgba(175, 196, 234, 0.72)",
				background: "linear-gradient(180deg, #E8F5F1 0%, #FFFFFF 56px)",
				boxShadow: "0 8px 22px rgba(15, 111, 219, 0.055)",
				padding: "40px",
				textAlign: "center",
				color: "#94A3B8",
				fontStyle: "italic",
				fontSize: "0.82rem"
			},
			children: "No generators match the selected filters or no data loaded."
		}) : generatorGroupList.map((groupLabel) => {
			const statePlants = filteredRows.filter((p) => generatorCategory(p) === groupLabel).sort((a, b) => String(a.state || a.state_name || "").localeCompare(String(b.state || b.state_name || "")) || String(a.plant_name || "").localeCompare(String(b.plant_name || "")));
			const groupMsgCount = statePlants.reduce((sum, row) => {
				return sum + (Number.isFinite(Number(row.crms_message_count)) ? Number(row.crms_message_count) : Array.isArray(row.crms_messages) ? row.crms_messages.length : 0);
			}, 0);
			if (statePlants.length === 0) return null;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: { marginBottom: "20px" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
					style: {
						fontSize: "0.82rem",
						fontWeight: 800,
						color: "#03624C",
						marginBottom: "8px",
						display: "flex",
						alignItems: "center",
						gap: "6px",
						letterSpacing: "0.02em"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: {
							width: "6px",
							height: "6px",
							borderRadius: "50%",
							background: "#10B981"
						} }),
						groupLabel.toUpperCase(),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							style: {
								fontSize: "0.7rem",
								color: "#64748B",
								fontWeight: 500
							},
							children: [
								"(",
								statePlants.length,
								" plants, ",
								groupMsgCount,
								" messages)"
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: {
						overflowX: "auto",
						borderRadius: "14px",
						border: "1px solid rgba(175, 196, 234, 0.72)",
						boxShadow: "0 8px 22px rgba(15, 111, 219, 0.055)",
						background: "linear-gradient(180deg, #E8F5F1 0%, #FFFFFF 56px)"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						style: {
							borderCollapse: "collapse",
							width: "100%",
							tableLayout: "fixed",
							minWidth: "1200px"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("colgroup", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "180px" } }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "90px" } }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "80px" } }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "100px" } }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "100px" } }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "90px" } }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "90px" } }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "90px" } }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "90px" } }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "90px" } }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "80px" } }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "90px" } }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: "200px" } })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								style: {
									background: "#022726",
									borderBottom: "2px solid #053b39"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: {
											padding: "10px 8px",
											fontSize: "0.7rem",
											color: "#94A3B8",
											fontWeight: 700,
											textAlign: "left"
										},
										children: "Plant Name"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: {
											padding: "10px 8px",
											fontSize: "0.7rem",
											color: "#94A3B8",
											fontWeight: 700,
											textAlign: "left"
										},
										children: "State"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: {
											padding: "10px 8px",
											fontSize: "0.7rem",
											color: "#94A3B8",
											fontWeight: 700,
											textAlign: "left"
										},
										children: "Fuel"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: {
											padding: "10px 8px",
											fontSize: "0.7rem",
											color: "#94A3B8",
											fontWeight: 700,
											textAlign: "center"
										},
										children: "Sch.Source"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: {
											padding: "10px 8px",
											fontSize: "0.7rem",
											color: "#94A3B8",
											fontWeight: 700,
											textAlign: "center"
										},
										children: "DC Source"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: {
											padding: "10px 8px",
											fontSize: "0.7rem",
											color: "#94A3B8",
											fontWeight: 700,
											textAlign: "right"
										},
										children: "Cap (MW)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: {
											padding: "10px 8px",
											fontSize: "0.7rem",
											color: "#94A3B8",
											fontWeight: 700,
											textAlign: "right"
										},
										children: "DC (MW)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: {
											padding: "10px 8px",
											fontSize: "0.7rem",
											color: "#94A3B8",
											fontWeight: 700,
											textAlign: "right"
										},
										children: "Sched (MW)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: {
											padding: "10px 8px",
											fontSize: "0.7rem",
											color: "#94A3B8",
											fontWeight: 700,
											textAlign: "right"
										},
										children: "Actual (MW)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: {
											padding: "10px 8px",
											fontSize: "0.7rem",
											color: "#94A3B8",
											fontWeight: 700,
											textAlign: "right"
										},
										children: "Deviation"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: {
											padding: "10px 8px",
											fontSize: "0.7rem",
											color: "#94A3B8",
											fontWeight: 700,
											textAlign: "right"
										},
										children: "% DC"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: {
											padding: "10px 8px",
											fontSize: "0.7rem",
											color: "#94A3B8",
											fontWeight: 700,
											textAlign: "center"
										},
										children: "Msg Count"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: {
											padding: "10px 8px",
											fontSize: "0.7rem",
											color: "#94A3B8",
											fontWeight: 700,
											textAlign: "left"
										},
										children: "Reason / Comments"
									})
								]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [statePlants.map((row, ri) => {
								const hasActual = row.actual !== null && row.actual !== void 0;
								const hasDeviation = row.deviation !== null && row.deviation !== void 0;
								const devPos = hasDeviation && row.deviation >= 0;
								const pctDC = hasActual && row.pct_dc !== null && row.pct_dc !== void 0;
								const isExpanded = expandedRowIds.includes(row.plant_id);
								const msgCount = Number.isFinite(Number(row.crms_message_count)) ? Number(row.crms_message_count) : Array.isArray(row.crms_messages) ? row.crms_messages.length : 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									style: {
										background: ri % 2 === 0 ? "#FFFFFF" : "#F8FAFC",
										transition: "background 0.15s ease",
										cursor: "pointer",
										borderBottom: "1px solid #E2E8F0"
									},
									onClick: () => onToggleExpand(row.plant_id),
									onMouseEnter: (e) => {
										e.currentTarget.style.background = "rgba(52, 211, 153, 0.05)";
									},
									onMouseLeave: (e) => {
										e.currentTarget.style.background = ri % 2 === 0 ? "#FFFFFF" : "#F8FAFC";
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											style: {
												padding: "8px 8px",
												fontSize: "0.74rem",
												fontWeight: 700,
												color: "#0F172A"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: {
													display: "flex",
													alignItems: "center",
													gap: "4px"
												},
												children: [isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, {
													size: 13,
													className: "text-secondary"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
													size: 13,
													className: "text-secondary"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.plant_name })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: {
													marginLeft: 18,
													marginTop: 2,
													color: "#64748B",
													fontSize: "0.62rem",
													fontWeight: 800
												},
												children: [
													"(",
													String(row.type || "IPP").toUpperCase(),
													row.state ? ` | ${String(row.state).toUpperCase()}` : "",
													")"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: {
												padding: "8px 8px",
												fontSize: "0.71rem",
												color: "#475569",
												fontWeight: "500"
											},
											children: row.state
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: { padding: "8px 8px" },
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												style: {
													background: "rgba(245,158,11,0.12)",
													color: "#D97706",
													borderRadius: "5px",
													padding: "1px 5px",
													fontSize: "0.62rem",
													fontWeight: 800,
													textTransform: "uppercase"
												},
												children: row.fuel || "—"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: {
												padding: "3px 8px",
												textAlign: "center"
											},
											onClick: (e) => e.stopPropagation(),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: row.sched_src || "RTG",
												onChange: (e) => onUpdateRowField(row.plant_id, "sched_src", e.target.value),
												style: {
													fontSize: "0.7rem",
													border: "1px solid #CBD5E1",
													borderRadius: "4px",
													padding: "1px 4px",
													background: "#FFFFFF",
													color: "#1E293B",
													fontWeight: "600"
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "RTG",
														children: "RTG"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "WBES",
														children: "WBES"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "Manual",
														children: "Manual"
													})
												]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: {
												padding: "3px 8px",
												textAlign: "center"
											},
											onClick: (e) => e.stopPropagation(),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: row.dc_src || "RTG",
												onChange: (e) => onUpdateRowField(row.plant_id, "dc_src", e.target.value),
												style: {
													fontSize: "0.7rem",
													border: "1px solid #CBD5E1",
													borderRadius: "4px",
													padding: "1px 4px",
													background: "#FFFFFF",
													color: "#1E293B",
													fontWeight: "600"
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "RTG",
														children: "RTG"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "WBES",
														children: "WBES"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "Manual",
														children: "Manual"
													})
												]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: {
												padding: "8px 8px",
												textAlign: "right",
												fontSize: "0.73rem",
												color: "#334155",
												fontWeight: 600
											},
											children: fmt(row.capacity, 0)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: {
												padding: "3px 8px",
												textAlign: "right"
											},
											onClick: (e) => e.stopPropagation(),
											children: row.dc_src === "Manual" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												value: row.dc ?? 0,
												onChange: (e) => onUpdateRowField(row.plant_id, "dc", parseFloat(e.target.value) || 0),
												style: {
													width: "60px",
													fontSize: "0.7rem",
													border: "1px solid #CBD5E1",
													borderRadius: "4px",
													padding: "1px 4px",
													textAlign: "right"
												}
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												style: {
													fontSize: "0.73rem",
													color: "#6366F1",
													fontWeight: 700
												},
												children: fmt(row.dc)
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: {
												padding: "3px 8px",
												textAlign: "right"
											},
											onClick: (e) => e.stopPropagation(),
											children: row.sched_src === "Manual" && row.schedule !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												value: row.schedule ?? 0,
												onChange: (e) => onUpdateRowField(row.plant_id, "schedule", parseFloat(e.target.value) || 0),
												style: {
													width: "60px",
													fontSize: "0.7rem",
													border: "1px solid #CBD5E1",
													borderRadius: "4px",
													padding: "1px 4px",
													textAlign: "right"
												}
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												style: {
													fontSize: "0.73rem",
													color: row.schedule !== null ? "#3B82F6" : "#94A3B8",
													fontWeight: row.schedule !== null ? 700 : 400
												},
												children: fmt(row.schedule)
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: {
												padding: "8px 8px",
												textAlign: "right",
												fontSize: "0.73rem",
												color: hasActual ? "#0F172A" : "#94A3B8",
												fontWeight: hasActual ? 700 : 400
											},
											children: hasActual ? fmt(row.actual) : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: {
												padding: "8px 8px",
												textAlign: "right",
												fontSize: "0.73rem",
												fontWeight: 700,
												color: hasDeviation ? devPos ? "#10B981" : "#EF4444" : "#94A3B8"
											},
											children: hasDeviation ? (devPos ? "+" : "") + fmt(row.deviation) : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: {
												padding: "8px 8px",
												textAlign: "right"
											},
											children: pctDC ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												style: {
													background: row.pct_dc >= 90 ? "#D1FAE5" : row.pct_dc >= 75 ? "#FEF3C7" : "#FEE2E2",
													color: row.pct_dc >= 90 ? "#065F46" : row.pct_dc >= 75 ? "#92400E" : "#991B1B",
													borderRadius: "5px",
													padding: "1px 5px",
													fontSize: "0.64rem",
													fontWeight: 800
												},
												children: [fmt(row.pct_dc, 1), "%"]
											}) : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: {
												padding: "8px 8px",
												textAlign: "center",
												fontSize: "0.72rem",
												color: msgCount > 0 ? "#03624C" : "#94A3B8",
												fontWeight: 800
											},
											children: msgCount
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: { padding: "4px 8px" },
											onClick: (e) => e.stopPropagation(),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: row.reason || "",
												onChange: (e) => onUpdateRowField(row.plant_id, "reason", e.target.value),
												placeholder: "Specify deviation reason...",
												style: {
													border: "1px solid transparent",
													background: "transparent",
													outline: "none",
													fontSize: "0.72rem",
													color: "#475569",
													width: "100%",
													borderRadius: "4px",
													padding: "2px 4px"
												},
												onFocus: (e) => {
													e.target.style.border = "1px solid #CBD5E1";
													e.target.style.background = "#FFFFFF";
												},
												onBlur: (e) => {
													e.target.style.border = "1px solid transparent";
													e.target.style.background = "transparent";
												}
											})
										})
									]
								}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
									style: { background: "#F8FAFC" },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										colSpan: "13",
										style: {
											padding: "8px 10px 12px",
											borderBottom: "1px solid #E2E8F0"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											style: {
												display: "none",
												justifyContent: "flex-end",
												marginBottom: "12px"
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: (e) => {
													e.stopPropagation();
													onEditRawData(row);
												},
												style: {
													display: "flex",
													alignItems: "center",
													gap: "6px",
													background: "linear-gradient(135deg, #022726 0%, #03624C 100%)",
													color: "#FFFFFF",
													border: "none",
													borderRadius: "6px",
													padding: "6px 14px",
													fontSize: "0.74rem",
													fontWeight: 700,
													cursor: "pointer",
													boxShadow: "0 8px 18px rgba(15, 111, 219, 0.22)",
													transition: "all 0.15s ease"
												},
												onMouseEnter: (e) => {
													e.currentTarget.style.background = "#024C3B";
												},
												onMouseLeave: (e) => {
													e.currentTarget.style.background = "#03624C";
												},
												children: "⚙️ Edit Raw Database Data"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												display: "grid",
												gridTemplateColumns: "minmax(0, 1fr) 224px",
												gap: "10px",
												alignItems: "stretch"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												style: {
													minWidth: 0,
													background: "linear-gradient(180deg, #E8F5F1 0%, #FFFFFF 56px)",
													border: "1px solid rgba(184, 228, 211, 0.72)",
													borderRadius: "14px",
													padding: "4px 6px 0",
													boxShadow: "0 8px 22px rgba(3, 98, 76, 0.055)"
												},
												children: row.series?.timestamps?.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComplianceChart, {
													row,
													showSchAct,
													height: 520,
													compact: true,
													fontSize: chartFontSize,
													showDownloadButton: true,
													downloadFilename: `${row.plant_name || row.name || "generator"}_frequency_deviation`
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													style: {
														marginTop: "6px",
														borderTop: "1px solid #E2E8F0",
														paddingTop: "6px"
													},
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CapacityFrequencyChart, {
														row,
														height: 330,
														compact: true,
														fontSize: chartFontSize,
														showDownloadButton: true,
														downloadFilename: `${row.plant_name || row.name || "generator"}_schedule_actual`
													})
												})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													style: {
														height: "300px",
														background: "#E2E8F0",
														borderRadius: "14px",
														display: "flex",
														alignItems: "center",
														justifyContent: "center",
														color: "#64748B",
														fontStyle: "italic",
														fontSize: "0.8rem"
													},
													children: "No time series data available. Please verify the SCADA file upload."
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: {
													width: "224px",
													display: "flex",
													flexDirection: "column",
													gap: "8px"
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														onClick: (e) => {
															e.stopPropagation();
															onEditRawData(row);
														},
														style: {
															display: "flex",
															alignItems: "center",
															justifyContent: "center",
															gap: "5px",
															background: "linear-gradient(135deg, #022726 0%, #03624C 100%)",
															color: "#FFFFFF",
															border: "none",
															borderRadius: "7px",
															padding: "6px 9px",
															fontSize: "0.68rem",
															fontWeight: 800,
															cursor: "pointer",
															boxShadow: "0 8px 18px rgba(15, 111, 219, 0.22)",
															transition: "all 0.15s ease"
														},
														onMouseEnter: (e) => {
															e.currentTarget.style.background = "#024C3B";
														},
														onMouseLeave: (e) => {
															e.currentTarget.style.background = "#03624C";
														},
														children: "Edit Raw Data"
													}),
													row.schedule !== null && row.deviation !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatisticsCard, {
														row,
														compact: true
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														onClick: (e) => e.stopPropagation(),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															style: {
																display: "block",
																marginBottom: 4,
																fontSize: "0.68rem",
																fontWeight: 900,
																color: "#334155"
															},
															children: "Chart note"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
															value: row.chart_note || "",
															onChange: (e) => onUpdateRowField(row.plant_id, "chart_note", e.target.value),
															placeholder: "Add chart-specific note for PDF/Word...",
															rows: 5,
															style: {
																width: "100%",
																minHeight: 96,
																resize: "vertical",
																border: "1px solid #BFD3F8",
																borderRadius: 8,
																padding: "7px 8px",
																fontSize: "0.7rem",
																fontFamily: "inherit",
																color: "#1E293B",
																background: "#FFFFFF",
																outline: "none"
															}
														})]
													})
												]
											})]
										})]
									})
								})] }, row.plant_id);
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								style: {
									background: "#ECFDF5",
									borderTop: "2px solid #A7F3D0"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										colSpan: "11",
										style: {
											padding: "9px 8px",
											textAlign: "right",
											fontSize: "0.72rem",
											fontWeight: 900,
											color: "#0F172A"
										},
										children: "Total CRMS Messages"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										style: {
											padding: "9px 8px",
											textAlign: "center",
											fontSize: "0.74rem",
											fontWeight: 900,
											color: groupMsgCount > 0 ? "#03624C" : "#94A3B8"
										},
										children: groupMsgCount
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {})
								]
							})] })
						]
					})
				})]
			}, groupLabel);
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			style: {
				background: "linear-gradient(180deg, #E8F5F1 0%, #FFFFFF 56px)",
				padding: "16px",
				borderRadius: "14px",
				border: "1px solid rgba(184, 228, 211, 0.72)",
				boxShadow: "0 8px 22px rgba(3, 98, 76, 0.055)",
				marginTop: "16px"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				style: {
					fontSize: "0.78rem",
					fontWeight: 700,
					color: "#1E293B",
					display: "block",
					marginBottom: "6px"
				},
				children: "Generator Compliance Notes"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				value: genDesc,
				onChange: (e) => onUpdateGenDesc(e.target.value),
				rows: 3,
				style: {
					width: "100%",
					border: "1px solid #AFC4EA",
					borderRadius: "12px",
					padding: "8px 12px",
					fontSize: "0.78rem",
					color: "#334155",
					outline: "none",
					resize: "vertical",
					fontFamily: "inherit"
				},
				placeholder: "Add summaries or remarks for generator scheduling compliance..."
			})]
		})]
	});
}
// src/pages/FrequencyReport/components/ExportBar.jsx
/**
* ExportBar.jsx
* Export options toolbar with status animations.
*/
function ExportBar({ onExportPdf, onExportDocx, onExportExcel, onExportHtml, exportingPdf, exportingDocx, exportingExcel, exportingHtml, disabled }) {
	const barStyle = {
		display: "flex",
		gap: "12px",
		alignItems: "center",
		justifyContent: "flex-end",
		padding: "12px 16px",
		background: "linear-gradient(135deg, #E8F5F1 0%, #F8FCFA 100%)",
		borderRadius: "14px",
		border: "1px solid rgba(175, 196, 234, 0.72)",
		marginBottom: "16px",
		boxShadow: "0 8px 22px rgba(15, 111, 219, 0.055)"
	};
	const btnStyle = (bg, hoverBg, textColor) => ({
		display: "flex",
		alignItems: "center",
		gap: "8px",
		background: bg,
		border: "none",
		borderRadius: "12px",
		padding: "8px 16px",
		fontWeight: "700",
		fontSize: "0.8rem",
		color: textColor,
		cursor: disabled ? "not-allowed" : "pointer",
		transition: "all 0.15s ease",
		opacity: disabled ? .6 : 1,
		boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: barStyle,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				style: {
					fontSize: "0.74rem",
					color: "#64748B",
					fontWeight: 600,
					marginRight: "auto"
				},
				children: "📊 Export final deviation reports:"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: onExportHtml,
				disabled: disabled || exportingHtml,
				style: btnStyle("#7C3AED", "#6D28D9", "#FFFFFF"),
				onMouseEnter: (e) => {
					if (!disabled) e.currentTarget.style.background = "#6D28D9";
				},
				onMouseLeave: (e) => {
					if (!disabled) e.currentTarget.style.background = "#7C3AED";
				},
				children: [exportingHtml ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loader2, {
					size: 14,
					className: "animate-spin"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 }), exportingHtml ? "Preparing HTML..." : "HTML Charts"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: onExportExcel,
				disabled: disabled || exportingExcel,
				style: btnStyle("#10B981", "#059669", "#FFFFFF"),
				onMouseEnter: (e) => {
					if (!disabled) e.currentTarget.style.background = "#059669";
				},
				onMouseLeave: (e) => {
					if (!disabled) e.currentTarget.style.background = "#10B981";
				},
				children: [exportingExcel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loader2, {
					size: 14,
					className: "animate-spin"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 }), exportingExcel ? "Exporting Excel..." : "Export Excel"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: onExportDocx,
				disabled: disabled || exportingDocx,
				style: btnStyle("#3B82F6", "#2563EB", "#FFFFFF"),
				onMouseEnter: (e) => {
					if (!disabled) e.currentTarget.style.background = "#2563EB";
				},
				onMouseLeave: (e) => {
					if (!disabled) e.currentTarget.style.background = "#3B82F6";
				},
				children: [exportingDocx ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loader2, {
					size: 14,
					className: "animate-spin"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 14 }), exportingDocx ? "Exporting Word..." : "Export Word (Docx)"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: onExportPdf,
				disabled: disabled || exportingPdf,
				style: btnStyle("#EF4444", "#DC2626", "#FFFFFF"),
				onMouseEnter: (e) => {
					if (!disabled) e.currentTarget.style.background = "#DC2626";
				},
				onMouseLeave: (e) => {
					if (!disabled) e.currentTarget.style.background = "#EF4444";
				},
				children: [exportingPdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loader2, {
					size: 14,
					className: "animate-spin"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 14 }), exportingPdf ? "Exporting PDF..." : "Export PDF"]
			})
		]
	});
}
// src/pages/FrequencyReport/index.jsx
/**
* FrequencyReport/index.jsx
* Main entry point for the revamped Frequency Compliance Report Builder.
*/
var today = () => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
var HIGH_FREQ_DEFAULT_START = "2026-06-02T19:00";
var HIGH_FREQ_DEFAULT_END = "2026-06-03T03:00";
var TABS = [{
	id: "report",
	label: "Frequency Event Analysis",
	icon: Table2
}, {
	id: "mapping",
	label: "Plant Mapping",
	icon: Settings2
}];
var SOURCE_OPTIONS = ["SCADA"];
var normalizeScadaKey = (value) => {
	if (value === null || value === void 0 || value === "") return "";
	const text = String(value).trim().replace(/\.0$/, "");
	if (/^\d+$/.test(text) && !text.startsWith("0")) return `0${text}`;
	return text;
};
var formatPlantStageName = (row = {}) => {
	if (row.is_state) return String(row.plant_name || row.state || row.state_name || "").trim();
	const plantName = String(row.plant_name || row.STAGE_NAME || row.stage_name || "").trim();
	const stageName = String(row.stage_name || row.STAGE_NAME || "").trim();
	const stageId = String(row.stage_id || row.STAGE_ID || "").trim().replace(/\.0$/, "");
	const stageRaw = stageName || stageId;
	const stageText = stageRaw ? `St. ${stageRaw.replace(/^st\.?\s*/i, "")}` : "";
	if (!stageText) return plantName;
	if (!plantName) return stageText;
	const plantUpper = plantName.toUpperCase();
	const stageUpper = stageText.toUpperCase();
	const rawStageUpper = String(stageRaw).toUpperCase();
	if (plantUpper === stageUpper || plantUpper.includes(`(${stageUpper})`) || plantUpper.includes(`(${rawStageUpper})`) || plantUpper.includes(`STAGE ${rawStageUpper}`)) return plantName;
	return `${plantName} (${stageText})`;
};
var normalizeMappingRow = (row) => ({
	...row,
	plant_id: row.plant_id !== null && row.plant_id !== void 0 ? String(row.plant_id).trim().replace(/\.0$/, "") : "",
	STAGE_ID: row.STAGE_ID !== null && row.STAGE_ID !== void 0 ? String(row.STAGE_ID).trim().replace(/\.0$/, "") : "",
	STAGE_NAME: row.STAGE_NAME !== null && row.STAGE_NAME !== void 0 ? String(row.STAGE_NAME).trim() : "",
	rtg_plant_id: row.rtg_plant_id !== null && row.rtg_plant_id !== void 0 ? String(row.rtg_plant_id).trim().replace(/\.0$/, "") : "",
	scada_key: normalizeScadaKey(row.scada_key),
	scada_schedule_key: normalizeScadaKey(row.scada_schedule_key),
	scada_dc_key: normalizeScadaKey(row.scada_dc_key)
});
var reportRowsFromMapping = (mappingRows = []) => mappingRows.map((m) => ({
	plant_id: m.plant_id,
	stage_id: m.STAGE_ID,
	stage_name: m.STAGE_NAME || "",
	plant_name: formatPlantStageName(m),
	state: m.state_name || "",
	state_name: m.state_name || "",
	fuel: m.fuel_type || "",
	owner: m.owner_name || "",
	capacity: m.stage_installed_capacity || m.installed_capacity || 0,
	schedule: 0,
	dc: 0,
	actual: null,
	deviation: null,
	pct_dc: null,
	sched_src: "SCADA",
	dc_src: "SCADA",
	actual_source: "SCADA",
	type: m.type || (m.is_state ? "State" : "IPP"),
	wbes_name: m.wbes_name || "",
	crms_utility_name: m.crms_utility_name || "",
	rtg_plant_id: m.rtg_plant_id || "",
	scada_key: m.scada_key || "",
	scada_header: m.scada_header || "",
	scada_schedule_key: m.scada_schedule_key || "",
	scada_schedule_header: m.scada_schedule_header || "",
	scada_dc_key: m.scada_dc_key || "",
	scada_dc_header: m.scada_dc_header || "",
	is_state: m.is_state || false,
	is_frequency: m.is_frequency || false,
	reason: "",
	chart_note: ""
}));
var toNumberOrNull = (value) => {
	const parsed = Number(value);
	return Number.isFinite(parsed) ? parsed : null;
};
var normalizeSeries = (series = {}) => ({
	timestamps: Array.isArray(series.timestamps) ? series.timestamps : [],
	frequency: Array.isArray(series.frequency) ? series.frequency.map(toNumberOrNull) : [],
	actual: Array.isArray(series.actual) ? series.actual.map(toNumberOrNull) : [],
	schedule: Array.isArray(series.schedule) ? series.schedule.map(toNumberOrNull) : [],
	dc: Array.isArray(series.dc) ? series.dc.map(toNumberOrNull) : [],
	deviation: Array.isArray(series.deviation) ? series.deviation.map(toNumberOrNull) : [],
	purulia_psp_net: Array.isArray(series.purulia_psp_net) ? series.purulia_psp_net.map(toNumberOrNull) : [],
	generation_categories: Object.fromEntries(Object.entries(series.generation_categories || {}).map(([label, values]) => [label, Array.isArray(values) ? values.map(toNumberOrNull) : []]))
});
var normalizeReportRow = (row = {}) => {
	const statistics = row.statistics || {};
	const stageName = row.stage_name || row.STAGE_NAME || "";
	const stageId = row.stage_id || row.STAGE_ID || "";
	return {
		...row,
		plant_name: formatPlantStageName({
			...row,
			stage_name: stageName,
			stage_id: stageId
		}),
		stage_id: stageId,
		stage_name: stageName,
		state: row.state || row.state_name || "",
		type: row.type || (row.is_state ? "state" : ""),
		actual: toNumberOrNull(row.actual),
		schedule: toNumberOrNull(row.schedule),
		dc: toNumberOrNull(row.dc),
		deviation: toNumberOrNull(row.deviation),
		pct_dc: toNumberOrNull(row.pct_dc),
		capacity: toNumberOrNull(row.capacity) ?? 0,
		statistics: {
			...statistics,
			max_od: toNumberOrNull(statistics.max_od),
			max_ud: toNumberOrNull(statistics.max_ud),
			freq_at_max_od: toNumberOrNull(statistics.freq_at_max_od),
			freq_at_max_ud: toNumberOrNull(statistics.freq_at_max_ud),
			od_duration_pct: toNumberOrNull(statistics.od_duration_pct),
			helping_duration_pct: toNumberOrNull(statistics.helping_duration_pct),
			under_inj_pct: toNumberOrNull(statistics.under_inj_pct),
			helping_grid_pct: toNumberOrNull(statistics.helping_grid_pct)
		},
		series: normalizeSeries(row.series),
		event_type: row.event_type || "low",
		cap_on_bar: toNumberOrNull(row.cap_on_bar),
		cap_on_bar_55: toNumberOrNull(row.cap_on_bar_55),
		avg_capacity_on_bar_pct: toNumberOrNull(row.avg_capacity_on_bar_pct)
	};
};
var normalizeEvent = (event = {}) => ({
	...event,
	event_id: String(event.event_id || event.id || event._id || "")
});
var DEFAULT_CRMS_ALIASES = {
	BIHAR: ["BSPTCL"],
	ODISHA: ["GRIDCO"],
	JHARKHAND: ["JUSNL"],
	"WEST BENGAL": ["WBSETCL"],
	SIKKIM: ["SIKKIM"],
	DVC: ["DVC"]
};
var normalizeCrmsToken = (value) => String(value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
var splitCrmsAliases = (value) => String(value || "").split(/[;,|/]+/).map((part) => part.trim()).filter(Boolean);
var rowCrmsAliasTokens = (row = {}) => {
	const configured = splitCrmsAliases(row.crms_utility_name);
	const names = configured.length ? [...configured] : [];
	if (!configured.length && row.is_state) {
		const stateText = String(row.state || row.plant_name || "").toUpperCase();
		Object.entries(DEFAULT_CRMS_ALIASES).forEach(([stateName, aliases]) => {
			if (stateText === stateName || stateText.includes(stateName)) names.push(...aliases);
		});
	}
	return new Set(names.map(normalizeCrmsToken).filter(Boolean));
};
var mapCrmsMessagesToRows = (baseRows = [], messages = []) => {
	if (!messages.length) return baseRows.map((row) => ({
		...row,
		crms_messages: [],
		crms_message_count: 0
	}));
	return baseRows.map((row) => {
		const aliasTokens = rowCrmsAliasTokens(row);
		const matched = messages.filter((message) => {
			return (message.issued_to || []).map(normalizeCrmsToken).filter(Boolean).some((token) => aliasTokens.has(token));
		});
		return {
			...row,
			crms_messages: matched,
			crms_message_count: matched.length
		};
	});
};
var mapCrmsTransmissionToRows = (baseRows = [], events = []) => baseRows.map((row) => {
	const aliasTokens = rowCrmsAliasTokens(row);
	const matched = (events || []).filter((event) => {
		return [
			...event.owners || [],
			event.owner,
			event.agency_name
		].map(normalizeCrmsToken).filter(Boolean).some((token) => aliasTokens.has(token));
	});
	return {
		...row,
		transmission_line_events: matched,
		transmission_line_event_count: matched.length
	};
});
var uniqueCrmsItems = (items = [], keyBuilder) => {
	const seen = /* @__PURE__ */ new Set();
	return items.filter((item) => {
		const key = keyBuilder(item);
		if (seen.has(key)) return false;
		seen.add(key);
		return true;
	});
};
var rowCrmsMessageCount = (row = {}) => Number.isFinite(Number(row.crms_message_count)) ? Number(row.crms_message_count) : Array.isArray(row.crms_messages) ? row.crms_messages.length : 0;
var crmsEntityIssueLines = (rows = [], nameGetter) => {
	return rows.map((row) => ({
		name: nameGetter(row),
		count: rowCrmsMessageCount(row)
	})).filter((item) => item.name && item.count > 0).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name)).map((item) => `${item.count} ${item.count === 1 ? "no." : "nos."} of Message issued to ${item.name}.`);
};
var crmsMessageCategory = (message = {}) => {
	const raw = Array.isArray(message.category) ? message.category[0] : message.category;
	return String(raw || message.violation_type || "Message").trim() || "Message";
};
var crmsExecutiveCategorySummary = (messages = []) => {
	const categoryOrder = [
		"Alert",
		"Emergency",
		"Extreme Emergency",
		"Non-compliance"
	];
	const counts = /* @__PURE__ */ new Map();
	messages.forEach((message) => {
		const category = crmsMessageCategory(message);
		const recipients = new Set((message.issued_to || []).map(normalizeCrmsToken).filter(Boolean));
		const deliveryCount = Math.max(1, recipients.size);
		counts.set(category, (counts.get(category) || 0) + deliveryCount);
	});
	const parts = Array.from(counts.entries()).sort(([a], [b]) => {
		const ai = categoryOrder.findIndex((item) => item.toLowerCase() === a.toLowerCase());
		const bi = categoryOrder.findIndex((item) => item.toLowerCase() === b.toLowerCase());
		return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi) || a.localeCompare(b);
	}).map(([category, count]) => `${count} ${count === 1 ? "no." : "nos."} of ${category}`);
	return parts.length ? `CRMS messages issued: total ${parts.join(", ")} messages issued.` : "";
};
var generatorSectionLabel = (row = {}) => {
	const type = String(row.type || "").toUpperCase();
	const state = String(row.state || "").toUpperCase();
	if (type === "ISGS") return "ISGS";
	if (type === "IPP") return "IPP";
	if (type === "STATE" || type === "STATE_IPP") return `State Generator (${state || "STATE"})`;
	return "IPP";
};
var sectionRank = (label = "") => {
	if (label === "ISGS") return 1;
	if (label === "IPP") return 2;
	if (label.startsWith("State Generator")) return 3;
	return 4;
};
var finiteSeries = (values = []) => values.map(Number).filter(Number.isFinite);
var minSeries = (values = []) => {
	const nums = finiteSeries(values);
	return nums.length ? Math.min(...nums) : null;
};
var maxSeries = (values = []) => {
	const nums = finiteSeries(values);
	return nums.length ? Math.max(...nums) : null;
};
var minGenerationPct = (row = {}) => {
	const minGen = minSeries(row.series?.actual || []);
	const highFreqReference = Number(row.cap_on_bar || 0) * .94;
	return minGen !== null && highFreqReference > 0 ? minGen / highFreqReference * 100 : null;
};
var fleetMinGenerationPct = (rows = []) => {
	const maxLen = Math.max(0, ...rows.map((row) => row.series?.actual?.length || 0));
	let best = null;
	for (let idx = 0; idx < maxLen; idx += 1) {
		let actualSum = 0;
		let referenceSum = 0;
		rows.forEach((row) => {
			const actual = Number(row.series?.actual?.[idx]);
			const highFreqReference = Number(row.cap_on_bar || 0) * .94;
			if (Number.isFinite(actual) && highFreqReference > 0) {
				actualSum += actual;
				referenceSum += highFreqReference;
			}
		});
		if (referenceSum > 0) {
			const pctVal = actualSum / referenceSum * 100;
			best = best === null ? pctVal : Math.min(best, pctVal);
		}
	}
	return best;
};
var fmtPctText = (value) => Number.isFinite(Number(value)) ? `${Number(value).toFixed(1)}%` : "-";
var fmtMwText = (value) => Number.isFinite(Number(value)) ? `${Number(value).toFixed(0)} MW` : "-";
var safeChartFileName = (value) => String(value || "chart").replace(/[^\w.-]+/g, "_").replace(/^_+|_+$/g, "") || "chart";
var downloadChartDataUrl = (dataUrl, filename) => {
	if (!dataUrl) return;
	const link = document.createElement("a");
	link.href = dataUrl;
	link.download = filename;
	document.body.appendChild(link);
	link.click();
	link.remove();
};
var FrequencyOnlyChart = import_react.forwardRef(function FrequencyOnlyChart({ row, startTime, endTime, fontSize = 12, height = 520 }, ref) {
	const chartRef = (0, import_react.useRef)(null);
	import_react.useImperativeHandle(ref, () => ({ getDataURL: () => chartRef.current?.getEchartsInstance()?.getDataURL({
		type: "png",
		pixelRatio: 2,
		backgroundColor: "#FFFFFF"
	}) }));
	const option = (0, import_react.useMemo)(() => {
		const baseFont = Math.max(8, Number(fontSize) || 12);
		const titleFont = baseFont + 3;
		const smallFont = Math.max(8, baseFont - 2);
		const titleTop = 10;
		const legendTop = titleTop + titleFont + smallFont * 1.35 + 18;
		const gridTop = legendTop + (baseFont + 18) + 18;
		const gridBottom = Math.max(90, baseFont * 4.2);
		const zoomHeight = Math.max(20, baseFont + 2);
		const timestamps = row?.series?.timestamps || [];
		const frequency = (row?.series?.frequency || []).map((value) => {
			const parsed = Number(value);
			return Number.isFinite(parsed) ? parsed : null;
		});
		const threshold = row?.event_type === "high" ? 50.05 : 49.9;
		return {
			animation: false,
			backgroundColor: "#FFFFFF",
			title: {
				text: "System Frequency",
				subtext: `${startTime || ""} to ${endTime || ""}`,
				left: 10,
				top: titleTop,
				textStyle: {
					fontSize: titleFont,
					fontWeight: 900,
					color: "#0F172A"
				},
				subtextStyle: {
					fontSize: smallFont,
					fontWeight: 700,
					color: "#475569",
					lineHeight: smallFont + 4
				}
			},
			tooltip: {
				trigger: "axis",
				axisPointer: { type: "cross" },
				textStyle: { fontSize: baseFont }
			},
			legend: {
				top: legendTop,
				textStyle: {
					fontSize: baseFont,
					fontWeight: 800
				},
				itemWidth: Math.max(20, baseFont + 2),
				itemHeight: Math.max(12, baseFont - 4)
			},
			grid: {
				top: gridTop,
				left: Math.max(70, baseFont * 3.9),
				right: Math.max(48, baseFont * 2.7),
				bottom: gridBottom
			},
			dataZoom: [{ type: "inside" }, {
				type: "slider",
				height: zoomHeight,
				bottom: 24,
				textStyle: { fontSize: smallFont }
			}],
			xAxis: {
				type: "category",
				data: timestamps,
				boundaryGap: false,
				axisLabel: {
					fontSize: smallFont,
					fontWeight: 700,
					margin: 16,
					interval: Math.max(Math.floor(timestamps.length / 6) - 1, 0),
					formatter: (value) => {
						const [hh = "", mm = ""] = (String(value || "").replace("T", " ").split(" ")[1] || "").split(":");
						return hh && mm ? `${hh}:${mm}` : String(value || "");
					}
				}
			},
			yAxis: {
				type: "value",
				name: "Hz",
				min: 49.4,
				max: 50.6,
				nameTextStyle: {
					fontSize: baseFont,
					fontWeight: 900,
					color: "#1D4ED8",
					padding: [
						0,
						0,
						6,
						0
					]
				},
				axisLabel: {
					fontSize: smallFont,
					fontWeight: 800,
					color: "#1D4ED8",
					formatter: (value) => Number(value).toFixed(2),
					margin: 10
				}
			},
			series: [{
				name: "Frequency (Hz)",
				type: "line",
				data: frequency,
				symbol: "none",
				lineStyle: {
					width: 3,
					color: "#1D4ED8"
				},
				itemStyle: { color: "#1D4ED8" },
				markLine: {
					silent: true,
					symbol: "none",
					data: [{ yAxis: threshold }],
					lineStyle: {
						color: "#DC2626",
						type: "dashed",
						width: 1.5
					},
					label: {
						formatter: `${threshold} Hz`,
						color: "#DC2626",
						fontSize: smallFont,
						fontWeight: 900
					}
				}
			}, {
				name: "Frequency violation area",
				type: "line",
				data: frequency.map((value) => value !== null && (row?.event_type === "high" ? value > 50.05 : value < 49.9) ? value : null),
				symbol: "none",
				connectNulls: false,
				silent: true,
				lineStyle: {
					width: 0,
					opacity: 0
				},
				itemStyle: { color: "rgba(239,68,68,0.18)" },
				areaStyle: {
					color: "rgba(239,68,68,0.18)",
					origin: threshold
				},
				tooltip: { show: false }
			}]
		};
	}, [
		endTime,
		fontSize,
		row,
		startTime
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EChartsReact, {
		ref: chartRef,
		option,
		style: {
			height,
			width: "100%"
		},
		notMerge: true,
		lazyUpdate: true
	});
});
function FrequencyReport() {
	const [tab, setTab] = (0, import_react.useState)("report");
	const [analysisMode, setAnalysisMode] = (0, import_react.useState)("automatic");
	const [consolidatedAnalysis, setConsolidatedAnalysis] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		window.dispatchEvent(new Event("resize"));
	}, [analysisMode]);
	const [eventType, setEventType] = (0, import_react.useState)("low");
	const [startTime, setStartTime] = (0, import_react.useState)(today() + "T00:00");
	const [endTime, setEndTime] = (0, import_react.useState)(today() + "T23:59");
	const [rows, setRows] = (0, import_react.useState)([]);
	const [mapData, setMapData] = (0, import_react.useState)([]);
	const [mapLoading, setMapLoading] = (0, import_react.useState)(false);
	const [crmsMessages, setCrmsMessages] = (0, import_react.useState)([]);
	const [transmissionLineEvents, setTransmissionLineEvents] = (0, import_react.useState)([]);
	const [crmsStatus, setCrmsStatus] = (0, import_react.useState)({
		loading: false,
		error: "",
		fetched: false
	});
	const [rtgStatusOk, setRtgStatusOk] = (0, import_react.useState)(false);
	const [rtgStatusMsg, setRtgStatusMsg] = (0, import_react.useState)("");
	const [rtgStatusLoading, setRtgStatusLoading] = (0, import_react.useState)(false);
	const [wbesLoaded, setWbesLoaded] = (0, import_react.useState)(false);
	const [rtgLoaded, setRtgLoaded] = (0, import_react.useState)(false);
	const [scadaLoaded, setScadaLoaded] = (0, import_react.useState)(false);
	const [scadaFile, setScadaFile] = (0, import_react.useState)(null);
	const [dataLoading, setDataLoading] = (0, import_react.useState)(false);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [syncLogs, setSyncLogs] = (0, import_react.useState)([]);
	const [showLogsModal, setShowLogsModal] = (0, import_react.useState)(false);
	const [logsModalStatus, setLogsModalStatus] = (0, import_react.useState)("idle");
	const [logsRunMode, setLogsRunMode] = (0, import_react.useState)("report");
	const [logsErrorDetails, setLogsErrorDetails] = (0, import_react.useState)("");
	const [showUploadDetailsModal, setShowUploadDetailsModal] = (0, import_react.useState)(false);
	const [uploadDetailRows, setUploadDetailRows] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		const handleKeyDown = (e) => {
			if (e.key === "Escape") {
				setShowLogsModal(false);
				setShowUploadDetailsModal(false);
				setRawEditorOpen(false);
				setStackedExportOpen(false);
				setMessageTimelineOpen(false);
				setPendingExportType(null);
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, []);
	const [exportingPdf, setExportingPdf] = (0, import_react.useState)(false);
	const [exportingDocx, setExportingDocx] = (0, import_react.useState)(false);
	const [exportingExcel, setExportingExcel] = (0, import_react.useState)(false);
	const [exportingHtml, setExportingHtml] = (0, import_react.useState)(false);
	const [introDesc, setIntroDesc] = (0, import_react.useState)("This report provides a comprehensive analysis of power system frequency and deviation compliance. Deviations are calculated as Actual minus Scheduled values. Statistical calculations are restricted to Low Frequency Operation periods (< 49.9 Hz).");
	const [genDesc, setGenDesc] = (0, import_react.useState)("Generator Module: Under injection (orange shade) and grid helping (green shade) compliance durations computed during Low Frequency periods (< 49.9 Hz).");
	const [stateDesc, setStateDesc] = (0, import_react.useState)("State Module: Over drawal (gold shade) and grid helping (cyan shade) compliance durations, along with Maximum Over Drawal (Max OD) magnitude and timestamps during low frequency grid states.");
	const [stateObservation, setStateObservation] = (0, import_react.useState)("");
	const [generatorObservation, setGeneratorObservation] = (0, import_react.useState)("");
	const [showSchAct, setShowSchAct] = (0, import_react.useState)(false);
	const [expandedRowIds, setExpandedRowIds] = (0, import_react.useState)([]);
	const [selectedExportStateIds, setSelectedExportStateIds] = (0, import_react.useState)([]);
	const [selectedExportGeneratorIds, setSelectedExportGeneratorIds] = (0, import_react.useState)([]);
	const [exportGeneratorFilter, setExportGeneratorFilter] = (0, import_react.useState)("");
	const [exportFuelFilter, setExportFuelFilter] = (0, import_react.useState)("ALL_FUELS");
	const [exportIncludeFrequencyPlot, setExportIncludeFrequencyPlot] = (0, import_react.useState)(true);
	const [exportIncludeDeviationPlot, setExportIncludeDeviationPlot] = (0, import_react.useState)(true);
	const [exportIncludeStateScheduleActualPlot, setExportIncludeStateScheduleActualPlot] = (0, import_react.useState)(true);
	const [exportIncludeGeneratorScheduleActualPlot, setExportIncludeGeneratorScheduleActualPlot] = (0, import_react.useState)(false);
	const [exportFontSize, setExportFontSize] = (0, import_react.useState)(18);
	const [visualizationFontSize, setVisualizationFontSize] = (0, import_react.useState)(18);
	const [exportReportMode, setExportReportMode] = (0, import_react.useState)("with_annexure");
	const [pendingExportType, setPendingExportType] = (0, import_react.useState)(null);
	const chartRefs = (0, import_react.useRef)({});
	const capacityChartRefs = (0, import_react.useRef)({});
	const frequencyChartRef = (0, import_react.useRef)(null);
	const visibleFrequencyChartRef = (0, import_react.useRef)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const [rawEditorOpen, setRawEditorOpen] = (0, import_react.useState)(false);
	const [rawEditorRow, setRawEditorRow] = (0, import_react.useState)(null);
	const [rawEditorDate, setRawEditorDate] = (0, import_react.useState)("");
	const [rawEditorWbesSchedule, setRawEditorWbesSchedule] = (0, import_react.useState)([]);
	const [rawEditorWbesDC, setRawEditorWbesDC] = (0, import_react.useState)([]);
	const [rawEditorRtgSchedule, setRawEditorRtgSchedule] = (0, import_react.useState)([]);
	const [rawEditorRtgDC, setRawEditorRtgDC] = (0, import_react.useState)([]);
	const [rawEditorActual, setRawEditorActual] = (0, import_react.useState)([]);
	const [rawEditorScadaFileActual, setRawEditorScadaFileActual] = (0, import_react.useState)([]);
	const [rawEditorScadaFileSchedule, setRawEditorScadaFileSchedule] = (0, import_react.useState)([]);
	const [rawEditorScadaFileDC, setRawEditorScadaFileDC] = (0, import_react.useState)([]);
	const [rawEditorLoading, setRawEditorLoading] = (0, import_react.useState)(false);
	const [rawEditorSaving, setRawEditorSaving] = (0, import_react.useState)(false);
	const [activeCell, setActiveCell] = (0, import_react.useState)(null);
	const rawInputRef = (0, import_react.useRef)(null);
	const [availableDates, setAvailableDates] = (0, import_react.useState)([]);
	const [availableEvents, setAvailableEvents] = (0, import_react.useState)([]);
	const [selectedEventId, setSelectedEventId] = (0, import_react.useState)("");
	const [eventNameDraft, setEventNameDraft] = (0, import_react.useState)("");
	const [useDatabase, setUseDatabase] = (0, import_react.useState)(false);
	const [selectedDbDate, setSelectedDbDate] = (0, import_react.useState)("");
	const [includeGenerationComparison, setIncludeGenerationComparison] = (0, import_react.useState)(true);
	const [stackedExportOpen, setStackedExportOpen] = (0, import_react.useState)(false);
	const [stackedExportStates, setStackedExportStates] = (0, import_react.useState)(["WEST BENGAL"]);
	const [stackedExportEventIds, setStackedExportEventIds] = (0, import_react.useState)([]);
	const [stackedExporting, setStackedExporting] = (0, import_react.useState)(false);
	const [messageTimelineOpen, setMessageTimelineOpen] = (0, import_react.useState)(false);
	const [messageRanges, setMessageRanges] = (0, import_react.useState)([]);
	const [messageTimelineRows, setMessageTimelineRows] = (0, import_react.useState)([]);
	const [messageTimelineMeta, setMessageTimelineMeta] = (0, import_react.useState)(null);
	const [messageTimelineLoading, setMessageTimelineLoading] = (0, import_react.useState)(false);
	const eventDurationName = (0, import_react.useCallback)(() => {
		if (!startTime || !endTime) return eventType === "high" ? "High Freq" : "Low Freq";
		const months = [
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
		const start = new Date(startTime);
		const pad = (value) => String(value).padStart(2, "0");
		const date = `${pad(start.getDate())}-${months[start.getMonth()]}-${String(start.getFullYear()).slice(-2)}`;
		const time = (value) => String(value).split("T")[1]?.slice(0, 5) || "";
		return `${eventType === "high" ? "High Freq" : "Low Freq"} ${date} (${time(startTime)}-${time(endTime)})`;
	}, [
		endTime,
		eventType,
		startTime
	]);
	const handleEventTypeChange = (0, import_react.useCallback)((nextType) => {
		setEventType(nextType);
		setRows((prev) => prev.map((row) => ({
			...row,
			event_type: nextType
		})));
		if (nextType === "high") {
			setStartTime(HIGH_FREQ_DEFAULT_START);
			setEndTime(HIGH_FREQ_DEFAULT_END);
			setIntroDesc("This report provides a comprehensive analysis of high frequency operation and power system deviation. Deviations are calculated as Actual minus Scheduled values. Statistical calculations are restricted to High Frequency Operation periods (> 50.05 Hz).");
			setGenDesc("Generator Module: Over injection and under injection duration are computed during High Frequency periods (> 50.05 Hz). Minimum Generation % Achieved is computed as minimum generation divided by 94% of capacity on bar.");
			setStateDesc("State Module: Over drawal and under drawal duration are computed during High Frequency periods (> 50.05 Hz), along with Maximum Under Drawal (Max UD) magnitude and timestamp.");
		} else {
			setIntroDesc("This report provides a comprehensive analysis of power system frequency and deviation compliance. Deviations are calculated as Actual minus Scheduled values. Statistical calculations are restricted to Low Frequency Operation periods (< 49.9 Hz).");
			setGenDesc("Generator Module: Under injection (orange shade) and grid helping (green shade) compliance durations computed during Low Frequency periods (< 49.9 Hz).");
			setStateDesc("State Module: Over drawal (gold shade) and grid helping (cyan shade) compliance durations, along with Maximum Over Drawal (Max OD) magnitude and timestamps during low frequency grid states.");
		}
	}, []);
	const handleNewEvent = (0, import_react.useCallback)(() => {
		const freshDate = today();
		setUseDatabase(false);
		setSelectedEventId("");
		setSelectedDbDate("");
		setEventNameDraft("");
		setStartTime(`${freshDate}T00:00`);
		setEndTime(`${freshDate}T23:59`);
		setScadaFile(null);
		setRows(reportRowsFromMapping(mapData));
		setWbesLoaded(false);
		setRtgLoaded(false);
		setScadaLoaded(false);
		setDataLoading(false);
		setSyncLogs([]);
		setCrmsMessages([]);
		setTransmissionLineEvents([]);
		setCrmsStatus({
			loading: false,
			error: "",
			fetched: false
		});
		setExpandedRowIds([]);
		setSelectedExportStateIds([]);
		setSelectedExportGeneratorIds([]);
		setShowUploadDetailsModal(false);
		setUploadDetailRows([]);
		setRawEditorOpen(false);
		if (fileInputRef.current) fileInputRef.current.value = "";
		setTab("report");
		zt.success("New event workspace ready. Select the event period and upload SCADA data.");
	}, [mapData]);
	const loadAvailableDates = (0, import_react.useCallback)(async () => {
		try {
			const res = await API.getAvailableDates();
			if (res?.success) {
				setAvailableDates(res.dates || []);
				if (Array.isArray(res.events)) setAvailableEvents(res.events.map(normalizeEvent).filter((event) => event.event_id));
				if (res.dates && res.dates.length > 0) setSelectedDbDate(res.dates[0]);
			}
		} catch (e) {
			console.error(e);
		}
		try {
			const res = await API.getFrequencyEvents();
			if (res?.success) setAvailableEvents((res.events || []).map(normalizeEvent).filter((event) => event.event_id));
		} catch (e) {
			console.error(e);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		loadAvailableDates();
	}, [loadAvailableDates]);
	const handleSelectEvent = (0, import_react.useCallback)((eventId) => {
		setSelectedEventId(eventId);
		const event = availableEvents.find((item) => item.event_id === eventId);
		if (!event) {
			setEventNameDraft("");
			return;
		}
		setUseDatabase(true);
		setStartTime(event.start_time);
		setEndTime(event.end_time);
		setEventType(event.event_type || "low");
		setEventNameDraft(event.name || "");
	}, [availableEvents]);
	const handleCreateEvent = (0, import_react.useCallback)(async (details = null) => {
		const eventDetails = Array.isArray(details) ? details : null;
		const name = eventDurationName();
		if (!startTime || !endTime || new Date(endTime) < new Date(startTime)) {
			zt.error("Please select a valid event range.");
			return;
		}
		const saveToast = zt.loading("Saving event...");
		const rowsWithMarkers = mapCrmsTransmissionToRows(mapCrmsMessagesToRows(rows, crmsMessages), transmissionLineEvents);
		try {
			const res = await API.createFrequencyEvent({
				name,
				event_type: eventType,
				start_time: startTime,
				end_time: endTime,
				report_notes: {
					executive_summary: introDesc,
					state_drawal_compliance: stateDesc,
					generator_scheduling_compliance: genDesc,
					state_observation: stateObservation,
					generator_observation: generatorObservation
				},
				details: eventDetails,
				data_points: rowsWithMarkers.map((row) => ({
					plant_id: row.plant_id,
					plant_name: row.plant_name,
					stage_id: row.stage_id || row.STAGE_ID || "",
					stage_name: row.stage_name || row.STAGE_NAME || "",
					type: row.type || (row.is_state ? "State" : "IPP"),
					reason: row.reason || "",
					chart_note: row.chart_note || "",
					actual_source: row.actual_source || "RTG",
					schedule_source: row.sched_src || row.schedule_source || "RTG",
					dc_source: row.dc_src || row.dc_source || "RTG",
					series: {
						timestamps: row.series?.timestamps || [],
						frequency: row.series?.frequency || [],
						actual: row.series?.actual || [],
						schedule: row.series?.schedule || [],
						dc: row.series?.dc || [],
						deviation: row.series?.deviation || [],
						purulia_psp_net: row.series?.purulia_psp_net || [],
						generation_categories: row.series?.generation_categories || {}
					},
					summary: {
						actual: row.actual,
						schedule: row.schedule,
						dc: row.dc,
						deviation: row.deviation,
						pct_dc: row.pct_dc,
						cap_on_bar: row.cap_on_bar,
						cap_on_bar_55: row.cap_on_bar_55,
						avg_capacity_on_bar_pct: row.avg_capacity_on_bar_pct,
						statistics: row.statistics || {}
					},
					crms_messages: row.crms_messages || [],
					transmission_line_events: row.transmission_line_events || []
				}))
			});
			if (res?.success) {
				zt.success("Event saved", { id: saveToast });
				await loadAvailableDates();
				setSelectedEventId(res.event?.event_id || "");
			} else zt.error(res?.error || "Could not save event", { id: saveToast });
		} catch (e) {
			console.error(e);
			zt.error("Could not save event: " + e.message, { id: saveToast });
		}
	}, [
		crmsMessages,
		endTime,
		eventDurationName,
		eventNameDraft,
		eventType,
		genDesc,
		generatorObservation,
		introDesc,
		loadAvailableDates,
		rows,
		startTime,
		stateDesc,
		stateObservation,
		transmissionLineEvents
	]);
	const handleDeleteEvent = (0, import_react.useCallback)(async (eventId) => {
		if (!eventId) return;
		if (!window.confirm("Delete this historical frequency event? This cannot be undone.")) return;
		const deleteToast = zt.loading("Deleting event...");
		try {
			const res = await API.deleteFrequencyEvent(eventId);
			if (res?.success) {
				zt.success("Event deleted", { id: deleteToast });
				setSelectedEventId("");
				setEventNameDraft("");
				setUseDatabase(false);
				await loadAvailableDates();
			} else zt.error(res?.error || "Could not delete event", { id: deleteToast });
		} catch (e) {
			console.error(e);
			zt.error("Could not delete event: " + e.message, { id: deleteToast });
		}
	}, [loadAvailableDates]);
	(0, import_react.useEffect)(() => {
		if (activeCell && rawInputRef.current) {
			rawInputRef.current.focus();
			rawInputRef.current.select?.();
		}
	}, [activeCell]);
	const handleRawEditorKeyDown = (e, rowIdx, colKey) => {
		const colOrder = [
			"actual",
			"scada_file_actual",
			"rtg_schedule",
			"wbes_schedule",
			"scada_file_schedule",
			"rtg_dc",
			"wbes_dc",
			"scada_file_dc"
		];
		const colIdx = colOrder.indexOf(colKey);
		if (e.key === "ArrowDown") {
			e.preventDefault();
			const nextIdx = Math.min(rowIdx + 1, 95);
			setActiveCell({
				rowIdx: nextIdx,
				colKey
			});
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			const prevIdx = Math.max(rowIdx - 1, 0);
			setActiveCell({
				rowIdx: prevIdx,
				colKey
			});
		} else if (e.key === "ArrowLeft") {
			if (e.target.selectionStart === 0) {
				e.preventDefault();
				const prevColIdx = colIdx - 1;
				if (prevColIdx >= 0) setActiveCell({
					rowIdx,
					colKey: colOrder[prevColIdx]
				});
			}
		} else if (e.key === "ArrowRight") {
			if (e.target.selectionStart === e.target.value.length) {
				e.preventDefault();
				const nextColIdx = colIdx + 1;
				if (nextColIdx < colOrder.length) setActiveCell({
					rowIdx,
					colKey: colOrder[nextColIdx]
				});
			}
		} else if (e.key === "Tab") {
			e.preventDefault();
			if (e.shiftKey) {
				const prevColIdx = colIdx - 1;
				if (prevColIdx >= 0) setActiveCell({
					rowIdx,
					colKey: colOrder[prevColIdx]
				});
				else {
					const prevRowIdx = rowIdx - 1;
					if (prevRowIdx >= 0) setActiveCell({
						rowIdx: prevRowIdx,
						colKey: colOrder[colOrder.length - 1]
					});
				}
			} else {
				const nextColIdx = colIdx + 1;
				if (nextColIdx < colOrder.length) setActiveCell({
					rowIdx,
					colKey: colOrder[nextColIdx]
				});
				else {
					const nextRowIdx = rowIdx + 1;
					if (nextRowIdx < 96) setActiveCell({
						rowIdx: nextRowIdx,
						colKey: colOrder[0]
					});
				}
			}
		} else if (e.key === "Enter") {
			e.preventDefault();
			const nextRowIdx = rowIdx + 1;
			if (nextRowIdx < 96) setActiveCell({
				rowIdx: nextRowIdx,
				colKey
			});
			else setActiveCell(null);
		} else if (e.key === "Escape") {
			e.preventDefault();
			setActiveCell(null);
		}
	};
	const handleResyncSource = async (source) => {
		setDataLoading(true);
		const loadingToast = zt.loading(`Resyncing ${source} data...`);
		try {
			const payload = {
				start_time: startTime,
				end_time: endTime,
				source,
				entities: rows.map((r) => ({
					plant_id: r.plant_id,
					wbes_name: r.wbes_name,
					rtg_plant_id: r.rtg_plant_id
				}))
			};
			const res = await API.resyncSource(payload);
			if (res?.success) {
				zt.success(res.message || `Resynced ${source} data successfully!`, { id: loadingToast });
				await handleProcessReport();
			} else zt.error(`Resync failed: ${res?.error || "Unknown error"}`, { id: loadingToast });
		} catch (e) {
			console.error(e);
			zt.error(`Resync error: ${e.message}`, { id: loadingToast });
		} finally {
			setDataLoading(false);
		}
	};
	const getUniqueDatesInRange = (0, import_react.useCallback)(() => {
		if (!startTime || !endTime) return [];
		const dates = [];
		try {
			let curr = new Date(startTime.split("T")[0]);
			const end = new Date(endTime.split("T")[0]);
			while (curr <= end) {
				dates.push(curr.toISOString().split("T")[0]);
				curr.setDate(curr.getDate() + 1);
			}
		} catch (e) {
			console.error(e);
		}
		return dates;
	}, [startTime, endTime]);
	const loadRawEditorData = async (row, dateStr) => {
		setRawEditorLoading(true);
		try {
			const source = row.sched_src || row.schedule_source || "RTG";
			const wbesName = row.wbes_name || "";
			const pid = row.plant_id || "";
			const res = await API.getRawData(pid, dateStr, source, wbesName);
			if (res?.success) {
				setRawEditorWbesSchedule(res.wbes_schedule || Array(96).fill(0));
				setRawEditorWbesDC(res.wbes_dc || Array(96).fill(0));
				setRawEditorRtgSchedule(res.rtg_schedule || Array(96).fill(0));
				setRawEditorRtgDC(res.rtg_dc || Array(96).fill(0));
				setRawEditorActual(res.actual || Array(96).fill(0));
				setRawEditorScadaFileActual(res.scada_file_actual || Array(96).fill(0));
				setRawEditorScadaFileSchedule(res.scada_file_schedule || Array(96).fill(0));
				setRawEditorScadaFileDC(res.scada_file_dc || Array(96).fill(0));
			} else zt.error("Failed to load raw database data: " + (res?.error || "Unknown error"));
		} catch (e) {
			console.error(e);
			zt.error("Error loading raw data: " + e.message);
		} finally {
			setRawEditorLoading(false);
		}
	};
	const handleOpenRawDataEditor = async (row) => {
		setRawEditorRow(row);
		setRawEditorOpen(true);
		const defaultDate = getUniqueDatesInRange()[0] || today();
		setRawEditorDate(defaultDate);
		await loadRawEditorData(row, defaultDate);
	};
	const handleSaveRawData = async () => {
		if (!rawEditorRow) return;
		setRawEditorSaving(true);
		const saveToast = zt.loading("Saving custom raw data to database...");
		try {
			const source = rawEditorRow.sched_src || rawEditorRow.schedule_source || "RTG";
			const payload = {
				plant_id: rawEditorRow.plant_id,
				date: rawEditorDate,
				wbes_name: rawEditorRow.wbes_name || "",
				source,
				wbes_schedule: rawEditorWbesSchedule,
				wbes_dc: rawEditorWbesDC,
				rtg_schedule: rawEditorRtgSchedule,
				rtg_dc: rawEditorRtgDC,
				actual: rawEditorActual,
				scada_file_actual: rawEditorScadaFileActual,
				scada_file_schedule: rawEditorScadaFileSchedule,
				scada_file_dc: rawEditorScadaFileDC
			};
			const res = await API.saveRawData(payload);
			if (res?.success) {
				zt.success("Database raw data updated successfully!", { id: saveToast });
				setRawEditorOpen(false);
				await handleProcessReport();
			} else zt.error("Save failed: " + (res?.error || "Unknown error"), { id: saveToast });
		} catch (e) {
			console.error(e);
			zt.error("Error saving raw data: " + e.message, { id: saveToast });
		} finally {
			setRawEditorSaving(false);
		}
	};
	const updateRawEditorCell = (seriesKey, idx, value) => {
		const parsed = parseFloat(value);
		const nextValue = Number.isFinite(parsed) ? parsed : 0;
		({
			wbes_schedule: setRawEditorWbesSchedule,
			wbes_dc: setRawEditorWbesDC,
			rtg_schedule: setRawEditorRtgSchedule,
			rtg_dc: setRawEditorRtgDC,
			actual: setRawEditorActual,
			scada_file_actual: setRawEditorScadaFileActual,
			scada_file_schedule: setRawEditorScadaFileSchedule,
			scada_file_dc: setRawEditorScadaFileDC
		})[seriesKey]?.((prev) => {
			const next = [...prev];
			next[idx] = nextValue;
			return next;
		});
	};
	const handleRawEditorPaste = (e, startRow, startCol) => {
		const text = e.clipboardData?.getData("text/plain");
		if (!text || !text.includes("	") && !text.includes("\n")) return;
		e.preventDefault();
		const columns = [
			"actual",
			"scada_file_actual",
			"rtg_schedule",
			"wbes_schedule",
			"scada_file_schedule",
			"rtg_dc",
			"wbes_dc",
			"scada_file_dc"
		];
		const pasteRows = text.trimEnd().split(/\r?\n/).map((line) => line.split("	"));
		const updates = {
			wbes_schedule: [...rawEditorWbesSchedule],
			wbes_dc: [...rawEditorWbesDC],
			rtg_schedule: [...rawEditorRtgSchedule],
			rtg_dc: [...rawEditorRtgDC],
			actual: [...rawEditorActual],
			scada_file_actual: [...rawEditorScadaFileActual],
			scada_file_schedule: [...rawEditorScadaFileSchedule],
			scada_file_dc: [...rawEditorScadaFileDC]
		};
		pasteRows.forEach((row, rowOffset) => {
			const targetRow = startRow + rowOffset;
			if (targetRow >= 96) return;
			row.forEach((cell, colOffset) => {
				const targetCol = startCol + colOffset;
				const key = columns[targetCol];
				if (!key) return;
				const parsed = parseFloat(String(cell).replace(/,/g, ""));
				updates[key][targetRow] = Number.isFinite(parsed) ? parsed : 0;
			});
		});
		setRawEditorWbesSchedule(updates.wbes_schedule);
		setRawEditorWbesDC(updates.wbes_dc);
		setRawEditorRtgSchedule(updates.rtg_schedule);
		setRawEditorRtgDC(updates.rtg_dc);
		setRawEditorActual(updates.actual);
		setRawEditorScadaFileActual(updates.scada_file_actual);
		setRawEditorScadaFileSchedule(updates.scada_file_schedule);
		setRawEditorScadaFileDC(updates.scada_file_dc);
	};
	const copyRawSeries = (fromPrefix, toPrefix) => {
		if (fromPrefix === "wbes" && toPrefix === "rtg") {
			setRawEditorRtgSchedule([...rawEditorWbesSchedule]);
			setRawEditorRtgDC([...rawEditorWbesDC]);
		} else if (fromPrefix === "rtg" && toPrefix === "wbes") {
			setRawEditorWbesSchedule([...rawEditorRtgSchedule]);
			setRawEditorWbesDC([...rawEditorRtgDC]);
		}
	};
	const autoFillMissingRawValues = () => {
		const fillMissing = (primary, fallback) => primary.map((value, idx) => {
			const parsed = parseFloat(value);
			if (Number.isFinite(parsed) && parsed !== 0) return parsed;
			const fallbackParsed = parseFloat(fallback[idx]);
			return Number.isFinite(fallbackParsed) ? fallbackParsed : 0;
		});
		setRawEditorWbesSchedule((prev) => fillMissing(prev, rawEditorRtgSchedule));
		setRawEditorWbesDC((prev) => fillMissing(prev, rawEditorRtgDC));
		setRawEditorRtgSchedule((prev) => fillMissing(prev, rawEditorWbesSchedule));
		setRawEditorRtgDC((prev) => fillMissing(prev, rawEditorWbesDC));
	};
	const handleUploadClick = () => {
		fileInputRef.current?.click();
	};
	const handleFileChange = (e) => {
		const file = e.target.files?.[0];
		if (file) handleFileSelect(file);
		e.target.value = "";
	};
	const loadMapping = (0, import_react.useCallback)(async () => {
		setMapLoading(true);
		try {
			const res = await API.getFrequencyPlantMapping();
			setMapData((res?.data || []).map(normalizeMappingRow));
		} catch (e) {
			console.error(e);
			zt.error("Failed to load plant mapping configuration");
		} finally {
			setMapLoading(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		if (mapData.length > 0) setRows((prev) => {
			if (prev.length === 0) return reportRowsFromMapping(mapData);
			else return prev.map((r) => {
				const m = mapData.find((item) => String(item.plant_id ?? "") === String(r.plant_id ?? "") && String(item.STAGE_ID ?? "") === String(r.stage_id ?? ""));
				if (!m) return r;
				return {
					...r,
					sched_src: m.schedule_source || "RTG",
					dc_src: m.dc_source || "RTG",
					actual_source: m.actual_source || "RTG",
					type: m.type || (m.is_state ? "State" : "IPP"),
					stage_id: m.STAGE_ID || r.stage_id || "",
					stage_name: m.STAGE_NAME || r.stage_name || "",
					plant_name: formatPlantStageName({
						...r,
						plant_name: m.plant_name || r.plant_name,
						stage_name: m.STAGE_NAME || r.stage_name,
						stage_id: m.STAGE_ID || r.stage_id
					}),
					state: m.state_name || r.state || "",
					state_name: m.state_name || r.state_name || "",
					wbes_name: m.wbes_name || "",
					crms_utility_name: m.crms_utility_name || "",
					rtg_plant_id: m.rtg_plant_id || "",
					scada_key: m.scada_key || "",
					scada_header: m.scada_header || "",
					scada_schedule_key: m.scada_schedule_key || "",
					scada_schedule_header: m.scada_schedule_header || "",
					scada_dc_key: m.scada_dc_key || "",
					scada_dc_header: m.scada_dc_header || ""
				};
			});
		});
	}, [mapData]);
	(0, import_react.useEffect)(() => {
		loadMapping();
	}, [loadMapping]);
	(0, import_react.useEffect)(() => {
		let active = true;
		const checkStatus = async () => {
			if (!useDatabase) {
				setRtgStatusLoading(false);
				setRtgStatusOk(false);
				setRtgStatusMsg("Uploaded events use the SCADA workbook only.");
				return;
			}
			setRtgStatusLoading(true);
			try {
				const res = await API.checkRtgStatus(startTime, endTime);
				if (active) {
					if (res?.success) {
						setRtgStatusOk(res.all_available);
						setRtgStatusMsg(res.message);
					} else {
						setRtgStatusOk(false);
						setRtgStatusMsg(res?.error ? `Error: ${res.error}` : "Error checking RTG status");
					}
				}
			} catch (err) {
				if (active) {
					setRtgStatusOk(false);
					setRtgStatusMsg("Failed to check COMPASS actuals status.");
				}
			} finally {
				if (active) setRtgStatusLoading(false);
			}
		};
		checkStatus();
		return () => {
			active = false;
		};
	}, [
		startTime,
		endTime,
		useDatabase
	]);
	const updateRowField = (plantId, field, value) => {
		setRows((prev) => prev.map((r) => {
			if (r.plant_id === plantId) {
				const updated = {
					...r,
					[field]: value
				};
				if (field === "actual" || field === "schedule") updated.deviation = (updated.actual ?? 0) - (updated.schedule ?? 0);
				if (field === "actual" || field === "dc") updated.pct_dc = updated.dc ? (updated.actual ?? 0) / updated.dc * 100 : 0;
				return updated;
			}
			return r;
		}));
	};
	const buildUploadDetails = (reportRows) => {
		const metric = (values = []) => {
			const nums = (values || []).map((value) => Number(value)).filter((value) => Number.isFinite(value));
			const nonZero = nums.filter((value) => value !== 0);
			const avg = nums.length ? nums.reduce((sum, value) => sum + value, 0) / nums.length : null;
			return {
				count: nums.length,
				nonZero: nonZero.length,
				avg,
				ok: nonZero.length > 0
			};
		};
		return (reportRows || []).map((row) => ({
			plant_id: row.plant_id,
			plant_name: row.plant_name || row.STAGE_NAME || "",
			type: row.is_state ? "State" : "Generator",
			wbes_name: row.wbes_name || "",
			rtg_plant_id: row.rtg_plant_id || row.plant_id || "",
			scada_key: row.scada_key || "",
			scada_schedule_key: row.scada_schedule_key || "",
			scada_dc_key: row.scada_dc_key || "",
			actual_source: String(row.actual_source || "SCADA").startsWith("SCADA") ? "SCADA" : row.actual_source,
			sched_src: String(row.sched_src || row.schedule_source || "SCADA").startsWith("SCADA") ? "SCADA" : row.sched_src || row.schedule_source,
			dc_src: String(row.dc_src || row.dc_source || "SCADA").startsWith("SCADA") ? "SCADA" : row.dc_src || row.dc_source,
			update_actual: true,
			update_schedule: true,
			update_dc: true,
			actual_metric: metric(row.series?.actual),
			schedule_metric: metric(row.series?.schedule),
			dc_metric: metric(row.series?.dc),
			deviation_metric: metric(row.series?.deviation)
		}));
	};
	const ensureEventNameDraft = (fileObject) => {
		if (eventNameDraft.trim()) return;
		setEventNameDraft(eventDurationName());
	};
	const loadCrmsMessages = (0, import_react.useCallback)(async (rangeStart = startTime, rangeEnd = endTime, fallbackRows = []) => {
		if (!rangeStart || !rangeEnd) return [];
		setCrmsStatus({
			loading: true,
			error: "",
			fetched: false
		});
		const fallbackMessages = uniqueCrmsItems(fallbackRows.flatMap((row) => row.crms_messages || []), (item) => `${item.message_no || ""}|${item.timestamp || item.message_date || ""}`);
		const fallbackTransmission = uniqueCrmsItems(fallbackRows.flatMap((row) => row.transmission_line_events || []), (item) => `${item.line_name || ""}|${item.timestamp || ""}|${(item.owners || []).join(",")}`);
		if (fallbackRows.length) {
			setCrmsMessages(fallbackMessages);
			setTransmissionLineEvents(fallbackTransmission);
		}
		try {
			const [messageResult, lineResult] = await Promise.allSettled([API.getFrequencyCrmsMessages(rangeStart, rangeEnd), API.getFrequencyCrmsTransmissionLines(rangeStart, rangeEnd)]);
			const messageResponse = messageResult.status === "fulfilled" ? messageResult.value : null;
			const lineResponse = lineResult.status === "fulfilled" ? lineResult.value : null;
			const nextMessages = messageResponse?.success && Array.isArray(messageResponse.messages) ? messageResponse.messages : fallbackMessages;
			const nextTransmission = lineResponse?.success && Array.isArray(lineResponse.events) ? lineResponse.events : fallbackTransmission;
			setCrmsMessages(nextMessages);
			setTransmissionLineEvents(nextTransmission);
			const errors = [!messageResponse?.success ? messageResponse?.error || "Violation messages unavailable" : "", !lineResponse?.success ? lineResponse?.error || "Transmission-line events unavailable" : ""].filter(Boolean);
			setCrmsStatus({
				loading: false,
				error: errors.join("; "),
				fetched: true
			});
			if (errors.length && !fallbackMessages.length && !fallbackTransmission.length) zt.error(errors.join("; "));
			return nextMessages;
		} catch (error) {
			const message = error?.message || "CRMS messages could not be loaded.";
			setCrmsMessages(fallbackMessages);
			setTransmissionLineEvents(fallbackTransmission);
			setCrmsStatus({
				loading: false,
				error: message,
				fetched: true
			});
			zt.error(message);
			return [];
		}
	}, [startTime, endTime]);
	const runSSEReport = async (fileId, fileObject, overrideRows = rows, context = {}) => {
		const reportStart = context.start_time ?? startTime;
		const reportEnd = context.end_time ?? endTime;
		const reportType = context.event_type ?? eventType;
		const reportEventId = context.event_id ?? selectedEventId;
		const generationComparison = context.include_generation_comparison ?? includeGenerationComparison;
		const isHistoricalRun = fileId === "database" && !!reportEventId;
		const selectedEvent = availableEvents.find((item) => item.event_id === reportEventId);
		setDataLoading(true);
		setShowLogsModal(true);
		setLogsModalStatus("running");
		setLogsRunMode(isHistoricalRun ? "historical" : "report");
		setLogsErrorDetails("");
		setSyncLogs([
			"🚀 [SYSTEM] Initializing EventSource (SSE) pipeline...",
			"⏳ [SYSTEM] Selected Period: " + reportStart + " to " + reportEnd,
			"⏳ [SYSTEM] Dispatching job parameters: file_id = " + fileId
		]);
		if (isHistoricalRun) setSyncLogs([
			"[MONGO] Preparing saved historical event load...",
			"[MONGO] Event: " + (selectedEvent?.name || reportEventId),
			"[MONGO] Saved period: " + reportStart + " to " + reportEnd,
			generationComparison ? "[SOURCE] Dated generation workbook comparison will be refreshed." : "[MONGO] Loading stored event series only."
		]);
		let jobRes;
		try {
			jobRes = await API.createFrequencyReportJob(fileId, reportStart, reportEnd, overrideRows, fileId === "database" ? reportEventId : "", reportType, isHistoricalRun && generationComparison);
		} catch (err) {
			console.error("SSE job creation failed:", err);
			setSyncLogs((prev) => [...prev, "❌ [ERROR] Could not create backend report job."]);
			setLogsErrorDetails(err?.response?.data?.detail || err.message || "Backend job creation failed.");
			setLogsModalStatus("error");
			zt.dismiss();
			zt.error("Could not start report job.");
			setDataLoading(false);
			context.onError?.(err);
			return;
		}
		if (!jobRes?.success || !jobRes?.job_id) {
			const errorMsg = jobRes?.error || "Backend did not return a report job id.";
			setSyncLogs((prev) => [...prev, `❌ [ERROR] ${errorMsg}`]);
			setLogsErrorDetails(errorMsg);
			setLogsModalStatus("error");
			zt.dismiss();
			zt.error("Could not start report job.");
			setDataLoading(false);
			context.onError?.(new Error(errorMsg));
			return;
		}
		const sseUrl = API.getSSEUrl(jobRes.job_id);
		const eventSource = new EventSource(sseUrl);
		eventSource.onmessage = (event) => {
			try {
				const data = JSON.parse(event.data);
				if (data.step) setSyncLogs((prev) => [...prev, `⏳ [Step ${data.step}] ${data.message}`]);
				else if (data.complete) {
					eventSource.close();
					const result = data.result;
					if (result.success) {
						const normalizedRows = (result.rows || []).map(normalizeReportRow);
						setRows(normalizedRows);
						if (result.generation_comparison_refreshed) {
							const westBengalRow = normalizedRows.find((row) => row.is_state && /WEST\s*BENGAL|^WB$/i.test(String(row.state || row.state_name || row.plant_name || "")));
							if (westBengalRow?.plant_id) setExpandedRowIds((current) => current.includes(westBengalRow.plant_id) ? current : [...current, westBengalRow.plant_id]);
						}
						if (result.report_notes) {
							setIntroDesc(result.report_notes.executive_summary || "");
							setStateDesc(result.report_notes.state_drawal_compliance || "");
							setGenDesc(result.report_notes.generator_scheduling_compliance || "");
							setStateObservation(result.report_notes.state_observation || result.report_notes.auto_state_observation || "");
							setGeneratorObservation(result.report_notes.generator_observation || result.report_notes.auto_generator_observation || "");
						}
						loadCrmsMessages(reportStart, reportEnd, normalizedRows);
						if (result.event_type) setEventType(result.event_type);
						setUploadDetailRows(buildUploadDetails(normalizedRows));
						setWbesLoaded(fileId === "database");
						setRtgLoaded(fileId === "database");
						setScadaLoaded(true);
						if (!result.from_saved_event) setScadaFile(fileObject);
						if (context.onComplete) setEventNameDraft(`${reportType === "high" ? "High" : "Low"} Freq ${reportStart.slice(0, 10)} (${reportStart.slice(11)}-${reportEnd.slice(11)})`);
						else ensureEventNameDraft(fileObject);
						setShowLogsModal(false);
						setShowUploadDetailsModal(!result.from_saved_event || (result.missing_sources || []).length > 0);
						setSyncLogs((prev) => [
							...prev,
							"✅ [SYSTEM] SSE Compliance report compilation successful!",
							...result.logs || []
						]);
						setLogsModalStatus("success");
						zt.dismiss();
						if (result.from_saved_event && (result.missing_sources || []).length > 0) zt.error(`Loaded from Mongo. Missing source data for ${result.missing_sources.length} plant/source groups.`);
						else zt.success(result.from_saved_event ? result.generation_comparison_refreshed ? "Historical event loaded with generation comparison." : "Historical event loaded from Mongo." : "Report compiled successfully!");
						showModernPopup({
							type: result.missing_sources?.length ? "warning" : "success",
							title: result.from_saved_event ? "Historical Event Loaded" : "Report Compiled",
							subtitle: `${result.rows?.length || 0} Entities Loaded`,
							description: result.missing_sources?.length ? "Some saved source data is missing. Use the details table to decide what to fetch." : result.generation_comparison_refreshed ? "Saved data and dated generation comparison loaded successfully." : "Data loaded successfully."
						});
						setDataLoading(false);
						context.onComplete?.(result);
					} else {
						eventSource.close();
						const errorMsg = result.error || "Unknown error";
						setSyncLogs((prev) => [...prev, `❌ [ERROR] Report generation failed: ${errorMsg}`]);
						setLogsErrorDetails(result.traceback || "No traceback returned.");
						setLogsModalStatus("error");
						zt.dismiss();
						zt.error("Compilation failed: " + errorMsg);
						setDataLoading(false);
						context.onError?.(new Error(errorMsg));
					}
				} else if (data.success === false) {
					eventSource.close();
					const errorMsg = data.error || "Unknown error";
					setSyncLogs((prev) => [...prev, `❌ [ERROR] Report execution failed: ${errorMsg}`]);
					setLogsErrorDetails(data.traceback || "No traceback returned.");
					setLogsModalStatus("error");
					zt.dismiss();
					zt.error("Execution failed: " + errorMsg);
					setDataLoading(false);
					context.onError?.(new Error(errorMsg));
				}
			} catch (err) {
				console.error("SSE parse error:", err);
				if (context.onError) {
					eventSource.close();
					setDataLoading(false);
					context.onError(err);
				}
			}
		};
		eventSource.onerror = (err) => {
			console.error("SSE Connection error:", err);
			eventSource.close();
			setSyncLogs((prev) => [...prev, "❌ [CONNECTION ERROR] EventSource disconnected unexpectedly."]);
			setLogsModalStatus("error");
			zt.dismiss();
			zt.error("SSE connection failed.");
			setDataLoading(false);
			context.onError?.(/* @__PURE__ */ new Error("SSE connection failed."));
		};
	};
	const activateSelectedPeriod = (event) => {
		setStartTime(event.start_time);
		setEndTime(event.end_time);
		setEventType(event.event_type);
		setScadaFile(event.file);
		setUseDatabase(Boolean(event.stored_event_id));
		setSelectedEventId(event.stored_event_id || "");
		setSelectedDbDate("");
		setEventNameDraft(`${event.event_type === "high" ? "High" : "Low"} Freq ${event.start_time.slice(0, 10)} (${event.start_time.slice(11)}-${event.end_time.slice(11)})`);
		setTab("report");
		setExpandedRowIds([]);
		setSelectedExportStateIds([]);
		setSelectedExportGeneratorIds([]);
	};
	const analyzeSelectedPeriod = async (event) => {
		setAnalysisMode("event");
		const analysisRows = reportRowsFromMapping(mapData);
		if (!analysisRows.length) throw new Error("Plant mapping is still loading. Retry analysis when it is ready.");
		activateSelectedPeriod(event);
		setStateObservation("");
		setGeneratorObservation("");
		return new Promise((resolve, reject) => {
			runSSEReport(event.stored_event_id ? "database" : event.file_id, event.file, analysisRows, {
				event_id: event.stored_event_id || "",
				include_generation_comparison: false,
				start_time: event.start_time,
				end_time: event.end_time,
				event_type: event.event_type,
				onComplete: resolve,
				onError: reject
			}).catch(reject);
		});
	};
	const viewSelectedPeriodResult = (event) => {
		if (!event.result) return;
		activateSelectedPeriod(event);
		const restoredRows = (event.result.rows || []).map(normalizeReportRow);
		setRows(restoredRows);
		setUploadDetailRows(buildUploadDetails(restoredRows));
		setWbesLoaded(false);
		setRtgLoaded(false);
		setScadaLoaded(true);
		const notes = event.result.report_notes || {};
		setIntroDesc(notes.executive_summary || "");
		setStateDesc(notes.state_drawal_compliance || "");
		setGenDesc(notes.generator_scheduling_compliance || "");
		setStateObservation(notes.state_observation || notes.auto_state_observation || "");
		setGeneratorObservation(notes.generator_observation || notes.auto_generator_observation || "");
		loadCrmsMessages(event.start_time, event.end_time, restoredRows);
	};
	const handleFileSelect = async (file) => {
		setDataLoading(true);
		const loadingToast = zt.loading("Uploading SCADA file to workspace...");
		try {
			const uploadRes = await API.uploadTempFile(file);
			if (uploadRes?.success && uploadRes.file_id) {
				zt.success("File uploaded! Starting processing...", { id: loadingToast });
				const uploadRows = (rows.length ? rows : reportRowsFromMapping(mapData)).map((row) => ({
					...row,
					actual_source: "SCADA",
					sched_src: "SCADA",
					schedule_source: "SCADA",
					dc_src: "SCADA",
					dc_source: "SCADA"
				}));
				if (!uploadRows.length) {
					zt.error("Plant mapping is still loading. Please upload the file again.", { id: loadingToast });
					setDataLoading(false);
					return;
				}
				setRows(uploadRows);
				await runSSEReport(uploadRes.file_id, file, uploadRows);
			} else {
				zt.error("File upload failed: " + (uploadRes?.error || "Unknown error"), { id: loadingToast });
				setDataLoading(false);
			}
		} catch (err) {
			console.error(err);
			zt.error("Error uploading SCADA file: " + err.message, { id: loadingToast });
			setDataLoading(false);
		}
	};
	const handleProcessReport = async () => {
		setStateObservation("");
		setGeneratorObservation("");
		if (useDatabase) {
			await runSSEReport("database", null);
			return;
		}
		if (!scadaFile) {
			zt.error("Please upload a frequency Excel file first.");
			return;
		}
		setDataLoading(true);
		const loadingToast = zt.loading("Preparing report recalculation...");
		try {
			const uploadRes = await API.uploadTempFile(scadaFile);
			if (uploadRes?.success && uploadRes.file_id) {
				zt.success("Re-sync initialized...", { id: loadingToast });
				await runSSEReport(uploadRes.file_id, scadaFile);
			} else {
				zt.error("Failed to upload active workspace file: " + (uploadRes?.error || "Unknown error"), { id: loadingToast });
				setDataLoading(false);
			}
		} catch (err) {
			console.error(err);
			zt.error("Error during report recalculation: " + err.message, { id: loadingToast });
			setDataLoading(false);
		}
	};
	const [showAuditPanel, setShowAuditPanel] = (0, import_react.useState)(false);
	const mappingFileInputRef = (0, import_react.useRef)(null);
	const saveBlobToFile = async (blob, filename) => {
		if (!(blob instanceof Blob)) throw new Error("Backend did not return a downloadable file.");
		if (blob.type?.includes("application/json")) {
			const text = await blob.text();
			try {
				const parsed = JSON.parse(text);
				throw new Error(parsed.error || parsed.message || text);
			} catch (jsonErr) {
				if (jsonErr.message && jsonErr.message !== text) throw jsonErr;
				throw new Error(text || "Backend returned an error response.");
			}
		}
		if (blob.size === 0) throw new Error("Downloaded file is empty.");
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = filename;
		a.style.display = "none";
		document.body.appendChild(a);
		a.click();
		a.remove();
		setTimeout(() => URL.revokeObjectURL(url), 1e3);
	};
	const updateUploadDetailRow = (plantId, field, value) => {
		setUploadDetailRows((prev) => prev.map((item) => item.plant_id === plantId ? {
			...item,
			[field]: value
		} : item));
	};
	const applyUploadSourceSetup = async () => {
		const detailByPlant = Object.fromEntries(uploadDetailRows.map((item) => [item.plant_id, item]));
		const nextRows = rows.map((row) => {
			const detail = detailByPlant[row.plant_id];
			if (!detail) return row;
			return {
				...row,
				actual_source: detail.update_actual ? detail.actual_source : row.actual_source,
				sched_src: detail.update_schedule ? detail.sched_src : row.sched_src,
				schedule_source: detail.update_schedule ? detail.sched_src : row.schedule_source,
				dc_src: detail.update_dc ? detail.dc_src : row.dc_src,
				dc_source: detail.update_dc ? detail.dc_src : row.dc_source
			};
		});
		setRows(nextRows);
		setShowUploadDetailsModal(false);
		const toastId = zt.loading("Applying source setup...");
		try {
			if (useDatabase) {
				zt.success("Source setup applied. Recalculating database event...", { id: toastId });
				await runSSEReport("database", null, nextRows);
				return;
			}
			if (!scadaFile) {
				zt.success("Source setup applied", { id: toastId });
				return;
			}
			const uploadRes = await API.uploadTempFile(scadaFile);
			if (uploadRes?.success && uploadRes.file_id) {
				zt.success("Source setup applied. Recalculating uploaded file...", { id: toastId });
				await runSSEReport(uploadRes.file_id, scadaFile, nextRows);
			} else zt.error("Could not re-upload active file for recalculation.", { id: toastId });
		} catch (e) {
			console.error(e);
			zt.error("Could not apply source setup: " + e.message, { id: toastId });
		}
	};
	const handleExportMapping = async () => {
		const loadingToast = zt.loading("Downloading mappings Excel...");
		try {
			const blob = await API.exportMapping();
			const url = URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = url;
			a.download = `frequency_mapping_export.xlsx`;
			a.click();
			URL.revokeObjectURL(url);
			zt.success("Mappings Excel downloaded successfully", { id: loadingToast });
		} catch (e) {
			console.error(e);
			zt.error("Failed to export mapping: " + e.message, { id: loadingToast });
		}
	};
	const handleImportMappingClick = () => {
		mappingFileInputRef.current?.click();
	};
	const handleMappingFileChange = async (e) => {
		const file = e.target.files?.[0];
		if (file) {
			const loadingToast = zt.loading("Importing mappings Excel...");
			try {
				const res = await API.importMapping(file);
				if (res?.success) {
					zt.success(res.message || "Mappings imported successfully", { id: loadingToast });
					await loadMapping();
				} else {
					const errs = res.errors || ["Unknown error during import"];
					zt.error("Import failed:\n" + errs.slice(0, 3).join("\n"), {
						id: loadingToast,
						duration: 6e3
					});
				}
			} catch (err) {
				console.error(err);
				zt.error("Import failed: " + err.message, { id: loadingToast });
			}
		}
		e.target.value = "";
	};
	const saveMapping = async (dirtyRows) => {
		setSaving(true);
		const saveToast = zt.loading("Saving configuration changes...");
		try {
			const res = await API.saveFrequencyPlantMapping(dirtyRows);
			if (!res?.success) throw new Error(res?.error || "Mapping save failed");
			zt.success(`Plant mapping updated (${res.matched ?? dirtyRows.length} matched)`, { id: saveToast });
			await loadMapping();
		} catch (e) {
			console.error(e);
			zt.error("Failed to save mapping changes", { id: saveToast });
		} finally {
			setSaving(false);
		}
	};
	const waitForHiddenCharts = () => new Promise((resolve) => {
		requestAnimationFrame(() => {
			requestAnimationFrame(resolve);
		});
	});
	const buildInteractiveChartsHtml = (selectedRows, reportContext = {}) => {
		const htmlTitle = reportContext.title ?? eventDurationName();
		const htmlStart = reportContext.start_time ?? startTime;
		const htmlEnd = reportContext.end_time ?? endTime;
		const htmlFrequency = reportContext.frequencyRow === void 0 ? systemFrequencyRow : reportContext.frequencyRow;
		const escapeTitle = (text) => String(text).replace(/[&<>"']/g, (c) => ({
			"&": "&amp;",
			"<": "&lt;",
			">": "&gt;",
			"\"": "&quot;",
			"'": "&#39;"
		})[c]);
		const chartRows = selectedRows.filter((row) => row.series?.timestamps?.length > 0 && !row.is_frequency).map((row) => ({
			plant_id: row.plant_id,
			entity_id: row.entity_id,
			plant_name: row.plant_name || row.entity || row.state || row.plant_id,
			is_state: !!row.is_state,
			type: row.type || (row.is_state ? "state" : "generator"),
			annexure_thresholds: row.annexure_thresholds,
			event_type: row.event_type || eventType,
			series: {
				timestamps: row.series?.timestamps || [],
				frequency: row.series?.frequency || [],
				deviation: row.series?.deviation || [],
				purulia_psp_net: row.series?.purulia_psp_net || [],
				generation_categories: row.series?.generation_categories || {},
				schedule: row.series?.schedule || [],
				actual: row.series?.actual || [],
				dc: row.series?.dc || []
			},
			crms_messages: row.crms_messages || [],
			transmission_line_events: row.transmission_line_events || []
		}));
		const payload = JSON.stringify({
			title: htmlTitle,
			start_time: htmlStart,
			end_time: htmlEnd,
			includeFrequency: reportContext.chartKinds ? reportContext.chartKinds.includes("System Frequency") : reportContext.captureAll || exportIncludeFrequencyPlot,
			includeDeviation: reportContext.chartKinds ? reportContext.chartKinds.includes("Annexure - Deviation / Frequency") : reportContext.captureAll || exportIncludeDeviationPlot,
			includeStateScheduleActual: reportContext.chartKinds ? reportContext.chartKinds.includes("Annexure - State Schedule / Actual") : reportContext.captureAll || exportIncludeStateScheduleActualPlot,
			includeGeneratorScheduleActual: reportContext.chartKinds ? reportContext.chartKinds.includes("Annexure - Generator Schedule / Actual") : reportContext.captureAll || exportIncludeGeneratorScheduleActualPlot,
			includeGenerationComparison: !reportContext.chartKinds || reportContext.chartKinds.includes("Generation comparison"),
			frequencyRow: htmlFrequency ? {
				plant_id: htmlFrequency.plant_id,
				plant_name: "System Frequency",
				event_type: htmlFrequency.event_type || eventType,
				series: {
					timestamps: htmlFrequency.series?.timestamps || [],
					frequency: htmlFrequency.series?.frequency || []
				}
			} : null,
			rows: chartRows,
			hideHeading: !!reportContext.hideHeading
		}).replace(/</g, "\\u003c");
		return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeTitle(htmlTitle)} - Annexure Charts</title>
  <script src="https://cdn.jsdelivr.net/npm/echarts@5/dist/echarts.min.js"><\/script>
  <style>
    body { margin: 0; font-family: Inter, Arial, sans-serif; color: #0f172a; background: #f4f8fb; }
    header { position: sticky; top: 0; z-index: 5; background: #ffffff; border-bottom: 1px solid #d8e4ef; padding: 14px 20px; box-shadow: 0 8px 20px rgba(15, 23, 42, 0.05); }
    h1 { margin: 0 0 3px; font-size: 18px; font-weight: 900; }
    .meta { color: #64748b; font-size: 12px; font-weight: 700; }
    main { padding: 16px; display: grid; gap: 14px; }
    .card { background: #fff; border: 1px solid #d8e4ef; border-radius: 10px; padding: 12px; box-shadow: 0 8px 24px rgba(15, 23, 42, 0.055); }
    .card-title { display: flex; justify-content: space-between; gap: 12px; align-items: baseline; margin-bottom: 8px; }
    .card-title h2 { margin: 0; font-size: 14px; font-weight: 900; }
    details.card { padding: 0; overflow: hidden; }
    details.card > summary { cursor: pointer; list-style: none; padding: 13px 14px; display: flex; justify-content: space-between; gap: 12px; align-items: center; background: #fff; }
    details.card > summary::-webkit-details-marker { display: none; }
    details.card > summary::before { content: "▸"; color: #03624c; font-size: 18px; font-weight: 900; transition: transform .15s ease; }
    details.card > summary h2 { margin: 0; font-size: 14px; font-weight: 900; flex: 1; }
    details.card[open] > summary::before { transform: rotate(90deg); }
    details.card[open] > summary { border-bottom: 1px solid #d8e4ef; }
    details.card .chart-wrap { padding: 10px 12px 12px; }
    .axis-controls { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; padding: 2px 2px 8px; color: #475569; font-size: 11px; }
    .axis-controls strong { color: #0f172a; }
    .axis-controls button { border: 1px solid #93c5fd; border-radius: 999px; padding: 3px 8px; background: #eff6ff; color: #1d4ed8; font-weight: 800; cursor: pointer; }
    .axis-controls button.secondary { border-color: #059669; background: #ecfdf5; color: #047857; }
    .badge { border-radius: 999px; padding: 3px 8px; font-size: 11px; font-weight: 900; background: #eef2ff; color: #4338ca; }
    .chart { width: 100%; height: 520px; }
    .small { height: 380px; }
    .empty { padding: 28px; text-align: center; color: #64748b; font-weight: 800; background: #fff; border: 1px dashed #b9c9db; border-radius: 10px; }
    @media print { @page { size: A4 landscape; margin: 10mm; } header { position: static; } .card { break-inside: avoid; box-shadow: none; } }
  </style>
</head>
<body>
  <header${reportContext.hideHeading ? " style=\"display:none\"" : ""}>
    <h1>${reportContext.title ? escapeTitle(htmlTitle) : "Annexure: Frequency Event Plots"}</h1>
    <div class="meta">${escapeTitle(htmlStart)} to ${escapeTitle(htmlEnd)} | Hover chart lines and CRMS pins for details</div>
  </header>
  <main id="charts"></main>
  <script>
    const report = ${payload};
    const root = document.getElementById("charts");
    const CHART_FONT = 18;
    const SMALL_FONT = 16;
    const TITLE_FONT = 21;
    const TITLE_TOP = 10;
    const LEGEND_TOP = 80;
    const GRID_TOP = 122;
    const GRID_BOTTOM = 92;
    const ZOOM_HEIGHT = 20;
    const clean = (arr) => (Array.isArray(arr) ? arr.map((v) => Number.isFinite(Number(v)) ? Number(v) : null) : []);
    const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c]));
    const parseTs = (v) => {
      const d = new Date(String(v || "").replace(" ", "T"));
      return Number.isNaN(d.getTime()) ? null : d;
    };
    const fmtTime = (ts) => {
      const raw = String(ts || "").replace("T", " ");
      const parts = raw.split(" ");
      if (parts.length < 2) return raw;
      const date = parts[0].split("-");
      const time = parts[1].split(":");
      if (date.length < 3 || time.length < 2) return raw;
      return date[2] + "-" + date[1] + "-" + date[0].slice(-2) + " " + time[0] + ":" + time[1];
    };
    const fmtAxisTime = (ts) => {
      const raw = String(ts || "").replace("T", " ");
      const timePart = raw.split(" ")[1] || "";
      const time = timePart.split(":");
      if (time.length < 2) return raw;
      return time[0] + ":" + time[1];
    };
    const categoryColors = {
      "alert": "#FACC15",
      "emergency": "#F97316",
      "extreme emergency": "#DC2626",
      "non-compliance": "#111827",
      "noncompliance": "#111827",
    };
    const categoryOrder = ["Alert", "Emergency", "Extreme Emergency", "Non-compliance"];
    const crmsCategory = (message) => {
      const raw = Array.isArray(message.category) ? message.category[0] : message.category;
      return String(raw || message.violation_type || "Message").trim();
    };
    const crmsLegendName = (message) => categoryOrder.find((item) => item.toLowerCase() === crmsCategory(message).toLowerCase()) || crmsCategory(message);
    const crmsColor = (message) => categoryColors[crmsCategory(message).toLowerCase()] || "#2563EB";
    const crmsIssueTime = (message) => {
      const raw = String(message.message_date || message.timestamp || "");
      const timePart = raw.includes(" ") ? raw.split(" ")[1] : raw.includes("T") ? raw.split("T")[1] : raw;
      const parts = String(timePart || "").split(":");
      return parts[0] && parts[1] ? parts[0] + ":" + parts[1] + " hrs" : raw;
    };
    const messageSymbol = "path://M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z";
    const towerSymbol = "path://M11 1h2l1.4 5H18v2h-3l1 4H20v2h-3.4L19 23h-3l-.8-3H8.8L8 23H5l2.4-9H4v-2h4l1-4H6V6h3.6L11 1zm-.4 7-1 4h4.8l-1-4h-2.8zm-1.5 6-1 4h5.8l-1-4H9.1z";
    const nearestMarkerData = (row, devs, actuals) => {
      const timestamps = row.series.timestamps || [];
      const parsed = timestamps.map(parseTs);
      const first = parsed.find(Boolean);
      const last = [...parsed].reverse().find(Boolean);
      if (!first || !last) return [];
      return (row.crms_messages || []).map((msg, idx) => {
        const mt = parseTs(msg.timestamp || msg.message_date);
        if (!mt || mt < first || mt > last) return null;
        let nearest = -1;
        let diff = Infinity;
        parsed.forEach((ts, i) => {
          if (!ts) return;
          const d = Math.abs(ts.getTime() - mt.getTime());
          if (d < diff) { diff = d; nearest = i; }
        });
        if (nearest < 0) return null;
        const base = devs[nearest] ?? actuals[nearest] ?? 0;
        return { value: [timestamps[nearest], base + ((idx % 5) - 2) * 8], crms: msg };
      }).filter(Boolean);
    };
    const markerSeriesByCategory = (markers) => {
      const grouped = new Map();
      markers.forEach((marker) => {
        const name = crmsLegendName(marker.crms || {});
        if (!grouped.has(name)) grouped.set(name, []);
        grouped.get(name).push(marker);
      });
      return Array.from(grouped.entries()).sort(([a], [b]) => {
        const ai = categoryOrder.indexOf(a);
        const bi = categoryOrder.indexOf(b);
        return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi) || a.localeCompare(b);
      }).map(([name, data]) => ({
        name,
        type: "scatter",
        data,
        yAxisIndex: 0,
        symbol: messageSymbol,
        symbolSize: 30,
        itemStyle: { color: crmsColor({ category: name }), borderColor: "#fff", borderWidth: 2 },
        label: { show: false },
        tooltip: { trigger: "item", formatter: (p) => crmsHtml(p.data?.crms || {}) },
        z: 20,
      }));
    };
    const transmissionMarkers = (row, devs) => {
      const timestamps = row.series.timestamps || [];
      const parsed = timestamps.map(parseTs);
      const first = parsed.find(Boolean);
      const last = [...parsed].reverse().find(Boolean);
      if (!first || !last) return [];
      return (row.transmission_line_events || []).map((event, idx) => {
        const mt = parseTs(event.timestamp || event.outage_date_time);
        if (!mt || mt < first || mt > last) return null;
        let nearest = -1;
        let diff = Infinity;
        parsed.forEach((ts, i) => {
          if (!ts) return;
          const d = Math.abs(ts.getTime() - mt.getTime());
          if (d < diff) { diff = d; nearest = i; }
        });
        if (nearest < 0) return null;
        return { value: [timestamps[nearest], (devs[nearest] ?? 0) + ((idx % 4) - 1.5) * 8], transmission: event };
      }).filter(Boolean);
    };
    const crmsHtml = (message) => {
      const category = crmsCategory(message);
      const color = crmsColor(message);
      let html = '<div style="font-size:16px;line-height:1.4;min-width:280px">';
      html += '<div style="font-weight:900;color:' + color + ';margin-bottom:4px">' + esc(category) + '</div>';
      html += '<div><span style="color:#64748B">Issue time:</span> ' + esc(crmsIssueTime(message)) + '</div>';
      if (message.message_no) html += '<div><span style="color:#64748B">Message no:</span> ' + esc(message.message_no) + '</div>';
      if (message.issued_by) html += '<div><span style="color:#64748B">Issued by:</span> ' + esc(message.issued_by) + '</div>';
      if (message.remarks) html += '<div style="margin-top:4px;color:#334155;font-weight:800">' + esc(message.remarks) + '</div>';
      html += '</div>';
      return html;
    };
    const transmissionHtml = (event) => {
      let html = '<div style="font-size:16px;line-height:1.4;min-width:300px">';
      html += '<div style="font-weight:900;color:#050505;margin-bottom:4px">Transmission Line — Physical Regulation</div>';
      html += '<div style="font-weight:900">' + esc(event.line_name || 'Transmission line') + '</div>';
      html += '<div><span style="color:#64748B">Time:</span> ' + esc(event.timestamp || event.outage_date_time || '-') + '</div>';
      if (event.owners?.length) html += '<div><span style="color:#64748B">Owner(s):</span> ' + esc(event.owners.join(', ')) + '</div>';
      if (event.agency_name) html += '<div><span style="color:#64748B">Agency:</span> ' + esc(event.agency_name) + '</div>';
      html += '</div>';
      return html;
    };
    const eventMeta = (row) => {
      const high = row.event_type === "high";
      const type = row.is_state ? "state" : "generator";
      if (high && type === "state") {
        return {
          threshold: 50.05,
          isEvent: (f) => f > 50.05,
          isHelping: (d) => d > 0,
          helping: { color: "rgba(234,179,8,0.30)", label: "Helping Grid (Gold Shade)" },
          adverse: { color: "rgba(6,182,212,0.30)", label: "Under Drawal (Cyan Shade)" },
        };
      }
      if (high) {
        return {
          threshold: 50.05,
          isEvent: (f) => f > 50.05,
          isHelping: (d) => d < 0,
          helping: { color: "rgba(16,185,129,0.30)", label: "Helping Grid (Green Shade)" },
          adverse: { color: "rgba(249,115,22,0.32)", label: "Over Injection (Orange Shade)" },
        };
      }
      return {
        threshold: 49.9,
        isEvent: (f) => f < 49.9,
        isHelping: (d) => (type === "state" ? d < 0 : d > 0),
        helping: type === "state"
          ? { color: "rgba(6,182,212,0.30)", label: "Helping Grid (Cyan Shade)" }
          : { color: "rgba(16,185,129,0.30)", label: "Helping Grid (Green Shade)" },
        adverse: {
          color: type === "state" ? "rgba(234,179,8,0.30)" : "rgba(249,115,22,0.32)",
          label: type === "state" ? "Over Drawal (Gold Shade)" : "Under Injection (Orange Shade)",
        },
      };
    };
    const shadedDeviationData = (row, freq, dev) => {
      const meta = eventMeta(row);
      const helping = [];
      const adverse = [];
      dev.forEach((d, i) => {
        const f = freq[i];
        if (f === null || d === null || !meta.isEvent(f)) {
          helping.push(0);
          adverse.push(0);
          return;
        }
        if (meta.isHelping(d)) {
          helping.push(d);
          adverse.push(0);
        } else {
          helping.push(0);
          adverse.push(d);
        }
      });
      return { meta, helping, adverse };
    };
    const makeDeviationOption = (row) => {
      const timestamps = row.series.timestamps || [];
      const freq = clean(row.series.frequency);
      const dev = clean(row.series.deviation);
      const puruliaNet = clean(row.series.purulia_psp_net || []);
      const actual = clean(row.series.actual);
      const hasPuruliaNet = row.is_state && puruliaNet.some((v) => v !== null);
      const maxAbs = Math.max(50, ...dev.filter((v) => v !== null).map((v) => Math.abs(v)), ...puruliaNet.filter((v) => v !== null).map((v) => Math.abs(v)));
      const shaded = shadedDeviationData(row, freq, dev);
      const threshold = shaded.meta.threshold;
      const freqLineColor = row.is_state ? "#7C3AED" : "#1D4ED8";
      const markers = nearestMarkerData(row, dev, actual);
      const markerSeries = markerSeriesByCategory(markers);
      const lineMarkers = transmissionMarkers(row, dev);
      const lineSeries = lineMarkers.length ? [{
        name: "Physical Regulation — Transmission Line", type: "scatter", data: lineMarkers,
        yAxisIndex: 0, symbol: towerSymbol, symbolSize: 32,
        itemStyle: { color: "#050505", borderColor: "#fff", borderWidth: 2, shadowColor: "rgba(250,204,21,0.95)", shadowBlur: 16 },
        emphasis: { scale: 1.55, itemStyle: { color: "#000", borderColor: "#FACC15", borderWidth: 3, shadowColor: "rgba(250,204,21,1)", shadowBlur: 22 } },
        tooltip: { trigger: "item", formatter: (p) => transmissionHtml(p.data?.transmission || {}) }, z: 22,
      }] : [];
      return {
        animation: false,
        tooltip: {
          trigger: "axis",
          axisPointer: { type: "cross" },
          backgroundColor: "rgba(255,255,255,0.98)",
          borderColor: "#CBD5E1",
          borderWidth: 1,
          textStyle: { color: "#1E293B", fontSize: CHART_FONT, fontWeight: 700 },
          formatter: (params) => {
            const list = Array.isArray(params) ? params : [params];
            const ts = list[0]?.axisValue || "";
            let html = '<div style="border-bottom:1px solid #CBD5E1;padding-bottom:5px;margin-bottom:6px;font-size:16px;color:#64748B">' + esc(fmtTime(ts)) + '</div>';
            list.forEach((p) => {
              if (p.seriesName === "Frequency violation area") return;
              if (p.data?.crms) {
                html += '<div style="margin-top:7px;padding-top:7px;border-top:1px solid #CBD5E1">' + crmsHtml(p.data.crms) + '</div>';
                return;
              }
              if (p.data?.transmission) {
                html += '<div style="margin-top:7px;padding-top:7px;border-top:1px solid #CBD5E1">' + transmissionHtml(p.data.transmission) + '</div>';
                return;
              }
              const val = Array.isArray(p.value) ? p.value[1] : p.value;
              if (val == null) return;
              html += '<div><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:' + p.color + ';margin-right:6px"></span>' + esc(p.seriesName) + ': <strong>' + Number(val).toFixed(p.seriesName.includes("Hz") ? 3 : 0) + '</strong></div>';
            });
            return html;
          },
        },
        title: {
          text: (row.plant_name || "Entity") + ": Frequency (Hz) vs Deviation (MW)",
          subtext: (row.event_type === "high" ? "High" : "Low") + " Frequency Operation: " + fmtTime(timestamps[0] || "") + " to " + fmtTime(timestamps[timestamps.length - 1] || ""),
          left: 8,
          top: TITLE_TOP,
          textStyle: { fontSize: TITLE_FONT, fontWeight: 900, color: "#0F172A" },
          subtextStyle: { fontSize: SMALL_FONT, fontWeight: 800, color: "#475569", lineHeight: SMALL_FONT + 4 },
        },
        legend: {
          top: LEGEND_TOP,
          type: "scroll",
          textStyle: { fontSize: CHART_FONT, fontWeight: 800 },
          itemWidth: 22,
          itemHeight: 14,
          pageIconSize: SMALL_FONT,
          pageTextStyle: { fontSize: SMALL_FONT, fontWeight: 800 },
          selected: hasPuruliaNet ? { "Purulia PSP Net (G + P)": false } : undefined,
          data: [
            shaded.meta.helping.label,
            shaded.meta.adverse.label,
            "Deviation (MW)",
            ...(hasPuruliaNet ? ["Purulia PSP Net (G + P)"] : []),
            "Frequency (Hz)",
            ...markerSeries.map((series) => ({ name: series.name, icon: messageSymbol })),
            ...(lineSeries.length ? [{ name: "Physical Regulation — Transmission Line", icon: towerSymbol }] : []),
          ],
        },
        grid: { top: GRID_TOP, left: 72, right: 76, bottom: GRID_BOTTOM },
        dataZoom: [{ type: "inside" }, { type: "slider", height: ZOOM_HEIGHT, bottom: 24, textStyle: { fontSize: SMALL_FONT } }],
        xAxis: { type: "category", data: timestamps, boundaryGap: false, axisLabel: { fontSize: SMALL_FONT, fontWeight: 700, margin: 16, interval: Math.max(Math.floor(timestamps.length / 5) - 1, 0), formatter: fmtAxisTime } },
        yAxis: [
          { type: "value", name: "MW", min: -maxAbs, max: maxAbs, nameTextStyle: { fontSize: CHART_FONT, fontWeight: 900 }, axisLabel: { fontSize: SMALL_FONT, fontWeight: 700, margin: 10 } },
          { type: "value", name: "Hz", min: 49.4, max: 50.6, position: "right", nameTextStyle: { fontSize: CHART_FONT, fontWeight: 900, color: "#7C3AED" }, axisLabel: { fontSize: SMALL_FONT, fontWeight: 800, color: "#7C3AED", margin: 10 } },
        ],
        series: [
          { name: shaded.meta.helping.label, type: "line", data: shaded.helping, yAxisIndex: 0, symbol: "none", lineStyle: { width: 0 }, itemStyle: { color: shaded.meta.helping.color }, areaStyle: { color: shaded.meta.helping.color }, emphasis: { disabled: true }, z: 1 },
          { name: shaded.meta.adverse.label, type: "line", data: shaded.adverse, yAxisIndex: 0, symbol: "none", lineStyle: { width: 0 }, itemStyle: { color: shaded.meta.adverse.color }, areaStyle: { color: shaded.meta.adverse.color }, emphasis: { disabled: true }, z: 1 },
          { name: "Deviation (MW)", type: "line", data: dev, yAxisIndex: 0, symbol: "none", lineStyle: { width: 3.2, color: row.is_state ? "#059669" : "#DC2626" }, itemStyle: { color: row.is_state ? "#059669" : "#DC2626" } },
          ...(hasPuruliaNet ? [{ name: "Purulia PSP Net (G + P)", type: "line", data: puruliaNet, yAxisIndex: 0, symbol: "none", connectNulls: false, lineStyle: { width: 3, color: "#0284C7" }, itemStyle: { color: "#0284C7" } }] : []),
          { name: "Frequency (Hz)", type: "line", data: freq, yAxisIndex: 1, symbol: "none", lineStyle: { width: 2.8, color: freqLineColor }, itemStyle: { color: freqLineColor }, markLine: { silent: true, symbol: "none", data: [{ yAxis: threshold }], lineStyle: { color: "#EF4444", type: "dashed", width: 1.4 }, label: { formatter: threshold + " Hz", color: "#DC2626", fontSize: SMALL_FONT, fontWeight: 900 } } },
          { name: "Frequency violation area", type: "line", data: freq.map((value) => value !== null && (row.event_type === "high" ? value > 50.05 : value < 49.9) ? value : null), yAxisIndex: 1, symbol: "none", connectNulls: false, silent: true, lineStyle: { width: 0, opacity: 0 }, itemStyle: { color: "rgba(239,68,68,0.18)" }, areaStyle: { color: "rgba(239,68,68,0.18)", origin: threshold }, tooltip: { show: false }, z: 2 },
          ...markerSeries,
          ...lineSeries,
        ],
      };
    };
    const makeGenerationComparisonOption = (row) => {
      const timestamps = row.series.timestamps || [];
      const deviation = clean(row.series.deviation);
      const frequency = clean(row.series.frequency);
      const configuredCategories = Object.entries(row.series.generation_categories || {}).map(([label, values]) => [label, clean(values)]).filter(([, values]) => values.some((value) => value !== null));
      const generationCategories = configuredCategories.length ? configuredCategories : [["Purulia PSP Net (G + P)", clean(row.series.purulia_psp_net || [])]];
      const generationColors = ["#0284C7", "#F59E0B", "#7C3AED", "#DB2777", "#475569", "#0EA5E9", "#84CC16"];
      const extent = (values) => {
        const peak = Math.max(10, ...values.filter((value) => value !== null).map((value) => Math.abs(value)));
        const step = peak < 100 ? 20 : peak < 1000 ? 100 : 500;
        return Math.ceil(peak / step) * step;
      };
      const deviationExtent = extent(deviation);
      const generationExtent = extent(generationCategories.flatMap(([, values]) => values));
      const highFrequency = row.event_type === "high";
      const inEvent = (value) => value !== null && (highFrequency ? value > 50.05 : value < 49.9);
      const positiveShade = deviation.map((value, index) => inEvent(frequency[index]) && value !== null && value > 0 ? value : 0);
      const negativeShade = deviation.map((value, index) => inEvent(frequency[index]) && value !== null && value < 0 ? value : 0);
      const positiveLabel = highFrequency ? "Helping Grid (+Ve deviation)" : "Over Drawal (Gold Shade)";
      const negativeLabel = highFrequency ? "Under Drawal (-Ve deviation)" : "Helping Grid (Cyan Shade)";
      return {
        animation: false,
        tooltip: { trigger: "axis", axisPointer: { type: "cross" }, textStyle: { fontSize: CHART_FONT, fontWeight: 700 }, valueFormatter: (value) => value == null ? "-" : Number(value).toFixed(1) + " MW" },
        title: { text: (row.plant_name || row.name || row.state || "State") + " Deviation vs State Generation", subtext: "Configured generation categories and Purulia PSP Net", left: 8, top: TITLE_TOP, textStyle: { fontSize: TITLE_FONT, fontWeight: 900, color: "#0F172A" }, subtextStyle: { fontSize: SMALL_FONT, fontWeight: 800, color: "#475569" } },
        legend: { top: LEGEND_TOP, type: "scroll", textStyle: { fontSize: CHART_FONT, fontWeight: 800 } },
        grid: { top: GRID_TOP, left: 82, right: 92, bottom: GRID_BOTTOM },
        dataZoom: [{ type: "inside" }, { type: "slider", height: ZOOM_HEIGHT, bottom: 24, textStyle: { fontSize: SMALL_FONT } }],
        xAxis: { type: "category", data: timestamps, boundaryGap: false, axisLabel: { fontSize: SMALL_FONT, fontWeight: 700, interval: Math.max(Math.floor(timestamps.length / 7) - 1, 0), formatter: fmtAxisTime } },
        yAxis: [
          { type: "value", name: "Generation (MW)", min: -generationExtent, max: generationExtent, axisLabel: { color: "#0369A1", fontSize: SMALL_FONT, fontWeight: 800 }, nameTextStyle: { color: "#0369A1", fontSize: CHART_FONT, fontWeight: 900 } },
          { type: "value", name: "Deviation (MW)", min: -deviationExtent, max: deviationExtent, position: "right", axisLabel: { color: "#047857", fontSize: SMALL_FONT, fontWeight: 800 }, nameTextStyle: { color: "#047857", fontSize: CHART_FONT, fontWeight: 900 }, splitLine: { show: false } },
        ],
        series: [
          { name: positiveLabel, type: "line", data: positiveShade, yAxisIndex: 1, symbol: "none", lineStyle: { width: 0 }, itemStyle: { color: "rgba(234,179,8,0.30)" }, areaStyle: { color: "rgba(234,179,8,0.30)", origin: 0 }, emphasis: { disabled: true }, z: 1 },
          { name: negativeLabel, type: "line", data: negativeShade, yAxisIndex: 1, symbol: "none", lineStyle: { width: 0 }, itemStyle: { color: "rgba(6,182,212,0.30)" }, areaStyle: { color: "rgba(6,182,212,0.30)", origin: 0 }, emphasis: { disabled: true }, z: 1 },
          { name: (row.plant_name || row.name || row.state || "State") + " Deviation", type: "line", data: deviation, yAxisIndex: 1, symbol: "none", lineStyle: { width: 3.2, color: "#059669" }, itemStyle: { color: "#059669" }, markLine: { silent: true, symbol: "none", data: [{ yAxis: 0 }], lineStyle: { color: "#94A3B8", type: "dashed" }, label: { formatter: "0 MW" } } },
          ...generationCategories.map(([label, values], index) => ({ name: label, type: "line", data: values, yAxisIndex: 0, symbol: "none", connectNulls: false, lineStyle: { width: label.includes("Total") ? 3.3 : 2.6, color: generationColors[index % generationColors.length] }, itemStyle: { color: generationColors[index % generationColors.length] } })),
        ],
      };
    };
    const makeScheduleOption = (row) => {
      const timestamps = row.series.timestamps || [];
      return {
        animation: false,
        tooltip: { trigger: "axis", axisPointer: { type: "cross" }, textStyle: { fontSize: CHART_FONT, fontWeight: 700 } },
        legend: { top: 12, textStyle: { fontSize: CHART_FONT, fontWeight: 800 }, itemWidth: 22, itemHeight: 14 },
        grid: { top: 62, left: 72, right: 36, bottom: GRID_BOTTOM },
        dataZoom: [{ type: "inside" }, { type: "slider", height: ZOOM_HEIGHT, bottom: 24, textStyle: { fontSize: SMALL_FONT } }],
        xAxis: { type: "category", data: timestamps, boundaryGap: false, axisLabel: { fontSize: SMALL_FONT, fontWeight: 700, margin: 16, interval: Math.max(Math.floor(timestamps.length / 8) - 1, 0), formatter: fmtAxisTime } },
        yAxis: { type: "value", name: "MW", nameTextStyle: { fontSize: CHART_FONT, fontWeight: 900 }, axisLabel: { fontSize: SMALL_FONT, fontWeight: 700, margin: 10 } },
        series: [
          { name: "Schedule (MW)", type: "line", data: clean(row.series.schedule), symbol: "none", lineStyle: { width: 2.8, color: "#4F46E5" }, itemStyle: { color: "#4F46E5" } },
          { name: "Actual (MW)", type: "line", data: clean(row.series.actual), symbol: "none", lineStyle: { width: 3, color: "#DB2777" }, itemStyle: { color: "#DB2777" } },
          { name: "DC (MW)", type: "line", data: clean(row.series.dc), symbol: "none", lineStyle: { width: 2.2, color: "#F59E0B" }, itemStyle: { color: "#F59E0B" } },
        ],
      };
    };
    const makeFrequencyOption = (row) => {
      const timestamps = row?.series?.timestamps || [];
      const freq = clean(row?.series?.frequency);
      const threshold = row?.event_type === "high" ? 50.05 : 49.9;
      return {
        animation: false,
        tooltip: { trigger: "axis", axisPointer: { type: "cross" }, textStyle: { fontSize: CHART_FONT, fontWeight: 700 } },
        title: { text: "System Frequency", subtext: report.start_time + " to " + report.end_time, left: 8, top: TITLE_TOP, textStyle: { fontSize: TITLE_FONT, fontWeight: 900, color: "#0F172A" }, subtextStyle: { fontSize: SMALL_FONT, fontWeight: 800, color: "#475569", lineHeight: SMALL_FONT + 4 } },
        legend: { top: LEGEND_TOP, textStyle: { fontSize: CHART_FONT, fontWeight: 800 }, itemWidth: 22, itemHeight: 14 },
        grid: { top: GRID_TOP, left: 72, right: 50, bottom: GRID_BOTTOM },
        dataZoom: [{ type: "inside" }, { type: "slider", height: ZOOM_HEIGHT, bottom: 24, textStyle: { fontSize: SMALL_FONT } }],
        xAxis: { type: "category", data: timestamps, boundaryGap: false, axisLabel: { fontSize: SMALL_FONT, fontWeight: 700, margin: 16, interval: Math.max(Math.floor(timestamps.length / 6) - 1, 0), formatter: fmtAxisTime } },
        yAxis: { type: "value", name: "Hz", min: 49.4, max: 50.6, nameTextStyle: { fontSize: CHART_FONT, fontWeight: 900, color: "#1D4ED8" }, axisLabel: { fontSize: SMALL_FONT, fontWeight: 800, color: "#1D4ED8", formatter: (v) => Number(v).toFixed(2), margin: 10 } },
        series: [
          { name: "Frequency (Hz)", type: "line", data: freq, symbol: "none", lineStyle: { width: 3, color: "#1D4ED8" }, itemStyle: { color: "#1D4ED8" }, markLine: { silent: true, symbol: "none", data: [{ yAxis: threshold }], lineStyle: { color: "#DC2626", type: "dashed", width: 1.4 }, label: { formatter: threshold + " Hz", color: "#DC2626", fontSize: SMALL_FONT, fontWeight: 900 } } },
          { name: "Frequency violation area", type: "line", data: freq.map((value) => value !== null && (row?.event_type === "high" ? value > 50.05 : value < 49.9) ? value : null), symbol: "none", connectNulls: false, silent: true, lineStyle: { width: 0, opacity: 0 }, itemStyle: { color: "rgba(239,68,68,0.18)" }, areaStyle: { color: "rgba(239,68,68,0.18)", origin: threshold }, tooltip: { show: false }, z: 1 },
        ],
      };
    };
    const captureRenderers = [];
    window.captureReportCharts = () => captureRenderers.forEach(render => render());
    const addCard = (row, kind, option, { collapsible = false, open = true } = {}) => {
      const card = document.createElement(collapsible ? "details" : "section");
      card.className = "card";
      card.dataset.kind = kind;
      card.dataset.isState = String(!!row.is_state);
      card.dataset.entity = row.plant_name;
      card.dataset.entityId = row.entity_id || '';
      if (collapsible) card.open = open;
      const isGenerationComparison = kind === "Generation comparison";
      const axisControls = isGenerationComparison ? '<div class="axis-controls"><strong>Generation axis:</strong><span class="axis-buttons"></span><span>Deviation always remains on Secondary.</span></div>' : '';
      const annexureLabel = row.is_state ? "Annexure 1" : "Annexure 2";
      const heading = '<h2>' + annexureLabel + ': ' + esc(row.plant_name) + '</h2><span class="badge">' + esc(kind) + '</span>';
      card.innerHTML = collapsible
        ? '<summary>' + heading + '</summary><div class="chart-wrap">' + axisControls + '<div class="chart ' + (kind.includes("Schedule") ? "small" : "") + '"></div></div>'
        : '<div class="card-title">' + heading + '</div>' + axisControls + '<div class="chart ' + (kind.includes("Schedule") ? "small" : "") + '"></div>';
      if (row.annexure_thresholds && kind !== 'System Frequency') {
        const metrics = ['49.90', '49.70', '49.50'].map(level => {
          const values = row.annexure_thresholds[level] || {};
          const value = number => number == null || !Number.isFinite(Number(number)) ? 'Data not available' : String(Number(Number(number).toFixed(3)));
          const unknown = Number(values.unknown_deviation_minutes || 0) > 0;
          return '<tr><td>&lt;' + Number(level) + ' Hz</td><td>' + value(values.frequency_minutes) + '</td><td>' + value(unknown ? null : values.adverse_minutes) + '</td><td>' + value(unknown ? null : values.adverse_pct) + '</td></tr>';
        }).join('');
        card.insertAdjacentHTML('beforeend', '<table style="width:100%;border-collapse:collapse;margin:12px 0;font-size:12px"><thead><tr>' + ['Frequency Threshold','Frequency Duration (Min)','OD/UI Duration (Min)','OD/UI Duration (%)'].map(label => '<th style="background:#17365D;color:#fff!important;padding:8px;text-align:left">' + label + '</th>').join('') + '</tr></thead><tbody>' + metrics + '</tbody></table>');
      }
      root.appendChild(card);
      let chart = null;
      const renderChart = () => {
        if (!chart) {
          chart = echarts.init(card.querySelector(".chart"));
          chart.setOption(option);
          window.addEventListener("resize", () => chart?.resize());
        } else {
          chart.resize();
        }
      };
      captureRenderers.push(renderChart);
      if (isGenerationComparison) {
        const controls = card.querySelector(".axis-buttons");
        const categoryLabels = Object.keys(row.series.generation_categories || {});
        if (!categoryLabels.length && (row.series.purulia_psp_net || []).some((value) => value !== null)) categoryLabels.push("Purulia PSP Net (G + P)");
        const axisExtent = (values) => {
          const peak = Math.max(10, ...values.filter((value) => value !== null && Number.isFinite(Number(value))).map((value) => Math.abs(Number(value))));
          const step = peak < 100 ? 20 : peak < 1000 ? 100 : 500;
          return Math.ceil(peak / step) * step;
        };
        categoryLabels.forEach((label) => {
          const button = document.createElement("button");
          button.type = "button";
          button.textContent = label + " | Primary";
          button.addEventListener("click", () => {
            const secondary = button.classList.toggle("secondary");
            button.textContent = label + " | " + (secondary ? "Secondary" : "Primary");
            const secondaryLabels = categoryLabels.filter((categoryLabel) => {
              const match = Array.from(controls.querySelectorAll("button")).find((item) => item.textContent.startsWith(categoryLabel + " |"));
              return match && match.classList.contains("secondary");
            });
            option.series.forEach((item) => {
              if (categoryLabels.includes(item.name)) item.yAxisIndex = secondaryLabels.includes(item.name) ? 1 : 0;
            });
            const categorySeries = option.series.filter((item) => categoryLabels.includes(item.name));
            const primaryValues = categorySeries.filter((item) => !secondaryLabels.includes(item.name)).flatMap((item) => item.data || []);
            const deviationValues = option.series.find((item) => String(item.name).includes("Deviation"))?.data || [];
            const secondaryValues = deviationValues.concat(categorySeries.filter((item) => secondaryLabels.includes(item.name)).flatMap((item) => item.data || []));
            const primaryExtent = axisExtent(primaryValues);
            const secondaryExtent = axisExtent(secondaryValues);
            option.yAxis[0].min = -primaryExtent; option.yAxis[0].max = primaryExtent;
            option.yAxis[1].min = -secondaryExtent; option.yAxis[1].max = secondaryExtent;
            renderChart();
            chart.setOption(option, true);
          });
          controls.appendChild(button);
        });
      }
      if (!collapsible || open) requestAnimationFrame(renderChart);
      if (collapsible) card.addEventListener("toggle", () => { if (card.open) requestAnimationFrame(renderChart); });
    };
    if (!report.rows.length && !(report.includeFrequency && report.frequencyRow?.series?.timestamps?.length)) {
      root.innerHTML = '<div class="empty">No selected chart rows available for this export.</div>';
    } else {
      if (report.includeFrequency && report.frequencyRow?.series?.timestamps?.length) {
        addCard(report.frequencyRow, "System Frequency", makeFrequencyOption(report.frequencyRow));
      }
      report.rows.forEach((row) => {
        if (report.includeDeviation) addCard(row, "Annexure - Deviation / Frequency", makeDeviationOption(row), { collapsible: true, open: true });
        if (report.includeGenerationComparison && (Object.values(row.series.generation_categories || {}).some((values) => (values || []).some((value) => value !== null && value !== undefined && value !== "")) || (row.series.purulia_psp_net || []).some((value) => value !== null && value !== undefined && value !== ""))) addCard(row, "Generation comparison", makeGenerationComparisonOption(row), { collapsible: true, open: true });
        if (row.is_state && report.includeStateScheduleActual) addCard(row, "Annexure - State Schedule / Actual", makeScheduleOption(row), { collapsible: true, open: false });
        if (!row.is_state && report.includeGeneratorScheduleActual) addCard(row, "Annexure - Generator Schedule / Actual", makeScheduleOption(row));
      });
    }
  <\/script>
</body>
</html>`;
	};
	const handleExportHtml = async () => {
		setExportingHtml(true);
		const expToast = zt.loading("Preparing interactive HTML charts...");
		try {
			if (!exportRows.some((row) => !row.is_frequency)) throw new Error("Select at least one state or generator for HTML export.");
			if (!exportIncludeFrequencyPlot && !exportIncludeDeviationPlot && !exportIncludeStateScheduleActualPlot && !exportIncludeGeneratorScheduleActualPlot) throw new Error("Select at least one chart type for HTML export.");
			const html = buildInteractiveChartsHtml(exportRows);
			const blob = new Blob([html], { type: "text/html;charset=utf-8" });
			await saveBlobToFile(blob, `${eventDurationName()}_annexure.html`);
			zt.success("HTML annexure downloaded", { id: expToast });
		} catch (e) {
			console.error(e);
			zt.error("Error preparing HTML charts: " + e.message, { id: expToast });
		} finally {
			setExportingHtml(false);
		}
	};
	const operationCaptureCache = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const generateOperationReport = async (options) => {
		const id = options.event_ids[0];
		const key = `${id}:${availableEvents.find((event) => event.event_id === id)?.updated_at || ""}:${JSON.stringify([options.operation_entity_ids, options.operation_chart_kinds])}`;
		let captured = operationCaptureCache.current.get(key);
		if (!captured || Date.now() - captured.time > 24e4) {
			const source = await API.exportSavedFrequencyReport({
				...options,
				format: "html",
				operation_charts: [],
				chart_event_id: null
			});
			if (!source.capture_required) throw new Error("Event chart data is unavailable.");
			const context = {
				...source.context,
				captureAll: true,
				chartKinds: options.operation_chart_kinds,
				frequencyRow: source.rows.find((row) => row.is_frequency) || source.rows.find((row) => row.series?.frequency?.length)
			};
			const selectedRows = source.rows.filter((row) => row.is_frequency || options.operation_entity_ids == null || options.operation_entity_ids.includes(row.entity_id));
			const frame = document.createElement("iframe");
			frame.title = "Event report chart capture";
			frame.style.cssText = "position:fixed;left:-20000px;top:0;width:1400px;height:900px;border:0;";
			document.body.appendChild(frame);
			try {
				const doc = frame.contentDocument;
				frame.contentWindow.echarts = echarts_exports;
				doc.open();
				doc.write(buildInteractiveChartsHtml(selectedRows, context).replace(/<script src="[^"]*echarts[^\"]*"><\/script>/, ""));
				doc.close();
				await new Promise((resolve) => setTimeout(resolve, 100));
				doc.querySelectorAll("details").forEach((card) => {
					card.open = true;
				});
				frame.contentWindow.captureReportCharts?.();
				const deadline = Date.now() + 15e3;
				while (true) {
					if ([...doc.querySelectorAll(".chart")].every((node) => getInstanceByDom(node))) break;
					if (Date.now() > deadline) throw new Error("Chart capture is unavailable. Please retry.");
					await new Promise((resolve) => setTimeout(resolve, 100));
				}
				await new Promise((resolve) => setTimeout(resolve, 1200));
				captured = {
					charts: [...doc.querySelectorAll(".chart")].map((node) => {
						const card = node.closest(".card");
						return {
							event_id: id,
							entity_id: card.dataset.entityId,
							kind: card.dataset.kind,
							is_state: card.dataset.isState === "true",
							title: `${card.dataset.entity} — ${card.dataset.kind}`,
							image: getInstanceByDom(node).getDataURL({
								type: "png",
								pixelRatio: 2,
								backgroundColor: "#fff"
							}).split(",")[1]
						};
					}),
					revision: source.chart_revision,
					time: Date.now()
				};
				for (const [cacheKey, item] of operationCaptureCache.current) if (Date.now() - item.time > 24e4) operationCaptureCache.current.delete(cacheKey);
				while (operationCaptureCache.current.size >= 3) operationCaptureCache.current.delete(operationCaptureCache.current.keys().next().value);
				operationCaptureCache.current.set(key, captured);
			} finally {
				frame.contentDocument?.querySelectorAll(".chart").forEach((node) => getInstanceByDom(node)?.dispose());
				frame.remove();
			}
		}
		let response;
		try {
			response = await API.exportSavedFrequencyReport({
				...options,
				chart_event_id: id,
				chart_revision: captured.revision,
				operation_charts: captured.charts
			});
		} catch (error) {
			operationCaptureCache.current.delete(key);
			throw error;
		}
		if (options.format === "html") {
			const blob = new Blob([response.html], { type: "text/html;charset=utf-8" });
			const url = URL.createObjectURL(blob);
			const preview = window.open(url, "_blank");
			if (preview) preview.opener = null;
			else await saveBlobToFile(blob, `Low_Frequency_Operation_${id}.html`);
			setTimeout(() => URL.revokeObjectURL(url), 6e4);
		} else await saveBlobToFile(response, `Low_Frequency_Operation_${id}.${options.format}`);
	};
	const handleExportDocx = async () => {
		setExportingDocx(true);
		const expToast = zt.loading("Generating Word document...");
		try {
			if (!exportRows.some((row) => !row.is_frequency)) throw new Error("Select at least one state or generator for export.");
			const includeAnnexure = exportReportMode === "with_annexure";
			if (includeAnnexure) await waitForHiddenCharts();
			const frequency_plot_image = includeAnnexure && exportIncludeFrequencyPlot && frequencyChartRef.current ? frequencyChartRef.current.getDataURL()?.replace(/^data:image\/png;base64,/, "") : null;
			const updatedRows = exportRows.map((row) => {
				const ref = chartRefs.current[row.plant_id];
				const capRef = capacityChartRefs.current[row.plant_id];
				const includeScheduleActual = row.is_state ? exportIncludeStateScheduleActualPlot : exportIncludeGeneratorScheduleActualPlot;
				const plot_image = includeAnnexure && exportIncludeDeviationPlot && ref ? ref.getDataURL() : null;
				const capacity_plot_image = includeAnnexure && includeScheduleActual && capRef ? capRef.getDataURL() : null;
				const stripped_image = plot_image ? plot_image.replace(/^data:image\/png;base64,/, "") : null;
				const stripped_capacity_image = capacity_plot_image ? capacity_plot_image.replace(/^data:image\/png;base64,/, "") : null;
				return {
					...row,
					plot_image: stripped_image,
					capacity_plot_image: stripped_capacity_image
				};
			});
			const payload = {
				intro_desc: introDesc,
				gen_desc: [genDesc, generatorObservation].filter(Boolean).join("\n\n"),
				state_desc: [stateDesc, stateObservation].filter(Boolean).join("\n\n"),
				event_type: eventType,
				report_mode: exportReportMode,
				include_annexure: includeAnnexure,
				frequency_plot_image,
				export_font_size: exportFontSize,
				rows: updatedRows,
				start_time: startTime,
				end_time: endTime
			};
			const blob = await API.downloadFrequencyDocx(payload);
			await saveBlobToFile(blob, `${eventDurationName()}.docx`);
			zt.success("Word report downloaded", { id: expToast });
		} catch (e) {
			console.error(e);
			zt.error("Error downloading Word report: " + e.message, { id: expToast });
		} finally {
			setExportingDocx(false);
		}
	};
	const handleExportPdf = async () => {
		setExportingPdf(true);
		const expToast = zt.loading("Generating PDF document...");
		try {
			if (!exportRows.some((row) => !row.is_frequency)) throw new Error("Select at least one state or generator for export.");
			const includeAnnexure = exportReportMode === "with_annexure";
			if (includeAnnexure) await waitForHiddenCharts();
			const frequency_plot_image = includeAnnexure && exportIncludeFrequencyPlot && frequencyChartRef.current ? frequencyChartRef.current.getDataURL()?.replace(/^data:image\/png;base64,/, "") : null;
			const updatedRows = exportRows.map((row) => {
				const ref = chartRefs.current[row.plant_id];
				const capRef = capacityChartRefs.current[row.plant_id];
				const includeScheduleActual = row.is_state ? exportIncludeStateScheduleActualPlot : exportIncludeGeneratorScheduleActualPlot;
				const plot_image = includeAnnexure && exportIncludeDeviationPlot && ref ? ref.getDataURL() : null;
				const capacity_plot_image = includeAnnexure && includeScheduleActual && capRef ? capRef.getDataURL() : null;
				const stripped_image = plot_image ? plot_image.replace(/^data:image\/png;base64,/, "") : null;
				const stripped_capacity_image = capacity_plot_image ? capacity_plot_image.replace(/^data:image\/png;base64,/, "") : null;
				return {
					...row,
					plot_image: stripped_image,
					capacity_plot_image: stripped_capacity_image
				};
			});
			const blob = await API.downloadFrequencyPdf({
				rows: updatedRows,
				event_type: eventType,
				report_mode: exportReportMode,
				include_annexure: includeAnnexure,
				frequency_plot_image,
				export_font_size: exportFontSize,
				intro_desc: introDesc,
				gen_desc: [genDesc, generatorObservation].filter(Boolean).join("\n\n"),
				state_desc: [stateDesc, stateObservation].filter(Boolean).join("\n\n"),
				start_time: startTime,
				end_time: endTime
			});
			await saveBlobToFile(blob, `${eventDurationName()}.pdf`);
			zt.success("PDF report downloaded", { id: expToast });
		} catch (e) {
			console.error(e);
			zt.error("Error downloading PDF report: " + e.message, { id: expToast });
		} finally {
			setExportingPdf(false);
		}
	};
	const handleExportExcel = async () => {
		setExportingExcel(true);
		const expToast = zt.loading("Generating Excel workbook...");
		try {
			if (!exportRows.some((row) => !row.is_frequency)) throw new Error("Select at least one state or generator for export.");
			const payload = {
				executive_summary: introDesc,
				start_time: startTime,
				end_time: endTime,
				event_type: eventType,
				rows: exportRows
			};
			const blob = await API.downloadFrequencyExcel(payload);
			await saveBlobToFile(blob, `${eventDurationName()}.xlsx`);
			zt.success("Excel sheet downloaded", { id: expToast });
		} catch (e) {
			console.error(e);
			zt.error("Error downloading Excel summary: " + e.message, { id: expToast });
		} finally {
			setExportingExcel(false);
		}
	};
	const rowsWithCrmsMessages = (0, import_react.useMemo)(() => {
		return mapCrmsTransmissionToRows(mapCrmsMessagesToRows(rows, crmsMessages), transmissionLineEvents);
	}, [
		rows,
		crmsMessages,
		transmissionLineEvents
	]);
	const crmsMappedCount = (0, import_react.useMemo)(() => {
		return rowsWithCrmsMessages.reduce((sum, row) => sum + (row.crms_messages?.length || 0), 0);
	}, [rowsWithCrmsMessages]);
	const crmsExecutiveSummaryText = (0, import_react.useMemo)(() => {
		return crmsExecutiveCategorySummary(crmsMessages);
	}, [crmsMessages]);
	const stateRows = (0, import_react.useMemo)(() => {
		return rowsWithCrmsMessages.filter((r) => r.is_state && !r.is_frequency);
	}, [rowsWithCrmsMessages]);
	const generatorRows = (0, import_react.useMemo)(() => {
		return rowsWithCrmsMessages.filter((r) => !r.is_state && !r.is_frequency);
	}, [rowsWithCrmsMessages]);
	const autoObservations = (0, import_react.useMemo)(() => {
		const isHigh = eventType === "high";
		const sectionStats = Array.from(new Set(generatorRows.map(generatorSectionLabel))).sort((a, b) => sectionRank(a) - sectionRank(b) || a.localeCompare(b)).map((label) => {
			const sectionRows = generatorRows.filter((row) => generatorSectionLabel(row) === label);
			const minPct = fleetMinGenerationPct(sectionRows);
			const majorUnderInjection = sectionRows.map((row) => ({
				row,
				minDev: minSeries(row.series?.deviation || [])
			})).filter((item) => item.minDev !== null).sort((a, b) => a.minDev - b.minDev)[0];
			return {
				label,
				count: sectionRows.length,
				minPct,
				majorUnderInjection
			};
		});
		const majorViolators = generatorRows.map((row) => ({
			row,
			minPct: minGenerationPct(row)
		})).filter((item) => item.minPct !== null).sort((a, b) => a.minPct - b.minPct).slice(0, 5);
		const majorOverInjection = generatorRows.map((row) => ({
			row,
			maxDev: maxSeries(row.series?.deviation || [])
		})).filter((item) => item.maxDev !== null).sort((a, b) => b.maxDev - a.maxDev).slice(0, 3);
		const majorUnderDrawal = stateRows.map((row) => ({
			row,
			value: Number(row.statistics?.max_ud)
		})).filter((item) => Number.isFinite(item.value)).sort((a, b) => a.value - b.value).slice(0, 3);
		const majorOverDrawal = stateRows.map((row) => ({
			row,
			value: Number(row.statistics?.max_od)
		})).filter((item) => Number.isFinite(item.value)).sort((a, b) => b.value - a.value).slice(0, 3);
		const generatorBullets = [];
		const stateBullets = [];
		stateBullets.push(...crmsEntityIssueLines(stateRows, (row) => row.plant_name || row.state || row.state_name));
		generatorBullets.push(...crmsEntityIssueLines(generatorRows, (row) => row.plant_name || row.entity || row.state || row.plant_id));
		if (isHigh) {
			sectionStats.forEach((section) => {
				if (section.minPct !== null) generatorBullets.push(`${section.label}: fleet minimum generation achieved ${fmtPctText(section.minPct)} of 94% capacity on bar across ${section.count} unit(s).`);
			});
			if (majorViolators.length) generatorBullets.push(`Major generator MTDL violators: ${majorViolators.map((item) => `${item.row.plant_name} (${fmtPctText(item.minPct)})`).join(", ")}.`);
			if (majorOverInjection.length) generatorBullets.push(`Major over-injection by generator: ${majorOverInjection.map((item) => `${item.row.plant_name} (${fmtMwText(item.maxDev)})`).join(", ")}.`);
			if (majorUnderDrawal.length) stateBullets.push(`Major under-drawal by state: ${majorUnderDrawal.map((item) => `${item.row.plant_name} (${fmtMwText(item.value)})`).join(", ")}.`);
		} else {
			sectionStats.forEach((section) => {
				if (section.majorUnderInjection) generatorBullets.push(`Major under-injection in ${section.label}: ${section.majorUnderInjection.row.plant_name} (${fmtMwText(section.majorUnderInjection.minDev)}).`);
			});
			if (majorOverDrawal.length) stateBullets.push(`Major over-drawal by state: ${majorOverDrawal.map((item) => `${item.row.plant_name} (${fmtMwText(item.value)})`).join(", ")}.`);
		}
		return {
			sectionStats,
			generatorBullets,
			stateBullets,
			generatorText: generatorBullets.join("\n"),
			stateText: stateBullets.join("\n")
		};
	}, [
		eventType,
		generatorRows,
		stateRows
	]);
	(0, import_react.useEffect)(() => {
		setStateObservation((prev) => !prev || prev.includes("CRMS message count state-wise:") ? autoObservations.stateText || "" : prev);
		setGeneratorObservation((prev) => !prev || prev.includes("CRMS message count constituent-wise:") ? autoObservations.generatorText || "" : prev);
	}, [autoObservations.stateText, autoObservations.generatorText]);
	(0, import_react.useEffect)(() => {
		setIntroDesc((prev) => {
			return [String(prev || "").split("\n").filter((line) => !line.trim().startsWith("CRMS messages issued:")).join("\n").trim(), crmsExecutiveSummaryText].filter(Boolean).join("\n");
		});
	}, [crmsExecutiveSummaryText]);
	const exportStateOptions = (0, import_react.useMemo)(() => stateRows.map((row) => ({
		id: row.plant_id,
		label: row.plant_name || row.state || row.plant_id
	})), [stateRows]);
	const exportGeneratorOptions = (0, import_react.useMemo)(() => generatorRows.map((row) => {
		const mapping = mapData.find((item) => String(item.plant_id ?? "") === String(row.plant_id ?? "") && (!row.stage_id || !item.STAGE_ID || String(item.STAGE_ID) === String(row.stage_id)));
		const rowType = String(row.type || "").trim().toUpperCase();
		const type = ["GENERATOR", ""].includes(rowType) ? String(mapping?.type || "").trim().toUpperCase() : rowType;
		const state = String(row.state || mapping?.state_name || "").trim().toUpperCase();
		const owner = String(row.owner || mapping?.owner_name || "").trim().toUpperCase();
		return {
			id: row.plant_id,
			label: row.plant_name || row.entity || row.plant_id,
			state: row.state || mapping?.state_name || "ER",
			fuel: row.fuel || mapping?.fuel_type || "-",
			group: (() => {
				if (type === "ISGS") return "ISGS";
				if (type === "STATE" || type === "STATE_IPP") return `STATE::${state}`;
				const stateOwner = Object.entries({
					BIHAR: [
						"BIHAR",
						"BSPGCL",
						"BSPHCL"
					],
					JHARKHAND: [
						"JHARKHAND",
						"JUUNL",
						"JUVNL"
					],
					ODISHA: [
						"ODISHA",
						"OHPC",
						"OPGC"
					],
					"WEST BENGAL": [
						"WBPDCL",
						"WBSEDCL",
						"WBSEDCL",
						"DPL"
					]
				}).find(([, aliases]) => aliases.includes(owner));
				if (stateOwner) return `STATE::${stateOwner[0]}`;
				if (type === "IPP") return "IPP";
				return "IPP";
			})()
		};
	}), [generatorRows, mapData]);
	const exportGeneratorGroups = (0, import_react.useMemo)(() => {
		return [
			"ISGS",
			"IPP",
			"STATE::BIHAR",
			"STATE::JHARKHAND",
			"STATE::ODISHA",
			"STATE::WEST BENGAL"
		].map((key) => ({
			key,
			label: key.startsWith("STATE::") ? `${key.slice(7).toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase())} State` : key,
			ids: exportGeneratorOptions.filter((item) => item.group === key).map((item) => item.id)
		}));
	}, [exportGeneratorOptions]);
	const exportFuelOptions = (0, import_react.useMemo)(() => {
		return ["ALL_FUELS", ...Array.from(new Set(exportGeneratorOptions.map((item) => item.fuel).filter(Boolean))).sort()];
	}, [exportGeneratorOptions]);
	(0, import_react.useEffect)(() => {
		setSelectedExportStateIds((prev) => {
			const valid = new Set(exportStateOptions.map((item) => item.id));
			const kept = prev.filter((id) => valid.has(id));
			return kept.length ? kept : exportStateOptions.map((item) => item.id);
		});
	}, [exportStateOptions]);
	(0, import_react.useEffect)(() => {
		setSelectedExportGeneratorIds((prev) => {
			const valid = new Set(exportGeneratorOptions.map((item) => item.id));
			const kept = prev.filter((id) => valid.has(id));
			return kept.length ? kept : exportGeneratorOptions.map((item) => item.id);
		});
	}, [exportGeneratorOptions]);
	const filteredExportGeneratorOptions = (0, import_react.useMemo)(() => {
		const needle = exportGeneratorFilter.trim().toLowerCase();
		return exportGeneratorOptions.filter((item) => (exportFuelFilter === "ALL_FUELS" || item.fuel === exportFuelFilter) && (!needle || `${item.label} ${item.state} ${item.fuel}`.toLowerCase().includes(needle)));
	}, [
		exportFuelFilter,
		exportGeneratorFilter,
		exportGeneratorOptions
	]);
	const exportRows = (0, import_react.useMemo)(() => {
		const stateIds = new Set(selectedExportStateIds);
		const generatorIds = new Set(selectedExportGeneratorIds);
		return rowsWithCrmsMessages.filter((row) => {
			if (row.is_frequency) return true;
			if (row.is_state) return stateIds.has(row.plant_id);
			if (exportFuelFilter !== "ALL_FUELS" && (row.fuel || "-") !== exportFuelFilter) return false;
			return generatorIds.has(row.plant_id);
		});
	}, [
		rowsWithCrmsMessages,
		selectedExportStateIds,
		selectedExportGeneratorIds,
		exportFuelFilter
	]);
	const systemFrequencyRow = (0, import_react.useMemo)(() => {
		const direct = rowsWithCrmsMessages.find((row) => row.is_frequency && row.series?.timestamps?.length && row.series?.frequency?.length);
		if (direct) return direct;
		const source = rowsWithCrmsMessages.find((row) => !row.is_frequency && row.series?.timestamps?.length && row.series?.frequency?.length);
		if (!source) return null;
		return {
			plant_id: "SYSTEM_FREQUENCY_EXPORT",
			plant_name: "System Frequency",
			is_frequency: true,
			event_type: eventType,
			series: {
				timestamps: source.series.timestamps || [],
				frequency: source.series.frequency || []
			}
		};
	}, [eventType, rowsWithCrmsMessages]);
	const downloadVisibleFrequencyChart = () => {
		const dataUrl = visibleFrequencyChartRef.current?.getDataURL();
		if (!dataUrl) {
			zt.error("Frequency chart is not ready to download yet.");
			return;
		}
		downloadChartDataUrl(dataUrl, `${safeChartFileName("system_frequency_time_series")}.png`);
	};
	const exportChartRows = (0, import_react.useMemo)(() => exportRows.filter((row) => row.series?.timestamps?.length > 0 && (exportIncludeDeviationPlot || row.is_state && exportIncludeStateScheduleActualPlot || !row.is_state && exportIncludeGeneratorScheduleActualPlot)), [
		exportRows,
		exportIncludeDeviationPlot,
		exportIncludeStateScheduleActualPlot,
		exportIncludeGeneratorScheduleActualPlot
	]);
	const toggleExportState = (id) => {
		setSelectedExportStateIds((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]);
	};
	const toggleExportGenerator = (id) => {
		setSelectedExportGeneratorIds((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]);
	};
	const toggleExportGeneratorGroup = (ids = []) => {
		setSelectedExportGeneratorIds((prev) => {
			const selected = new Set(prev);
			const allSelected = ids.length > 0 && ids.every((id) => selected.has(id));
			ids.forEach((id) => {
				if (allSelected) selected.delete(id);
				else selected.add(id);
			});
			return Array.from(selected);
		});
	};
	const openExportSelection = (type) => {
		setPendingExportType(type);
	};
	const confirmPendingExport = async () => {
		const type = pendingExportType;
		setPendingExportType(null);
		if (type === "pdf") {
			await handleExportPdf();
			return;
		}
		if (type === "docx") {
			await handleExportDocx();
			return;
		}
		if (type === "excel") {
			await handleExportExcel();
			return;
		}
		if (type === "html") await handleExportHtml();
	};
	const toggleRowExpansion = (plantId) => {
		setExpandedRowIds((prev) => prev.includes(plantId) ? prev.filter((id) => id !== plantId) : [...prev, plantId]);
	};
	const expandRows = (rowList) => {
		setExpandedRowIds((prev) => Array.from(/* @__PURE__ */ new Set([...prev, ...rowList.map((row) => row.plant_id)])));
	};
	const collapseRows = (rowList) => {
		const ids = new Set(rowList.map((row) => row.plant_id));
		setExpandedRowIds((prev) => prev.filter((id) => !ids.has(id)));
	};
	const toggleStackedExportEvent = (0, import_react.useCallback)((eventId) => {
		setStackedExportEventIds((current) => {
			if (current.includes(eventId)) return current.filter((id) => id !== eventId);
			if (current.length >= 10) {
				zt.error("A maximum of 10 event-days can be stacked in one HTML file.");
				return current;
			}
			return [...current, eventId];
		});
	}, []);
	const toggleStackedExportState = (0, import_react.useCallback)((stateName) => {
		setStackedExportStates((current) => current.includes(stateName) ? current.length > 1 ? current.filter((state) => state !== stateName) : current : [...current, stateName]);
	}, []);
	const buildStackedEventsHtml = (0, import_react.useCallback)((response) => {
		const safeJson = JSON.stringify({
			analysis: !!response.analysis,
			title: response.title || "",
			state: response.state,
			states: response.states || [response.state],
			events: response.events || []
		}).replace(/</g, "\\u003c");
		return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${String(response.state || "State").replace(/[<>&]/g, "")} · stacked frequency events</title>
  <script src="https://cdn.jsdelivr.net/npm/echarts@5/dist/echarts.min.js"><\/script>
  <style>
    *{box-sizing:border-box} body{margin:0;background:#f3f8f7;color:#0f172a;font-family:Inter,Segoe UI,Arial,sans-serif}
    header{position:sticky;top:0;z-index:4;padding:14px 22px;background:#fff;color:#0f172a;border-bottom:1px solid #d8e4ef;box-shadow:0 8px 20px #0f172a0d}
    header h1{margin:0 0 4px;font-size:20px} header p{margin:0;color:#64748b;font-size:12px;font-weight:700}
    main{max-width:1900px;margin:0 auto;padding:6px}.card{margin-bottom:12px;background:#fff;border:1px solid #cbd5e1;border-radius:8px;box-shadow:0 5px 18px #0f172a0a;break-inside:avoid;overflow:hidden}.card summary{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 14px;cursor:pointer;background:#fff;border-bottom:1px solid #dbe5ef;font-size:13px;font-weight:900}.card summary span:before{content:'▾';margin-right:10px;color:#03624c}.card summary em{padding:3px 9px;border-radius:999px;background:#eef2ff;color:#4338ca;font-size:10px;font-style:normal}.card-body{padding:12px 18px 16px}
    .event-identity{display:grid;grid-template-columns:minmax(180px,260px) 1fr;gap:14px;align-items:stretch;margin:0 0 12px;border:1px solid #bae6fd;border-left:8px solid #075985;border-radius:10px;background:linear-gradient(90deg,#ecfeff 0,#f8fafc 62%,#fff 100%);overflow:hidden}.event-state{display:flex;align-items:center;padding:12px 14px;background:#075985;color:#fff;font-size:17px;font-weight:950;letter-spacing:.04em}.event-period{padding:10px 14px}.event-period strong{display:block;color:#0f172a;font-size:14px}.event-period span{display:block;margin-top:4px;color:#475569;font-size:12px;font-weight:800}.chart-title{margin:0 8px 2px;font-size:18px}
    .chart{height:560px;width:100%}.comparison-heading{margin:20px 8px 0;padding-top:18px;border-top:1px solid #dbe7e3;font-size:15px;font-weight:900;color:#0f172a}.axis-controls{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin:8px 8px 0;font-size:11px;color:#475569}.axis-controls strong{color:#0f172a}.axis-controls button{border:1px solid #93c5fd;border-radius:999px;padding:3px 8px;background:#eff6ff;color:#1d4ed8;font-weight:800;cursor:pointer}.axis-controls button.secondary{border-color:#059669;background:#ecfdf5;color:#047857}.notice{margin:0 0 16px;padding:10px 14px;border-radius:10px;background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;font-weight:700}
    .event-results{display:grid;grid-template-columns:repeat(4,minmax(150px,1fr));gap:10px;margin:4px 8px 16px}.result-tile{padding:11px 12px;border:1px solid #dbe5ef;border-radius:10px;background:#f8fafc}.result-tile b{display:block;margin-bottom:5px;color:#64748b;font-size:10px;letter-spacing:.05em;text-transform:uppercase}.result-tile strong{color:#0f172a;font-size:17px}.result-tile small{display:block;margin-top:3px;color:#64748b;font-weight:700}.message-breakup{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}.message-chip{display:inline-flex;align-items:center;gap:5px;padding:3px 7px;border:1px solid #cbd5e1;border-radius:999px;background:#fff;color:#334155;font-size:10px;font-weight:900}.message-chip i{width:7px;height:7px;border-radius:50%}.regulatory-details{grid-column:1/-1;border-left:5px solid #111827;background:#fffbeb}.regulatory-details ul{margin:6px 0 0;padding-left:18px;color:#334155;font-size:12px;font-weight:700}.regulatory-details li+li{margin-top:4px}
    @media(max-width:800px){main{padding:10px}.chart{height:440px}.event-identity{grid-template-columns:1fr}.event-results{grid-template-columns:1fr 1fr}}
    @media print{header{position:static}.card{box-shadow:none;page-break-after:always}.chart{height:500px}}
  </style>
</head>
<body>
  <header><h1 id="heading"></h1><p>${response.analysis ? "Consolidated selected periods ? nested thresholds ? envelope display; statistics use original readings" : "Saved frequency events shown chronologically as separate interactive charts."}</p>${response.analysis ? "<select id=\"state-filter\" aria-label=\"Select State\"></select>" : ""}</header>
  <main id="root"></main>
  <script>
    const report=${safeJson};
    const root=document.getElementById('root');
    document.getElementById('heading').textContent=report.analysis?(report.title||'Consolidated Frequency Analysis'):(report.states||[report.state]).join(', ')+' | stacked frequency event comparison';
    const numberSeries=(values)=>Array.isArray(values)?values.map(v=>v===null||v===''||!Number.isFinite(Number(v))?null:Number(v)):[];
    const esc=(v)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const parseTimestamp=(value)=>{const parsed=new Date(String(value||'').replace(' ','T'));return Number.isNaN(parsed.getTime())?null:parsed};
    const crmsColors={'alert':'#facc15','emergency':'#f97316','extreme emergency':'#dc2626','non-compliance':'#111827','noncompliance':'#111827'};
    const crmsOrder=['Alert','Emergency','Extreme Emergency','Non-compliance'];
    const crmsCategory=(message)=>{const raw=Array.isArray(message.category)?message.category[0]:message.category;return String(raw||message.violation_type||'CRMS Message').trim()};
    const crmsLegend=(message)=>crmsOrder.find(item=>item.toLowerCase()===crmsCategory(message).toLowerCase())||crmsCategory(message);
    const crmsColor=(message)=>crmsColors[crmsCategory(message).toLowerCase()]||'#2563eb';
    const crmsSymbol='path://M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z';
    const towerSymbol='path://M11 1h2l1.4 5H18v2h-3l1 4H20v2h-3.4L19 23h-3l-.8-3H8.8L8 23H5l2.4-9H4v-2h4l1-4H6V6h3.6L11 1zm-.4 7-1 4h4.8l-1-4h-2.8zm-1.5 6-1 4h5.8l-1-4H9.1z';
    const crmsTooltip=(message)=>{
      let html='<div style="min-width:240px;font-size:12px;line-height:1.45"><div style="font-weight:900;color:'+crmsColor(message)+';margin-bottom:5px">'+esc(crmsCategory(message))+'</div>';
      const issued=message.message_date||message.timestamp||'';
      if(issued) html+='<div><span style="color:#64748b">Issue time:</span> '+esc(String(issued).replace('T',' '))+'</div>';
      if(message.message_no) html+='<div><span style="color:#64748b">Message no:</span> '+esc(message.message_no)+'</div>';
      if(Array.isArray(message.issued_to)&&message.issued_to.length) html+='<div><span style="color:#64748b">Issued to:</span> '+esc(message.issued_to.join(', '))+'</div>';
      if(message.issued_by) html+='<div><span style="color:#64748b">Issued by:</span> '+esc(message.issued_by)+'</div>';
      if(message.remarks) html+='<div style="margin-top:5px;font-weight:800;color:#334155">'+esc(message.remarks)+'</div>';
      return html+'</div>';
    };
    const transmissionTooltip=(event)=>{
      let html='<div style="min-width:260px;font-size:12px;line-height:1.45"><div style="font-weight:900;color:#050505;margin-bottom:5px">Physical Regulation - Transmission Line</div>';
      html+='<div style="font-weight:900">'+esc(event.line_name||'Transmission line')+'</div>';
      html+='<div><span style="color:#64748b">Time:</span> '+esc(event.timestamp||event.outage_date_time||'-')+'</div>';
      if(Array.isArray(event.owners)&&event.owners.length)html+='<div><span style="color:#64748b">Owner(s):</span> '+esc(event.owners.join(', '))+'</div>';
      if(event.agency_name)html+='<div><span style="color:#64748b">Agency:</span> '+esc(event.agency_name)+'</div>';
      if(event.remarks)html+='<div><span style="color:#64748b">Details:</span> '+esc(event.remarks)+'</div>';
      return html+'</div>';
    };
    const stateFilter=document.getElementById('state-filter');
    const applyReportFilters=()=>{document.querySelectorAll('[data-state]').forEach(card=>{card.hidden=card.dataset.state!==stateFilter.value||Boolean(card.dataset.event&&eventFilter.value&&card.dataset.event!==eventFilter.value);card.renderChart?.()});window.dispatchEvent(new Event('resize'))};
    let eventFilter;
    if(stateFilter){(report.states||[]).forEach(state=>{const option=document.createElement('option');option.textContent=state;option.value=state;stateFilter.appendChild(option)});eventFilter=document.createElement('select');eventFilter.setAttribute('aria-label','Select event');eventFilter.style.marginLeft='8px';eventFilter.innerHTML='<option value="">All events</option>';const seen=new Set();report.events.forEach(event=>{const id=String(event.event_index||event.event_id);if(seen.has(id))return;seen.add(id);const option=document.createElement('option');option.value=id;option.textContent=event.event_name;eventFilter.appendChild(option)});stateFilter.after(eventFilter);stateFilter.addEventListener('change',applyReportFilters);eventFilter.addEventListener('change',applyReportFilters);document.addEventListener('DOMContentLoaded',applyReportFilters)}
    report.events.forEach((event,index)=>{
      const eventState=event.state||report.state;
      const series=event.series||{};
      const times=series.timestamps||[];
      const deviation=numberSeries(series.deviation);
      const frequency=numberSeries(series.frequency);
      const crmsMessages=Array.isArray(event.crms_messages)?event.crms_messages:[];
      const transmissionEvents=Array.isArray(event.transmission_line_events)?event.transmission_line_events:[];
      const purulia=numberSeries(series.purulia_psp_net);
      const hasPurulia=purulia.some(v=>v!==null);
      const configuredGeneration=Object.entries(series.generation_categories||{}).map(([label,values])=>[label,numberSeries(values)]).filter(([,values])=>values.some(v=>v!==null));
      const generationCategories=configuredGeneration.length?configuredGeneration:(hasPurulia?[["Purulia PSP Net (G + P)",purulia]]:[]);
      const hasGeneration=generationCategories.length>0;
      const generationColors=['#0284c7','#f59e0b','#7c3aed','#db2777','#475569','#0ea5e9','#84cc16'];
      const values=deviation.concat(hasPurulia?purulia:[]).filter(v=>v!==null);
      const maxAbs=Math.max(10,...values.map(v=>Math.abs(v)));
      const extent=Math.ceil(maxAbs/50)*50;
      const scaleExtent=(values)=>{const peak=Math.max(10,...values.filter(v=>v!==null).map(v=>Math.abs(v)));const step=peak<100?20:peak<1000?100:500;return Math.ceil(peak/step)*step};
      const deviationExtent=scaleExtent(deviation);
      const generationExtent=scaleExtent(generationCategories.flatMap(([,categoryValues])=>categoryValues));
      const threshold=event.event_type==='high'?50.05:49.9;
      const inFrequencyEvent=(value)=>value!==null&&(event.event_type==='high'?value>50.05:value<49.9);
      const positiveShade=deviation.map((value,i)=>inFrequencyEvent(frequency[i])&&value!==null&&value>0?value:0);
      const negativeShade=deviation.map((value,i)=>inFrequencyEvent(frequency[i])&&value!==null&&value<0?value:0);
      const positiveShadeLabel=event.event_type==='high'?'Helping Grid (+Ve deviation)':'Over Drawal (Freq < 49.9 Hz)';
      const negativeShadeLabel=event.event_type==='high'?'Under Drawal (-Ve deviation)':'Helping Grid (Freq < 49.9 Hz)';
      const parsedTimes=times.map(parseTimestamp);
      const crmsGroups=new Map();
      crmsMessages.forEach((message,messageIndex)=>{
        const messageTime=parseTimestamp(message.timestamp||message.message_date);
        if(!messageTime||!parsedTimes.length)return;
        let nearest=-1; let nearestDiff=Infinity;
        parsedTimes.forEach((timestamp,timeIndex)=>{if(!timestamp)return;const diff=Math.abs(timestamp.getTime()-messageTime.getTime());if(diff<nearestDiff){nearestDiff=diff;nearest=timeIndex}});
        if(nearest<0)return;
        const name=crmsLegend(message);
        if(!crmsGroups.has(name))crmsGroups.set(name,[]);
        crmsGroups.get(name).push({value:[times[nearest],(deviation[nearest]??0)+((messageIndex%5)-2)*Math.max(extent*.018,6)],crms:message});
      });
      const crmsSeries=Array.from(crmsGroups.entries()).sort(([left],[right])=>{const li=crmsOrder.indexOf(left);const ri=crmsOrder.indexOf(right);return(li<0?999:li)-(ri<0?999:ri)||left.localeCompare(right)}).map(([name,data])=>({name,type:'scatter',data,yAxisIndex:0,symbol:crmsSymbol,symbolSize:28,itemStyle:{color:crmsColor({category:name}),borderColor:'#fff',borderWidth:2,shadowColor:'rgba(15,23,42,.35)',shadowBlur:8},emphasis:{scale:1.45,itemStyle:{borderColor:'#facc15',borderWidth:3}},tooltip:{trigger:'item',formatter:params=>crmsTooltip(params.data&&params.data.crms||{})},z:20}));
      const transmissionMarkers=[];
      transmissionEvents.forEach((physicalEvent,eventIndex)=>{
        const eventTime=parseTimestamp(physicalEvent.timestamp||physicalEvent.outage_date_time);
        if(!eventTime||!parsedTimes.length)return;
        let nearest=-1; let nearestDiff=Infinity;
        parsedTimes.forEach((timestamp,timeIndex)=>{if(!timestamp)return;const diff=Math.abs(timestamp.getTime()-eventTime.getTime());if(diff<nearestDiff){nearestDiff=diff;nearest=timeIndex}});
        if(nearest<0)return;
        transmissionMarkers.push({value:[times[nearest],(deviation[nearest]??0)+((eventIndex%4)-1.5)*Math.max(extent*.022,8)],transmission:physicalEvent});
      });
      const transmissionSeries=transmissionMarkers.length?[{name:'Physical Regulation - Transmission Line',type:'scatter',data:transmissionMarkers,yAxisIndex:0,symbol:towerSymbol,symbolSize:31,itemStyle:{color:'#050505',borderColor:'#facc15',borderWidth:2,shadowColor:'rgba(250,204,21,.9)',shadowBlur:12},emphasis:{scale:1.5},tooltip:{trigger:'item',formatter:params=>transmissionTooltip(params.data&&params.data.transmission||{})},z:22}]:[];
      const validFrequencyIndexes=frequency.map((value,i)=>value===null?-1:i).filter(i=>i>=0);
      const lowestFrequencyIndex=validFrequencyIndexes.reduce((best,i)=>best<0||frequency[i]<frequency[best]?i:best,-1);
      const maxOdIndex=deviation.reduce((best,value,i)=>value!==null&&(best<0||value>deviation[best])?i:best,-1);
      const maxOd=maxOdIndex>=0?deviation[maxOdIndex]:null;
      const odAtLowestFrequency=lowestFrequencyIndex>=0?deviation[lowestFrequencyIndex]:null;
      const differentMessageCount=new Set(crmsMessages.map(message=>String(message.message_no||'')+'|'+String(message.timestamp||message.message_date||'')+'|'+crmsCategory(message))).size;
      const messageBreakup=new Map();
      crmsMessages.forEach(message=>{const category=crmsLegend(message);messageBreakup.set(category,(messageBreakup.get(category)||0)+1)});
      const messageBreakupHtml=messageBreakup.size?'<div class="message-breakup">'+Array.from(messageBreakup.entries()).sort(([left],[right])=>{const li=crmsOrder.indexOf(left);const ri=crmsOrder.indexOf(right);return(li<0?999:li)-(ri<0?999:ri)||left.localeCompare(right)}).map(([category,count])=>'<span class="message-chip"><i style="background:'+crmsColor({category})+'"></i>'+esc(category)+': '+count+'</span>').join('')+'</div>':'<small>No mapped message.</small>';
      const regulatoryList=transmissionEvents.length?'<ul>'+transmissionEvents.map(item=>'<li><strong>'+esc(item.line_name||'Transmission line')+'</strong> - '+esc(item.timestamp||item.outage_date_time||'-')+(Array.isArray(item.owners)&&item.owners.length?' | '+esc(item.owners.join(', ')):'')+'</li>').join('')+'</ul>':'<small>No physical-regulation record for this state and event period.</small>';
      const resultsHtml='<div class="event-results"><div class="result-tile"><b>Maximum OD</b><strong>'+(maxOd===null?'-':Number(maxOd).toFixed(0)+' MW')+'</strong><small>'+(maxOdIndex<0?'-':esc(times[maxOdIndex]||''))+'</small></div><div class="result-tile"><b>OD at lowest frequency</b><strong>'+(odAtLowestFrequency===null?'-':Number(odAtLowestFrequency).toFixed(0)+' MW')+'</strong><small>'+(lowestFrequencyIndex<0?'-':Number(frequency[lowestFrequencyIndex]).toFixed(3)+' Hz | '+esc(times[lowestFrequencyIndex]||''))+'</small></div><div class="result-tile"><b>Different messages</b><strong>'+differentMessageCount+'</strong><small>'+crmsMessages.length+' mapped message record(s)</small>'+messageBreakupHtml+'</div><div class="result-tile"><b>Physical regulations</b><strong>'+transmissionEvents.length+'</strong><small>Transmission-line action(s)</small></div><div class="result-tile regulatory-details"><b>Physical regulatory details</b>'+regulatoryList+'</div></div>';
      const card=document.createElement('details'); card.className='card'; card.open=true;
      card.innerHTML='<summary><span>Annexure '+(index+1)+': '+esc(eventState)+'</span><em>Annexure - Deviation / Frequency</em></summary><div class="card-body"><div class="event-identity"><div class="event-state">'+esc(eventState)+'</div><div class="event-period"><strong>'+esc(event.event_name||event.event_id)+'</strong><span>'+esc(event.start_time||'')+' to '+esc(event.end_time||'')+'</span></div></div><h2 class="chart-title">Frequency (Hz) vs Deviation (MW)</h2><div class="chart frequency-chart"></div>'+(report.analysis?'':resultsHtml)+(hasGeneration?'<div class="comparison-heading">'+esc(eventState)+' Deviation vs State Generation</div><div class="axis-controls"><strong>Generation axis:</strong><span class="axis-buttons"></span><span>Deviation always remains on Secondary.</span></div><div class="chart generation-chart"></div>':'')+'</div>';
      if(report.analysis){card.dataset.state=eventState;card.dataset.event=String(event.event_index||event.event_id);card.hidden=stateFilter&&stateFilter.value!==eventState;}
      root.appendChild(card);
      let chart;
      const renderChart=()=>{if(chart||card.hidden)return;chart=echarts.init(card.querySelector('.frequency-chart'));
      if(report.analysis){const expand=document.createElement('button');expand.textContent='Expand';expand.style.cssText='float:right;margin:6px';expand.addEventListener('click',()=>card.requestFullscreen?.());card.querySelector('.card-body').prepend(expand);document.addEventListener('fullscreenchange',()=>{card.querySelector('.frequency-chart').style.height=document.fullscreenElement===card?'calc(100vh - 180px)':'560px';chart.resize()});}
      chart.setOption({
        animation:false,
        color:['#059669','#0284c7','#7c3aed'],
        tooltip:{trigger:'axis',axisPointer:{type:'cross'},formatter:params=>{const list=Array.isArray(params)?params:[params];const messageParam=list.find(item=>item.data&&item.data.crms);if(messageParam)return crmsTooltip(messageParam.data.crms);const transmissionParam=list.find(item=>item.data&&item.data.transmission);if(transmissionParam)return transmissionTooltip(transmissionParam.data.transmission);let html='<div style="font-size:12px;font-weight:800;margin-bottom:5px">'+esc(list[0]&&list[0].axisValue||'')+'</div>';list.forEach(item=>{if(item.value==null||item.seriesName===positiveShadeLabel||item.seriesName===negativeShadeLabel)return;const value=Array.isArray(item.value)?item.value[1]:item.value;html+='<div>'+item.marker+esc(item.seriesName)+': <strong>'+Number(value).toFixed(item.seriesName==='Frequency'?3:1)+'</strong></div>'});return html}},
        legend:{top:8,textStyle:{fontSize:13,fontWeight:700},selected:hasPurulia?{'Purulia PSP Net (G + P)':false}:{}},
        grid:{top:58,left:76,right:78,bottom:78},
        dataZoom:[{type:'inside'},{type:'slider',height:24,bottom:24}],
        xAxis:{type:'category',boundaryGap:false,data:times,axisLabel:{fontSize:11,formatter:v=>String(v).replace('T',' ').slice(5,16)}},
        yAxis:[
          {type:'value',name:'MW',min:-extent,max:extent,axisLine:{show:true},splitLine:{lineStyle:{color:'#e2e8f0'}}},
          {type:'value',name:'Frequency (Hz)',min:49.4,max:50.6,position:'right',axisLabel:{color:'#7c3aed',formatter:v=>Number(v).toFixed(2)},nameTextStyle:{color:'#7c3aed'}}
        ],
        series:[
          {name:positiveShadeLabel,type:'line',data:positiveShade,yAxisIndex:0,symbol:'none',lineStyle:{width:0},itemStyle:{color:'rgba(234,179,8,.32)'},areaStyle:{color:'rgba(234,179,8,.32)',origin:0},emphasis:{disabled:true},z:1},
          {name:negativeShadeLabel,type:'line',data:negativeShade,yAxisIndex:0,symbol:'none',lineStyle:{width:0},itemStyle:{color:'rgba(6,182,212,.27)'},areaStyle:{color:'rgba(6,182,212,.27)',origin:0},emphasis:{disabled:true},z:1},
          {name:eventState+' Deviation',type:'line',data:deviation,yAxisIndex:0,symbol:'none',lineStyle:{width:2.8,color:'#059669'},itemStyle:{color:'#059669'}},
          ...(hasPurulia?[{name:'Purulia PSP Net (G + P)',type:'line',data:purulia,yAxisIndex:0,symbol:'none',connectNulls:false,lineStyle:{width:2.8,color:'#0284c7'},itemStyle:{color:'#0284c7'}}]:[]),
          {name:'Frequency',type:'line',data:frequency,yAxisIndex:1,symbol:'none',lineStyle:{width:2.4,color:'#7c3aed'},itemStyle:{color:'#7c3aed'},markLine:{silent:true,symbol:'none',data:report.analysis?[{yAxis:49.9},{yAxis:49.7},{yAxis:49.5}]:[{yAxis:threshold}],lineStyle:{color:'#dc2626',type:'dashed'},label:{formatter:report.analysis?params=>params.value+' Hz':threshold+' Hz'}}},
          ...(report.analysis?[49.7,49.5].map((level,i)=>({name:'OD at f <'+level,type:'line',data:deviation.map((v,at)=>frequency[at]==null||v==null?null:frequency[at]<level?Math.max(v,0):0),yAxisIndex:0,symbol:'none',lineStyle:{width:0},areaStyle:{color:i?'#DC2626':'#EA580C',opacity:.3},z:i+2})):[]),
          ...crmsSeries,
          ...transmissionSeries
        ]
      });
      };card.renderChart=renderChart;renderChart();
      window.addEventListener('resize',()=>chart?.resize());
      if(hasGeneration){
        const comparisonChart=echarts.init(card.querySelector('.generation-chart'));
        comparisonChart.setOption({
          animation:false,
          tooltip:{trigger:'axis',axisPointer:{type:'cross'},valueFormatter:v=>v==null?'-':Number(v).toFixed(1)+' MW'},
          title:{text:eventState+' Deviation vs State Generation',subtext:'Configured generation categories'+(hasPurulia?' including Purulia PSP Net (G + P)':''),left:8,top:8,textStyle:{fontSize:17,fontWeight:900},subtextStyle:{fontSize:12,color:'#64748b',fontWeight:700}},
          legend:{top:62,type:'scroll',textStyle:{fontSize:13,fontWeight:700}},
          grid:{top:106,left:82,right:92,bottom:78},
          dataZoom:[{type:'inside'},{type:'slider',height:24,bottom:24}],
          xAxis:{type:'category',boundaryGap:false,data:times,axisLabel:{fontSize:11,formatter:v=>String(v).replace('T',' ').slice(5,16)}},
          yAxis:[
            {type:'value',name:'Generation (MW)',min:-generationExtent,max:generationExtent,axisLabel:{color:'#0369a1',fontWeight:700},nameTextStyle:{color:'#0369a1',fontWeight:900}},
            {type:'value',name:'Deviation / selected generation (MW)',min:-deviationExtent,max:deviationExtent,position:'right',axisLabel:{color:'#047857',fontWeight:700},nameTextStyle:{color:'#047857',fontWeight:900},splitLine:{show:false}}
          ],
          series:[
            {name:positiveShadeLabel,type:'line',data:positiveShade,yAxisIndex:1,symbol:'none',lineStyle:{width:0},itemStyle:{color:'rgba(234,179,8,.32)'},areaStyle:{color:'rgba(234,179,8,.32)',origin:0},emphasis:{disabled:true},z:1},
            {name:negativeShadeLabel,type:'line',data:negativeShade,yAxisIndex:1,symbol:'none',lineStyle:{width:0},itemStyle:{color:'rgba(6,182,212,.27)'},areaStyle:{color:'rgba(6,182,212,.27)',origin:0},emphasis:{disabled:true},z:1},
            {name:eventState+' Deviation',type:'line',data:deviation,yAxisIndex:1,symbol:'none',lineStyle:{width:3,color:'#059669'},itemStyle:{color:'#059669'},markLine:{silent:true,symbol:'none',data:[{yAxis:0}],lineStyle:{color:'#94a3b8',type:'dashed'},label:{formatter:'0 MW'}}},
            ...generationCategories.map(([label,categoryValues],categoryIndex)=>({name:label,type:'line',data:categoryValues,yAxisIndex:0,symbol:'none',connectNulls:false,lineStyle:{width:label.includes('Total')?3.3:2.5,color:generationColors[categoryIndex%generationColors.length]},itemStyle:{color:generationColors[categoryIndex%generationColors.length]}}))
          ]
        });
        const axisButtons=card.querySelector('.axis-buttons');
        generationCategories.forEach(([label])=>{
          const button=document.createElement('button');
          button.type='button';
          button.textContent=label+' · Primary';
          button.addEventListener('click',()=>{
            const secondary=button.classList.toggle('secondary');
            button.textContent=label+' · '+(secondary?'Secondary':'Primary');
            const current=comparisonChart.getOption();
            const moved=current.series.find(item=>item.name===label);
            if(moved) moved.yAxisIndex=secondary?1:0;
            const secondaryLabels=generationCategories.filter(([categoryLabel])=>{
              const match=Array.from(axisButtons.querySelectorAll('button')).find(item=>item.textContent.startsWith(categoryLabel+' ·'));
              return match&&match.classList.contains('secondary');
            }).map(([categoryLabel])=>categoryLabel);
            const primaryValues=generationCategories.filter(([categoryLabel])=>!secondaryLabels.includes(categoryLabel)).flatMap(([,values])=>values);
            const secondaryValues=deviation.concat(generationCategories.filter(([categoryLabel])=>secondaryLabels.includes(categoryLabel)).flatMap(([,values])=>values));
            const primaryExtent=scaleExtent(primaryValues);
            const secondaryExtent=scaleExtent(secondaryValues);
            current.yAxis[0].min=-primaryExtent; current.yAxis[0].max=primaryExtent;
            current.yAxis[1].min=-secondaryExtent; current.yAxis[1].max=secondaryExtent;
            comparisonChart.setOption({yAxis:current.yAxis,series:current.series},false);
          });
          axisButtons.appendChild(button);
        });
        window.addEventListener('resize',()=>comparisonChart.resize());
      }
    });
  <\/script>
</body>
</html>`;
	}, []);
	const viewConsolidatedHtml = async (response) => {
		let html = response.html_document || buildStackedEventsHtml(response.stacked_response);
		if (response.supplemental_html) html = html.replace("</body>", `${response.supplemental_html}</body>`);
		const blob = new Blob([html], { type: "text/html;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const preview = window.open(url, "_blank");
		if (preview) preview.opener = null;
		else await saveBlobToFile(blob, "Consolidated_Frequency_Analysis.html");
		setTimeout(() => URL.revokeObjectURL(url), 6e4);
	};
	const consolidateSelectedEvents = async (sources, eventType = "low") => {
		const response = await API.consolidateFrequencyAnalysis(sources, eventType);
		setConsolidatedAnalysis(response);
		return response;
	};
	const handleStackedEventsExport = (0, import_react.useCallback)(async () => {
		if (!stackedExportEventIds.length) {
			zt.error("Select at least one saved event.");
			return;
		}
		setStackedExporting(true);
		const loadingToast = zt.loading("Building stacked event charts...");
		try {
			const response = await API.getStackedFrequencyEvents({
				event_ids: stackedExportEventIds,
				states: stackedExportStates
			});
			const html = buildStackedEventsHtml(response);
			const fileState = stackedExportStates.join("_").replace(/\s+/g, "_");
			await saveBlobToFile(new Blob([html], { type: "text/html;charset=utf-8" }), `Frequency_Events_${fileState}.html`);
			const missingCount = response.missing?.length || 0;
			zt.success(`Exported ${response.events?.length || 0} event chart(s)${missingCount ? `; ${missingCount} unavailable` : ""}.`, { id: loadingToast });
			setStackedExportOpen(false);
		} catch (error) {
			const detail = error?.response?.data?.detail || error?.message || "Unable to create export.";
			zt.error(detail, { id: loadingToast });
		} finally {
			setStackedExporting(false);
		}
	}, [
		buildStackedEventsHtml,
		saveBlobToFile,
		stackedExportEventIds,
		stackedExportStates
	]);
	const openMessageTimeline = (0, import_react.useCallback)(() => {
		setMessageRanges((current) => current.length ? current : [{
			start_time: startTime,
			end_time: endTime
		}]);
		setMessageTimelineOpen(true);
	}, [endTime, startTime]);
	const updateMessageRange = (0, import_react.useCallback)((index, field, value) => {
		setMessageRanges((current) => current.map((item, itemIndex) => itemIndex === index ? {
			...item,
			[field]: value
		} : item));
	}, []);
	const loadMessageTimeline = (0, import_react.useCallback)(async () => {
		const invalid = messageRanges.some((item) => !item.start_time || !item.end_time || new Date(item.end_time) < new Date(item.start_time));
		if (!messageRanges.length || invalid) {
			zt.error("Please enter at least one valid date-time range.");
			return;
		}
		setMessageTimelineLoading(true);
		const loadingToast = zt.loading("Loading CRMS message chronology...");
		try {
			const response = await API.getFrequencyMessageTimeline(messageRanges);
			setMessageTimelineRows(response.rows || []);
			setMessageTimelineMeta(response);
			zt.success(`${response.row_count || 0} constituent message row(s) prepared.`, { id: loadingToast });
		} catch (error) {
			zt.error(error?.response?.data?.detail || error?.message || "Message chronology could not be prepared.", { id: loadingToast });
		} finally {
			setMessageTimelineLoading(false);
		}
	}, [messageRanges]);
	const messageTimelineMarkdown = (0, import_react.useCallback)(() => {
		const cell = (value) => String(value ?? "—").replace(/\|/g, "\\|");
		return [
			"| Time stamp | Frequency (Hz) | State / Control Area | Overdrawal / Deviation (MW) | Message type | Message No. |",
			"| --- | ---: | --- | ---: | --- | --- |",
			...messageTimelineRows.map((row) => `| ${cell(row.time)} | ${cell(row.frequency_hz)} | ${cell(row.state)} | ${cell(row.deviation_mw)} | ${cell(row.message_type)} | ${cell(row.message_no)} |`)
		].join("\n");
	}, [messageTimelineRows]);
	const copyMessageTimeline = (0, import_react.useCallback)(async () => {
		if (!messageTimelineRows.length) return;
		await navigator.clipboard.writeText(messageTimelineMarkdown());
		zt.success("Message chronology copied as a formatted table.");
	}, [messageTimelineMarkdown, messageTimelineRows.length]);
	const exportMessageTimeline = (0, import_react.useCallback)(async () => {
		if (!messageTimelineRows.length) return;
		const quote = (value) => `"${String(value ?? "").replace(/"/g, "\"\"")}"`;
		const csv = [[
			"Timestamp",
			"Frequency (Hz)",
			"State / Control Area",
			"Overdrawal / Deviation (MW)",
			"Message type",
			"Message No."
		], ...messageTimelineRows.map((row) => [
			row.timestamp,
			row.frequency_hz,
			row.state,
			row.deviation_mw,
			row.message_type,
			row.message_no
		])].map((row) => row.map(quote).join(",")).join("\r\n");
		await saveBlobToFile(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }), "Frequency_Message_Chronology.csv");
		zt.success("Message chronology downloaded.");
	}, [messageTimelineRows, saveBlobToFile]);
	const rawEditorColumns = [
		{
			key: "actual",
			label: "RTG Actual",
			color: "#0F172A",
			values: rawEditorActual
		},
		{
			key: "scada_file_actual",
			label: "SCADA File Actual",
			color: "#C2410C",
			values: rawEditorScadaFileActual
		},
		{
			key: "rtg_schedule",
			label: "RTG Schedule",
			color: "#15803D",
			values: rawEditorRtgSchedule
		},
		{
			key: "wbes_schedule",
			label: "WBES Schedule",
			color: "#0369A1",
			values: rawEditorWbesSchedule
		},
		{
			key: "scada_file_schedule",
			label: "SCADA File Schedule",
			color: "#F97316",
			values: rawEditorScadaFileSchedule
		},
		{
			key: "rtg_dc",
			label: "RTG DC",
			color: "#047857",
			values: rawEditorRtgDC
		},
		{
			key: "wbes_dc",
			label: "WBES DC",
			color: "#1D4ED8",
			values: rawEditorWbesDC
		},
		{
			key: "scada_file_dc",
			label: "SCADA File DC",
			color: "#EA580C",
			values: rawEditorScadaFileDC
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fe, {
			position: "top-right",
			reverseOrder: false
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			value: analysisMode,
			onChange: (_, mode) => setAnalysisMode(mode),
			sx: { mb: 2 },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
					value: "event",
					label: "Frequency Analysis ? Manual",
					disabled: dataLoading
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
					value: "automatic",
					label: "Frequency Event Analysis",
					disabled: dataLoading
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
					value: "long",
					label: "Long-Period Analysis",
					disabled: dataLoading
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			style: { display: analysisMode === "long" ? "block" : "none" },
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LongPeriodAnalysis, {
				saveBlob: saveBlobToFile,
				onHtmlReport: viewConsolidatedHtml
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			fullScreen: true,
			open: Boolean(consolidatedAnalysis),
			onClose: () => setConsolidatedAnalysis(null),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Consolidated Event Analysis", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
				sx: { float: "right" },
				onClick: () => setConsolidatedAnalysis(null),
				children: "?"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrequencyAnalysisResults, {
				result: consolidatedAnalysis,
				saveBlob: saveBlobToFile,
				onHtmlReport: viewConsolidatedHtml
			}) })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			style: { display: analysisMode === "automatic" ? "block" : "none" },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrequencyPreAnalysis, {
				onEventsSaved: loadAvailableDates,
				onConsolidate: consolidateSelectedEvents,
				storedEvents: availableEvents,
				busy: dataLoading || mapLoading,
				onAnalyze: analyzeSelectedPeriod,
				onViewResult: viewSelectedPeriodResult
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SavedEventReports, {
				onLoadGraphs: async (id) => API.exportSavedFrequencyReport({
					event_ids: [id],
					operation_report: true,
					format: "html",
					operation_sections: [
						"summary",
						"annexure_states",
						"annexure_generators"
					]
				}),
				onRenderGraphs: (frame, source, selection) => {
					frame.contentDocument?.querySelectorAll(".chart").forEach((node) => getInstanceByDom(node)?.dispose());
					const frequencyRow = source.rows.find((row) => row.is_frequency) || source.rows.find((row) => row.series?.frequency?.length);
					const context = {
						...source.context,
						frequencyRow,
						chartKinds: selection.kinds,
						hideHeading: true
					};
					const chosen = source.rows.filter((row) => row.is_frequency || selection.entities.includes(row.entity_id));
					const doc = frame.contentDocument;
					const html = buildInteractiveChartsHtml(chosen, context);
					const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
					doc.open();
					doc.write(html.replace(/<script[\s\S]*?<\/script>/g, ""));
					doc.close();
					if (!script) throw new Error("Event chart initialization is unavailable.");
					frame.contentWindow.echarts = echarts_exports;
					frame.contentWindow.Function("echarts", script)(echarts_exports);
					doc.querySelectorAll("details").forEach((card) => {
						card.open = true;
					});
					frame.contentWindow.captureReportCharts?.();
				},
				onOperationReport: generateOperationReport,
				onConsolidateAnalysis: consolidateSelectedEvents,
				availableEvents,
				busy: dataLoading || mapLoading,
				saveBlob: saveBlobToFile,
				onOpenEvent: async (id) => {
					const event = availableEvents.find((item) => item.event_id === id);
					if (event) await analyzeSelectedPeriod({
						...event,
						stored_event_id: id,
						event_type: event.event_type || "low"
					});
				},
				onViewHtml: async (_, options) => {
					const response = await API.exportSavedFrequencyReport(options);
					const context = {
						...response.context,
						frequencyRow: response.rows.find((row) => row.is_frequency) || response.rows.find((row) => row.series?.frequency?.length) || null
					};
					let html = buildInteractiveChartsHtml(response.include_existing_sections ? response.rows : [], context);
					if (!response.include_existing_sections) html = html.replace(/<script>[\s\S]*?<\/script>/, "");
					html = html.replace("</body>", `${response.supplemental_html}</body>`);
					const blob = new Blob([html], { type: "text/html;charset=utf-8" });
					const url = URL.createObjectURL(blob);
					const preview = window.open(url, "_blank");
					if (preview) preview.opener = null;
					else await saveBlobToFile(blob, `${String(context.title).replace(/[<>:"/\\|?*]/g, "_")}.html`);
					setTimeout(() => URL.revokeObjectURL(url), 6e4);
				}
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			style: { display: analysisMode === "event" ? "block" : "none" },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontWeight: 900,
						fontSize: 20,
						mb: 1
					},
					children: "Frequency Analysis ? Real-time manual preparation"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportHeader, {
					startTime,
					setStartTime,
					endTime,
					setEndTime,
					eventType,
					onEventTypeChange: handleEventTypeChange,
					rtgStatusMsg,
					rtgStatusOk,
					rtgStatusLoading,
					wbesLoaded,
					rtgLoaded,
					scadaLoaded,
					scadaFile,
					onFileSelect: handleFileSelect,
					onUploadClick: handleUploadClick,
					onProcessReport: handleProcessReport,
					dataLoading,
					showSchAct,
					setShowSchAct,
					syncLogs,
					onViewLogsClick: () => setShowLogsModal(true),
					availableDates,
					availableEvents,
					selectedEventId,
					onSelectEvent: handleSelectEvent,
					onDeleteEvent: handleDeleteEvent,
					eventNameDraft,
					setEventNameDraft,
					onCreateEvent: handleCreateEvent,
					selectedDbDate,
					setSelectedDbDate,
					useDatabase,
					setUseDatabase,
					onNewEvent: handleNewEvent,
					onResyncSource: handleResyncSource,
					includeGenerationComparison,
					setIncludeGenerationComparison
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						display: "flex",
						justifyContent: "flex-end",
						gap: "8px",
						flexWrap: "wrap",
						margin: "-8px 4px 10px"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: openMessageTimeline,
						title: "Build a chronological constituent-wise table from one or more CRMS message ranges",
						style: {
							display: "inline-flex",
							alignItems: "center",
							gap: "7px",
							padding: "8px 13px",
							border: "1px solid #1D4ED8",
							borderRadius: "9px",
							background: "#EFF6FF",
							color: "#1D4ED8",
							fontSize: "0.76rem",
							fontWeight: 850,
							cursor: "pointer"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 15 }), " Constituent message chronology"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setStackedExportEventIds((current) => current.length ? current : availableEvents.slice(0, 10).map((event) => event.event_id));
							setStackedExportOpen(true);
						},
						disabled: !availableEvents.length,
						title: "Select multiple states and up to ten saved event-days for interactive HTML charts",
						style: {
							display: "inline-flex",
							alignItems: "center",
							gap: "7px",
							padding: "8px 13px",
							border: "1px solid #0F766E",
							borderRadius: "9px",
							background: availableEvents.length ? "#ECFDF5" : "#F1F5F9",
							color: availableEvents.length ? "#065F46" : "#94A3B8",
							fontSize: "0.76rem",
							fontWeight: 850,
							cursor: availableEvents.length ? "pointer" : "not-allowed"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 }), " Stack saved events · HTML"]
					})]
				}),
				stackedExportOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					onClick: () => !stackedExporting && setStackedExportOpen(false),
					style: {
						position: "fixed",
						inset: 0,
						zIndex: 1e5,
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						padding: "20px",
						background: "rgba(15,23,42,0.48)",
						backdropFilter: "blur(8px)"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: (event) => event.stopPropagation(),
						style: {
							width: "min(760px, 96vw)",
							maxHeight: "88vh",
							overflow: "hidden",
							background: "#FFFFFF",
							border: "1px solid #B8E4D3",
							borderRadius: "18px",
							boxShadow: "0 28px 70px rgba(15,23,42,.3)"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								display: "flex",
								justifyContent: "space-between",
								alignItems: "center",
								gap: "16px",
								padding: "17px 20px",
								borderBottom: "1px solid #E2E8F0"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								style: {
									margin: 0,
									color: "#0F172A",
									fontSize: "1.05rem",
									fontWeight: 900
								},
								children: "Stack saved frequency events"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									marginTop: "3px",
									color: "#64748B",
									fontSize: "0.74rem"
								},
								children: "Choose one or more states and up to 10 saved event-days. Every state/event pair uses a separate Annexure chart section."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setStackedExportOpen(false),
								disabled: stackedExporting,
								style: {
									border: 0,
									background: "transparent",
									cursor: "pointer",
									color: "#64748B"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 19 })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: { padding: "16px 20px" },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										display: "flex",
										justifyContent: "space-between",
										alignItems: "center",
										marginBottom: "7px"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										style: {
											color: "#334155",
											fontSize: "0.72rem",
											fontWeight: 850
										},
										children: "States"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										style: {
											color: "#64748B",
											fontSize: "0.68rem",
											fontWeight: 800
										},
										children: [stackedExportStates.length, " selected"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										display: "flex",
										flexWrap: "wrap",
										gap: "7px",
										padding: "10px",
										border: "1px solid #CBD5E1",
										borderRadius: "10px",
										background: "#F8FAFC"
									},
									children: [
										"BIHAR",
										"JHARKHAND",
										"ODISHA",
										"WEST BENGAL",
										"SIKKIM",
										"DVC"
									].map((state) => {
										const selected = stackedExportStates.includes(state);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											style: {
												display: "inline-flex",
												alignItems: "center",
												gap: "5px",
												padding: "5px 9px",
												border: `1px solid ${selected ? "#10B981" : "#CBD5E1"}`,
												borderRadius: "999px",
												background: selected ? "#ECFDF5" : "#FFF",
												color: selected ? "#065F46" : "#475569",
												fontSize: "0.7rem",
												fontWeight: 850,
												cursor: "pointer"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: selected,
												onChange: () => toggleStackedExportState(state),
												style: { accentColor: "#047857" }
											}), state]
										}, state);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										display: "flex",
										justifyContent: "space-between",
										alignItems: "center",
										margin: "15px 0 7px"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: {
											color: "#334155",
											fontSize: "0.72rem",
											fontWeight: 850
										},
										children: "Saved events"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										style: {
											padding: "3px 8px",
											borderRadius: "999px",
											background: stackedExportEventIds.length >= 8 ? "#DCFCE7" : "#EFF6FF",
											color: stackedExportEventIds.length >= 8 ? "#166534" : "#1D4ED8",
											fontSize: "0.69rem",
											fontWeight: 900
										},
										children: [stackedExportEventIds.length, "/10 selected"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										maxHeight: "42vh",
										overflowY: "auto",
										border: "1px solid #E2E8F0",
										borderRadius: "11px"
									},
									children: availableEvents.map((event, index) => {
										const checked = stackedExportEventIds.includes(event.event_id);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											style: {
												display: "grid",
												gridTemplateColumns: "22px 1fr auto",
												gap: "9px",
												alignItems: "center",
												padding: "10px 12px",
												borderBottom: index === availableEvents.length - 1 ? 0 : "1px solid #E2E8F0",
												background: checked ? "#F0FDFA" : "#FFF",
												cursor: "pointer"
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked,
													onChange: () => toggleStackedExportEvent(event.event_id),
													style: {
														width: "16px",
														height: "16px",
														accentColor: "#047857"
													}
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													style: {
														display: "block",
														color: "#0F172A",
														fontSize: "0.76rem"
													},
													children: event.name || event.event_id
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													style: {
														color: "#64748B",
														fontSize: "0.67rem"
													},
													children: [
														event.start_time || "",
														" to ",
														event.end_time || ""
													]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: {
														color: event.event_type === "high" ? "#9A3412" : "#075985",
														fontSize: "0.65rem",
														fontWeight: 900,
														textTransform: "uppercase"
													},
													children: event.event_type || "low"
												})
											]
										}, event.event_id);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										display: "flex",
										justifyContent: "flex-end",
										gap: "9px",
										marginTop: "16px"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setStackedExportOpen(false),
										disabled: stackedExporting,
										style: {
											padding: "9px 15px",
											border: "1px solid #CBD5E1",
											borderRadius: "9px",
											background: "#FFF",
											color: "#334155",
											fontWeight: 800
										},
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleStackedEventsExport,
										disabled: stackedExporting || !stackedExportEventIds.length,
										style: {
											display: "inline-flex",
											alignItems: "center",
											gap: "7px",
											padding: "9px 16px",
											border: 0,
											borderRadius: "9px",
											background: stackedExporting || !stackedExportEventIds.length ? "#94A3B8" : "linear-gradient(135deg,#03624C,#0F766E)",
											color: "#FFF",
											fontWeight: 850,
											cursor: stackedExporting ? "wait" : "pointer"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 }),
											" ",
											stackedExporting ? "Preparing..." : "Export stacked HTML"
										]
									})]
								})
							]
						})]
					})
				}),
				messageTimelineOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					onClick: () => !messageTimelineLoading && setMessageTimelineOpen(false),
					style: {
						position: "fixed",
						inset: 0,
						zIndex: 1e5,
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						padding: "18px",
						background: "rgba(15,23,42,0.52)",
						backdropFilter: "blur(8px)"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: (event) => event.stopPropagation(),
						style: {
							width: "min(1180px, 98vw)",
							maxHeight: "92vh",
							display: "flex",
							flexDirection: "column",
							overflow: "hidden",
							background: "#FFFFFF",
							border: "1px solid #BFDBFE",
							borderRadius: "18px",
							boxShadow: "0 28px 70px rgba(15,23,42,.32)"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									justifyContent: "space-between",
									alignItems: "center",
									gap: "16px",
									padding: "17px 20px",
									color: "#FFFFFF",
									background: "linear-gradient(105deg,#07194F 0%,#0754B8 62%,#1186D4 100%)"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									style: {
										margin: 0,
										fontSize: "1.08rem",
										fontWeight: 900
									},
									children: "Constituent message chronology"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										marginTop: "3px",
										color: "rgba(255,255,255,.82)",
										fontSize: "0.74rem"
									},
									children: "Select multiple date-time ranges. CRMS Frequency/Deviation messages are expanded constituent-wise and arranged chronologically."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setMessageTimelineOpen(false),
									disabled: messageTimelineLoading,
									style: {
										border: 0,
										background: "transparent",
										cursor: "pointer",
										color: "#FFFFFF"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20 })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									padding: "15px 20px 10px",
									borderBottom: "1px solid #E2E8F0",
									background: "#F8FAFC"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											display: "flex",
											justifyContent: "space-between",
											alignItems: "center",
											gap: "12px",
											marginBottom: "9px"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											style: {
												color: "#0F172A",
												fontSize: "0.8rem"
											},
											children: "Date-time ranges"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											style: {
												color: "#64748B",
												fontSize: "0.68rem"
											},
											children: "Overlapping ranges are allowed; duplicate CRMS messages are removed automatically."
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setMessageRanges((current) => [...current, {
												start_time: startTime,
												end_time: endTime
											}]),
											disabled: messageRanges.length >= 20,
											style: {
												display: "inline-flex",
												alignItems: "center",
												gap: "5px",
												padding: "7px 11px",
												border: "1px solid #2563EB",
												borderRadius: "8px",
												background: "#EFF6FF",
												color: "#1D4ED8",
												fontSize: "0.72rem",
												fontWeight: 850
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 14 }), " Add range"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											maxHeight: "170px",
											overflowY: "auto",
											display: "grid",
											gap: "7px"
										},
										children: messageRanges.map((range, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												display: "grid",
												gridTemplateColumns: "30px minmax(210px,1fr) minmax(210px,1fr) 34px",
												gap: "8px",
												alignItems: "center"
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													style: {
														color: "#64748B",
														fontSize: "0.7rem",
														fontWeight: 900
													},
													children: [index + 1, "."]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "datetime-local",
													value: range.start_time,
													onChange: (event) => updateMessageRange(index, "start_time", event.target.value),
													style: {
														width: "100%",
														padding: "8px 9px",
														border: "1px solid #CBD5E1",
														borderRadius: "8px",
														color: "#0F172A",
														fontSize: "0.76rem"
													}
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "datetime-local",
													value: range.end_time,
													onChange: (event) => updateMessageRange(index, "end_time", event.target.value),
													style: {
														width: "100%",
														padding: "8px 9px",
														border: "1px solid #CBD5E1",
														borderRadius: "8px",
														color: "#0F172A",
														fontSize: "0.76rem"
													}
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"aria-label": `Remove range ${index + 1}`,
													onClick: () => setMessageRanges((current) => current.filter((_, itemIndex) => itemIndex !== index)),
													disabled: messageRanges.length === 1,
													style: {
														display: "grid",
														placeItems: "center",
														width: "32px",
														height: "32px",
														border: "1px solid #FCA5A5",
														borderRadius: "8px",
														background: "#FEF2F2",
														color: messageRanges.length === 1 ? "#CBD5E1" : "#B91C1C",
														cursor: messageRanges.length === 1 ? "not-allowed" : "pointer"
													},
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
												})
											]
										}, index))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											display: "flex",
											justifyContent: "space-between",
											alignItems: "center",
											gap: "10px",
											marginTop: "11px"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											style: {
												color: "#64748B",
												fontSize: "0.7rem"
											},
											children: "Missing deviation is calculated from state actual minus schedule using the Schedule Data sources."
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: loadMessageTimeline,
											disabled: messageTimelineLoading || !messageRanges.length,
											style: {
												display: "inline-flex",
												alignItems: "center",
												gap: "7px",
												padding: "9px 16px",
												border: 0,
												borderRadius: "9px",
												background: messageTimelineLoading ? "#94A3B8" : "linear-gradient(135deg,#0754B8,#1186D4)",
												color: "#FFFFFF",
												fontWeight: 850,
												cursor: messageTimelineLoading ? "wait" : "pointer"
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 15 }),
												" ",
												messageTimelineLoading ? "Fetching CRMS..." : "Generate chronology"
											]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									minHeight: "220px",
									overflow: "auto",
									padding: "14px 20px 18px"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										display: "flex",
										justifyContent: "space-between",
										alignItems: "center",
										gap: "10px",
										marginBottom: "9px"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											color: "#475569",
											fontSize: "0.72rem",
											fontWeight: 800
										},
										children: messageTimelineMeta ? `${messageTimelineMeta.message_count || 0} unique CRMS message(s) · ${messageTimelineRows.length} constituent row(s) · ${messageTimelineRows.filter((row) => row.data_source === "Schedule Data fallback").length} Schedule Data fallback row(s)` : "Generate the chronology to view results."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											display: "flex",
											gap: "7px"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: copyMessageTimeline,
											disabled: !messageTimelineRows.length,
											style: {
												display: "inline-flex",
												alignItems: "center",
												gap: "5px",
												padding: "6px 10px",
												border: "1px solid #CBD5E1",
												borderRadius: "8px",
												background: "#FFF",
												color: "#334155",
												fontSize: "0.69rem",
												fontWeight: 850
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clipboard, { size: 13 }), " Copy table"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: exportMessageTimeline,
											disabled: !messageTimelineRows.length,
											style: {
												display: "inline-flex",
												alignItems: "center",
												gap: "5px",
												padding: "6px 10px",
												border: "1px solid #0F766E",
												borderRadius: "8px",
												background: "#ECFDF5",
												color: "#065F46",
												fontSize: "0.69rem",
												fontWeight: 850
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 13 }), " CSV"]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									style: {
										width: "100%",
										minWidth: "920px",
										borderCollapse: "separate",
										borderSpacing: 0,
										fontSize: "0.73rem"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
										"Time stamp",
										"Frequency (Hz)",
										"State / Control Area",
										"Overdrawal / Deviation (MW)",
										"Message type",
										"Message No."
									].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: {
											position: "sticky",
											top: 0,
											padding: "9px 10px",
											border: "1px solid #CBD5E1",
											background: "#EAF2FF",
											color: "#003B82",
											textAlign: label.includes("Frequency") || label.includes("Deviation") ? "right" : "left",
											fontWeight: 900
										},
										children: label
									}, label)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [!messageTimelineRows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										colSpan: 6,
										style: {
											padding: "42px 12px",
											border: "1px solid #E2E8F0",
											color: "#64748B",
											textAlign: "center",
											fontWeight: 750
										},
										children: "No chronology generated yet."
									}) }), messageTimelineRows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										title: `Data source: ${row.data_source}`,
										style: { background: index % 2 ? "#F8FAFC" : "#FFFFFF" },
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												style: {
													padding: "8px 10px",
													border: "1px solid #E2E8F0",
													whiteSpace: "nowrap",
													fontWeight: 800
												},
												children: row.time
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												style: {
													padding: "8px 10px",
													border: "1px solid #E2E8F0",
													textAlign: "right",
													color: row.frequency_hz == null ? "#B91C1C" : "inherit"
												},
												children: row.frequency_hz ?? "—"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												style: {
													padding: "8px 10px",
													border: "1px solid #E2E8F0",
													fontWeight: 800
												},
												children: row.state
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												style: {
													padding: "8px 10px",
													border: "1px solid #E2E8F0",
													textAlign: "right",
													color: row.deviation_mw == null ? "#B91C1C" : "inherit",
													fontWeight: 850
												},
												children: row.deviation_mw == null ? "—" : Number(row.deviation_mw).toLocaleString("en-IN")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												style: {
													padding: "8px 10px",
													border: "1px solid #E2E8F0"
												},
												children: row.message_type
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												style: {
													padding: "8px 10px",
													border: "1px solid #E2E8F0",
													whiteSpace: "nowrap"
												},
												children: row.message_no
											})
										]
									}, `${row.timestamp}-${row.message_no}-${row.state}-${index}`))] })]
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: {
						display: "flex",
						gap: "8px",
						marginBottom: "16px",
						padding: "6px",
						background: "linear-gradient(135deg, #E8F5F1 0%, #F8FCFA 100%)",
						border: "1px solid rgba(184, 228, 211, 0.82)",
						borderRadius: "15px 15px 11px 11px"
					},
					children: TABS.map((t) => {
						const Icon = t.icon;
						const active = tab === t.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setTab(t.id),
							style: {
								display: "flex",
								alignItems: "center",
								gap: "8px",
								padding: "9px 18px",
								border: active ? "1px solid #03624C" : "1px solid transparent",
								borderRadius: "11px",
								background: active ? "linear-gradient(135deg, #022726 0%, #03624C 100%)" : "rgba(255, 255, 255, 0.78)",
								fontWeight: active ? 800 : 600,
								fontSize: "0.84rem",
								color: active ? "#FFFFFF" : "#03624C",
								cursor: "pointer",
								transition: "all 0.15s ease",
								boxShadow: active ? "0 8px 18px rgba(3, 98, 76, 0.22)" : "none"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 14 }), t.label]
						}, t.id);
					})
				}),
				tab === "report" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: scadaLoaded ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExportBar, {
						onExportHtml: () => openExportSelection("html"),
						onExportPdf: () => openExportSelection("pdf"),
						onExportDocx: () => openExportSelection("docx"),
						onExportExcel: () => openExportSelection("excel"),
						exportingHtml,
						exportingPdf,
						exportingDocx,
						exportingExcel,
						disabled: dataLoading
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "d-flex align-items-center justify-content-between gap-3 px-3 py-2 mb-3",
						style: {
							border: "1px solid #BFD3F8",
							borderRadius: "10px",
							background: "#F7FAFF",
							color: "#0F172A",
							fontSize: "0.76rem",
							fontWeight: 800
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: {
								fontSize: "0.78rem",
								color: "#0F172A",
								fontWeight: 900
							},
							children: "Front page visualization font"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: {
								fontSize: "0.66rem",
								color: "#64748B",
								fontWeight: 700
							},
							children: "Applies to visible charts and individual PNG downloads."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex align-items-center gap-2",
							style: { minWidth: "260px" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: "12",
								max: "24",
								step: "1",
								value: visualizationFontSize,
								onChange: (e) => setVisualizationFontSize(Number(e.target.value)),
								style: {
									width: "190px",
									accentColor: "#03624C"
								}
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								style: {
									minWidth: "38px",
									textAlign: "right",
									color: "#03624C",
									fontWeight: 900
								},
								children: [visualizationFontSize, " pt"]
							})]
						})]
					}),
					systemFrequencyRow?.series?.timestamps?.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							background: "#FFFFFF",
							border: "1px solid rgba(175, 196, 234, 0.72)",
							borderRadius: "14px",
							padding: "14px",
							marginBottom: "16px",
							boxShadow: "0 8px 22px rgba(15, 111, 219, 0.055)"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex align-items-center justify-content-between gap-2 mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								style: {
									margin: 0,
									fontSize: "0.92rem",
									fontWeight: 900,
									color: "#0F172A"
								},
								children: "System Frequency Time Series"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								style: {
									margin: "2px 0 0",
									fontSize: "0.72rem",
									color: "#64748B",
									fontWeight: 700
								},
								children: [
									startTime,
									" to ",
									endTime
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: downloadVisibleFrequencyChart,
								className: "btn btn-sm theme-btn-outline d-inline-flex align-items-center gap-1",
								style: {
									fontSize: "0.74rem",
									fontWeight: 800,
									whiteSpace: "nowrap"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 }), "Download"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrequencyOnlyChart, {
							ref: visibleFrequencyChartRef,
							row: systemFrequencyRow,
							startTime,
							endTime,
							fontSize: visualizationFontSize,
							height: 380
						})]
					}),
					rows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "d-flex align-items-center justify-content-between gap-2 px-3 py-2 mb-3",
						style: {
							border: "1px solid #BFD3F8",
							borderRadius: "10px",
							background: "#F7FAFF",
							color: "#0F172A",
							fontSize: "0.75rem",
							fontWeight: 800
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"CRMS Frequency/Deviation messages:",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "ms-1",
									children: crmsMessages.length
								}),
								" fetched,",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "ms-1",
									children: crmsMappedCount
								}),
								" plotted on utility charts",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ms-2",
									children: "Transmission regulation events:"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "ms-1",
									children: transmissionLineEvents.length
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn btn-sm theme-btn-outline py-0 px-2",
								onClick: () => loadCrmsMessages(startTime, endTime),
								disabled: crmsStatus.loading,
								children: crmsStatus.loading ? "Loading..." : "Refresh CRMS"
							}),
							crmsStatus.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-danger ms-auto",
								children: crmsStatus.error
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataSourceAuditPanel, {
						rows,
						open: showAuditPanel,
						onToggle: () => setShowAuditPanel((prev) => !prev),
						onEditRow: handleOpenRawDataEditor
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExecutiveSummary, {
						value: introDesc,
						onChange: setIntroDesc
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							background: "linear-gradient(180deg, #E8F5F1 0%, #FFFFFF 56px)",
							padding: "16px",
							borderRadius: "14px",
							border: "1px solid rgba(184, 228, 211, 0.72)",
							boxShadow: "0 8px 22px rgba(3, 98, 76, 0.055)",
							marginBottom: "16px"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-between gap-2 mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									style: {
										fontSize: "0.78rem",
										fontWeight: 800,
										color: "#1E293B",
										display: "block",
										margin: 0
									},
									children: "State Drawal Compliance Notes & Observation"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setStateObservation(autoObservations.stateText || ""),
										className: "btn btn-sm theme-btn-outline py-1 px-2",
										disabled: !autoObservations.stateText,
										children: "Regenerate"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleCreateEvent(),
										className: "btn btn-sm theme-btn-outline d-inline-flex align-items-center gap-1 py-1 px-2",
										disabled: !rows.length,
										title: "Save observations, chart notes and current event data",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 13 }), "Save Notes"]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								value: stateDesc,
								onChange: (e) => setStateDesc(e.target.value),
								rows: 3,
								style: {
									width: "100%",
									border: "1px solid #CBD5E1",
									borderRadius: "8px",
									padding: "8px 12px",
									fontSize: "0.78rem",
									color: "#334155",
									outline: "none",
									resize: "vertical",
									fontFamily: "inherit"
								},
								placeholder: "Add summaries or remarks for state drawal compliance..."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								value: stateObservation,
								onChange: (e) => setStateObservation(e.target.value),
								rows: 3,
								style: {
									width: "100%",
									border: "1px solid #CBD5E1",
									borderRadius: "8px",
									padding: "8px 12px",
									marginTop: "8px",
									fontSize: "0.78rem",
									color: "#334155",
									outline: "none",
									resize: "vertical",
									fontFamily: "inherit",
									background: "#FFFFFF"
								},
								placeholder: "Editable state observation for this report section..."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StateComplianceTable, {
						rows: stateRows,
						expandedRowIds,
						onToggleExpand: toggleRowExpansion,
						onExpandAll: () => expandRows(stateRows),
						onCollapseAll: () => collapseRows(stateRows),
						onUpdateRowField: updateRowField,
						showSchAct,
						onEditRawData: handleOpenRawDataEditor,
						chartFontSize: visualizationFontSize
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							background: "linear-gradient(180deg, #E8F5F1 0%, #FFFFFF 56px)",
							padding: "16px",
							borderRadius: "14px",
							border: "1px solid rgba(184, 228, 211, 0.72)",
							boxShadow: "0 8px 22px rgba(3, 98, 76, 0.055)",
							marginBottom: "16px"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-between gap-2 mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									style: {
										fontSize: "0.78rem",
										fontWeight: 800,
										color: "#1E293B",
										display: "block",
										margin: 0
									},
									children: "Generator Section Observations"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setGeneratorObservation(autoObservations.generatorText || ""),
										className: "btn btn-sm theme-btn-outline py-1 px-2",
										disabled: !autoObservations.generatorText,
										children: "Regenerate"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleCreateEvent(),
										className: "btn btn-sm theme-btn-outline d-inline-flex align-items-center gap-1 py-1 px-2",
										disabled: !rows.length,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 13 }), "Save Notes"]
									})]
								})]
							}),
							eventType === "high" && autoObservations.sectionStats.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									display: "grid",
									gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
									gap: 8,
									marginBottom: 10
								},
								children: autoObservations.sectionStats.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										border: "1px solid #D7E1EA",
										borderRadius: 10,
										padding: "9px 10px",
										background: "#FFFFFF"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											style: {
												color: "#03624C",
												fontSize: "0.7rem",
												fontWeight: 900
											},
											children: section.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											style: {
												color: "#0F172A",
												fontSize: "1rem",
												fontWeight: 950
											},
											children: fmtPctText(section.minPct)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												color: "#64748B",
												fontSize: "0.64rem",
												fontWeight: 750
											},
											children: [
												"Fleet minimum generation vs 94% cap on bar (",
												section.count,
												" units)"
											]
										})
									]
								}, section.label))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								value: generatorObservation,
								onChange: (e) => setGeneratorObservation(e.target.value),
								rows: 4,
								style: {
									width: "100%",
									border: "1px solid #CBD5E1",
									borderRadius: "8px",
									padding: "8px 12px",
									fontSize: "0.78rem",
									color: "#334155",
									outline: "none",
									resize: "vertical",
									fontFamily: "inherit",
									background: "#FFFFFF"
								},
								placeholder: "Editable generator observation for this report section..."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GeneratorComplianceTable, {
						rows: generatorRows,
						expandedRowIds,
						onToggleExpand: toggleRowExpansion,
						onExpandAll: () => expandRows(generatorRows),
						onCollapseAll: () => collapseRows(generatorRows),
						onUpdateRowField: updateRowField,
						genDesc,
						onUpdateGenDesc: setGenDesc,
						showSchAct,
						onEditRawData: handleOpenRawDataEditor,
						chartFontSize: visualizationFontSize
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: handleUploadClick,
					style: {
						background: "#FFFFFF",
						borderRadius: "16px",
						border: "1px dashed #CBD5E1",
						padding: "80px 40px",
						textAlign: "center",
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
						gap: "16px",
						boxShadow: "0 4px 12px rgba(0,0,0,0.02)",
						cursor: "pointer",
						transition: "all 0.15s ease"
					},
					onMouseEnter: (e) => {
						e.currentTarget.style.borderColor = "#6366F1";
						e.currentTarget.style.background = "#F8FAFC";
					},
					onMouseLeave: (e) => {
						e.currentTarget.style.borderColor = "#CBD5E1";
						e.currentTarget.style.background = "#FFFFFF";
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: {
							width: "60px",
							height: "60px",
							borderRadius: "50%",
							background: "rgba(99, 102, 241, 0.08)",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							color: "#6366F1"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileUp, { size: 28 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						style: {
							fontSize: "1rem",
							fontWeight: 800,
							color: "#1E293B",
							margin: "0 0 6px 0"
						},
						children: "Upload SCADA Data to Build Report"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						style: {
							fontSize: "0.8rem",
							color: "#64748B",
							margin: 0,
							maxWidth: "400px"
						},
						children: "To view deviation plots and compute low frequency grid compliance statistics, upload your operational Excel document."
					})] })]
				}) }),
				tab === "mapping" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						background: "#FFFFFF",
						borderRadius: "16px",
						padding: "16px",
						border: "1px solid #E2E8F0"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center",
							marginBottom: "16px"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							style: {
								fontSize: "0.95rem",
								fontWeight: 800,
								color: "#0F172A",
								margin: 0
							},
							children: "Plant and Source Mapping Settings"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								fontSize: "0.74rem",
								color: "#64748B",
								margin: "2px 0 0"
							},
							children: "Click the MIS Name cell to enter the exact stationName used by the MIS API, then click Save changes."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								display: "flex",
								gap: "8px"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: handleExportMapping,
									style: {
										background: "#F1F5F9",
										border: "1px solid #CBD5E1",
										borderRadius: "8px",
										padding: "6px 16px",
										color: "#475569",
										fontSize: "0.78rem",
										fontWeight: 700,
										cursor: "pointer",
										transition: "all 0.15s ease"
									},
									children: "📥 Export Mapping"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: handleImportMappingClick,
									style: {
										background: "#03624C",
										border: "none",
										borderRadius: "8px",
										padding: "6px 16px",
										color: "#FFFFFF",
										fontSize: "0.78rem",
										fontWeight: 700,
										cursor: "pointer",
										transition: "all 0.15s ease"
									},
									children: "📤 Import Mapping"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: mappingFileInputRef,
									type: "file",
									accept: ".xlsx,.xls",
									style: { display: "none" },
									onChange: handleMappingFileChange
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlantMappingGrid, {
						data: mapData,
						loading: mapLoading,
						onSave: saveMapping,
						maxHeight: "60vh"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: fileInputRef,
					type: "file",
					accept: ".xlsx,.xls",
					style: { display: "none" },
					onChange: handleFileChange
				}),
				pendingExportType && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: {
						position: "fixed",
						inset: 0,
						background: "rgba(15, 23, 42, 0.45)",
						backdropFilter: "blur(5px)",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						zIndex: 99999,
						padding: "20px"
					},
					onClick: () => setPendingExportType(null),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "theme-glass-card",
						style: {
							width: "min(1080px, 96vw)",
							maxHeight: "88vh",
							overflow: "auto",
							padding: "18px"
						},
						onClick: (event) => event.stopPropagation(),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-start justify-content-between gap-3 mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "fw-bold text-dark mb-1",
									style: { fontSize: "1rem" },
									children: "Select Report Content Before Download"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-muted mb-0",
									style: { fontSize: "0.76rem" },
									children: [
										"Download format: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: pendingExportType.toUpperCase() }),
										". Choose states, generators and plots for this report."
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn btn-sm theme-btn-outline",
									onClick: () => setPendingExportType(null),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-center justify-content-between gap-2 flex-wrap rounded-3 border bg-light px-3 py-2 mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "fw-bold text-dark",
									style: { fontSize: "0.78rem" },
									children: [
										"Selected: ",
										selectedExportStateIds.length,
										"/",
										exportStateOptions.length,
										" states, ",
										exportRows.filter((row) => !row.is_state && !row.is_frequency).length,
										"/",
										exportGeneratorOptions.length,
										" generators"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-secondary fw-bold",
									style: { fontSize: "0.72rem" },
									children: [
										exportReportMode === "with_annexure" ? "Summary + annexure" : "Summary only",
										" | ",
										exportIncludeFrequencyPlot ? "1 frequency plot" : "No frequency plot",
										" | ",
										exportIncludeDeviationPlot ? "Deviation plot" : "No deviation plot",
										" | Font ",
										exportFontSize,
										" pt"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "grid",
									gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
									gap: "12px"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-3 border bg-white p-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "d-flex align-items-center justify-content-between mb-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "fw-bold text-dark",
												style: { fontSize: "0.8rem" },
												children: "States"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "d-flex gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: "btn btn-sm theme-btn-outline py-0 px-2",
													onClick: () => setSelectedExportStateIds(exportStateOptions.map((item) => item.id)),
													children: "All"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: "btn btn-sm theme-btn-outline py-0 px-2",
													onClick: () => setSelectedExportStateIds([]),
													children: "None"
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "d-flex flex-wrap gap-1",
											children: exportStateOptions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "d-flex align-items-center gap-1 rounded-pill border bg-light px-2 py-1 mb-0",
												style: {
													fontSize: "0.74rem",
													fontWeight: 800,
													cursor: "pointer"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: selectedExportStateIds.includes(item.id),
													onChange: () => toggleExportState(item.id),
													style: { accentColor: "#03624C" }
												}), item.label]
											}, `modal-state-${item.id}`))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-3 border bg-white p-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "d-flex align-items-center justify-content-between gap-2 mb-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "fw-bold text-dark",
													style: { fontSize: "0.8rem" },
													children: "Generators"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "d-flex gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														className: "btn btn-sm theme-btn-outline py-0 px-2",
														onClick: () => setSelectedExportGeneratorIds(filteredExportGeneratorOptions.map((item) => item.id)),
														children: "All"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														className: "btn btn-sm theme-btn-outline py-0 px-2",
														onClick: () => setSelectedExportGeneratorIds([]),
														children: "None"
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "d-flex gap-2 mb-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
													className: "form-select theme-input py-1",
													value: exportFuelFilter,
													onChange: (event) => setExportFuelFilter(event.target.value),
													style: {
														maxWidth: 150,
														fontSize: "0.74rem",
														fontWeight: 800
													},
													children: exportFuelOptions.map((fuel) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: fuel,
														children: fuel === "ALL_FUELS" ? "All fuels" : fuel
													}, fuel))
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "position-relative flex-grow-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
														size: 13,
														className: "position-absolute text-secondary",
														style: {
															left: 9,
															top: 9
														}
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														className: "form-control theme-input py-1",
														value: exportGeneratorFilter,
														onChange: (event) => setExportGeneratorFilter(event.target.value),
														placeholder: "Search generator, state or fuel",
														style: {
															paddingLeft: 30,
															fontSize: "0.74rem"
														}
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "d-flex flex-wrap gap-1 mb-2",
												"aria-label": "Generator group selection shortcuts",
												children: exportGeneratorGroups.map((group) => {
													const allSelected = group.ids.length > 0 && group.ids.every((id) => selectedExportGeneratorIds.includes(id));
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														className: `btn btn-sm py-0 px-2 ${allSelected ? "theme-btn-primary" : "theme-btn-outline"}`,
														onClick: () => toggleExportGeneratorGroup(group.ids),
														disabled: !group.ids.length,
														title: `${allSelected ? "Deselect" : "Select"} all ${group.label} generators`,
														style: { fontSize: "0.68rem" },
														children: [
															group.label,
															" (",
															group.ids.length,
															")"
														]
													}, `generator-group-${group.key}`);
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "d-flex flex-column gap-1",
												style: {
													maxHeight: 240,
													overflow: "auto"
												},
												children: filteredExportGeneratorOptions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "d-flex align-items-center gap-2 rounded-3 border bg-light px-2 py-1 mb-0",
													style: {
														fontSize: "0.72rem",
														fontWeight: 800,
														cursor: "pointer"
													},
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "checkbox",
															checked: selectedExportGeneratorIds.includes(item.id),
															onChange: () => toggleExportGenerator(item.id),
															style: { accentColor: "#03624C" }
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-truncate",
															title: item.label,
															children: item.label
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "ms-auto text-secondary",
															children: item.state
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-muted",
															children: item.fuel
														})
													]
												}, `modal-generator-${item.id}`))
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-3 border bg-white p-2",
										children: [
											(pendingExportType === "pdf" || pendingExportType === "docx") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "fw-bold text-dark mb-2",
													style: { fontSize: "0.8rem" },
													children: "Report layout"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "d-flex align-items-center gap-2 rounded-3 border bg-light px-2 py-2 mb-2",
													style: { cursor: "pointer" },
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "radio",
														checked: exportReportMode === "summary",
														onChange: () => setExportReportMode("summary"),
														style: { accentColor: "#03624C" }
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "fw-bold text-dark",
														style: { fontSize: "0.76rem" },
														children: "Executive summary only"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "d-flex align-items-center gap-2 rounded-3 border bg-light px-2 py-2 mb-3",
													style: { cursor: "pointer" },
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "radio",
														checked: exportReportMode === "with_annexure",
														onChange: () => setExportReportMode("with_annexure"),
														style: { accentColor: "#03624C" }
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "fw-bold text-dark",
														style: { fontSize: "0.76rem" },
														children: "Executive summary with annexure plots"
													})]
												})
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "fw-bold text-dark mb-2",
												style: { fontSize: "0.8rem" },
												children: "Plots"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "d-flex align-items-start gap-2 rounded-3 border bg-light px-2 py-2 mb-2",
												style: { cursor: "pointer" },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: exportIncludeFrequencyPlot,
													onChange: (event) => setExportIncludeFrequencyPlot(event.target.checked),
													style: {
														accentColor: "#03624C",
														marginTop: 3
													}
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "d-block fw-bold text-dark",
													style: { fontSize: "0.76rem" },
													children: "One system frequency plot"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "d-block text-secondary",
													style: { fontSize: "0.68rem" },
													children: "Frequency-only event chart, added once."
												})] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "d-flex align-items-start gap-2 rounded-3 border bg-light px-2 py-2 mb-2",
												style: { cursor: "pointer" },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: exportIncludeDeviationPlot,
													onChange: (event) => setExportIncludeDeviationPlot(event.target.checked),
													style: {
														accentColor: "#03624C",
														marginTop: 3
													}
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "d-block fw-bold text-dark",
													style: { fontSize: "0.76rem" },
													children: "Deviation and frequency plot"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "d-block text-secondary",
													style: { fontSize: "0.68rem" },
													children: "State and generator deviation chart."
												})] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "d-flex align-items-start gap-2 rounded-3 border bg-light px-2 py-2 mb-0",
												style: { cursor: "pointer" },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: exportIncludeStateScheduleActualPlot,
													onChange: (event) => setExportIncludeStateScheduleActualPlot(event.target.checked),
													style: {
														accentColor: "#03624C",
														marginTop: 3
													}
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "d-block fw-bold text-dark",
													style: { fontSize: "0.76rem" },
													children: "State schedule/actual plot"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "d-block text-secondary",
													style: { fontSize: "0.68rem" },
													children: "State drawal and schedule chart."
												})] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "d-flex align-items-start gap-2 rounded-3 border bg-light px-2 py-2 mt-2 mb-0",
												style: { cursor: "pointer" },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: exportIncludeGeneratorScheduleActualPlot,
													onChange: (event) => setExportIncludeGeneratorScheduleActualPlot(event.target.checked),
													style: {
														accentColor: "#03624C",
														marginTop: 3
													}
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "d-block fw-bold text-dark",
													style: { fontSize: "0.76rem" },
													children: "Generator schedule/actual plot"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "d-block text-secondary",
													style: { fontSize: "0.68rem" },
													children: "Generation, schedule and capacity chart."
												})] })]
											}),
											(pendingExportType === "pdf" || pendingExportType === "docx") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-3 border bg-light px-2 py-2 mt-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "d-flex justify-content-between align-items-center gap-2 mb-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "fw-bold text-dark",
														style: { fontSize: "0.76rem" },
														children: "Download font size"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-secondary fw-bold",
														style: { fontSize: "0.72rem" },
														children: [exportFontSize, " pt"]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "range",
													min: "12",
													max: "24",
													value: exportFontSize,
													onChange: (event) => setExportFontSize(Number(event.target.value)),
													style: {
														width: "100%",
														accentColor: "#03624C"
													}
												})]
											})
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex justify-content-end gap-2 mt-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn theme-btn-outline",
									onClick: () => setPendingExportType(null),
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "btn theme-btn-primary",
									onClick: confirmPendingExport,
									children: ["Download ", pendingExportType.toUpperCase()]
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						position: "absolute",
						top: "-9999px",
						left: "-9999px",
						width: "1500px",
						height: "640px",
						opacity: 0,
						pointerEvents: "none"
					},
					children: [(exportingDocx || exportingPdf) && exportIncludeFrequencyPlot && systemFrequencyRow?.series?.timestamps?.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrequencyOnlyChart, {
						ref: frequencyChartRef,
						row: systemFrequencyRow,
						startTime,
						endTime,
						fontSize: exportFontSize,
						height: 560
					}) }, "hidden-system-frequency-wrapper"), (exportingDocx || exportingPdf) && exportChartRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [exportIncludeDeviationPlot && row.series?.timestamps?.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComplianceChart, {
						ref: (el) => {
							if (el) chartRefs.current[row.plant_id] = el;
							else delete chartRefs.current[row.plant_id];
						},
						row,
						showSchAct: false,
						height: 560,
						fontSize: exportFontSize
					}), (row.is_state && exportIncludeStateScheduleActualPlot || !row.is_state && exportIncludeGeneratorScheduleActualPlot) && row.series?.timestamps?.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CapacityFrequencyChart, {
						ref: (el) => {
							if (el) capacityChartRefs.current[row.plant_id] = el;
							else delete capacityChartRefs.current[row.plant_id];
						},
						row,
						height: 430,
						fontSize: exportFontSize
					})] }, `hidden-chart-wrapper-${row.plant_id}`))]
				}),
				showUploadDetailsModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: {
						position: "fixed",
						inset: 0,
						background: "rgba(15, 23, 42, 0.42)",
						backdropFilter: "blur(5px)",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						zIndex: 99998,
						padding: "20px"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							width: "min(1240px, 96vw)",
							maxHeight: "88vh",
							background: "#FFFFFF",
							border: "1px solid #DDE7F0",
							borderRadius: "10px",
							boxShadow: "0 24px 60px rgba(15, 23, 42, 0.28)",
							display: "flex",
							flexDirection: "column",
							overflow: "hidden"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									padding: "14px 18px",
									borderBottom: "1px solid #E2E8F0",
									background: "#F8FAFC",
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									gap: "12px"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									style: {
										margin: 0,
										color: "#0F172A",
										fontSize: "1rem",
										fontWeight: 850
									},
									children: "Uploaded Event Details"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									style: {
										margin: "3px 0 0",
										color: "#64748B",
										fontSize: "0.74rem"
									},
									children: [
										startTime,
										" to ",
										endTime,
										" | ",
										uploadDetailRows.length,
										" configured rows"
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowUploadDetailsModal(false),
									title: "Close",
									style: {
										width: "32px",
										height: "32px",
										display: "inline-flex",
										alignItems: "center",
										justifyContent: "center",
										border: "1px solid #CBD5E1",
										borderRadius: "8px",
										background: "#FFFFFF",
										color: "#334155",
										cursor: "pointer"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									padding: "12px 18px",
									borderBottom: "1px solid #E2E8F0",
									display: "grid",
									gridTemplateColumns: "minmax(260px, 1fr) auto auto",
									gap: "10px",
									alignItems: "center",
									background: "#FFFFFF"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: eventDurationName(),
										readOnly: true,
										"aria-label": "Automatically generated event name",
										style: {
											border: "1px solid #CBD5E1",
											borderRadius: "8px",
											padding: "9px 12px",
											fontSize: "0.82rem",
											outline: "none",
											color: "#0F172A"
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleCreateEvent(uploadDetailRows),
										style: {
											display: "inline-flex",
											alignItems: "center",
											gap: "7px",
											border: "none",
											borderRadius: "8px",
											padding: "9px 14px",
											background: "#111827",
											color: "#FFFFFF",
											fontSize: "0.78rem",
											fontWeight: 800,
											cursor: "pointer"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 14 }), "Save Event"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: applyUploadSourceSetup,
										style: {
											display: "inline-flex",
											alignItems: "center",
											gap: "7px",
											border: "1px solid #99F6E4",
											borderRadius: "8px",
											padding: "9px 14px",
											background: "#ECFDF5",
											color: "#047857",
											fontSize: "0.78rem",
											fontWeight: 800,
											cursor: "pointer"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 14 }), "Apply & Recalculate"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									overflow: "auto",
									flex: 1,
									background: "#FFFFFF"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									style: {
										width: "100%",
										borderCollapse: "collapse",
										tableLayout: "fixed",
										fontSize: "0.74rem"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
										style: {
											background: "#EAF1F8",
											color: "#334155",
											textAlign: "left"
										},
										children: [
											["Plant / State", "16%"],
											["Status", "9%"],
											["Actual", "11%"],
											["Schedule", "11%"],
											["DC", "11%"],
											["Data Preview", "18%"],
											["SCADA Keys", "13%"],
											["Portal IDs", "11%"]
										].map(([label, width]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											style: {
												width,
												padding: "9px 10px",
												border: "1px solid #D7E1EA",
												fontWeight: 850,
												position: "sticky",
												top: 0,
												background: "#EAF1F8",
												zIndex: 2
											},
											children: label
										}, label))
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: uploadDetailRows.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										style: { background: idx % 2 === 0 ? "#FFFFFF" : "#F8FAFC" },
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												style: {
													padding: "8px 10px",
													border: "1px solid #E2E8F0",
													color: "#0F172A",
													fontWeight: 750
												},
												children: [row.plant_name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													style: {
														marginTop: "2px",
														color: "#64748B",
														fontSize: "0.66rem",
														fontWeight: 600
													},
													children: row.type
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												style: {
													padding: "8px 8px",
													border: "1px solid #E2E8F0",
													color: "#475569"
												},
												children: [
													["A", row.actual_metric?.ok],
													["S", row.schedule_metric?.ok],
													["D", row.dc_metric?.ok]
												].map(([label, ok]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													title: `${label} ${ok ? "available" : "missing"}`,
													style: {
														display: "inline-flex",
														alignItems: "center",
														justifyContent: "center",
														width: "20px",
														height: "20px",
														marginRight: "4px",
														borderRadius: "999px",
														background: ok ? "#DCFCE7" : "#FEE2E2",
														color: ok ? "#15803D" : "#B91C1C",
														fontSize: "0.65rem",
														fontWeight: 900
													},
													children: label
												}, label))
											}),
											[
												[
													"actual_source",
													"update_actual",
													row.actual_metric
												],
												[
													"sched_src",
													"update_schedule",
													row.schedule_metric
												],
												[
													"dc_src",
													"update_dc",
													row.dc_metric
												]
											].map(([sourceField, updateField, metricInfo]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												style: {
													padding: "7px 8px",
													border: "1px solid #E2E8F0"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													style: {
														display: "grid",
														gridTemplateColumns: "18px 1fr",
														gap: "6px",
														alignItems: "center"
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "checkbox",
														checked: row[updateField],
														onChange: (e) => updateUploadDetailRow(row.plant_id, updateField, e.target.checked),
														title: "Include this data point in update/recalculation",
														style: { accentColor: "#03624C" }
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
														value: row[sourceField],
														disabled: !row[updateField],
														onChange: (e) => updateUploadDetailRow(row.plant_id, sourceField, e.target.value),
														style: {
															width: "100%",
															border: "1px solid #CBD5E1",
															borderRadius: "6px",
															padding: "5px 6px",
															color: "#0F172A",
															background: row[updateField] ? "#FFFFFF" : "#F1F5F9",
															fontSize: "0.72rem"
														},
														children: SOURCE_OPTIONS.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: option,
															children: option
														}, option))
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													style: {
														marginTop: "4px",
														color: metricInfo?.ok ? "#15803D" : "#B91C1C",
														fontSize: "0.64rem",
														fontWeight: 800
													},
													children: [
														metricInfo?.nonZero || 0,
														"/",
														metricInfo?.count || 0,
														" pts"
													]
												})]
											}, sourceField)),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												style: {
													padding: "8px 10px",
													border: "1px solid #E2E8F0",
													color: "#334155",
													fontSize: "0.68rem",
													lineHeight: 1.45
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Actual avg: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: row.actual_metric?.avg != null ? row.actual_metric.avg.toFixed(2) : "-" })] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Schedule avg: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: row.schedule_metric?.avg != null ? row.schedule_metric.avg.toFixed(2) : "-" })] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["DC avg: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: row.dc_metric?.avg != null ? row.dc_metric.avg.toFixed(2) : "-" })] })
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												style: {
													padding: "8px 10px",
													border: "1px solid #E2E8F0",
													color: "#475569",
													fontFamily: "monospace",
													fontSize: "0.68rem",
													wordBreak: "break-word"
												},
												children: [
													"A: ",
													row.scada_key || "-",
													" | S: ",
													row.scada_schedule_key || "-",
													" | DC: ",
													row.scada_dc_key || "-"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												style: {
													padding: "8px 10px",
													border: "1px solid #E2E8F0",
													color: "#475569",
													fontFamily: "monospace",
													fontSize: "0.68rem",
													wordBreak: "break-word"
												},
												children: [
													"RTG: ",
													row.rtg_plant_id || "-",
													" | WBES: ",
													row.wbes_name || "-"
												]
											})
										]
									}, row.plant_id)) })]
								})
							})
						]
					})
				}),
				showLogsModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					onClick: () => logsModalStatus !== "running" && setShowLogsModal(false),
					style: {
						position: "fixed",
						top: 0,
						left: 0,
						width: "100%",
						height: "100%",
						background: "rgba(2, 39, 38, 0.45)",
						backdropFilter: "blur(12px)",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						zIndex: 99999,
						padding: "20px"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: (e) => e.stopPropagation(),
						style: {
							background: "#091D1A",
							border: logsModalStatus === "error" ? "1px solid rgba(239, 68, 68, 0.4)" : "1px solid rgba(52, 211, 153, 0.25)",
							borderRadius: "20px",
							width: "100%",
							maxWidth: "800px",
							maxHeight: "85vh",
							display: "flex",
							flexDirection: "column",
							boxShadow: logsModalStatus === "error" ? "0 25px 50px -12px rgba(220, 38, 38, 0.3), 0 0 40px rgba(220, 38, 38, 0.1)" : "0 25px 50px -12px rgba(2, 39, 38, 0.5), 0 0 40px rgba(16, 185, 129, 0.15)",
							overflow: "hidden"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									background: logsModalStatus === "error" ? "linear-gradient(90deg, #1E0A0A, #3A0F0F)" : "linear-gradient(90deg, #022726, #033D30)",
									padding: "16px 24px",
									borderBottom: logsModalStatus === "error" ? "1px solid rgba(239, 68, 68, 0.2)" : "1px solid rgba(52, 211, 153, 0.15)",
									display: "flex",
									justifyContent: "space-between",
									alignItems: "center"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										display: "flex",
										alignItems: "center",
										gap: "10px"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
										width: "8px",
										height: "8px",
										borderRadius: "50%",
										background: logsModalStatus === "error" ? "#EF4444" : "#34D399",
										boxShadow: `0 0 8px ${logsModalStatus === "error" ? "#EF4444" : "#34D399"}`,
										animation: logsModalStatus === "running" ? "pulse 1.2s infinite" : "none"
									} }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										style: {
											margin: 0,
											color: "#FFFFFF",
											fontWeight: 700,
											fontSize: "1.05rem"
										},
										children: [
											logsModalStatus === "running" && (logsRunMode === "historical" ? "Loading Historical Event from Mongo..." : "Report Generation in Progress..."),
											logsModalStatus === "success" && (logsRunMode === "historical" ? "Historical Event Loaded" : "Data Sync Report: Successful"),
											logsModalStatus === "error" && "Report Sync: Failed"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									style: {
										margin: "2px 0 0 0",
										color: logsModalStatus === "error" ? "#FECACA" : "#A7F3D0",
										fontSize: "0.74rem",
										opacity: .8
									},
									children: [
										logsModalStatus === "running" && (logsRunMode === "historical" ? "Reading saved merged event data directly from MongoDB..." : "Running pre-fetches and math models in backend thread pool..."),
										logsModalStatus === "success" && (logsRunMode === "historical" ? "Loaded saved rows and time series from MongoDB" : "Resolved and bound schedules, DCs, and actuals successfully"),
										logsModalStatus === "error" && "An exception occurred while executing backend tasks"
									]
								})] }), logsModalStatus !== "running" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setShowLogsModal(false),
									style: {
										background: "rgba(255,255,255,0.06)",
										border: "none",
										borderRadius: "8px",
										padding: "6px 12px",
										color: "#94A3B8",
										fontSize: "0.78rem",
										fontWeight: 600,
										cursor: "pointer",
										transition: "all 0.2s"
									},
									onMouseEnter: (e) => e.currentTarget.style.background = "rgba(255,255,255,0.15)",
									onMouseLeave: (e) => e.currentTarget.style.background = "rgba(255,255,255,0.06)",
									children: "Close (ESC)"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									padding: "20px 24px",
									flex: 1,
									overflowY: "auto",
									fontFamily: "'Courier New', Courier, monospace",
									fontSize: "0.76rem",
									color: logsModalStatus === "error" ? "#FECACA" : "#D1FAE5",
									lineHeight: "1.6",
									background: logsModalStatus === "error" ? "#0F0505" : "#051210"
								},
								children: syncLogs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										textAlign: "center",
										padding: "40px 0",
										color: "#64748B"
									},
									children: "No logs available."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										display: "flex",
										flexDirection: "column",
										gap: "6px"
									},
									children: syncLogs.map((log, idx) => {
										const isSystemInfo = log.startsWith("🚀") || log.startsWith("⏳") || log.startsWith("✅");
										const isError = log.startsWith("❌");
										const isFallback = log.includes("Fallback") || log.includes("Missing") || log.includes("Skipped") || log.includes("unavailable");
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												color: isSystemInfo ? "#6EE7B7" : isError ? "#F87171" : isFallback ? "#FBBF24" : "#A7F3D0",
												background: isSystemInfo ? "rgba(110, 231, 183, 0.04)" : isError ? "rgba(239, 68, 68, 0.04)" : isFallback ? "rgba(251, 191, 36, 0.03)" : "transparent",
												padding: "4px 8px",
												borderRadius: "4px",
												borderLeft: isSystemInfo ? "2px solid #34D399" : isError ? "2px solid #EF4444" : isFallback ? "2px solid #F59E0B" : "2px solid transparent",
												display: "flex",
												gap: "8px"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												style: {
													color: logsModalStatus === "error" ? "#EF4444" : "#10B981",
													opacity: .5
												},
												children: [(idx + 1).toString().padStart(2, "0"), "."]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												style: { whiteSpace: "pre-wrap" },
												children: log
											})]
										}, idx);
									})
								})
							}),
							logsModalStatus === "error" && logsErrorDetails && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									margin: "12px 24px",
									background: "#1E0A0A",
									border: "1px solid rgba(239, 68, 68, 0.4)",
									borderRadius: "10px",
									padding: "16px",
									maxHeight: "180px",
									overflowY: "auto",
									fontFamily: "'Courier New', Courier, monospace",
									fontSize: "0.72rem",
									color: "#FECACA"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										display: "flex",
										justifyContent: "space-between",
										alignItems: "center",
										marginBottom: "8px"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										style: { color: "#F87171" },
										children: "Uvicorn Backend / Network Traceback:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => {
											navigator.clipboard.writeText(logsErrorDetails);
											zt.success("Error details copied to clipboard!");
										},
										style: {
											background: "rgba(255,255,255,0.06)",
											border: "1px solid rgba(239, 68, 68, 0.3)",
											borderRadius: "4px",
											padding: "2px 8px",
											color: "#FECACA",
											fontSize: "0.68rem",
											cursor: "pointer"
										},
										children: "Copy details"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
									style: {
										margin: 0,
										whiteSpace: "pre-wrap",
										overflowX: "auto"
									},
									children: logsErrorDetails
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									background: logsModalStatus === "error" ? "#1E0A0A" : "#091D1A",
									padding: "12px 24px",
									borderTop: logsModalStatus === "error" ? "1px solid rgba(239, 68, 68, 0.2)" : "1px solid rgba(52, 211, 153, 0.15)",
									display: "flex",
									justifyContent: "space-between",
									alignItems: "center"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										color: "#64748B",
										fontSize: "0.74rem"
									},
									children: [
										logsModalStatus === "running" && (logsRunMode === "historical" ? "Reading MongoDB event..." : "Querying remote APIs..."),
										logsModalStatus === "success" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Total Records Sync: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											style: { color: "#10B981" },
											children: [Math.max(0, syncLogs.length - 8), " entities"]
										})] }),
										logsModalStatus === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											style: { color: "#EF4444" },
											children: "Execution terminated with exceptions"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setShowLogsModal(false),
									disabled: logsModalStatus === "running",
									style: {
										background: logsModalStatus === "error" ? "linear-gradient(135deg, #EF4444, #DC2626)" : "linear-gradient(135deg, #10B981, #059669)",
										border: "none",
										borderRadius: "8px",
										padding: "8px 24px",
										color: "#FFFFFF",
										fontSize: "0.8rem",
										fontWeight: 700,
										cursor: logsModalStatus === "running" ? "not-allowed" : "pointer",
										boxShadow: logsModalStatus === "error" ? "0 4px 12px rgba(239, 68, 68, 0.25)" : "0 4px 12px rgba(16, 185, 129, 0.2)",
										transition: "all 0.2s",
										opacity: logsModalStatus === "running" ? .6 : 1
									},
									children: logsModalStatus === "running" ? logsRunMode === "historical" ? "Loading..." : "Processing..." : "Done"
								})]
							})
						]
					})
				}),
				rawEditorOpen && rawEditorRow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: {
						position: "fixed",
						top: 0,
						left: 0,
						right: 0,
						bottom: 0,
						background: "rgba(15, 23, 42, 0.4)",
						backdropFilter: "blur(4px)",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						zIndex: 9999,
						padding: "20px"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							width: "100%",
							maxWidth: "1240px",
							maxHeight: "90vh",
							background: "#F8FAFC",
							borderRadius: "16px",
							boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
							border: "1px solid #E2E8F0",
							display: "flex",
							flexDirection: "column",
							overflow: "hidden"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									background: "#022726",
									padding: "18px 24px",
									display: "flex",
									justifyContent: "space-between",
									alignItems: "center",
									color: "#FFFFFF"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									style: {
										margin: 0,
										fontSize: "1.1rem",
										fontWeight: 800
									},
									children: "⚙️ Raw Data Editor"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									style: {
										margin: "4px 0 0 0",
										fontSize: "0.76rem",
										color: "#A7F3D0"
									},
									children: [
										"Modify 15-minute raw database values for: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rawEditorRow.plant_name }),
										" (",
										rawEditorRow.sched_src || "RTG",
										" Source)"
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setRawEditorOpen(false),
									style: {
										background: "transparent",
										border: "none",
										color: "#FFFFFF",
										fontSize: "1.2rem",
										cursor: "pointer",
										opacity: .8
									},
									children: "✕"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									background: "#FFFFFF",
									padding: "12px 24px",
									borderBottom: "1px solid #E2E8F0",
									display: "flex",
									alignItems: "center",
									gap: "12px",
									flexWrap: "wrap"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										style: {
											fontSize: "0.75rem",
											fontWeight: 800,
											color: "#475569"
										},
										children: "SELECT DATE TO EDIT:"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: rawEditorDate,
										onChange: (e) => {
											setRawEditorDate(e.target.value);
											loadRawEditorData(rawEditorRow, e.target.value);
										},
										style: {
											padding: "4px 10px",
											fontSize: "0.75rem",
											borderRadius: "6px",
											border: "1px solid #CBD5E1",
											background: "#F8FAFC",
											color: "#1E293B",
											fontWeight: 600,
											outline: "none"
										},
										children: getUniqueDatesInRange().map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: d,
											children: d
										}, d))
									}),
									rawEditorLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: {
											fontSize: "0.7rem",
											color: "#64748B",
											fontStyle: "italic"
										},
										children: "⏳ Loading raw data from MongoDB..."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											marginLeft: "auto",
											display: "flex",
											gap: "8px",
											flexWrap: "wrap"
										},
										children: [
											[
												"Copy WBES to RTG",
												() => copyRawSeries("wbes", "rtg"),
												"#EFF6FF",
												"#1D4ED8",
												"#BFDBFE"
											],
											[
												"Copy RTG to WBES",
												() => copyRawSeries("rtg", "wbes"),
												"#F0FDF4",
												"#15803D",
												"#BBF7D0"
											],
											[
												"Auto-Fill Missing",
												autoFillMissingRawValues,
												"#FFF7ED",
												"#C2410C",
												"#FED7AA"
											]
										].map(([label, onClick, background, color, border]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick,
											disabled: rawEditorLoading || rawEditorSaving,
											style: {
												border: `1px solid ${border}`,
												background,
												color,
												borderRadius: "7px",
												padding: "5px 10px",
												fontSize: "0.72rem",
												fontWeight: 800,
												cursor: rawEditorLoading || rawEditorSaving ? "not-allowed" : "pointer"
											},
											children: label
										}, label))
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									padding: "20px 24px",
									overflowY: "auto",
									flex: 1,
									background: "#FFFFFF"
								},
								children: rawEditorLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										padding: "60px 0",
										textAlign: "center",
										color: "#64748B",
										fontStyle: "italic",
										fontSize: "0.82rem"
									},
									children: "Loading time block series from database..."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										border: "1px solid #E2E8F0",
										borderRadius: "10px",
										overflow: "auto",
										maxHeight: "58vh"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										style: {
											width: "100%",
											borderCollapse: "collapse",
											tableLayout: "fixed"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											style: {
												background: "#F1F5F9",
												borderBottom: "1px solid #E2E8F0"
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													style: {
														width: "8%",
														padding: "8px 10px",
														fontSize: "0.72rem",
														color: "#475569",
														fontWeight: 700,
														textAlign: "center",
														position: "sticky",
														top: 0,
														background: "#F1F5F9",
														zIndex: 2
													},
													children: "Block"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													style: {
														width: "14%",
														padding: "8px 10px",
														fontSize: "0.72rem",
														color: "#475569",
														fontWeight: 700,
														textAlign: "center",
														position: "sticky",
														top: 0,
														background: "#F1F5F9",
														zIndex: 2
													},
													children: "Time"
												}),
												rawEditorColumns.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", {
													style: {
														width: "15.6%",
														padding: "8px 10px",
														fontSize: "0.72rem",
														color: col.color,
														fontWeight: 800,
														textAlign: "right",
														position: "sticky",
														top: 0,
														background: "#F1F5F9",
														zIndex: 2
													},
													children: [col.label, " (MW)"]
												}, col.key))
											]
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: Array(96).fill(0).map((_, idx) => {
											const hr = String(Math.floor(idx / 4)).padStart(2, "0");
											const min = String(idx % 4 * 15).padStart(2, "0");
											const nextHr = String(Math.floor((idx + 1) / 4)).padStart(2, "0");
											const nextMin = String((idx + 1) % 4 * 15).padStart(2, "0");
											const timeStr = `${hr}:${min} - ${nextHr === "24" ? "00" : nextHr}:${nextMin === "60" ? "00" : nextMin}`;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												style: {
													borderBottom: "1px solid #F1F5F9",
													background: idx % 2 === 0 ? "#FFFFFF" : "#F8FAFC"
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															padding: "6px 12px",
															fontSize: "0.74rem",
															color: "#64748B",
															textAlign: "center",
															fontWeight: 600
														},
														children: idx + 1
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															padding: "6px 12px",
															fontSize: "0.72rem",
															color: "#334155",
															textAlign: "center"
														},
														children: timeStr
													}),
													rawEditorColumns.map((col, colIdx) => {
														const isEditing = activeCell?.rowIdx === idx && activeCell?.colKey === col.key;
														const val = col.values[idx] ?? 0;
														return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															style: {
																padding: "4px 10px",
																textAlign: "right",
																background: isEditing ? "#EFF6FF" : "transparent",
																borderLeft: isEditing ? "2px solid #3B82F6" : "none",
																cursor: "text"
															},
															onClick: () => setActiveCell({
																rowIdx: idx,
																colKey: col.key
															}),
															children: isEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																ref: rawInputRef,
																type: "number",
																step: "any",
																value: val,
																onChange: (e) => updateRawEditorCell(col.key, idx, e.target.value),
																onKeyDown: (e) => handleRawEditorKeyDown(e, idx, col.key),
																onPaste: (e) => handleRawEditorPaste(e, idx, colIdx),
																onBlur: () => setActiveCell(null),
																style: {
																	width: "100%",
																	minWidth: "86px",
																	padding: "3px 8px",
																	fontSize: "0.74rem",
																	border: "none",
																	background: "transparent",
																	textAlign: "right",
																	color: "#0F172A",
																	outline: "none"
																}
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																style: {
																	fontSize: "0.74rem",
																	color: val ? "#0F172A" : "#94A3B8"
																},
																children: val || "0"
															})
														}, col.key);
													})
												]
											}, idx);
										}) })]
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									background: "#F1F5F9",
									padding: "12px 24px",
									borderTop: "1px solid #E2E8F0",
									display: "flex",
									justifyContent: "flex-end",
									alignItems: "center",
									gap: "12px"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setRawEditorOpen(false),
									disabled: rawEditorSaving,
									style: {
										background: "#FFFFFF",
										border: "1px solid #CBD5E1",
										borderRadius: "8px",
										padding: "8px 20px",
										color: "#475569",
										fontSize: "0.8rem",
										fontWeight: 700,
										cursor: "pointer"
									},
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: handleSaveRawData,
									disabled: rawEditorSaving || rawEditorLoading,
									style: {
										background: "linear-gradient(135deg, #03624C, #17876D)",
										border: "none",
										borderRadius: "8px",
										padding: "8px 24px",
										color: "#FFFFFF",
										fontSize: "0.8rem",
										fontWeight: 700,
										cursor: rawEditorSaving || rawEditorLoading ? "not-allowed" : "pointer",
										boxShadow: "0 4px 12px rgba(3,98,76,0.2)",
										opacity: rawEditorSaving || rawEditorLoading ? .7 : 1
									},
									children: rawEditorSaving ? "Saving..." : "Save & Recalculate"
								})]
							})
						]
					})
				})
			]
		})
	] });
}
export { FrequencyReport as default };
