import { Jn as __toESM, Jt as Paper, St as Box, Un as require_react, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, ft as DialogTitle, g as RefreshCw, ht as Dialog, mt as DialogActions, n as AppShell, p as Settings2, pt as DialogContent, s as useAuth, w as FileSpreadsheet, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as require_html2canvas } from "./html2canvas-CHH1jSBd.js";
import { t as E } from "./jspdf.es.min-CODO_G4G.js";
import { t as CalendarDays } from "./calendar-days-D21JSzS0.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as Eye } from "./eye-Dnn-c-H6.js";
import { t as Pencil } from "./pencil-nnv66wfG.js";
import { t as Save } from "./save-MLaMCxoA.js";
import { t as Trash2 } from "./trash-2-woUC0FPC.js";
import { t as Upload } from "./upload-BQ0L8iRZ.js";
import { t as API } from "./api-vfkz3Qb2.js";
// src/pages/DSOReportPreparation.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_html2canvas = /* @__PURE__ */ __toESM(require_html2canvas(), 1);
var import_jsx_runtime = require_jsx_runtime();
var STATES = [
	"BIHAR",
	"JHARKHAND",
	"DVC",
	"ODISHA",
	"WB",
	"SIKKIM"
];
var today = () => {
	const value = /* @__PURE__ */ new Date();
	value.setMinutes(value.getMinutes() - value.getTimezoneOffset());
	return value.toISOString().slice(0, 10);
};
var number = (value, digits = 2) => value === null || value === void 0 || value === "" ? "—" : Number(value).toLocaleString("en-IN", {
	minimumFractionDigits: digits,
	maximumFractionDigits: digits
});
function Card({ children, sx = {} }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
		elevation: 0,
		sx: {
			border: "1px solid #CFE0F6",
			borderRadius: 3,
			p: 2.2,
			background: "#fff",
			...sx
		},
		children
	});
}
function DSOReportPreparation({ reportType = "evening" }) {
	const { user } = useAuth();
	const canWrite = Boolean(user?.permissions?.dso_evening_report?.write);
	const isEvening = reportType === "evening";
	const defaultSicName = [user?.name, user?.designation].filter(Boolean).join(", ");
	const reportRef = (0, import_react.useRef)(null);
	const [reportDate, setReportDate] = (0, import_react.useState)(today());
	const [file, setFile] = (0, import_react.useState)(null);
	const [events, setEvents] = (0, import_react.useState)("");
	const [sicName, setSicName] = (0, import_react.useState)(defaultSicName);
	const [limits, setLimits] = (0, import_react.useState)(Object.fromEntries(STATES.map((state) => [state, {
		ttc: "",
		atc: ""
	}])));
	const [report, setReport] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [crmsLoading, setCrmsLoading] = (0, import_react.useState)(false);
	const [masterOpen, setMasterOpen] = (0, import_react.useState)(false);
	const [editOpen, setEditOpen] = (0, import_react.useState)(false);
	const [editDraft, setEditDraft] = (0, import_react.useState)(null);
	const [savingEdit, setSavingEdit] = (0, import_react.useState)(false);
	const [overwriteOpen, setOverwriteOpen] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)({
		type: "",
		text: ""
	});
	const [sourcePath, setSourcePath] = (0, import_react.useState)("W:\\ScadaData\\DSO_reports");
	const [syncLoading, setSyncLoading] = (0, import_react.useState)(false);
	const [configSaving, setConfigSaving] = (0, import_react.useState)(false);
	const [unitDetailsOpen, setUnitDetailsOpen] = (0, import_react.useState)("");
	const load = async () => {
		setMessage({
			type: "",
			text: ""
		});
		try {
			const [masterData, reportData, syncConfig] = await Promise.all([
				API.getDsoMaster(),
				API.getDsoReport(reportType, reportDate),
				API.getDsoSyncConfig()
			]);
			if (masterData?.limits) setLimits(masterData.limits);
			if (syncConfig?.source_path) setSourcePath(syncConfig.source_path);
			setReport(reportData?.report || null);
			setEvents(reportData?.report?.important_events || "");
			setSicName(reportData?.report?.signoff_name || defaultSicName);
		} catch (error) {
			setMessage({
				type: "error",
				text: error.response?.data?.detail || error.message || "Unable to load DSO report data."
			});
		}
	};
	(0, import_react.useEffect)(() => {
		load();
	}, [reportDate, reportType]);
	(0, import_react.useEffect)(() => {
		if (!sicName && defaultSicName) setSicName(defaultSicName);
	}, [defaultSicName, sicName]);
	const saveMaster = async () => {
		try {
			const data = await API.saveDsoMaster(limits);
			setLimits(data.limits);
			setMasterOpen(false);
			setMessage({
				type: "success",
				text: "TTC/ATC master limits saved."
			});
		} catch (error) {
			setMessage({
				type: "error",
				text: error.response?.data?.detail || error.message
			});
		}
	};
	const executeProcess = async (overwrite = false) => {
		if (!file) {
			setMessage({
				type: "warning",
				text: "Select the SCADA PC Template workbook first."
			});
			return;
		}
		setLoading(true);
		setMessage({
			type: "",
			text: ""
		});
		try {
			const data = await API.processDsoReport({
				reportType,
				reportDate,
				importantEvents: events,
				sicName,
				overwrite,
				file
			});
			setReport(data.report);
			setOverwriteOpen(false);
			setMessage({
				type: "success",
				text: `DSO ${isEvening ? "Evening" : "Morning"} report processed and saved.`
			});
		} catch (error) {
			setMessage({
				type: "error",
				text: error.response?.data?.detail || error.message || "Report processing failed."
			});
		} finally {
			setLoading(false);
		}
	};
	const process = () => {
		if (!file) {
			setMessage({
				type: "warning",
				text: "Select the SCADA PC Template workbook first."
			});
			return;
		}
		if (report) {
			setOverwriteOpen(true);
			return;
		}
		executeProcess(false);
	};
	const saveSyncConfig = async () => {
		setConfigSaving(true);
		try {
			const data = await API.saveDsoSyncConfig(sourcePath);
			setSourcePath(data.source_path);
			setMessage({
				type: "success",
				text: "DSO shared-folder location saved."
			});
		} catch (error) {
			setMessage({
				type: "error",
				text: error.response?.data?.detail || error.message
			});
		} finally {
			setConfigSaving(false);
		}
	};
	const syncFromFolder = async () => {
		setSyncLoading(true);
		setMessage({
			type: "",
			text: ""
		});
		try {
			const data = await API.syncDsoReport({
				reportType,
				reportDate,
				importantEvents: events,
				sicName,
				overwrite: true
			});
			setReport(data.report);
			setFile(null);
			setMessage({
				type: "success",
				text: `Synced and processed ${data.source_file}.`
			});
		} catch (error) {
			setMessage({
				type: "error",
				text: error.response?.data?.detail || error.message || "Shared-folder sync failed."
			});
		} finally {
			setSyncLoading(false);
		}
	};
	const fetchCrmsOutageData = async () => {
		setCrmsLoading(true);
		setMessage({
			type: "",
			text: ""
		});
		try {
			const data = await API.fetchDsoCrmsOutageData(reportType, reportDate);
			if (data.report) setReport(data.report);
			const summary = data.summary || data.report?.generation_outage_summary || {};
			if (summary.error) setMessage({
				type: "error",
				text: `CRMS outage fetch failed: ${summary.error}`
			});
			else setMessage({
				type: "success",
				text: `CRMS outage data fetched (${summary.row_count || 0} records) for ${reportDate}.`
			});
		} catch (error) {
			setMessage({
				type: "error",
				text: error.response?.data?.detail || error.message || "CRMS outage data could not be fetched."
			});
		} finally {
			setCrmsLoading(false);
		}
	};
	const deleteReport = async () => {
		if (!window.confirm(`Delete the saved DSO ${isEvening ? "Evening" : "Morning"} report for ${reportDate}?`)) return;
		try {
			await API.deleteDsoReport(reportType, reportDate);
			setReport(null);
			setFile(null);
			setMessage({
				type: "success",
				text: "Saved report deleted."
			});
		} catch (error) {
			setMessage({
				type: "error",
				text: error.response?.data?.detail || error.message
			});
		}
	};
	const downloadImage = async () => {
		if (!reportRef.current) return;
		const canvas = await (0, import_html2canvas.default)(reportRef.current, {
			backgroundColor: "#F5F8FC",
			scale: 2,
			useCORS: true,
			ignoreElements: (element) => element.classList?.contains("dso-download-exclude")
		});
		const link = document.createElement("a");
		link.href = canvas.toDataURL("image/png");
		link.download = `DSO_${isEvening ? "Evening" : "Morning"}_${reportDate}.png`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};
	const downloadVisiblePdf = async () => {
		if (!reportRef.current) return;
		try {
			const canvas = await (0, import_html2canvas.default)(reportRef.current, {
				backgroundColor: "#F5F8FC",
				scale: 2,
				useCORS: true,
				ignoreElements: (element) => element.classList?.contains("dso-download-exclude")
			});
			const pdf = new E("landscape", "pt", "a4");
			const margin = 20;
			const pageWidth = pdf.internal.pageSize.getWidth() - 40;
			const pageHeight = pdf.internal.pageSize.getHeight() - 40;
			const sliceHeight = Math.max(1, Math.floor(canvas.width * pageHeight / pageWidth));
			let offset = 0;
			let page = 0;
			while (offset < canvas.height) {
				const height = Math.min(sliceHeight, canvas.height - offset);
				const slice = document.createElement("canvas");
				slice.width = canvas.width;
				slice.height = height;
				slice.getContext("2d").drawImage(canvas, 0, offset, canvas.width, height, 0, 0, canvas.width, height);
				if (page > 0) pdf.addPage("a4", "landscape");
				const renderedHeight = height * pageWidth / canvas.width;
				pdf.addImage(slice.toDataURL("image/jpeg", .94), "JPEG", margin, margin, pageWidth, renderedHeight, void 0, "FAST");
				offset += height;
				page += 1;
			}
			pdf.save(`DSO_${isEvening ? "Evening" : "Morning"}_${reportDate}.pdf`);
		} catch (error) {
			setMessage({
				type: "error",
				text: error.message || "Unable to generate the visible-page PDF."
			});
		}
	};
	const metrics = report?.results?.demand_frequency || {};
	const frequency = report?.results?.frequency_distribution || {};
	const stateRows = (0, import_react.useMemo)(() => report?.results?.states || {}, [report]);
	const thermal = report?.thermal_availability || {};
	const generationOutage = report?.generation_outage_summary?.by_fuel || {};
	const generationOutageMeta = report?.generation_outage_summary || {};
	const thermalUnitDetails = (0, import_react.useMemo)(() => [...(thermal.units?.revived || []).map((item) => ({
		...item,
		event: item.event || "Revived"
	})), ...(thermal.units?.outage || []).map((item) => ({
		...item,
		event: item.event || "Outage"
	}))], [thermal]);
	const currentOutageUnitDetails = generationOutageMeta.units || [];
	const excludedOutageUnitDetails = generationOutageMeta.excluded_units || [];
	const thermalDetailTotals = (0, import_react.useMemo)(() => thermalUnitDetails.reduce((totals, item) => {
		const key = String(item.event || "").toLowerCase() === "revived" ? "revived" : "outage";
		totals[key] += Number(item.capacity_mw) || 0;
		return totals;
	}, {
		revived: 0,
		outage: 0
	}), [thermalUnitDetails]);
	const currentOutageDetailTotal = currentOutageUnitDetails.reduce((sum, item) => sum + (Number(item.capacity_mw) || 0), 0);
	const odItems = STATES.map((state) => ({
		state,
		value: stateRows[state]?.od_at_min_frequency_mw
	})).filter((item) => Number(item.value) > 0);
	const udItems = STATES.map((state) => ({
		state,
		value: stateRows[state]?.ud_at_max_frequency_mw
	})).filter((item) => Number(item.value) > 0);
	const tableSx = {
		width: "100%",
		borderCollapse: "collapse",
		tableLayout: "fixed",
		"& th": {
			bgcolor: "#EAF2FF",
			color: "#004DA8",
			fontSize: 13,
			fontWeight: 900,
			p: 1.3,
			border: "1px solid #C9D9EE",
			textAlign: "center"
		},
		"& td": {
			color: "#0F172A",
			fontSize: 14,
			p: 1.3,
			border: "1px solid #D7E4F6",
			textAlign: "center",
			verticalAlign: "middle"
		},
		"& th, & td": {
			overflowWrap: "anywhere",
			wordBreak: "normal",
			whiteSpace: "normal",
			lineHeight: 1.35
		}
	};
	const defaultMajorOdText = `Freq. touched ${number(metrics.min_frequency_hz, 3)} Hz at ${metrics.min_frequency_time || "—"} Hrs, OD by states in ER: ${odItems.length ? odItems.map((item) => `${item.state} (${number(item.value, 0)} MW)`).join(", ") : "NIL"}`;
	const defaultMajorUdText = `Freq. touched ${number(metrics.max_frequency_hz, 3)} Hz at ${metrics.max_frequency_time || "—"} Hrs, UD by states in ER: ${udItems.length ? udItems.map((item) => `${item.state} (${number(item.value, 0)} MW)`).join(", ") : "NIL"}`;
	const openReportEditor = () => {
		const revivedDetails = thermal.revived_details || (thermal.units?.revived || []).map((item) => `${item.unit} (${number(item.capacity_mw, 0)} MW)`).join("\n");
		const outageDetails = thermal.outage_details || (thermal.units?.outage || []).map((item) => `${item.unit} (${number(item.capacity_mw, 0)} MW)${item.reason ? ` [${item.reason}]` : ""}`).join("\n");
		setEditDraft({
			demand_frequency: { ...metrics },
			frequency_distribution: { ...frequency },
			generation_outage_summary: { by_fuel: Object.fromEntries(["THERMAL", "HYDRO"].map((fuel) => [fuel, { ...generationOutage[fuel] }])) },
			thermal_availability: {
				revived_capacity_mw: thermal.revived_capacity_mw ?? "",
				outage_capacity_mw: thermal.outage_capacity_mw ?? "",
				net_capacity_change_mw: thermal.net_capacity_change_mw ?? "",
				revived_details: revivedDetails,
				outage_details: outageDetails
			},
			states: Object.fromEntries(STATES.map((state) => [state, { ...stateRows[state] || {} }])),
			major_od_text: report.major_od_text || defaultMajorOdText,
			major_ud_text: report.major_ud_text || defaultMajorUdText,
			important_events: report.important_events || "",
			signoff_regards: report.signoff_regards || "Regards",
			signoff_name: report.signoff_name || "Ashoke Kumar Basak, SIC ERLDC"
		});
		setEditOpen(true);
	};
	const saveReportEdit = async () => {
		setSavingEdit(true);
		try {
			const data = await API.saveDsoReport(reportType, reportDate, editDraft);
			setReport(data.report);
			setEvents(data.report?.important_events || "");
			setEditOpen(false);
			setMessage({
				type: "success",
				text: "All report section changes were saved."
			});
		} catch (error) {
			setMessage({
				type: "error",
				text: error.response?.data?.detail || error.message || "Unable to save report changes."
			});
		} finally {
			setSavingEdit(false);
		}
	};
	const setDraftSection = (section, key, value) => {
		setEditDraft((current) => ({
			...current,
			[section]: {
				...current[section],
				[key]: value
			}
		}));
	};
	const setDraftState = (state, key, value) => {
		setEditDraft((current) => ({
			...current,
			states: {
				...current.states,
				[state]: {
					...current.states[state],
					[key]: value
				}
			}
		}));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				width: "100%",
				px: {
					xs: 1.5,
					md: 2.5
				},
				py: 2,
				background: "#F5F8FC",
				minHeight: "calc(100vh - 76px)"
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					className: "dso-report-banner",
					sx: {
						px: {
							xs: 2,
							md: 2.4
						},
						py: 1.7,
						borderRadius: 2.5,
						color: "#fff",
						mb: 2
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center",
							gap: 1.5,
							flexWrap: "wrap"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									display: "inline-flex",
									px: 1.2,
									py: .35,
									mb: .7,
									border: "1px solid rgba(255,255,255,.45)",
									borderRadius: 99,
									bgcolor: "rgba(255,255,255,.12)",
									fontSize: 10,
									fontWeight: 900,
									letterSpacing: .4
								},
								children: "↗ DSO EVENING REPORT"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: {
										xs: 20,
										md: 23
									},
									lineHeight: 1.15,
									fontWeight: 900
								},
								children: "DSO Evening Report"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11,
									opacity: .9,
									mt: .35
								},
								children: "Important ER Grid information from 00:00 hrs through 17:00 hrs."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1,
							flexWrap: "wrap",
							useFlexGap: true,
							justifyContent: "flex-end",
							alignItems: "center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										textAlign: "right",
										mr: .5
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 9,
											fontWeight: 900,
											lineHeight: 1
										},
										children: "REPORT DATE"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 12,
											fontWeight: 900
										},
										children: reportDate.split("-").reverse().join("-")
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									disabled: !canWrite,
									onClick: () => setMasterOpen(true),
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { size: 16 }),
									variant: "contained",
									sx: {
										bgcolor: "#fff",
										color: "#0057B7",
										fontWeight: 900,
										"&:hover": { bgcolor: "#EAF3FF" }
									},
									children: "TTC/ATC Master"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									disabled: !canWrite || crmsLoading,
									onClick: fetchCrmsOutageData,
									startIcon: crmsLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
										size: 15,
										color: "inherit"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 16 }),
									variant: "contained",
									sx: {
										bgcolor: "#fff",
										color: "#0057B7",
										fontWeight: 900,
										"&:hover": { bgcolor: "#EAF3FF" }
									},
									children: crmsLoading ? "Fetching CRMS…" : "Fetch CRMS Outage"
								}),
								report && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									disabled: !canWrite,
									onClick: openReportEditor,
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 16 }),
									variant: "contained",
									sx: {
										bgcolor: "#fff",
										color: "#0057B7",
										fontWeight: 900,
										"&:hover": { bgcolor: "#EAF3FF" }
									},
									children: "Edit Report"
								}),
								report && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									href: API.dsoReportExcelUrl(reportType, reportDate),
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }),
									variant: "outlined",
									sx: {
										borderColor: "#fff",
										color: "#fff",
										fontWeight: 900
									},
									children: "Download Excel"
								}),
								report && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: downloadVisiblePdf,
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }),
									variant: "outlined",
									sx: {
										borderColor: "#fff",
										color: "#fff",
										fontWeight: 900
									},
									children: "Download PDF"
								}),
								report && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: downloadImage,
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }),
									variant: "outlined",
									sx: {
										borderColor: "#fff",
										color: "#fff",
										fontWeight: 900
									},
									children: "Download Image"
								}),
								report && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									disabled: !canWrite,
									onClick: deleteReport,
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 16 }),
									variant: "outlined",
									sx: {
										borderColor: "#FFD5D5",
										color: "#fff",
										fontWeight: 900
									},
									children: "Delete"
								})
							]
						})]
					})
				}),
				message.text && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
					severity: message.type || "info",
					sx: {
						mb: 2,
						borderRadius: 2.5
					},
					children: message.text
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					sx: { mb: 2 },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								mb: 1.5,
								display: "grid",
								gridTemplateColumns: {
									xs: "1fr",
									lg: "minmax(320px,1fr) auto auto"
								},
								gap: 1,
								alignItems: "start"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									disabled: !canWrite,
									label: "DSO reports shared-folder location",
									size: "small",
									value: sourcePath,
									onChange: (event) => setSourcePath(event.target.value),
									helperText: `${isEvening ? "Evening auto-sync: 17:30 hrs · expected SCHD_ACT_DDMMYYYY.xlsx" : "Morning auto-sync: 07:30 hrs · expected DSO_Morning_report_DDMMYYYY.xlsx"}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									disabled: !canWrite || configSaving,
									variant: "outlined",
									onClick: saveSyncConfig,
									sx: {
										minHeight: 40,
										fontWeight: 850
									},
									children: configSaving ? "Saving…" : "Save Location"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									disabled: !canWrite || syncLoading,
									variant: "contained",
									onClick: syncFromFolder,
									startIcon: syncLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
										size: 15,
										color: "inherit"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 16 }),
									sx: {
										minHeight: 40,
										bgcolor: "#08755B",
										fontWeight: 900
									},
									children: syncLoading ? "Syncing…" : "Sync Folder"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								display: "grid",
								gridTemplateColumns: {
									xs: "1fr",
									xl: "190px minmax(280px,1fr) minmax(220px,.6fr) auto"
								},
								gap: 1.5,
								alignItems: "center"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: "Report date",
									type: "date",
									value: reportDate,
									onChange: (event) => setReportDate(event.target.value),
									size: "small",
									InputLabelProps: { shrink: true }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									disabled: !canWrite,
									component: "label",
									variant: "outlined",
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 18 }),
									sx: {
										height: 40,
										justifyContent: "flex-start",
										textTransform: "none",
										fontWeight: 800,
										overflow: "hidden"
									},
									children: [file?.name || `Upload SCADA PC Template (${isEvening ? "00:00 to 16:59 hrs" : "report window"})`, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										hidden: true,
										type: "file",
										accept: ".xlsx,.xlsm",
										onChange: (event) => setFile(event.target.files?.[0] || null)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									disabled: !canWrite,
									label: "Name of SIC",
									value: sicName,
									onChange: (event) => setSicName(event.target.value),
									size: "small",
									helperText: "Automatically populated from login"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: process,
									disabled: loading || !canWrite,
									variant: "contained",
									startIcon: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
										size: 16,
										color: "inherit"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { size: 17 }),
									sx: {
										height: 40,
										bgcolor: "#0068D9",
										fontWeight: 900,
										px: 3
									},
									children: loading ? "Processing…" : "Process & Save"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							disabled: !canWrite,
							label: "Important Events (FTC / GD / GI / Load crash etc.)",
							value: events,
							onChange: (event) => setEvents(event.target.value),
							multiline: true,
							minRows: 2,
							fullWidth: true,
							sx: { mt: 1.5 }
						}),
						report?.input_summary && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								mt: 1,
								fontSize: 11,
								color: "#64748B"
							},
							children: [
								"Processed ",
								report.input_summary.processed_rows,
								" rows from “",
								report.input_summary.sheet,
								"”, ",
								report.input_summary.first_time,
								"–",
								report.input_summary.last_time,
								". Uploaded source rows are not stored."
							]
						})
					]
				}),
				!report ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						py: 6,
						textAlign: "center"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
							size: 34,
							color: "#7A96B8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								mt: 1,
								fontWeight: 900
							},
							children: "No processed report for this date"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#64748B",
								fontSize: 12
							},
							children: "Upload the SCADA workbook to prepare and save the report."
						})
					]
				}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					ref: reportRef,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							sx: { mb: 2 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									mb: 1.5,
									py: 1.1,
									px: 1.5,
									borderRadius: 2,
									color: "#fff",
									bgcolor: "#081F5C",
									textAlign: "center",
									fontSize: 17,
									fontWeight: 900
								},
								children: ["Important information update for ER Grid (since 00:00 hrs to 17:00 hrs) for ", reportDate.split("-").reverse().join("-")]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "grid",
									gridTemplateColumns: {
										xs: "1fr",
										lg: "1.35fr .75fr"
									},
									gap: 2
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: { overflowX: "auto" },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										component: "table",
										sx: {
											...tableSx,
											minWidth: {
												xs: 480,
												lg: 0
											}
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Value" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Time (Hrs)" })
										] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: {
														textAlign: "left",
														fontWeight: 900
													},
													children: "Max demand met (MW)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: number(metrics.max_demand_mw, 0) }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: metrics.max_demand_time })
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: {
														textAlign: "left",
														fontWeight: 900
													},
													children: "Min demand met (MW)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: number(metrics.min_demand_mw, 0) }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: metrics.min_demand_time })
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: {
														textAlign: "left",
														fontWeight: 900
													},
													children: "Max freq. (Hz)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: number(metrics.max_frequency_hz, 3) }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: metrics.max_frequency_time })
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													style: {
														textAlign: "left",
														fontWeight: 900
													},
													children: "Min freq. (Hz)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: number(metrics.min_frequency_hz, 3) }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: metrics.min_frequency_time })
											] })
										] })]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: { overflowX: "auto" },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										component: "table",
										sx: {
											...tableSx,
											minWidth: {
												xs: 280,
												lg: 0
											}
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Frequency" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "% of time" })] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: ">50.05" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: number(frequency.above_50_05_pct, 2) })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "within band" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: number(frequency.within_band_pct, 2) })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "<49.9" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: number(frequency.below_49_9_pct, 2) })] })
										] })]
									})
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								display: "grid",
								gridTemplateColumns: {
									xs: "1fr",
									xl: ".9fr 1.1fr"
								},
								gap: 2,
								mb: 2
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								sx: {
									p: 0,
									overflow: "hidden"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									alignItems: "center",
									justifyContent: "space-between",
									spacing: 1,
									sx: {
										px: 1.7,
										py: .7,
										color: "#006845",
										bgcolor: "#E9F8F0"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontWeight: 900,
											textDecoration: "underline"
										},
										children: "Thermal generation availability change from 00:00 hrs to 17:00 hrs"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										className: "dso-download-exclude",
										size: "small",
										variant: "outlined",
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 15 }),
										onClick: () => setUnitDetailsOpen("thermal"),
										sx: {
											whiteSpace: "nowrap",
											bgcolor: "#FFFFFF"
										},
										children: [
											"Unit details (",
											thermalUnitDetails.length,
											")"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										overflowX: "auto",
										p: 1.5
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										component: "table",
										sx: {
											...tableSx,
											minWidth: {
												xs: 560,
												xl: 0
											}
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Revived capacity (MW)" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Outage capacity (MW)" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Net Capacity addition (+)/ reduction (-) (MW)" })
										] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: number(thermal.revived_capacity_mw, 0) }) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: number(thermal.outage_capacity_mw, 0) }) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: number(thermal.net_capacity_change_mw, 0) }) })
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												style: { whiteSpace: "pre-wrap" },
												children: thermal.revived_details || ((thermal.units?.revived || []).length ? thermal.units.revived.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
													sx: { mb: .7 },
													children: [
														item.unit,
														" (",
														number(item.capacity_mw, 0),
														" ",
														"MW)"
													]
												}, `${item.unit}-${item.capacity_mw}`)) : "NIL")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												style: { whiteSpace: "pre-wrap" },
												children: thermal.outage_details || ((thermal.units?.outage || []).length ? thermal.units.outage.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
													sx: { mb: .7 },
													children: [
														item.unit,
														" (",
														number(item.capacity_mw, 0),
														" ",
														"MW)",
														item.reason ? ` [${item.reason}]` : ""
													]
												}, `${item.unit}-${item.capacity_mw}`)) : "NIL")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {})
										] })] })]
									})
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								sx: {
									p: 0,
									overflow: "hidden"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										px: 1.7,
										py: 1.2,
										color: "#081F5C",
										bgcolor: "#EAF2FF",
										textAlign: "center",
										fontWeight: 900
									},
									children: "TTC/ATC Limit (+ve Import, -ve Export)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										overflowX: "auto",
										p: 1.5
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										component: "table",
										sx: {
											...tableSx,
											minWidth: {
												xs: 720,
												xl: 0
											}
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "STATE" }), STATES.map((state) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: state }, state))] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: [
											["TTC LIMIT", (row) => row.ttc_limit_mw === null || row.ttc_limit_mw === void 0 ? "—" : `${number(row.ttc_limit_mw, 0)} (0-24 Hrs.)`],
											["ATC LIMIT", (row) => row.atc_limit_mw === null || row.atc_limit_mw === void 0 ? "—" : `${number(row.atc_limit_mw, 0)} (0-24 Hrs.)`],
											["MAX SCHEDULE", (row) => row.max_schedule_mw === null || row.max_schedule_mw === void 0 ? "—" : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
												number(row.max_schedule_mw, 0),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
													"(",
													row.max_schedule_time,
													")"
												] })
											] })],
											["MAX ACTUAL", (row) => row.max_actual_mw === null || row.max_actual_mw === void 0 ? "—" : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
												number(row.max_actual_mw, 0),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
													"(",
													row.max_actual_time,
													")"
												] })
											] })],
											["VIOLATION", (row) => row.atc_violation_mw === null || row.atc_violation_mw === void 0 ? "NIL" : `${number(row.atc_violation_mw, 0)} MW`]
										].map(([label, render]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: { fontWeight: 900 },
											children: label
										}), STATES.map((state) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: render(stateRows[state] || {}) }, state))] }, label)) })]
									})
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								display: "grid",
								gridTemplateColumns: {
									xs: "1fr",
									xl: "1.12fr .88fr"
								},
								gap: 2,
								mb: 2
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								sx: {
									p: 0,
									overflow: "hidden"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										alignItems: "center",
										justifyContent: "space-between",
										spacing: 1,
										sx: {
											px: 1.7,
											py: .7,
											color: "#7C4A03",
											bgcolor: "#FFF7DB"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: { fontWeight: 900 },
											children: "Current generation under planned & forced outage (MW)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											className: "dso-download-exclude",
											size: "small",
											variant: "outlined",
											startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 15 }),
											onClick: () => setUnitDetailsOpen("current"),
											sx: {
												whiteSpace: "nowrap",
												bgcolor: "#FFFFFF"
											},
											children: [
												"Unit details (",
												currentOutageUnitDetails.length,
												")"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										className: "dso-download-exclude",
										sx: {
											px: 1.7,
											pt: .8,
											color: generationOutageMeta.error ? "#B91C1C" : "#64748B",
											fontSize: 11.5
										},
										children: [
											"Source:",
											" ",
											generationOutageMeta.source_name || "CRMS GenOutagesHistoryData",
											generationOutageMeta.error ? ` · Fetch failed: ${String(generationOutageMeta.error).slice(0, 140)}` : ` · ${generationOutageMeta.row_count || 0} outage records`
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											overflowX: "auto",
											p: 1.5
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											component: "table",
											sx: {
												...tableSx,
												minWidth: 520
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Fuel" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Planned outage (MW)" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Forced outage (MW)" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Total under outage (MW)" })
											] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: ["THERMAL", "HYDRO"].map((fuel) => {
												const item = generationOutage[fuel] || {};
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: { fontWeight: 900 },
														children: fuel
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [number(item.planned_mw, 0), item.planned_units ? ` (${item.planned_units} units)` : ""] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [number(item.forced_mw, 0), item.forced_units ? ` (${item.forced_units} units)` : ""] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														style: { fontWeight: 900 },
														children: [number(item.total_mw, 0), item.total_units ? ` (${item.total_units} units)` : ""]
													})
												] }, fuel);
											}) })]
										})
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								sx: {
									p: 0,
									overflow: "hidden"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										px: 1.7,
										py: 1.1,
										color: "#006845",
										bgcolor: "#E9F8F0",
										fontWeight: 900,
										textDecoration: "underline"
									},
									children: "Major OD/UD by states/generators:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										p: 1.7,
										fontSize: 13,
										lineHeight: 1.8
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: report.major_od_text || defaultMajorOdText }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: report.major_ud_text || defaultMajorUdText })]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							sx: {
								p: 0,
								mb: 2,
								overflow: "hidden"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									px: 1.7,
									py: 1.1,
									color: "#006845",
									bgcolor: "#E9F8F0",
									fontWeight: 900,
									textDecoration: "underline"
								},
								children: "Important Events (FTC/GD/GI/Load crash etc.):"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									p: 1.7,
									minHeight: 70,
									whiteSpace: "pre-wrap",
									fontSize: 13
								},
								children: report.important_events || "NIL"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								px: 1,
								pb: 1
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 12,
									fontWeight: 900
								},
								children: report.signoff_regards || "Regards"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: { fontSize: 13 },
								children: report.signoff_name || "Ashoke Kumar Basak, SIC ERLDC"
							})]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: overwriteOpen,
			onClose: () => !loading && setOverwriteOpen(false),
			maxWidth: "sm",
			fullWidth: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					sx: { fontWeight: 900 },
					children: "Overwrite saved report?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, { children: [
						"A report is already saved for",
						" ",
						reportDate.split("-").reverse().join("-"),
						". The new workbook will replace the older processed report."
					] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => setOverwriteOpen(false),
					disabled: loading,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => executeProcess(true),
					disabled: loading,
					variant: "contained",
					color: "warning",
					children: loading ? "Overwriting…" : "Overwrite Report"
				})] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: masterOpen,
			onClose: () => setMasterOpen(false),
			maxWidth: "md",
			fullWidth: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					sx: { fontWeight: 900 },
					children: "TTC / ATC Limit Master (+ve Import, -ve Export)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							display: "grid",
							gridTemplateColumns: {
								xs: "1fr",
								sm: "repeat(2,1fr)"
							},
							gap: 1.5,
							pt: .5
						},
						children: STATES.map((state) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							sx: { p: 1.5 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontWeight: 900,
									color: "#0057B7",
									mb: 1
								},
								children: state
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
								direction: "row",
								spacing: 1,
								children: ["ttc", "atc"].map((kind) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: `${kind.toUpperCase()} Limit (MW)`,
									type: "number",
									size: "small",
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
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => setMasterOpen(false),
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: saveMaster,
					variant: "contained",
					startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 16 }),
					children: "Save Master"
				})] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: editOpen,
			onClose: () => !savingEdit && setEditOpen(false),
			maxWidth: "xl",
			fullWidth: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						fontWeight: 900,
						color: "#081F5C"
					},
					children: ["Edit DSO Report — ", reportDate.split("-").reverse().join("-")]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					sx: { bgcolor: "#F5F8FC" },
					children: editDraft && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 2,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										mb: 1.5,
										fontWeight: 900,
										color: "#0057B7"
									},
									children: "1. Demand and Frequency Summary"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										display: "grid",
										gridTemplateColumns: {
											xs: "1fr",
											md: "repeat(4,1fr)"
										},
										gap: 1.3
									},
									children: [
										[
											"Maximum demand (MW)",
											"max_demand_mw",
											"number"
										],
										[
											"Maximum demand time",
											"max_demand_time",
											"time"
										],
										[
											"Minimum demand (MW)",
											"min_demand_mw",
											"number"
										],
										[
											"Minimum demand time",
											"min_demand_time",
											"time"
										],
										[
											"Maximum frequency (Hz)",
											"max_frequency_hz",
											"number"
										],
										[
											"Maximum frequency time",
											"max_frequency_time",
											"time"
										],
										[
											"Minimum frequency (Hz)",
											"min_frequency_hz",
											"number"
										],
										[
											"Minimum frequency time",
											"min_frequency_time",
											"time"
										]
									].map(([label, key, type]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label,
										type,
										size: "small",
										value: editDraft.demand_frequency?.[key] ?? "",
										onChange: (event) => setDraftSection("demand_frequency", key, event.target.value),
										InputLabelProps: { shrink: true },
										inputProps: type === "number" ? { step: "any" } : void 0
									}, key))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										display: "grid",
										gridTemplateColumns: {
											xs: "1fr",
											md: "repeat(3,1fr)"
										},
										gap: 1.3,
										mt: 1.3
									},
									children: [
										["Frequency > 50.05 (% of time)", "above_50_05_pct"],
										["Frequency within band (% of time)", "within_band_pct"],
										["Frequency < 49.9 (% of time)", "below_49_9_pct"]
									].map(([label, key]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label,
										type: "number",
										size: "small",
										value: editDraft.frequency_distribution?.[key] ?? "",
										onChange: (event) => setDraftSection("frequency_distribution", key, event.target.value),
										inputProps: { step: "any" }
									}, key))
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										mb: 1.5,
										fontWeight: 900,
										color: "#0057B7"
									},
									children: "2. Thermal Generation Availability"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										display: "grid",
										gridTemplateColumns: {
											xs: "1fr",
											md: "repeat(3,1fr)"
										},
										gap: 1.3
									},
									children: [
										["Revived capacity (MW)", "revived_capacity_mw"],
										["Outage capacity (MW)", "outage_capacity_mw"],
										["Net capacity change (MW)", "net_capacity_change_mw"]
									].map(([label, key]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label,
										type: "number",
										size: "small",
										value: editDraft.thermal_availability?.[key] ?? "",
										onChange: (event) => setDraftSection("thermal_availability", key, event.target.value),
										inputProps: { step: "any" }
									}, key))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										display: "grid",
										gridTemplateColumns: {
											xs: "1fr",
											md: "1fr 1fr"
										},
										gap: 1.3,
										mt: 1.3
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Revived unit details",
										multiline: true,
										minRows: 4,
										value: editDraft.thermal_availability?.revived_details || "",
										onChange: (event) => setDraftSection("thermal_availability", "revived_details", event.target.value)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Outage unit details and reasons",
										multiline: true,
										minRows: 4,
										value: editDraft.thermal_availability?.outage_details || "",
										onChange: (event) => setDraftSection("thermal_availability", "outage_details", event.target.value)
									})]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										mb: 1.5,
										fontWeight: 900,
										color: "#0057B7"
									},
									children: "Current generation under planned & forced outage"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: { mb: 1.5 },
									variant: "body2",
									children: "Edit capacity and unit counts below. Totals are calculated automatically; unit details remain available separately."
								}),
								["THERMAL", "HYDRO"].map((fuel) => {
									const item = editDraft.generation_outage_summary.by_fuel[fuel];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: { mb: 2 },
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													mb: 1,
													fontWeight: 800
												},
												children: fuel
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
												sx: {
													display: "grid",
													gridTemplateColumns: {
														xs: "1fr",
														md: "repeat(4,1fr)"
													},
													gap: 1.3
												},
												children: [
													["Planned outage (MW)", "planned_mw"],
													["Planned units", "planned_units"],
													["Forced outage (MW)", "forced_mw"],
													["Forced units", "forced_units"]
												].map(([label, key]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
													label,
													type: "number",
													size: "small",
													value: item[key] ?? 0,
													inputProps: {
														min: 0,
														step: key.endsWith("units") ? 1 : "any",
														"aria-label": `${fuel} ${label}`
													},
													onChange: (event) => {
														const value = event.target.value;
														setEditDraft((current) => ({
															...current,
															generation_outage_summary: { by_fuel: {
																...current.generation_outage_summary.by_fuel,
																[fuel]: {
																	...current.generation_outage_summary.by_fuel[fuel],
																	[key]: value
																}
															} }
														}));
													}
												}, key))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												sx: { mt: 1 },
												variant: "body2",
												children: [
													"Total under outage: ",
													number(Number(item.planned_mw || 0) + Number(item.forced_mw || 0), 0),
													" MW (",
													Number(item.planned_units || 0) + Number(item.forced_units || 0),
													" units)"
												]
											})
										]
									}, fuel);
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									mb: 1.5,
									fontWeight: 900,
									color: "#0057B7"
								},
								children: "3. State TTC/ATC, Schedule, Actual and OD/UD"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									display: "grid",
									gridTemplateColumns: {
										xs: "1fr",
										lg: "1fr 1fr"
									},
									gap: 1.5
								},
								children: STATES.map((state) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										p: 1.5,
										border: "1px solid #CFE0F6",
										borderRadius: 2.5,
										bgcolor: "#FAFCFF"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											mb: 1.2,
											fontWeight: 900,
											color: "#006845"
										},
										children: state
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											display: "grid",
											gridTemplateColumns: {
												xs: "1fr",
												sm: "1fr 1fr"
											},
											gap: 1
										},
										children: [
											[
												"TTC limit (MW)",
												"ttc_limit_mw",
												"number"
											],
											[
												"ATC limit (MW)",
												"atc_limit_mw",
												"number"
											],
											[
												"Maximum schedule (MW)",
												"max_schedule_mw",
												"number"
											],
											[
												"Maximum schedule time",
												"max_schedule_time",
												"time"
											],
											[
												"Maximum actual (MW)",
												"max_actual_mw",
												"number"
											],
											[
												"Maximum actual time",
												"max_actual_time",
												"time"
											],
											[
												"ATC violation (MW)",
												"atc_violation_mw",
												"number"
											],
											[
												"OD at minimum frequency (MW)",
												"od_at_min_frequency_mw",
												"number"
											],
											[
												"UD at maximum frequency (MW)",
												"ud_at_max_frequency_mw",
												"number"
											]
										].map(([label, key, type]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											label,
											type,
											size: "small",
											value: editDraft.states?.[state]?.[key] ?? "",
											onChange: (event) => setDraftState(state, key, event.target.value),
											InputLabelProps: { shrink: true },
											inputProps: type === "number" ? { step: "any" } : void 0
										}, key))
									})]
								}, state))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									mb: 1.5,
									fontWeight: 900,
									color: "#0057B7"
								},
								children: "4. Major OD/UD"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								spacing: 1.3,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: "OD statement",
									multiline: true,
									minRows: 2,
									value: editDraft.major_od_text || "",
									onChange: (event) => setEditDraft((current) => ({
										...current,
										major_od_text: event.target.value
									}))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: "UD statement",
									multiline: true,
									minRows: 2,
									value: editDraft.major_ud_text || "",
									onChange: (event) => setEditDraft((current) => ({
										...current,
										major_ud_text: event.target.value
									}))
								})]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										mb: 1.5,
										fontWeight: 900,
										color: "#0057B7"
									},
									children: "5. Important Events and Sign-off"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: "Important Events (FTC/GD/GI/Load crash etc.)",
									multiline: true,
									minRows: 3,
									fullWidth: true,
									value: editDraft.important_events || "",
									onChange: (event) => setEditDraft((current) => ({
										...current,
										important_events: event.target.value
									}))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										display: "grid",
										gridTemplateColumns: {
											xs: "1fr",
											md: "1fr 2fr"
										},
										gap: 1.3,
										mt: 1.3
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Regards / closing text",
										value: editDraft.signoff_regards || "",
										onChange: (event) => setEditDraft((current) => ({
											...current,
											signoff_regards: event.target.value
										}))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Name of SIC and designation",
										value: editDraft.signoff_name || "",
										onChange: (event) => setEditDraft((current) => ({
											...current,
											signoff_name: event.target.value
										}))
									})]
								})
							] })
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
					sx: {
						px: 3,
						py: 1.5
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setEditOpen(false),
						disabled: savingEdit,
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: saveReportEdit,
						disabled: savingEdit,
						variant: "contained",
						startIcon: savingEdit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
							size: 16,
							color: "inherit"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 16 }),
						children: savingEdit ? "Saving…" : "Save All Sections"
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: Boolean(unitDetailsOpen),
			onClose: () => setUnitDetailsOpen(""),
			fullWidth: true,
			maxWidth: "xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					sx: { fontWeight: 900 },
					children: unitDetailsOpen === "thermal" ? "Thermal availability change · unit cross-check" : "Current planned & forced outage · unit cross-check"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					children: unitDetailsOpen === "thermal" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
						severity: "info",
						sx: { mb: 1.5 },
						children: [
							"Summary: revived ",
							number(thermal.revived_capacity_mw, 0),
							" MW, outage ",
							number(thermal.outage_capacity_mw, 0),
							" MW. Detail-row check: revived ",
							number(thermalDetailTotals.revived, 0),
							" MW, outage ",
							number(thermalDetailTotals.outage, 0),
							" MW. Duplicate unit events are counted once."
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							overflow: "auto",
							maxHeight: "65vh"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							component: "table",
							sx: {
								...tableSx,
								minWidth: 1050
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Event" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Generating station / unit" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Fuel" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Capacity (MW)" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Event date & time" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Outage type" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Reason" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Master match" })
							] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [thermalUnitDetails.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: item.event }) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									style: { textAlign: "left" },
									children: [item.station ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: item.station }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {})] }) : null, item.unit || "Unnamed unit"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: item.fuel || "Thermal" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: number(item.capacity_mw, 0) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: [item.event_date, item.event_time].filter(Boolean).join(" · ") || "—" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: item.outage_type || "—" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: { textAlign: "left" },
									children: item.reason || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: item.mapped === false ? "Unmapped" : "Matched" })
							] }, `${item.event}-${item.unit}-${index}`)), !thermalUnitDetails.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 8,
								children: "No stored unit-level details. Reprocess this report to populate the cross-check rows."
							}) })] })]
						})
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
							severity: generationOutageMeta.error ? "error" : "info",
							sx: { mb: 1.5 },
							children: [
								"Source rows: ",
								generationOutageMeta.row_count || 0,
								" · Included in totals: ",
								generationOutageMeta.included_row_count ?? currentOutageUnitDetails.length,
								" · Excluded: ",
								excludedOutageUnitDetails.length,
								" · Detail-row capacity check: ",
								number(currentOutageDetailTotal, 0),
								" MW. The rows below are the exact unit records used for the summary."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								overflow: "auto",
								maxHeight: "55vh"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								component: "table",
								sx: {
									...tableSx,
									minWidth: 1150
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Fuel" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Outage" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Generating station / unit" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Capacity (MW)" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Outage date & time" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Expected revival" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Reason" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Master match" })
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [currentOutageUnitDetails.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: item.fuel || "—" }) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: item.outage_type || "—" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										style: { textAlign: "left" },
										children: [item.station ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: item.station }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {})] }) : null, item.unit || "Unnamed unit"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: number(item.capacity_mw, 0) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: [item.outage_date, item.outage_time].filter(Boolean).join(" · ") || "—" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: item.expected_revival || "—" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										style: { textAlign: "left" },
										children: item.reason || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: item.mapped ? "Matched" : "Unmapped" })
								] }, `${item.fuel}-${item.outage_type}-${item.unit}-${index}`)), !currentOutageUnitDetails.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: 8,
									children: "No stored unit-level details. Use “Fetch CRMS Outage” to refresh this report."
								}) })] })]
							})
						}),
						!!excludedOutageUnitDetails.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: { mt: 2 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									mb: 1,
									fontWeight: 900,
									color: "#B45309"
								},
								children: [
									"Excluded source rows requiring cross-check (",
									excludedOutageUnitDetails.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									overflow: "auto",
									maxHeight: 240
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									component: "table",
									sx: {
										...tableSx,
										minWidth: 850
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Unit" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Raw fuel" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Raw outage type" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Capacity (MW)" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Why excluded" })
									] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: excludedOutageUnitDetails.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: { textAlign: "left" },
											children: item.unit
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: item.fuel }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: item.outage_type || "—" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: number(item.capacity_mw, 0) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: {
												textAlign: "left",
												color: "#B45309",
												fontWeight: 800
											},
											children: item.exclusion_reason
										})
									] }, `${item.unit}-${index}`)) })]
								})
							})]
						})
					] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogActions, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => setUnitDetailsOpen(""),
					children: "Close"
				}) })
			]
		})
	] });
}
export { DSOReportPreparation as default };
