import { H as require_dayjs_min, Jn as __toESM, Jt as Paper, Nt as Chip, Q as Select, R as api, St as Box, Un as require_react, Ut as IconButton, Vt as Alert, Z as Stack, dt as FormControl, ft as DialogTitle, g as RefreshCw, ht as Dialog, l as X, mt as DialogActions, pt as DialogContent, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Grid } from "./Grid-BMhnBgjb.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as TableContainer } from "./TableContainer-CGXtb2DT.js";
// src/components/crew/DutyReassignmentPanel.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_dayjs_min = /* @__PURE__ */ __toESM(require_dayjs_min(), 1);
var import_jsx_runtime = require_jsx_runtime();
var Field = ({ label, children, helper }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
	sx: { minWidth: 0 },
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
			sx: {
				mb: .65,
				color: "#334155",
				fontSize: 12,
				lineHeight: 1.25,
				fontWeight: 850
			},
			children: label
		}),
		children,
		helper && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
			sx: {
				mt: .45,
				color: "#64748B",
				fontSize: 10.5
			},
			children: helper
		})
	]
});
var employeeLabel = (item) => `${item?.name || item?.employeeId || "-"} (${item?.employeeId || "-"}) · ${item?.assignedDuty || "No duty"} · ${item?.groupName || "No group"}`;
var SHIFT_OPTIONS = [
	"Morning",
	"Evening",
	"Night",
	"M1",
	"M2",
	"E1",
	"E2",
	"N1",
	"N2"
];
var isShiftPerson = (item) => {
	if (!item) return false;
	const grp = String(item.groupName || item.rosterGroup || "").toLowerCase();
	const duty = String(item.assignedDuty || item.shift || "").toLowerCase();
	if (/group[- ]?[1-4]/.test(grp)) return true;
	if ([
		"morning",
		"evening",
		"night",
		"m1",
		"m2",
		"e1",
		"e2",
		"n1",
		"n2",
		"off",
		"o1",
		"o2"
	].includes(duty)) return true;
	return false;
};
function DutyReassignmentPanel({ initialDate, initialMode = "exchange", initialEmployeeId = "", initialLeave = null, initialRequestId = "", onChanged, defaultExpanded = true }) {
	const urlParams = (0, import_react.useMemo)(() => new URLSearchParams(window.location.search), []);
	const urlDate = urlParams.get("date");
	const urlMode = urlParams.get("mode");
	const urlEmployeeId = urlParams.get("employeeId");
	const urlShift = urlParams.get("shift");
	const [date, setDate] = (0, import_react.useState)(initialDate || urlDate || (0, import_dayjs_min.default)().format("YYYY-MM-DD"));
	const [role, setRole] = (0, import_react.useState)({});
	const [mode, setMode] = (0, import_react.useState)(urlMode || initialMode);
	const [employees, setEmployees] = (0, import_react.useState)([]);
	const [leaves, setLeaves] = (0, import_react.useState)([]);
	const [history, setHistory] = (0, import_react.useState)([]);
	const [exchangeRequests, setExchangeRequests] = (0, import_react.useState)([]);
	const [firstId, setFirstId] = (0, import_react.useState)(initialEmployeeId || urlEmployeeId || "");
	const [secondId, setSecondId] = (0, import_react.useState)("");
	const [destinationDate, setDestinationDate] = (0, import_react.useState)((0, import_dayjs_min.default)(initialDate || urlDate || void 0).add(1, "day").format("YYYY-MM-DD"));
	const [destinationDuty, setDestinationDuty] = (0, import_react.useState)(urlShift || "Morning");
	const [destinationEmployees, setDestinationEmployees] = (0, import_react.useState)([]);
	const [vacancyCandidates, setVacancyCandidates] = (0, import_react.useState)([]);
	const [dutyDebits, setDutyDebits] = (0, import_react.useState)([]);
	const [balanceAction, setBalanceAction] = (0, import_react.useState)("defer");
	const [debitId, setDebitId] = (0, import_react.useState)("");
	const [leaveId, setLeaveId] = (0, import_react.useState)(initialLeave?.id || "");
	const [vacancyReplacementId, setVacancyReplacementId] = (0, import_react.useState)("");
	const [actingSICId, setActingSICId] = (0, import_react.useState)("");
	const [reason, setReason] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [requestsLoaded, setRequestsLoaded] = (0, import_react.useState)(false);
	const [viewingExchange, setViewingExchange] = (0, import_react.useState)(null);
	const approvalsFocused = (0, import_react.useRef)(false);
	const focusApprovals = new URLSearchParams(window.location.search).get("focus") === "approvals";
	const isDICOrReportingOfficer = Boolean(role.isAdmin || role.isDeptIC || role.isLeaveAuthority || role.isReportingOfficer || role.isHOD);
	const canManage = Boolean(role.isAdmin || role.isDeptIC || role.isLeaveAuthority || role.isReportingOfficer || role.isHOD);
	const actorId = String(role.employeeId || "");
	const load = async () => {
		setLoading(true);
		try {
			const nextRole = (await api.get("/leave/my-role")).data || {};
			const manager = Boolean(nextRole.isAdmin || nextRole.isDeptIC || nextRole.isLeaveAuthority || nextRole.isReportingOfficer || nextRole.isHOD);
			const requests = [api.get("/replacement/duty-switch/options", { params: { date } }), api.get("/replacement/duty-switch/exchange-requests", { params: { status: "Pending" } })];
			if (manager) {
				requests.push(api.get("/replacement/pending"));
				requests.push(api.get("/replacement/duty-switch/history", { params: {
					startDate: (0, import_dayjs_min.default)(date).subtract(30, "day").format("YYYY-MM-DD"),
					endDate: (0, import_dayjs_min.default)(date).add(90, "day").format("YYYY-MM-DD")
				} }));
				requests.push(api.get("/replacement/duty-switch/debits", { params: { authorityDate: date } }));
			}
			const [optionResult, exchangeResult, leaveResult, historyResult, debitResult] = await Promise.all(requests);
			setRole(nextRole);
			setEmployees(optionResult.data || []);
			setExchangeRequests(exchangeResult.data || []);
			setRequestsLoaded(true);
			const fetchedLeaves = leaveResult?.data || [];
			setLeaves(initialLeave && !fetchedLeaves.some((item) => item.id === initialLeave.id) ? [...fetchedLeaves, initialLeave] : fetchedLeaves);
			setHistory(historyResult?.data || []);
			setDutyDebits(debitResult?.data || []);
			setFirstId((current) => current || (manager ? urlEmployeeId || "" : String(nextRole.employeeId || "")));
			setMode((current) => urlMode || (manager ? current : "exchange"));
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Duty reassignment data could not be loaded."
			});
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		load();
	}, [date]);
	(0, import_react.useEffect)(() => {
		if (!focusApprovals || !requestsLoaded || approvalsFocused.current) return;
		approvalsFocused.current = true;
		document.getElementById("duty-exchange-approvals")?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	}, [focusApprovals, requestsLoaded]);
	(0, import_react.useEffect)(() => {
		if (!initialRequestId || !exchangeRequests.some((item) => String(item.id) === String(initialRequestId))) return;
		window.setTimeout(() => document.getElementById(`duty-exchange-request-${initialRequestId}`)?.scrollIntoView({
			behavior: "smooth",
			block: "center"
		}), 180);
	}, [exchangeRequests, initialRequestId]);
	(0, import_react.useEffect)(() => {
		if (!canManage || mode !== "cross_date" || !destinationDate) {
			setDestinationEmployees([]);
			return;
		}
		api.get("/replacement/duty-switch/options", { params: { date: destinationDate } }).then((result) => setDestinationEmployees(result.data || [])).catch((error) => {
			setDestinationEmployees([]);
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Destination-date duties could not be loaded."
			});
		});
	}, [
		canManage,
		mode,
		destinationDate
	]);
	(0, import_react.useEffect)(() => {
		if (!canManage || ![
			"vacancy",
			"additional",
			"single"
		].includes(mode) || !date) {
			setVacancyCandidates([]);
			return;
		}
		api.get("/replacement/duty-switch/vacancy/candidates", { params: { date } }).then((result) => setVacancyCandidates(result.data || [])).catch((error) => {
			setVacancyCandidates([]);
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Candidates could not be loaded."
			});
		});
	}, [
		canManage,
		mode,
		date
	]);
	const allAvailableEmployees = (0, import_react.useMemo)(() => {
		if (vacancyCandidates.length) return vacancyCandidates;
		return employees;
	}, [vacancyCandidates, employees]);
	const first = allAvailableEmployees.find((item) => item.employeeId === firstId) || employees.find((item) => item.employeeId === firstId);
	const second = allAvailableEmployees.find((item) => item.employeeId === secondId) || employees.find((item) => item.employeeId === secondId);
	const destinationAssignment = destinationEmployees.find((item) => item.employeeId === firstId);
	const selectedLeave = leaves.find((item) => item.id === leaveId);
	const vacantDuties = (0, import_react.useMemo)(() => employees.filter((item) => item.replacementRequired && item.vacatedDuty && !item.vacancyReplacement?.employeeId), [employees]);
	const leavesForSourceDate = leaves.filter((item) => item.date === date);
	const leavesForDestinationDate = leaves.filter((item) => item.date === destinationDate);
	(0, import_react.useEffect)(() => {
		if (mode === "cross_date" && leaveId && !leaves.some((item) => item.id === leaveId && item.date === destinationDate)) {
			setLeaveId("");
			setVacancyReplacementId("");
		}
	}, [
		mode,
		leaveId,
		leaves,
		destinationDate
	]);
	const exchangeEmployees = (0, import_react.useMemo)(() => employees.filter((item) => item.employeeId !== firstId && !item.onLeave && isShiftPerson(item)), [employees, firstId]);
	const vacancyEmployees = (0, import_react.useMemo)(() => vacancyCandidates.filter((item) => item.employeeId !== firstId && !item.onLeave), [vacancyCandidates, firstId]);
	const employeeDebits = (0, import_react.useMemo)(() => dutyDebits.filter((item) => String(item.employeeId) === String(firstId)), [dutyDebits, firstId]);
	const selectedDebit = employeeDebits.find((item) => item.id === debitId);
	const sourceSICMoved = Boolean(canManage && mode === "cross_date" && first?.isSIC && (destinationDate !== date || destinationDuty && String(destinationDuty).toUpperCase() !== String(first.assignedDuty || "").toUpperCase()));
	const actingSICCandidates = (0, import_react.useMemo)(() => employees.filter((item) => item.employeeId !== firstId && !item.onLeave && item.groupName === first?.groupName && SHIFT_OPTIONS.includes(item.assignedDuty)), [
		employees,
		firstId,
		first?.groupName
	]);
	const save = async () => {
		if (!reason.trim()) {
			setNotice({
				severity: "warning",
				text: "Enter the reason before saving."
			});
			return;
		}
		setLoading(true);
		try {
			if (mode === "single") {
				if (!canManage || !firstId || !leaveId) throw new Error("Select the replacement employee and pending leave.");
				await api.put(`/replacement/assign/${leaveId}`, {
					replacementEmployeeId: firstId,
					mode: "normal",
					halfDuty: false,
					reason: reason.trim()
				});
				setNotice({
					severity: "success",
					text: "Leave duty replaced; the employee's original duty was removed."
				});
			} else if (mode === "additional") {
				if (!canManage || !firstId) throw new Error("Select the additional manpower employee.");
				if (!destinationDuty) throw new Error("Select the shift duty to assign.");
				if (leaveId) {
					await api.put(`/replacement/assign/${leaveId}`, {
						replacementEmployeeId: firstId,
						mode: "double",
						halfDuty: false,
						reason: reason.trim()
					});
					setNotice({
						severity: "success",
						text: "Additional leave-replacement duty assigned and recorded."
					});
				} else {
					const result = await api.put("/replacement/duty-switch/additional-manpower", {
						employeeId: firstId,
						date,
						assignedDuty: destinationDuty,
						mode: "double",
						reason: reason.trim()
					});
					setNotice({
						severity: "success",
						text: result.data?.message || "Additional manpower successfully deployed."
					});
				}
			} else if (mode === "vacancy") {
				if (!canManage || !firstId || !secondId) throw new Error("Select the vacant duty and additional manpower.");
				const result = await api.put("/replacement/duty-switch/vacancy/assign", {
					date,
					vacantEmployeeId: firstId,
					replacementEmployeeId: secondId,
					reason: reason.trim()
				});
				setNotice({
					severity: "success",
					text: result.data?.message || "Vacant duty assigned successfully."
				});
			} else if (mode === "exchange") {
				if (!firstId || !secondId) throw new Error("Select both employees for the exchange.");
				const result = await api.put("/replacement/duty-switch/exchange", {
					date,
					firstEmployeeId: firstId,
					secondEmployeeId: secondId,
					reason: reason.trim()
				});
				setNotice({
					severity: "success",
					text: result.data?.pendingApproval ? "Duty exchange requested. It now requires the other employee, both SICs, and final DIC approval." : "Both employees’ duties and groups were exchanged."
				});
			} else if (mode === "balance") {
				if (!canManage || !firstId) throw new Error("Select an employee.");
				if (balanceAction === "defer") {
					const result = await api.put("/replacement/duty-switch/defer", {
						employeeId: firstId,
						date,
						reason: reason.trim()
					});
					setNotice({
						severity: "success",
						text: result.data?.message || "Duty changed to OFF and debit recorded."
					});
				} else {
					if (!debitId || !destinationDuty) throw new Error("Select an outstanding debit and settlement shift.");
					const result = await api.put(`/replacement/duty-switch/debits/${debitId}/settle`, {
						destinationDate: date,
						assignedDuty: destinationDuty,
						reason: reason.trim()
					});
					setNotice({
						severity: "success",
						text: result.data?.message || "Outstanding duty debit settled."
					});
				}
			} else {
				if (!canManage || !firstId || !destinationDate) throw new Error("Select an employee and destination date.");
				if (leaveId && selectedLeave?.date !== destinationDate) throw new Error("Select a leave vacancy on the destination duty date.");
				if (!destinationAssignment) throw new Error("The employee has no roster duty on the destination date.");
				const result = await api.put("/replacement/duty-switch/cross-date", {
					employeeId: firstId,
					sourceDate: date,
					destinationDate,
					destinationDuty: destinationDuty || first?.assignedDuty,
					leaveId: leaveId || void 0,
					vacancyReplacementEmployeeId: vacancyReplacementId || void 0,
					reason: reason.trim()
				});
				if (sourceSICMoved && actingSICId) await api.put("/replacement/duty-switch/acting-sic", {
					date,
					groupName: first.groupName,
					movedSICEmployeeId: firstId,
					actingSICEmployeeId: actingSICId,
					reason: reason.trim()
				});
				setNotice({
					severity: "success",
					text: [
						result.data?.singleAssignment ? "Single duty assigned and recorded." : "Duty moved across dates and recorded.",
						result.data?.linkedLeave ? `Replacement linked for ${result.data.linkedLeave.name || result.data.linkedLeave.employeeId}.` : "",
						result.data?.compOffAwarded ? "A C-OFF credit was added for duty on the OFF day." : "",
						sourceSICMoved && actingSICId ? "Acting SIC assigned for the source duty." : ""
					].filter(Boolean).join(" ")
				});
			}
			setSecondId("");
			setLeaveId("");
			setVacancyReplacementId("");
			setActingSICId("");
			setDebitId("");
			setReason("");
			await load();
			if (mode === "cross_date" && destinationDate) {
				const refreshedDestination = await api.get("/replacement/duty-switch/options", { params: { date: destinationDate } });
				setDestinationEmployees(refreshedDestination.data || []);
			}
			onChanged?.();
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || error.message || "The duty change could not be saved."
			});
		} finally {
			setLoading(false);
		}
	};
	const decideExchange = async (request, decision) => {
		let comment = "";
		if (decision === "reject") {
			comment = window.prompt("Enter the rejection comment:", "") ?? "";
			if (!comment.trim()) return;
		}
		setLoading(true);
		try {
			const result = await api.put(`/replacement/duty-switch/exchange-requests/${request.id}/decision`, {
				decision,
				comment: comment.trim()
			});
			setNotice({
				severity: "success",
				text: result.data?.message || "Duty-exchange decision recorded."
			});
			await load();
			onChanged?.();
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Duty-exchange decision could not be recorded."
			});
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			overflow: "hidden",
			borderRadius: 3,
			border: "1px solid #BFDBFE",
			background: "#FFFFFF",
			mb: 2.5,
			backgroundImage: "none !important"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					px: {
						xs: 2,
						md: 3
					},
					py: 2,
					color: "#FFFFFF",
					background: "linear-gradient(105deg,#08103A 0%,#0057B7 65%,#0F6FDB 100%)"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						sm: "row"
					},
					justifyContent: "space-between",
					alignItems: { sm: "center" },
					gap: 1,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 19,
							fontWeight: 950
						},
						children: "Duty Switching & Reassignment"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: .25,
							fontSize: 11.5,
							opacity: .9
						},
						children: canManage ? "Leave replacement, manpower exchange, or move one employee’s duty between dates." : "Exchange your duty with another available employee."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "small",
						onClick: load,
						disabled: loading,
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 14 }),
						sx: {
							color: "#FFFFFF",
							border: "1px solid rgba(255,255,255,.55)",
							fontWeight: 850
						},
						children: "Refresh"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: { p: {
					xs: 2,
					md: 2.5
				} },
				children: [
					notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: notice.severity,
						onClose: () => setNotice(null),
						sx: { mb: 2 },
						children: notice.text
					}),
					initialLeave && mode === "exchange" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
						severity: "info",
						sx: { mb: 2 },
						children: [
							"SIC leave coverage for ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: initialLeave.name }),
							" on ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: (0, import_dayjs_min.default)(initialLeave.date).format("DD MMM YYYY") }),
							". Exchange manpower into ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: initialLeave.groupName }),
							"; acting-SIC selection will open after the exchange is saved."
						]
					}),
					!canManage && mode === "exchange" && first && !isShiftPerson(first) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: "warning",
						sx: { mb: 2 },
						children: "Duty exchange is available for Shift personnel only (Morning, Evening, Night duties / Shift Groups 1-4)."
					}),
					canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							mb: 2,
							p: 1.4,
							borderRadius: 2.2,
							border: "1px solid #D7E3F4",
							background: "#F8FBFF"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									mb: .7,
									color: "#334155",
									fontSize: 11,
									fontWeight: 950,
									letterSpacing: ".04em",
									textTransform: "uppercase"
								},
								children: "What coverage action is required?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControl, {
								fullWidth: true,
								size: "small",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: mode,
									onChange: (event) => {
										const value = event.target.value;
										setMode(value);
										setSecondId("");
										setLeaveId("");
										setVacancyReplacementId("");
										setActingSICId("");
										setDebitId("");
										if (value === "vacancy") setFirstId("");
									},
									sx: {
										background: "#FFF",
										fontWeight: 850
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "single",
											children: "Replace an approved leave duty"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "additional",
											children: "Add an additional Manpower / leave replacement"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "vacancy",
											children: "Fill a vacant duty / add manpower"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "cross_date",
											children: "Move or reallocate a duty to another date"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "exchange",
											children: "Switch duties between two employees"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "balance",
											children: "Defer or settle a duty credit/debit"
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									mt: .65,
									color: "#64748B",
									fontSize: 10.5
								},
								children: "Select the duty first. The remaining fields change automatically for replacement, additional manpower, reallocation or switching."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
						container: true,
						spacing: 2,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								md: 2.2,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: mode === "cross_date" ? "Source duty date" : mode === "vacancy" ? "Vacancy date" : mode === "balance" ? balanceAction === "defer" ? "Duty date to give OFF" : "Settlement duty date" : "Duty date",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "date",
										value: date,
										onChange: (event) => {
											setDate(event.target.value);
											setDestinationDate((0, import_dayjs_min.default)(event.target.value).add(1, "day").format("YYYY-MM-DD"));
											setFirstId(canManage ? "" : actorId);
											setSecondId("");
											setLeaveId("");
											setVacancyReplacementId("");
											setActingSICId("");
										},
										style: {
											width: "100%",
											height: 40,
											padding: "0 11px",
											border: "1px solid #CBD5E1",
											borderRadius: 8,
											color: "#0F172A",
											background: "#FFFFFF",
											fontWeight: 750,
											boxSizing: "border-box"
										}
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								md: mode === "additional" ? 3.5 : mode === "single" ? 4.1 : mode === "cross_date" || mode === "balance" ? 4.6 : 3.5,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: mode === "additional" ? "Additional manpower employee" : mode === "single" ? "Replacement employee" : mode === "vacancy" ? "Vacant duty" : mode === "cross_date" ? "Employee whose duty will move" : mode === "balance" ? "Employee duty balance" : "First employee",
									helper: !canManage ? "Your logged-in employee account" : void 0,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControl, {
										fullWidth: true,
										size: "small",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: firstId,
											disabled: !canManage,
											displayEmpty: true,
											onChange: (event) => {
												const employee = allAvailableEmployees.find((item) => item.employeeId === event.target.value) || employees.find((item) => item.employeeId === event.target.value);
												setFirstId(event.target.value);
												setDestinationDuty((current) => current || (SHIFT_OPTIONS.includes(employee?.assignedDuty) ? employee.assignedDuty : "Morning"));
												setSecondId("");
												setDebitId("");
												setActingSICId("");
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: "",
												disabled: true,
												children: mode === "additional" ? "Select additional manpower" : "Select employee"
											}), (mode === "vacancy" ? vacantDuties : mode === "exchange" ? employees.filter((item) => !item.onLeave && isShiftPerson(item)) : ["additional", "single"].includes(mode) ? allAvailableEmployees.filter((item) => !item.onLeave) : employees.filter((item) => !item.onLeave)).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: item.employeeId,
												children: mode === "vacancy" ? `${item.name || item.employeeId} (${item.employeeId}) · ${item.vacatedDuty} vacancy · ${item.groupName || "No group"}` : employeeLabel(item)
											}, item.employeeId))]
										})
									})
								})
							}),
							mode === "additional" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								md: 2.3,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Shift to deploy",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControl, {
										fullWidth: true,
										size: "small",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: destinationDuty || "Morning",
											displayEmpty: true,
											onChange: (event) => setDestinationDuty(event.target.value),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: "",
												disabled: true,
												children: "Select shift"
											}), SHIFT_OPTIONS.map((duty) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: duty,
												children: duty
											}, duty))]
										})
									})
								})
							}),
							mode === "additional" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								md: 4,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Link to leave vacancy (optional)",
									helper: "Leave empty for surge / special event coverage",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControl, {
										fullWidth: true,
										size: "small",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: leaveId,
											displayEmpty: true,
											onChange: (event) => {
												const selectedVal = event.target.value;
												setLeaveId(selectedVal);
												const leave = leavesForSourceDate.find((item) => item.id === selectedVal);
												if (leave?.assignedDuty) setDestinationDuty(leave.assignedDuty);
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: "",
												children: "Direct additional manpower (no leave link)"
											}), leavesForSourceDate.map((leave) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
												value: leave.id,
												children: [
													leave.name,
													" (",
													leave.employeeId,
													") · ",
													leave.assignedDuty || "Duty",
													" · ",
													leave.groupName
												]
											}, leave.id))]
										})
									})
								})
							}) : mode === "single" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								md: 5.7,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Pending leave replacement duty",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControl, {
										fullWidth: true,
										size: "small",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: leaveId,
											displayEmpty: true,
											onChange: (event) => setLeaveId(event.target.value),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: "",
												disabled: true,
												children: "Select approved leave requiring replacement"
											}), leavesForSourceDate.map((leave) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
												value: leave.id,
												children: [
													leave.name,
													" (",
													leave.employeeId,
													") · ",
													leave.assignedDuty || "Duty",
													" · ",
													leave.groupName
												]
											}, leave.id))]
										})
									})
								})
							}) : mode === "exchange" || mode === "vacancy" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								md: 6.3,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: mode === "vacancy" ? "Additional manpower / replacement employee" : "Employee to exchange with",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControl, {
										fullWidth: true,
										size: "small",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: secondId,
											displayEmpty: true,
											onChange: (event) => setSecondId(event.target.value),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: "",
												disabled: true,
												children: mode === "vacancy" ? "Select employee to cover this vacant duty" : "Select employee; current duty and group are shown"
											}), (mode === "vacancy" ? vacancyEmployees : exchangeEmployees).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: item.employeeId,
												children: employeeLabel(item)
											}, item.employeeId))]
										})
									})
								})
							}) : mode === "balance" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								md: 5.2,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Balance transaction",
									helper: balanceAction === "defer" ? "The selected working duty becomes OFF and duty balance increases by 1." : "Assign duty on this OFF date and reduce the selected outstanding balance by 1; no C-OFF is created.",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: {
											xs: "column",
											md: "row"
										},
										spacing: 1,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControl, {
											fullWidth: true,
											size: "small",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: balanceAction,
												onChange: (event) => {
													setBalanceAction(event.target.value);
													setDebitId("");
													setDestinationDuty("");
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
													value: "defer",
													children: "Give OFF now (+1 duty debit)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
													value: "settle",
													children: "Assign later duty (-1 duty debit)"
												})]
											})
										}), balanceAction === "settle" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControl, {
											fullWidth: true,
											size: "small",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: debitId,
												displayEmpty: true,
												onChange: (event) => {
													const next = employeeDebits.find((item) => item.id === event.target.value);
													setDebitId(event.target.value);
													setDestinationDuty(next?.owedDuty || "");
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
													value: "",
													disabled: true,
													children: "Select outstanding debit"
												}), employeeDebits.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
													value: item.id,
													children: [
														(0, import_dayjs_min.default)(item.sourceDate).format("DD MMM YYYY"),
														" · ",
														item.owedDuty,
														" · ",
														item.reason
													]
												}, item.id))]
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControl, {
											sx: { minWidth: 135 },
											size: "small",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: destinationDuty,
												displayEmpty: true,
												onChange: (event) => setDestinationDuty(event.target.value),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
													value: "",
													disabled: true,
													children: "Shift"
												}), SHIFT_OPTIONS.map((duty) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
													value: duty,
													children: duty
												}, duty))]
											})
										})] })]
									})
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								md: 3,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Destination duty date",
									helper: destinationDate === date ? "Same date: only the selected duty will be assigned; no second duty is moved." : leaveId ? "The destination is an additional leave-replacement duty; the original source duty becomes vacant." : "Different dates: the two date assignments will be swapped; duty is not duplicated.",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "date",
										value: destinationDate,
										onChange: (event) => {
											setDestinationDate(event.target.value);
											setLeaveId("");
											setVacancyReplacementId("");
											setActingSICId("");
										},
										style: {
											width: "100%",
											height: 40,
											padding: "0 11px",
											border: "1px solid #CBD5E1",
											borderRadius: 8,
											color: "#0F172A",
											background: "#FFFFFF",
											fontWeight: 750,
											boxSizing: "border-box"
										}
									})
								})
							}),
							mode === "cross_date" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								md: 2.2,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Destination shift",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControl, {
										fullWidth: true,
										size: "small",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: destinationDuty,
											displayEmpty: true,
											onChange: (event) => {
												setDestinationDuty(event.target.value);
												setActingSICId("");
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: "",
												disabled: true,
												children: "Select shift"
											}), SHIFT_OPTIONS.map((duty) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: duty,
												children: duty
											}, duty))]
										})
									})
								})
							}),
							sourceSICMoved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
								item: true,
								xs: 12,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
									severity: "warning",
									sx: {
										mb: 1,
										fontWeight: 800
									},
									children: [
										first?.name || firstId,
										" is the SIC for ",
										first?.groupName,
										". Select an Acting SIC because this SIC is being placed on another date or duty."
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Acting SIC for the original duty",
									helper: `Candidates rostered in ${first?.groupName || "the affected group"} on ${(0, import_dayjs_min.default)(date).format("DD MMM YYYY")}.`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControl, {
										fullWidth: true,
										size: "small",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: actingSICId,
											displayEmpty: true,
											onChange: (event) => setActingSICId(event.target.value),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: "",
												children: "Assign Acting SIC later"
											}), actingSICCandidates.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: item.employeeId,
												children: employeeLabel(item)
											}, item.employeeId))]
										})
									})
								})]
							}),
							mode === "cross_date" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Link to a leave vacancy (optional)",
									helper: `Only leave vacancies on ${destinationDate ? (0, import_dayjs_min.default)(destinationDate).format("DD MMM YYYY") : "the selected destination date"} are shown. Linking records this employee as the leave replacement.`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControl, {
										fullWidth: true,
										size: "small",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: leaveId,
											displayEmpty: true,
											onChange: (event) => {
												const nextLeaveId = event.target.value;
												const leave = leavesForDestinationDate.find((item) => item.id === nextLeaveId);
												setLeaveId(nextLeaveId);
												setVacancyReplacementId("");
												if (leave?.date) setDestinationDuty(leave.assignedDuty || destinationDuty);
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: "",
												children: "Do not link this move to a leave"
											}), leavesForDestinationDate.map((leave) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
												value: leave.id,
												children: [
													(0, import_dayjs_min.default)(leave.date).format("DD MMM YYYY"),
													" · ",
													leave.name,
													" (",
													leave.employeeId,
													") · ",
													leave.assignedDuty || "Duty",
													" · ",
													leave.groupName || "No group"
												]
											}, leave.id))]
										})
									})
								})
							}),
							mode === "cross_date" && leaveId && destinationDate !== date && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Replacement for the vacated source duty (optional)",
									helper: `${first?.assignedDuty || "Source duty"} on ${(0, import_dayjs_min.default)(date).format("DD MMM YYYY")} will become vacant. Leave blank to assign somebody later.`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControl, {
										fullWidth: true,
										size: "small",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: vacancyReplacementId,
											displayEmpty: true,
											onChange: (event) => setVacancyReplacementId(event.target.value),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: "",
												children: "Keep source duty vacant / replacement pending"
											}), employees.filter((item) => item.employeeId !== firstId && !item.onLeave).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: item.employeeId,
												children: employeeLabel(item)
											}, item.employeeId))]
										})
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								md: mode === "additional" ? 9 : 9.5,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: mode === "single" ? "Reason for leave replacement reassignment" : mode === "additional" ? "Reason for deploying additional manpower" : mode === "vacancy" ? "Reason for assigning additional manpower" : mode === "cross_date" ? "Reason for moving duty across dates" : mode === "balance" ? balanceAction === "defer" ? "Reason for giving OFF / deferring duty" : "Reason for settling deferred duty" : "Reason for manpower exchange",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: reason,
										onChange: (event) => setReason(event.target.value),
										placeholder: mode === "additional" ? "Enter operational reason (e.g. Special event coverage, peak grid support, surge staffing)" : "Enter the operational reason",
										style: {
											width: "100%",
											height: 40,
											padding: "0 12px",
											border: "1px solid #CBD5E1",
											borderRadius: 8,
											color: "#0F172A",
											background: "#FFFFFF",
											fontWeight: 650,
											boxSizing: "border-box"
										}
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								md: mode === "additional" ? 3 : 2.5,
								sx: {
									display: "flex",
									alignItems: "flex-end"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									fullWidth: true,
									variant: "contained",
									disabled: loading || !firstId || (mode === "single" ? !leaveId : mode === "additional" ? !destinationDuty : mode === "exchange" ? !secondId || !isShiftPerson(first) || !isShiftPerson(second) : mode === "vacancy" ? !secondId : mode === "balance" ? balanceAction === "settle" && (!debitId || !destinationDuty) : !destinationAssignment || !destinationDuty),
									onClick: save,
									sx: {
										minHeight: 40,
										background: "#0057B7",
										fontWeight: 900
									},
									children: mode === "single" ? "Replace duty" : mode === "additional" ? leaveId ? "Deploy leave replacement" : "Deploy additional manpower" : mode === "vacancy" ? "Fill vacant duty" : mode === "cross_date" ? destinationDate === date ? "Assign duty" : "Move duty" : mode === "balance" ? balanceAction === "defer" ? "Give OFF + debit" : "Assign + settle" : "Exchange duties"
								})
							})
						]
					}),
					(first || second || selectedLeave || destinationAssignment) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							mt: 2,
							p: 1.4,
							borderRadius: 2,
							border: "1px solid #BAE6FD",
							background: "#F0F9FF",
							color: "#0F172A"
						},
						children: [
							first && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									fontSize: 12,
									fontWeight: 800
								},
								children: [mode === "additional" ? "Additional Manpower: " : "First: ", employeeLabel(first)]
							}),
							mode === "additional" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									mt: .3,
									fontSize: 12,
									fontWeight: 800,
									color: "#0057B7"
								},
								children: [
									"Target Shift: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: destinationDuty || "Morning" }),
									" on ",
									(0, import_dayjs_min.default)(date).format("DD MMM YYYY"),
									selectedLeave ? ` · Linked to approved leave for ${selectedLeave.name}` : " · Direct additional manpower deployment"
								]
							}),
							second && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									fontSize: 12,
									fontWeight: 800
								},
								children: ["Exchange with: ", employeeLabel(second)]
							}),
							selectedLeave && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									fontSize: 12,
									fontWeight: 800
								},
								children: [
									"Leave duty: ",
									selectedLeave.name,
									" · ",
									selectedLeave.assignedDuty || "-",
									" · ",
									selectedLeave.groupName
								]
							}),
							mode === "balance" && first && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									mt: .4,
									fontSize: 12,
									fontWeight: 800
								},
								children: ["Outstanding duty balance: ", employeeDebits.length]
							}), balanceAction === "defer" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								sx: {
									mt: 1,
									background: "#FEF3C7",
									color: "#92400E",
									fontWeight: 900
								},
								size: "small",
								label: `${first.assignedDuty || "Duty"} will become OFF; outstanding balance +1`
							}) : selectedDebit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								sx: {
									mt: 1,
									background: "#DCFCE7",
									color: "#166534",
									fontWeight: 900
								},
								size: "small",
								label: `${selectedDebit.owedDuty} debit from ${(0, import_dayjs_min.default)(selectedDebit.sourceDate).format("DD MMM YYYY")} will be settled; no C-OFF`
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								sx: {
									mt: 1,
									background: "#E2E8F0",
									color: "#475569",
									fontWeight: 900
								},
								size: "small",
								label: employeeDebits.length ? "Select a debit to settle" : "No outstanding debit for this employee"
							})] }),
							mode === "cross_date" && destinationAssignment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									mt: .4,
									fontSize: 12,
									fontWeight: 800
								},
								children: [
									destinationDate === date ? "Single assignment" : "Destination",
									": ",
									(0, import_dayjs_min.default)(destinationDate).format("DD MMM YYYY"),
									" · currently ",
									destinationAssignment.assignedDuty || "No duty",
									" · will become ",
									destinationDuty || first?.assignedDuty || "-",
									" · ",
									destinationAssignment.groupName || "No group"
								]
							}), [
								"OFF",
								"O1",
								"O2"
							].includes(String(destinationAssignment.assignedDuty || "").toUpperCase()) && first && ([
								"OFF",
								"O1",
								"O2"
							].includes(String(first.assignedDuty || "").toUpperCase()) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								sx: {
									mt: 1,
									background: "#DCFCE7",
									color: "#166534",
									fontWeight: 900
								},
								size: "small",
								label: destinationDate === date ? "C-OFF will be registered for this additional OFF-day duty" : "C-OFF will be registered: source and destination are both OFF"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								sx: {
									mt: 1,
									background: "#FEF3C7",
									color: "#92400E",
									fontWeight: 900
								},
								size: "small",
								label: "No C-OFF: an existing working duty is being shifted to this OFF day"
							}))] })
						]
					}),
					canManage && mode === "balance" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							mt: 2.5,
							mb: 1,
							color: "#0F172A",
							fontWeight: 900
						},
						children: [
							"Outstanding deferred duties (",
							dutyDebits.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
						sx: {
							maxHeight: 240,
							border: "1px solid #F1D38A",
							borderRadius: 2
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
							size: "small",
							stickyHeader: true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Employee" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Original date" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Duty owed" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Group" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Reason" })
							] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [dutyDebits.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
								hover: true,
								selected: item.id === debitId,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.employeeName || item.employeeId }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											variant: "caption",
											children: item.employeeId
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: (0, import_dayjs_min.default)(item.sourceDate).format("DD MMM YYYY") }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										color: "warning",
										variant: "outlined",
										label: item.owedDuty || "Duty",
										sx: { fontWeight: 850 }
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.groupName || "-" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.reason || "-" })
								]
							}, item.id)), !dutyDebits.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								colSpan: 5,
								align: "center",
								children: "No outstanding duty debit."
							}) })] })]
						})
					})] }),
					(exchangeRequests.length > 0 || focusApprovals) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						id: "duty-exchange-approvals",
						direction: "row",
						spacing: 1,
						alignItems: "center",
						sx: {
							mt: 2.5,
							mb: 1,
							scrollMarginTop: 16
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#0F172A",
								fontWeight: 900
							},
							children: "Duty exchange approvals"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							size: "small",
							color: "warning",
							label: `${exchangeRequests.filter((item) => item.canAct).length} awaiting your action`
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
						sx: {
							maxHeight: 300,
							border: "1px solid #BFDBFE",
							borderRadius: 2
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
							size: "small",
							stickyHeader: true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Date" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Requested exchange" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Current stage" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Approval progress" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "right",
									children: "Action"
								})
							] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [exchangeRequests.map((request) => {
								const firstPerson = request.firstEmployee || {};
								const secondPerson = request.secondEmployee || {};
								const sicDone = (request.sicApprovals || []).filter((item) => item.status === "Approved").length;
								const sicTotal = (request.sicApprovals || []).length;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									id: `duty-exchange-request-${request.id}`,
									hover: true,
									sx: String(request.id) === String(initialRequestId) ? {
										background: "#FFF7D6",
										outline: "2px solid #F59E0B",
										outlineOffset: -2
									} : void 0,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: (0, import_dayjs_min.default)(request.date).format("DD MMM YYYY") }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: firstPerson.name || firstPerson.employeeId }),
											" (",
											firstPerson.assignedDuty || "-",
											", ",
											firstPerson.groupName || "-",
											")",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												variant: "caption",
												children: [
													"with ",
													secondPerson.name || secondPerson.employeeId,
													" (",
													secondPerson.assignedDuty || "-",
													", ",
													secondPerson.groupName || "-",
													")"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												variant: "caption",
												color: "text.secondary",
												children: request.reason
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											color: request.stage === "dic" ? "warning" : "info",
											label: request.stage === "other_employee" ? "Other employee" : request.stage === "sic" ? "SIC approval" : "Final DIC / RO"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												variant: "caption",
												display: "block",
												sx: { fontWeight: 800 },
												children: ["1. Colleague: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: { color: request.stage === "other_employee" ? "#D97706" : "#16A34A" },
													children: request.stage === "other_employee" ? "Pending" : "Approved"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												variant: "caption",
												display: "block",
												sx: { fontWeight: 800 },
												children: ["2. SIC: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: { color: request.stage === "sic" ? "#D97706" : request.stage === "dic" || request.stage === "complete" ? "#16A34A" : "#64748B" },
													children: request.stage === "sic" ? `Pending (${sicDone}/${sicTotal})` : request.stage === "dic" || request.stage === "complete" ? `Approved (${sicDone}/${sicTotal})` : "Awaiting Colleague"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												variant: "caption",
												display: "block",
												sx: { fontWeight: 800 },
												children: ["3. DIC / RO: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: { color: request.stage === "dic" ? "#D97706" : request.stage === "complete" ? "#16A34A" : "#64748B" },
													children: request.stage === "dic" ? "Pending Approval" : request.stage === "complete" ? "Approved" : "Awaiting Stages"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "text",
												onClick: () => setViewingExchange(request),
												sx: {
													textTransform: "none",
													fontSize: 10.5,
													fontWeight: 900,
													p: 0,
													mt: .3
												},
												children: "View Sections & Status →"
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											children: request.canAct || isDICOrReportingOfficer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: {
													display: "flex",
													justifyContent: "flex-end",
													gap: .75
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "small",
													color: "success",
													variant: "contained",
													onClick: () => decideExchange(request, "approve"),
													sx: {
														textTransform: "none",
														fontWeight: 900,
														whiteSpace: "nowrap"
													},
													children: isDICOrReportingOfficer ? "Approve (as DIC / RO)" : "Approve"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "small",
													color: "error",
													variant: "outlined",
													onClick: () => decideExchange(request, "reject"),
													sx: {
														textTransform: "none",
														fontWeight: 900
													},
													children: "Reject"
												})]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: {
													display: "flex",
													flexDirection: "column",
													alignItems: "flex-end"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													variant: "caption",
													color: "text.secondary",
													children: ["Awaiting ", request.stage === "other_employee" ? "colleague acceptance" : request.stage === "sic" ? "Shift In-Charge" : "DIC / RO approval"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "small",
													variant: "text",
													onClick: () => setViewingExchange(request),
													sx: {
														textTransform: "none",
														fontSize: 10.5,
														fontWeight: 900,
														p: 0
													},
													children: "View Details"
												})]
											})
										})
									]
								}, request.id);
							}), !exchangeRequests.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								colSpan: 5,
								align: "center",
								children: requestsLoaded ? "No pending exchange requests in your scope." : "Loading exchange requests..."
							}) })] })]
						})
					})] }),
					canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: 2.5,
							mb: 1,
							color: "#0F172A",
							fontWeight: 900
						},
						children: "Recent duty changes"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
						sx: {
							maxHeight: 320,
							minHeight: history.length ? 120 : 72,
							border: "1px solid #E2E8F0",
							borderRadius: 2
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
							size: "small",
							stickyHeader: true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Date" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Event" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Employee" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Previous" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Changed to" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Reason" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Changed by" })
							] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [history.map((item) => {
								const isSIC = Boolean(item.updated?.isActingSIC) || String(item.source || "").toLowerCase().includes("sic");
								const isReplacement = Boolean(item.updated?.replacementDuty) || String(item.source || "").toLowerCase().includes("replacement");
								const isDutyDebit = Boolean(item.dutyDebitCreated);
								const isDutySettlement = Boolean(item.dutyDebitSettled);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									hover: true,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: (0, import_dayjs_min.default)(item.date).format("DD MMM YYYY") }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											variant: "outlined",
											color: isDutyDebit ? "warning" : isDutySettlement ? "success" : isSIC ? "warning" : isReplacement ? "info" : "default",
											label: isDutyDebit ? "Duty debit +1" : isDutySettlement ? "Duty debit -1" : isSIC ? "Acting SIC" : isReplacement ? "Replacement duty" : "Duty change",
											sx: { fontWeight: 850 }
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.employeeName || item.employeeId }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												variant: "caption",
												children: item.employeeId
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
											item.previous?.assignedDuty || "-",
											" · ",
											item.previous?.groupName || "-"
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
											item.updated?.assignedDuty || "-",
											" · ",
											item.updated?.groupName || "-",
											isSIC && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												variant: "caption",
												fontWeight: 850,
												color: "warning.main",
												children: "Acting SIC allocated"
											})] }),
											isReplacement && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												variant: "caption",
												fontWeight: 850,
												color: "info.main",
												children: ["Replacement allocated", item.replacedEmployeeName ? ` for ${item.replacedEmployeeName}` : ""]
											})] }),
											item.compOffAwarded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: "C-OFF awarded",
												sx: {
													mt: .5,
													height: 20,
													background: "#DCFCE7",
													color: "#166534",
													fontWeight: 850
												}
											})] })
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.reason || "-" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.changedByName || item.changedBy || "-" })
									]
								}, item._id);
							}), !history.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								colSpan: 7,
								align: "center",
								children: "No duty changes recorded in this period."
							}) })] })]
						})
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(viewingExchange),
				onClose: () => setViewingExchange(null),
				fullWidth: true,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: {
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							color: "#0F172A",
							fontWeight: 900
						},
						children: ["Duty Exchange Approval Sections", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							onClick: () => setViewingExchange(null),
							size: "small",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						dividers: true,
						sx: { p: 2.5 },
						children: viewingExchange && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: 2,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										p: 1.5,
										borderRadius: 2,
										background: "#F8FAFC",
										border: "1px solid #E2E8F0"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 12,
												fontWeight: 900,
												color: "#64748B",
												textTransform: "uppercase"
											},
											children: ["Exchange Details · ", (0, import_dayjs_min.default)(viewingExchange.date).format("DD MMM YYYY")]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												mt: .5,
												fontSize: 14,
												fontWeight: 900,
												color: "#0F172A"
											},
											children: [
												viewingExchange.firstEmployee?.name || viewingExchange.firstEmployee?.employeeId,
												" (",
												viewingExchange.firstEmployee?.assignedDuty || "-",
												", ",
												viewingExchange.firstEmployee?.groupName || "-",
												")",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: { color: "#0057B7" },
													children: "⇄ Swapping with: "
												}),
												viewingExchange.secondEmployee?.name || viewingExchange.secondEmployee?.employeeId,
												" (",
												viewingExchange.secondEmployee?.assignedDuty || "-",
												", ",
												viewingExchange.secondEmployee?.groupName || "-",
												")"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												mt: .5,
												fontSize: 12,
												color: "#475569"
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Operational Reason:" }),
												" ",
												viewingExchange.reason || "Mutual shift exchange"
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 13,
										fontWeight: 950,
										color: "#0F172A",
										textTransform: "uppercase"
									},
									children: "Section-wise Approval Status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
									variant: "outlined",
									sx: {
										p: 1.5,
										borderRadius: 2,
										borderColor: viewingExchange.stage === "other_employee" ? "#FCD34D" : "#86EFAC",
										background: viewingExchange.stage === "other_employee" ? "#FFFBEB" : "#F0FDF4"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										justifyContent: "space-between",
										alignItems: "center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 12,
												fontWeight: 900,
												color: "#0F172A"
											},
											children: "Section 1: Colleague Acceptance"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 11,
												color: "#64748B"
											},
											children: ["Colleague: ", viewingExchange.secondEmployee?.name || viewingExchange.secondEmployee?.employeeId]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: viewingExchange.stage === "other_employee" ? "Pending Acceptance" : "Approved",
											color: viewingExchange.stage === "other_employee" ? "warning" : "success",
											sx: { fontWeight: 900 }
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											mt: .5,
											fontSize: 11,
											color: viewingExchange.stage === "other_employee" ? "#B45309" : "#15803D"
										},
										children: viewingExchange.stage === "other_employee" ? "⏳ Pending mutual confirmation from the exchange colleague." : "✓ Colleague has accepted the exchange request."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
									variant: "outlined",
									sx: {
										p: 1.5,
										borderRadius: 2,
										borderColor: viewingExchange.stage === "sic" ? "#FCD34D" : ["dic", "complete"].includes(viewingExchange.stage) ? "#86EFAC" : "#E2E8F0",
										background: viewingExchange.stage === "sic" ? "#FFFBEB" : ["dic", "complete"].includes(viewingExchange.stage) ? "#F0FDF4" : "#F8FAFC"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											justifyContent: "space-between",
											alignItems: "center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 12,
													fontWeight: 900,
													color: "#0F172A"
												},
												children: "Section 2: Shift In-Charge (SIC) Approval"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												sx: {
													fontSize: 11,
													color: "#64748B"
												},
												children: ["Affected groups: ", Array.from(new Set([viewingExchange.firstEmployee?.groupName, viewingExchange.secondEmployee?.groupName].filter(Boolean))).join(", ") || "Concerned Groups"]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: viewingExchange.stage === "sic" ? "Pending SIC" : ["dic", "complete"].includes(viewingExchange.stage) ? "SIC Approved" : "Awaiting Colleague",
												color: viewingExchange.stage === "sic" ? "warning" : ["dic", "complete"].includes(viewingExchange.stage) ? "success" : "default",
												sx: { fontWeight: 900 }
											})]
										}),
										(viewingExchange.sicApprovals || []).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
											spacing: .5,
											sx: { mt: 1 },
											children: viewingExchange.sicApprovals.map((entry, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: {
													p: .8,
													borderRadius: 1,
													bgcolor: "#FFFFFF",
													border: "1px solid #E2E8F0",
													display: "flex",
													justifyContent: "space-between",
													alignItems: "center",
													fontSize: 11
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [entry.groupName || `Group ${idx + 1}`, " SIC:"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: entry.status || "Pending",
													color: entry.status === "Approved" ? "success" : "warning",
													sx: {
														height: 20,
														fontSize: 10,
														fontWeight: 800
													}
												})]
											}, idx))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												mt: .5,
												fontSize: 11,
												color: viewingExchange.stage === "sic" ? "#B45309" : ["dic", "complete"].includes(viewingExchange.stage) ? "#15803D" : "#64748B"
											},
											children: viewingExchange.stage === "sic" ? "⏳ Awaiting Shift In-Charge recommendation for shift staffing." : ["dic", "complete"].includes(viewingExchange.stage) ? "✓ Both Shift In-Charges have approved this exchange." : "Awaiting colleague acceptance prior to SIC review."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
									variant: "outlined",
									sx: {
										p: 1.5,
										borderRadius: 2,
										borderColor: viewingExchange.stage === "dic" ? "#FCD34D" : viewingExchange.stage === "complete" ? "#86EFAC" : "#E2E8F0",
										background: viewingExchange.stage === "dic" ? "#FFFBEB" : viewingExchange.stage === "complete" ? "#F0FDF4" : "#F8FAFC"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										justifyContent: "space-between",
										alignItems: "center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 12,
												fontWeight: 900,
												color: "#0F172A"
											},
											children: "Section 3: Department In-Charge (DIC) / Reporting Officer"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 11,
												color: "#64748B"
											},
											children: "Final approving authority & roster application"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: viewingExchange.stage === "dic" ? "Pending DIC / RO" : viewingExchange.stage === "complete" ? "Finally Approved" : "Awaiting Stages",
											color: viewingExchange.stage === "dic" ? "warning" : viewingExchange.stage === "complete" ? "success" : "default",
											sx: { fontWeight: 900 }
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											mt: .5,
											fontSize: 11,
											color: viewingExchange.stage === "dic" ? "#B45309" : viewingExchange.stage === "complete" ? "#15803D" : "#64748B"
										},
										children: viewingExchange.stage === "dic" ? "⏳ Ready for DIC / Reporting Officer final approval and roster exchange." : viewingExchange.stage === "complete" ? "✓ Final approval granted by DIC / Reporting Officer." : "Will unlock once colleague and SIC approvals are recorded."
									})]
								}),
								(viewingExchange.canAct || isDICOrReportingOfficer) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1,
									justifyContent: "flex-end",
									sx: { pt: 1 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "contained",
										color: "success",
										disabled: loading,
										onClick: async () => {
											const req = viewingExchange;
											setViewingExchange(null);
											await decideExchange(req, "approve");
										},
										sx: {
											textTransform: "none",
											fontWeight: 900
										},
										children: isDICOrReportingOfficer ? "Approve (as DIC / RO)" : "Approve Exchange"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outlined",
										color: "error",
										disabled: loading,
										onClick: async () => {
											const req = viewingExchange;
											setViewingExchange(null);
											await decideExchange(req, "reject");
										},
										sx: {
											textTransform: "none",
											fontWeight: 900
										},
										children: "Reject"
									})]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogActions, {
						sx: {
							px: 2.5,
							py: 1.5
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setViewingExchange(null),
							sx: {
								textTransform: "none",
								fontWeight: 800
							},
							children: "Close"
						})
					})
				]
			})
		]
	});
}
export { DutyReassignmentPanel as t };
