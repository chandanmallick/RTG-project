import { I as createLucideIcon, Jn as __toESM, Jt as Paper, Nt as Chip, Ot as InputBase, Q as Select, St as Box, Un as require_react, Ut as IconButton, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, dt as FormControl, ft as DialogTitle, g as RefreshCw, ht as Dialog, mt as DialogActions, n as AppShell, pt as DialogContent, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Grid } from "./Grid-BMhnBgjb.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as Tooltip } from "./Tooltip-DEgxCZ9V.js";
import { t as History } from "./history-DBRWLOrn.js";
import { t as Save } from "./save-MLaMCxoA.js";
import { t as Send } from "./send-klUcWFlD.js";
import { t as Sparkles } from "./sparkles-CLwXdRlI.js";
import { t as Trash2 } from "./trash-2-woUC0FPC.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as ChevronRight } from "./chevron-right-BqE9wYS4.js";
import { t as SpecialEventRoster } from "./SpecialEventRoster-D_LOwOMj.js";
import { t as GlassCard } from "./GlassCard-B5KdjJDE.js";
import { t as crewApi } from "./crewApi-CDKO4ERT.js";
// node_modules/lucide-react/dist/esm/icons/calendar-check.js
/**
* lucide-react v0.284.0 - ISC
*/
var CalendarCheck = createLucideIcon("CalendarCheck", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "4",
		rx: "2",
		ry: "2",
		key: "eu3xkr"
	}],
	["line", {
		x1: "16",
		x2: "16",
		y1: "2",
		y2: "6",
		key: "m3sa8f"
	}],
	["line", {
		x1: "8",
		x2: "8",
		y1: "2",
		y2: "6",
		key: "18kwsl"
	}],
	["line", {
		x1: "3",
		x2: "21",
		y1: "10",
		y2: "10",
		key: "xt86sb"
	}],
	["path", {
		d: "m9 16 2 2 4-4",
		key: "19s6y9"
	}]
]);
// src/pages/crew/CrewDutyRoster.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var DUTIES = [
	"E1",
	"E2",
	"M1",
	"M2",
	"N1",
	"N2",
	"O1",
	"O2"
];
var DEFAULT_INSTRUCTIONS = `1. Shift Timing: Morning Shift (08:30-14:30hrs), Evening Shift (14:30-20:30hrs), Night Shift (20:30-08:30hrs [Next day]).
2. Shri Debashis Mondal, Shri Akash Kumar Modi, Shri Sumanta Sadhukhan & Shri SSK Suman shall report to Control Room 15 minutes before the commencement of shift duty to note the salient status of the Grid from the previous shift and may leave 15 minutes`;
var DEFAULT_DISTRIBUTION = `1. DGM(HR)/GM(F&A)/GM(IT)/GM(SO)/CGM(MO & Logistics)/ED-ERLDC, Kolkata.
2. All Shift Charge Engineers, ERLDC, Kolkata.
3. Security In-Charge, ERLDC: 4 copies`;
var DEFAULT_HEADER = {
	organizationHindi: "ग्रिड कंट्रोलर ऑफ इंडिया लिमिटेड (ग्रिड-इंडिया)",
	officeHindi: "पूर्वी क्षेत्रीय भार प्रेषण केंद्र, कोलकाता",
	organizationEnglish: "Grid Controller of India Limited (GRID-INDIA)",
	officeEnglish: "EASTERN REGIONAL LOAD DESPATCH CENTRE, KOLKATA",
	rosterTitle: "CONTROL ROOM SHIFT DUTY ROSTER"
};
var rosterHeader = (value) => {
	const val = value || {};
	return {
		organizationHindi: val.organizationHindi || DEFAULT_HEADER.organizationHindi,
		officeHindi: val.officeHindi || DEFAULT_HEADER.officeHindi,
		organizationEnglish: val.organizationEnglish || DEFAULT_HEADER.organizationEnglish,
		officeEnglish: val.officeEnglish || DEFAULT_HEADER.officeEnglish,
		rosterTitle: val.rosterTitle || DEFAULT_HEADER.rosterTitle
	};
};
var today = () => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
var addDays = (date, amount) => {
	const value = /* @__PURE__ */ new Date(`${date}T00:00:00`);
	value.setDate(value.getDate() + amount);
	return value.toISOString().slice(0, 10);
};
var formatPrintDate = (date) => (/* @__PURE__ */ new Date(`${date}T00:00:00`)).toLocaleDateString("en-GB", {
	day: "2-digit",
	month: "2-digit",
	year: "numeric"
});
var dutyColor = (duty) => ({
	E1: ["#FFF7ED", "#9A3412"],
	E2: ["#FFEDD5", "#9A3412"],
	M1: ["#E0F2FE", "#075985"],
	M2: ["#DBEAFE", "#1E40AF"],
	N1: ["#ECFDF5", "#065F46"],
	N2: ["#D1FAE5", "#065F46"],
	O1: ["#FEE2E2", "#991B1B"],
	O2: ["#FFE4E6", "#9F1239"]
})[duty] || ["#F8FAFC", "#475569"];
var employeeKey = (item) => String(item?.employeeId || item?.userId || item?.id || "");
var resolveAuthorityId = (authority, people) => {
	if (!authority) return "";
	const storedId = String(authority.employeeId || authority.userId || authority.id || "");
	const idMatch = people.find((item) => employeeKey(item) === storedId);
	if (idMatch) return employeeKey(idMatch);
	const nameMatch = people.find((item) => item.name && authority.name && item.name.trim().toLowerCase() === authority.name.trim().toLowerCase());
	return nameMatch ? employeeKey(nameMatch) : "";
};
function CrewDutyRoster() {
	const [specialEventOpen, setSpecialEventOpen] = (0, import_react.useState)(false);
	const [startDate, setStartDate] = (0, import_react.useState)(today());
	const [endDate, setEndDate] = (0, import_react.useState)(addDays(today(), 7));
	const [rosterData, setRosterData] = (0, import_react.useState)([]);
	const [employees, setEmployees] = (0, import_react.useState)([]);
	const [groups, setGroups] = (0, import_react.useState)([]);
	const [history, setHistory] = (0, import_react.useState)([]);
	const [holidays, setHolidays] = (0, import_react.useState)([]);
	const [rosterId, setRosterId] = (0, import_react.useState)("");
	const [isFinal, setIsFinal] = (0, import_react.useState)(false);
	const [calendarPushed, setCalendarPushed] = (0, import_react.useState)(false);
	const [instructions, setInstructions] = (0, import_react.useState)(DEFAULT_INSTRUCTIONS);
	const [distribution, setDistribution] = (0, import_react.useState)("");
	const [header, setHeader] = (0, import_react.useState)(DEFAULT_HEADER);
	const [lastPublishedRoster, setLastPublishedRoster] = (0, import_react.useState)(null);
	const [publishedSigner, setPublishedSigner] = (0, import_react.useState)(null);
	const [signedBy, setSignedBy] = (0, import_react.useState)("");
	const [leaveAuthority, setLeaveAuthority] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)(null);
	const [historyOpen, setHistoryOpen] = (0, import_react.useState)(false);
	const formatBilingual = (english, hindi) => {
		const en = String(english || "").trim();
		const hi = String(hindi || "").trim();
		if (en && hi) return `${en} / ${hi}`;
		return en || hi || "";
	};
	const formatPrintDateRange = (start, end) => {
		const format = (d) => {
			const dateObj = /* @__PURE__ */ new Date(`${d}T00:00:00`);
			return `${String(dateObj.getDate()).padStart(2, "0")}-${[
				"JAN",
				"FEB",
				"MAR",
				"APR",
				"MAY",
				"JUN",
				"JUL",
				"AUG",
				"SEP",
				"OCT",
				"NOV",
				"DEC"
			][dateObj.getMonth()]}-${dateObj.getFullYear()}`;
		};
		return `${format(start)} to ${format(end)}`;
	};
	const getPrintGenerationTime = () => {
		const now = /* @__PURE__ */ new Date();
		return `${String(now.getDate()).padStart(2, "0")}-${String(now.getMonth() + 1).padStart(2, "0")}-${now.getFullYear()} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
	};
	const loadReferenceData = async () => {
		const [peopleResult, recordsResult, groupsResult, previousResult] = await Promise.allSettled([
			crewApi.employees(),
			crewApi.rosters(),
			crewApi.groups(),
			crewApi.previousFinalRoster()
		]);
		const loadedPeople = peopleResult.status === "fulfilled" ? peopleResult.value || [] : [];
		if (peopleResult.status === "fulfilled") setEmployees(loadedPeople);
		if (recordsResult.status === "fulfilled") setHistory(recordsResult.value || []);
		if (groupsResult.status === "fulfilled") setGroups(groupsResult.value || []);
		if (previousResult.status === "fulfilled") {
			const previousFinal = previousResult.value || null;
			setLastPublishedRoster(previousFinal || null);
			setPublishedSigner(previousFinal?.signedBy || null);
			setHeader((current) => rosterHeader(previousFinal?.header || current));
			if (!instructions || instructions === DEFAULT_INSTRUCTIONS) setInstructions(previousFinal?.instructions || DEFAULT_INSTRUCTIONS);
			if (!distribution) setDistribution(previousFinal?.distribution || DEFAULT_DISTRIBUTION);
			if (!signedBy) setSignedBy(resolveAuthorityId(previousFinal?.signedBy, loadedPeople));
			if (!leaveAuthority) setLeaveAuthority(resolveAuthorityId(previousFinal?.leaveAuthority, loadedPeople));
		}
		const failedRequired = [
			peopleResult,
			recordsResult,
			groupsResult
		].find((result) => result.status === "rejected");
		if (failedRequired) setMessage({
			severity: "error",
			text: failedRequired.reason?.response?.data?.detail || "Some crew roster reference data could not be loaded."
		});
	};
	(0, import_react.useEffect)(() => {
		loadReferenceData();
	}, []);
	const dates = (0, import_react.useMemo)(() => rosterData[0] ? Object.keys(rosterData[0].data || {}) : [], [rosterData]);
	const holidayByDate = (0, import_react.useMemo)(() => Object.fromEntries((holidays || []).map((item) => [item.date, item.holidayName || "Holiday"])), [holidays]);
	(0, import_react.useEffect)(() => {
		const startYear = Number(String(startDate).slice(0, 4));
		const endYear = Number(String(endDate).slice(0, 4));
		const years = Array.from(/* @__PURE__ */ new Set([startYear, endYear])).filter(Boolean);
		Promise.all(years.map((year) => crewApi.holidays(year))).then((results) => setHolidays(results.flat())).catch(() => setHolidays([]));
	}, [startDate, endDate]);
	const person = (id) => employees.find((item) => employeeKey(item) === String(id)) || null;
	const notify = (severity, text) => setMessage({
		severity,
		text
	});
	(/* @__PURE__ */ new Date()).toLocaleString("en-GB", {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	});
	const signingAuthority = {
		...publishedSigner || {},
		...person(signedBy) || {}
	};
	const generate = async () => {
		setBusy(true);
		setMessage(null);
		try {
			const generated = await crewApi.generateRoster({
				startDate,
				endDate
			});
			setRosterData(generated);
			setRosterId("");
			setIsFinal(false);
			setCalendarPushed(false);
			if (!instructions || instructions === DEFAULT_INSTRUCTIONS) setInstructions(lastPublishedRoster?.instructions || DEFAULT_INSTRUCTIONS);
			if (!distribution) setDistribution(lastPublishedRoster?.distribution || DEFAULT_DISTRIBUTION);
			notify("success", "Roster generated from the configured eight-day duty cycle.");
		} catch (error) {
			notify("error", error.response?.data?.detail || "Roster generation failed.");
		} finally {
			setBusy(false);
		}
	};
	const save = async (makeFinal) => {
		if (!rosterData.length) return notify("warning", "Generate or load a roster first.");
		if (makeFinal && !window.confirm("Save this roster as final? It cannot be edited or deleted afterwards.")) return;
		setBusy(true);
		setMessage(null);
		try {
			const response = await crewApi.saveRoster({
				rosterId: rosterId || void 0,
				startDate,
				endDate,
				data: rosterData,
				header,
				instructions,
				distribution,
				signedBy: person(signedBy),
				leaveAuthority: person(leaveAuthority),
				isFinal: makeFinal
			});
			setRosterId(response.rosterId);
			setIsFinal(makeFinal);
			setCalendarPushed(false);
			notify("success", response.message);
			await loadReferenceData();
		} catch (error) {
			notify("error", error.response?.data?.detail || "Unable to save the roster.");
		} finally {
			setBusy(false);
		}
	};
	const loadRoster = async (id) => {
		setBusy(true);
		try {
			const record = await crewApi.roster(id);
			setStartDate(record.startDate);
			setEndDate(record.endDate);
			setRosterData(record.data || []);
			setInstructions(record.instructions || lastPublishedRoster?.instructions || DEFAULT_INSTRUCTIONS);
			setDistribution(record.distribution || lastPublishedRoster?.distribution || DEFAULT_DISTRIBUTION);
			setHeader(rosterHeader(record.header || lastPublishedRoster?.header));
			setPublishedSigner(record.signedBy || lastPublishedRoster?.signedBy || null);
			setSignedBy(resolveAuthorityId(record.signedBy, employees));
			setLeaveAuthority(resolveAuthorityId(record.leaveAuthority, employees));
			setRosterId(id);
			setIsFinal(record.isFinal);
			setCalendarPushed(record.calendarPushed);
			setHistoryOpen(false);
			notify("success", `Loaded ${record.isFinal ? "final" : "draft"} roster.`);
		} catch (error) {
			notify("error", error.response?.data?.detail || "Unable to load roster.");
		} finally {
			setBusy(false);
		}
	};
	const remove = async (id) => {
		if (!window.confirm("Delete this draft roster?")) return;
		try {
			const response = await crewApi.deleteRoster(id);
			notify("success", response.message);
			await loadReferenceData();
		} catch (error) {
			notify("error", error.response?.data?.detail || "Unable to delete roster.");
		}
	};
	const push = async () => {
		if (!rosterId) return notify("warning", "Save the roster as draft or final before publishing it.");
		const rosterType = isFinal ? "final" : "draft";
		if (!window.confirm(`Publish this ${rosterType} roster to the duty calendar?`)) return;
		setBusy(true);
		try {
			const response = await crewApi.pushRoster(rosterId);
			setCalendarPushed(true);
			notify("success", response.message);
			await loadReferenceData();
		} catch (error) {
			notify("error", error.response?.data?.detail || "Unable to publish roster.");
		} finally {
			setBusy(false);
		}
	};
	const updateDuty = (groupIndex, date, value) => setRosterData((current) => current.map((group, index) => index === groupIndex ? {
		...group,
		data: {
			...group.data,
			[date]: value
		}
	} : group));
	const groupsToDisplay = (0, import_react.useMemo)(() => {
		if (rosterData && rosterData.length) return rosterData.map((group) => ({
			groupName: group.groupName,
			shiftInCharge: group.shiftInCharge,
			members: group.members || []
		}));
		return groups.filter((g) => g.isActive).map((group) => ({
			groupName: group.groupName,
			shiftInCharge: group.shiftInCharge,
			members: group.members || []
		}));
	}, [rosterData, groups]);
	const isGenerateDisabled = busy || isFinal || !startDate || !endDate;
	const isSaveDraftDisabled = busy || isFinal || !rosterData.length;
	const isSaveFinalDisabled = busy || isFinal || !rosterData.length;
	const isPublishDraftDisabled = busy || !rosterId || isFinal || calendarPushed;
	const isDownloadDisabled = !rosterData.length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: specialEventOpen,
			onClose: () => setSpecialEventOpen(false),
			fullWidth: true,
			maxWidth: "lg",
			slotProps: { paper: { sx: {
				borderRadius: "24px !important",
				background: "#F4F3FF !important"
			} } },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
				sx: {
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					fontWeight: 900
				},
				children: ["Special Event roster", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => setSpecialEventOpen(false),
					children: "Close"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
				sx: { p: {
					xs: 1.5,
					md: 3
				} },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						display: "grid",
						gridTemplateColumns: {
							xs: "1fr",
							md: "220px minmax(0,1fr)"
						},
						gap: 2.5
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						sx: {
							p: 2.5,
							borderRadius: "20px !important",
							background: "linear-gradient(155deg,#EEEBFF,#DCECFB) !important",
							alignSelf: "start"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11,
									fontWeight: 900,
									color: "#6555C0",
									letterSpacing: 1,
									mb: 2
								},
								children: "EVENT PLANNING"
							}),
							[
								"Dates & department",
								"Announce event",
								"Block leave",
								"Review staffing"
							].map((label, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "flex",
									alignItems: "center",
									gap: 1.2,
									py: 1.6,
									borderBottom: index < 3 ? "1px solid #CBC5EF" : void 0
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										width: 30,
										height: 30,
										flexShrink: 0,
										borderRadius: "50%",
										bgcolor: index === 0 ? "#5C43DC" : "#FFF",
										color: index === 0 ? "#FFF" : "#6555C0",
										display: "grid",
										placeItems: "center",
										fontWeight: 850
									},
									children: index + 1
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 13,
										fontWeight: 800
									},
									children: label
								})]
							}, label)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									mt: 2,
									fontSize: 12,
									color: "#756A99",
									lineHeight: 1.7
								},
								children: "Announce first. Enable the leave restriction separately when ready."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: { minWidth: 0 },
						children: specialEventOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpecialEventRoster, {})
					})]
				})
			})]
		}),
		!!rosterData.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "crew-roster-print",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
					className: "crew-roster-print-header",
					style: {
						width: "100%",
						borderCollapse: "collapse",
						borderBottom: "1.5px solid #000000",
						marginBottom: "4px",
						paddingBottom: "2px"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							style: {
								width: "95px",
								verticalAlign: "middle",
								textAlign: "left",
								padding: 0
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/logo.png",
								alt: "GRID-INDIA",
								style: {
									width: "82px",
									height: "auto",
									display: "block"
								},
								onError: (e) => e.target.style.display = "none"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							style: {
								textAlign: "center",
								verticalAlign: "middle",
								padding: 0
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										fontSize: "11px",
										fontWeight: "bold",
										color: "#003366",
										lineHeight: "1.25",
										fontFamily: "\"Nirmala UI\", \"Noto Sans Devanagari\", Arial, sans-serif"
									},
									children: header?.organizationHindi || DEFAULT_HEADER.organizationHindi
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										fontSize: "9.5px",
										fontWeight: "bold",
										color: "#003366",
										lineHeight: "1.2",
										fontFamily: "\"Nirmala UI\", \"Noto Sans Devanagari\", Arial, sans-serif"
									},
									children: header?.officeHindi || DEFAULT_HEADER.officeHindi
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										fontSize: "10.5px",
										fontWeight: "bold",
										color: "#003366",
										lineHeight: "1.2",
										marginTop: "1px",
										fontFamily: "Arial, sans-serif"
									},
									children: header?.organizationEnglish || DEFAULT_HEADER.organizationEnglish
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										fontSize: "9.5px",
										fontWeight: "bold",
										color: "#003366",
										lineHeight: "1.2",
										fontFamily: "Arial, sans-serif"
									},
									children: header?.officeEnglish || DEFAULT_HEADER.officeEnglish
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										fontSize: "13px",
										fontWeight: 800,
										color: "#0056B3",
										marginTop: "2px",
										letterSpacing: "0.5px",
										fontFamily: "Arial, sans-serif"
									},
									children: header?.rosterTitle || DEFAULT_HEADER.rosterTitle
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { style: { width: "95px" } })
					] }) })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						fontSize: "10.5px",
						fontWeight: "bold",
						color: "#000000",
						marginBottom: "5px",
						fontFamily: "Arial, sans-serif"
					},
					children: ["Period: ", formatPrintDateRange(startDate, endDate)]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					"data-crew-table-tools": "off",
					className: "crew-roster-print-table",
					style: {
						width: "100%",
						borderCollapse: "collapse",
						tableLayout: "fixed",
						fontSize: "8.5px",
						fontFamily: "Arial, sans-serif"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						style: {
							border: "1px solid #000000",
							padding: "2.5px 1px",
							background: "#E8E8E8",
							fontWeight: 800,
							textAlign: "center",
							width: "55px"
						},
						children: "Group"
					}), dates.map((date) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", {
						title: holidayByDate[date] || void 0,
						style: {
							border: "1px solid #000000",
							borderBottom: holidayByDate[date] ? "3px solid #A855F7" : "1px solid #000000",
							padding: "2.5px 1px",
							background: holidayByDate[date] ? "#F3E8FF" : "#E8E8E8",
							color: holidayByDate[date] ? "#581C87" : "#000000",
							fontWeight: 800,
							textAlign: "center"
						},
						children: [(/* @__PURE__ */ new Date(`${date}T00:00:00`)).getDate(), holidayByDate[date] ? " H" : ""]
					}, `print-head-${date}`))] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rosterData.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						style: {
							border: "1px solid #000000",
							padding: "3px 1px",
							fontWeight: 800,
							background: "#F5F5F5",
							textAlign: "center",
							width: "55px",
							fontSize: "8.5px"
						},
						children: group.groupName
					}), dates.map((date) => {
						const duty = group.data?.[date] || "";
						let printBg = "#FFFFFF";
						if (duty.startsWith("E")) printBg = "#FFF2CC";
						if (duty.startsWith("M")) printBg = "#DDEBF7";
						if (duty.startsWith("N")) printBg = "#E2F0D9";
						if (duty.startsWith("O")) printBg = "#FCE4D6";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							style: {
								border: "1px solid #000000",
								padding: "3px 1px",
								textAlign: "center",
								fontWeight: 800,
								backgroundColor: printBg,
								boxShadow: holidayByDate[date] ? "inset 3px 0 #A855F7" : void 0,
								color: "#000000",
								fontSize: "8.5px"
							},
							children: duty || "-"
						}, `print-${group.groupName}-${date}`);
					})] }, `print-${group.groupName}`)) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "crew-roster-print-group-details",
					style: {
						marginTop: "6px",
						display: "grid",
						gridTemplateColumns: "repeat(4, 1fr)",
						gap: "6px",
						fontFamily: "Arial, sans-serif"
					},
					children: groupsToDisplay.map((group, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							border: "1px solid #CCCCCC",
							borderRadius: "3px",
							overflow: "hidden",
							fontSize: "7.5px",
							lineHeight: "1.2",
							background: "#FFFFFF"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "crew-roster-print-group-title",
							style: {
								backgroundColor: "#E2F0D9",
								borderBottom: "1px solid #CCCCCC",
								padding: "2px 4px",
								fontWeight: "bold",
								fontSize: "9.5px",
								color: "#000000"
							},
							children: group.groupName
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: { padding: "3px 5px" },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "crew-roster-print-label",
									style: {
										fontWeight: "bold",
										marginBottom: "1px",
										fontSize: "8px",
										color: "#000000"
									},
									children: "Shift Incharge:"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "crew-roster-print-person",
									style: {
										marginBottom: "3px",
										color: "#000000",
										fontSize: "7.5px",
										lineHeight: "1.2"
									},
									children: group.shiftInCharge ? `${group.shiftInCharge.name} - (${group.shiftInCharge.employeeId}) - ${group.shiftInCharge.designation}` : "Not assigned"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "crew-roster-print-label",
									style: {
										fontWeight: "bold",
										marginBottom: "1px",
										fontSize: "8px",
										color: "#000000"
									},
									children: "Members:"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										display: "flex",
										flexDirection: "column",
										gap: "0.5px"
									},
									children: [(group.members || []).map((member, mIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "crew-roster-print-person",
										style: {
											color: "#000000",
											fontSize: "7.5px",
											lineHeight: "1.2"
										},
										children: [
											mIdx + 1,
											". ",
											member.name,
											" (",
											member.designation,
											") - ",
											member.employeeId
										]
									}, member.employeeId)), (!group.members || group.members.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											color: "#999999",
											fontStyle: "italic",
											fontSize: "7.5px"
										},
										children: "No members"
									})]
								})
							]
						})]
					}, group.groupName || idx))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "crew-roster-print-notes",
					style: {
						marginTop: "6px",
						fontSize: "7.5px",
						fontFamily: "\"Nirmala UI\", \"Noto Sans Devanagari\", Arial, sans-serif",
						color: "#000000"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						style: {
							fontSize: "8.5px",
							color: "#000000",
							fontWeight: "bold"
						},
						children: "विशेष निर्देश / Special Instructions:"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: { marginTop: "2px" },
						children: (instructions || lastPublishedRoster?.instructions || DEFAULT_INSTRUCTIONS).split("\n").map((line, lIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: {
								marginBottom: "1.5px",
								lineHeight: "1.25",
								color: "#000000",
								fontSize: "7.5px"
							},
							children: line
						}, lIdx))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "crew-roster-print-bottom-row",
					style: {
						marginTop: "5px",
						display: "flex",
						justifyContent: "space-between",
						alignItems: "flex-end",
						gap: "15px",
						pageBreakInside: "avoid"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "crew-roster-print-distribution",
						style: {
							flex: 1,
							fontSize: "7.5px",
							fontFamily: "Arial, sans-serif"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							style: {
								fontSize: "8px",
								color: "#000000",
								display: "block",
								marginBottom: "1px"
							},
							children: "Distribution:"
						}), (distribution || lastPublishedRoster?.distribution || DEFAULT_DISTRIBUTION).split("\n").map((line, lIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: {
								marginBottom: "1px",
								lineHeight: "1.2",
								color: "#000000",
								fontSize: "7.5px"
							},
							children: line
						}, lIdx))]
					}), signedBy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "crew-roster-print-signature-block",
						style: {
							textAlign: "right",
							fontFamily: "\"Nirmala UI\", \"Noto Sans Devanagari\", Arial, sans-serif",
							fontSize: "7.5px",
							minWidth: "220px",
							paddingRight: "8px",
							paddingTop: "26px"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "crew-roster-print-signature-name",
								style: {
									fontWeight: "bold",
									fontSize: "8.5px",
									marginBottom: "1px",
									color: "#000000"
								},
								children: formatBilingual(signingAuthority?.name, signingAuthority?.nameHindi)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									marginBottom: "1px",
									fontSize: "8px",
									color: "#000000"
								},
								children: formatBilingual(signingAuthority?.designation, signingAuthority?.designationHindi)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									fontSize: "8px",
									color: "#000000"
								},
								children: "ERLDC, GRID-INDIA"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "crew-roster-print-timestamp",
					style: {
						textAlign: "left",
						fontFamily: "Arial, sans-serif",
						fontSize: "7px",
						color: "#555555",
						marginTop: "3px",
						paddingLeft: "1px"
					},
					children: ["Generated on ", getPrintGenerationTime()]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			className: "crew-roster-screen-only",
			sx: {
				display: "flex",
				flexDirection: "column",
				gap: 2
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						display: "flex",
						alignItems: "center",
						gap: 2.2,
						p: 2.8,
						backgroundColor: "#FFFFFF",
						borderRadius: "16px",
						border: "1px solid #E2E8F0",
						boxShadow: "0 4px 20px rgba(15, 98, 76, 0.02)"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								width: 48,
								height: 48,
								borderRadius: "12px",
								backgroundColor: "#EBF3FC",
								color: "#0F6FDB",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								boxShadow: "0 4px 12px rgba(15, 111, 219, 0.15)"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, {
								size: 24,
								strokeWidth: 2.2
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: { flex: 1 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 24,
									fontWeight: 900,
									color: "#0F172A",
									letterSpacing: "-0.03em"
								},
								children: "Duty Roster"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 13,
									color: "#64748B",
									fontWeight: 550,
									mt: .2
								},
								children: "Generate and manage shift duties for control room staff"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1,
							alignItems: "center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => setSpecialEventOpen(true),
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 20 }),
									sx: {
										px: 2,
										py: 1.2,
										borderRadius: "14px !important",
										background: "linear-gradient(120deg,#5A3FDF,#8270EE) !important",
										color: "#FFF !important",
										textTransform: "none",
										boxShadow: "0 6px 18px #5A3FDF30"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: { textAlign: "left" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 13,
												fontWeight: 900
											},
											children: "Special Event roster"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 10,
												opacity: .85
											},
											children: "Announce ? Plan ? Manage"
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									label: isFinal ? "FINAL" : rosterId ? "DRAFT" : "UNSAVED",
									color: isFinal ? "success" : "default",
									sx: {
										fontWeight: 900,
										borderRadius: "6px"
									}
								}),
								calendarPushed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
										size: 14,
										style: { color: "#03624C" }
									}),
									label: "Published",
									sx: {
										fontWeight: 900,
										background: "#D1FAE5",
										color: "#03624C",
										borderRadius: "6px"
									}
								}),
								rosterId && !calendarPushed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: push,
									disabled: busy,
									variant: "contained",
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 15 }),
									sx: {
										borderRadius: 2.5,
										background: "#00A86B",
										textTransform: "none",
										fontWeight: 800,
										fontSize: 12.5,
										py: .6,
										"&:hover": { background: "#008B58" }
									},
									children: isFinal ? "Publish Final Roster" : "Publish Draft Roster"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => setHistoryOpen(true),
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { size: 15 }),
									variant: "outlined",
									sx: {
										borderRadius: 2.5,
										textTransform: "none",
										fontWeight: 800,
										fontSize: 12.5,
										py: .6,
										borderColor: "#CBD5E1",
										color: "#475569",
										"&:hover": {
											borderColor: "#94A3B8",
											backgroundColor: "#F8FAFC"
										}
									},
									children: "History"
								})
							]
						})
					]
				}),
				message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
					severity: message.severity,
					onClose: () => setMessage(null),
					sx: { borderRadius: "10px" },
					children: message.text
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						flexWrap: "wrap",
						gap: 3,
						p: 2.5,
						backgroundColor: "#FFFFFF",
						borderRadius: "16px",
						border: "1px solid #E2E8F0",
						boxShadow: "0 4px 20px rgba(15, 98, 76, 0.02)"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							border: "1.5px solid #CBD5E1",
							borderRadius: "8px",
							px: 2,
							py: .7,
							display: "flex",
							alignItems: "center",
							gap: 1.5,
							backgroundColor: "#FFFFFF",
							transition: "border-color 0.2s",
							"&:focus-within": { borderColor: "#03624C" }
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 9,
									fontWeight: 900,
									color: "#94A3B8",
									textTransform: "uppercase",
									lineHeight: 1
								},
								children: "Start Date"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputBase, {
								type: "date",
								value: startDate,
								onChange: (event) => setStartDate(event.target.value),
								disabled: isFinal,
								sx: {
									fontSize: 13.5,
									fontWeight: 700,
									color: "#334155",
									"& input": { py: .3 }
								}
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									color: "#94A3B8",
									fontWeight: 700
								},
								children: "→"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 9,
									fontWeight: 900,
									color: "#94A3B8",
									textTransform: "uppercase",
									lineHeight: 1
								},
								children: "End Date"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputBase, {
								type: "date",
								value: endDate,
								inputProps: { min: startDate },
								onChange: (event) => setEndDate(event.target.value),
								disabled: isFinal,
								sx: {
									fontSize: 13.5,
									fontWeight: 700,
									color: "#334155",
									"& input": { py: .3 }
								}
							})] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 2,
						alignItems: "center",
						flexWrap: "wrap",
						useFlexGap: true,
						sx: { gap: 2 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "flex",
									borderRadius: "8px",
									overflow: "hidden",
									border: `1.5px solid ${isGenerateDisabled ? "#CBD5E1" : "#3F51B5"}`,
									boxShadow: isGenerateDisabled ? "none" : "0 3px 10px rgba(63, 81, 181, 0.15)",
									height: 42
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: generate,
									disabled: isGenerateDisabled,
									sx: {
										backgroundColor: "#3F51B5",
										color: "#FFFFFF",
										fontWeight: 800,
										fontSize: 13.5,
										px: 3,
										borderRadius: "0px",
										textTransform: "none",
										"&:hover": { backgroundColor: "#303F9F" },
										"&.Mui-disabled": {
											backgroundColor: "#F1F5F9",
											color: "#94A3B8"
										}
									},
									children: busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
										size: 16,
										color: "inherit"
									}) : "GENERATE"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										width: 36,
										backgroundColor: isGenerateDisabled ? "#F1F5F9" : "#FFFFFF",
										borderLeft: `1.5px solid ${isGenerateDisabled ? "#CBD5E1" : "#3F51B5"}`,
										color: isGenerateDisabled ? "#94A3B8" : "#3F51B5",
										fontWeight: 800,
										fontSize: 14
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 16 })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "flex",
									borderRadius: "8px",
									overflow: "hidden",
									border: `1.5px solid ${isSaveDraftDisabled ? "#CBD5E1" : "#F59F00"}`,
									boxShadow: isSaveDraftDisabled ? "none" : "0 3px 10px rgba(245, 159, 0, 0.15)",
									height: 42
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => save(false),
									disabled: isSaveDraftDisabled,
									sx: {
										backgroundColor: "#F59F00",
										color: "#FFFFFF",
										fontWeight: 800,
										fontSize: 13.5,
										px: 2.5,
										borderRadius: "0px",
										textTransform: "none",
										"&:hover": { backgroundColor: "#D98200" },
										"&.Mui-disabled": {
											backgroundColor: "#F1F5F9",
											color: "#94A3B8"
										}
									},
									children: "SAVE DRAFT"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										width: 36,
										backgroundColor: isSaveDraftDisabled ? "#F1F5F9" : "#FFFFFF",
										borderLeft: `1.5px solid ${isSaveDraftDisabled ? "#CBD5E1" : "#F59F00"}`,
										color: isSaveDraftDisabled ? "#94A3B8" : "#F59F00",
										fontWeight: 800
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 16 })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: push,
								disabled: isPublishDraftDisabled,
								variant: "contained",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 16 }),
								sx: {
									height: 42,
									px: 2.4,
									borderRadius: "8px",
									backgroundColor: "#0057B7",
									color: "#FFFFFF",
									fontWeight: 800,
									fontSize: 13,
									textTransform: "none",
									boxShadow: isPublishDraftDisabled ? "none" : "0 3px 10px rgba(0, 87, 183, 0.18)",
									"&:hover": { backgroundColor: "#00479A" },
									"&.Mui-disabled": {
										backgroundColor: "#F1F5F9",
										color: "#94A3B8"
									}
								},
								children: calendarPushed && !isFinal ? "DRAFT PUBLISHED" : "PUBLISH DRAFT"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "flex",
									borderRadius: "8px",
									overflow: "hidden",
									border: `1.5px solid ${isSaveFinalDisabled ? "#CBD5E1" : "#8E9AA8"}`,
									boxShadow: isSaveFinalDisabled ? "none" : "0 3px 10px rgba(0, 0, 0, 0.05)",
									height: 42
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => save(true),
									disabled: isSaveFinalDisabled,
									sx: {
										backgroundColor: "#8E9AA8",
										color: "#FFFFFF",
										fontWeight: 800,
										fontSize: 13.5,
										px: 2.5,
										borderRadius: "0px",
										textTransform: "none",
										"&:hover": { backgroundColor: "#717E8C" },
										"&.Mui-disabled": {
											backgroundColor: "#F1F5F9",
											color: "#94A3B8"
										}
									},
									children: "SAVE FINAL"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										width: 36,
										backgroundColor: isSaveFinalDisabled ? "#F1F5F9" : "#FFFFFF",
										borderLeft: `1.5px solid ${isSaveFinalDisabled ? "#CBD5E1" : "#8E9AA8"}`,
										color: isSaveFinalDisabled ? "#94A3B8" : "#8E9AA8",
										fontWeight: 800
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 16 })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "flex",
									borderRadius: "8px",
									overflow: "hidden",
									border: `1.5px solid ${isDownloadDisabled ? "#CBD5E1" : "#9C27B0"}`,
									boxShadow: isDownloadDisabled ? "none" : "0 3px 10px rgba(156, 39, 176, 0.15)",
									height: 42
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => window.print(),
									disabled: isDownloadDisabled,
									sx: {
										backgroundColor: "#9C27B0",
										color: "#FFFFFF",
										fontWeight: 800,
										fontSize: 13.5,
										px: 2.5,
										borderRadius: "0px",
										textTransform: "none",
										"&:hover": { backgroundColor: "#7B1FA2" },
										"&.Mui-disabled": {
											backgroundColor: "#F1F5F9",
											color: "#94A3B8"
										}
									},
									children: "DOWNLOAD"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										width: 36,
										backgroundColor: isDownloadDisabled ? "#F1F5F9" : "#FFFFFF",
										borderLeft: `1.5px solid ${isDownloadDisabled ? "#CBD5E1" : "#9C27B0"}`,
										color: isDownloadDisabled ? "#94A3B8" : "#9C27B0",
										fontWeight: 800
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 })
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						p: 2.5,
						backgroundColor: "#FFFFFF",
						borderRadius: "16px",
						border: "1px solid #D7E3F7"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: {
							xs: "column",
							sm: "row"
						},
						alignItems: { sm: "center" },
						justifyContent: "space-between",
						gap: 1,
						mb: 2,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontWeight: 900,
								fontSize: 16,
								color: "#0F172A"
							},
							children: "Roster Header — Hindi & English"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 12,
								color: "#64748B",
								mt: .25
							},
							children: "Auto-fetched from the last published roster. You can edit it before saving this roster."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: "outlined",
							disabled: isFinal || !lastPublishedRoster?.header,
							onClick: () => setHeader(rosterHeader(lastPublishedRoster?.header)),
							sx: {
								borderColor: "#0057B7",
								color: "#0057B7",
								fontWeight: 800,
								textTransform: "none"
							},
							children: "Restore published header"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
						container: true,
						spacing: 1.5,
						children: [
							["organizationHindi", "Organization name (Hindi)"],
							["officeHindi", "Office name (Hindi)"],
							["organizationEnglish", "Organization name (English)"],
							["officeEnglish", "Office name (English)"],
							["rosterTitle", "Roster title"]
						].map(([key, label], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
							item: true,
							xs: 12,
							md: index === 4 ? 12 : 6,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label,
								value: header[key] || "",
								onChange: (event) => setHeader((current) => ({
									...current,
									[key]: event.target.value
								})),
								disabled: isFinal,
								size: "small",
								fullWidth: true,
								inputProps: { lang: key.endsWith("Hindi") ? "hi" : "en" },
								sx: {
									"& .MuiOutlinedInput-root": { borderRadius: "9px" },
									"& input": { fontFamily: key.endsWith("Hindi") ? "\"Noto Sans Devanagari\", Mangal, sans-serif" : "inherit" }
								}
							})
						}, key))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: { mt: 1 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontWeight: 800,
							fontSize: 16,
							color: "#334155",
							mb: 2
						},
						children: "Group Details"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
						container: true,
						spacing: 2.5,
						children: [groupsToDisplay.map((group, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
							item: true,
							xs: 12,
							sm: 6,
							md: 3,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									backgroundColor: "#F4F9F6",
									border: "1.5px solid #D1E7DD",
									borderRadius: "12px",
									p: 2.5,
									minHeight: 200,
									display: "flex",
									flexDirection: "column"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontWeight: 900,
											fontSize: 16,
											color: "#0F5132",
											mb: 1.5
										},
										children: group.groupName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 11,
											fontWeight: 900,
											color: "#198754",
											textTransform: "uppercase",
											letterSpacing: "0.02em",
											mb: .3
										},
										children: "Shift Incharge:"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 13,
											color: "#2D3748",
											mb: 2,
											fontWeight: 700
										},
										children: group.shiftInCharge ? `${group.shiftInCharge.name}(${group.shiftInCharge.employeeId}) - ${group.shiftInCharge.designation}` : "Not assigned"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 11,
											fontWeight: 900,
											color: "#198754",
											textTransform: "uppercase",
											letterSpacing: "0.02em",
											mb: .3
										},
										children: "Subordinates:"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											display: "flex",
											flexDirection: "column",
											gap: .5
										},
										children: [(group.members || []).map((member) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 12,
												color: "#4A5568",
												fontWeight: 600
											},
											children: [
												"• ",
												member.name,
												" (",
												member.employeeId,
												") - ",
												member.designation
											]
										}, member.employeeId)), (!group.members || group.members.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 12,
												color: "#94A3B8",
												fontStyle: "italic"
											},
											children: "No members assigned"
										})]
									})
								]
							})
						}, group.groupName || idx)), groupsToDisplay.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
							item: true,
							xs: 12,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									p: 4,
									textAlign: "center",
									border: "1.5px dashed #CBD5E1",
									borderRadius: "12px",
									backgroundColor: "#F8FAFC"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										color: "#94A3B8",
										fontWeight: 700
									},
									children: "No active groups found in setup."
								})
							})
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCard, {
					hover: false,
					padding: 0,
					sx: {
						overflow: "hidden",
						mt: 1
					},
					children: !rosterData.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							py: 10,
							textAlign: "center"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
								size: 32,
								color: "#94A3B8",
								style: { animation: busy ? "spin 2s linear infinite" : "none" }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									mt: 1.5,
									fontWeight: 900,
									color: "#334155"
								},
								children: "No roster generated"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									color: "#94A3B8",
									mt: .5
								},
								children: "Select a date range above and click GENERATE to build the duty schedule."
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: { overflow: "auto" },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
							size: "small",
							stickyHeader: true,
							"data-crew-table-tools": "off",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								sx: {
									position: "sticky",
									left: 0,
									zIndex: 5,
									minWidth: 170,
									background: "#F8FAFC",
									fontWeight: 900,
									borderRight: "1px solid #E2E8F0"
								},
								children: "Group"
							}), dates.map((date) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
								title: holidayByDate[date] || void 0,
								align: "center",
								sx: {
									minWidth: 88,
									background: holidayByDate[date] ? "#F3E8FF" : "#F8FAFC",
									fontWeight: 900,
									borderBottom: holidayByDate[date] ? "3px solid #A855F7" : void 0
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										fontSize: 13,
										color: holidayByDate[date] ? "#6B21A8" : "#334155"
									},
									children: (/* @__PURE__ */ new Date(`${date}T00:00:00`)).toLocaleDateString("en-IN", {
										day: "2-digit",
										month: "short"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									variant: "caption",
									color: holidayByDate[date] ? "#7E22CE" : "#94A3B8",
									fontWeight: 900,
									children: [(/* @__PURE__ */ new Date(`${date}T00:00:00`)).toLocaleDateString("en-IN", { weekday: "short" }), holidayByDate[date] ? " · Holiday" : ""]
								})]
							}, date))] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rosterData.map((group, groupIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
								hover: true,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
									sx: {
										position: "sticky",
										left: 0,
										zIndex: 2,
										background: "#FFF",
										borderRight: "1px solid #E2E8F0",
										boxShadow: "2px 0 5px rgba(0,0,0,0.03)"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontWeight: 900,
											color: "#0F172A",
											fontSize: 14
										},
										children: group.groupName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 11,
											color: "#64748B",
											fontWeight: 650,
											mt: .2
										},
										children: group.shiftInCharge?.name ? `SIC: ${group.shiftInCharge.name}` : `${group.members?.length || 0} members`
									})]
								}), dates.map((date) => {
									const duty = group.data?.[date];
									const [background, color] = dutyColor(duty);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "center",
										sx: { p: .6 },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												position: "relative",
												display: "inline-flex",
												borderRadius: 2,
												border: holidayByDate[date] ? "1px solid #A855F7" : "1px solid transparent",
												boxShadow: holidayByDate[date] ? "inset 4px 0 #A855F7" : void 0
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
												value: duty || "",
												onChange: (event) => updateDuty(groupIndex, date, event.target.value),
												disabled: isFinal,
												variant: "standard",
												disableUnderline: true,
												sx: {
													width: 66,
													height: 34,
													px: .5,
													borderRadius: 2,
													background,
													color,
													fontSize: 12,
													fontWeight: 900,
													"& .MuiSelect-select": {
														textAlign: "center",
														py: .8
													},
													boxShadow: "inset 0 1px 2px rgba(0,0,0,0.05)"
												},
												children: DUTIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
													value: item,
													sx: {
														fontSize: 12,
														fontWeight: 900
													},
													children: item
												}, item))
											}), holidayByDate[date] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
												title: `${holidayByDate[date]} · shift duty continues`,
												arrow: true,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
													sx: {
														position: "absolute",
														top: -6,
														right: -6,
														width: 16,
														height: 16,
														borderRadius: "50%",
														display: "grid",
														placeItems: "center",
														background: "#9333EA",
														color: "#FFF",
														fontSize: 8,
														fontWeight: 950,
														zIndex: 2
													},
													children: "H"
												})
											})]
										})
									}, date);
								})]
							}, group.groupName)) })]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: { mt: 1 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontWeight: 800,
							fontSize: 16,
							color: "#334155",
							mb: 1.5,
							fontFamily: "\"Nirmala UI\", \"Noto Sans Devanagari\", Inter, sans-serif"
						},
						children: "विशेष निर्देश / Special Instructions"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						value: instructions,
						onChange: (event) => setInstructions(event.target.value),
						disabled: isFinal,
						multiline: true,
						minRows: 3,
						fullWidth: true,
						variant: "outlined",
						sx: {
							backgroundColor: "#FFFFFF",
							borderRadius: "12px",
							boxShadow: "0 4px 20px rgba(15, 98, 76, 0.01)",
							"& .MuiOutlinedInput-root": {
								borderRadius: "12px",
								fontSize: 13,
								fontWeight: 500,
								lineHeight: 1.6,
								color: "#334155",
								p: 2.5
							}
						}
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						lg: "row"
					},
					spacing: 3.5,
					sx: { mt: 1 },
					alignItems: "stretch",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								backgroundColor: "#FFF5F5",
								border: "1.5px solid #FADBD8",
								borderRadius: "16px",
								p: 3,
								flex: 2,
								display: "flex",
								flexDirection: "column",
								gap: 1.5,
								boxShadow: "0 4px 15px rgba(250, 219, 216, 0.15)"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontWeight: 900,
									fontSize: 15,
									color: "#C0392B",
									textTransform: "uppercase",
									letterSpacing: "0.02em"
								},
								children: "Distribution"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								value: distribution,
								onChange: (event) => setDistribution(event.target.value),
								disabled: isFinal,
								placeholder: "Specify roster distribution list...",
								multiline: true,
								minRows: 3,
								fullWidth: true,
								variant: "outlined",
								sx: {
									backgroundColor: "#FFFFFF",
									borderRadius: "8px",
									"& .MuiOutlinedInput-root": {
										borderRadius: "8px",
										fontSize: 13,
										fontWeight: 550,
										color: "#334155",
										p: 1.5
									}
								}
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								backgroundColor: "#FFFFFF",
								border: "1px solid #E2E8F0",
								borderRadius: "16px",
								p: 3,
								flex: 1,
								display: "flex",
								flexDirection: "column",
								gap: 1.5,
								boxShadow: "0 4px 20px rgba(15, 98, 76, 0.01)"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontWeight: 800,
									fontSize: 14,
									color: "#334155"
								},
								children: "Signing Authority"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControl, {
								size: "small",
								fullWidth: true,
								sx: { mt: .5 },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: signedBy,
									onChange: (event) => setSignedBy(event.target.value),
									disabled: isFinal,
									displayEmpty: true,
									sx: { borderRadius: "8px" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: "",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												color: "#94A3B8",
												fontSize: 13,
												fontWeight: 600
											},
											children: "Select signing authority"
										})
									}), employees.map((item) => {
										const employeeId = employeeKey(item);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
											value: employeeId,
											sx: {
												fontSize: 13,
												fontWeight: 700
											},
											children: [
												formatBilingual(item.name, item.nameHindi),
												" · ",
												formatBilingual(item.designation, item.designationHindi)
											]
										}, `sign-${employeeId}`);
									})]
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								backgroundColor: "#FFFFFF",
								border: "1px solid #E2E8F0",
								borderRadius: "16px",
								p: 3,
								flex: 1,
								display: "flex",
								flexDirection: "column",
								gap: 1.5,
								boxShadow: "0 4px 20px rgba(15, 98, 76, 0.01)"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontWeight: 800,
									fontSize: 14,
									color: "#334155"
								},
								children: "Leave Approving Authority"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControl, {
								size: "small",
								fullWidth: true,
								sx: { mt: .5 },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: leaveAuthority,
									onChange: (event) => setLeaveAuthority(event.target.value),
									disabled: isFinal,
									displayEmpty: true,
									sx: { borderRadius: "8px" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: "",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												color: "#94A3B8",
												fontSize: 13,
												fontWeight: 600
											},
											children: "Select leave authority"
										})
									}), employees.map((item) => {
										const employeeId = employeeKey(item);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
											value: employeeId,
											sx: {
												fontSize: 13,
												fontWeight: 700
											},
											children: [
												formatBilingual(item.name, item.nameHindi),
												" · ",
												formatBilingual(item.designation, item.designationHindi)
											]
										}, `leave-${employeeId}`);
									})]
								})
							})]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: historyOpen,
			onClose: () => setHistoryOpen(false),
			fullWidth: true,
			maxWidth: "md",
			PaperProps: { sx: { borderRadius: "16px" } },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					sx: {
						fontWeight: 900,
						color: "#0F172A"
					},
					children: "Roster history"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					sx: { p: 2.5 },
					children: !history.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						color: "#64748B",
						sx: { fontWeight: 600 },
						children: "No saved rosters."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
						spacing: 2,
						children: history.map((record) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
							variant: "outlined",
							sx: {
								p: 2,
								borderRadius: "12px",
								border: "1px solid #E2E8F0"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								alignItems: "center",
								spacing: 2,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: { flex: 1 },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontWeight: 800,
												color: "#1E293B",
												fontSize: 15
											},
											children: [
												formatPrintDate(record.startDate),
												" → ",
												formatPrintDate(record.endDate)
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											spacing: 1,
											mt: 1,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: record.isFinal ? "Final" : "Draft",
												color: record.isFinal ? "success" : "default",
												sx: {
													fontWeight: 800,
													borderRadius: "4px"
												}
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: record.calendarPushed ? "Published" : "Not published",
												variant: "outlined",
												sx: {
													fontWeight: 800,
													borderRadius: "4px"
												}
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										onClick: () => loadRoster(record.id),
										variant: "contained",
										sx: {
											textTransform: "none",
											fontWeight: 800,
											borderRadius: "8px",
											backgroundColor: "#03624C",
											"&:hover": { backgroundColor: "#024c3b" }
										},
										children: "Load"
									}),
									!record.isFinal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
										color: "error",
										onClick: () => remove(record.id),
										sx: {
											border: "1px solid #FADBD8",
											borderRadius: "8px",
											p: 1
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 16 })
									})
								]
							})
						}, record.id))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogActions, {
					sx: { p: 2 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setHistoryOpen(false),
						sx: {
							fontWeight: 800,
							textTransform: "none",
							color: "#64748B"
						},
						children: "Close"
					})
				})
			]
		})
	] });
}
export { CrewDutyRoster as default };
