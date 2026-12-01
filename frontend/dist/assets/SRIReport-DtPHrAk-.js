import { Jn as __toESM, Jt as Paper, Nt as Chip, St as Box, Un as require_react, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, g as RefreshCw, n as AppShell, s as useAuth, w as FileSpreadsheet, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { n as Tab, t as Tabs } from "./Tabs-8KoQEttD.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as Pencil } from "./pencil-nnv66wfG.js";
import { t as RotateCcw } from "./rotate-ccw-Dr-Wxo02.js";
import { t as Save } from "./save-MLaMCxoA.js";
import { i as Legend, r as CartesianGrid, t as YAxis } from "./YAxis-Ba2J415H.js";
import { t as ComposedChart } from "./ComposedChart-Cnl4zcIw.js";
import { t as Line } from "./Line-BvxH0u2Z.js";
import { $ as Tooltip, In as ResponsiveContainer, l as XAxis } from "./CartesianChart-uV0Y__RL.js";
import { t as Scatter } from "./Scatter-C-lRunfi.js";
import { t as API } from "./api-vfkz3Qb2.js";
// src/pages/SRIReport.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var STATES = [
	"BIHAR",
	"JHARKHAND",
	"DVC",
	"ODISHA",
	"WB",
	"SIKKIM"
];
var STATE_LABELS = {
	BIHAR: "Bihar",
	JHARKHAND: "Jharkhand",
	DVC: "DVC",
	ODISHA: "Odisha",
	WB: "West Bengal",
	SIKKIM: "Sikkim"
};
var yesterday = () => {
	const value = /* @__PURE__ */ new Date();
	value.setDate(value.getDate() - 1);
	value.setMinutes(value.getMinutes() - value.getTimezoneOffset());
	return value.toISOString().slice(0, 10);
};
var numeric = (value, digits = 2) => value === null || value === void 0 || value === "" ? "—" : Number(value).toLocaleString("en-IN", {
	minimumFractionDigits: digits,
	maximumFractionDigits: digits
});
var hoursText = (value) => {
	const minutes = Math.round(Number(value || 0) * 60);
	return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
};
var hoursNumber = (value) => {
	const match = String(value || "").trim().match(/^(\d{1,3}):([0-5]\d)$/);
	return match ? Number(match[1]) + Number(match[2]) / 60 : null;
};
var messageOf = (error) => error?.response?.data?.detail || error?.message || "Unable to process the SRI report.";
function Metric({ label, value, detail, tone = "#0057B7" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			p: 1.6,
			borderRadius: 3,
			border: "1px solid #D9E7F5",
			background: "#FFFFFF"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					fontSize: 11,
					color: "#64748B",
					fontWeight: 850
				},
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					mt: .35,
					color: tone,
					fontSize: 23,
					fontWeight: 950
				},
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					mt: .25,
					color: "#64748B",
					fontSize: 10.5
				},
				children: detail
			})
		]
	});
}
function GridTable({ headers, rows, minWidth = 900 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
		sx: { overflowX: "auto" },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			component: "table",
			sx: {
				width: "100%",
				minWidth,
				borderCollapse: "collapse",
				"& th,& td": {
					border: "1px solid #D7E1EC",
					p: 1,
					fontSize: 11.5,
					textAlign: "left"
				},
				"& th": {
					color: "#17365D",
					background: "#EEF4FA",
					fontWeight: 950
				}
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: headers.map((header) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: header }, header)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows })]
		})
	});
}
function TemplateReportPage({ kind, section, title, canWrite, editing, onChange }) {
	const hindiKind = kind === "TTC" ? "टीटीसी" : "एटीसी";
	const hindiNote = `${hindiKind} के उल्लंघन के मामले में, क्षेत्रीय संस्थाएं (आईएसजीएस, डिस्कोम आदि) जो आयात नियंत्रण क्षेत्र में अधिक ड्राइंग या कम इंजेक्शन और निर्यात नियंत्रण क्षेत्र कम ड्राइंग या अधिक इंजेक्शन कर रहे हैं, वो ड्रॉल या इंजेक्शन को सीमित करें ताकि ${hindiKind} को सीमा के भीतर बनाए रखा जाये और एसएलडीसी उचित कार्रवाई करे।`;
	const englishNote = `In case of violation of ${kind}, the regional entities (ISGSs, DISCOMs etc) who are over drawing or under injecting in the importing control area and under drawing or over injecting in the exporting control area, restrict their drawal or injection so that ${kind} can be maintained within the limit and SLDCs will take appropriate action.`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			overflow: "hidden",
			borderRadius: 2,
			border: "1px solid #111827",
			background: "#FFFFFF"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					p: 2,
					textAlign: "center",
					minHeight: 150,
					display: "grid",
					placeContent: "center"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 15,
							fontWeight: 950
						},
						children: "ग्रिड कंट्रोलर ऑफ इंडिया लिमिटेड"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 11,
							fontWeight: 800
						},
						children: "(भारत सरकार का एक उद्यम)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 13,
							fontWeight: 900
						},
						children: "पूर्वी क्षेत्रीय भार प्रेषण केन्द्र"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: .7,
							fontSize: 15,
							fontWeight: 950
						},
						children: "GRID CONTROLLER OF INDIA LIMITED"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 11,
							fontWeight: 800
						},
						children: "(A Government of India Enterprise)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 13,
							fontWeight: 900
						},
						children: "EASTERN REGIONAL LOAD DESPATCH CENTRE, KOLKATA"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					border: "1px solid #111827",
					py: .55,
					textAlign: "center",
					fontSize: 12,
					fontWeight: 850
				},
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
				sx: {
					border: "1px solid #111827",
					py: .65,
					textAlign: "center",
					fontSize: 13,
					fontWeight: 950
				},
				children: [
					hindiKind,
					" उल्लंघन की रिपोर्टिंग/ Reporting of ",
					kind,
					" Violation"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: { overflowX: "auto" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					component: "table",
					sx: {
						width: "100%",
						minWidth: 960,
						borderCollapse: "collapse",
						"& th,& td": {
							border: "1px solid #111827",
							p: .8,
							textAlign: "center",
							fontSize: 11
						},
						"& th": {
							fontWeight: 950,
							lineHeight: 1.35
						}
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [
							"क्र. सं /",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Sl No."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [
							"अंतर-क्षेत्रीय कोरिडोर",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"/Intra-Regional Corridor"
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [
							"आयात /",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Import"
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [
							"कुल घंटे की संख्या जिसके दौरान ",
							hindiKind,
							" उल्लंघन हुया / Total No. of Hours during which ",
							kind,
							" violation observed",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"घंटे में / In Hrs"
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [
							"प्रतिशत मे ",
							hindiKind,
							" उल्लंघन का समय / Percentage of time ",
							kind,
							" violation observed",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"% में / In %"
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "सुधारात्मक कार्रवाई के लिए ऊटिलिटीस को सुचनाये दी गयी या नहीं / Intimation to Utilities for Corrective action or not" })
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (section?.rows || []).map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						style: { background: Number(row.violation_hours) > 0 ? "#FFF1F2" : "#FFFFFF" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: index + 1 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								style: { fontWeight: 850 },
								children: row.corridor
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: kind }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: editing && canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								value: row.violation_hours_text ?? hoursText(row.violation_hours),
								onChange: (event) => onChange(kind, row.state, "violation_hours_text", event.target.value),
								placeholder: "HH:MM",
								helperText: "HH:MM",
								inputProps: { inputMode: "numeric" },
								sx: { width: 112 }
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: hoursText(row.violation_hours) }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: editing && canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								type: "number",
								value: row.violation_percent,
								onChange: (event) => onChange(kind, row.state, "violation_percent", event.target.value),
								inputProps: {
									min: 0,
									max: 100,
									step: .01
								},
								sx: { width: 105 }
							}) : `${numeric(row.violation_percent)}%` }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: editing && canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								value: row.intimation,
								onChange: (event) => onChange(kind, row.state, "intimation", event.target.value),
								sx: { minWidth: 175 }
							}) : row.intimation || "NA" })
						]
					}, row.state)) })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					p: 1,
					border: "1px solid #111827"
				},
				children: editing && canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					fullWidth: true,
					multiline: true,
					minRows: 2,
					label: "Corrective actions required",
					value: section?.corrective_action || "",
					onChange: (event) => onChange(kind, null, "corrective_action", event.target.value)
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: { fontSize: 11 },
					children: section?.corrective_action
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					p: 1,
					border: "1px solid #111827",
					fontSize: 10.5,
					lineHeight: 1.45
				},
				children: hindiNote
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					p: 1,
					border: "1px solid #111827",
					fontSize: 10.5,
					lineHeight: 1.45
				},
				children: englishNote
			})
		]
	});
}
function SRIReport() {
	const { user } = useAuth();
	const canWrite = Boolean(user?.permissions?.sri_report?.write);
	const [reportDate, setReportDate] = (0, import_react.useState)(yesterday());
	const [report, setReport] = (0, import_react.useState)(null);
	const [view, setView] = (0, import_react.useState)("report");
	const [selectedState, setSelectedState] = (0, import_react.useState)("BIHAR");
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [masterOpen, setMasterOpen] = (0, import_react.useState)(false);
	const [limits, setLimits] = (0, import_react.useState)(Object.fromEntries(STATES.map((state) => [state, {
		ttc: "",
		atc: ""
	}])));
	const [dirty, setDirty] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)(null);
	const load = async () => {
		setLoading(true);
		setMessage(null);
		try {
			const result = await API.getSriReport(reportDate);
			setReport(result.report || null);
			setLimits(result.report?.limits || Object.fromEntries(STATES.map((state) => [state, {
				ttc: "",
				atc: ""
			}])));
			setEditing(false);
			setDirty(false);
		} catch (error) {
			setReport(null);
			setMessage({
				severity: "error",
				text: messageOf(error)
			});
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		load();
	}, [reportDate]);
	const update = (kind, state, field, value) => {
		setReport((current) => {
			const next = structuredClone(current);
			if (state) {
				const row = next.sections[kind].rows.find((item) => item.state === state);
				if (field === "violation_hours_text") {
					row.violation_hours_text = value;
					const parsed = hoursNumber(value);
					if (parsed !== null) row.violation_hours = parsed;
				} else row[field] = value;
			} else next.sections[kind][field] = value;
			return next;
		});
		setDirty(true);
	};
	const saveMaster = async () => {
		setLoading(true);
		setMessage(null);
		try {
			const result = await API.saveDsoMaster(limits);
			setLimits(result.limits || limits);
			const refreshed = await API.getSriReport(reportDate);
			setReport(refreshed.report || null);
			setMasterOpen(false);
			setEditing(false);
			setDirty(false);
			setMessage({
				severity: "success",
				text: "TTC/ATC master saved. The DSO and SRI reports now use these same database values."
			});
		} catch (error) {
			setMessage({
				severity: "error",
				text: messageOf(error)
			});
		} finally {
			setLoading(false);
		}
	};
	const save = async () => {
		if (["TTC", "ATC"].some((kind) => report.sections[kind].rows.some((row) => row.violation_hours_text !== void 0 && hoursNumber(row.violation_hours_text) === null))) {
			setMessage({
				severity: "error",
				text: "Enter every violation duration in HH:MM format, for example 00:04 or 24:00."
			});
			return;
		}
		setLoading(true);
		setMessage(null);
		try {
			const result = await API.saveSriReport(reportDate, report.sections);
			setReport(result.report);
			setEditing(false);
			setDirty(false);
			setMessage({
				severity: "success",
				text: "SRI report edits saved."
			});
		} catch (error) {
			setMessage({
				severity: "error",
				text: messageOf(error)
			});
		} finally {
			setLoading(false);
		}
	};
	const reset = async () => {
		if (!window.confirm("Remove saved edits and restore calculated SRI values?")) return;
		setLoading(true);
		try {
			const result = await API.resetSriReport(reportDate);
			setReport(result.report);
			setEditing(false);
			setDirty(false);
			setMessage({
				severity: "success",
				text: "Calculated SRI values restored."
			});
		} catch (error) {
			setMessage({
				severity: "error",
				text: messageOf(error)
			});
		} finally {
			setLoading(false);
		}
	};
	const download = async (format) => {
		if (report && ["TTC", "ATC"].some((kind) => report.sections[kind].rows.some((row) => row.violation_hours_text !== void 0 && hoursNumber(row.violation_hours_text) === null))) {
			setMessage({
				severity: "error",
				text: "Correct the violation duration to HH:MM before downloading."
			});
			return;
		}
		setLoading(true);
		setMessage(null);
		try {
			if (dirty && canWrite) await API.saveSriReport(reportDate, report.sections);
			const blob = await API.downloadSriReport(reportDate, format);
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = `SRI ${reportDate.split("-").reverse().join("")}.${format}`;
			document.body.appendChild(link);
			link.click();
			link.remove();
			URL.revokeObjectURL(url);
			if (dirty) {
				setDirty(false);
				setEditing(false);
			}
		} catch (error) {
			setMessage({
				severity: "error",
				text: messageOf(error)
			});
		} finally {
			setLoading(false);
		}
	};
	const chartData = (0, import_react.useMemo)(() => (report?.plots?.[selectedState] || []).map((item) => ({
		...item,
		time: item.timestamp?.slice(11, 16),
		ttc_violation_actual: item.ttc_violation ? item.actual_mw : null,
		atc_violation_actual: item.atc_violation ? item.actual_mw : null
	})), [report, selectedState]);
	const totalViolations = (kind) => (report?.sections?.[kind]?.rows || []).reduce((sum, row) => sum + Number(row.violation_hours || 0), 0);
	const violatingStates = (kind) => (report?.sections?.[kind]?.rows || []).filter((row) => Number(row.violation_hours) > 0).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			sx: {
				p: 2.2,
				borderRadius: 3,
				color: "#FFFFFF",
				background: "linear-gradient(105deg,#08103A 0%,#0057B7 65%,#0F6FDB 100%)"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: {
					xs: "column",
					md: "row"
				},
				justifyContent: "space-between",
				alignItems: { md: "center" },
				gap: 2,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 22,
						fontWeight: 950
					},
					children: "System Reliability Report (SRI)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: .35,
						opacity: .9,
						fontSize: 12
					},
					children: "State actual drawal against database TTC and ATC limits · separate TTC and ATC report pages"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: 1,
					flexWrap: "wrap",
					useFlexGap: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 15 }),
							onClick: load,
							disabled: loading,
							sx: {
								color: "#FFFFFF",
								border: "1px solid rgba(255,255,255,.6)"
							},
							children: "Refresh"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 15 }),
							onClick: () => setEditing(true),
							disabled: !canWrite || !report || loading,
							sx: {
								color: "#FFFFFF",
								border: "1px solid rgba(255,255,255,.6)"
							},
							children: "Edit"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 15 }),
							onClick: save,
							disabled: !canWrite || !dirty || loading,
							variant: "contained",
							sx: { background: "#16A34A" },
							children: "Save"
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
			elevation: 0,
			sx: {
				p: 1.5,
				borderRadius: 3
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: {
					xs: "column",
					md: "row"
				},
				spacing: 1.2,
				alignItems: { md: "center" },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						size: "small",
						type: "date",
						label: "Report date",
						value: reportDate,
						onChange: (event) => setReportDate(event.target.value),
						InputLabelProps: { shrink: true }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						onClick: load,
						disabled: loading,
						children: "Generate report"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 }),
						variant: "outlined",
						onClick: () => download("pdf"),
						disabled: !report || loading,
						children: "Download PDF"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 15 }),
						variant: "outlined",
						color: "success",
						onClick: () => download("xlsx"),
						disabled: !report || loading,
						children: "Download Excel"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outlined",
						onClick: () => setMasterOpen((current) => !current),
						disabled: !canWrite || loading,
						children: "TTC/ATC Master"
					}),
					report?.has_saved_edits && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 15 }),
						color: "warning",
						onClick: reset,
						disabled: !canWrite || loading,
						children: "Restore calculated"
					}),
					loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 22 })
				]
			}), report && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
				sx: {
					mt: 1,
					fontSize: 10.5,
					color: "#64748B",
					overflowWrap: "anywhere"
				},
				children: [
					"Source: ",
					report.source_file,
					" · ",
					report.sample_count,
					" samples · ",
					report.sample_interval_minutes,
					" minute interval · ",
					report.has_saved_edits ? "saved edits applied" : "calculated values"
				]
			})]
		}),
		masterOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
			elevation: 0,
			sx: {
				p: 1.7,
				borderRadius: 3,
				border: "1px solid #BBD4EA"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: {
					xs: "column",
					md: "row"
				},
				justifyContent: "space-between",
				gap: 1,
				sx: { mb: 1.4 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 16,
						fontWeight: 950
					},
					children: "TTC / ATC Limit Master"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 10.5,
						color: "#64748B"
					},
					children: "+ve value: Import · −ve value: Export. This is the same database master used by the DSO report."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: 1,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setMasterOpen(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 15 }),
						onClick: saveMaster,
						disabled: loading,
						children: "Save master"
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					display: "grid",
					gridTemplateColumns: {
						xs: "1fr",
						sm: "repeat(2,1fr)",
						lg: "repeat(3,1fr)"
					},
					gap: 1.2
				},
				children: STATES.map((state) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					variant: "outlined",
					sx: {
						p: 1.3,
						borderRadius: 2
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mb: 1,
							fontWeight: 950,
							color: "#0057B7"
						},
						children: STATE_LABELS[state]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
						direction: "row",
						spacing: 1,
						children: ["ttc", "atc"].map((kind) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							size: "small",
							type: "number",
							label: `${kind.toUpperCase()} Limit (MW)`,
							value: limits[state]?.[kind] ?? "",
							onChange: (event) => setLimits((current) => ({
								...current,
								[state]: {
									...current[state],
									[kind]: event.target.value
								}
							}))
						}, kind))
					})]
				}, state))
			})]
		}),
		message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
			severity: message.severity,
			onClose: () => setMessage(null),
			children: message.text
		}),
		report && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					display: "grid",
					gridTemplateColumns: {
						xs: "repeat(2,1fr)",
						md: "repeat(4,1fr)"
					},
					gap: 1.4
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "TTC violation time",
						value: hoursText(totalViolations("TTC")),
						detail: `${violatingStates("TTC")} state(s) with violation · HH:MM`,
						tone: "#B42318"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "ATC violation time",
						value: hoursText(totalViolations("ATC")),
						detail: `${violatingStates("ATC")} state(s) with violation · HH:MM`,
						tone: "#C2410C"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Daily samples",
						value: report.sample_count,
						detail: `${report.coverage_start?.slice(11)} to ${report.coverage_end?.slice(11)}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Limit source",
						value: "Database",
						detail: "DSO TTC/ATC master",
						tone: "#166534"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				elevation: 0,
				sx: {
					borderRadius: 3,
					overflow: "hidden"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
					value: view,
					onChange: (_, value) => setView(value),
					variant: "scrollable",
					scrollButtons: "auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
							value: "plots",
							label: "Trend"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
							value: "violations",
							label: "Violation report"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
							value: "schedule",
							label: "Capability schedule"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
							value: "quality",
							label: "Data quality"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
							value: "report",
							label: "Excel / PDF format"
						})
					]
				})
			}),
			view === "report" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				spacing: 2,
				children: [
					editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: "info",
						children: "Edit violation hours, percentage, intimation and corrective-action text. PDF/Excel downloads automatically save pending edits."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TemplateReportPage, {
						kind: "TTC",
						section: report.sections.TTC,
						title: report.title,
						canWrite,
						editing,
						onChange: update
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TemplateReportPage, {
						kind: "ATC",
						section: report.sections.ATC,
						title: report.title,
						canWrite,
						editing,
						onChange: update
					})
				]
			}),
			view === "plots" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				spacing: 2,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
					elevation: 0,
					sx: {
						p: 1.5,
						borderRadius: 3
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						select: true,
						size: "small",
						label: "State",
						value: selectedState,
						onChange: (event) => setSelectedState(event.target.value),
						sx: { minWidth: 220 },
						children: STATES.map((state) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
							value: state,
							children: STATE_LABELS[state]
						}, state))
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					elevation: 0,
					sx: {
						p: 2,
						borderRadius: 3,
						border: "1px solid #D9E7F5"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: {
							xs: "column",
							md: "row"
						},
						justifyContent: "space-between",
						gap: 1,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontSize: 16,
								fontWeight: 950
							},
							children: [STATE_LABELS[selectedState], " actual drawal vs TTC and ATC"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 11,
								color: "#64748B"
							},
							children: "Positive values indicate import; negative values indicate export. Violation samples are marked separately for TTC and ATC."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							label: `${chartData.filter((item) => item.ttc_violation || item.atc_violation).length} violation sample(s)`,
							color: chartData.some((item) => item.ttc_violation || item.atc_violation) ? "error" : "success",
							size: "small"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							width: "100%",
							height: 430,
							mt: 2
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ComposedChart, {
							data: chartData,
							margin: {
								left: 8,
								right: 18,
								top: 10,
								bottom: 8
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									stroke: "#E2E8F0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "time",
									minTickGap: 55
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									width: 72,
									tickFormatter: (value) => Number(value).toLocaleString("en-IN")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									formatter: (value, name) => [numeric(value), name],
									labelFormatter: (value) => `Time ${value}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
									type: "monotone",
									dataKey: "actual_mw",
									name: "Actual drawal (MW)",
									stroke: "#2563EB",
									strokeWidth: 1.6,
									dot: false,
									isAnimationActive: false
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
									type: "stepAfter",
									dataKey: "ttc_mw",
									name: "TTC (MW)",
									stroke: "#DC2626",
									strokeWidth: 2,
									strokeDasharray: "8 4",
									dot: false,
									isAnimationActive: false
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
									type: "stepAfter",
									dataKey: "atc_mw",
									name: "ATC (MW)",
									stroke: "#F59E0B",
									strokeWidth: 2,
									strokeDasharray: "3 3",
									dot: false,
									isAnimationActive: false
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scatter, {
									dataKey: "ttc_violation_actual",
									name: "TTC violation",
									fill: "#7F1D1D"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scatter, {
									dataKey: "atc_violation_actual",
									name: "ATC violation",
									fill: "#EA580C"
								})
							]
						}) })
					})]
				})]
			}),
			view === "violations" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				spacing: 2,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					elevation: 0,
					sx: {
						p: 1.6,
						borderRadius: 3
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mb: 1.2,
							fontSize: 18,
							fontWeight: 950
						},
						children: "State-wise violation summary"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GridTable, {
						headers: [
							"State",
							"TTC Time (HH:MM)",
							"TTC Violation (%)",
							"Max TTC Exceedance (MW)",
							"ATC Time (HH:MM)",
							"ATC Violation (%)",
							"Max ATC Exceedance (MW)",
							"Limit Coverage (%)"
						],
						rows: (report.violation_summary || []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: row.state_label }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: hoursText(row.ttc_hours) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [numeric(row.ttc_percent), "%"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: numeric(row.max_ttc_exceedance_mw, 1) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: hoursText(row.atc_hours) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [numeric(row.atc_percent), "%"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: numeric(row.max_atc_exceedance_mw, 1) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [numeric(row.limit_coverage_percent), "%"] })
						] }, row.state))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					elevation: 0,
					sx: {
						p: 1.6,
						borderRadius: 3
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mb: 1.2,
							fontSize: 18,
							fontWeight: 950
						},
						children: "Continuous violation events"
					}), (report.violation_events || []).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GridTable, {
						headers: [
							"State",
							"Limit",
							"Direction",
							"Start",
							"End",
							"Peak Drawl (MW)",
							"Applicable Limit (MW)",
							"Max Exceedance (MW)",
							"Max Exceedance (%)",
							"Duration (HH:MM)"
						],
						rows: report.violation_events.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: row.state_label }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.limit }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.direction }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.start?.replace("T", " ") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.end?.replace("T", " ") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: numeric(row.peak_drawl_mw, 1) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: numeric(row.applicable_limit_mw, 1) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: numeric(row.max_exceedance_mw, 1) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [numeric(row.max_exceedance_percent), "%"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: hoursText(row.duration_hours) })
						] }, `${row.state}-${row.limit}-${row.start}-${index}`)),
						minWidth: 1200
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: "success",
						children: "No continuous TTC or ATC violation event was found."
					})]
				})]
			}),
			view === "schedule" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				elevation: 0,
				sx: {
					p: 1.6,
					borderRadius: 3
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mb: 1.2,
						fontSize: 18,
						fontWeight: 950
					},
					children: "TTC / ATC schedule from database"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GridTable, {
					headers: [
						"State",
						"Direction",
						"Date",
						"Time Period",
						"TTC (MW)",
						"ATC (MW)",
						"Source"
					],
					rows: (report.capability_schedule || []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: row.state_label }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.direction }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.date_range }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.time_period }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: numeric(row.ttc_mw, 0) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: numeric(row.atc_mw, 0) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.source })
					] }, row.state))
				})]
			}),
			view === "quality" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				elevation: 0,
				sx: {
					p: 1.6,
					borderRadius: 3
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mb: 1.2,
						fontSize: 18,
						fontWeight: 950
					},
					children: "State drawal data quality"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GridTable, {
					headers: [
						"State",
						"Monitored Samples",
						"Missing Samples",
						"Coverage (%)",
						"Interval (minutes)",
						"Coverage Start",
						"Coverage End"
					],
					rows: (report.data_quality || []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: row.state_label }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.monitored_samples }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.missing_samples }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [numeric(row.coverage_percent), "%"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: report.sample_interval_minutes }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: report.coverage_start?.replace("T", " ") }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: report.coverage_end?.replace("T", " ") })
					] }, row.state))
				})]
			})
		] })
	] });
}
export { SRIReport as default };
