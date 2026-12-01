import { I as createLucideIcon, Jn as __toESM, Un as require_react, g as RefreshCw, l as X, w as FileSpreadsheet, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
import { t as require_html2canvas } from "./html2canvas-CHH1jSBd.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as Info } from "./info-BXQ4kaMx.js";
import { t as API } from "./api-vfkz3Qb2.js";
import { t as CalendarInput } from "./CalendarInput-CYi6MMXB.js";
// node_modules/lucide-react/dist/esm/icons/arrow-right-left.js
/**
* lucide-react v0.284.0 - ISC
*/
var ArrowRightLeft = createLucideIcon("ArrowRightLeft", [
	["path", {
		d: "m16 3 4 4-4 4",
		key: "1x1c3m"
	}],
	["path", {
		d: "M20 7H4",
		key: "zbl0bi"
	}],
	["path", {
		d: "m8 21-4-4 4-4",
		key: "h9nckh"
	}],
	["path", {
		d: "M4 17h16",
		key: "g4d7ey"
	}]
]);
// node_modules/lucide-react/dist/esm/icons/list-checks.js
/**
* lucide-react v0.284.0 - ISC
*/
var ListChecks = createLucideIcon("ListChecks", [
	["path", {
		d: "m3 17 2 2 4-4",
		key: "1jhpwq"
	}],
	["path", {
		d: "m3 7 2 2 4-4",
		key: "1obspn"
	}],
	["path", {
		d: "M13 6h8",
		key: "15sg57"
	}],
	["path", {
		d: "M13 12h8",
		key: "h98zly"
	}],
	["path", {
		d: "M13 18h8",
		key: "oe0vm4"
	}]
]);
// src/components/PowerExchangeGraphic.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_html2canvas = /* @__PURE__ */ __toESM(require_html2canvas(), 1);
var import_jsx_runtime = require_jsx_runtime();
var COLORS = {
	ER: "#0891B2",
	NR: "#14B8A6",
	WR: "#F97316",
	SR: "#DC2626",
	NER: "#FACC15",
	NEPAL: "#38BDF8",
	BHUTAN: "#9CA3AF",
	BANGLADESH: "#3B63C7"
};
var POS = {
	ER: {
		x: 430,
		y: 292,
		w: 146,
		h: 112
	},
	NR: {
		x: 148,
		y: 80,
		w: 184,
		h: 154,
		labelX: 248,
		labelY: 148
	},
	WR: {
		x: 78,
		y: 298,
		w: 204,
		h: 154,
		labelX: 158,
		labelY: 378
	},
	SR: {
		x: 418,
		y: 558,
		w: 170,
		h: 132,
		labelX: 506,
		labelY: 654
	},
	NEPAL: {
		x: 416,
		y: 38,
		w: 206,
		h: 112,
		labelX: 522,
		labelY: 90
	},
	BHUTAN: {
		x: 728,
		y: 110,
		w: 138,
		h: 84,
		labelX: 794,
		labelY: 132
	},
	NER: {
		x: 764,
		y: 316,
		w: 164,
		h: 116,
		labelX: 858,
		labelY: 368
	},
	BANGLADESH: {
		x: 706,
		y: 520,
		w: 138,
		h: 146,
		labelX: 790,
		labelY: 540
	}
};
var labelMap = {
	NR: "NR",
	WR: "WR",
	SR: "SR",
	NER: "NER",
	NEPAL: "NEPAL",
	BHUTAN: "BHUTAN",
	BANGLADESH: "BANGLADESH"
};
var IMAGE_MAP = {
	ER: "/geodata/exchange/ER.png",
	NR: "/geodata/exchange/NR.png",
	WR: "/geodata/exchange/WR.png",
	SR: "/geodata/exchange/SR.png",
	NER: "/geodata/exchange/NER.png",
	NEPAL: "/geodata/exchange/Nepal.png",
	BHUTAN: "/geodata/exchange/Bhutan.png",
	BANGLADESH: "/geodata/exchange/Bangladesh.png"
};
var fmt = (value) => {
	const num = Number(value);
	if (!Number.isFinite(num)) return "-";
	return num.toLocaleString("en-IN", {
		maximumFractionDigits: 2,
		minimumFractionDigits: 0
	});
};
var flowDirection = (value) => Number(value) >= 0 ? "Export by ER" : "Import by ER";
var flowTone = (value) => Number(value) >= 0 ? "#047857" : "#DC2626";
var todayIso = () => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
var addDays = (dateStr, days) => {
	const dt = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
	dt.setDate(dt.getDate() + days);
	return dt.toISOString().slice(0, 10);
};
var FlowText = ({ x, y, schedule, actual, color }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
	filter: "url(#calloutShadow)",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: x - 82,
			y: y - 27,
			width: "164",
			height: "78",
			rx: "12",
			fill: "#FFFFFF",
			stroke: `${color}45`,
			strokeWidth: "2"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: x - 82,
			y: y - 27,
			width: "164",
			height: "12",
			rx: "6",
			fill: color
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: x,
			y1: y - 4,
			x2: x,
			y2: y + 36,
			stroke: "#E2E8F0",
			strokeWidth: "2"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
			x: x - 42,
			y,
			textAnchor: "middle",
			fill: "#64748B",
			fontSize: "11",
			fontWeight: "900",
			children: "SCH"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
			x: x + 42,
			y,
			textAnchor: "middle",
			fill: "#64748B",
			fontSize: "11",
			fontWeight: "900",
			children: "ACT"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
			x: x - 42,
			y: y + 25,
			textAnchor: "middle",
			fill: "#0F172A",
			fontSize: "19",
			fontWeight: "900",
			children: fmt(schedule)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
			x: x + 42,
			y: y + 25,
			textAnchor: "middle",
			fill: color,
			fontSize: "19",
			fontWeight: "900",
			children: fmt(actual)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: x - 34,
			y: y + 36,
			width: "68",
			height: "19",
			rx: "10",
			fill: `${flowTone(actual)}18`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
			x,
			y: y + 50,
			textAnchor: "middle",
			fill: flowTone(actual),
			fontSize: "10",
			fontWeight: "900",
			children: Number(actual) >= 0 ? "EXPORT" : "IMPORT"
		})
	]
});
var RegionImage = ({ code, active }) => {
	const pos = POS[code];
	const color = COLORS[code] || "#64748B";
	const label = labelMap[code] || code;
	const labelWidth = code === "BANGLADESH" ? 154 : code === "BHUTAN" ? 94 : code === "NEPAL" ? 96 : 78;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
		opacity: active ? 1 : .72,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("image", {
				href: IMAGE_MAP[code],
				x: pos.x,
				y: pos.y,
				width: pos.w,
				height: pos.h,
				preserveAspectRatio: "xMidYMid meet",
				filter: "url(#exchangeShadow)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: pos.labelX - labelWidth / 2,
				y: pos.labelY - 21,
				width: labelWidth,
				height: "42",
				rx: "3",
				fill: color
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: pos.labelX,
				y: pos.labelY + 8,
				textAnchor: "middle",
				fill: "#FFFFFF",
				fontSize: code === "BANGLADESH" ? "20" : "22",
				fontWeight: "900",
				children: label
			})
		]
	});
};
var ERHub = () => {
	const pos = POS.ER;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("image", {
			href: IMAGE_MAP.ER,
			x: pos.x - 18,
			y: pos.y - 20,
			width: pos.w + 36,
			height: pos.h + 36,
			preserveAspectRatio: "xMidYMid meet",
			filter: "url(#exchangeShadow)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: pos.x + 32,
			y: pos.y + 40,
			width: "74",
			height: "44",
			rx: "3",
			fill: COLORS.ER
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
			x: pos.x + 69,
			y: pos.y + 70,
			textAnchor: "middle",
			fill: "#FFFFFF",
			fontSize: "26",
			fontWeight: "900",
			children: "ER"
		})
	] });
};
function PowerExchangeGraphic({ data, loading }) {
	const [detailsOpen, setDetailsOpen] = (0, import_react.useState)(false);
	const [rangeOpen, setRangeOpen] = (0, import_react.useState)(false);
	const [rangeLoading, setRangeLoading] = (0, import_react.useState)(false);
	const [rangeError, setRangeError] = (0, import_react.useState)("");
	const [rangeData, setRangeData] = (0, import_react.useState)(null);
	const [rangeStartDate, setRangeStartDate] = (0, import_react.useState)(addDays(todayIso(), -6));
	const [rangeEndDate, setRangeEndDate] = (0, import_react.useState)(todayIso());
	const rangeCaptureRef = (0, import_react.useRef)(null);
	const inter = data?.interregional || [];
	const trans = data?.transnational || [];
	const byCode = (0, import_react.useMemo)(() => {
		const map = {};
		[...inter, ...trans].forEach((item) => {
			map[item.code] = item;
		});
		return map;
	}, [inter, trans]);
	const totals = data?.totals || {};
	const allCodes = [
		"NR",
		"WR",
		"SR",
		"NER",
		"NEPAL",
		"BHUTAN",
		"BANGLADESH"
	];
	const detailRows = [...inter.map((item) => ({
		...item,
		group: "Inter Regional"
	})), ...trans.map((item) => ({
		...item,
		group: "Transnational"
	}))];
	const loadRangeSummary = async (start = rangeStartDate, end = rangeEndDate) => {
		try {
			setRangeLoading(true);
			setRangeError("");
			const res = await API.getPspPowerExchangeRange(start, end);
			if (!res.success) throw new Error(res.message || "Unable to load exchange range summary");
			setRangeData(res);
		} catch (err) {
			console.error("Error loading power exchange range:", err);
			setRangeError(err.message || "Unable to load exchange range summary.");
		} finally {
			setRangeLoading(false);
		}
	};
	const openRangeSummary = () => {
		const end = data?.date || todayIso();
		const start = addDays(end, -6);
		setRangeEndDate(end);
		setRangeStartDate(start);
		setRangeOpen(true);
		loadRangeSummary(start, end);
	};
	const downloadRangeExcel = () => {
		const htmlRows = (rangeData?.rows || []).map((row) => `
      <tr>
        <td>${row.group || ""}</td>
        <td>${row.code || ""}</td>
        <td>${row.name || ""}</td>
        <td>${row.days || 0}</td>
        <td>${row.schedule ?? ""}</td>
        <td>${row.actual ?? ""}</td>
        <td>${row.difference ?? ""}</td>
        <td>${row.net_ui ?? ""}</td>
      </tr>
    `).join("");
		const workbook = `
      <html>
        <head><meta charset="utf-8" /></head>
        <body>
          <table border="1">
            <tr><th colspan="8">ER Power Exchange Summary ${rangeData?.start_date || rangeStartDate} to ${rangeData?.end_date || rangeEndDate}</th></tr>
            <tr>
              <th>Group</th><th>Code</th><th>Name</th><th>Records</th>
              <th>Schedule Sum</th><th>Actual Sum</th><th>Actual - Schedule</th><th>Net UI</th>
            </tr>
            ${htmlRows}
          </table>
        </body>
      </html>
    `;
		const blob = new Blob([workbook], { type: "application/vnd.ms-excel;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `ER_Exchange_${rangeData?.start_date || rangeStartDate}_to_${rangeData?.end_date || rangeEndDate}.xls`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
	};
	const downloadRangeImage = async () => {
		if (!rangeCaptureRef.current) return;
		const canvas = await (0, import_html2canvas.default)(rangeCaptureRef.current, {
			backgroundColor: "#ffffff",
			scale: 2,
			useCORS: true
		});
		const link = document.createElement("a");
		link.href = canvas.toDataURL("image/png");
		link.download = `ER_Exchange_${rangeData?.start_date || rangeStartDate}_to_${rangeData?.end_date || rangeEndDate}.png`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "theme-glass-card p-4 h-100 d-flex align-items-center justify-content-center",
		style: { minHeight: 360 },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "spinner-border text-success",
			role: "status"
		})
	});
	if (!data?.has_data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "theme-glass-card p-4 h-100 d-flex align-items-center justify-content-center",
		style: { minHeight: 360 },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-center text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
				size: 28,
				className: "mb-2 opacity-50"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fw-bold",
				children: "No PSP exchange data available"
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "theme-glass-card p-3 h-100",
		style: {
			minHeight: 535,
			overflow: "hidden"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "d-flex align-items-center justify-content-between mb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-flex align-items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, {
						size: 17,
						style: { color: "#03624C" }
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "h6 fw-bold mb-0 text-dark",
						children: "Power Supply Position: Exchange Map"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "small text-muted mb-0",
						style: { fontSize: "0.72rem" },
						children: ["ER inter-regional and transnational schedule/actual exchange, ", data.date]
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "d-flex align-items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "btn btn-sm theme-btn-outline d-inline-flex align-items-center gap-1",
							onClick: () => setDetailsOpen(true),
							title: "View exchange details",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, { size: 14 }), "Details"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "btn btn-sm theme-btn-outline d-inline-flex align-items-center gap-1",
							onClick: openRangeSummary,
							title: "View date-range exchange summary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 14 }), "Range"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-end d-none d-md-block",
							style: {
								fontSize: "0.68rem",
								color: "#334155",
								lineHeight: 1.25
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "+VE: Export by ER" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "-VE: Import by ER" })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 1000 740",
				style: {
					width: "100%",
					height: "500px",
					display: "block",
					background: "#F8FAFC",
					borderRadius: 8
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("filter", {
						id: "exchangeShadow",
						x: "-20%",
						y: "-20%",
						width: "140%",
						height: "140%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feDropShadow", {
							dx: "3",
							dy: "4",
							stdDeviation: "2",
							floodColor: "#94A3B8",
							floodOpacity: "0.38"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("filter", {
						id: "calloutShadow",
						x: "-20%",
						y: "-20%",
						width: "140%",
						height: "150%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feDropShadow", {
							dx: "0",
							dy: "8",
							stdDeviation: "5",
							floodColor: "#0F172A",
							floodOpacity: "0.13"
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "22",
						y: "18",
						width: "290",
						height: "40",
						rx: "20",
						fill: "#FFFFFF",
						stroke: "#DDEFEA"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: "42",
						y: "44",
						fill: "#0F766E",
						fontSize: "19",
						fontWeight: "900",
						children: "ER Exchange Position"
					}),
					allCodes.map((code) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegionImage, {
						code,
						active: !!byCode[code]
					}, code)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ERHub, {}),
					byCode.NR && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowText, {
						x: 234,
						y: 246,
						schedule: byCode.NR.schedule,
						actual: byCode.NR.actual,
						color: "#0891B2"
					}),
					byCode.WR && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowText, {
						x: 170,
						y: 486,
						schedule: byCode.WR.schedule,
						actual: byCode.WR.actual,
						color: "#F97316"
					}),
					byCode.SR && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowText, {
						x: 500,
						y: 488,
						schedule: byCode.SR.schedule,
						actual: byCode.SR.actual,
						color: "#EF4444"
					}),
					byCode.NEPAL && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowText, {
						x: 520,
						y: 184,
						schedule: byCode.NEPAL.schedule,
						actual: byCode.NEPAL.actual,
						color: "#38BDF8"
					}),
					byCode.BHUTAN && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowText, {
						x: 808,
						y: 220,
						schedule: byCode.BHUTAN.schedule,
						actual: byCode.BHUTAN.actual,
						color: "#4B5563"
					}),
					byCode.NER && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowText, {
						x: 802,
						y: 454,
						schedule: byCode.NER.schedule,
						actual: byCode.NER.actual,
						color: "#D6A700"
					}),
					byCode.BANGLADESH && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowText, {
						x: 692,
						y: 640,
						schedule: byCode.BANGLADESH.schedule,
						actual: byCode.BANGLADESH.actual,
						color: "#3154D4"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						transform: "translate(548 672)",
						filter: "url(#calloutShadow)",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: "0",
								y: "0",
								width: "420",
								height: "52",
								rx: "16",
								fill: "#FFF7D6",
								stroke: "#FBBF24",
								opacity: "0.98"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: "210",
								y1: "9",
								x2: "210",
								y2: "43",
								stroke: "#B45309",
								opacity: "0.32"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: "20",
								y: "22",
								fill: "#065F46",
								fontSize: "15",
								fontWeight: "900",
								children: "Inter Regional"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
								x: "20",
								y: "41",
								fill: "#111827",
								fontSize: "14",
								children: [
									"Sch ",
									fmt(totals.interregional_schedule),
									" | Act ",
									fmt(totals.interregional_actual)
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: "232",
								y: "22",
								fill: "#065F46",
								fontSize: "15",
								fontWeight: "900",
								children: "Transnational"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
								x: "232",
								y: "41",
								fill: "#111827",
								fontSize: "14",
								children: [
									"Sch ",
									fmt(totals.transnational_schedule),
									" | Act ",
									fmt(totals.transnational_actual)
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "d-flex flex-wrap gap-2 mt-2",
				style: { fontSize: "0.7rem" },
				children: [...inter, ...trans].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "px-2 py-1 rounded-2 border-0",
					onClick: () => setDetailsOpen(true),
					style: {
						background: `${COLORS[item.code] || "#64748B"}18`,
						color: COLORS[item.code] || "#475569",
						fontWeight: 700
					},
					children: [
						item.code,
						": ",
						flowDirection(item.actual)
					]
				}, item.code))
			}),
			detailsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "modal fade show d-block",
				tabIndex: "-1",
				role: "dialog",
				style: {
					backgroundColor: "rgba(15, 23, 42, 0.42)",
					backdropFilter: "blur(3px)"
				},
				onClick: () => setDetailsOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "modal-dialog modal-dialog-centered",
					style: { maxWidth: 940 },
					onClick: (event) => event.stopPropagation(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "modal-content theme-glass-card border-0 p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "modal-header border-0 pb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", {
								className: "modal-title fw-bold text-dark d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, {
									size: 18,
									style: { color: "#03624C" }
								}), "PSP Exchange Details"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "small text-muted mb-0",
								children: ["Schedule and actual exchange for ", data.date]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn btn-sm btn-light rounded-circle",
								onClick: () => setDetailsOpen(false),
								"aria-label": "Close",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "modal-body pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "row g-3 mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "col-12 col-md-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 rounded-3 border h-100",
										style: { background: "linear-gradient(135deg, #ECFDF5 0%, #FFFFFF 70%)" },
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "small text-muted fw-semibold",
												children: "Inter Regional Total"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "d-flex justify-content-between mt-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Schedule" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: fmt(totals.interregional_schedule) })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "d-flex justify-content-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Actual" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: fmt(totals.interregional_actual) })]
											})
										]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "col-12 col-md-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 rounded-3 border h-100",
										style: { background: "linear-gradient(135deg, #EFF6FF 0%, #FFFFFF 70%)" },
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "small text-muted fw-semibold",
												children: "Transnational Total"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "d-flex justify-content-between mt-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Schedule" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: fmt(totals.transnational_schedule) })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "d-flex justify-content-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Actual" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: fmt(totals.transnational_actual) })]
											})
										]
									})
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "row g-3",
								children: detailRows.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "col-12 col-md-6 col-xl-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "h-100 rounded-3 border overflow-hidden",
										style: {
											background: `linear-gradient(135deg, ${COLORS[item.code] || "#64748B"}14 0%, #FFFFFF 52%)`,
											boxShadow: "0 10px 24px rgba(15, 23, 42, 0.07)"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "d-flex align-items-center gap-3 p-3 pb-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "rounded-3 bg-white border d-flex align-items-center justify-content-center",
													style: {
														width: 72,
														height: 58
													},
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: IMAGE_MAP[item.code],
														alt: item.name || item.code,
														style: {
															maxWidth: 62,
															maxHeight: 50,
															objectFit: "contain"
														}
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "small text-muted fw-semibold",
														children: item.group
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "fw-bold text-dark text-truncate",
														children: item.name || item.code
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "d-flex gap-2 px-3 pb-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex-fill rounded-3 bg-white border p-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-muted fw-bold",
														style: { fontSize: "0.64rem" },
														children: "SCHEDULE"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-monospace fw-bold text-dark",
														children: fmt(item.schedule)
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex-fill rounded-3 bg-white border p-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-muted fw-bold",
														style: { fontSize: "0.64rem" },
														children: "ACTUAL"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-monospace fw-bold",
														style: { color: COLORS[item.code] || "#475569" },
														children: fmt(item.actual)
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "px-3 pb-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "badge rounded-pill px-3 py-2",
													style: {
														background: `${flowTone(item.actual)}18`,
														color: flowTone(item.actual)
													},
													children: flowDirection(item.actual)
												})
											})
										]
									})
								}, `${item.group}-${item.code}`))
							})]
						})]
					})
				})
			}),
			rangeOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "modal fade show d-block",
				tabIndex: "-1",
				role: "dialog",
				style: {
					backgroundColor: "rgba(15, 23, 42, 0.52)",
					backdropFilter: "blur(4px)"
				},
				onClick: () => setRangeOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "modal-dialog modal-xl modal-dialog-centered",
					onClick: (event) => event.stopPropagation(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "modal-content theme-glass-card border-0 p-3",
						style: { borderRadius: 18 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "modal-header border-0 pb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", {
								className: "modal-title fw-bold text-dark d-flex align-items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, {
									size: 18,
									style: { color: "#03624C" }
								}), "ER Exchange Date Range Summary"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "small text-muted mb-0",
								children: "Summed schedule and actual exchange for selected PSP dates."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn btn-sm btn-light rounded-circle",
								onClick: () => setRangeOpen(false),
								"aria-label": "Close",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "modal-body pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex align-items-end gap-2 flex-wrap mb-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: { minWidth: "240px" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "form-label small fw-bold text-secondary mb-1",
											children: "Date Range"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarInput, {
											mode: "range",
											className: "form-control theme-input",
											value: rangeStartDate,
											endValue: rangeEndDate,
											onRangeChange: (start, end) => {
												setRangeStartDate(start);
												setRangeEndDate(end);
											}
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "btn theme-btn-primary d-flex align-items-center gap-2",
										onClick: () => loadRangeSummary(rangeStartDate, rangeEndDate),
										disabled: rangeLoading,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
											size: 14,
											className: rangeLoading ? "animate-spin-custom" : ""
										}), "Load"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "btn theme-btn-outline d-flex align-items-center gap-2",
										onClick: downloadRangeImage,
										disabled: !rangeData?.rows?.length || rangeLoading,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 }), "Image"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "btn theme-btn-outline d-flex align-items-center gap-2",
										onClick: downloadRangeExcel,
										disabled: !rangeData?.rows?.length || rangeLoading,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 14 }), "Excel"]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								ref: rangeCaptureRef,
								className: "bg-white rounded-3 border p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex justify-content-between align-items-start gap-3 flex-wrap mb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h6", {
										className: "fw-bold text-dark mb-1",
										children: "Power Supply Position: Exchange Summary"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "small text-muted",
										children: [
											rangeData?.start_date || rangeStartDate,
											" to ",
											rangeData?.end_date || rangeEndDate,
											" | ",
											rangeData?.date_count ?? 0,
											" PSP dates"
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "d-flex gap-2 flex-wrap",
										children: [
											["IR Sch", rangeData?.totals?.interregional_schedule],
											["IR Act", rangeData?.totals?.interregional_actual],
											["TN Sch", rangeData?.totals?.transnational_schedule],
											["TN Act", rangeData?.totals?.transnational_actual]
										].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-3 border px-3 py-2 text-end",
											style: {
												minWidth: 100,
												background: "#F8FAFC"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "small text-muted fw-bold",
												style: { fontSize: "0.66rem" },
												children: label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "fw-bold text-dark",
												children: fmt(value)
											})]
										}, label))
									})]
								}), rangeLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex align-items-center justify-content-center py-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "spinner-border text-success spinner-border-sm me-2",
										role: "status"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "small fw-bold text-secondary",
										children: "Loading exchange range summary..."
									})]
								}) : rangeError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "alert alert-warning mb-0",
									children: rangeError
								}) : !rangeData?.rows?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center text-muted fw-semibold py-5",
									children: "No exchange data found for selected range."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "table-responsive",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "table table-sm table-hover align-middle mb-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Group" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Code" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Name" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-end",
												children: "Records"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-end",
												children: "Schedule Sum"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-end",
												children: "Actual Sum"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-end",
												children: "Actual - Schedule"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-end",
												children: "Net UI"
											})
										] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rangeData.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "fw-semibold text-secondary",
												children: row.group
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "badge rounded-pill",
												style: {
													background: `${COLORS[row.code] || "#64748B"}18`,
													color: COLORS[row.code] || "#475569"
												},
												children: row.code
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "fw-bold text-dark",
												children: row.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-end",
												children: row.days
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-end font-monospace",
												children: fmt(row.schedule)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-end font-monospace fw-bold",
												children: fmt(row.actual)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-end font-monospace",
												style: { color: flowTone(row.difference) },
												children: fmt(row.difference)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-end font-monospace",
												children: row.net_ui === null || row.net_ui === void 0 ? "-" : fmt(row.net_ui)
											})
										] }, `${row.group}-${row.code}`)) })]
									})
								})]
							})]
						})]
					})
				})
			})
		]
	});
}
export { PowerExchangeGraphic as default };
