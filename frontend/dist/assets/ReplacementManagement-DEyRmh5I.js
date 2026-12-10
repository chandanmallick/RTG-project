import { H as require_dayjs_min, Jn as __toESM, Jt as Paper, Nt as Chip, Q as Select, R as api, St as Box, Un as require_react, Ut as IconButton, Vt as Alert, X as TextField, Z as Stack, _t as Checkbox, ct as InputLabel, dt as FormControl, ft as DialogTitle, ht as Dialog, mt as DialogActions, pt as DialogContent, ut as FormControlLabel, y as Mail, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-GYm6gZE8.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-B157BrvX.js";
import { t as TableContainer } from "./TableContainer-Dy1PHGEU.js";
import { t as MenuItem } from "./MenuItem-njYqNOA8.js";
import { n as AccordionDetails, r as Accordion, t as AccordionSummary } from "./AccordionSummary-Bxs7p7EB.js";
import { t as Collapse } from "./Collapse-CqZGGxZT.js";
import { t as Switch } from "./Switch-defVLjA6.js";
import { t as ExpandMore_default } from "./ExpandMore-zjy0fmUb.js";
import { t as DutyReassignmentPanel } from "./DutyReassignmentPanel-DVOHzKBz.js";
import { t as WorkflowHeader } from "./WorkflowHeader-424NXJqD.js";
import { t as ReplacementRosterPanel } from "./ReplacementRosterPanel-lQGR3Rbl.js";
import { t as SpecialRosterMatrix } from "./SpecialRosterMatrix-BdwEw3cC.js";
// src/crewLegacy/ReplacementManagement.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_dayjs_min = /* @__PURE__ */ __toESM(require_dayjs_min(), 1);
var import_jsx_runtime = require_jsx_runtime();
function ReplacementManagement({ initialWorkflow } = {}) {
	const [pendingLeaves, setPendingLeaves] = (0, import_react.useState)([]);
	const [assignedReplacements, setAssignedReplacements] = (0, import_react.useState)([]);
	const [decisionAudit, setDecisionAudit] = (0, import_react.useState)([]);
	const [candidates, setCandidates] = (0, import_react.useState)([]);
	const [selectedLeave, setSelectedLeave] = (0, import_react.useState)(null);
	const [dialogOpen, setDialogOpen] = (0, import_react.useState)(false);
	const [history, setHistory] = (0, import_react.useState)([]);
	const [startDate, setStartDate] = (0, import_react.useState)("");
	const [endDate, setEndDate] = (0, import_react.useState)("");
	const [employeeId, setEmployeeId] = (0, import_react.useState)("");
	const [selectedMode, setSelectedMode] = (0, import_react.useState)("normal");
	const [overrideCategory, setOverrideCategory] = (0, import_react.useState)(false);
	const [assignError, setAssignError] = (0, import_react.useState)("");
	const [selectedCandidate, setSelectedCandidate] = (0, import_react.useState)(null);
	const [sicDialogOpen, setSicDialogOpen] = (0, import_react.useState)(false);
	const [selectedSIC, setSelectedSIC] = (0, import_react.useState)("");
	const [sicCandidates, setSicCandidates] = (0, import_react.useState)([]);
	const [sicScope, setSicScope] = (0, import_react.useState)("shift");
	const [actingSICShift, setActingSICShift] = (0, import_react.useState)("Evening");
	const [pendingSIC, setPendingSIC] = (0, import_react.useState)([]);
	const [sicExchangeContext, setSicExchangeContext] = (0, import_react.useState)(null);
	const [halfDuty, setHalfDuty] = (0, import_react.useState)(false);
	const [candidateFilter, setCandidateFilter] = (0, import_react.useState)("auto");
	const [candidateHistory, setCandidateHistory] = (0, import_react.useState)({
		open: false,
		employee: null,
		rows: [],
		loading: false,
		error: ""
	});
	const [switchDate, setSwitchDate] = (0, import_react.useState)((0, import_dayjs_min.default)().format("YYYY-MM-DD"));
	const [switchOptions, setSwitchOptions] = (0, import_react.useState)([]);
	const [switchEmployeeId, setSwitchEmployeeId] = (0, import_react.useState)("");
	const [switchDuty, setSwitchDuty] = (0, import_react.useState)("");
	const [switchGroup, setSwitchGroup] = (0, import_react.useState)("");
	const [switchReason, setSwitchReason] = (0, import_react.useState)("");
	const [switchLeaveId, setSwitchLeaveId] = (0, import_react.useState)("");
	const [switchMode, setSwitchMode] = (0, import_react.useState)("normal");
	const [switchHistory, setSwitchHistory] = (0, import_react.useState)([]);
	const [switchNotice, setSwitchNotice] = (0, import_react.useState)(null);
	const [switchSaving, setSwitchSaving] = (0, import_react.useState)(false);
	const [canSwitchDuty, setCanSwitchDuty] = (0, import_react.useState)(true);
	const [historyVisible, setHistoryVisible] = (0, import_react.useState)(false);
	const [showOlderAssignments, setShowOlderAssignments] = (0, import_react.useState)(false);
	const [futureLeaveOnly, setFutureLeaveOnly] = (0, import_react.useState)(true);
	const [requiredReplacementOnly, setRequiredReplacementOnly] = (0, import_react.useState)(true);
	const [adminCancelDialog, setAdminCancelDialog] = (0, import_react.useState)({
		open: false,
		row: null,
		reason: "",
		submitting: false,
		error: ""
	});
	const openAdminCancelDialog = (row) => {
		setAdminCancelDialog({
			open: true,
			row,
			reason: "",
			submitting: false,
			error: ""
		});
	};
	const submitAdminCancelWithRemarks = async () => {
		const row = adminCancelDialog.row;
		const trimmed = String(adminCancelDialog.reason || "").trim();
		if (!row || !trimmed) return;
		setAdminCancelDialog((prev) => ({
			...prev,
			submitting: true,
			error: ""
		}));
		try {
			const targetId = row.id || row.leaveId || "by-employee";
			await api.put(`/replacement/notifications/deny/${targetId}`, {
				reason: trimmed,
				employeeId: row.employeeId,
				date: row.date
			});
			setAdminCancelDialog({
				open: false,
				row: null,
				reason: "",
				submitting: false,
				error: ""
			});
			await Promise.all([
				fetchPendingLeaves(),
				fetchPendingSIC(),
				fetchAssignedReplacements(),
				fetchDecisionAudit()
			]);
			setSwitchNotice({
				severity: "success",
				text: `Duty for ${row.employeeName || row.employeeId} on ${row.date} cancelled/denied with remarks. Revocation mail triggered and denial logged.`
			});
		} catch (err) {
			setAdminCancelDialog((prev) => ({
				...prev,
				submitting: false,
				error: err.response?.data?.detail || "Failed to cancel/deny duty assignment."
			}));
		}
	};
	const [triggeringMailKey, setTriggeringMailKey] = (0, import_react.useState)(null);
	const [historyStatusFilter, setHistoryStatusFilter] = (0, import_react.useState)("ALL");
	const handleTriggerCancellationMail = async (item) => {
		const key = item.id || `${item.employeeId}-${item.date}`;
		setTriggeringMailKey(key);
		try {
			const res = await api.post("/replacement/trigger-cancellation-mail", {
				notificationId: item.id,
				employeeId: item.employeeId,
				date: item.date,
				shift: item.assignedDuty,
				reason: item.reason
			});
			setSwitchNotice({
				severity: "success",
				text: res.data?.message || `Cancellation notification email sent for ${item.employeeName || item.employeeId}.`
			});
			await fetchDecisionAudit();
		} catch (err) {
			setSwitchNotice({
				severity: "error",
				text: err.response?.data?.detail || `Failed to send cancellation email for ${item.employeeName || item.employeeId}.`
			});
		} finally {
			setTriggeringMailKey(null);
		}
	};
	const handleTriggerDutyMail = async (item) => {
		const key = item.id || `${item.employeeId}-${item.date}`;
		setTriggeringMailKey(key);
		try {
			const res = await api.post("/replacement/trigger-duty-mail", {
				notificationId: item.id,
				employeeId: item.employeeId,
				date: item.date,
				shift: item.assignedDuty
			});
			setSwitchNotice({
				severity: "success",
				text: res.data?.message || `Duty notification email sent to ${item.employeeName || item.employeeId}.`
			});
			await fetchDecisionAudit();
		} catch (err) {
			setSwitchNotice({
				severity: "error",
				text: err.response?.data?.detail || `Failed to send duty email to ${item.employeeName || item.employeeId}.`
			});
		} finally {
			setTriggeringMailKey(null);
		}
	};
	const sicShortcutHandled = import_react.useRef(false);
	const [activeWorkflow, setActiveWorkflow] = (0, import_react.useState)(() => {
		const params = new URLSearchParams(window.location.search);
		const tabParam = params.get("tab") || params.get("section");
		if ([
			"duty",
			"matrix",
			"leave",
			"board",
			"sic",
			"roster"
		].includes(tabParam)) return tabParam;
		if (["history", "audit"].includes(tabParam)) return "board";
		if ([
			"duty",
			"matrix",
			"leave",
			"board",
			"sic",
			"roster"
		].includes(initialWorkflow)) return initialWorkflow;
		if (params.get("action") === "assign-sic") return "sic";
		if (params.get("action") === "leave") return "leave";
		if (params.get("action") === "review") return "roster";
		return "duty";
	});
	(0, import_react.useEffect)(() => {
		if (!activeWorkflow) return;
		window.setTimeout(() => document.getElementById(`replacement-workflow-${activeWorkflow}`)?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		}), 220);
	}, [activeWorkflow]);
	(0, import_react.useEffect)(() => {
		fetchPendingLeaves();
		fetchAssignedReplacements();
		fetchDecisionAudit();
		fetchPendingSIC();
	}, []);
	const fetchPendingLeaves = async () => {
		try {
			const rows = (await api.get("/replacement/pending")).data || [];
			setPendingLeaves(rows);
			const params = new URLSearchParams(window.location.search);
			if (params.get("action") === "leave" && !selectedLeave) {
				const target = rows.find((leave) => leave.date === params.get("date") && String(leave.employeeId || "") === String(params.get("employeeId") || ""));
				if (target) {
					setActiveWorkflow("leave");
					openCandidateDialog(target);
				}
			}
		} catch (err) {
			console.error(err);
			alert("Failed to load replacement data");
		}
	};
	const fetchHistory = async () => {
		try {
			const params = {};
			if (startDate) params.startDate = startDate;
			if (endDate) params.endDate = endDate;
			if (employeeId) params.employeeId = employeeId;
			const res = await api.get("/replacement/history", { params });
			setHistory(res.data || []);
		} catch (err) {
			console.error(err);
			alert("Failed to load replacement history");
		}
	};
	const loadCandidates = async (leave, filterValue = candidateFilter) => {
		const res = await api.get(`/replacement/candidates/${leave.id}`, { params: { roleFilter: filterValue } });
		setCandidates(res.data || []);
	};
	const openCandidateHistory = async (candidate) => {
		setCandidateHistory({
			open: true,
			employee: candidate,
			rows: [],
			loading: true,
			error: ""
		});
		try {
			const res = await api.get("/replacement/history", { params: { employeeId: candidate.employeeId } });
			setCandidateHistory((current) => ({
				...current,
				rows: res.data || [],
				loading: false
			}));
		} catch (err) {
			setCandidateHistory((current) => ({
				...current,
				loading: false,
				error: err.response?.data?.detail || "Replacement-duty history could not be loaded."
			}));
		}
	};
	const fetchDutySwitchOptions = async () => {
		try {
			const [optionResult, historyResult] = await Promise.all([api.get("/replacement/duty-switch/options", { params: { date: switchDate } }), api.get("/replacement/duty-switch/history", { params: {
				startDate: (0, import_dayjs_min.default)(switchDate).subtract(30, "day").format("YYYY-MM-DD"),
				endDate: switchDate
			} })]);
			setSwitchOptions(optionResult.data || []);
			setSwitchHistory(historyResult.data || []);
			setCanSwitchDuty(true);
			setSwitchNotice(null);
		} catch (err) {
			setSwitchOptions([]);
			setSwitchHistory([]);
			setCanSwitchDuty(false);
			if (err.response?.status !== 403) setSwitchNotice({
				severity: "error",
				text: err.response?.data?.detail || "Duty-switch data could not be loaded."
			});
		}
	};
	switchOptions.find((item) => item.employeeId === switchEmployeeId);
	pendingLeaves.find((item) => item.id === switchLeaveId);
	[...new Set([
		...switchOptions.map((item) => item.assignedDuty),
		"M1",
		"M2",
		"E1",
		"E2",
		"N1",
		"N2",
		"O1",
		"O2"
	].filter(Boolean))];
	[...new Set(switchOptions.map((item) => item.groupName).filter(Boolean))];
	pendingLeaves.filter((item) => item.date === switchDate);
	const fetchAssignedReplacements = async () => {
		try {
			const res = await api.get("/replacement/assigned");
			setAssignedReplacements(res.data || []);
		} catch (err) {
			console.error(err);
		}
	};
	const deleteReplacementAssignment = async (assignment) => {
		const reason = window.prompt(`Reason for deleting the replacement assignment of ${assignment.replacement?.name || assignment.replacement?.employeeId || "this employee"}:`, "Operational requirement changed");
		if (reason === null) return;
		if (!reason.trim()) {
			alert("Enter a reason before deleting the assignment.");
			return;
		}
		if (!window.confirm("Delete this replacement assignment and restore the employee's original duty?")) return;
		try {
			await api.delete(`/replacement/assign/${assignment.id}`, { data: { reason: reason.trim() } });
			await Promise.all([
				fetchPendingLeaves(),
				fetchAssignedReplacements(),
				fetchDecisionAudit(),
				fetchDutySwitchOptions()
			]);
		} catch (err) {
			alert(err.response?.data?.detail || "Replacement assignment could not be deleted.");
		}
	};
	const fetchDecisionAudit = async () => {
		try {
			const params = {};
			if (startDate) params.startDate = startDate;
			if (endDate) params.endDate = endDate;
			if (employeeId) params.employeeId = employeeId;
			const res = await api.get("/replacement/assignment-audit", { params });
			setDecisionAudit(res.data || []);
		} catch (err) {
			console.error("Failed to load replacement decision audit", err);
		}
	};
	const openCandidateDialog = async (leave) => {
		try {
			const defaultFilter = leave.isSIC ? "sic" : "shift_engineer";
			setCandidateFilter(defaultFilter);
			setSelectedMode("normal");
			setOverrideCategory(false);
			setAssignError("");
			setSelectedLeave(leave);
			await loadCandidates(leave, defaultFilter);
			setSelectedCandidate(null);
			setSelectedSIC("");
			setDialogOpen(true);
		} catch (err) {
			console.error(err);
			alert("Failed to load candidates");
		}
	};
	const handleCandidateFilterChange = async (value) => {
		setCandidateFilter(value);
		if (!selectedLeave) return;
		try {
			await loadCandidates(selectedLeave, value);
		} catch (err) {
			console.error(err);
			alert("Failed to refresh candidates");
		}
	};
	const assignReplacement = async (employeeId) => {
		setAssignError("");
		try {
			await api.put(`/replacement/assign/${selectedLeave.id}`, {
				replacementEmployeeId: employeeId,
				mode: selectedMode,
				halfDuty,
				overrideCategory: overrideCategory || selectedMode === "double"
			});
			const selected = candidates.find((c) => c.employeeId === employeeId);
			setSelectedCandidate(selected);
			setDialogOpen(false);
			await Promise.all([
				fetchPendingLeaves(),
				fetchPendingSIC(),
				fetchAssignedReplacements(),
				fetchDecisionAudit()
			]);
			setSwitchNotice({
				severity: "success",
				text: selectedMode === "double" ? `C-OFF Double Duty assigned to ${selected?.name || employeeId}. C-OFF credit & coverage updated.` : `Replacement assigned to ${selected?.name || employeeId}. It is now visible in the assigned coverage board.`
			});
			if (selectedLeave?.isSIC) await openSICDialog(selectedLeave, "Replacement workflow");
		} catch (err) {
			console.error(err);
			const detail = err.response?.data?.detail || "Assignment failed";
			setAssignError(detail);
		}
	};
	const openSICDialog = async (leave, source = "Direct acting-SIC assignment", scope = "shift") => {
		try {
			setSelectedLeave({
				...leave,
				sicAssignmentSource: source
			});
			setSicScope(scope);
			setActingSICShift(leave?.actingSIC?.shift || leave?.assignedDuty || "Evening");
			const res = await api.get(`/replacement/sic-candidates/${leave.id}`, { params: { scope } });
			setSicCandidates(res.data || []);
			setSelectedSIC((res.data || []).some((candidate) => candidate.employeeId === leave.actingSIC?.employeeId) ? leave.actingSIC.employeeId : "");
			setSicDialogOpen(true);
		} catch (err) {
			console.error(err);
			alert("Failed to load SIC candidates");
		}
	};
	const assignSIC = async () => {
		if (!selectedLeave?.id || !selectedSIC) {
			setSwitchNotice({
				severity: "warning",
				text: "Select an acting SIC employee before saving."
			});
			return;
		}
		try {
			await api.put(`/replacement/assign-sic/${selectedLeave.id}`, {
				sicEmployeeId: selectedSIC,
				scope: sicScope,
				actingSICShift,
				source: selectedLeave.sicAssignmentSource || "Direct acting-SIC assignment"
			});
			setSicDialogOpen(false);
			await Promise.all([
				fetchPendingLeaves(),
				fetchPendingSIC(),
				fetchDecisionAudit(),
				fetchAssignedReplacements()
			]);
			setSwitchNotice({
				severity: "success",
				text: `Acting SIC assigned to ${selectedSIC}.`
			});
		} catch (err) {
			console.error(err);
			setSwitchNotice({
				severity: "error",
				text: err.response?.data?.detail || "SIC assignment failed. Refresh the pending SIC list and try again."
			});
		}
	};
	const fetchPendingSIC = async () => {
		try {
			const res = await api.get("/replacement/pending-sic");
			setPendingSIC(res.data || []);
		} catch (err) {
			console.error(err);
		}
	};
	(0, import_react.useEffect)(() => {
		if (sicShortcutHandled.current || !pendingSIC.length) return;
		const params = new URLSearchParams(window.location.search);
		if (params.get("action") !== "assign-sic") return;
		const leaveId = params.get("leaveId");
		const leaveDate = params.get("date");
		const target = pendingSIC.find((leave) => leaveId && String(leave.id) === String(leaveId) || !leaveId && leaveDate && leave.date === leaveDate);
		if (!target) return;
		sicShortcutHandled.current = true;
		openSICDialog(target, "Completed-leave SIC coverage action");
	}, [pendingSIC]);
	const openSICExchange = (leave) => {
		setSicExchangeContext({
			leave,
			token: Date.now()
		});
		setActiveWorkflow("duty");
		window.setTimeout(() => {
			document.getElementById("replacement-workflow-duty")?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}, 220);
	};
	const orderedCandidates = [...candidates].sort((left, right) => {
		const leftOrder = Number(left.serialNo ?? Number.MAX_SAFE_INTEGER);
		const rightOrder = Number(right.serialNo ?? Number.MAX_SAFE_INTEGER);
		if (leftOrder !== rightOrder) return leftOrder - rightOrder;
		return String(left.name || "").localeCompare(String(right.name || ""));
	});
	const assignedByLeaveId = new Map(assignedReplacements.map((item) => [String(item.id), item]));
	const auditedLeaveIds = new Set(decisionAudit.map((item) => String(item.leaveId || "")).filter(Boolean));
	const filteredAssignedReplacements = assignedReplacements.filter((item) => (!startDate || String(item.date || "") >= startDate) && (!endDate || String(item.date || "") <= endDate) && (!employeeId || String(item.replacement?.employeeId || "").includes(employeeId.trim())));
	const mergedReplacementRows = [...decisionAudit.map((audit) => ({
		...audit,
		rowKey: `audit-${audit.id}`,
		currentAssignment: assignedByLeaveId.get(String(audit.leaveId || "")) || null
	})), ...filteredAssignedReplacements.filter((item) => !auditedLeaveIds.has(String(item.id))).map((item) => ({
		rowKey: `assigned-${item.id}`,
		leaveId: item.id,
		date: item.date,
		groupName: item.groupName,
		assignedDuty: item.assignedDuty,
		assignmentMode: item.replacement?.mode,
		employeeId: item.replacement?.employeeId,
		employeeName: item.replacement?.name,
		replacedEmployeeId: item.employeeId,
		replacedEmployeeName: item.name,
		leaveType: item.leaveType,
		status: item.notificationStatus,
		reason: item.notificationReason,
		autoAccepted: item.notificationAutoAccepted,
		mailDelivery: item.mailDelivery,
		decisionHistory: item.decisionHistory || [],
		controllerNames: [],
		currentAssignment: item
	}))];
	const visibleReplacementRows = showOlderAssignments ? mergedReplacementRows : mergedReplacementRows.filter((item) => !item.date || item.date >= (0, import_dayjs_min.default)().format("YYYY-MM-DD"));
	const statusFilteredReplacementRows = visibleReplacementRows.filter((item) => {
		if (historyStatusFilter === "DENIED") return item.status === "Denied" || item.status === "Cancelled";
		if (historyStatusFilter === "AUTO") return Boolean(item.autoAccepted);
		if (historyStatusFilter === "ACCEPTED") return item.status === "Accepted";
		if (historyStatusFilter === "PENDING") return item.status === "Pending" || !item.status;
		if (historyStatusFilter === "MAIL_FAILED") return item.mailDelivery?.status === "failed" || item.cancellationMailDelivery?.status === "failed";
		return true;
	});
	const countDenied = visibleReplacementRows.filter((r) => r.status === "Denied" || r.status === "Cancelled").length;
	const countAuto = visibleReplacementRows.filter((r) => r.autoAccepted).length;
	const countAccepted = visibleReplacementRows.filter((r) => r.status === "Accepted").length;
	const countPending = visibleReplacementRows.filter((r) => r.status === "Pending" || !r.status).length;
	const countMailFailed = visibleReplacementRows.filter((r) => r.mailDelivery?.status === "failed" || r.cancellationMailDelivery?.status === "failed").length;
	const visiblePendingLeaves = pendingLeaves.filter((item) => (!futureLeaveOnly || String(item.date || "") >= (0, import_dayjs_min.default)().format("YYYY-MM-DD")) && (!requiredReplacementOnly || item.replacementRequired));
	const sourceLabel = (source) => ({
		replacement: "Replacement tagged",
		shift: "Same shift",
		otherShift: "Other shift",
		organization: "Organization"
	})[source] || "Eligible";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: { p: 3 },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: { mb: 2 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkflowHeader, {
					title: "Manpower coverage",
					subtitle: "One guided window for replacement, additional manpower, exchange and duty reallocation.",
					accent: "#0057B7",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => {
							setHistoryVisible((value) => !value);
							if (!historyVisible) fetchHistory();
						},
						size: "small",
						sx: {
							color: "#4338CA",
							border: "1px solid #C7D2FE",
							background: "#FFF",
							textTransform: "none",
							fontWeight: 850
						},
						children: historyVisible ? "Hide history" : "View history"
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				elevation: 0,
				sx: {
					mb: 2.5,
					p: .8,
					borderRadius: 3,
					border: "1px solid #D8E4F0",
					bgcolor: "#F8FAFC"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
					direction: "row",
					spacing: 1,
					flexWrap: "wrap",
					children: [
						{
							id: "duty",
							label: "Duty Assignment",
							badge: null,
							icon: "🔁"
						},
						{
							id: "matrix",
							label: "Drag & Drop Grid",
							badge: "Special Roster",
							icon: "⚡"
						},
						{
							id: "roster",
							label: "Replacement Roster & Matrix",
							badge: "Sequential D-5",
							icon: "✨"
						},
						{
							id: "leave",
							label: "Leave Replacements",
							badge: pendingLeaves.length,
							icon: "📋"
						},
						{
							id: "board",
							label: "Duty & Decision History",
							badge: assignedReplacements.length,
							icon: "📜"
						},
						{
							id: "sic",
							label: "SIC Coverage",
							badge: pendingSIC.length,
							icon: "🛡️"
						},
						{
							id: "events",
							label: "Special Event Coverage",
							badge: "Event Roster",
							icon: "⭐",
							link: "/crew/special-events"
						}
					].map((tab) => {
						const isActive = activeWorkflow === tab.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => {
								if (tab.link) {
									window.location.assign(tab.link);
									return;
								}
								setActiveWorkflow(tab.id);
							},
							sx: {
								px: 2,
								py: .9,
								borderRadius: 2.2,
								textTransform: "none",
								fontWeight: isActive ? 850 : 700,
								fontSize: "0.88rem",
								bgcolor: isActive ? "#0057B7" : "transparent",
								color: isActive ? "#FFFFFF" : "#475569",
								boxShadow: isActive ? "0 4px 12px rgba(0, 87, 183, 0.25)" : "none",
								"&:hover": {
									bgcolor: isActive ? "#004899" : "#EDF2F7",
									color: isActive ? "#FFFFFF" : "#1E293B"
								}
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: .8,
								alignItems: "center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.icon }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label }),
									tab.badge !== null && tab.badge !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: tab.badge,
										sx: {
											height: 20,
											fontSize: 10.5,
											fontWeight: 800,
											bgcolor: isActive ? "rgba(255, 255, 255, 0.25)" : "#E2E8F0",
											color: isActive ? "#FFFFFF" : "#334155"
										}
									})
								]
							})
						}, tab.id);
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeWorkflow === "roster",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "replacement-workflow-roster",
					sx: { scrollMarginTop: 110 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReplacementRosterPanel, { onRefreshReplacements: () => {
						fetchPendingLeaves();
						fetchAssignedReplacements();
						fetchDecisionAudit();
					} })
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeWorkflow === "matrix",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "replacement-workflow-matrix",
					sx: {
						scrollMarginTop: 110,
						mb: 3
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpecialRosterMatrix, {})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeWorkflow === "duty",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "replacement-workflow-duty",
					sx: { scrollMarginTop: 110 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DutyReassignmentPanel, {
						initialDate: sicExchangeContext?.leave?.date || new URLSearchParams(window.location.search).get("date"),
						initialMode: sicExchangeContext?.leave ? "exchange" : new URLSearchParams(window.location.search).get("mode") || "additional",
						initialEmployeeId: new URLSearchParams(window.location.search).get("employeeId") || "",
						initialLeave: sicExchangeContext?.leave || null,
						onChanged: async () => {
							fetchPendingLeaves();
							fetchAssignedReplacements();
							fetchDecisionAudit();
							fetchPendingSIC();
							if (sicExchangeContext?.leave) {
								const leave = sicExchangeContext.leave;
								setSicExchangeContext(null);
								await openSICDialog(leave, "Duty exchange workflow");
							}
						}
					}, sicExchangeContext?.token || new URLSearchParams(window.location.search).get("date") || "default-duty-reassignment")
				})
			}),
			false,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeWorkflow === "leave",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "replacement-workflow-leave",
					sx: { scrollMarginTop: 110 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Accordion, {
						defaultExpanded: true,
						sx: {
							borderRadius: 3,
							boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
							overflow: "hidden",
							mb: 3
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionSummary, {
							expandIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpandMore_default, {}),
							sx: {
								background: "linear-gradient(90deg,#2e7d32,#66bb6a)",
								color: "white",
								px: 3
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "h6",
								fontWeight: 600,
								children: "Leaves Requiring Replacement"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionDetails, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
							elevation: 0,
							sx: { p: 2 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									mb: 1.4,
									px: 1.2,
									py: .7,
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									gap: 1,
									flexWrap: "wrap",
									borderRadius: 2,
									background: "#F4FAF5",
									border: "1px solid #D5E8D8"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										fontSize: 11,
										color: "#475569",
										fontWeight: 800
									},
									children: [
										visiblePendingLeaves.length,
										" of ",
										pendingLeaves.length,
										" approved leave duties shown"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1.5,
									useFlexGap: true,
									flexWrap: "wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
										control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
											size: "small",
											checked: futureLeaveOnly,
											onChange: (event) => setFutureLeaveOnly(event.target.checked)
										}),
										label: "Future leave only",
										sx: {
											m: 0,
											"& .MuiFormControlLabel-label": {
												fontSize: 11,
												fontWeight: 850
											}
										}
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
										control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
											size: "small",
											checked: requiredReplacementOnly,
											onChange: (event) => setRequiredReplacementOnly(event.target.checked)
										}),
										label: "Required replacement only",
										sx: {
											m: 0,
											"& .MuiFormControlLabel-label": {
												fontSize: 11,
												fontWeight: 850
											}
										}
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
								sx: {
									maxHeight: 380,
									minHeight: visiblePendingLeaves.length ? 150 : 72,
									border: "1px solid #D7E3F4",
									borderRadius: 2
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									size: "small",
									stickyHeader: true,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										sx: { background: "#1b5e20" },
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { color: "white" },
												children: "Employee"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { color: "white" },
												children: "Group"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { color: "white" },
												children: "Date"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { color: "white" },
												children: "Leave Type"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { color: "white" },
												children: "Replacement required"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { color: "white" },
												children: "Action"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [visiblePendingLeaves.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										colSpan: 6,
										align: "center",
										children: "No approved leave matches the selected filters"
									}) }), visiblePendingLeaves.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										hover: true,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: l.name }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: l.groupName }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: (0, import_dayjs_min.default)(l.date).format("DD MMM YYYY") }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: l.leaveType }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												label: l.replacementRequired ? "R · Mandatory" : "Optional",
												size: "small",
												color: l.replacementRequired ? "error" : "default",
												variant: l.replacementRequired ? "filled" : "outlined"
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "contained",
												sx: { background: "#6a1b9a" },
												onClick: () => openCandidateDialog(l),
												children: "Assign"
											}), l.isSIC && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "outlined",
												color: "warning",
												sx: { ml: 1 },
												onClick: () => openSICDialog(l),
												children: "Acting SIC"
											})] })
										]
									}, l.id))] })]
								})
							})]
						}) })]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeWorkflow === "board",
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "replacement-workflow-board",
					sx: { scrollMarginTop: 110 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Accordion, {
						defaultExpanded: true,
						sx: {
							borderRadius: 3,
							boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
							overflow: "hidden",
							mb: 3
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionSummary, {
							expandIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpandMore_default, {}),
							sx: {
								background: "linear-gradient(90deg,#08103A,#0057B7)",
								color: "white",
								px: 3
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									width: "100%",
									pr: 2
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									variant: "h6",
									fontWeight: 700,
									children: "Replacement Duties & Decision History Board"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: `${visibleReplacementRows.length} Total Assignments`,
									sx: {
										bgcolor: "rgba(255,255,255,0.25)",
										color: "#FFFFFF",
										fontWeight: 800
									}
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionDetails, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								elevation: 0,
								sx: {
									p: 1.5,
									mb: 2,
									borderRadius: 2.5,
									bgcolor: "#F0F7FF",
									border: "1px solid #BAE6FD",
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									flexWrap: "wrap",
									gap: 1.5
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										display: "flex",
										alignItems: "center",
										gap: 1
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										variant: "subtitle2",
										sx: {
											fontWeight: 800,
											color: "#0369A1"
										},
										children: "📍 Portal History Tracking Locations:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										variant: "caption",
										sx: { color: "#475569" },
										children: "View complete records across duty allocations, rejections, mail delivery, and shift roles."
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: 1,
									flexWrap: "wrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: "outlined",
											component: "a",
											href: "/crew/reports?tab=replacement-pool",
											sx: {
												textTransform: "none",
												fontWeight: 700,
												fontSize: "0.78rem",
												bgcolor: "#fff",
												borderColor: "#7DD3FC",
												color: "#0284C7"
											},
											children: "📋 Employee Rejection Matrix & Pool History"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: "outlined",
											component: "a",
											href: "/crew/reports?tab=detail",
											sx: {
												textTransform: "none",
												fontWeight: 700,
												fontSize: "0.78rem",
												bgcolor: "#fff",
												borderColor: "#93C5FD",
												color: "#1D4ED8"
											},
											children: "📊 Comprehensive Activity Log (Leaves/Duties)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: "outlined",
											component: "a",
											href: "/crew/shift-history",
											sx: {
												textTransform: "none",
												fontWeight: 700,
												fontSize: "0.78rem",
												bgcolor: "#fff",
												borderColor: "#C7D2FE",
												color: "#4338CA"
											},
											children: "🔄 Shift History Admin"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "flex",
									gap: 1,
									mb: 1.5,
									flexWrap: "wrap",
									alignItems: "center"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										type: "date",
										size: "small",
										label: "From",
										InputLabelProps: { shrink: true },
										value: startDate,
										onChange: (e) => setStartDate(e.target.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										type: "date",
										size: "small",
										label: "To",
										InputLabelProps: { shrink: true },
										value: endDate,
										onChange: (e) => setEndDate(e.target.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										size: "small",
										label: "Replacement employee ID",
										value: employeeId,
										onChange: (e) => setEmployeeId(e.target.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "contained",
										onClick: fetchDecisionAudit,
										sx: {
											textTransform: "none",
											fontWeight: 800
										},
										children: "Refresh Board"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									mb: 1.5,
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									gap: 1,
									flexWrap: "wrap"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: .8,
									flexWrap: "wrap",
									alignItems: "center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											variant: "caption",
											sx: {
												fontWeight: 800,
												color: "#64748B",
												mr: .5
											},
											children: "Quick Filter:"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: `All (${visibleReplacementRows.length})`,
											color: historyStatusFilter === "ALL" ? "primary" : "default",
											onClick: () => setHistoryStatusFilter("ALL"),
											sx: {
												fontWeight: 800,
												cursor: "pointer"
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: `Denied / Cancelled (${countDenied})`,
											color: historyStatusFilter === "DENIED" ? "error" : "default",
											onClick: () => setHistoryStatusFilter("DENIED"),
											sx: {
												fontWeight: 800,
												cursor: "pointer"
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: `Auto-accepted (${countAuto})`,
											color: historyStatusFilter === "AUTO" ? "success" : "default",
											onClick: () => setHistoryStatusFilter("AUTO"),
											sx: {
												fontWeight: 800,
												cursor: "pointer"
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: `Accepted (${countAccepted})`,
											color: historyStatusFilter === "ACCEPTED" ? "success" : "default",
											onClick: () => setHistoryStatusFilter("ACCEPTED"),
											sx: {
												fontWeight: 800,
												cursor: "pointer"
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: `Pending (${countPending})`,
											color: historyStatusFilter === "PENDING" ? "warning" : "default",
											onClick: () => setHistoryStatusFilter("PENDING"),
											sx: {
												fontWeight: 800,
												cursor: "pointer"
											}
										}),
										countMailFailed > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: `Mail Issues (${countMailFailed})`,
											color: historyStatusFilter === "MAIL_FAILED" ? "error" : "default",
											onClick: () => setHistoryStatusFilter("MAIL_FAILED"),
											sx: {
												fontWeight: 900,
												cursor: "pointer",
												border: "1px solid #EF4444"
											}
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									variant: "outlined",
									onClick: () => setShowOlderAssignments((value) => !value),
									sx: {
										textTransform: "none",
										fontWeight: 850
									},
									children: showOlderAssignments ? "Hide older assignments" : "Show older assignments"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
								sx: {
									maxHeight: 560,
									minHeight: statusFilteredReplacementRows.length ? 180 : 72,
									border: "1px solid #D7E3F4",
									borderRadius: 2
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									size: "small",
									stickyHeader: true,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										sx: { background: "#EAF2FF" },
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Date / Duty" }) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Replacement Employee" }) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Replaced Employee" }) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Reporting Officer(s)" }) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Decision & Mail Status" }) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Decision Audit" }) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												align: "right",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Action" })
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [statusFilteredReplacementRows.map((item) => {
										const isDeniedOrCancelled = item.status === "Denied" || item.status === "Cancelled";
										const shownStatus = item.status === "Denied" ? "Declined / Denied" : item.status === "Cancelled" ? "Cancelled" : item.status;
										const statusColor = isDeniedOrCancelled ? "error" : item.status === "Accepted" ? "success" : item.status === "Pending" ? "warning" : "default";
										const current = item.currentAssignment;
										const isCurrentReplacement = current && String(current.replacement?.employeeId || "") === String(item.employeeId || "");
										const mailInfo = isDeniedOrCancelled ? item.cancellationMailDelivery || item.mailDelivery : item.mailDelivery;
										const mailIsFailed = mailInfo?.status === "failed";
										const isSendingMail = triggeringMailKey === (item.id || `${item.employeeId}-${item.date}`);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											hover: true,
											sx: isDeniedOrCancelled ? { bgcolor: "#FFF5F5" } : {},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													variant: "body2",
													fontWeight: 800,
													children: item.date ? (0, import_dayjs_min.default)(item.date).format("DD MMM YYYY") : "-"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													variant: "caption",
													children: [
														item.assignedDuty || "-",
														" · ",
														item.assignmentMode || "normal"
													]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													variant: "body2",
													fontWeight: 700,
													children: item.employeeName || "-"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													variant: "caption",
													color: "text.secondary",
													children: item.employeeId || "-"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													variant: "body2",
													children: item.replacedEmployeeName || "-"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													variant: "caption",
													color: "text.secondary",
													children: [
														item.groupName || "-",
														" · ",
														item.leaveType || "-"
													]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													variant: "caption",
													children: (item.controllerNames || []).join(", ") || "Not mapped"
												}) }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: { minWidth: 200 },
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															size: "small",
															label: shownStatus || "Pending",
															color: statusColor,
															sx: { fontWeight: 800 }
														}),
														item.autoAccepted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															display: "block",
															variant: "caption",
															color: "success.main",
															fontWeight: 800,
															children: "Auto-accepted at cutoff"
														}),
														item.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
															display: "block",
															variant: "caption",
															color: "error.main",
															sx: {
																mt: .3,
																fontWeight: 700
															},
															children: ["Remarks: ", item.reason]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
															sx: {
																mt: .8,
																p: .8,
																bgcolor: isDeniedOrCancelled ? "#FEF2F2" : "#F8FAFC",
																borderRadius: 1.5,
																border: "1px solid",
																borderColor: isDeniedOrCancelled ? "#FECACA" : "#E2E8F0"
															},
															children: [mailInfo?.status ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
																display: "block",
																variant: "caption",
																fontWeight: 800,
																color: mailInfo.status === "sent" ? "success.main" : mailIsFailed ? "error.main" : "text.secondary",
																children: [
																	isDeniedOrCancelled ? "Revocation Mail" : "Duty Mail",
																	": ",
																	mailInfo.status,
																	" (",
																	mailInfo.recipientCount || 0,
																	" recipients)"
																]
															}), mailIsFailed && mailInfo.error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
																display: "block",
																variant: "caption",
																color: "error.main",
																sx: {
																	maxWidth: 220,
																	fontSize: "0.7rem",
																	lineHeight: 1.2,
																	mt: .2
																},
																children: ["⚠️ ", mailInfo.error]
															})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																display: "block",
																variant: "caption",
																color: "text.secondary",
																fontWeight: 700,
																children: "Mail: Not recorded"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																size: "small",
																color: mailIsFailed ? "error" : isDeniedOrCancelled ? "secondary" : "primary",
																variant: mailIsFailed ? "contained" : "outlined",
																onClick: () => isDeniedOrCancelled ? handleTriggerCancellationMail(item) : handleTriggerDutyMail(item),
																disabled: isSendingMail,
																startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { size: 12 }),
																sx: {
																	mt: .6,
																	textTransform: "none",
																	fontSize: "0.72rem",
																	py: .2,
																	px: .8,
																	fontWeight: 800
																},
																children: isSendingMail ? "Sending..." : mailIsFailed ? isDeniedOrCancelled ? "Retry Revocation Mail" : "Retry Duty Mail" : isDeniedOrCancelled ? "Resend Revocation Mail" : "Resend Duty Mail"
															})]
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { minWidth: 260 },
													children: (item.decisionHistory || []).length ? (item.decisionHistory || []).map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
														variant: "caption",
														display: "block",
														sx: { mb: .35 },
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: entry.action === "Denied" ? "Declined / Denied" : entry.action }),
															" by ",
															entry.actedByName || entry.actedBy || "-",
															" (",
															entry.actorRole || "-",
															")",
															entry.actedAt ? ` · ${(0, import_dayjs_min.default)(entry.actedAt).format("DD MMM YYYY HH:mm")}` : "",
															entry.reason ? ` · "${entry.reason}"` : ""
														]
													}, `${item.rowKey}-${index}`)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														variant: "caption",
														color: "text.secondary",
														children: "Awaiting employee decision"
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													align: "right",
													sx: { whiteSpace: "nowrap" },
													children: isCurrentReplacement ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
														sx: {
															display: "flex",
															justifyContent: "flex-end",
															gap: .75
														},
														children: [
															current.isSIC && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																size: "small",
																color: "warning",
																variant: "contained",
																onClick: () => openSICDialog(current, "Assigned replacement board"),
																children: current.actingSIC?.employeeId ? "Change acting SIC" : "Assign acting SIC"
															}),
															current.canChange !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																size: "small",
																variant: "outlined",
																onClick: () => openCandidateDialog(current),
																children: "Change assignment"
															}),
															[
																"Pending",
																"Accepted",
																""
															].includes(String(item.status || "")) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																size: "small",
																color: "warning",
																variant: "contained",
																onClick: () => openAdminCancelDialog(item),
																sx: {
																	textTransform: "none",
																	fontWeight: 800
																},
																children: "Cancel / Deny (Remarks)"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																size: "small",
																color: "error",
																variant: "outlined",
																onClick: () => deleteReplacementAssignment(current),
																children: "Delete"
															})
														]
													}) : isDeniedOrCancelled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
														sx: {
															display: "flex",
															justifyContent: "flex-end",
															gap: .75
														},
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															size: "small",
															color: "secondary",
															variant: "outlined",
															onClick: () => handleTriggerCancellationMail(item),
															disabled: isSendingMail,
															sx: {
																textTransform: "none",
																fontWeight: 700,
																fontSize: "0.75rem"
															},
															children: "Resend Mail"
														})
													}) : ["Pending", "Accepted"].includes(String(item.status || "")) && (item.id || item.leaveId) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "small",
														color: "warning",
														variant: "contained",
														onClick: () => openAdminCancelDialog(item),
														sx: {
															textTransform: "none",
															fontWeight: 800
														},
														children: "Cancel / Deny (Remarks)"
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														variant: "caption",
														color: "text.secondary",
														children: current ? "Previous assignment" : "Audit record"
													})
												})
											]
										}, item.rowKey);
									}), !statusFilteredReplacementRows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										colSpan: 7,
										align: "center",
										sx: {
											py: 3,
											color: "#64748B"
										},
										children: "No replacement records found for the selected filter."
									}) })] })]
								})
							})
						] })]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: activeWorkflow === "sic" || ["leave", "board"].includes(activeWorkflow) && pendingSIC.length > 0,
				timeout: 420,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					id: "replacement-workflow-sic",
					sx: { scrollMarginTop: 110 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Accordion, {
						defaultExpanded: true,
						sx: {
							borderRadius: 3,
							boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
							overflow: "hidden",
							mb: 3
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionSummary, {
							expandIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpandMore_default, {}),
							sx: {
								background: "linear-gradient(90deg,#ef6c00,#ffb74d)",
								color: "white",
								px: 3
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "h6",
								fontWeight: 600,
								children: "SIC Assignment Pending"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionDetails, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
							elevation: 0,
							sx: { p: 2 },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
								sx: {
									maxHeight: 380,
									minHeight: pendingSIC.length ? 150 : 72,
									border: "1px solid #D7E3F4",
									borderRadius: 2
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									size: "small",
									stickyHeader: true,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										sx: { background: "#e65100" },
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { color: "white" },
												children: "Employee"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { color: "white" },
												children: "Group"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { color: "white" },
												children: "Date"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { color: "white" },
												children: "Leave Type"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { color: "white" },
												children: "Manpower replacement"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { color: "white" },
												children: "SIC coverage action"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [pendingSIC.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										colSpan: 6,
										align: "center",
										children: "No SIC assignment pending"
									}) }), pendingSIC.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										hover: true,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: l.name }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: l.groupName }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: (0, import_dayjs_min.default)(l.date).format("DD MMM YYYY") }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: l.leaveType }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: l.replacementAssigned ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												color: "success",
												label: `Assigned: ${l.replacement?.name || l.replacement?.employeeId || "Replacement"}`
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "outlined",
												size: "small",
												onClick: () => openCandidateDialog(l),
												children: "Assign replacement"
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: {
													display: "flex",
													gap: 1,
													flexWrap: "wrap"
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "contained",
													size: "small",
													color: "warning",
													onClick: () => openSICDialog(l, "Same-shift acting-SIC assignment"),
													children: "Assign from this shift"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "outlined",
													size: "small",
													onClick: () => openSICExchange(l),
													children: "Use duty exchange"
												})]
											}) })
										]
									}, l.id))] })]
								})
							})
						}) })]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: historyVisible,
				unmountOnExit: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Accordion, {
					defaultExpanded: true,
					sx: {
						borderRadius: 3,
						boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
						overflow: "hidden",
						mb: 3
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionSummary, {
						expandIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpandMore_default, {}),
						sx: {
							background: "linear-gradient(90deg,#004d40,#26a69a)",
							color: "white",
							px: 3
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							variant: "h6",
							fontWeight: 600,
							children: "Replacement History"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionDetails, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						elevation: 0,
						sx: { p: 2 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								display: "flex",
								gap: 2,
								mb: 2
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									type: "date",
									size: "small",
									value: startDate,
									onChange: (e) => setStartDate(e.target.value)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									type: "date",
									size: "small",
									value: endDate,
									onChange: (e) => setEndDate(e.target.value)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									size: "small",
									label: "Employee ID",
									value: employeeId,
									onChange: (e) => setEmployeeId(e.target.value)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "contained",
									onClick: fetchHistory,
									children: "Search"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
							size: "small",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
								sx: { background: "#004d40" },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { color: "white" },
										children: "Date"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { color: "white" },
										children: "Replacement Employee"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { color: "white" },
										children: "Replaced Employee"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { color: "white" },
										children: "Group"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { color: "white" },
										children: "Leave Type"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: history.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: (0, import_dayjs_min.default)(h.date).format("DD MMM YYYY") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: h.employeeName }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: h.replacedEmployee }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: h.groupName }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: h.leaveType })
							] }, i)) })]
						})]
					}) })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: dialogOpen,
				onClose: () => setDialogOpen(false),
				fullWidth: true,
				maxWidth: "lg",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: {
							background: "linear-gradient(90deg,#4a148c,#7b1fa2)",
							color: "#fff"
						},
						children: "Smart Replacement Selection"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						sx: { pt: 2 },
						children: [
							assignError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "error",
								onClose: () => setAssignError(""),
								sx: { mb: 2 },
								children: assignError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "flex",
									justifyContent: "space-between",
									alignItems: {
										xs: "stretch",
										md: "center"
									},
									flexDirection: {
										xs: "column",
										md: "row"
									},
									gap: 2,
									mb: 2
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									variant: "body2",
									color: "text.secondary",
									children: "Candidates use current Organization Master reporting and verified shift history. Past groups establish experience only; they do not control current reporting."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: {
										xs: "column",
										sm: "row"
									},
									spacing: 1.5,
									alignItems: {
										xs: "stretch",
										sm: "center"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormControl, {
											size: "small",
											sx: { minWidth: 230 },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputLabel, { children: "Assignment mode" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: selectedMode,
												label: "Assignment mode",
												onChange: (e) => {
													const val = e.target.value;
													setSelectedMode(val);
													if (val === "double") setOverrideCategory(true);
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
													value: "normal",
													children: "Normal Replacement"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
													value: "double",
													children: "C-OFF Double Duty (Additional Duty)"
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormControl, {
											size: "small",
											sx: { minWidth: 200 },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputLabel, { children: "Candidate filter" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: candidateFilter,
												label: "Candidate filter",
												onChange: (e) => handleCandidateFilterChange(e.target.value),
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
														value: "all",
														children: "All employee"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
														value: "sic",
														children: "Only SIC"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
														value: "shift_engineer",
														children: "Only Shift Engineer"
													})
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
											control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
												size: "small",
												checked: overrideCategory,
												onChange: (e) => setOverrideCategory(e.target.checked)
											}),
											label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 12,
													fontWeight: 700,
													whiteSpace: "nowrap"
												},
												children: "Allow cross-category swap"
											})
										})
									]
								})]
							}),
							selectedMode === "double" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
								severity: "info",
								sx: { mb: 1.5 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "C-OFF Double Duty" }), " keeps the employee's existing rostered shift, adds this duty as an additional duty, awards 1 C-OFF credit, and allows cross-category assignment (e.g. Shift Engineer covering an SIC leave)."]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								variant: "subtitle2",
								sx: { mb: 1 },
								children: ["Candidate selection order · required duty: ", candidates[0]?.requiredDuty || "-"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
								sx: {
									border: "1px solid #CBD5E1",
									borderRadius: 2,
									maxHeight: "62vh"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									size: "small",
									stickyHeader: true,
									sx: { minWidth: 1280 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Order"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												fontWeight: 900,
												minWidth: 180
											},
											children: "Employee"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Candidate pool"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												fontWeight: 900,
												minWidth: 220
											},
											children: "Current unit / reporting line"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Duty on date"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Next day"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Last matching duty"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Days since"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "This month"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Denied"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												fontWeight: 900,
												textAlign: "right"
											},
											children: "Action"
										})
									] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [orderedCandidates.map((candidate) => {
										const unit = [
											...candidate.organization?.departments || [],
											...candidate.organization?.verticals || [],
											...candidate.organization?.sections || []
										].filter(Boolean).join(" · ") || "Organization Master";
										const hasMatchingDuty = Boolean(candidate.lastMatchingDutyDate);
										const displayedDutyDate = candidate.lastMatchingDutyDate || candidate.lastDutyDate;
										const lastDuty = displayedDutyDate ? (0, import_dayjs_min.default)(displayedDutyDate).format("DD MMM YYYY") : "Never recorded";
										const dutyAge = hasMatchingDuty ? candidate.daysSinceMatchingDuty : candidate.daysSinceLastDuty;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											hover: true,
											sx: { "&:hover": { background: "#F5FAFF" } },
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: candidate.serialNo || "-",
													sx: {
														fontWeight: 900,
														background: "#E8F1FF",
														color: "#0057B7"
													}
												}) }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														variant: "text",
														onClick: () => openCandidateHistory(candidate),
														sx: {
															minWidth: 0,
															p: 0,
															justifyContent: "flex-start",
															textTransform: "none",
															fontSize: 12.5,
															fontWeight: 900
														},
														children: candidate.name
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
														sx: {
															fontSize: 11,
															color: "#64748B"
														},
														children: [
															candidate.designation || "-",
															" · ",
															candidate.employeeId
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 9.8,
															color: "#2563EB"
														},
														children: "Click for replacement history"
													})
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: sourceLabel(candidate.source),
													color: candidate.source === "replacement" ? "success" : candidate.source === "otherShift" ? "warning" : "default",
													variant: "outlined"
												}), candidate.eligibility && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														mt: .4,
														fontSize: 10.5,
														color: "#0057B7",
														fontWeight: 800
													},
													children: candidate.eligibility
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 11.5,
														fontWeight: 750
													},
													children: unit
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														mt: .35,
														fontSize: 10.5,
														color: "#64748B"
													},
													children: (candidate.authorityNames || []).join(" → ") || "No reporting line recorded"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 800 },
													children: candidate.assignedDuty || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 800 },
													children: candidate.nextDayDuty || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: { whiteSpace: "nowrap" },
													children: [lastDuty, displayedDutyDate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 10.5,
															color: hasMatchingDuty ? "#15803D" : "#B45309",
															fontWeight: 750
														},
														children: hasMatchingDuty ? `${candidate.requiredDuty} · matching` : `${candidate.lastDutyType || "Shift"} · latest duty`
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: dutyAge ?? "-" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													sx: { whiteSpace: "nowrap" },
													children: [
														candidate.replacementCountMonth ?? 0,
														candidate.replacementMonthlyTarget ? ` / ${candidate.replacementMonthlyTarget}` : "",
														candidate.replacementMonthlyTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															sx: {
																fontSize: 10,
																color: candidate.replacementMonthlyRemaining ? "#B45309" : "#15803D",
																fontWeight: 750
															},
															children: candidate.replacementMonthlyRemaining ? `${candidate.replacementMonthlyRemaining} remaining` : "Monthly target met"
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: candidate.denialCount ?? candidate.denialCount90Days ?? 0 }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													align: "right",
													children: [candidate.conflictReason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															mb: .5,
															fontSize: 10.5,
															color: "#B91C1C",
															fontWeight: 800
														},
														children: candidate.conflictReason
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "small",
														variant: "contained",
														disabled: candidate.hasConflict,
														onClick: () => assignReplacement(candidate.employeeId),
														sx: { whiteSpace: "nowrap" },
														children: "Assign"
													})]
												})
											]
										}, candidate.employeeId);
									}), !orderedCandidates.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										colSpan: 11,
										align: "center",
										sx: {
											py: 4,
											color: "#64748B"
										},
										children: "No eligible candidates match the selected filter."
									}) })] })]
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogActions, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setDialogOpen(false),
						children: "Close"
					}) })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: candidateHistory.open,
				onClose: () => setCandidateHistory((current) => ({
					...current,
					open: false
				})),
				fullWidth: true,
				maxWidth: "md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: {
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							fontWeight: 900
						},
						children: [
							"Replacement duty history · ",
							candidateHistory.employee?.name || "Employee",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								onClick: () => setCandidateHistory((current) => ({
									...current,
									open: false
								})),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": true,
									children: "×"
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						dividers: true,
						children: candidateHistory.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								py: 5,
								textAlign: "center"
							},
							children: "Loading replacement duties…"
						}) : candidateHistory.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
							severity: "error",
							children: candidateHistory.error
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
							sx: {
								border: "1px solid #CBD5E1",
								borderRadius: 2,
								maxHeight: "58vh"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								size: "small",
								stickyHeader: true,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 900 },
										children: "Date"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 900 },
										children: "Duty"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 900 },
										children: "Group"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 900 },
										children: "Replaced employee"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 900 },
										children: "Leave"
									})
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [!candidateHistory.rows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									colSpan: 5,
									align: "center",
									sx: {
										py: 4,
										color: "#64748B"
									},
									children: "No replacement duty recorded."
								}) }), candidateHistory.rows.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.date ? (0, import_dayjs_min.default)(item.date).format("DD MMM YYYY") : "-" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 800 },
										children: item.assignedDuty || "-"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.groupName || "-" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.replacedEmployee || "-" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.leaveType || "-" })
								] }, `${item.date}-${index}`))] })]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogActions, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setCandidateHistory((current) => ({
							...current,
							open: false
						})),
						children: "Close"
					}) })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: sicDialogOpen,
				onClose: () => setSicDialogOpen(false),
				fullWidth: true,
				maxWidth: "xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: {
							background: "#ff9800",
							color: "white"
						},
						children: "Assign Temporary SIC"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						sx: { mt: 2 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
								severity: "info",
								sx: { mb: 2 },
								children: [
									"Choose from this shift or the entire fleet on ",
									selectedLeave?.date ? (0, import_dayjs_min.default)(selectedLeave.date).format("DD MMM YYYY") : "the leave date",
									". You can assign acting SIC with or without replacement duty; the replacement employee can be a different person. Fleet selection designates SIC without changing the employee roster duty; use duty exchange when cover must be moved."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
								select: true,
								fullWidth: true,
								size: "small",
								label: "Candidate scope",
								value: sicScope,
								onChange: (e) => openSICDialog(selectedLeave, selectedLeave.sicAssignmentSource, e.target.value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "shift",
									children: "This group and shift"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "fleet",
									children: "Entire fleet (not on leave)"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
								select: true,
								fullWidth: true,
								size: "small",
								label: "Shift for Acting SIC",
								value: actingSICShift,
								onChange: (e) => setActingSICShift(e.target.value),
								sx: { mt: 2 },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: "Morning",
										children: "Morning shift only"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: "Evening",
										children: "Evening shift only"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: "Night",
										children: "Night shift only"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: "All",
										children: "All shifts (Both)"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
								select: true,
								fullWidth: true,
								size: "small",
								label: "Select SIC",
								value: selectedSIC,
								onChange: (e) => setSelectedSIC(e.target.value),
								sx: { mt: 2 },
								children: [sicCandidates.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									disabled: true,
									children: "No available staff for this date and scope"
								}), sicCandidates.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
									value: s.employeeId,
									children: [
										s.name || s.employeeId,
										" (",
										s.employeeId,
										") ",
										s.designation ? ` - ${s.designation}` : "",
										" | ",
										s.groupName || "No group",
										" | ",
										s.assignedDuty || "No duty"
									]
								}, s.employeeId))]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setSicDialogOpen(false),
						children: "Skip"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						color: "warning",
						onClick: assignSIC,
						disabled: !selectedSIC,
						children: "Assign SIC"
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: adminCancelDialog.open,
				onClose: () => !adminCancelDialog.submitting && setAdminCancelDialog((prev) => ({
					...prev,
					open: false
				})),
				fullWidth: true,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: {
							fontWeight: 900,
							color: "#9A3412"
						},
						children: "Cancel / Deny Replacement Duty with Remarks"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						dividers: true,
						children: [
							adminCancelDialog.row && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									mb: 2,
									p: 1.5,
									borderRadius: 2,
									bgcolor: "#FFF7ED",
									border: "1px solid #FED7AA"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										variant: "body2",
										fontWeight: 800,
										children: [
											adminCancelDialog.row.employeeName || adminCancelDialog.row.employeeId,
											" (",
											adminCancelDialog.row.employeeId,
											")"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										variant: "caption",
										display: "block",
										color: "text.secondary",
										children: [
											"Duty: ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: adminCancelDialog.row.assignedDuty || "-" }),
											" on",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: adminCancelDialog.row.date ? (0, import_dayjs_min.default)(adminCancelDialog.row.date).format("DD-MMM-YYYY") : "-" }),
											adminCancelDialog.row.replacedEmployeeName ? ` · In place of ${adminCancelDialog.row.replacedEmployeeName}` : ""
										]
									}),
									adminCancelDialog.row.autoAccepted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: "Auto-accepted at cutoff — Admin override enabled",
										color: "warning",
										sx: {
											mt: .8,
											fontWeight: 800,
											fontSize: 10
										}
									})
								]
							}),
							adminCancelDialog.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "error",
								sx: { mb: 1.5 },
								children: adminCancelDialog.error
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								autoFocus: true,
								fullWidth: true,
								multiline: true,
								minRows: 3,
								required: true,
								label: "Cancellation / Denial Remarks",
								placeholder: "e.g., Parallel SAT in progress in SCADA/EMS and Infra",
								value: adminCancelDialog.reason,
								onChange: (e) => setAdminCancelDialog((prev) => ({
									...prev,
									reason: e.target.value
								}))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "caption",
								color: "text.secondary",
								sx: {
									mt: 1,
									display: "block"
								},
								children: "This will mark the duty as Denied with your remarks, log it in the Sequential Duty Pool record, release the duty slot, and send a revocation email."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: adminCancelDialog.submitting,
						onClick: () => setAdminCancelDialog((prev) => ({
							...prev,
							open: false
						})),
						children: "Close"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						color: "error",
						disabled: !adminCancelDialog.reason.trim() || adminCancelDialog.submitting,
						onClick: submitAdminCancelWithRemarks,
						children: adminCancelDialog.submitting ? "Processing..." : "Confirm Cancel / Deny"
					})] })
				]
			})
		]
	});
}
export { ReplacementManagement as default };
