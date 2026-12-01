import { Jn as __toESM, Un as require_react, zn as require_jsx_runtime } from "./index-Deu2YKSe.js";
import { t as require_html2canvas } from "./html2canvas-CHH1jSBd.js";
import { t as E } from "./jspdf.es.min-CODO_G4G.js";
// src/components/PSPHighlightsReport.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_html2canvas = /* @__PURE__ */ __toESM(require_html2canvas(), 1);
var import_jsx_runtime = require_jsx_runtime();
var clone = (value) => JSON.parse(JSON.stringify(value || {}));
var formatReportDate = (dateStr) => {
	if (!dateStr) return "-";
	try {
		const parts = String(dateStr).trim().split("-");
		if (parts.length !== 3) return dateStr;
		const day = Number(parts[2]);
		const dObj = new Date(Number(parts[0]), Number(parts[1]) - 1, day);
		const month = dObj.toLocaleDateString("en-GB", { month: "short" });
		return `${String(day).padStart(2, "0")}-${month}-${dObj.getFullYear()}`;
	} catch (e) {
		return dateStr;
	}
};
var dateLabel = (rawDate) => {
	if (!rawDate) return "";
	return formatReportDate(rawDate);
};
var formatReportDateTime = (value) => {
	const [datePart, ...rest] = String(value || "").split(" ");
	const timePart = rest.join(" ").trim();
	return `${formatReportDate(datePart)}${timePart ? ` ${timePart}` : ""}`.trim();
};
var numberText = (value, decimals = null) => {
	const num = Number(value || 0);
	if (decimals !== null) return num.toFixed(decimals);
	return num.toLocaleString();
};
var sumValues = (...values) => values.reduce((sum, value) => sum + Number(value || 0), 0);
var stateTitle = (state) => {
	if (!state) return "-";
	if (state === "DVC") return "DVC";
	return state.toLowerCase().split(" ").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
};
var formatPowerSystemValue = (value, format) => {
	if (format === "date") return formatReportDate(value);
	const num = Number(value || 0);
	if (format === "number2") return num.toFixed(2);
	return Math.round(num).toLocaleString();
};
var buildPortfolioLine = (label, state, source, mode, reportDate) => {
	const portfolio = source?.portfolio || {};
	const gen = mode === "current" ? source?.internal_gen || {} : portfolio;
	const thermal = sumValues(gen.thermal);
	const hydro = sumValues(gen.hydro);
	const solar = sumValues(gen.solar);
	const biogas = sumValues(gen.biogas);
	const nuclear = sumValues(gen.nuclear);
	const wind = sumValues(gen.wind);
	const ownGen = sumValues(thermal, hydro, solar, biogas, nuclear, wind) || sumValues(portfolio.own_gen, source?.own_gen);
	const isgs = sumValues(portfolio.isgs);
	const gna = sumValues(portfolio.gna);
	const tgna = sumValues(portfolio.tgna);
	const idam = sumValues(portfolio.idam);
	const rtm = sumValues(portfolio.rtm);
	const netDrawl = sumValues(isgs, gna, tgna, idam, rtm);
	return {
		label,
		state,
		maxDemand: source?.max_demand || 0,
		dateTime: mode === "current" ? formatReportDateTime(`${reportDate || ""} ${source?.time || ""}`.trim()) : formatReportDateTime(`${source?.date || ""} ${source?.max_demand_time || source?.time || ""}`.trim()),
		time: mode === "current" ? source?.time : source?.max_demand_time || source?.time,
		thermal,
		hydro,
		solar,
		biogas,
		nuclear,
		wind,
		ownGen,
		isgs,
		gna,
		tgna,
		idam,
		rtm,
		netDrawl,
		deviation: portfolio.dsm || source?.loadshed || 0,
		actDrawl: mode === "current" ? source?.max_demand || 0 : source?.max_demand || 0,
		remarks: ""
	};
};
var inputStyle = {
	width: "100%",
	minWidth: 0,
	border: "1px solid rgba(3, 98, 76, 0.35)",
	backgroundColor: "rgba(255,255,255,0.72)",
	borderRadius: "4px",
	padding: "1px 3px",
	textAlign: "center",
	font: "inherit",
	fontWeight: 900
};
function EditableValue({ editing, value, onChange, formatter = (v) => v || "-" }) {
	if (editing) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		value: value ?? "",
		onChange: (event) => onChange(event.target.value),
		style: inputStyle
	});
	return formatter(value);
}
function PSPHighlightsReport({ open, onClose, reportDate, powerPositionData, loadsheddingData, outageChangeData, portfolioData, highestRecords, powerSystemData, selectedDate, dateOptions = [], onDateChange, dateLoading = false }) {
	const reportRef = (0, import_react.useRef)(null);
	const summaryPageRef = (0, import_react.useRef)(null);
	const [reportData, setReportData] = (0, import_react.useState)({
		powerRows: [],
		loadRows: [],
		generation: {},
		stateSections: []
	});
	const [draftData, setDraftData] = (0, import_react.useState)({
		powerRows: [],
		loadRows: [],
		generation: {},
		stateSections: []
	});
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [exporting, setExporting] = (0, import_react.useState)(null);
	const [unitModalType, setUnitModalType] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const highByState = Object.fromEntries((highestRecords || []).map((row) => [row.state, row]));
		const sections = (portfolioData?.data || []).filter((row) => row.state && row.state !== "ER").map((row) => {
			const high = highByState[row.state] || {};
			const metricRows = (powerSystemData?.rows || []).map((metric) => ({
				key: metric.key,
				label: metric.label,
				value: formatPowerSystemValue(powerSystemData?.values?.[row.state]?.[metric.key], metric.format)
			}));
			return {
				state: row.state,
				title: `${stateTitle(row.state)} State`,
				powerSystemRows: metricRows,
				comparisonRows: [buildPortfolioLine("So Far", row.state, high, "peak", reportDate), buildPortfolioLine("Yesterday", row.state, row, "current", reportDate)]
			};
		});
		const nextData = {
			powerRows: (powerPositionData || []).map((row) => ({ ...row })),
			loadRows: (loadsheddingData?.rows || []).map((row) => ({ ...row })),
			generation: {
				...outageChangeData?.summary || {},
				restored: (outageChangeData?.restored || []).map((row) => ({ ...row })),
				tripped: (outageChangeData?.tripped || []).map((row) => ({ ...row }))
			},
			stateSections: sections
		};
		setReportData(nextData);
		setDraftData(clone(nextData));
		setEditing(false);
	}, [
		open,
		powerPositionData,
		loadsheddingData,
		outageChangeData,
		portfolioData,
		highestRecords,
		powerSystemData,
		reportDate
	]);
	if (!open) return null;
	const activeData = editing ? draftData : reportData;
	const label = dateLabel(reportDate);
	const setPowerCell = (index, key, value) => {
		setDraftData((prev) => {
			const next = clone(prev);
			next.powerRows[index][key] = value;
			return next;
		});
	};
	const setLoadCell = (index, key, value) => {
		setDraftData((prev) => {
			const next = clone(prev);
			next.loadRows[index][key] = value;
			return next;
		});
	};
	const setGenerationCell = (key, value) => {
		setDraftData((prev) => {
			const next = clone(prev);
			next.generation[key] = value;
			return next;
		});
	};
	const setStateComparisonCell = (sectionIndex, rowIndex, key, value) => {
		setDraftData((prev) => {
			const next = clone(prev);
			next.stateSections[sectionIndex].comparisonRows[rowIndex][key] = value;
			return next;
		});
	};
	const saveEdits = () => {
		setReportData(clone(draftData));
		setEditing(false);
	};
	const cancelEdits = () => {
		setDraftData(clone(reportData));
		setEditing(false);
	};
	const downloadPdf = async () => {
		if (!reportRef.current || editing) return;
		try {
			setExporting("pdf");
			const pages = Array.from(reportRef.current.querySelectorAll(".psp-report-page"));
			const pdf = new E("landscape", "pt", "a4");
			const pageWidth = pdf.internal.pageSize.getWidth();
			const pageHeight = pdf.internal.pageSize.getHeight();
			const margin = 24;
			for (let index = 0; index < pages.length; index += 1) {
				const canvas = await (0, import_html2canvas.default)(pages[index], {
					scale: 1.8,
					backgroundColor: "#ffffff",
					useCORS: true
				});
				if (index > 0) pdf.addPage("a4", "landscape");
				const imgWidth = pageWidth - 48;
				const imgHeight = Math.min(canvas.height * imgWidth / canvas.width, pageHeight - 48);
				pdf.addImage(canvas.toDataURL("image/jpeg", .9), "JPEG", margin, margin, imgWidth, imgHeight, void 0, "MEDIUM");
			}
			pdf.save(`PSP_Highlights_${reportDate || "report"}.pdf`);
		} catch (err) {
			console.error("Error downloading PSP highlights PDF:", err);
			alert("Unable to download PSP highlights PDF.");
		} finally {
			setExporting(null);
		}
	};
	const downloadWord = () => {
		if (!reportRef.current || editing) return;
		try {
			setExporting("word");
			const html = `
        <html>
          <head>
            <meta charset="utf-8" />
            <style>
              body { font-family: Arial, sans-serif; margin: 18px; }
              table { border-collapse: collapse; }
              th, td { border: 1px solid #111; padding: 3px 6px; font-size: 11px; text-align: center; }
            </style>
          </head>
          <body>${reportRef.current.outerHTML}</body>
        </html>
      `;
			const blob = new Blob(["﻿", html], { type: "application/msword" });
			const url = URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = url;
			a.download = `PSP_Highlights_${reportDate || "report"}.doc`;
			document.body.appendChild(a);
			a.click();
			a.remove();
			URL.revokeObjectURL(url);
		} catch (err) {
			console.error("Error downloading PSP highlights Word:", err);
			alert("Unable to download PSP highlights Word file.");
		} finally {
			setExporting(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "modal fade show d-block",
		style: {
			backgroundColor: "rgba(2, 39, 38, 0.65)",
			backdropFilter: "blur(4px)",
			zIndex: 1050
		},
		tabIndex: "-1",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "modal-dialog modal-fullscreen m-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "modal-content border-0 overflow-hidden",
				style: {
					borderRadius: 0,
					backgroundColor: "#F4F7FA"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "modal-header border-0",
						style: {
							background: "linear-gradient(135deg, #08103A 0%, #0057B7 100%)",
							padding: "14px 18px"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
							className: "modal-title fw-bold text-white mb-0",
							children: "PSP Highlights"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "small text-white opacity-75 mb-0",
							children: ["First page operational summary for ", label]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "d-flex align-items-center gap-2 flex-wrap justify-content-end",
							children: [
								onDateChange && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "d-flex align-items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "psp-highlights-date",
											className: "small text-white fw-bold mb-0",
											children: "Report date"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											id: "psp-highlights-date",
											className: "form-select form-select-sm",
											value: selectedDate || reportDate || "",
											onChange: (event) => onDateChange(event.target.value),
											disabled: dateLoading,
											style: {
												minWidth: "155px",
												fontWeight: 800
											},
											children: [
												!selectedDate && !reportDate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													children: "Latest Date"
												}),
												reportDate && !dateOptions.some((item) => item.date === reportDate) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: reportDate,
													children: formatReportDate(reportDate)
												}),
												dateOptions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: item.date,
													children: formatReportDate(item.date)
												}, item.date))
											]
										}),
										dateLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "spinner-border spinner-border-sm text-light",
											role: "status"
										})
									]
								}),
								editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn btn-sm btn-light fw-bold",
									onClick: cancelEdits,
									style: { fontSize: "0.76rem" },
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn btn-sm fw-bold text-dark",
									onClick: saveEdits,
									style: {
										backgroundColor: "#00DF81",
										fontSize: "0.76rem"
									},
									children: "Save Changes"
								})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn btn-sm btn-light fw-bold",
									onClick: () => setEditing(true),
									style: { fontSize: "0.76rem" },
									children: "Edit Values"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn btn-sm btn-light fw-bold",
									onClick: downloadWord,
									disabled: !!exporting || editing,
									style: { fontSize: "0.76rem" },
									children: exporting === "word" ? "Preparing..." : "Word Download"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn btn-sm fw-bold text-dark",
									onClick: downloadPdf,
									disabled: !!exporting || editing,
									style: {
										backgroundColor: "#00DF81",
										fontSize: "0.76rem"
									},
									children: exporting === "pdf" ? "Preparing..." : "PDF Download"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn-close btn-close-white ms-1",
									onClick: onClose,
									"aria-label": "Close"
								})
							]
						})]
					}),
					editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-3 py-2 text-dark fw-semibold",
						style: {
							backgroundColor: "#FFF7D6",
							fontSize: "0.78rem"
						},
						children: "Edit mode is frontend-only. Click Save Changes before downloading PDF or Word."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "modal-body",
						style: {
							overflow: "auto",
							padding: "18px",
							background: "linear-gradient(180deg, #EAF0F4 0%, #F7FAFC 100%)"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							ref: reportRef,
							style: {
								color: "#000",
								fontFamily: "Arial, sans-serif"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
                .psp-highlight-report table tbody tr:hover td {
                  filter: brightness(0.97);
                  outline: 1px solid rgba(3, 98, 76, 0.18);
                  outline-offset: -1px;
                }
                .psp-report-page {
                  width: 1123px;
                  min-height: 794px;
                  background: #fff;
                  padding: 22px 24px;
                  margin: 0 auto 18px auto;
                  border: 1px solid #D8E0E5;
                  border-radius: 14px;
                  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.12);
                  overflow: hidden;
                  page-break-after: always;
                }
                .psp-report-page::before {
                  content: "";
                  display: block;
                  height: 4px;
                  margin: -22px -24px 16px -24px;
                  background: linear-gradient(90deg, #08103A, #0057B7, #0F6FDB);
                }
              ` }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									ref: summaryPageRef,
									className: "psp-highlight-report psp-report-page",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												display: "flex",
												alignItems: "center",
												justifyContent: "space-between",
												marginBottom: "12px",
												borderBottom: "2px solid #0057B7",
												paddingBottom: "8px"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												style: {
													fontSize: "18px",
													fontWeight: 900,
													color: "#022726",
													lineHeight: 1.1
												},
												children: "PSP Operational Highlights"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												style: {
													fontSize: "11px",
													fontWeight: 700,
													color: "#475569",
													marginTop: "2px"
												},
												children: "Eastern Region power position, load shedding and generation changes"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												style: {
													backgroundColor: "#E6F7EF",
													border: "1px solid #78C7A4",
													color: "#03543F",
													padding: "6px 10px",
													borderRadius: "6px",
													fontSize: "12px",
													fontWeight: 900
												},
												children: label
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												display: "flex",
												alignItems: "flex-start",
												gap: "24px"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
												style: {
													borderCollapse: "collapse",
													width: "780px",
													tableLayout: "fixed",
													fontSize: "10.5px",
													fontWeight: 800
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("thead", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", {
														colSpan: "9",
														style: {
															background: "linear-gradient(135deg, #08103A 0%, #0057B7 100%)",
															color: "#fff",
															border: "1px solid #111",
															padding: "5px",
															fontSize: "12px"
														},
														children: ["ER Power Position: ", label]
													}) }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
														style: { color: "#fff" },
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
																rowSpan: "2",
																style: {
																	backgroundColor: "#6B1D5F",
																	border: "1px solid #111",
																	width: "110px",
																	padding: "4px"
																},
																children: "Constituents"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
																colSpan: "3",
																style: {
																	backgroundColor: "#1F7A8C",
																	border: "1px solid #111",
																	padding: "4px"
																},
																children: "Daily Power Position"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
																colSpan: "5",
																style: {
																	backgroundColor: "#D97706",
																	border: "1px solid #111",
																	padding: "4px"
																},
																children: "All Time High"
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
														style: { color: "#fff" },
														children: [[
															"Max Demand",
															"Time",
															"MU/Day"
														].map((heading) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																backgroundColor: "#1F7A8C",
																border: "1px solid #111",
																padding: "4px 3px",
																lineHeight: 1.15
															},
															children: heading
														}, heading)), [
															"Demand Met",
															"Demand Date",
															"Demand Time",
															"MU/Day",
															"Energy Date"
														].map((heading) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																backgroundColor: "#D97706",
																border: "1px solid #111",
																padding: "4px 3px",
																lineHeight: 1.15
															},
															children: heading
														}, heading))]
													})
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: activeData.powerRows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															backgroundColor: "#6B1D5F",
															color: "#fff",
															border: "1px solid #111",
															padding: "3px",
															textAlign: "center"
														},
														children: row.constituent === "WEST BENGAL" ? "W. Bengal" : row.constituent
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															backgroundColor: "#FFFF00",
															border: "1px solid #111",
															padding: "3px",
															textAlign: "center"
														},
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableValue, {
															editing,
															value: row.daily_demand,
															onChange: (value) => setPowerCell(index, "daily_demand", value),
															formatter: (value) => numberText(value)
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															backgroundColor: "#FFFF00",
															border: "1px solid #111",
															padding: "3px",
															textAlign: "center"
														},
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableValue, {
															editing,
															value: row.daily_demand_time,
															onChange: (value) => setPowerCell(index, "daily_demand_time", value)
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															backgroundColor: "#FFFF00",
															border: "1px solid #111",
															padding: "3px",
															textAlign: "center"
														},
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableValue, {
															editing,
															value: row.daily_energy,
															onChange: (value) => setPowerCell(index, "daily_energy", value),
															formatter: (value) => numberText(value, 2)
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															backgroundColor: "#C9FFFF",
															border: "1px solid #111",
															padding: "3px",
															textAlign: "center"
														},
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableValue, {
															editing,
															value: row.all_time_demand,
															onChange: (value) => setPowerCell(index, "all_time_demand", value),
															formatter: (value) => numberText(value)
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															backgroundColor: "#C9FFFF",
															border: "1px solid #111",
															padding: "3px",
															textAlign: "center"
														},
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableValue, {
															editing,
															value: row.all_time_demand_date,
															onChange: (value) => setPowerCell(index, "all_time_demand_date", value),
															formatter: formatReportDate
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															backgroundColor: "#C9FFFF",
															border: "1px solid #111",
															padding: "3px",
															textAlign: "center"
														},
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableValue, {
															editing,
															value: row.all_time_demand_time,
															onChange: (value) => setPowerCell(index, "all_time_demand_time", value)
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															backgroundColor: "#C9FFFF",
															border: "1px solid #111",
															padding: "3px",
															textAlign: "center"
														},
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableValue, {
															editing,
															value: row.all_time_energy,
															onChange: (value) => setPowerCell(index, "all_time_energy", value),
															formatter: (value) => numberText(value, 2)
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															backgroundColor: "#C9FFFF",
															border: "1px solid #111",
															padding: "3px",
															textAlign: "center"
														},
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableValue, {
															editing,
															value: row.all_time_energy_date,
															onChange: (value) => setPowerCell(index, "all_time_energy_date", value),
															formatter: formatReportDate
														})
													})
												] }, `highlight-${row.constituent}`)) })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
												flex: 1,
												minHeight: "18px",
												backgroundColor: "#FFFF00",
												borderTop: "1px solid #FFFF00",
												marginTop: "1px"
											} })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												display: "flex",
												alignItems: "flex-start",
												gap: "42px",
												marginTop: "28px"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
												style: {
													borderCollapse: "collapse",
													width: "370px",
													tableLayout: "fixed",
													fontSize: "11px",
													fontWeight: 900
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
													style: { color: "#fff" },
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																backgroundColor: "#B0002B",
																border: "1px solid #111",
																padding: "7px",
																width: "52%"
															},
															children: "Constituents"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																backgroundColor: "#B0002B",
																border: "1px solid #111",
																padding: "7px"
															},
															children: "Max. Load shedding"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																backgroundColor: "#B0002B",
																border: "1px solid #111",
																padding: "7px"
															},
															children: "Time"
														})
													]
												}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: activeData.loadRows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															backgroundColor: "#B0002B",
															color: "#fff",
															border: "1px solid #111",
															padding: "4px",
															textAlign: "center"
														},
														children: row.state
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															backgroundColor: "#F8B4B4",
															border: "1px solid #111",
															padding: "4px",
															textAlign: "center"
														},
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableValue, {
															editing,
															value: row.max_load_shedding,
															onChange: (value) => setLoadCell(index, "max_load_shedding", value),
															formatter: (value) => numberText(value)
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															backgroundColor: "#F8B4B4",
															border: "1px solid #111",
															padding: "4px",
															textAlign: "center"
														},
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableValue, {
															editing,
															value: row.time || "N/A",
															onChange: (value) => setLoadCell(index, "time", value)
														})
													})
												] }, `highlight-load-${row.state}`)) })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
												style: {
													borderCollapse: "collapse",
													width: "250px",
													tableLayout: "fixed",
													fontSize: "10px",
													fontWeight: 900
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("thead", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													colSpan: "3",
													style: {
														backgroundColor: "#92D050",
														border: "1px solid #111",
														padding: "7px",
														textAlign: "center",
														fontSize: "12px"
													},
													children: "Net generation changes during the day(+/-)"
												}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														style: {
															backgroundColor: "#9DC3E6",
															border: "1px solid #111",
															padding: "5px"
														},
														children: "Units brought on Bar (MW) (+ve)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														style: {
															backgroundColor: "#9DC3E6",
															border: "1px solid #111",
															padding: "5px"
														},
														children: "Units went out of Bar (MW) (-ve)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														style: {
															backgroundColor: "#9DC3E6",
															border: "1px solid #111",
															padding: "5px"
														},
														children: "Net generation changes"
													})
												] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															backgroundColor: "#FFFF00",
															border: "1px solid #111",
															padding: "4px",
															textAlign: "center"
														},
														children: editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableValue, {
															editing,
															value: activeData.generation.restored_mw,
															onChange: (value) => setGenerationCell("restored_mw", value),
															formatter: (value) => numberText(value)
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setUnitModalType("restored"),
															style: {
																border: 0,
																background: "transparent",
																padding: 0,
																font: "inherit",
																fontWeight: 900,
																color: "#022726",
																textDecoration: "underline",
																cursor: "pointer"
															},
															title: "View restored unit details",
															children: numberText(activeData.generation.restored_mw)
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															backgroundColor: "#FFFF00",
															border: "1px solid #111",
															padding: "4px",
															textAlign: "center"
														},
														children: editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["-", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableValue, {
															editing,
															value: activeData.generation.tripped_mw,
															onChange: (value) => setGenerationCell("tripped_mw", value),
															formatter: (value) => numberText(value)
														})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => setUnitModalType("tripped"),
															style: {
																border: 0,
																background: "transparent",
																padding: 0,
																font: "inherit",
																fontWeight: 900,
																color: "#B91C1C",
																textDecoration: "underline",
																cursor: "pointer"
															},
															title: "View tripped unit details",
															children: ["-", numberText(activeData.generation.tripped_mw)]
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															backgroundColor: "#FFFF00",
															border: "1px solid #111",
															padding: "4px",
															textAlign: "center"
														},
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableValue, {
															editing,
															value: activeData.generation.net_mw,
															onChange: (value) => setGenerationCell("net_mw", value),
															formatter: (value) => numberText(value)
														})
													})
												] }) })]
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: { marginTop: 0 },
									children: activeData.stateSections.map((section, sectionIndex) => {
										const maxBar = Math.max(...section.comparisonRows.map((row) => Number(row.maxDemand || 0)), 1);
										const colors = {
											ownGen: "#16A34A",
											thermal: "#9CA3AF",
											hydro: "#2563EB",
											solar: "#FACC15",
											biogas: "#16A34A",
											nuclear: "#DB2777",
											isgs: "#F97316",
											gna: "#7C3AED",
											tgna: "#06B6D4",
											idam: "#EC4899",
											rtm: "#FACC15",
											deviation: "#64748B"
										};
										const legendItems = [
											{
												key: "ownGen",
												label: "Own Gen",
												color: colors.ownGen
											},
											{
												key: "isgs",
												label: "ISGS",
												color: colors.isgs
											},
											{
												key: "gna",
												label: "GNA",
												color: colors.gna
											},
											{
												key: "tgna",
												label: "T-GNA",
												color: colors.tgna
											},
											{
												key: "idam",
												label: "iDAM",
												color: colors.idam
											},
											{
												key: "rtm",
												label: "RTM",
												color: colors.rtm
											},
											{
												key: "deviation",
												label: "Deviation",
												color: colors.deviation
											}
										];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "psp-highlight-report psp-report-page",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													style: {
														fontSize: "16px",
														fontWeight: 900,
														color: "#022726",
														marginBottom: "10px",
														borderBottom: "2px solid #0057B7",
														paddingBottom: "6px"
													},
													children: [section.title, " PSP Highlights"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													style: {
														display: "grid",
														gridTemplateColumns: "300px 1fr",
														gap: "22px",
														alignItems: "start"
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														style: {
															backgroundColor: "#E3F1D5",
															border: "1px solid #C9DFC0",
															padding: "8px",
															fontSize: "12px",
															fontWeight: 900,
															color: "#022726"
														},
														children: ["Power System Data: ", reportDate]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
														style: {
															borderCollapse: "collapse",
															width: "100%",
															tableLayout: "fixed",
															fontSize: "10px",
															fontWeight: 800
														},
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																backgroundColor: "#E3F1D5",
																border: "1px solid #D8E0E5",
																padding: "4px",
																textAlign: "left"
															},
															children: "Power system Data"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																backgroundColor: "#E3F1D5",
																border: "1px solid #D8E0E5",
																padding: "4px"
															},
															children: stateTitle(section.state)
														})] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: section.powerSystemRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															style: {
																border: "1px solid #D8E0E5",
																padding: "4px",
																textAlign: "left",
																backgroundColor: "#F8FAFC"
															},
															children: row.label
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															style: {
																border: "1px solid #D8E0E5",
																padding: "4px",
																textAlign: "center",
																fontWeight: 900
															},
															children: row.value
														})] }, row.key)) })]
													})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														style: {
															display: "flex",
															justifyContent: "space-between",
															alignItems: "start",
															marginBottom: "10px"
														},
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															style: {
																fontSize: "14px",
																fontWeight: 900,
																color: "#022726"
															},
															children: "Power Portfolio & Peak Demand Breakdown"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															style: {
																fontSize: "10px",
																color: "#475569",
																fontWeight: 700
															},
															children: "Yesterday vs all time high portfolio at peak time"
														})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															style: {
																border: "1px solid #B8CCE3",
																borderRadius: "6px",
																padding: "5px 9px",
																fontSize: "10px",
																color: "#0057B7",
																fontWeight: 900
															},
															children: "Current Operational Day"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														style: {
															border: "1px solid #E2E8F0",
															borderRadius: "6px",
															padding: "8px",
															marginBottom: "8px"
														},
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																style: {
																	fontSize: "10px",
																	color: "#334155",
																	fontWeight: 900,
																	marginBottom: "8px"
																},
																children: "Regional peak demand met comparison"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																style: {
																	display: "flex",
																	flexWrap: "wrap",
																	gap: "6px 10px",
																	marginBottom: "10px"
																},
																children: legendItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	style: {
																		display: "flex",
																		alignItems: "center",
																		gap: "4px",
																		fontSize: "9px",
																		color: "#334155",
																		fontWeight: 800
																	},
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: {
																		width: "8px",
																		height: "8px",
																		borderRadius: "50%",
																		backgroundColor: item.color,
																		display: "inline-block"
																	} }), item.label]
																}, item.key))
															}),
															section.comparisonRows.map((row) => {
																const segmentTotal = legendItems.reduce((sum, item) => sum + Math.abs(Number(row[item.key] || 0)), 0) || 1;
																const barScale = Math.max(4, Number(row.maxDemand || 0) / maxBar * 100);
																const internalBreakup = [
																	{
																		label: "Thermal Gen",
																		key: "thermal",
																		color: colors.thermal
																	},
																	{
																		label: "Hydro Gen",
																		key: "hydro",
																		color: colors.hydro
																	},
																	{
																		label: "Solar Gen",
																		key: "solar",
																		color: colors.solar
																	},
																	{
																		label: "BioGas Gen",
																		key: "biogas",
																		color: colors.biogas
																	},
																	{
																		label: "Nuclear Gen",
																		key: "nuclear",
																		color: colors.nuclear
																	}
																];
																const portfolioBreakup = [
																	{
																		label: "ISGS Drawl",
																		key: "isgs",
																		color: colors.isgs
																	},
																	{
																		label: "GNA Schedule",
																		key: "gna",
																		color: colors.gna
																	},
																	{
																		label: "TGNA Schedule",
																		key: "tgna",
																		color: colors.tgna
																	},
																	{
																		label: "iDAM Schedule",
																		key: "idam",
																		color: colors.idam
																	},
																	{
																		label: "RTM Drawl",
																		key: "rtm",
																		color: colors.rtm
																	},
																	{
																		label: "DSM (Deviation)",
																		key: "deviation",
																		color: colors.deviation
																	}
																];
																return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	style: { marginBottom: "12px" },
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		style: {
																			display: "grid",
																			gridTemplateColumns: "70px 1fr 72px",
																			gap: "8px",
																			alignItems: "center",
																			marginBottom: "6px"
																		},
																		children: [
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																				style: {
																					fontSize: "10px",
																					color: "#475569",
																					fontWeight: 900
																				},
																				children: row.label
																			}),
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																				style: {
																					height: "17px",
																					backgroundColor: "#EEF2F7",
																					borderRadius: "8px",
																					overflow: "hidden"
																				},
																				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																					style: {
																						display: "flex",
																						height: "100%",
																						width: `${barScale}%`
																					},
																					children: legendItems.map((item) => {
																						const value = Math.abs(Number(row[item.key] || 0));
																						if (value === 0) return null;
																						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																							title: `${item.label}: ${numberText(value)} MW`,
																							style: {
																								width: `${Math.max(3, value / segmentTotal * 100)}%`,
																								backgroundColor: item.color,
																								borderRight: "1px solid rgba(255,255,255,0.65)"
																							}
																						}, item.key);
																					})
																				})
																			}),
																			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																				style: {
																					fontSize: "10px",
																					fontWeight: 900,
																					color: "#0057B7",
																					textAlign: "right"
																				},
																				children: [numberText(row.maxDemand), " MW"]
																			})
																		]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		style: {
																			border: "1px solid #E2E8F0",
																			borderRadius: "8px",
																			padding: "7px",
																			backgroundColor: "#FFFFFF",
																			boxShadow: "0 6px 14px rgba(15,23,42,0.06)"
																		},
																		children: [
																			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																				style: {
																					display: "flex",
																					justifyContent: "space-between",
																					alignItems: "center",
																					marginBottom: "6px"
																				},
																				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																					style: {
																						fontSize: "11px",
																						fontWeight: 900,
																						color: "#022726"
																					},
																					children: section.state
																				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																					style: {
																						fontSize: "10px",
																						color: "#475569"
																					},
																					children: row.time || "-"
																				})]
																			}),
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																				style: {
																					fontSize: "9px",
																					color: "#64748B",
																					fontWeight: 900,
																					textTransform: "uppercase",
																					marginBottom: "2px"
																				},
																				children: "Peak Demand Met"
																			}),
																			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																				style: {
																					fontSize: "16px",
																					lineHeight: 1.1,
																					color: "#059669",
																					fontWeight: 900,
																					marginBottom: "8px"
																				},
																				children: [numberText(row.maxDemand), " MW"]
																			}),
																			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																				style: {
																					display: "grid",
																					gridTemplateColumns: "1fr 1fr",
																					gap: "10px"
																				},
																				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																					style: {
																						fontSize: "9px",
																						color: "#64748B",
																						fontWeight: 900,
																						textTransform: "uppercase",
																						marginBottom: "3px",
																						borderBottom: "1px solid #E5E7EB"
																					},
																					children: "Internal Generation"
																				}), internalBreakup.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																					style: {
																						display: "flex",
																						justifyContent: "space-between",
																						alignItems: "center",
																						gap: "8px",
																						fontSize: "9.5px",
																						marginBottom: "2px"
																					},
																					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																						style: {
																							display: "flex",
																							alignItems: "center",
																							gap: "4px",
																							color: "#334155"
																						},
																						children: [
																							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: {
																								width: "7px",
																								height: "7px",
																								borderRadius: "50%",
																								backgroundColor: item.color,
																								display: "inline-block"
																							} }),
																							item.label,
																							":"
																						]
																					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																						style: { fontWeight: 900 },
																						children: [numberText(row[item.key], item.key === "solar" ? 1 : null), " MW"]
																					})]
																				}, item.key))] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																					style: {
																						fontSize: "9px",
																						color: "#64748B",
																						fontWeight: 900,
																						textTransform: "uppercase",
																						marginBottom: "3px",
																						borderBottom: "1px solid #E5E7EB"
																					},
																					children: "Portfolio & Deviation"
																				}), portfolioBreakup.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																					style: {
																						display: "flex",
																						justifyContent: "space-between",
																						alignItems: "center",
																						gap: "8px",
																						fontSize: "9.5px",
																						marginBottom: "2px"
																					},
																					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																						style: {
																							display: "flex",
																							alignItems: "center",
																							gap: "4px",
																							color: "#334155"
																						},
																						children: [
																							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: {
																								width: "7px",
																								height: "7px",
																								borderRadius: "50%",
																								backgroundColor: item.color,
																								display: "inline-block"
																							} }),
																							item.label,
																							":"
																						]
																					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																						style: {
																							fontWeight: 900,
																							color: item.key === "deviation" && Number(row[item.key] || 0) < 0 ? "#DC2626" : "#111827"
																						},
																						children: [numberText(row[item.key], item.key === "deviation" ? 1 : null), " MW"]
																					})]
																				}, item.key))] })]
																			})
																		]
																	})]
																}, `${section.state}-${row.label}-bar`);
															})
														]
													})] })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													style: {
														textAlign: "center",
														color: "#F97316",
														fontWeight: 900,
														fontSize: "13px",
														margin: "8px 0"
													},
													children: section.title
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
													style: {
														borderCollapse: "collapse",
														width: "100%",
														tableLayout: "fixed",
														fontSize: "9px",
														fontWeight: 900
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { style: {
															border: "1px solid #111",
															padding: "4px",
															width: "15%"
														} }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																backgroundColor: "#9DC3E6",
																border: "1px solid #111",
																padding: "4px"
															},
															children: "Max Demand Met"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																backgroundColor: "#F4B6B6",
																border: "1px solid #111",
																padding: "4px"
															},
															children: "Date time"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																backgroundColor: "#FFFF00",
																border: "1px solid #111",
																padding: "4px"
															},
															children: "Own Gen"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																backgroundColor: "#00D7A7",
																border: "1px solid #111",
																padding: "4px"
															},
															children: "ISGS Schedule"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																backgroundColor: "#00D7A7",
																border: "1px solid #111",
																padding: "4px"
															},
															children: "GNA (inc. REMC) Schedule"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																backgroundColor: "#00D7A7",
																border: "1px solid #111",
																padding: "4px"
															},
															children: "T-GNA (inc. REMC) Schedule"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																backgroundColor: "#00D7A7",
																border: "1px solid #111",
																padding: "4px"
															},
															children: "iDAM Schedule"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																backgroundColor: "#00D7A7",
																border: "1px solid #111",
																padding: "4px"
															},
															children: "RTM Schedule"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																backgroundColor: "#00D7A7",
																border: "1px solid #111",
																padding: "4px"
															},
															children: "Net Drawl Schedule"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																backgroundColor: "#FFFF00",
																border: "1px solid #111",
																padding: "4px"
															},
															children: "Deviation"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																border: "1px solid #111",
																padding: "4px"
															},
															children: "Act Drawl"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															style: {
																border: "1px solid #111",
																padding: "4px"
															},
															children: "Remarks"
														})
													] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: section.comparisonRows.map((row, rowIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															border: "1px solid #111",
															padding: "3px",
															textAlign: "center"
														},
														children: row.label
													}), [
														["maxDemand", (value) => numberText(value)],
														["dateTime", (value) => value || "-"],
														["ownGen", (value) => numberText(value)],
														["isgs", (value) => numberText(value)],
														["gna", (value) => numberText(value)],
														["tgna", (value) => numberText(value)],
														["idam", (value) => numberText(value)],
														["rtm", (value) => numberText(value)],
														["netDrawl", (value) => numberText(value)],
														["deviation", (value) => numberText(value)],
														["actDrawl", (value) => numberText(value)],
														["remarks", (value) => value || ""]
													].map(([key, formatter]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														style: {
															border: "1px solid #111",
															padding: "3px",
															textAlign: "center"
														},
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableValue, {
															editing,
															value: row[key],
															onChange: (value) => setStateComparisonCell(sectionIndex, rowIndex, key, value),
															formatter
														})
													}, key))] }, `${section.state}-${row.label}`)) })]
												})
											]
										}, section.state);
									})
								})
							]
						})
					})
				]
			})
		})
	}), unitModalType && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "modal fade show d-block",
		style: {
			backgroundColor: "rgba(15, 23, 42, 0.55)",
			backdropFilter: "blur(3px)",
			zIndex: 1060
		},
		tabIndex: "-1",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "modal-dialog modal-xl modal-dialog-centered",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "modal-content border-0 shadow-lg",
				style: {
					borderRadius: "16px",
					overflow: "hidden"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "modal-header border-0",
						style: {
							background: unitModalType === "restored" ? "#065F46" : "#991B1B",
							color: "#fff"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
							className: "modal-title fw-bold mb-0",
							children: unitModalType === "restored" ? "Units Brought on Bar" : "Units Went out of Bar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "small mb-0 opacity-75",
							children: ["Generation outage change unit details for ", label]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn-close btn-close-white",
							onClick: () => setUnitModalType(null),
							"aria-label": "Close"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "modal-body p-0",
						children: (() => {
							const rows = activeData.generation?.[unitModalType] || [];
							if (!rows.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center text-muted py-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-0 fw-semibold",
									children: "No units in this list."
								})
							});
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "table-responsive",
								style: {
									maxHeight: "520px",
									overflowY: "auto"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "table table-hover align-middle mb-0",
									style: { fontSize: "0.78rem" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										style: {
											position: "sticky",
											top: 0,
											zIndex: 2
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
											"Unit",
											"Unit No.",
											"MW",
											"Location",
											"Owner",
											"Fuel",
											"Outage Type",
											"Outage",
											"Restoration",
											"Tentative Restoration",
											"Reason"
										].map((heading) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: heading === "Unit" || heading === "Reason" ? "text-start" : "text-center",
											style: {
												backgroundColor: "#E3F1D5",
												color: "#022726",
												whiteSpace: "nowrap"
											},
											children: heading
										}, heading)) })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "text-start fw-bold text-dark",
											children: row.element_name || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "text-center",
											children: row.unit_number ?? "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "text-end fw-bold",
											children: Number(row.installed_capacity || 0).toLocaleString()
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "text-center",
											children: row.location || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "text-center",
											children: row.owner_name || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "text-center",
											children: row.fuel || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "text-center",
											children: row.outage_type || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "text-center",
											children: row.outage_date ? `${row.outage_date} ${row.outage_time || ""}` : "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "text-center",
											children: row.revival_date ? `${row.revival_date} ${row.revival_time || ""}` : "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "text-center",
											children: row.expected_revival_date ? `${row.expected_revival_date} ${row.expected_revival_time || ""}` : "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "text-start text-secondary",
											children: row.reason || "-"
										})
									] }, row.id || `${row.element_name}-${index}`)) })]
								})
							});
						})()
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "modal-footer border-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn btn-sm btn-outline-secondary",
							onClick: () => setUnitModalType(null),
							children: "Close"
						})
					})
				]
			})
		})
	})] });
}
export { PSPHighlightsReport as default };
