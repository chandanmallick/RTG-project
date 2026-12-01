import { I as createLucideIcon, Jn as __toESM, Jt as Paper, Nt as Chip, P as AlertTriangle, St as Box, Un as require_react, Ut as IconButton, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, c as Zap, ft as DialogTitle, ht as Dialog, l as X, m as Search, n as AppShell, pt as DialogContent, ut as FormControlLabel, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Divider } from "./Divider-CxcBsH4A.js";
import { t as InputAdornment } from "./InputAdornment-C_MsrviZ.js";
import { t as Switch } from "./Switch-5KtoXvbI.js";
import { n as Tab, t as Tabs } from "./Tabs-8KoQEttD.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as TablePagination } from "./TablePagination-BVf765E2.js";
import { t as Tooltip } from "./Tooltip-DEgxCZ9V.js";
import { t as CalendarDays } from "./calendar-days-D21JSzS0.js";
import { t as CheckCircle2 } from "./check-circle-2-Dp2fX_gS.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as PenLine } from "./pen-line-Cn08z02o.js";
import { t as Eye } from "./eye-Dnn-c-H6.js";
import { t as Grid3x3 } from "./grid-3x3-C9TYPIke.js";
import { t as Send } from "./send-klUcWFlD.js";
import { t as ShieldCheck } from "./shield-check-BeQdMK9g.js";
import { t as UploadCloud } from "./upload-cloud-CB4gc9n2.js";
import { t as API } from "./api-vfkz3Qb2.js";
// node_modules/lucide-react/dist/esm/icons/file-search.js
/**
* lucide-react v0.284.0 - ISC
*/
var FileSearch = createLucideIcon("FileSearch", [
	["path", {
		d: "M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v3",
		key: "am10z3"
	}],
	["polyline", {
		points: "14 2 14 8 20 8",
		key: "1ew0cm"
	}],
	["path", {
		d: "M5 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
		key: "ychnub"
	}],
	["path", {
		d: "m9 18-1.5-1.5",
		key: "1j6qii"
	}]
]);
// src/pages/DataValidation.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var RULES = [
	["Voltage level", "Detect 400 kV or 765 kV from each substation name."],
	["Nominal tolerance", "Flag voltage outside ±15% of its detected nominal level."],
	["Frozen samples", "Flag identical voltage continuing for more than 120 samples."],
	["Daily statistics", "Maximum, minimum and average must not all be identical."],
	["VDI", "Flag VDI above 10% using 380–420 kV and 728–800 kV bands."]
];
var number = (value, digits = 2) => value === null || value === void 0 ? "—" : Number(value).toLocaleString("en-IN", { maximumFractionDigits: digits });
var localIsoDate = (value) => `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}-${String(value.getDate()).padStart(2, "0")}`;
var defaultReportDate = () => {
	const value = /* @__PURE__ */ new Date();
	value.setDate(value.getDate() - 1);
	return localIsoDate(value);
};
function Metric({ label, value, detail, tone = "blue" }) {
	const [background, color] = {
		blue: ["#EAF2FF", "#0057B7"],
		red: ["#FEF3F2", "#B42318"],
		green: ["#ECFDF3", "#067647"],
		amber: ["#FFFAEB", "#B54708"]
	}[tone];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			p: 1.7,
			borderRadius: 3,
			border: `1px solid ${color}25`,
			background
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					color: "#475467",
					fontSize: 11.5,
					fontWeight: 850
				},
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					mt: .35,
					color,
					fontSize: 26,
					fontWeight: 950,
					lineHeight: 1.1
				},
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					mt: .45,
					color: "#667085",
					fontSize: 10.5
				},
				children: detail
			})
		]
	});
}
function DataValidation() {
	const inputRef = (0, import_react.useRef)(null);
	const mailBodyRef = (0, import_react.useRef)("");
	const [file, setFile] = (0, import_react.useState)(null);
	const [report, setReport] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [view, setView] = (0, import_react.useState)("summary");
	const [stationSearch, setStationSearch] = (0, import_react.useState)("");
	const [issuesOnly, setIssuesOnly] = (0, import_react.useState)(false);
	const [page, setPage] = (0, import_react.useState)(0);
	const [rowsPerPage, setRowsPerPage] = (0, import_react.useState)(60);
	const [selectedStation, setSelectedStation] = (0, import_react.useState)(null);
	const [selectedIssue, setSelectedIssue] = (0, import_react.useState)(null);
	const [dragging, setDragging] = (0, import_react.useState)(false);
	const [reportDate, setReportDate] = (0, import_react.useState)(defaultReportDate);
	const [mailPreview, setMailPreview] = (0, import_react.useState)(null);
	const [mailLoading, setMailLoading] = (0, import_react.useState)(false);
	const [mailEditing, setMailEditing] = (0, import_react.useState)(false);
	const [mailDraft, setMailDraft] = (0, import_react.useState)({
		subject: "",
		html: ""
	});
	const visibleStations = (0, import_react.useMemo)(() => (report?.stations || []).filter((station) => {
		const text = `${station.name} ${station.scadaKey} ${station.voltageLevel || ""}`.toLowerCase();
		return (!stationSearch || text.includes(stationSearch.toLowerCase())) && (!issuesOnly || station.status !== "Healthy");
	}), [
		report,
		stationSearch,
		issuesOnly
	]);
	const selectedIssueRows = (0, import_react.useMemo)(() => {
		if (!report || !selectedIssue || selectedIssue.startIndex === null) return [];
		const indices = selectedIssue.sampleIndices?.length ? new Set(selectedIssue.sampleIndices) : new Set((selectedIssue.blocks || []).flatMap((block) => {
			if (block.startIndex === null || block.startIndex === void 0) return [];
			return Array.from({ length: block.endIndex - block.startIndex + 1 }, (_, offset) => block.startIndex + offset);
		}));
		return indices.size ? report.rows.filter((row) => indices.has(row.index)) : report.rows.slice(selectedIssue.startIndex, selectedIssue.endIndex + 1);
	}, [report, selectedIssue]);
	const chooseFile = (chosen) => {
		if (!chosen) return;
		setFile(chosen);
		setReport(null);
		setError("");
	};
	const validate = async () => {
		if (!file) {
			setError("Select the ER_PSP_Voltage Excel or CSV dump first.");
			return;
		}
		setLoading(true);
		setError("");
		try {
			const result = await API.validatePspVoltageDump(file);
			setReport(result);
			setView("summary");
			setPage(0);
		} catch (requestError) {
			setError(requestError.response?.data?.detail || requestError.message || "Voltage validation failed.");
		} finally {
			setLoading(false);
		}
	};
	const generateForDate = async () => {
		setLoading(true);
		setError("");
		setFile(null);
		setReport(null);
		try {
			const result = await API.generatePspVoltageReport(reportDate);
			setReport(result);
			setView("summary");
			setPage(0);
		} catch (requestError) {
			setError(requestError.response?.data?.detail || requestError.message || "The discrepancy report could not be generated.");
		} finally {
			setLoading(false);
		}
	};
	const previewMail = async () => {
		if (!report?.reportId) return;
		setMailLoading(true);
		setError("");
		try {
			const preview = await API.previewPspVoltageMail(report.reportId);
			setMailPreview(preview);
			setMailDraft({
				subject: preview.subject || "",
				html: preview.html || ""
			});
			mailBodyRef.current = preview.html || "";
			setMailEditing(false);
		} catch (requestError) {
			setError(requestError.response?.data?.detail || "Mail preview could not be generated.");
		} finally {
			setMailLoading(false);
		}
	};
	const sendMail = async () => {
		if (!report?.reportId || !window.confirm("Send this issue-only PSP Voltage discrepancy report using the configured recipients?")) return;
		setMailLoading(true);
		setError("");
		try {
			const result = await API.sendPspVoltageMail(report.reportId, mailPreview ? {
				...mailDraft,
				html: mailBodyRef.current || mailDraft.html
			} : {});
			setMailPreview(null);
			window.alert(result.message || "Discrepancy report sent.");
		} catch (requestError) {
			setError(requestError.response?.data?.detail || "Discrepancy mail could not be sent.");
		} finally {
			setMailLoading(false);
		}
	};
	const downloadExcel = async () => {
		if (!report?.reportId) return;
		try {
			const blob = await API.downloadPspVoltageValidation(report.reportId);
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = `${String(report.fileName || "PSP_Voltage").replace(/\.[^.]+$/, "")}_validation.xlsx`;
			link.click();
			URL.revokeObjectURL(url);
		} catch (requestError) {
			setError(requestError.response?.data?.detail || "Marked Excel download failed.");
		}
	};
	const openStation = (station) => {
		setSelectedStation(station);
		setSelectedIssue(station.issues?.[0] || null);
	};
	const toggleMailEditing = () => {
		if (mailEditing) setMailDraft((current) => ({
			...current,
			html: mailBodyRef.current || current.html
		}));
		setMailEditing((value) => !value);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			sx: {
				p: {
					xs: 2,
					md: 2.3
				},
				borderRadius: 3,
				color: "#fff",
				background: "linear-gradient(105deg,#08103A 0%,#0057B7 62%,#1378DD 100%)",
				boxShadow: "0 12px 28px rgba(0,87,183,.18)"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: {
					xs: "column",
					md: "row"
				},
				justifyContent: "space-between",
				alignItems: { md: "center" },
				spacing: 2,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 11,
							fontWeight: 900,
							letterSpacing: .7,
							opacity: .8
						},
						children: "ANALYTICS · DATA VALIDATION"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: .25,
							fontSize: 23,
							fontWeight: 950
						},
						children: "SCADA Data Validation"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: .3,
							fontSize: 12,
							fontWeight: 650,
							opacity: .9
						},
						children: "Quality checks, issue blocks and sample-level evidence for operational data."
					})
				] }), report && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						sm: "row"
					},
					spacing: 1,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outlined",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 16 }),
							disabled: mailLoading || !report.issueBlockCount,
							onClick: previewMail,
							sx: {
								color: "#fff",
								borderColor: "rgba(255,255,255,.7)",
								textTransform: "none",
								fontWeight: 900
							},
							children: "Preview mail"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outlined",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 16 }),
							disabled: mailLoading || !report.issueBlockCount,
							onClick: sendMail,
							sx: {
								color: "#fff",
								borderColor: "rgba(255,255,255,.7)",
								textTransform: "none",
								fontWeight: 900
							},
							children: "Send mail"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outlined",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }),
							onClick: downloadExcel,
							sx: {
								color: "#fff",
								borderColor: "rgba(255,255,255,.7)",
								textTransform: "none",
								fontWeight: 900
							},
							children: "Download marked Excel"
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				display: "grid",
				gridTemplateColumns: {
					xs: "1fr",
					lg: "245px minmax(0,1fr)"
				},
				gap: 2
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				elevation: 0,
				sx: {
					p: 1.2,
					borderRadius: 3,
					alignSelf: "start"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							px: 1.1,
							py: .7,
							color: "#667085",
							fontSize: 10.5,
							fontWeight: 900,
							letterSpacing: .6
						},
						children: "VALIDATORS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						fullWidth: true,
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { size: 17 }),
						sx: {
							justifyContent: "flex-start",
							textAlign: "left",
							px: 1.3,
							py: 1.15,
							color: "#fff",
							background: "#0057B7",
							textTransform: "none",
							fontWeight: 900,
							borderRadius: 2.3,
							"&:hover": { background: "#004A9C" }
						},
						children: "PSP Voltage dump"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							px: 1.2,
							mt: .8,
							color: "#667085",
							fontSize: 10.5
						},
						children: "PSP and Voltage Deviation Index (VDI)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, { sx: { my: 1.3 } }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						sx: {
							px: 1.2,
							py: .7,
							color: "#98A2B3"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid3x3, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 11.5,
								fontWeight: 750
							},
							children: "More SCADA validators can be added here"
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				spacing: 2,
				minWidth: 0,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						elevation: 0,
						sx: {
							p: 2,
							borderRadius: 3
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									mb: 2,
									p: 1.5,
									borderRadius: 2.5,
									border: "1px solid #B9D5F7",
									background: "#F7FAFF"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: {
										xs: "column",
										md: "row"
									},
									spacing: 1.5,
									alignItems: { md: "center" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
											sx: {
												width: 40,
												height: 40,
												borderRadius: 2,
												display: "grid",
												placeItems: "center",
												color: "#0057B7",
												background: "#E8F1FB"
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { size: 20 })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: { flex: 1 },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontWeight: 950,
													color: "#101828"
												},
												children: "Generate from SCADA source"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													mt: .2,
													color: "#667085",
													fontSize: 11
												},
												children: "Select the operating date. COMPASS reads ER_PSP_Voltage_DDMMYYYY from the configured network folder."
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											type: "date",
											size: "small",
											label: "Report date",
											value: reportDate,
											onChange: (event) => setReportDate(event.target.value),
											InputLabelProps: { shrink: true },
											sx: { minWidth: 180 }
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "contained",
											startIcon: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
												size: 15,
												color: "inherit"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSearch, { size: 16 }),
											disabled: loading || !reportDate,
											onClick: generateForDate,
											sx: {
												background: "#0057B7",
												textTransform: "none",
												fontWeight: 900
											},
											children: loading ? "Generating…" : "Generate discrepancy report"
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, {
								sx: { mb: 2 },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: "OR UPLOAD MANUALLY"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: {
									xs: "column",
									xl: "row"
								},
								spacing: 2,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									onDragOver: (event) => {
										event.preventDefault();
										setDragging(true);
									},
									onDragLeave: () => setDragging(false),
									onDrop: (event) => {
										event.preventDefault();
										setDragging(false);
										chooseFile(event.dataTransfer.files?.[0]);
									},
									onClick: () => inputRef.current?.click(),
									sx: {
										flex: "1 1 430px",
										minHeight: 145,
										p: 2,
										borderRadius: 3,
										border: `2px dashed ${dragging ? "#0057B7" : "#B8C9DC"}`,
										background: dragging ? "#EFF6FF" : "#F8FBFF",
										display: "grid",
										placeItems: "center",
										cursor: "pointer",
										textAlign: "center"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										ref: inputRef,
										hidden: true,
										type: "file",
										accept: ".xlsx,.xlsm,.xls,.xlsb,.csv",
										onChange: (event) => chooseFile(event.target.files?.[0])
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UploadCloud, {
											size: 31,
											color: "#0057B7"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												mt: .6,
												fontWeight: 950,
												color: "#101828"
											},
											children: file?.name || "Drop ER_PSP_Voltage here"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												mt: .25,
												color: "#667085",
												fontSize: 11.5
											},
											children: "Excel/CSV · Row 1 station names · Row 2 SCADA keys · Row 3 onward samples"
										})
									] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									sx: { flex: "1 1 510px" },
									spacing: 1,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontWeight: 950,
												color: "#101828"
											},
											children: "Validation rules"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
											sx: {
												display: "grid",
												gridTemplateColumns: {
													xs: "1fr",
													md: "repeat(2,minmax(0,1fr))"
												},
												gap: .8
											},
											children: RULES.map(([title, detail], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
												variant: "outlined",
												sx: {
													p: 1,
													borderColor: "#E4E7EC",
													background: "#FCFCFD"
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
													direction: "row",
													spacing: .8,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
														size: "small",
														label: index + 1,
														sx: {
															height: 20,
															minWidth: 20,
															fontWeight: 900,
															background: "#EAF2FF",
															color: "#0057B7"
														}
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 11.5,
															fontWeight: 900
														},
														children: title
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															mt: .1,
															fontSize: 10.2,
															color: "#667085"
														},
														children: detail
													})] })]
												})
											}, title))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "contained",
											startIcon: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
												size: 15,
												color: "inherit"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSearch, { size: 16 }),
											onClick: validate,
											disabled: loading || !file,
											sx: {
												alignSelf: "flex-start",
												mt: .5,
												px: 2.4,
												background: "#0057B7",
												textTransform: "none",
												fontWeight: 900
											},
											children: loading ? "Validating…" : "Validate voltage dump"
										})
									]
								})]
							})
						]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: "error",
						onClose: () => setError(""),
						children: error
					}),
					!report && !loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
						elevation: 0,
						sx: {
							minHeight: 250,
							borderRadius: 3,
							display: "grid",
							placeItems: "center",
							textAlign: "center",
							p: 3
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
								size: 42,
								color: "#98A2B3"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									mt: 1,
									fontWeight: 950,
									color: "#344054"
								},
								children: "Upload a voltage dump to begin"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									mt: .4,
									color: "#667085",
									fontSize: 12
								},
								children: "The source file is analysed in memory and returned as a complete validation report."
							})
						] })
					}),
					report && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							display: "grid",
							gridTemplateColumns: {
								xs: "repeat(2,minmax(0,1fr))",
								xl: "repeat(5,minmax(0,1fr))"
							},
							gap: 1.2
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
								label: "Substations",
								value: report.stationCount,
								detail: `${report.sampleCount} samples per station`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
								label: "Healthy",
								value: report.healthyStations,
								detail: "No validation issue detected",
								tone: "green"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
								label: "Need attention",
								value: report.stationsWithIssues,
								detail: "Click a station for evidence",
								tone: "red"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
								label: "Issue types",
								value: report.issueBlockCount,
								detail: "Same issue instances are clubbed by substation",
								tone: "amber"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
								label: "Marked cells",
								value: report.flaggedCellCount,
								detail: `${report.sheetName} · ${report.fileName}`,
								tone: "red"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						elevation: 0,
						sx: {
							borderRadius: 3,
							overflow: "hidden"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: {
								xs: "column",
								md: "row"
							},
							justifyContent: "space-between",
							alignItems: { md: "center" },
							spacing: 1,
							sx: {
								px: 1.5,
								borderBottom: "1px solid #E4E7EC"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
								value: view,
								onChange: (_, value) => {
									setView(value);
									setPage(0);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
									value: "summary",
									label: "Station validation summary",
									sx: {
										textTransform: "none",
										fontWeight: 900
									}
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
									value: "data",
									label: "All marked data",
									sx: {
										textTransform: "none",
										fontWeight: 900
									}
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: 1,
								alignItems: "center",
								sx: { py: .8 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									size: "small",
									placeholder: "Search station/key…",
									value: stationSearch,
									onChange: (event) => setStationSearch(event.target.value),
									InputProps: { startAdornment: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputAdornment, {
										position: "start",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 15 })
									}) },
									sx: { width: 210 }
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
									control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										size: "small",
										checked: issuesOnly,
										onChange: (event) => setIssuesOnly(event.target.checked)
									}),
									label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 11.5,
											fontWeight: 800
										},
										children: "Issues only"
									})
								})]
							})]
						}), view === "summary" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								overflow: "auto",
								maxHeight: "calc(100vh - 390px)"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								stickyHeader: true,
								size: "small",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: [
									"Substation / SCADA key",
									"Level",
									"Status",
									"Valid",
									"Missing",
									"Minimum",
									"Maximum",
									"Average",
									"VDI",
									"Outside ±15% band",
									"No. of Flat Samples",
									"Marked",
									"Issues"
								].map((title) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: title === "Substation / SCADA key" || title === "Status" ? "left" : "right",
									sx: {
										fontWeight: 900,
										whiteSpace: "nowrap"
									},
									children: title
								}, title)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [!visibleStations.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									colSpan: 13,
									align: "center",
									sx: {
										py: 6,
										color: "#667085"
									},
									children: "No substation matches the current filters."
								}) }), visibleStations.map((station) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									hover: true,
									onClick: () => openStation(station),
									sx: {
										cursor: "pointer",
										background: station.status === "Issue" ? "#FFF8F7" : "inherit"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
											sx: { minWidth: 245 },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 12.5,
													fontWeight: 900
												},
												children: station.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													color: "#667085",
													fontSize: 10.5
												},
												children: station.scadaKey || "No SCADA key"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											children: station.voltageLevel ? `${station.voltageLevel} kV` : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: "Undetected",
												color: "warning"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											icon: station.status === "Healthy" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertTriangle, { size: 13 }),
											label: station.status,
											sx: {
												fontWeight: 850,
												background: station.status === "Healthy" ? "#DCFCE7" : station.status === "Issue" ? "#FEE2E2" : "#FEF3C7",
												color: station.status === "Healthy" ? "#067647" : station.status === "Issue" ? "#B42318" : "#B54708"
											}
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											children: station.validSamples
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											sx: {
												color: station.missingSamples ? "#B42318" : "inherit",
												fontWeight: station.missingSamples ? 900 : 400
											},
											children: station.missingSamples
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											sx: {
												color: station.minimum !== null && station.nominal_min !== void 0 && (station.minimum < station.nominal_min || station.minimum > station.nominal_max) ? "#B42318" : "inherit",
												bgcolor: station.minimum !== null && station.nominal_min !== void 0 && (station.minimum < station.nominal_min || station.minimum > station.nominal_max) ? "#FEE2E2" : "inherit",
												fontWeight: 900
											},
											children: number(station.minimum)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											sx: {
												color: station.maximum !== null && station.nominal_min !== void 0 && (station.maximum < station.nominal_min || station.maximum > station.nominal_max) ? "#B42318" : "inherit",
												bgcolor: station.maximum !== null && station.nominal_min !== void 0 && (station.maximum < station.nominal_min || station.maximum > station.nominal_max) ? "#FEE2E2" : "inherit",
												fontWeight: 900
											},
											children: number(station.maximum)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											sx: {
												color: station.average !== null && station.nominal_min !== void 0 && (station.average < station.nominal_min || station.average > station.nominal_max) ? "#B42318" : "inherit",
												bgcolor: station.average !== null && station.nominal_min !== void 0 && (station.average < station.nominal_min || station.average > station.nominal_max) ? "#FEE2E2" : "inherit",
												fontWeight: 900
											},
											children: number(station.average)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											sx: {
												color: station.vdiPercent > 10 ? "#B42318" : "inherit",
												fontWeight: station.vdiPercent > 10 ? 900 : 400
											},
											children: station.vdiPercent === null ? "—" : `${number(station.vdiPercent)}%`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											children: station.outsideNominalSamples
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											children: station.flatRunSamples
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											children: station.flaggedSamples
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: station.issueCount ? "contained" : "text",
												color: station.issueCount ? "error" : "success",
												sx: {
													minWidth: 36,
													fontWeight: 900
												},
												children: station.issueCount
											})
										})
									]
								}, station.id))] })]
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "info",
								sx: { borderRadius: 0 },
								children: "Red cells failed one or more checks. Hover a marked cell for its validation remark; download Excel to retain the same markings and comments."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									overflow: "auto",
									maxHeight: "calc(100vh - 460px)"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									stickyHeader: true,
									size: "small",
									sx: {
										width: "max-content",
										minWidth: "100%"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											position: "sticky",
											left: 0,
											zIndex: 5,
											minWidth: 170,
											fontWeight: 900,
											background: "#EAF2FF !important"
										},
										children: "Date & time"
									}), visibleStations.map((station) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "center",
										sx: {
											minWidth: 145,
											maxWidth: 180,
											fontWeight: 900,
											background: station.status === "Healthy" ? "#ECFDF3 !important" : "#FEF3F2 !important"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
											title: `${station.name} · ${station.scadaKey || "No SCADA key"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												noWrap: true,
												sx: {
													maxWidth: 160,
													fontSize: 11,
													fontWeight: 900
												},
												children: station.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 9.5,
													color: "#667085"
												},
												children: station.voltageLevel ? `${station.voltageLevel} kV` : "Undetected"
											})] })
										})
									}, station.id))] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: (report.rows || []).slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											position: "sticky",
											left: 0,
											zIndex: 2,
											background: "#fff",
											whiteSpace: "nowrap",
											fontWeight: 750
										},
										children: row.dateTime || `Sample ${row.index + 1}`
									}), visibleStations.map((station) => {
										const flags = row.flags?.[station.id] || [];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
											arrow: true,
											title: flags.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { children: [...new Set(flags.map((flag) => flag.remark))].map((remark) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: { fontSize: 11 },
												children: remark
											}, remark)) }) : "Valid sample",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												align: "right",
												sx: {
													fontFamily: "monospace",
													fontWeight: flags.length ? 900 : 500,
													color: flags.length ? "#B42318" : "#344054",
													background: flags.length ? "#FECACA" : "inherit",
													borderLeft: "1px solid #F2F4F7"
												},
												children: row.values?.[station.id] ?? "—"
											})
										}, station.id);
									})] }, row.index)) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TablePagination, {
								component: "div",
								count: (report.rows || []).length,
								page,
								onPageChange: (_, value) => setPage(value),
								rowsPerPage,
								onRowsPerPageChange: (event) => {
									setRowsPerPage(Number(event.target.value));
									setPage(0);
								},
								rowsPerPageOptions: [
									30,
									60,
									120
								]
							})
						] })]
					})] })
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: Boolean(mailPreview),
			onClose: () => setMailPreview(null),
			fullWidth: true,
			maxWidth: "xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
				sx: {
					display: "flex",
					justifyContent: "space-between",
					alignItems: "flex-start",
					gap: 2
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: { flex: 1 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 18,
								fontWeight: 950
							},
							children: "Issue-only discrepancy mail preview"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								mt: .25,
								color: "#667085",
								fontSize: 11.5
							},
							children: [
								"To: ",
								mailPreview?.recipientCount || 0,
								" · CC: ",
								mailPreview?.ccRecipientCount || 0,
								" · Marked validation Excel attached"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "small",
						variant: mailEditing ? "contained" : "outlined",
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { size: 15 }),
						onClick: toggleMailEditing,
						sx: {
							textTransform: "none",
							fontWeight: 850
						},
						children: mailEditing ? "Finish editing" : "Edit preview"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						onClick: () => setMailPreview(null),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 19 })
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				dividers: true,
				children: [
					mailPreview && (!mailPreview.mailEnabled || !mailPreview.templateEnabled || !mailPreview.recipientCount) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: "warning",
						sx: { mb: 2 },
						children: "Complete and enable the PSP Voltage discrepancy configuration under Admin → Mail Settings before sending."
					}),
					mailEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						fullWidth: true,
						size: "small",
						label: "Mail subject",
						value: mailDraft.subject,
						onChange: (event) => setMailDraft((current) => ({
							...current,
							subject: event.target.value
						})),
						sx: { mb: 1.5 }
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							mb: 1.5,
							fontWeight: 900,
							color: "#0F172A"
						},
						children: ["Subject: ", mailDraft.subject]
					}),
					mailEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: "info",
						sx: { mb: 1 },
						children: "Click inside the mail below to edit its text or table content. The Excel attachment is regenerated separately and is not changed."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
						variant: "outlined",
						contentEditable: mailEditing,
						suppressContentEditableWarning: true,
						onInput: (event) => {
							mailBodyRef.current = event.currentTarget.innerHTML;
						},
						sx: {
							p: 2,
							overflow: "auto",
							background: "#fff",
							outline: mailEditing ? "2px solid #0057B7" : "none",
							cursor: mailEditing ? "text" : "default"
						},
						dangerouslySetInnerHTML: { __html: mailDraft.html }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						justifyContent: "flex-end",
						sx: { mt: 2 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setMailPreview(null),
							children: "Close"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 16 }),
							disabled: mailLoading || !mailPreview?.mailEnabled || !mailPreview?.templateEnabled || !mailPreview?.recipientCount,
							onClick: sendMail,
							sx: {
								background: "#0057B7",
								fontWeight: 900
							},
							children: "Send configured mail"
						})]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: Boolean(selectedStation),
			onClose: () => {
				setSelectedStation(null);
				setSelectedIssue(null);
			},
			fullWidth: true,
			maxWidth: "lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
				sx: {
					display: "flex",
					justifyContent: "space-between",
					alignItems: "flex-start",
					gap: 2
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					sx: {
						fontSize: 18,
						fontWeight: 950
					},
					children: ["Validation evidence · ", selectedStation?.name]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					sx: {
						mt: .2,
						color: "#667085",
						fontSize: 11.5
					},
					children: [
						selectedStation?.voltageLevel ? `${selectedStation.voltageLevel} kV` : "Voltage level undetected",
						" · ",
						selectedStation?.scadaKey || "No SCADA key",
						" · ",
						selectedStation?.flaggedSamples || 0,
						" marked sample(s)"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					onClick: () => {
						setSelectedStation(null);
						setSelectedIssue(null);
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 19 })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
				dividers: true,
				children: selectedStation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						display: "grid",
						gridTemplateColumns: {
							xs: "1fr",
							md: "360px minmax(0,1fr)"
						},
						gap: 2
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 1,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11,
									fontWeight: 900,
									color: "#667085",
									letterSpacing: .5
								},
								children: "ISSUE BLOCKS"
							}),
							!selectedStation.issues?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "success",
								children: "No validation issue was detected for this substation."
							}),
							(selectedStation.issues || []).map((issue) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
								variant: "outlined",
								onClick: () => setSelectedIssue(issue),
								sx: {
									p: 1.25,
									cursor: "pointer",
									borderColor: selectedIssue?.id === issue.id ? "#B42318" : "#F4C7C3",
									background: selectedIssue?.id === issue.id ? "#FEF3F2" : "#FFFBFA"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1,
									alignItems: "flex-start",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertTriangle, {
										size: 17,
										color: issue.severity === "error" ? "#B42318" : "#B54708"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										minWidth: 0,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 12.5,
													fontWeight: 900,
													color: "#7A271A"
												},
												children: issue.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													mt: .25,
													color: "#667085",
													fontSize: 10.5
												},
												children: issue.startTime ? `${issue.instanceCount || issue.blocks?.length || 1} instance(s) · ${issue.sampleCount} sample(s) · ${issue.startTime} to ${issue.endTime}` : "Station-level check"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													mt: .55,
													color: "#344054",
													fontSize: 10.8
												},
												children: issue.remark
											})
										]
									})]
								})
							}, issue.id))
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						minWidth: 0,
						children: !selectedIssue ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
							variant: "outlined",
							sx: {
								minHeight: 260,
								display: "grid",
								placeItems: "center",
								color: "#667085"
							},
							children: "Select an issue block to inspect its samples."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
							elevation: 0,
							sx: {
								p: 1.4,
								mb: 1,
								border: "1px solid #FDA29B",
								background: "#FEF3F2"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontWeight: 950,
									color: "#B42318"
								},
								children: selectedIssue.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									mt: .35,
									color: "#7A271A",
									fontSize: 11.5
								},
								children: selectedIssue.remark
							})]
						}), selectedIssue.startIndex === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
							severity: selectedIssue.severity === "error" ? "error" : "warning",
							children: "This is a station-level issue and does not belong to an individual sample block."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								overflow: "auto",
								maxHeight: 480
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								stickyHeader: true,
								size: "small",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 900 },
										children: "Sample"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 900 },
										children: "Date & time"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										sx: { fontWeight: 900 },
										children: "Voltage (kV)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 900 },
										children: "Remarks"
									})
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: selectedIssueRows.map((row) => {
									const flags = (row.flags?.[selectedStation.id] || []).filter((flag) => flag.code === selectedIssue.code);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										sx: { background: "#FEF3F2" },
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.index + 1 }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { whiteSpace: "nowrap" },
												children: row.dateTime || "—"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												align: "right",
												sx: {
													color: "#B42318",
													fontWeight: 950
												},
												children: row.values?.[selectedStation.id] ?? "—"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { minWidth: 260 },
												children: [...new Set(flags.map((flag) => flag.remark))].join(" · ") || selectedIssue.remark
											})
										]
									}, row.index);
								}) })]
							})
						})] })
					})]
				})
			})]
		})
	] });
}
export { DataValidation as default };
