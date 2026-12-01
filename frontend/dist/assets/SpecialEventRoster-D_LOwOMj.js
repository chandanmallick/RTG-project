import { Jn as __toESM, Jt as Paper, Nt as Chip, Q as Select, R as api, St as Box, Un as require_react, Ut as IconButton, Vt as Alert, X as TextField, Z as Stack, _t as Checkbox, ct as InputLabel, dt as FormControl, ft as DialogTitle, g as RefreshCw, ht as Dialog, j as Calendar, mt as DialogActions, pt as DialogContent, u as UserCheck, w as FileSpreadsheet, x as LayoutGrid, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Autocomplete } from "./Autocomplete-C4iiUB99.js";
import { n as Card, t as Clock } from "./clock-CqMKOJlD.js";
import { t as CardContent } from "./CardContent-poyB6U_e.js";
import { t as Divider } from "./Divider-CxcBsH4A.js";
import { t as Grid } from "./Grid-BMhnBgjb.js";
import { t as ListItemText } from "./ListItemText-Dk996dZ1.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as Tooltip } from "./Tooltip-DEgxCZ9V.js";
import { t as ArrowLeftRight } from "./arrow-left-right-CZylQkFv.js";
import { t as CheckCircle2 } from "./check-circle-2-Dp2fX_gS.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as Plus } from "./plus-76vJzxh6.js";
import { t as Shield } from "./shield-DWsnBOQ5.js";
import { t as ShieldAlert } from "./shield-alert-B1MYwlWw.js";
import { t as Sparkles } from "./sparkles-CLwXdRlI.js";
import { t as UserPlus } from "./user-plus-BMXe2-P8.js";
import { t as Users } from "./users-B1f1gJvY.js";
import { t as LeaveBlockedPeriods } from "./LeaveBlockedPeriods-VgcS7SIl.js";
// src/components/crew/SpecialEventRoster.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var blankForm = {
	title: "",
	reason: "",
	startDate: "",
	endDate: "",
	submissionDeadline: "",
	departmentIds: []
};
var blankDeploy = {
	date: "",
	shift: "Morning",
	employeeId: "",
	employeeName: "",
	reason: ""
};
function SpecialEventRoster({ onOpenMatrix } = {}) {
	const [access, setAccess] = (0, import_react.useState)(null);
	const [events, setEvents] = (0, import_react.useState)([]);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [form, setForm] = (0, import_react.useState)(blankForm);
	const [error, setError] = (0, import_react.useState)("");
	const [successNotice, setSuccessNotice] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [decision, setDecision] = (0, import_react.useState)(null);
	const [staffing, setStaffing] = (0, import_react.useState)(null);
	const [staffingEvent, setStaffingEvent] = (0, import_react.useState)(null);
	const [additionalDepartment, setAdditionalDepartment] = (0, import_react.useState)("");
	const [staffingBusy, setStaffingBusy] = (0, import_react.useState)(false);
	const [deployments, setDeployments] = (0, import_react.useState)([]);
	const [deploymentsLoading, setDeploymentsLoading] = (0, import_react.useState)(false);
	const [deployOpen, setDeployOpen] = (0, import_react.useState)(false);
	const [deployTargetEvent, setDeployTargetEvent] = (0, import_react.useState)(null);
	const [deployForm, setDeployForm] = (0, import_react.useState)(blankDeploy);
	const [deployCandidates, setDeployCandidates] = (0, import_react.useState)([]);
	const [candidatesLoading, setCandidatesLoading] = (0, import_react.useState)(false);
	const [deploySubmitting, setDeploySubmitting] = (0, import_react.useState)(false);
	const [deployError, setDeployError] = (0, import_react.useState)("");
	const load = async () => {
		try {
			const [a, e] = await Promise.all([api.get("/special-events/access"), api.get("/special-events")]);
			setAccess(a.data);
			setEvents(Array.isArray(e.data) ? e.data : []);
		} catch (e) {
			setError(e.response?.data?.detail || "Could not load special events");
		}
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const save = async () => {
		setBusy(true);
		setError("");
		try {
			if (decision) {
				await api.put(`/special-events/${decision.id}/blocking`, { blocked: !decision.leaveBlocked });
				setSuccessNotice(decision.leaveBlocked ? "Leave applications reopened for this event." : "Leave applications successfully blocked for this event.");
			} else {
				const rawDeptIds = form.departmentIds;
				const deptIds = Array.isArray(rawDeptIds) ? rawDeptIds : typeof rawDeptIds === "string" && rawDeptIds.trim() ? rawDeptIds.split(",").map((s) => s.trim()).filter(Boolean) : [];
				await api.post("/special-events", {
					...form,
					departmentIds: deptIds
				});
				setSuccessNotice("Special event announced successfully.");
			}
			setOpen(false);
			setDecision(null);
			setForm(blankForm);
			await load();
			window.dispatchEvent(new Event("crew-special-events-changed"));
		} catch (e) {
			setError(e.response?.data?.detail || "Could not save event");
		} finally {
			setBusy(false);
		}
	};
	const fetchDeployments = async (eventId) => {
		if (!eventId) return;
		setDeploymentsLoading(true);
		try {
			const { data } = await api.get(`/special-events/${eventId}/deployments`);
			setDeployments(Array.isArray(data) ? data : []);
		} catch {
			setDeployments([]);
		} finally {
			setDeploymentsLoading(false);
		}
	};
	const viewStaffing = async (event, dept = "") => {
		setStaffingBusy(true);
		setError("");
		setStaffingEvent(event);
		setAdditionalDepartment(dept);
		try {
			const { data } = await api.get(`/special-events/${event.id}/staffing`, { params: { additionalDepartment: dept } });
			setStaffing(data);
			await fetchDeployments(event.id);
		} catch (e) {
			try {
				const { data } = await api.get(`/leave/blocked-periods/${event.id}/staffing`, { params: { additionalDepartment: dept } });
				setStaffing(data);
				await fetchDeployments(event.id);
			} catch (err) {
				setError(e.response?.data?.detail || err.response?.data?.detail || "Could not load event staffing view");
			}
		} finally {
			setStaffingBusy(false);
		}
	};
	const downloadStaffingExcel = async () => {
		const target = staffing || staffingEvent;
		if (!target) return;
		try {
			let res;
			try {
				res = await api.get(`/special-events/${target.id}/staffing.xlsx`, {
					params: { additionalDepartment },
					responseType: "blob"
				});
			} catch {
				res = await api.get(`/leave/blocked-periods/${target.id}/staffing.xlsx`, {
					params: { additionalDepartment },
					responseType: "blob"
				});
			}
			const url = URL.createObjectURL(res.data);
			const a = document.createElement("a");
			a.href = url;
			a.download = `special_event_staffing_${target.startDate || target.id}.xlsx`;
			a.click();
			URL.revokeObjectURL(url);
		} catch (e) {
			setError(e.response?.data?.detail || "Could not export staffing spreadsheet");
		}
	};
	const loadCandidatesForDate = async (dateStr) => {
		if (!dateStr) return;
		setCandidatesLoading(true);
		try {
			const { data } = await api.get("/replacement/duty-switch/options", { params: { date: dateStr } });
			setDeployCandidates(Array.isArray(data) ? data : []);
		} catch {
			setDeployCandidates([]);
		} finally {
			setCandidatesLoading(false);
		}
	};
	const handleToggleCommitRoster = async (ev) => {
		const isCurrentlyCommitted = Boolean(ev.rosterCommitted);
		const actionLabel = isCurrentlyCommitted ? "reopen for draft revisions" : "accept and commit";
		if (!window.confirm(`Do you want to ${actionLabel} the special duty roster for "${ev.title}"?`)) return;
		try {
			const { data } = await api.put(`/special-events/${ev.id}/commit-roster`, { commit: !isCurrentlyCommitted });
			setSuccessNotice(data.message || `Special duty roster ${actionLabel}ed.`);
			await load();
			window.dispatchEvent(new Event("crew-special-events-changed"));
		} catch (err) {
			setError(err.response?.data?.detail || "Could not update roster commit status.");
		}
	};
	const openDeployModal = (event, prefillDate = "", prefillEmp = null) => {
		const targetEvent = event || staffingEvent;
		if (!targetEvent) return;
		setDeployTargetEvent(targetEvent);
		const chosenDate = prefillDate || (targetEvent.startDate && targetEvent.startDate <= targetEvent.endDate ? targetEvent.startDate : "");
		setDeployForm({
			date: chosenDate,
			shift: "Morning",
			employeeId: prefillEmp?.employeeId || "",
			employeeName: prefillEmp?.name || "",
			reason: `Special event coverage: ${targetEvent.title || "Special Event"}`
		});
		setDeployError("");
		setDeployOpen(true);
		if (chosenDate) loadCandidatesForDate(chosenDate);
	};
	const handleDeployDateChange = (newDate) => {
		setDeployForm((prev) => ({
			...prev,
			date: newDate
		}));
		if (newDate) loadCandidatesForDate(newDate);
	};
	const handleDeploySubmit = async () => {
		if (!deployForm.date) {
			setDeployError("Please select a valid date within the event.");
			return;
		}
		if (!deployForm.employeeId) {
			setDeployError("Please select an employee to deploy.");
			return;
		}
		if (!deployForm.shift) {
			setDeployError("Please choose a duty shift (Morning / Evening / Night).");
			return;
		}
		setDeploySubmitting(true);
		setDeployError("");
		const eventId = deployTargetEvent?.id || staffingEvent?.id;
		try {
			let res;
			try {
				res = await api.post(`/special-events/${eventId}/deploy`, {
					employeeId: deployForm.employeeId,
					date: deployForm.date,
					assignedDuty: deployForm.shift,
					reason: deployForm.reason,
					mode: "double"
				});
			} catch (err) {
				res = await api.put("/replacement/duty-switch/additional-manpower", {
					employeeId: deployForm.employeeId,
					date: deployForm.date,
					assignedDuty: deployForm.shift,
					reason: deployForm.reason,
					eventId,
					mode: "double"
				});
			}
			setSuccessNotice(res.data?.message || `Successfully deployed ${deployForm.employeeName || deployForm.employeeId} to ${deployForm.shift} on ${deployForm.date}!`);
			setDeployOpen(false);
			if (staffingEvent) await viewStaffing(staffingEvent, additionalDepartment);
		} catch (err) {
			setDeployError(err.response?.data?.detail || "Failed to deploy additional manpower");
		} finally {
			setDeploySubmitting(false);
		}
	};
	const staffingMetrics = (0, import_react.useMemo)(() => {
		if (!staffing) return null;
		let scheduled = 0;
		let leaves = 0;
		let replacements = 0;
		for (const shift of [
			"Morning",
			"Evening",
			"Night"
		]) for (const d of staffing.dates || []) {
			scheduled += (staffing.shifts?.[shift]?.[d] || []).length;
			leaves += (staffing.leaveShifts?.[shift]?.[d] || []).length;
			replacements += (staffing.replacementShifts?.[shift]?.[d] || []).length;
		}
		return {
			scheduled,
			leaves,
			replacements,
			days: (staffing.dates || []).length,
			deployedCount: deployments.length
		};
	}, [staffing, deployments]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: { width: "100%" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				sx: {
					p: {
						xs: 2,
						md: 2.75
					},
					mb: 3,
					borderRadius: "20px !important",
					background: "linear-gradient(135deg, #FFFFFF 0%, #FAF8FF 100%) !important",
					boxShadow: "0 10px 30px rgba(109, 40, 217, 0.08)",
					border: "1px solid #E9D5FF"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: {
							xs: "column",
							sm: "row"
						},
						justifyContent: "space-between",
						alignItems: { sm: "center" },
						spacing: 2,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							alignItems: "center",
							spacing: 1.2,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									p: 1,
									borderRadius: 2,
									bgcolor: "#EDE9FE",
									color: "#6D28D9",
									display: "flex"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 22 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								fontWeight: 900,
								fontSize: 20,
								color: "#1E1B4B",
								children: "Special Event Coverage & Surge Rostering"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "body2",
								color: "#64748B",
								sx: { mt: .2 },
								children: "Coordinate peak coverage, lock leave periods, deploy additional manpower, and manage duty exchanges in real-time."
							})] })]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1.2,
							flexWrap: "wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outlined",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 15 }),
								onClick: load,
								sx: {
									borderRadius: "12px",
									borderColor: "#C4B5FD",
									color: "#6D28D9",
									textTransform: "none",
									fontWeight: 800,
									"&:hover": {
										borderColor: "#8B5CF6",
										bgcolor: "#F5F3FF"
									}
								},
								children: "Refresh"
							}), access?.canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 16 }),
								sx: {
									borderRadius: "12px !important",
									bgcolor: "#6D28D9 !important",
									textTransform: "none",
									fontWeight: 850,
									boxShadow: "0 4px 14px rgba(109, 40, 217, 0.35)",
									"&:hover": { bgcolor: "#5B21B6 !important" }
								},
								onClick: () => {
									setForm({
										...blankForm,
										departmentIds: access.allowAll ? [] : access.departments.map((d) => d.id)
									});
									setOpen(true);
								},
								children: "Announce Special Event"
							})]
						})]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: "error",
						sx: { mt: 2 },
						onClose: () => setError(""),
						children: error
					}),
					successNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: "success",
						sx: { mt: 2 },
						onClose: () => setSuccessNotice(""),
						children: successNotice
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
						container: true,
						spacing: 2.2,
						sx: { mt: 1 },
						children: events.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
							item: true,
							xs: 12,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									py: 6,
									textAlign: "center",
									bgcolor: "#F8FAFC",
									borderRadius: 3,
									border: "1.5px dashed #CBD5E1"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
										size: 36,
										style: {
											color: "#94A3B8",
											margin: "0 auto 12px"
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										fontWeight: 800,
										color: "#475569",
										children: "No active or upcoming special events"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										variant: "body2",
										color: "#64748B",
										sx: { mt: .5 },
										children: "Use 'Announce Special Event' to schedule surge staffing for maintenance, festivals, or grid operations."
									})
								]
							})
						}) : events.map((event) => {
							const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
							const isActive = event.startDate <= today && today <= event.endDate;
							const isUpcoming = event.startDate > today;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
								item: true,
								xs: 12,
								md: 6,
								lg: 4,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									elevation: 0,
									sx: {
										height: "100%",
										display: "flex",
										flexDirection: "column",
										borderRadius: 3.5,
										border: "1.5px solid",
										borderColor: isActive ? "#C4B5FD" : event.leaveBlocked ? "#FDE68A" : "#E2E8F0",
										background: isActive ? "linear-gradient(180deg, #FAF5FF 0%, #FFFFFF 100%)" : "#FFFFFF",
										boxShadow: isActive ? "0 10px 25px rgba(109, 40, 217, 0.08)" : "0 4px 16px rgba(15, 23, 42, 0.04)",
										transition: "transform 0.2s, box-shadow 0.2s",
										"&:hover": {
											transform: "translateY(-3px)",
											boxShadow: "0 12px 28px rgba(109, 40, 217, 0.12)"
										}
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
										sx: {
											p: 2.2,
											flexGrow: 1
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
												direction: "row",
												justifyContent: "space-between",
												alignItems: "flex-start",
												spacing: 1,
												sx: { mb: 1.5 },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
													direction: "row",
													spacing: .8,
													flexWrap: "wrap",
													children: [
														isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															size: "small",
															label: "Active Now",
															sx: {
																bgcolor: "#DCFCE7",
																color: "#15803D",
																fontWeight: 900,
																fontSize: "0.75rem"
															}
														}),
														isUpcoming && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															size: "small",
															label: "Upcoming",
															sx: {
																bgcolor: "#DBEAFE",
																color: "#1D4ED8",
																fontWeight: 800,
																fontSize: "0.75rem"
															}
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															size: "small",
															icon: event.leaveBlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { size: 13 }),
															label: event.leaveBlocked ? "Leave Blocked" : "Leave Open",
															sx: {
																bgcolor: event.leaveBlocked ? "#FEF3C7" : "#F1F5F9",
																color: event.leaveBlocked ? "#B45309" : "#475569",
																fontWeight: 800,
																fontSize: "0.75rem"
															}
														}),
														event.rosterCommitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															size: "small",
															icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, {
																size: 13,
																color: "#166534"
															}),
															label: "Roster Committed",
															sx: {
																bgcolor: "#DCFCE7",
																color: "#166534",
																fontWeight: 800,
																fontSize: "0.75rem"
															}
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															size: "small",
															label: "Roster Draft",
															sx: {
																bgcolor: "#F8FAFC",
																color: "#64748B",
																border: "1px dashed #CBD5E1",
																fontWeight: 750,
																fontSize: "0.75rem"
															}
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
													title: "One-click Excel Roster Export",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
														size: "small",
														onClick: async () => {
															try {
																const res = await api.get(`/special-events/${event.id}/staffing.xlsx`, { responseType: "blob" });
																const url = URL.createObjectURL(res.data);
																const a = document.createElement("a");
																a.href = url;
																a.download = `special_event_${event.title}_${event.startDate}.xlsx`;
																a.click();
																URL.revokeObjectURL(url);
															} catch {
																setError("Could not export staffing spreadsheet");
															}
														},
														sx: {
															color: "#059669",
															bgcolor: "#ECFDF5"
														},
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 16 })
													})
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												fontWeight: 900,
												fontSize: 17,
												color: "#0F172A",
												sx: {
													lineHeight: 1.3,
													mb: .8
												},
												children: event.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
												spacing: .6,
												sx: { mb: 1.8 },
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
														direction: "row",
														alignItems: "center",
														spacing: .8,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
															size: 14,
															color: "#64748B"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
															fontSize: 12.5,
															fontWeight: 750,
															color: "#334155",
															children: [
																event.startDate,
																" to ",
																event.endDate
															]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
														direction: "row",
														alignItems: "center",
														spacing: .8,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
															size: 14,
															color: "#64748B"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															fontSize: 12,
															color: "#64748B",
															children: event.departmentNames?.join(", ") || "All departments"
														})]
													}),
													event.submissionDeadline && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
														fontSize: 11.5,
														color: "#94A3B8",
														sx: { fontStyle: "italic" },
														children: ["Submission deadline: ", event.submissionDeadline]
													}),
													event.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														fontSize: 12,
														color: "#475569",
														sx: {
															mt: .5,
															p: 1,
															bgcolor: "#F8FAFC",
															borderRadius: 1.5
														},
														children: event.reason
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, { sx: { my: 1.5 } }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
												spacing: 1,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														variant: "contained",
														fullWidth: true,
														size: "small",
														startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { size: 15 }),
														onClick: () => {
															if (onOpenMatrix) onOpenMatrix(event.id);
															else window.location.assign(`/crew/special-events?view=matrix&eventId=${event.id}`);
														},
														sx: {
															bgcolor: "#6D28D9",
															color: "#FFF",
															fontWeight: 900,
															borderRadius: 2,
															textTransform: "none",
															py: .85,
															boxShadow: "0 4px 12px rgba(109, 40, 217, 0.25)",
															"&:hover": { bgcolor: "#5B21B6" }
														},
														children: "⚡ Duty Matrix & Drag-Drop"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														variant: "outlined",
														fullWidth: true,
														size: "small",
														startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 15 }),
														onClick: () => viewStaffing(event, ""),
														sx: {
															borderColor: "#C4B5FD",
															color: "#6D28D9",
															fontWeight: 800,
															borderRadius: 2,
															textTransform: "none",
															py: .7,
															"&:hover": { bgcolor: "#FAF5FF" }
														},
														children: "Staffing & Coverage Tower"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
														direction: "row",
														spacing: 1,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															variant: "outlined",
															fullWidth: true,
															size: "small",
															startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { size: 14 }),
															onClick: () => openDeployModal(event),
															sx: {
																borderColor: "#C4B5FD",
																color: "#6D28D9",
																fontWeight: 800,
																borderRadius: 2,
																textTransform: "none",
																fontSize: "0.78rem",
																"&:hover": {
																	bgcolor: "#FAF5FF",
																	borderColor: "#8B5CF6"
																}
															},
															children: "Deploy Manpower"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															variant: "outlined",
															fullWidth: true,
															size: "small",
															startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeftRight, { size: 14 }),
															onClick: () => window.location.assign(`/crew/replacement?tab=duty&date=${event.startDate}`),
															sx: {
																borderColor: "#93C5FD",
																color: "#1D4ED8",
																fontWeight: 800,
																borderRadius: 2,
																textTransform: "none",
																fontSize: "0.78rem",
																"&:hover": {
																	bgcolor: "#EFF6FF",
																	borderColor: "#3B82F6"
																}
															},
															children: "Duty Exchange"
														})]
													}),
													event.canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														variant: event.rosterCommitted ? "outlined" : "contained",
														fullWidth: true,
														size: "small",
														startIcon: event.rosterCommitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, {
															size: 14,
															color: "#166534"
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 14 }),
														onClick: () => handleToggleCommitRoster(event),
														sx: {
															bgcolor: event.rosterCommitted ? "#F0FDF4" : "#059669",
															color: event.rosterCommitted ? "#166534" : "#FFF",
															borderColor: event.rosterCommitted ? "#86EFAC" : void 0,
															fontWeight: 850,
															borderRadius: 2,
															textTransform: "none",
															fontSize: "0.78rem",
															py: .65,
															boxShadow: event.rosterCommitted ? "none" : "0 3px 10px rgba(5, 150, 105, 0.25)",
															"&:hover": {
																bgcolor: event.rosterCommitted ? "#DCFCE7" : "#047857",
																borderColor: event.rosterCommitted ? "#4ADE80" : void 0
															}
														},
														children: event.rosterCommitted ? "✓ Roster Accepted (Click to Revise)" : "Accept / Commit Special Duty Roster"
													}),
													event.canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "small",
														variant: "text",
														onClick: () => setDecision(event),
														sx: {
															color: event.leaveBlocked ? "#D97706" : "#64748B",
															fontWeight: 800,
															textTransform: "none",
															fontSize: "0.75rem",
															mt: .2
														},
														children: event.leaveBlocked ? "Reopen leave applications" : "Block leave applications for event"
													})
												]
											})
										]
									})
								})
							}, event.id);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: open || Boolean(decision),
				onClose: () => !busy && (setOpen(false), setDecision(null)),
				fullWidth: true,
				maxWidth: "sm",
				slotProps: { paper: { sx: {
					borderRadius: "24px !important",
					p: 1,
					background: "#FAF9FF !important"
				} } },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: { fontWeight: 900 },
						children: decision ? decision.leaveBlocked ? "Reopen leave applications?" : "Block leave applications for this event?" : "Announce Special Event"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 2,
						sx: { pt: 1 },
						children: [error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
							severity: "error",
							children: error
						}), decision ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
							severity: "warning",
							children: [
								decision.title,
								": ",
								decision.startDate,
								" to ",
								decision.endDate,
								".",
								" ",
								decision.departmentNames?.join(", ") || "All departments",
								". Existing applications are unchanged."
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "info",
								children: "Announcing informs crew members and sets up the event coverage window. You can optionally toggle Leave Blocking below."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Event Name / Purpose",
								placeholder: "e.g. Annual Overhaul, Festival Surge, Grid Drill",
								value: form.title,
								onChange: (e) => setForm({
									...form,
									title: e.target.value
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
								direction: "row",
								spacing: 1.5,
								children: ["startDate", "endDate"].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									fullWidth: true,
									type: "date",
									label: key === "startDate" ? "Event Starts" : "Event Ends",
									InputLabelProps: { shrink: true },
									value: form[key],
									onChange: (e) => setForm({
										...form,
										[key]: e.target.value
									})
								}, key))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								type: "date",
								label: "Last date for leave submission (optional)",
								InputLabelProps: { shrink: true },
								value: form.submissionDeadline,
								onChange: (e) => setForm({
									...form,
									submissionDeadline: e.target.value
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormControl, {
								fullWidth: true,
								size: "small",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputLabel, {
									id: "special-event-depts-label",
									shrink: true,
									children: "Applicable Departments"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
									labelId: "special-event-depts-label",
									multiple: true,
									displayEmpty: true,
									label: "Applicable Departments",
									value: Array.isArray(form.departmentIds) ? form.departmentIds : [],
									onChange: (e) => {
										const val = e.target.value;
										const arr = typeof val === "string" ? val ? val.split(",") : [] : Array.isArray(val) ? val : [val].filter(Boolean);
										setForm((prev) => ({
											...prev,
											departmentIds: arr
										}));
									},
									renderValue: (selected) => {
										const arr = Array.isArray(selected) ? selected : [];
										if (!arr.length) return "All departments";
										return access?.departments?.filter((d) => arr.includes(d.id)).map((d) => d.name).join(", ") || "All departments";
									},
									children: access?.departments?.map((d) => {
										const isSelected = (Array.isArray(form.departmentIds) ? form.departmentIds : []).includes(d.id);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
											value: d.id,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
												checked: isSelected,
												size: "small",
												sx: {
													mr: 1,
													p: 0
												}
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItemText, { primary: d.name })]
										}, d.id);
									})
								})]
							}),
							access?.allowAll && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								onClick: () => setForm({
									...form,
									departmentIds: []
								}),
								children: "Select all departments"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Operational Brief / Announcement note",
								multiline: true,
								minRows: 2,
								value: form.reason,
								onChange: (e) => setForm({
									...form,
									reason: e.target.value
								})
							})
						] })]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
						sx: { p: 2 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: busy,
							onClick: () => {
								setOpen(false);
								setDecision(null);
							},
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: busy || !decision && (!form.title.trim() || !form.startDate || !form.endDate || form.endDate < form.startDate || !access?.allowAll && !(Array.isArray(form.departmentIds) && form.departmentIds.length)),
							variant: "contained",
							sx: {
								bgcolor: "#6D28D9 !important",
								textTransform: "none",
								fontWeight: 850
							},
							onClick: save,
							children: busy ? "Saving..." : decision ? "Confirm" : "Announce Event"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(staffing),
				onClose: () => !staffingBusy && setStaffing(null),
				fullWidth: true,
				maxWidth: "xl",
				slotProps: { paper: { sx: {
					borderRadius: "20px !important",
					background: "#FAF9FF !important"
				} } },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: {
							fontWeight: 900,
							bgcolor: "#FFFFFF",
							borderBottom: "1px solid #E2E8F0",
							py: 2
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: {
								xs: "column",
								md: "row"
							},
							justifyContent: "space-between",
							alignItems: { md: "center" },
							spacing: 1.5,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								fontWeight: 900,
								fontSize: 19,
								color: "#1E1B4B",
								children: ["Coverage Tower: ", staffingEvent?.title || "Special Event"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								variant: "body2",
								color: "#64748B",
								children: [
									staffing?.startDate,
									" to ",
									staffing?.endDate,
									" ·",
									" ",
									staffingEvent?.departmentNames?.join(", ") || "All departments"
								]
							})] }), staffingMetrics && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: 1,
								flexWrap: "wrap",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 13 }),
										label: `${staffingMetrics.days} Days`,
										sx: {
											bgcolor: "#F1F5F9",
											fontWeight: 800
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 13 }),
										label: `${staffingMetrics.scheduled} Scheduled`,
										sx: {
											bgcolor: "#DBEAFE",
											color: "#1E40AF",
											fontWeight: 800
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { size: 13 }),
										label: `${staffingMetrics.leaves} on Leave`,
										sx: {
											bgcolor: "#FEE2E2",
											color: "#991B1B",
											fontWeight: 800
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 13 }),
										label: `${staffingMetrics.replacements} Covers`,
										sx: {
											bgcolor: "#DCFCE7",
											color: "#166534",
											fontWeight: 800
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { size: 13 }),
										label: `${staffingMetrics.deployedCount} Extra Deployed`,
										sx: {
											bgcolor: "#F3E8FF",
											color: "#6B21A8",
											fontWeight: 900
										}
									})
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						dividers: true,
						sx: { p: {
							xs: 1.5,
							md: 2.5
						} },
						children: staffing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: 2.5,
							children: [
								staffing.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
									severity: "warning",
									children: staffing.reason
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
									elevation: 0,
									sx: {
										p: 1.5,
										borderRadius: 2.5,
										bgcolor: "#FFFFFF",
										border: "1px solid #E2E8F0"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: {
											xs: "column",
											md: "row"
										},
										spacing: 1.2,
										alignItems: { md: "center" },
										justifyContent: "space-between",
										flexWrap: "wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											spacing: 1,
											alignItems: "center",
											flexWrap: "wrap",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
													select: true,
													size: "small",
													label: "Inspect additional department strength",
													value: additionalDepartment,
													onChange: (e) => viewStaffing(staffingEvent || { id: staffing.id }, e.target.value),
													sx: { minWidth: 260 },
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
														value: "",
														children: "Do not show additional dept"
													}), (staffing.departments || []).map((dept) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
														value: dept,
														children: dept
													}, dept))]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "contained",
													startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { size: 15 }),
													onClick: () => openDeployModal(staffingEvent),
													sx: {
														bgcolor: "#6D28D9",
														fontWeight: 850,
														textTransform: "none",
														borderRadius: 2,
														"&:hover": { bgcolor: "#5B21B6" }
													},
													children: "Deploy Extra Manpower"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "outlined",
													startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeftRight, { size: 15 }),
													onClick: () => window.location.assign(`/crew/replacement?tab=duty&date=${staffing.startDate}`),
													sx: {
														borderColor: "#93C5FD",
														color: "#1D4ED8",
														fontWeight: 800,
														textTransform: "none",
														borderRadius: 2
													},
													children: "Duty Assignment & Exchange"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "contained",
													startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { size: 15 }),
													onClick: () => {
														const targetId = staffingEvent?.id || staffing?.id;
														if (onOpenMatrix) {
															setStaffing(null);
															onOpenMatrix(targetId);
														} else window.location.assign(`/crew/special-events?view=matrix&eventId=${targetId}`);
													},
													sx: {
														bgcolor: "#7C3AED",
														color: "#FFF",
														fontWeight: 850,
														textTransform: "none",
														borderRadius: 2,
														"&:hover": { bgcolor: "#6D28D9" }
													},
													children: "Drag & Drop Matrix View"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outlined",
											startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 }),
											onClick: downloadStaffingExcel,
											sx: {
												borderColor: "#10B981",
												color: "#047857",
												fontWeight: 800,
												textTransform: "none",
												borderRadius: 2
											},
											children: "Export Matrix (Excel)"
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										overflow: "auto",
										border: "1px solid #CBD5E1",
										borderRadius: 2,
										bgcolor: "#FFFFFF"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											px: 1.5,
											py: 1,
											bgcolor: "#DDEBF7",
											display: "flex",
											justifyContent: "space-between",
											alignItems: "center"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											fontSize: 13,
											fontWeight: 950,
											color: "#0F3A66",
											children: "1. Main duty strength · Scheduled rostered personnel (Leaves excluded)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											fontSize: 11,
											color: "#64748B",
											children: "Tip: Click \"+ Extra\" in any date header to deploy surge staffing directly to that day."
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
										size: "small",
										sx: { minWidth: Math.max(760, staffing.dates.length * 155) },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												fontWeight: 900,
												position: "sticky",
												left: 0,
												zIndex: 2,
												bgcolor: "#FFF",
												minWidth: 100
											},
											children: "Shift / Date"
										}), staffing.dates.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
											align: "center",
											sx: {
												bgcolor: "#FEF08A",
												fontWeight: 900,
												p: .8
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													fontSize: 12,
													fontWeight: 900,
													children: d
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													fontSize: 11,
													fontWeight: 850,
													color: "#C2410C",
													children: staffing.dayNames[d]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "small",
													variant: "outlined",
													startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 11 }),
													onClick: () => openDeployModal(staffingEvent, d),
													sx: {
														fontSize: "0.68rem",
														py: .1,
														px: .8,
														mt: .4,
														minHeight: 0,
														borderRadius: 1.2,
														borderColor: "#CA8A04",
														color: "#854D0E",
														textTransform: "none",
														fontWeight: 800,
														bgcolor: "#FEF9C3",
														"&:hover": { bgcolor: "#FEF08A" }
													},
													children: "+ Extra"
												})
											]
										}, d))] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: [
											"Morning",
											"Evening",
											"Night"
										].map((shift) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												fontWeight: 900,
												position: "sticky",
												left: 0,
												bgcolor: "#FFF",
												zIndex: 1
											},
											children: shift
										}), staffing.dates.map((d) => {
											const list = staffing.shifts?.[shift]?.[d] || [];
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													verticalAlign: "top",
													borderLeft: "1px dashed #E2E8F0"
												},
												children: list.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
													spacing: .6,
													children: list.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
														sx: {
															p: .4,
															borderRadius: 1,
															bgcolor: p.replacement ? "#DCFCE7" : "transparent"
														},
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															sx: {
																fontSize: 11,
																fontWeight: 700,
																color: "#0F172A"
															},
															children: p.name
														}), p.replacement && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															label: "Replacement",
															size: "small",
															sx: {
																height: 16,
																fontSize: "0.65rem",
																fontWeight: 800,
																bgcolor: "#BBF7D0",
																color: "#166534"
															}
														})]
													}, p.employeeId))
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														textAlign: "center",
														color: "#94A3B8",
														fontSize: 11
													},
													children: "NR"
												})
											}, d);
										})] }, shift)) })]
									})]
								}),
								additionalDepartment && staffing.additionalStrength && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										overflow: "auto",
										border: "1.5px solid #C4B5FD",
										borderRadius: 2,
										bgcolor: "#FFFFFF"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											px: 1.5,
											py: 1,
											bgcolor: "#F3E8FF",
											fontSize: 13,
											fontWeight: 950,
											color: "#581C87"
										},
										children: [
											"2. Available manpower from ",
											additionalDepartment,
											" · One-click deployment available"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
										size: "small",
										sx: { minWidth: Math.max(760, staffing.dates.length * 155) },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												minWidth: 100,
												fontWeight: 900,
												position: "sticky",
												left: 0,
												bgcolor: "#FFF",
												zIndex: 1
											},
											children: "Available Personnel"
										}), staffing.dates.map((d) => {
											const list = staffing.additionalStrength[d] || [];
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													minWidth: 145,
													verticalAlign: "top",
													borderLeft: "1px dashed #DDD6FE"
												},
												children: list.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
													spacing: .7,
													children: list.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
														variant: "outlined",
														sx: {
															p: .6,
															borderRadius: 1.5,
															borderColor: "#E9D5FF",
															bgcolor: "#FAF5FF"
														},
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																sx: {
																	fontSize: 11,
																	fontWeight: 750,
																	color: "#1E1B4B"
																},
																children: person.name
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
																sx: {
																	fontSize: 9.5,
																	color: "#6D28D9"
																},
																children: person.assignedDuty || person.duty || "Available"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																size: "small",
																variant: "contained",
																onClick: () => openDeployModal(staffingEvent, d, person),
																sx: {
																	fontSize: "0.65rem",
																	py: .1,
																	px: .8,
																	mt: .4,
																	minHeight: 0,
																	borderRadius: 1,
																	bgcolor: "#7C3AED",
																	color: "#FFF",
																	textTransform: "none",
																	fontWeight: 800,
																	"&:hover": { bgcolor: "#6D28D9" }
																},
																children: "Deploy"
															})
														]
													}, person.employeeId))
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														color: "#94A3B8",
														fontSize: 11,
														textAlign: "center"
													},
													children: "—"
												})
											}, d);
										})] }) })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										overflow: "auto",
										border: "1px solid #CBD5E1",
										borderRadius: 2,
										bgcolor: "#FFFFFF"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											px: 1.5,
											py: 1,
											bgcolor: "#FCE4D6",
											fontSize: 13,
											fontWeight: 950,
											color: "#7C2D12"
										},
										children: "3. Employees on leave · Shift-wise (Click to assign cover in Replacement Module)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
										size: "small",
										sx: { minWidth: Math.max(760, staffing.dates.length * 155) },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: [
											"Morning",
											"Evening",
											"Night"
										].map((shift) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												fontWeight: 900,
												minWidth: 100,
												position: "sticky",
												left: 0,
												bgcolor: "#FFF",
												zIndex: 1
											},
											children: shift
										}), staffing.dates.map((d) => {
											const list = staffing.leaveShifts?.[shift]?.[d] || [];
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													verticalAlign: "top",
													borderLeft: "1px dashed #FED7AA"
												},
												children: list.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
													spacing: .6,
													children: list.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 11,
															fontWeight: 700,
															color: "#991B1B"
														},
														children: p.name
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "small",
														onClick: () => window.location.assign(`/crew/replacement?action=leave&date=${d}&employeeId=${encodeURIComponent(p.employeeId)}`),
														sx: {
															fontSize: "0.65rem",
															py: 0,
															px: .6,
															minHeight: 0,
															color: "#0284C7",
															textTransform: "none",
															fontWeight: 800
														},
														children: "Assign Cover →"
													})] }, p.employeeId))
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														textAlign: "center",
														color: "#CBD5E1",
														fontSize: 11
													},
													children: "—"
												})
											}, d);
										})] }, shift)) })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										overflow: "auto",
										border: "1px solid #CBD5E1",
										borderRadius: 2,
										bgcolor: "#FFFFFF"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											px: 1.5,
											py: 1,
											bgcolor: "#E2F0D9",
											fontSize: 13,
											fontWeight: 950,
											color: "#14532D"
										},
										children: "4. Replacement employees · Shift-wise coverage assigned"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
										size: "small",
										sx: { minWidth: Math.max(760, staffing.dates.length * 155) },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: [
											"Morning",
											"Evening",
											"Night"
										].map((shift) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												fontWeight: 900,
												minWidth: 100,
												position: "sticky",
												left: 0,
												bgcolor: "#FFF",
												zIndex: 1
											},
											children: shift
										}), staffing.dates.map((d) => {
											const list = staffing.replacementShifts?.[shift]?.[d] || [];
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													verticalAlign: "top",
													borderLeft: "1px dashed #BBF7D0"
												},
												children: list.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
													spacing: .4,
													children: list.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
														sx: {
															fontSize: 11,
															fontWeight: 700,
															color: "#166534"
														},
														children: ["✓ ", p.name]
													}, p.employeeId))
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														textAlign: "center",
														color: "#CBD5E1",
														fontSize: 11
													},
													children: "—"
												})
											}, d);
										})] }, shift)) })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										border: "1.5px solid #E2E8F0",
										borderRadius: 2.5,
										bgcolor: "#FFFFFF",
										overflow: "hidden"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											px: 2,
											py: 1.2,
											bgcolor: "#F8FAFC",
											display: "flex",
											justifyContent: "space-between",
											alignItems: "center",
											borderBottom: "1px solid #E2E8F0"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											alignItems: "center",
											spacing: 1,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, {
												size: 18,
												color: "#6D28D9"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												fontSize: 13.5,
												fontWeight: 950,
												color: "#1E293B",
												children: [
													"5. Active Event Surge Deployments & Duty Switches (",
													deployments.length,
													")"
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 13 }),
											onClick: () => staffingEvent && fetchDeployments(staffingEvent.id),
											sx: {
												textTransform: "none",
												fontWeight: 800
											},
											children: "Refresh Ledger"
										})]
									}), deploymentsLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											p: 3,
											textAlign: "center",
											color: "#64748B"
										},
										children: "Loading deployments ledger..."
									}) : deployments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											p: 3,
											textAlign: "center",
											color: "#64748B"
										},
										children: "No additional manpower deployed specifically for this event yet. Click \"Deploy Extra Manpower\" above to allocate surge staff."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
										size: "small",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											sx: { bgcolor: "#F1F5F9" },
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 900 },
													children: "Date"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 900 },
													children: "Employee Name & ID"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 900 },
													children: "Designation"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 900 },
													children: "Assigned Shift"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 900 },
													children: "Reason"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 900 },
													children: "Deployed By"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 900 },
													children: "Status"
												})
											]
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: deployments.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											hover: true,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 850 },
													children: d.date
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													fontSize: 12,
													fontWeight: 800,
													children: d.employeeName || d.employeeId
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													fontSize: 10,
													color: "#64748B",
													children: ["ID: ", d.employeeId]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													fontSize: 11,
													children: d.designation || "Staff"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: d.assignedDuty || "Duty",
													sx: {
														bgcolor: "#EDE9FE",
														color: "#6D28D9",
														fontWeight: 800
													}
												}) }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													fontSize: 11,
													children: d.reason
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													fontSize: 11,
													color: "#64748B",
													children: d.changedBy || "DIC"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: d.compOffAwarded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: "C-OFF Awarded",
													sx: {
														bgcolor: "#FEF3C7",
														color: "#B45309",
														fontWeight: 800
													}
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: "Active Surge",
													sx: {
														bgcolor: "#DCFCE7",
														color: "#15803D",
														fontWeight: 800
													}
												}) })
											]
										}, d.id)) })]
									})]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogActions, {
						sx: {
							p: 2,
							bgcolor: "#FFFFFF"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outlined",
							onClick: () => setStaffing(null),
							sx: {
								textTransform: "none",
								fontWeight: 800
							},
							children: "Close Tower"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: deployOpen,
				onClose: () => !deploySubmitting && setDeployOpen(false),
				fullWidth: true,
				maxWidth: "sm",
				slotProps: { paper: { sx: {
					borderRadius: "20px !important",
					p: 1,
					background: "#FAF9FF !important"
				} } },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: { fontWeight: 900 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							alignItems: "center",
							spacing: 1,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
								size: 20,
								color: "#6D28D9"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								fontWeight: 900,
								fontSize: 18,
								color: "#1E1B4B",
								children: "Deploy Additional Manpower"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							variant: "body2",
							color: "#64748B",
							children: ["Target Event: ", deployTargetEvent?.title || staffingEvent?.title]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 2,
						sx: { pt: 1 },
						children: [
							deployError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "error",
								children: deployError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "info",
								sx: { fontSize: "0.85rem" },
								children: "Deploying additional manpower assigns the employee directly to this special event shift without requiring an active leave request. If the employee is currently scheduled on an OFF day, compensatory off (C-OFF) is automatically credited."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								type: "date",
								label: "Deployment Date",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								value: deployForm.date,
								onChange: (e) => handleDeployDateChange(e.target.value),
								helperText: deployTargetEvent?.startDate ? `Event Range: ${deployTargetEvent.startDate} to ${deployTargetEvent.endDate}` : ""
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormControl, {
								fullWidth: true,
								size: "small",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputLabel, {
									id: "deploy-shift-label",
									children: "Deployment Shift"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									labelId: "deploy-shift-label",
									label: "Deployment Shift",
									value: deployForm.shift,
									onChange: (e) => setDeployForm({
										...deployForm,
										shift: e.target.value
									}),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "Morning",
											children: "Morning Shift"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "Evening",
											children: "Evening Shift"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "Night",
											children: "Night Shift"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "General",
											children: "General / Surge Duty"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
								options: deployCandidates,
								loading: candidatesLoading,
								getOptionLabel: (option) => {
									if (typeof option === "string") return option;
									return `${option.name || option.employeeId} (${option.employeeId}) · ${option.assignedDuty || "Duty"}${option.onLeave ? " [ON LEAVE]" : ""}`;
								},
								value: deployCandidates.find((c) => String(c.employeeId) === String(deployForm.employeeId)) || (deployForm.employeeId ? {
									employeeId: deployForm.employeeId,
									name: deployForm.employeeName || deployForm.employeeId
								} : null),
								onChange: (e, val) => {
									if (val) setDeployForm({
										...deployForm,
										employeeId: val.employeeId,
										employeeName: val.name
									});
									else setDeployForm({
										...deployForm,
										employeeId: "",
										employeeName: ""
									});
								},
								renderInput: (params) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									...params,
									label: "Select Employee",
									placeholder: "Search by name or employee ID",
									helperText: candidatesLoading ? "Loading candidate roster for selected date..." : "Shows crew members available or rostered on this date."
								})
							}),
							!deployCandidates.length && !candidatesLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Or enter Employee ID directly",
								size: "small",
								value: deployForm.employeeId,
								onChange: (e) => setDeployForm({
									...deployForm,
									employeeId: e.target.value
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Operational Purpose / Reason",
								multiline: true,
								minRows: 2,
								value: deployForm.reason,
								onChange: (e) => setDeployForm({
									...deployForm,
									reason: e.target.value
								})
							})
						]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
						sx: { p: 2 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: deploySubmitting,
							onClick: () => setDeployOpen(false),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							disabled: deploySubmitting || !deployForm.employeeId || !deployForm.date || !deployForm.shift,
							onClick: handleDeploySubmit,
							sx: {
								bgcolor: "#6D28D9 !important",
								textTransform: "none",
								fontWeight: 850,
								"&:hover": { bgcolor: "#5B21B6 !important" }
							},
							children: deploySubmitting ? "Deploying..." : "Confirm & Deploy Manpower"
						})]
					})
				]
			}),
			access?.allowAll && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: { mt: 3 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveBlockedPeriods, {
					isAdmin: true,
					allowCreate: false
				})
			})
		]
	});
}
export { SpecialEventRoster as t };
