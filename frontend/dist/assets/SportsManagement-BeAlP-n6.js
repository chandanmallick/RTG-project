import { Jn as __toESM, Kn as __exportAll, Nt as Chip, R as api, St as Box, Un as require_react, Vt as Alert, X as TextField, Z as Stack, _t as Checkbox, ft as DialogTitle, ht as Dialog, mt as DialogActions, n as AppShell, pt as DialogContent, q as useSearchParams, s as useAuth, ut as FormControlLabel, v as Medal, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { n as Plane, t as TravelOffManager } from "./TravelOffManager-CHQrAKsN.js";
import { t as Plus } from "./plus-76vJzxh6.js";
import { t as Send } from "./send-klUcWFlD.js";
import { t as WorkflowHeader } from "./WorkflowHeader-BXaNzdia.js";
// src/pages/crew/SportsManagement.jsx
var SportsManagement_exports = /* @__PURE__ */ __exportAll({ default: () => SportsManagement });
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var emptyEvent = {
	name: "",
	venue: "",
	startDate: "",
	endDate: "",
	description: ""
};
var fmt = (value) => value ? new Intl.DateTimeFormat("en-IN", {
	day: "2-digit",
	month: "short",
	year: "numeric"
}).format(/* @__PURE__ */ new Date(`${value}T00:00:00`)) : "—";
function SportsManagement({ embedded = false, initialDates = [], onSubmitted } = {}) {
	const [params, setParams] = useSearchParams();
	const calendarDates = (0, import_react.useMemo)(() => initialDates.length ? [...initialDates].sort() : (params.get("dates") || "").split(",").filter(Boolean).sort(), [initialDates, params]);
	const section = embedded ? "apply" : params.get("section") || "apply";
	const [events, setEvents] = (0, import_react.useState)([]);
	const [applications, setApplications] = (0, import_react.useState)([]);
	const [eventForm, setEventForm] = (0, import_react.useState)(emptyEvent);
	const [eventOpen, setEventOpen] = (0, import_react.useState)(false);
	const [selectedEvent, setSelectedEvent] = (0, import_react.useState)("");
	const [reason, setReason] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [working, setWorking] = (0, import_react.useState)(false);
	const { user } = useAuth();
	const isAdmin = String(user?.role || "").toLowerCase() === "admin" || user?.isAdmin === true || String(user?.employeeId || "") === "50041" || Boolean(user?.permissions?.crew_sports?.write) || Boolean(user?.permissions?.crew_sports?.approve);
	const [replacementDialog, setReplacementDialog] = (0, import_react.useState)({
		open: false,
		isApproval: false,
		application: null,
		required: false,
		dates: [],
		selectedDates: [],
		employeeId: "",
		candidates: [],
		loadingCandidates: false,
		comment: ""
	});
	const getAppDates = (application) => {
		if (application.dates && application.dates.length) return application.dates;
		if (application.selectedDates && application.selectedDates.length) return application.selectedDates;
		const list = [];
		if (application.startDate && application.endDate) {
			let cur = new Date(application.startDate);
			const stop = new Date(application.endDate);
			while (cur <= stop) {
				list.push(cur.toISOString().slice(0, 10));
				cur.setDate(cur.getDate() + 1);
			}
		} else if (application.startDate) list.push(application.startDate);
		return list;
	};
	const openReplacementDialog = async (application, isApproval = false) => {
		const allDates = getAppDates(application);
		const initialSelected = application.replacementRequiredDates?.length ? application.replacementRequiredDates : application.replacementRequired ? allDates : allDates;
		setReplacementDialog({
			open: true,
			isApproval,
			application,
			required: isApproval ? false : Boolean(application.replacementRequired),
			dates: allDates,
			selectedDates: initialSelected,
			employeeId: application.replacementEmployee?.employeeId || "",
			candidates: [],
			loadingCandidates: true,
			comment: ""
		});
		try {
			const { data } = await api.get(`/sports/applications/${application.id}/replacement-candidates`);
			setReplacementDialog((curr) => ({
				...curr,
				candidates: data.candidates || [],
				loadingCandidates: false
			}));
		} catch (err) {
			setReplacementDialog((curr) => ({
				...curr,
				loadingCandidates: false
			}));
		}
	};
	const saveSportsReplacement = async () => {
		if (!replacementDialog.application) return;
		setWorking(true);
		try {
			const repDates = replacementDialog.required ? replacementDialog.selectedDates : [];
			if (replacementDialog.isApproval) {
				const { data } = await api.post(`/sports/applications/${replacementDialog.application.id}/approve`, {
					replacementRequiredDates: repDates,
					replacementRequired: repDates.length > 0,
					replacementEmployeeId: replacementDialog.required ? replacementDialog.employeeId : "",
					comment: replacementDialog.comment
				});
				setNotice({
					severity: "success",
					text: data.message
				});
			} else {
				const { data } = await api.put(`/sports/applications/${replacementDialog.application.id}/set-replacement-required`, {
					replacementRequiredDates: repDates,
					replacementRequired: repDates.length > 0,
					replacementEmployeeId: replacementDialog.required ? replacementDialog.employeeId : "",
					comment: replacementDialog.comment
				});
				setNotice({
					severity: "success",
					text: data.message
				});
			}
			setReplacementDialog((curr) => ({
				...curr,
				open: false
			}));
			await load();
		} catch (err) {
			setNotice({
				severity: "error",
				text: err.response?.data?.detail || "Could not save sports replacement option."
			});
		} finally {
			setWorking(false);
		}
	};
	const pending = (0, import_react.useMemo)(() => applications.filter((item) => item.status === "Pending Approval"), [applications]);
	const actionable = (0, import_react.useMemo)(() => pending.filter((item) => item.canAct), [pending]);
	const load = async () => {
		try {
			const [eventResult, applicationResult] = await Promise.all([api.get("/sports/events", { params: { includePast: true } }), api.get("/sports/applications")]);
			setEvents(eventResult.data || []);
			setApplications(applicationResult.data || []);
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Sports workflow could not be loaded."
			});
		}
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const saveEvent = async () => {
		setWorking(true);
		try {
			const { data } = await api.post("/sports/events", eventForm);
			setNotice({
				severity: "success",
				text: data.message
			});
			setEventOpen(false);
			setEventForm(emptyEvent);
			await load();
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Sports event could not be saved."
			});
		} finally {
			setWorking(false);
		}
	};
	const apply = async () => {
		setWorking(true);
		try {
			const { data } = await api.post("/sports/apply", {
				eventId: selectedEvent,
				reason,
				dates: calendarDates
			});
			setNotice({
				severity: "success",
				text: data.message
			});
			setReason("");
			await load();
			onSubmitted?.(data);
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Sports application could not be submitted."
			});
		} finally {
			setWorking(false);
		}
	};
	const decide = async (id, action) => {
		setWorking(true);
		try {
			const { data } = await api.post(`/sports/applications/${id}/${action}`);
			setNotice({
				severity: "success",
				text: data.message
			});
			await load();
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "The decision could not be saved."
			});
		} finally {
			setWorking(false);
		}
	};
	const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			p: embedded ? 0 : {
				xs: 1.2,
				md: 2
			},
			minHeight: embedded ? 0 : "calc(100dvh - 110px)",
			background: embedded ? "transparent" : "#F8FAFC"
		},
		children: [
			!embedded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkflowHeader, {
				title: {
					events: "Sports event master",
					apply: "Apply for sports",
					approval: "Sports approval inbox",
					travel: "Sports Travel OFF (Before & After)"
				}[section] || "Sports workflow",
				subtitle: {
					events: "Create the event once; employees can then apply against it.",
					apply: "Submit an application through your configured reporting hierarchy.",
					approval: "Review sports applications currently visible in your approval scope.",
					travel: "Apply for travel days before / after approved sports vacation and track approval history."
				}[section],
				accent: {
					events: "#6D28D9",
					apply: "#0057B7",
					approval: "#047857",
					travel: "#4F46E5"
				}[section],
				count: section === "approval" ? actionable.length : void 0,
				onRefresh: load,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: .8,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: section === "apply" ? "contained" : "outlined",
							onClick: () => setParams({ section: "apply" }),
							sx: {
								textTransform: "none",
								fontWeight: 800
							},
							children: "Apply"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: section === "approval" ? "contained" : "outlined",
							onClick: () => setParams({ section: "approval" }),
							sx: {
								textTransform: "none",
								fontWeight: 800
							},
							children: "Approval Inbox"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: section === "travel" ? "contained" : "outlined",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plane, { size: 14 }),
							onClick: () => setParams({ section: "travel" }),
							sx: {
								textTransform: "none",
								fontWeight: 850
							},
							children: "Travel OFF"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: section === "events" ? "contained" : "outlined",
							onClick: () => setParams({ section: "events" }),
							sx: {
								textTransform: "none",
								fontWeight: 800
							},
							children: "Events Master"
						})
					]
				})
			}),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: notice.severity,
				onClose: () => setNotice(null),
				sx: { mt: 1 },
				children: notice.text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					mt: 1.2,
					p: 2,
					border: "1px solid #DCE5EF",
					borderRadius: 3,
					background: "#FFF"
				},
				children: [
					section === "travel" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TravelOffManager, { defaultScope: "sports" }),
					section === "events" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						justifyContent: "space-between",
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 17,
								fontWeight: 950
							},
							children: "Sports event master"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 11,
								color: "#64748B"
							},
							children: "Published events become available in employee applications."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 16 }),
							onClick: () => {
								setEventForm(emptyEvent);
								setEventOpen(true);
							},
							sx: {
								textTransform: "none",
								fontWeight: 900
							},
							children: "New event"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: .8,
						sx: { mt: 1.5 },
						children: [events.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								p: 1.2,
								border: "1px solid #E2E8F0",
								borderRadius: 2,
								display: "flex",
								alignItems: "center",
								gap: 1.2
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										width: 36,
										height: 36,
										borderRadius: 2,
										display: "grid",
										placeItems: "center",
										color: "#6D28D9",
										background: "#F5F3FF"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Medal, { size: 18 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: { flex: 1 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 13,
											fontWeight: 900
										},
										children: item.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											fontSize: 10.5,
											color: "#64748B"
										},
										children: [
											fmt(item.startDate),
											" – ",
											fmt(item.endDate),
											" · ",
											item.venue || "Venue not specified"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									onClick: () => {
										setEventForm(item);
										setEventOpen(true);
									},
									sx: {
										textTransform: "none",
										fontWeight: 850
									},
									children: "Edit"
								})
							]
						}, item.id)), !events.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								py: 4,
								textAlign: "center",
								color: "#94A3B8"
							},
							children: "No sports events have been created."
						})]
					})] }),
					section === "apply" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: { maxWidth: 760 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 17,
									fontWeight: 950
								},
								children: "New sports application"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									mt: .25,
									mb: 1.5,
									fontSize: 11,
									color: "#64748B"
								},
								children: "The request follows your same configured reporting hierarchy used for leave."
							}),
							calendarDates.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
								severity: "info",
								sx: { mb: 1.2 },
								children: [
									calendarDates.length,
									" calendar date(s) selected · ",
									fmt(calendarDates[0]),
									" to ",
									fmt(calendarDates[calendarDates.length - 1]),
									". Select an event covering these dates."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								spacing: 1.2,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										select: true,
										label: "Sports event",
										value: selectedEvent,
										onChange: (event) => setSelectedEvent(event.target.value),
										children: events.filter((item) => item.status !== "Inactive" && (!calendarDates.length || item.startDate <= calendarDates[0] && item.endDate >= calendarDates[calendarDates.length - 1])).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
											value: item.id,
											children: [
												item.name,
												" · ",
												fmt(item.startDate),
												" to ",
												fmt(item.endDate)
											]
										}, item.id))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Purpose / remarks",
										multiline: true,
										minRows: 3,
										value: reason,
										onChange: (event) => setReason(event.target.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "contained",
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 16 }),
										disabled: !selectedEvent || working,
										onClick: apply,
										sx: {
											alignSelf: "flex-start",
											textTransform: "none",
											fontWeight: 900
										},
										children: "Submit application"
									})
								]
							})
						]
					}),
					section === "approval" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 17,
								fontWeight: 950
							},
							children: "Sports assignment & approval"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								mb: 1.5,
								fontSize: 11,
								color: "#64748B"
							},
							children: "Only your current-stage actions are enabled. Delegated leave authority is also honoured."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: .8,
							children: [applications.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									p: 1.3,
									display: "grid",
									gridTemplateColumns: {
										xs: "1fr",
										md: "1.2fr 1.1fr 1.2fr auto"
									},
									alignItems: "center",
									gap: 1,
									border: "1px solid #E2E8F0",
									borderRadius: 2,
									background: item.canAct ? "#F0FDF4" : "#FFF"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 13,
											fontWeight: 950
										},
										children: item.employeeName || item.employeeId
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 10.5,
											color: "#64748B"
										},
										children: item.designation || item.employeeId
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 12.5,
											fontWeight: 850
										},
										children: item.eventName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											fontSize: 10.5,
											color: "#64748B"
										},
										children: [
											fmt(item.startDate),
											" – ",
											fmt(item.endDate)
										]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										spacing: .6,
										alignItems: "center",
										flexWrap: "wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: item.status,
											color: item.status === "Approved" ? "success" : item.status === "Rejected" ? "error" : "warning",
											sx: {
												height: 21,
												fontSize: 10.5,
												fontWeight: 800
											}
										}), item.replacementEmployee?.name ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											color: "success",
											label: `Cover: ${item.replacementEmployee.name}`,
											sx: {
												height: 21,
												fontSize: 10,
												fontWeight: 800
											}
										}) : item.replacementRequired ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											color: "warning",
											label: "Replacement Required",
											sx: {
												height: 21,
												fontSize: 10,
												fontWeight: 800
											}
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											variant: "outlined",
											label: "No Replacement",
											sx: {
												height: 21,
												fontSize: 10,
												color: "#64748B"
											}
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											mt: .35,
											fontSize: 10,
											color: "#64748B"
										},
										children: item.currentApproverName ? `Awaiting ${item.currentApproverName}` : "Workflow complete"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										spacing: .6,
										alignItems: "center",
										children: [isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: "outlined",
											color: "primary",
											onClick: () => openReplacementDialog(item),
											sx: {
												textTransform: "none",
												fontWeight: 850,
												fontSize: 11,
												borderRadius: 1.8
											},
											children: "Replacement Option"
										}), item.canAct && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											color: "success",
											variant: "contained",
											disabled: working,
											onClick: () => openReplacementDialog(item, true),
											sx: {
												textTransform: "none",
												fontWeight: 850,
												fontSize: 11
											},
											children: "Approve"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											color: "error",
											variant: "outlined",
											disabled: working,
											onClick: () => decide(item.id, "reject"),
											sx: {
												textTransform: "none",
												fontWeight: 850,
												fontSize: 11
											},
											children: "Reject"
										})] })]
									})
								]
							}, item.id)), !applications.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									py: 4,
									textAlign: "center",
									color: "#94A3B8"
								},
								children: "No sports applications are visible in your scope."
							})]
						})
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: eventOpen,
				onClose: () => setEventOpen(false),
				fullWidth: true,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: { fontWeight: 950 },
						children: eventForm.id ? "Edit sports event" : "New sports event"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						dividers: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: 1.2,
							sx: { pt: .5 },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: "Event name",
									value: eventForm.name,
									onChange: (e) => setEventForm((v) => ({
										...v,
										name: e.target.value
									}))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: {
										xs: "column",
										sm: "row"
									},
									spacing: 1,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										fullWidth: true,
										type: "date",
										label: "From",
										InputLabelProps: { shrink: true },
										value: eventForm.startDate,
										onChange: (e) => setEventForm((v) => ({
											...v,
											startDate: e.target.value
										}))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										fullWidth: true,
										type: "date",
										label: "To",
										InputLabelProps: { shrink: true },
										value: eventForm.endDate,
										onChange: (e) => setEventForm((v) => ({
											...v,
											endDate: e.target.value
										}))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: "Venue",
									value: eventForm.venue,
									onChange: (e) => setEventForm((v) => ({
										...v,
										venue: e.target.value
									}))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: "Description",
									multiline: true,
									minRows: 2,
									value: eventForm.description,
									onChange: (e) => setEventForm((v) => ({
										...v,
										description: e.target.value
									}))
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setEventOpen(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						disabled: working,
						onClick: saveEvent,
						children: "Save event"
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: replacementDialog.open,
				onClose: () => !working && setReplacementDialog((c) => ({
					...c,
					open: false
				})),
				fullWidth: true,
				maxWidth: "sm",
				slotProps: { paper: { sx: { borderRadius: 3 } } },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: {
							fontWeight: 950,
							fontSize: 16
						},
						children: ["Sports Replacement Requirement", replacementDialog.application && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontSize: 12,
								color: "#64748B",
								mt: .3
							},
							children: [
								replacementDialog.application.employeeName,
								" · ",
								replacementDialog.application.eventName,
								" (",
								fmt(replacementDialog.application.startDate),
								" to ",
								fmt(replacementDialog.application.endDate),
								")"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						dividers: true,
						sx: {
							display: "grid",
							gap: 2,
							py: 2
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 12,
									fontWeight: 850,
									color: "#334155",
									mb: .8
								},
								children: "Coverage Requirement:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: 1,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									fullWidth: true,
									size: "small",
									variant: replacementDialog.required ? "contained" : "outlined",
									color: replacementDialog.required ? "warning" : "inherit",
									onClick: () => setReplacementDialog((c) => ({
										...c,
										required: true
									})),
									sx: {
										fontWeight: 850,
										fontSize: 11.5,
										textTransform: "none",
										py: 1
									},
									children: "Replacement Required"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									fullWidth: true,
									size: "small",
									variant: !replacementDialog.required ? "contained" : "outlined",
									onClick: () => setReplacementDialog((c) => ({
										...c,
										required: false,
										employeeId: ""
									})),
									sx: {
										fontWeight: 850,
										fontSize: 11.5,
										textTransform: "none",
										py: 1,
										bgcolor: !replacementDialog.required ? "#334155" : "inherit",
										color: !replacementDialog.required ? "#FFF" : "inherit",
										"&:hover": { bgcolor: !replacementDialog.required ? "#1E293B" : void 0 }
									},
									children: "No Replacement"
								})]
							})] }),
							replacementDialog.required && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									p: 1.5,
									bgcolor: "#F8FAFC",
									borderRadius: 2,
									border: "1px solid #E2E8F0"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										justifyContent: "space-between",
										alignItems: "center",
										sx: { mb: 1 },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 12,
												fontWeight: 850,
												color: "#1E293B"
											},
											children: "Select Dates Requiring Replacement:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											spacing: 1,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "small",
													onClick: () => setReplacementDialog((c) => ({
														...c,
														selectedDates: [...c.dates]
													})),
													sx: {
														fontSize: 11,
														p: 0,
														textTransform: "none",
														minWidth: 0,
														fontWeight: 750
													},
													children: "Select All"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 11,
														color: "#94A3B8"
													},
													children: "|"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "small",
													onClick: () => setReplacementDialog((c) => ({
														...c,
														selectedDates: []
													})),
													sx: {
														fontSize: 11,
														p: 0,
														textTransform: "none",
														minWidth: 0,
														fontWeight: 750
													},
													children: "Clear All"
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
										spacing: .6,
										children: replacementDialog.dates.map((d) => {
											const isChecked = replacementDialog.selectedDates.includes(d);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
												control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
													size: "small",
													checked: isChecked,
													onChange: (e) => {
														const checked = e.target.checked;
														setReplacementDialog((c) => ({
															...c,
															selectedDates: checked ? [...c.selectedDates, d] : c.selectedDates.filter((x) => x !== d)
														}));
													}
												}),
												label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													sx: {
														fontSize: 12,
														fontWeight: isChecked ? 800 : 500,
														color: isChecked ? "#0F172A" : "#64748B"
													},
													children: [
														fmt(d),
														" ",
														isChecked ? "· Replacement Required" : "· No Cover Needed"
													]
												})
											}, d);
										})
									}),
									replacementDialog.selectedDates.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
										severity: "info",
										sx: {
											mt: 1,
											py: .2,
											fontSize: 11
										},
										children: "No dates selected. If saved, no replacement will be requested."
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12,
										fontWeight: 850,
										color: "#334155",
										mb: .8
									},
									children: "Replacement Candidate (Optional - can be assigned later):"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
									select: true,
									fullWidth: true,
									size: "small",
									label: "Select Cover Employee",
									value: replacementDialog.employeeId,
									disabled: replacementDialog.loadingCandidates,
									onChange: (e) => setReplacementDialog((c) => ({
										...c,
										employeeId: e.target.value
									})),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: "",
										children: "-- Leave unassigned for now --"
									}), replacementDialog.candidates.map((cand) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
										value: cand.employeeId,
										disabled: cand.hasConflict,
										children: [
											cand.name,
											" (",
											cand.employeeId,
											") · ",
											cand.dutySummary,
											cand.hasConflict ? " · Conflict" : ""
										]
									}, cand.employeeId))]
								}),
								replacementDialog.loadingCandidates && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 11,
										color: "#94A3B8",
										mt: .4
									},
									children: "Loading candidates from roster..."
								})
							] })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								fullWidth: true,
								multiline: true,
								minRows: 2,
								size: "small",
								label: "Remarks / Comments",
								placeholder: "e.g. Approved with replacement requirement...",
								value: replacementDialog.comment,
								onChange: (e) => setReplacementDialog((c) => ({
									...c,
									comment: e.target.value
								})),
								inputProps: { maxLength: 1e3 }
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
						sx: {
							px: 2.5,
							pb: 2
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: working,
							onClick: () => setReplacementDialog((c) => ({
								...c,
								open: false
							})),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							disabled: working,
							onClick: saveSportsReplacement,
							sx: { fontWeight: 850 },
							children: working ? "Saving..." : replacementDialog.isApproval ? "Confirm & Approve" : "Save Option"
						})]
					})
				]
			})
		]
	});
	return embedded ? content : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: content });
}
export { SportsManagement_exports as n, SportsManagement as t };
