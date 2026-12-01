import { Jn as __toESM, Jt as Paper, St as Box, Un as require_react, Ut as IconButton, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, ft as DialogTitle, g as RefreshCw, ht as Dialog, mt as DialogActions, n as AppShell, pt as DialogContent, s as useAuth, w as FileSpreadsheet, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as require_html2canvas } from "./html2canvas-CHH1jSBd.js";
import { t as E } from "./jspdf.es.min-CODO_G4G.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as Eye } from "./eye-Dnn-c-H6.js";
import { t as Pencil } from "./pencil-nnv66wfG.js";
import { t as Plus } from "./plus-76vJzxh6.js";
import { t as Save } from "./save-MLaMCxoA.js";
import { t as Trash2 } from "./trash-2-woUC0FPC.js";
import { t as Upload } from "./upload-BQ0L8iRZ.js";
import { t as API } from "./api-vfkz3Qb2.js";
// src/pages/DSOMorningReport.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_html2canvas = /* @__PURE__ */ __toESM(require_html2canvas(), 1);
var import_jsx_runtime = require_jsx_runtime();
var previousDay = () => {
	const value = /* @__PURE__ */ new Date();
	value.setDate(value.getDate() - 1);
	value.setMinutes(value.getMinutes() - value.getTimezoneOffset());
	return value.toISOString().slice(0, 10);
};
var displayDate = (value) => value ? value.split("-").reverse().join("-") : "—";
var show = (value, digits = 2) => value === null || value === void 0 || value === "" ? "—" : Number(value).toLocaleString("en-IN", {
	maximumFractionDigits: digits,
	minimumFractionDigits: digits
});
var METRICS = [
	[
		"Max demand met",
		"max_demand",
		"max_demand_mw",
		"max_demand_time",
		"MW"
	],
	[
		"Min demand met",
		"min_demand",
		"min_demand_mw",
		"min_demand_time",
		"MW"
	],
	[
		"Max frequency",
		"max_frequency",
		"max_frequency_hz",
		"max_frequency_time",
		"Hz"
	],
	[
		"Min frequency",
		"min_frequency",
		"min_frequency_hz",
		"min_frequency_time",
		"Hz"
	]
];
var GENERATION = [
	["All India Demand Max", "india_demand"],
	["All India Demand Min", "india_demand_min"],
	["Solar Generation Max", "solar"],
	["Wind Generation Max", "wind"],
	["Gas Generation Max", "gas"],
	["Thermal Generation Max", "thermal"],
	["Hydro Generation Max", "hydro"]
];
var EXCHANGES = [
	"BHUTAN",
	"NEPAL ISTS",
	"BANGLADESH",
	"NEPAL BIHAR"
];
function Card({ title, action, children, sx = {} }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			border: "1px solid #CFE0F6",
			borderRadius: 3,
			overflow: "hidden",
			bgcolor: "#fff",
			...sx
		},
		children: [title && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
			direction: "row",
			alignItems: "center",
			justifyContent: "space-between",
			sx: {
				px: 2,
				py: .8,
				minHeight: 43,
				bgcolor: "#EAF2FF"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					color: "#004DA8",
					fontWeight: 900
				},
				children: title
			}), action && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				"data-html2canvas-ignore": "true",
				children: action
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			sx: { p: 2 },
			children
		})]
	});
}
var tableSx = {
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
		textAlign: "center"
	},
	"& th, & td": {
		overflowWrap: "anywhere",
		wordBreak: "normal",
		whiteSpace: "normal",
		lineHeight: 1.35
	},
	"& td:first-of-type": {
		textAlign: "left",
		fontWeight: 800
	}
};
function DSOMorningReport() {
	const { user } = useAuth();
	const canWrite = Boolean(user?.permissions?.dso_morning_report?.write);
	const defaultSicName = [user?.name, user?.designation].filter(Boolean).join(", ");
	const reportRef = (0, import_react.useRef)(null);
	const [reportDate, setReportDate] = (0, import_react.useState)(previousDay());
	const [file, setFile] = (0, import_react.useState)(null);
	const [events, setEvents] = (0, import_react.useState)("");
	const [sicName, setSicName] = (0, import_react.useState)(defaultSicName);
	const [report, setReport] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [crmsLoading, setCrmsLoading] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)({
		type: "",
		text: ""
	});
	const [editOpen, setEditOpen] = (0, import_react.useState)(false);
	const [overwriteOpen, setOverwriteOpen] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)(null);
	const [sourcePath, setSourcePath] = (0, import_react.useState)("W:\\ScadaData\\DSO_reports");
	const [syncLoading, setSyncLoading] = (0, import_react.useState)(false);
	const [configSaving, setConfigSaving] = (0, import_react.useState)(false);
	const [outageOpen, setOutageOpen] = (0, import_react.useState)(false);
	const [outageEditing, setOutageEditing] = (0, import_react.useState)(false);
	const [outageSaving, setOutageSaving] = (0, import_react.useState)(false);
	const [outageDraft, setOutageDraft] = (0, import_react.useState)([]);
	const [outageFuelFilter, setOutageFuelFilter] = (0, import_react.useState)("ALL");
	const [outageTypeFilter, setOutageTypeFilter] = (0, import_react.useState)("ALL");
	const [outageSummaryOpen, setOutageSummaryOpen] = (0, import_react.useState)(false);
	const [outageSummaryDraft, setOutageSummaryDraft] = (0, import_react.useState)({
		THERMAL: {
			planned_mw: 0,
			forced_mw: 0,
			total_mw: 0
		},
		HYDRO: {
			planned_mw: 0,
			forced_mw: 0,
			total_mw: 0
		}
	});
	const [outageSummarySaving, setOutageSummarySaving] = (0, import_react.useState)(false);
	const load = async () => {
		try {
			const [data, syncConfig] = await Promise.all([API.getDsoReport("morning", reportDate), API.getDsoSyncConfig()]);
			setReport(data.report || null);
			if (syncConfig?.source_path) setSourcePath(syncConfig.source_path);
			setEvents(data.report?.important_events || "");
			setSicName(data.report?.signoff_name || defaultSicName);
			setMessage({
				type: "",
				text: ""
			});
		} catch (error) {
			setMessage({
				type: "error",
				text: error.response?.data?.detail || error.message
			});
		}
	};
	(0, import_react.useEffect)(() => {
		load();
	}, [reportDate]);
	(0, import_react.useEffect)(() => {
		if (!sicName && defaultSicName) setSicName(defaultSicName);
	}, [defaultSicName, sicName]);
	const executeProcess = async (overwrite = false) => {
		if (!file) {
			setMessage({
				type: "warning",
				text: "Select the SCADA workbook first."
			});
			return;
		}
		setLoading(true);
		try {
			const data = await API.processDsoReport({
				reportType: "morning",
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
				text: "DSO Morning report processed and saved."
			});
		} catch (error) {
			setMessage({
				type: "error",
				text: error.response?.data?.detail || error.message || "Processing failed."
			});
		} finally {
			setLoading(false);
		}
	};
	const process = () => {
		if (!file) {
			setMessage({
				type: "warning",
				text: "Select the SCADA workbook first."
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
		try {
			const data = await API.syncDsoReport({
				reportType: "morning",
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
		try {
			const data = await API.fetchDsoCrmsOutageData("morning", reportDate);
			if (data.report) setReport(data.report);
			setMessage({
				type: "success",
				text: `CRMS current generating-unit outages refreshed (${data.summary?.row_count || 0} rows).`
			});
		} catch (error) {
			setMessage({
				type: "error",
				text: error.response?.data?.detail || error.message || "CRMS outage refresh failed."
			});
		} finally {
			setCrmsLoading(false);
		}
	};
	const deleteReport = async () => {
		if (!window.confirm(`Delete the saved DSO Morning report for ${displayDate(reportDate)}?`)) return;
		try {
			await API.deleteDsoReport("morning", reportDate);
			setReport(null);
			setFile(null);
			setMessage({
				type: "success",
				text: "Saved Morning report deleted."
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
			useCORS: true
		});
		const link = document.createElement("a");
		link.href = canvas.toDataURL("image/png");
		link.download = `DSO_Morning_${reportDate}.png`;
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
				useCORS: true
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
			pdf.save(`DSO_Morning_${reportDate}.pdf`);
		} catch (error) {
			setMessage({
				type: "error",
				text: error.message || "Unable to generate the visible-page PDF."
			});
		}
	};
	const results = report?.morning_results || {};
	const night = results.night_shift || {};
	const psp = results.yesterday_psp || {};
	const yesterday = psp.demand_frequency || {};
	const frequency = psp.frequency_distribution || {};
	const generation = results.generation || {};
	const hvdc = results.hvdc || {};
	const exchanges = psp.international_exchange || {};
	const outageByFuel = report?.generation_outage_summary?.by_fuel || {};
	const change = (path, value) => {
		setDraft((current) => {
			const next = structuredClone(current);
			let target = next;
			path.slice(0, -1).forEach((key) => {
				if (!target[key]) target[key] = {};
				target = target[key];
			});
			target[path[path.length - 1]] = value;
			return next;
		});
	};
	const openEditor = () => {
		setDraft({
			morning_results: structuredClone(results),
			important_events: report.important_events || "",
			signoff_regards: report.signoff_regards || "Regards",
			signoff_name: report.signoff_name || "Ashoke Kumar Basak, SIC ERLDC",
			generation_outage_summary: structuredClone(report.generation_outage_summary || {})
		});
		setEditOpen(true);
	};
	const openOutageSummaryEdit = () => {
		const byFuel = report?.generation_outage_summary?.by_fuel || {};
		setOutageSummaryDraft({
			THERMAL: {
				planned_mw: byFuel.THERMAL?.planned_mw ?? 0,
				forced_mw: byFuel.THERMAL?.forced_mw ?? 0,
				total_mw: byFuel.THERMAL?.total_mw ?? (byFuel.THERMAL?.planned_mw ?? 0) + (byFuel.THERMAL?.forced_mw ?? 0)
			},
			HYDRO: {
				planned_mw: byFuel.HYDRO?.planned_mw ?? 0,
				forced_mw: byFuel.HYDRO?.forced_mw ?? 0,
				total_mw: byFuel.HYDRO?.total_mw ?? (byFuel.HYDRO?.planned_mw ?? 0) + (byFuel.HYDRO?.forced_mw ?? 0)
			}
		});
		setOutageSummaryOpen(true);
	};
	const changeOutageSummaryField = (fuel, field, value) => {
		const val = value === "" ? "" : parseFloat(value) || 0;
		setOutageSummaryDraft((prev) => {
			const fuelData = {
				...prev[fuel],
				[field]: val
			};
			const planned = Number(field === "planned_mw" ? val : fuelData.planned_mw) || 0;
			const forced = Number(field === "forced_mw" ? val : fuelData.forced_mw) || 0;
			fuelData.total_mw = Math.round((planned + forced) * 1e3) / 1e3;
			return {
				...prev,
				[fuel]: fuelData
			};
		});
	};
	const saveOutageSummary = async () => {
		setOutageSummarySaving(true);
		try {
			const sanitized = {
				THERMAL: {
					planned_mw: Number(outageSummaryDraft.THERMAL.planned_mw) || 0,
					forced_mw: Number(outageSummaryDraft.THERMAL.forced_mw) || 0,
					total_mw: Math.round(((Number(outageSummaryDraft.THERMAL.planned_mw) || 0) + (Number(outageSummaryDraft.THERMAL.forced_mw) || 0)) * 1e3) / 1e3
				},
				HYDRO: {
					planned_mw: Number(outageSummaryDraft.HYDRO.planned_mw) || 0,
					forced_mw: Number(outageSummaryDraft.HYDRO.forced_mw) || 0,
					total_mw: Math.round(((Number(outageSummaryDraft.HYDRO.planned_mw) || 0) + (Number(outageSummaryDraft.HYDRO.forced_mw) || 0)) * 1e3) / 1e3
				}
			};
			const payload = {
				morning_results: report.morning_results,
				important_events: report.important_events || "",
				signoff_regards: report.signoff_regards || "Regards",
				signoff_name: report.signoff_name || "",
				generation_outage_summary: {
					...report.generation_outage_summary || {},
					by_fuel: sanitized
				}
			};
			const data = await API.saveDsoReport("morning", reportDate, payload);
			setReport(data.report);
			setOutageSummaryOpen(false);
			setMessage({
				type: "success",
				text: "Generation outage data updated successfully. Revised data is now active for Download (Excel, PDF, Image)."
			});
		} catch (error) {
			setMessage({
				type: "error",
				text: error.response?.data?.detail || error.message || "Failed to save generation outages."
			});
		} finally {
			setOutageSummarySaving(false);
		}
	};
	const save = async () => {
		try {
			const data = await API.saveDsoReport("morning", reportDate, draft);
			setReport(data.report);
			setEvents(data.report.important_events || "");
			setEditOpen(false);
			setMessage({
				type: "success",
				text: "All morning report section changes were saved."
			});
		} catch (error) {
			setMessage({
				type: "error",
				text: error.response?.data?.detail || error.message
			});
		}
	};
	const openOutageUnits = (fuel = "ALL", outageType = "ALL") => {
		setOutageDraft(structuredClone(report?.generation_outage_summary?.units || []));
		setOutageFuelFilter(fuel);
		setOutageTypeFilter(outageType);
		setOutageEditing(false);
		setOutageOpen(true);
	};
	const changeOutageUnit = (index, field, value) => {
		setOutageDraft((current) => current.map((item, itemIndex) => itemIndex === index ? {
			...item,
			[field]: value
		} : item));
	};
	const addOutageUnit = () => {
		setOutageDraft((current) => [...current, {
			unit: "",
			station: "",
			fuel: outageFuelFilter === "ALL" ? "THERMAL" : outageFuelFilter,
			outage_type: outageTypeFilter === "ALL" ? "Planned" : outageTypeFilter,
			capacity_mw: 0,
			reason: "",
			expected_revival: "",
			mapped: true,
			manual: true
		}]);
	};
	const saveOutageUnits = async () => {
		setOutageSaving(true);
		try {
			const data = await API.saveDsoReport("morning", reportDate, {
				morning_results: report.morning_results,
				important_events: report.important_events || "",
				signoff_regards: report.signoff_regards || "Regards",
				signoff_name: report.signoff_name || "",
				generation_outage_summary: {
					...report.generation_outage_summary || {},
					units: outageDraft
				}
			});
			setReport(data.report);
			setOutageDraft(structuredClone(data.report?.generation_outage_summary?.units || []));
			setOutageEditing(false);
			setMessage({
				type: "success",
				text: "Generator outage list and recalculated totals were saved."
			});
		} catch (error) {
			setMessage({
				type: "error",
				text: error.response?.data?.detail || error.message || "Generator outage changes could not be saved."
			});
		} finally {
			setOutageSaving(false);
		}
	};
	const visibleOutageUnits = outageDraft.map((item, index) => ({
		item,
		index
	})).filter(({ item }) => outageFuelFilter === "ALL" || item.fuel === outageFuelFilter).filter(({ item }) => outageTypeFilter === "ALL" || item.outage_type === outageTypeFilter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				width: "100%",
				minHeight: "calc(100vh - 76px)",
				bgcolor: "#F5F8FC",
				p: {
					xs: 1,
					md: 2
				}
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
						mb: 2,
						borderRadius: 2.5,
						color: "#fff"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							flexWrap: "wrap",
							gap: 1.5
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
								children: "↗ DSO MORNING REPORT"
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
								children: "DSO Morning Report"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11,
									opacity: .9,
									mt: .35
								},
								children: "Yesterday PSP database with SCADA coverage through today 06:59 hrs."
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
										children: displayDate(reportDate)
									})]
								}),
								report && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									disabled: !canWrite,
									onClick: openEditor,
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 16 }),
									variant: "contained",
									sx: {
										bgcolor: "#fff",
										color: "#0057B7",
										fontWeight: 900
									},
									children: "Edit Report"
								}),
								report && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									disabled: !canWrite || crmsLoading,
									onClick: fetchCrmsOutageData,
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 16 }),
									variant: "outlined",
									sx: {
										color: "#fff",
										borderColor: "#fff",
										fontWeight: 900
									},
									children: crmsLoading ? "Refreshing…" : "Refresh CRMS Outage"
								}),
								report && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									href: API.dsoReportExcelUrl("morning", reportDate),
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }),
									variant: "outlined",
									sx: {
										color: "#fff",
										borderColor: "#fff",
										fontWeight: 900
									},
									children: "Download Excel"
								}),
								report && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: downloadVisiblePdf,
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }),
									variant: "outlined",
									sx: {
										color: "#fff",
										borderColor: "#fff",
										fontWeight: 900
									},
									children: "Download PDF"
								}),
								report && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: downloadImage,
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }),
									variant: "outlined",
									sx: {
										color: "#fff",
										borderColor: "#fff",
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
										color: "#fff",
										borderColor: "#FFD5D5",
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
					sx: { mb: 2 },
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
									helperText: "Morning auto-sync: 07:30 hrs · expected DSO_Morning_report_DDMMYYYY.xlsx"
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
									xl: "210px minmax(300px,1fr) minmax(220px,.6fr) auto"
								},
								gap: 1.5
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: "Yesterday / PSP report date",
									type: "date",
									size: "small",
									value: reportDate,
									onChange: (event) => setReportDate(event.target.value),
									InputLabelProps: { shrink: true }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									disabled: !canWrite,
									component: "label",
									variant: "outlined",
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 17 }),
									sx: {
										justifyContent: "flex-start",
										textTransform: "none",
										fontWeight: 800
									},
									children: [file?.name || "Upload SCADA (yesterday 00:00 to today 06:59)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										hidden: true,
										type: "file",
										accept: ".xlsx,.xlsm",
										onChange: (event) => setFile(event.target.files?.[0] || null)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									disabled: !canWrite,
									label: "Name of SIC",
									size: "small",
									value: sicName,
									onChange: (event) => setSicName(event.target.value),
									helperText: "Automatically populated from login"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: process,
									disabled: loading || !canWrite,
									variant: "contained",
									startIcon: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
										size: 16,
										color: "inherit"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { size: 16 }),
									sx: {
										bgcolor: "#0068D9",
										fontWeight: 900
									},
									children: loading ? "Processing…" : "Process & Save"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							disabled: !canWrite,
							label: "Important Events (FTC / GD / GI / Load crash etc.)",
							fullWidth: true,
							multiline: true,
							minRows: 2,
							sx: { mt: 1.5 },
							value: events,
							onChange: (event) => setEvents(event.target.value)
						}),
						report?.input_summary && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								mt: 1,
								color: "#64748B",
								fontSize: 11
							},
							children: [
								"Row 3 skipped. Processed ",
								report.input_summary.processed_rows,
								" samples from ",
								report.input_summary.first_timestamp,
								" to ",
								report.input_summary.last_timestamp,
								". Raw uploaded rows are not stored."
							]
						})
					]
				}),
				report && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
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
								children: [
									"Grid Report (00:00 hrs of ",
									displayDate(reportDate),
									" to 07:00 hrs of ",
									displayDate(results.today_date),
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: { overflowX: "auto" },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									component: "table",
									sx: {
										...tableSx,
										minWidth: {
											xs: 760,
											lg: 0
										}
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Parameter" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Night Shift Value (00:00–07:00 hrs)" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Time" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "During Yesterday (PSP)" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Time" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Unit" })
									] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: METRICS.map(([label, nKey, yKey, yTime, unit]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: label }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: show(night[nKey]?.value, unit === "Hz" ? 3 : 0) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: night[nKey]?.time || "—" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: show(yesterday[yKey], unit === "Hz" ? 3 : 0) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: yesterday[yTime] || "—" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: unit })
									] }, label)) })]
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								display: "grid",
								gridTemplateColumns: {
									xs: "1fr",
									xl: "1.15fr .85fr"
								},
								gap: 2,
								mb: 2
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								title: "Demand / Generation",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: { overflowX: "auto" },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										component: "table",
										sx: {
											...tableSx,
											minWidth: {
												xs: 650,
												xl: 0
											}
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Parameter" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Today 00:00–06:59 (GW)" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Time" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Yesterday 00:00–23:59 (GW)" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Time" })
										] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: GENERATION.map(([label, key]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: label }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: show((generation.today?.[key]?.value ?? 0) / 1e3, 3) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: generation.today?.[key]?.time || "—" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: show((generation.yesterday?.[key]?.value ?? 0) / 1e3, 3) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: generation.yesterday?.[key]?.time || "—" })
										] }, key)) })]
									})
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								title: "HVDC Details — latest value today",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: { overflowX: "auto" },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										component: "table",
										sx: {
											...tableSx,
											minWidth: {
												xs: 480,
												xl: 0
											}
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Link" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "MW" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Time" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Region" })
										] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: Object.entries(hvdc).map(([key, item]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: item.label }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: show(item.value_mw, 2) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: item.time }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: item.region })
										] }, key)) })]
									})
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								display: "grid",
								gridTemplateColumns: {
									xs: "1fr",
									lg: "repeat(3, 1fr)"
								},
								gap: 2,
								mb: 2
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									title: "Current generation under planned & forced outage (MW)",
									action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										spacing: 1,
										alignItems: "center",
										children: [canWrite && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: "contained",
											startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 13 }),
											onClick: openOutageSummaryEdit,
											sx: {
												minHeight: 28,
												bgcolor: "#0057B7",
												color: "#fff",
												fontWeight: 800,
												textTransform: "none",
												fontSize: 12
											},
											children: "Edit Outages"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "small",
											variant: "outlined",
											startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 13 }),
											onClick: () => openOutageUnits(),
											sx: {
												minHeight: 28,
												bgcolor: "#FFFFFF",
												fontWeight: 800,
												textTransform: "none",
												fontSize: 12
											},
											children: [
												"Generator list (",
												report?.generation_outage_summary?.units?.length || 0,
												")"
											]
										})]
									}),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: { overflowX: "auto" },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											component: "table",
											sx: {
												...tableSx,
												minWidth: {
													xs: 360,
													lg: 0
												}
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Fuel" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Planned" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Forced" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Total" })
											] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: ["THERMAL", "HYDRO"].map((fuel) => {
												const item = outageByFuel[fuel] || {};
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
													onClick: canWrite ? openOutageSummaryEdit : () => openOutageUnits(fuel),
													style: { cursor: "pointer" },
													title: canWrite ? `Click to edit ${fuel.toLowerCase()} outage data` : `View ${fuel.toLowerCase()} generator outage list`,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: fuel }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: show(item.planned_mw, 0) }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: show(item.forced_mw, 0) }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: show(item.total_mw, 0) }) })
													]
												}, fuel);
											}) })]
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									title: `International Exchange During Yesterday ${displayDate(reportDate)} (Import +ve / Export -ve)`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: { overflowX: "auto" },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											component: "table",
											sx: {
												...tableSx,
												minWidth: {
													xs: 360,
													lg: 0
												}
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Entity" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Schedule (MU)" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Actual (MU)" })
											] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: EXCHANGES.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: name }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: show(exchanges[name]?.schedule_mu, 3) }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: show(exchanges[name]?.actual_mu, 3) })
											] }, name)) })]
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									title: "Frequency during yesterday",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: { overflowX: "auto" },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											component: "table",
											sx: {
												...tableSx,
												minWidth: {
													xs: 300,
													lg: 0
												}
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Frequency band" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "% of time" })] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "> 50.05 Hz" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [show(frequency.above_50_05_pct, 2), "%"] })] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "Within band" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [show(frequency.within_band_pct, 2), "%"] })] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "< 49.9 Hz" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [show(frequency.below_49_9_pct, 2), "%"] })] })
											] })]
										})
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							title: "Important Events (FTC/GD/GI/Load crash etc.)",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									minHeight: 55,
									whiteSpace: "pre-wrap",
									fontSize: 13
								},
								children: report.important_events || "NIL"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								px: 1,
								py: 2
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 14,
									fontWeight: 900
								},
								children: report.signoff_regards || "Regards"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: { fontSize: 14 },
								children: report.signoff_name || "Ashoke Kumar Basak, SIC ERLDC"
							})]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: outageOpen,
			onClose: () => !outageSaving && setOutageOpen(false),
			maxWidth: "xl",
			fullWidth: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						fontWeight: 900,
						pb: 1
					},
					children: ["Generators under planned and forced outage", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						component: "div",
						sx: {
							mt: .35,
							color: "#64748B",
							fontSize: 11.5,
							fontWeight: 500
						},
						children: [
							displayDate(reportDate),
							" · ",
							(report?.generation_outage_summary?.units || []).length,
							" included unit(s) · click Edit to correct the saved report."
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					dividers: true,
					sx: { bgcolor: "#F8FAFC" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: {
								xs: "column",
								md: "row"
							},
							spacing: 1,
							alignItems: { md: "center" },
							sx: { mb: 1.5 },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
									select: true,
									size: "small",
									label: "Fuel",
									value: outageFuelFilter,
									onChange: (event) => setOutageFuelFilter(event.target.value),
									sx: { minWidth: 155 },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "ALL",
											children: "All fuels"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "THERMAL",
											children: "Thermal"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "HYDRO",
											children: "Hydro"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
									select: true,
									size: "small",
									label: "Outage type",
									value: outageTypeFilter,
									onChange: (event) => setOutageTypeFilter(event.target.value),
									sx: { minWidth: 175 },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "ALL",
											children: "Planned + Forced"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "Planned",
											children: "Planned"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "Forced",
											children: "Forced"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										flex: 1,
										color: "#475569",
										fontSize: 12,
										fontWeight: 800
									},
									children: [
										"Showing ",
										visibleOutageUnits.length,
										" of ",
										outageDraft.length,
										" generator unit(s)"
									]
								}),
								canWrite && !outageEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "contained",
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 15 }),
									onClick: () => setOutageEditing(true),
									sx: { fontWeight: 900 },
									children: "Edit list"
								}),
								canWrite && outageEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outlined",
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 15 }),
									onClick: addOutageUnit,
									sx: {
										fontWeight: 900,
										bgcolor: "#FFFFFF"
									},
									children: "Add generator"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
							severity: "info",
							sx: { mb: 1.5 },
							children: "Saved changes recalculate all four totals automatically. Refreshing CRMS Outage later replaces manual changes with the latest source list."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								overflow: "auto",
								maxHeight: "62vh",
								border: "1px solid #D7E4F6",
								borderRadius: 2,
								bgcolor: "#FFFFFF"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								component: "table",
								sx: {
									...tableSx,
									minWidth: 1180,
									"& th": {
										...tableSx["& th"],
										position: "sticky",
										top: 0,
										zIndex: 2
									},
									"& td": {
										...tableSx["& td"],
										p: outageEditing ? .65 : 1.05,
										textAlign: "left"
									}
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Generator / Unit" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Station" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Fuel" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Outage" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Capacity (MW)" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Reason" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Expected revival" }),
									outageEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: { width: 62 },
										children: "Action"
									})
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [visibleOutageUnits.map(({ item, index }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: outageEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										fullWidth: true,
										size: "small",
										value: item.unit || "",
										onChange: (event) => changeOutageUnit(index, "unit", event.target.value)
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: item.unit || "Unnamed unit" }) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: outageEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										fullWidth: true,
										size: "small",
										value: item.station || "",
										onChange: (event) => changeOutageUnit(index, "station", event.target.value)
									}) : item.station || "—" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: outageEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
										select: true,
										fullWidth: true,
										size: "small",
										value: item.fuel || "THERMAL",
										onChange: (event) => changeOutageUnit(index, "fuel", event.target.value),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "THERMAL",
											children: "Thermal"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "HYDRO",
											children: "Hydro"
										})]
									}) : item.fuel }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: outageEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
										select: true,
										fullWidth: true,
										size: "small",
										value: item.outage_type || "Planned",
										onChange: (event) => changeOutageUnit(index, "outage_type", event.target.value),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "Planned",
											children: "Planned"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "Forced",
											children: "Forced"
										})]
									}) : item.outage_type }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: outageEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										type: "number",
										fullWidth: true,
										size: "small",
										value: item.capacity_mw ?? "",
										onChange: (event) => changeOutageUnit(index, "capacity_mw", event.target.value),
										inputProps: {
											min: 0,
											step: .1
										}
									}) : show(item.capacity_mw, 1) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: outageEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										fullWidth: true,
										size: "small",
										value: item.reason || "",
										onChange: (event) => changeOutageUnit(index, "reason", event.target.value)
									}) : item.reason || "—" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: outageEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										fullWidth: true,
										size: "small",
										value: item.expected_revival || "",
										onChange: (event) => changeOutageUnit(index, "expected_revival", event.target.value)
									}) : item.expected_revival || "—" }),
									outageEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
										color: "error",
										"aria-label": `Remove ${item.unit || "generator"}`,
										onClick: () => setOutageDraft((current) => current.filter((_, itemIndex) => itemIndex !== index)),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 16 })
									}) })
								] }, `${index}-${item.unit}`)), !visibleOutageUnits.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: outageEditing ? 8 : 7,
									style: {
										textAlign: "center",
										color: "#64748B",
										padding: 28
									},
									children: "No generator units match the selected filters."
								}) })] })]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
					sx: {
						px: 3,
						py: 1.5
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setOutageOpen(false),
							disabled: outageSaving,
							children: "Close"
						}),
						outageEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outlined",
							onClick: () => {
								setOutageDraft(structuredClone(report?.generation_outage_summary?.units || []));
								setOutageEditing(false);
							},
							disabled: outageSaving,
							children: "Discard changes"
						}),
						outageEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							startIcon: outageSaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
								size: 15,
								color: "inherit"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 16 }),
							onClick: saveOutageUnits,
							disabled: outageSaving,
							sx: {
								bgcolor: "#08755B",
								fontWeight: 900
							},
							children: outageSaving ? "Saving…" : "Save & recalculate"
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
					children: "Overwrite saved Morning report?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, { children: [
						"A report is already saved for ",
						displayDate(reportDate),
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
			open: outageSummaryOpen,
			onClose: () => !outageSummarySaving && setOutageSummaryOpen(false),
			maxWidth: "sm",
			fullWidth: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						fontWeight: 900,
						pb: 1,
						color: "#004DA8",
						display: "flex",
						alignItems: "center",
						gap: 1
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 18 }), "Edit Generation Outage Summary (MW)"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					dividers: true,
					sx: { bgcolor: "#F8FAFC" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								color: "#64748B",
								fontSize: 12,
								mb: 2
							},
							children: [
								"Report Date: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: displayDate(reportDate) }),
								" · Revise planned and forced outage values below. Revised data is automatically updated in the database and immediately included in all download options (Excel, PDF, Image)."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								overflow: "hidden",
								border: "1px solid #D7E4F6",
								borderRadius: 2,
								bgcolor: "#FFFFFF",
								mb: 2
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								component: "table",
								sx: {
									...tableSx,
									minWidth: "100%",
									"& td": { p: 1 }
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: { width: "25%" },
										children: "Fuel"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: { width: "25%" },
										children: "Planned (MW)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: { width: "25%" },
										children: "Forced (MW)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										style: { width: "25%" },
										children: "Total (MW)"
									})
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [["THERMAL", "HYDRO"].map((fuel) => {
									const fuelData = outageSummaryDraft[fuel] || {};
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: fuel }) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											type: "number",
											size: "small",
											fullWidth: true,
											value: fuelData.planned_mw ?? "",
											onChange: (e) => changeOutageSummaryField(fuel, "planned_mw", e.target.value),
											inputProps: {
												min: 0,
												step: 1
											}
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											type: "number",
											size: "small",
											fullWidth: true,
											value: fuelData.forced_mw ?? "",
											onChange: (e) => changeOutageSummaryField(fuel, "forced_mw", e.target.value),
											inputProps: {
												min: 0,
												step: 1
											}
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: {
												textAlign: "center",
												fontWeight: 900,
												color: "#0057B7",
												fontSize: 15
											},
											children: show(fuelData.total_mw, 0)
										})
									] }, fuel);
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									style: { backgroundColor: "#F1F5F9" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "TOTAL" }) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: {
												textAlign: "center",
												fontWeight: 900
											},
											children: show((Number(outageSummaryDraft.THERMAL?.planned_mw) || 0) + (Number(outageSummaryDraft.HYDRO?.planned_mw) || 0), 0)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: {
												textAlign: "center",
												fontWeight: 900
											},
											children: show((Number(outageSummaryDraft.THERMAL?.forced_mw) || 0) + (Number(outageSummaryDraft.HYDRO?.forced_mw) || 0), 0)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: {
												textAlign: "center",
												fontWeight: 900,
												color: "#0057B7",
												fontSize: 16
											},
											children: show((Number(outageSummaryDraft.THERMAL?.total_mw) || 0) + (Number(outageSummaryDraft.HYDRO?.total_mw) || 0), 0)
										})
									]
								})] })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
							severity: "info",
							sx: { fontSize: 12 },
							children: [
								"💡 ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Download Integration:" }),
								" When saved, the updated figures will be reflected directly in the Morning Report Excel spreadsheet (cells H21:J22), PDF export, and page views."
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
					sx: {
						px: 3,
						py: 1.5
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setOutageSummaryOpen(false),
						disabled: outageSummarySaving,
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						startIcon: outageSummarySaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
							size: 15,
							color: "inherit"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 16 }),
						onClick: saveOutageSummary,
						disabled: outageSummarySaving,
						sx: {
							bgcolor: "#0057B7",
							fontWeight: 900
						},
						children: outageSummarySaving ? "Saving…" : "Save Outages & Update Downloads"
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: editOpen,
			onClose: () => setEditOpen(false),
			maxWidth: "lg",
			fullWidth: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					sx: { fontWeight: 900 },
					children: "Edit All Morning Report Sections"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					children: draft && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 2,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									color: "#0057B7",
									fontWeight: 900
								},
								children: "Night shift and yesterday PSP values"
							}),
							METRICS.map(([label, nKey, yKey, yTime]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "grid",
									gridTemplateColumns: {
										xs: "1fr",
										md: "1.5fr repeat(4,1fr)"
									},
									gap: 1
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											alignSelf: "center",
											fontWeight: 800
										},
										children: label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Night value",
										size: "small",
										value: draft.morning_results.night_shift?.[nKey]?.value ?? "",
										onChange: (e) => change([
											"morning_results",
											"night_shift",
											nKey,
											"value"
										], e.target.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Night time",
										size: "small",
										value: draft.morning_results.night_shift?.[nKey]?.time ?? "",
										onChange: (e) => change([
											"morning_results",
											"night_shift",
											nKey,
											"time"
										], e.target.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "PSP value",
										size: "small",
										value: draft.morning_results.yesterday_psp?.demand_frequency?.[yKey] ?? "",
										onChange: (e) => change([
											"morning_results",
											"yesterday_psp",
											"demand_frequency",
											yKey
										], e.target.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "PSP time",
										size: "small",
										value: draft.morning_results.yesterday_psp?.demand_frequency?.[yTime] ?? "",
										onChange: (e) => change([
											"morning_results",
											"yesterday_psp",
											"demand_frequency",
											yTime
										], e.target.value)
									})
								]
							}, label)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									color: "#0057B7",
									fontWeight: 900
								},
								children: "Frequency distribution"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
								direction: {
									xs: "column",
									md: "row"
								},
								spacing: 1,
								children: [
									["Above 50.05 %", "above_50_05_pct"],
									["Within band %", "within_band_pct"],
									["Below 49.9 %", "below_49_9_pct"]
								].map(([label, key]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									fullWidth: true,
									label,
									size: "small",
									value: draft.morning_results.yesterday_psp?.frequency_distribution?.[key] ?? "",
									onChange: (e) => change([
										"morning_results",
										"yesterday_psp",
										"frequency_distribution",
										key
									], e.target.value)
								}, key))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									color: "#0057B7",
									fontWeight: 900
								},
								children: "Demand / generation"
							}),
							GENERATION.map(([label, key]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "grid",
									gridTemplateColumns: {
										xs: "1fr",
										md: "1.5fr repeat(4,1fr)"
									},
									gap: 1
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										alignSelf: "center",
										fontWeight: 800
									},
									children: label
								}), ["today", "yesterday"].flatMap((period) => [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: `${period} value (MW)`,
									size: "small",
									value: draft.morning_results.generation?.[period]?.[key]?.value ?? "",
									onChange: (e) => change([
										"morning_results",
										"generation",
										period,
										key,
										"value"
									], e.target.value)
								}, `${period}-value`), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: `${period} time`,
									size: "small",
									value: draft.morning_results.generation?.[period]?.[key]?.time ?? "",
									onChange: (e) => change([
										"morning_results",
										"generation",
										period,
										key,
										"time"
									], e.target.value)
								}, `${period}-time`)])]
							}, key)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									color: "#0057B7",
									fontWeight: 900
								},
								children: "HVDC and international exchange"
							}),
							Object.entries(draft.morning_results.hvdc || {}).map(([key, item]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "grid",
									gridTemplateColumns: {
										xs: "1fr",
										md: "2fr repeat(3,1fr)"
									},
									gap: 1
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Link",
										size: "small",
										value: item.label ?? "",
										onChange: (e) => change([
											"morning_results",
											"hvdc",
											key,
											"label"
										], e.target.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "MW",
										size: "small",
										value: item.value_mw ?? "",
										onChange: (e) => change([
											"morning_results",
											"hvdc",
											key,
											"value_mw"
										], e.target.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Time",
										size: "small",
										value: item.time ?? "",
										onChange: (e) => change([
											"morning_results",
											"hvdc",
											key,
											"time"
										], e.target.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Region",
										size: "small",
										value: item.region ?? "",
										onChange: (e) => change([
											"morning_results",
											"hvdc",
											key,
											"region"
										], e.target.value)
									})
								]
							}, key)),
							EXCHANGES.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "grid",
									gridTemplateColumns: "1.5fr 1fr 1fr",
									gap: 1
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											alignSelf: "center",
											fontWeight: 800
										},
										children: name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Schedule MU",
										size: "small",
										value: draft.morning_results.yesterday_psp?.international_exchange?.[name]?.schedule_mu ?? "",
										onChange: (e) => change([
											"morning_results",
											"yesterday_psp",
											"international_exchange",
											name,
											"schedule_mu"
										], e.target.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Actual MU",
										size: "small",
										value: draft.morning_results.yesterday_psp?.international_exchange?.[name]?.actual_mu ?? "",
										onChange: (e) => change([
											"morning_results",
											"yesterday_psp",
											"international_exchange",
											name,
											"actual_mu"
										], e.target.value)
									})
								]
							}, name)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									color: "#0057B7",
									fontWeight: 900
								},
								children: "Current generation under planned & forced outage (MW)"
							}),
							["THERMAL", "HYDRO"].map((fuel) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "grid",
									gridTemplateColumns: "1.5fr 1fr 1fr 1fr",
									gap: 1
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											alignSelf: "center",
											fontWeight: 800
										},
										children: fuel
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Planned MW",
										size: "small",
										type: "number",
										value: draft.generation_outage_summary?.by_fuel?.[fuel]?.planned_mw ?? "",
										onChange: (e) => {
											const p = parseFloat(e.target.value) || 0;
											const f = Number(draft.generation_outage_summary?.by_fuel?.[fuel]?.forced_mw) || 0;
											change([
												"generation_outage_summary",
												"by_fuel",
												fuel,
												"planned_mw"
											], p);
											change([
												"generation_outage_summary",
												"by_fuel",
												fuel,
												"total_mw"
											], p + f);
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Forced MW",
										size: "small",
										type: "number",
										value: draft.generation_outage_summary?.by_fuel?.[fuel]?.forced_mw ?? "",
										onChange: (e) => {
											const f = parseFloat(e.target.value) || 0;
											const p = Number(draft.generation_outage_summary?.by_fuel?.[fuel]?.planned_mw) || 0;
											change([
												"generation_outage_summary",
												"by_fuel",
												fuel,
												"forced_mw"
											], f);
											change([
												"generation_outage_summary",
												"by_fuel",
												fuel,
												"total_mw"
											], p + f);
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											alignSelf: "center",
											fontWeight: 900,
											color: "#0057B7"
										},
										children: [
											"Total: ",
											show(draft.generation_outage_summary?.by_fuel?.[fuel]?.total_mw, 0),
											" MW"
										]
									})
								]
							}, fuel)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Important Events",
								multiline: true,
								minRows: 3,
								value: draft.important_events,
								onChange: (e) => change(["important_events"], e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: {
									xs: "column",
									md: "row"
								},
								spacing: 1,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									fullWidth: true,
									label: "Regards / closing text",
									value: draft.signoff_regards,
									onChange: (e) => change(["signoff_regards"], e.target.value)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									fullWidth: true,
									label: "Name of SIC and designation",
									value: draft.signoff_name,
									onChange: (e) => change(["signoff_name"], e.target.value)
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => setEditOpen(false),
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: save,
					variant: "contained",
					sx: {
						bgcolor: "#0068D9",
						fontWeight: 900
					},
					children: "Save All Sections"
				})] })
			]
		})
	] });
}
export { DSOMorningReport as default };
