import { Jn as __toESM, K as useNavigate, Nt as Chip, O as ClipboardList, R as api, St as Box, Un as require_react, Vt as Alert, Wt as CircularProgress, Z as Stack, b as LockKeyhole, ft as DialogTitle, g as RefreshCw, ht as Dialog, n as AppShell, p as Settings2, pt as DialogContent, s as useAuth, v as Medal, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Tooltip } from "./Tooltip-DEgxCZ9V.js";
import { t as ArrowLeftRight } from "./arrow-left-right-CZylQkFv.js";
import { t as ArrowRight } from "./arrow-right-Bi8nenXt.js";
import { t as BarChart3 } from "./bar-chart-3-DxU3c1Xo.js";
import { t as CalendarDays } from "./calendar-days-D21JSzS0.js";
import { t as CheckCircle2 } from "./check-circle-2-Dp2fX_gS.js";
import { t as ChevronRight } from "./chevron-right-BqE9wYS4.js";
import { n as Plane, r as GraduationCap } from "./TravelOffManager-CHQrAKsN.js";
import { t as Umbrella } from "./umbrella--eXP5fFR.js";
import { t as Users } from "./users-B1f1gJvY.js";
import { t as LeaveManagement } from "./LeaveManagement-DasvEebG.js";
import { t as TrainingHolidayMaster } from "./TrainingHolidayMaster-A2AMu7xP.js";
import { t as SportsManagement } from "./SportsManagement-BeAlP-n6.js";
import { t as LeaveBlockedPeriods } from "./LeaveBlockedPeriods-VgcS7SIl.js";
// src/pages/crew/CrewOperations.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var stages = [
	{
		id: "prepare",
		eyebrow: "01 · Prepare",
		title: "Master / event",
		color: "#6D28D9",
		tint: "#F5F3FF"
	},
	{
		id: "request",
		eyebrow: "02 · Request",
		title: "Application",
		color: "#0057B7",
		tint: "#EFF6FF"
	},
	{
		id: "decide",
		eyebrow: "03 · Decide",
		title: "Assignment / approval",
		color: "#047857",
		tint: "#ECFDF5"
	},
	{
		id: "cover",
		eyebrow: "04 · Arrange",
		title: "Replacement / cover",
		color: "#9A3412",
		tint: "#FFF7ED"
	},
	{
		id: "track",
		eyebrow: "05 · Follow",
		title: "Tracking",
		color: "#0369A1",
		tint: "#F0F9FF"
	},
	{
		id: "report",
		eyebrow: "06 · Review",
		title: "Report",
		color: "#4338CA",
		tint: "#EEF2FF"
	}
];
var categories = [
	{
		id: "leave",
		title: "Leave",
		subtitle: "Holiday to final reporting",
		icon: Umbrella,
		color: "#0369A1",
		tint: "#F0F9FF",
		actions: {
			prepare: [{
				key: "holidays",
				title: "Holiday calendar",
				note: "Create and maintain holidays",
				icon: CalendarDays,
				to: "/crew/training?section=holiday"
			}, {
				key: "specialEventRoster",
				title: "Special Event roster",
				note: "Block leave and review staffing",
				icon: Users,
				to: "/crew/roster"
			}],
			request: [{
				key: "applyLeave",
				title: "Apply leave",
				note: "Leave and station leave",
				icon: Umbrella,
				to: "/crew/leave?section=apply"
			}, {
				key: "travelOff",
				title: "Travel OFF",
				note: "Training & Sports travel days",
				icon: Plane,
				to: "/crew/leave?section=travel"
			}],
			decide: [{
				key: "leaveApproval",
				title: "Approve leave",
				note: "Requests awaiting decision",
				icon: CheckCircle2,
				to: "/crew/leave?section=pending"
			}, {
				key: "delegate",
				title: "Delegate approval",
				note: "Temporary approval power",
				icon: Settings2,
				to: "/crew/leave?section=delegation"
			}],
			cover: [{
				key: "leaveReplacement",
				title: "Replacement",
				note: "Assign leave duty cover",
				icon: Users,
				to: "/crew/replacement?section=leave"
			}],
			track: [{
				key: "leaveTracking",
				title: "Track leave",
				note: "Status, cancellation and history",
				icon: ClipboardList,
				to: "/crew/leave?section=tracking"
			}],
			report: [{
				key: "categoryReport",
				title: "Leave report",
				note: "Employee and period analysis",
				icon: BarChart3,
				to: "/crew/reports?kind=Leave"
			}]
		}
	},
	{
		id: "training",
		title: "Training",
		subtitle: "Programme to final reporting",
		icon: GraduationCap,
		color: "#6D28D9",
		tint: "#F5F3FF",
		actions: {
			prepare: [{
				key: "trainingEvents",
				title: "Training programme",
				note: "Create, edit and publish",
				icon: GraduationCap,
				to: "/crew/training?section=training"
			}],
			request: [{
				key: "requestTraining",
				title: "Request training",
				note: "Submit through reporting hierarchy",
				icon: GraduationCap,
				to: "/crew/training?section=request"
			}, {
				key: "myTraining",
				title: "Training OFF request",
				note: "Adjacent OFF for approved training",
				icon: CalendarDays,
				to: "/crew/training?section=mytraining"
			}],
			decide: [{
				key: "trainingAssignment",
				title: "Training assignment",
				note: "Nominate eligible employees",
				icon: Users,
				to: "/crew/training?section=assign"
			}, {
				key: "trainingApproval",
				title: "Training & OFF approval",
				note: "Current approval stage",
				icon: CheckCircle2,
				to: "/crew/training?section=pending"
			}],
			cover: [{
				key: "calendarCoverage",
				title: "Replacement",
				note: "Assign cover from duty calendar",
				icon: Users,
				to: "/crew/calendar?filter=coverage"
			}],
			track: [{
				key: "trainingHistory",
				title: "Track training",
				note: "History and nomination matrix",
				icon: ClipboardList,
				to: "/crew/reports?tab=training-history"
			}],
			report: [{
				key: "categoryReport",
				title: "Training report",
				note: "Attendance and employee analysis",
				icon: BarChart3,
				to: "/crew/reports?kind=Training"
			}]
		}
	},
	{
		id: "sports",
		title: "Sports",
		subtitle: "Event to final reporting",
		icon: Medal,
		color: "#B45309",
		tint: "#FFF7ED",
		actions: {
			prepare: [{
				key: "sportsEvents",
				title: "Sports programme",
				note: "Create and publish events",
				icon: Medal,
				to: "/crew/sports?section=events"
			}],
			request: [{
				key: "applySports",
				title: "Apply sports",
				note: "Apply sports vacation",
				icon: Medal,
				to: "/crew/sports?section=apply"
			}, {
				key: "sportsTravel",
				title: "Sports Travel OFF",
				note: "Day-before/after travel OFF",
				icon: Plane,
				to: "/crew/sports?section=travel"
			}],
			decide: [{
				key: "sportsApproval",
				title: "Sports & OFF approval",
				note: "Requests at your approval stage",
				icon: CheckCircle2,
				to: "/crew/sports?section=approval"
			}],
			cover: [{
				key: "calendarCoverage",
				title: "Replacement",
				note: "Assign cover from duty calendar",
				icon: Users,
				to: "/crew/calendar?filter=coverage"
			}],
			track: [{
				key: "sportsTracking",
				title: "Track sports",
				note: "Application status and history",
				icon: ClipboardList,
				to: "/crew/sports?section=approval"
			}],
			report: [{
				key: "categoryReport",
				title: "Sports report",
				note: "Employee and event analysis",
				icon: BarChart3,
				to: "/crew/reports?kind=Sports"
			}]
		}
	},
	{
		id: "exchange",
		title: "Duty exchange & replacement",
		subtitle: "Sequential roster & exchange workflows",
		icon: ArrowLeftRight,
		color: "#0F766E",
		tint: "#F0FDFA",
		actions: {
			prepare: [{
				key: "replacementRoster",
				title: "Sequential Roster",
				note: "D-5 Auto allocation & pool",
				icon: Users,
				to: "/crew/replacement?tab=roster"
			}],
			request: [{
				key: "requestExchange",
				title: "Request exchange",
				note: "Select employee and duties",
				icon: ArrowLeftRight,
				to: "/crew/replacement?section=duty&mode=exchange"
			}],
			decide: [{
				key: "exchangeApproval",
				title: "Approve exchange",
				note: "Employee, SIC and DIC decisions",
				icon: CheckCircle2,
				to: "/crew/replacement?section=duty&focus=approvals"
			}],
			cover: [{
				key: "leaveReplacement",
				title: "Duty Assignment",
				note: "Duty reassignment & cover workspace",
				icon: Users,
				to: "/crew/replacement?tab=duty"
			}, {
				key: "replacementRosterMatrix",
				title: "Duty Matrix",
				note: "Duty counts & reject audit",
				icon: BarChart3,
				to: "/crew/replacement?tab=roster"
			}],
			track: [{
				key: "exchangeTracking",
				title: "Track exchange",
				note: "History and current stage",
				icon: ClipboardList,
				to: "/crew/replacement?section=duty&focus=history"
			}],
			report: [{
				key: "categoryReport",
				title: "Duty report",
				note: "Replacement duty analysis",
				icon: BarChart3,
				to: "/crew/reports?kind=Replacement%20duty"
			}]
		}
	}
];
var fallbackAccess = (item, actions) => actions[item.key] || (item.key === "trainingHistory" ? actions.trainingAssignment : void 0) || (item.key === "categoryReport" || item.key === "replacementRoster" || item.key === "replacementRosterMatrix" ? {
	enabled: true,
	pending: 0
} : void 0);
function ActionCard({ item, stage, actions, onOpen, checking }) {
	const access = fallbackAccess(item, actions);
	const enabled = Boolean(access?.enabled);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
		title: enabled ? "" : checking ? "Checking your access…" : "Access has not been granted for this action.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			fullWidth: true,
			disabled: !enabled,
			onClick: () => enabled && onOpen(item),
			"aria-label": item.title + (access?.pending ? `, ${access.pending} pending` : ""),
			sx: {
				px: .85,
				py: .55,
				minHeight: 46,
				justifyContent: "flex-start",
				textAlign: "left",
				textTransform: "none",
				border: access?.pending ? `1.5px solid ${stage.color}` : "1px solid #DCE5EE",
				borderRadius: 2.5,
				color: "#0F172A",
				background: "rgba(255,255,255,.82)",
				boxShadow: "0 1px 2px rgba(15,23,42,.025)",
				"&:hover": {
					borderColor: stage.color,
					background: "#FFF",
					boxShadow: "0 4px 12px rgba(15,23,42,.07)",
					transform: "translateY(-1px)"
				},
				"&.Mui-disabled": {
					opacity: .4,
					filter: "grayscale(1)",
					color: "#64748B",
					background: "#F8FAFC"
				}
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						mr: .75,
						color: stage.color,
						flexShrink: 0
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { size: 16 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						minWidth: 0,
						flex: 1
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 10.8,
							fontWeight: 950,
							lineHeight: 1.2
						},
						children: item.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						noWrap: true,
						sx: {
							mt: .1,
							fontSize: 8.5,
							lineHeight: 1.2,
							color: "#64748B"
						},
						children: enabled ? item.note : checking ? "Checking access…" : "Access not granted"
					})]
				}),
				enabled ? access.pending > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					component: "span",
					size: "small",
					color: "warning",
					label: access.pending,
					sx: {
						ml: .35,
						height: 21,
						fontWeight: 900
					}
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
					size: 14,
					color: "#94A3B8"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { size: 14 })
			]
		}) })
	});
}
function CrewOperations() {
	const navigate = useNavigate();
	const { user } = useAuth();
	const [summary, setSummary] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [applicationPopup, setApplicationPopup] = (0, import_react.useState)("");
	const requestRef = (0, import_react.useRef)(0);
	const refresh = (0, import_react.useCallback)(async () => {
		const request = ++requestRef.current;
		setLoading(true);
		try {
			const { data } = await api.get("/operations/summary");
			if (request !== requestRef.current) return;
			setSummary(data);
			setError("");
		} catch (failure) {
			if (request !== requestRef.current) return;
			setSummary(null);
			setError(failure.response?.data?.detail || "Access and pending counts could not be loaded. Refresh to try again.");
		} finally {
			if (request === requestRef.current) setLoading(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		setSummary(null);
		refresh();
		const update = () => {
			if (!document.hidden) refresh();
		};
		const timer = window.setInterval(update, 6e4);
		window.addEventListener("focus", update);
		return () => {
			requestRef.current += 1;
			window.clearInterval(timer);
			window.removeEventListener("focus", update);
		};
	}, [refresh, user?.employeeId]);
	const openAction = (item) => {
		const popupByKey = {
			applyLeave: "leave",
			requestTraining: "training",
			applySports: "sports"
		};
		if (popupByKey[item.key]) setApplicationPopup(popupByKey[item.key]);
		else navigate(item.to);
	};
	const closeApplicationPopup = () => {
		setApplicationPopup("");
		refresh();
	};
	const actions = summary?.actions || {};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			height: { md: "calc(100dvh - 116px)" },
			overflow: { md: "auto" },
			p: {
				xs: 1.2,
				md: 2
			},
			background: "#F8FAFC"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					p: {
						xs: 1.5,
						md: 1.8
					},
					borderRadius: 3,
					color: "#FFF",
					background: "linear-gradient(108deg,#071E58,#075CB6 62%,#1780DF)"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						md: "row"
					},
					alignItems: { md: "center" },
					justifyContent: "space-between",
					spacing: 1.4,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 9.5,
								fontWeight: 900,
								textTransform: "uppercase",
								color: "#BFE0FF"
							},
							children: "Crew management"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								mt: .15,
								fontSize: {
									xs: 20,
									md: 24
								},
								fontWeight: 900
							},
							children: "Application, Approval & Replacement"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								mt: .3,
								fontSize: 10.5,
								opacity: .9
							},
							children: [user?.name || "Crew team", " · follow each row from left to right."]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						useFlexGap: true,
						flexWrap: "wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								disabled: !actions.calendar?.enabled,
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { size: 16 }),
								onClick: () => navigate("/crew/calendar?view=duty"),
								sx: {
									background: "#FFF",
									color: "#073B75",
									fontWeight: 900,
									"&:hover": { background: "#EFF6FF" },
									"&.Mui-disabled": {
										background: "#E2E8F0",
										opacity: .45
									}
								},
								children: "Duty calendar"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								disabled: !actions.calendar?.enabled,
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Medal, { size: 16 }),
								onClick: () => navigate("/crew/calendar?view=events"),
								sx: {
									background: "#E0F2FE",
									color: "#0755A5",
									fontWeight: 900,
									"&:hover": { background: "#BAE6FD" },
									"&.Mui-disabled": { opacity: .45 }
								},
								children: "Event calendar"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								disabled: loading,
								startIcon: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
									size: 16,
									color: "inherit"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 16 }),
								onClick: refresh,
								sx: {
									color: "#FFF",
									border: "1px solid #FFFFFF99",
									"&.Mui-disabled": { color: "#FFFFFF99" }
								},
								children: "Refresh"
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					role: "status",
					"aria-live": "polite",
					sx: { mt: 1 },
					children: summary ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						size: "small",
						label: summary.totalPending ? summary.totalPending + " pending · awaiting your action" : "No pending action for you",
						sx: {
							background: summary.totalPending ? "#FEF3C7" : "#D1FAE5",
							color: summary.totalPending ? "#92400E" : "#065F46",
							fontWeight: 900
						}
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						variant: "body2",
						children: loading ? "Checking permissions and pending requests…" : "Pending counts unavailable"
					})
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "error",
				sx: { mt: 1.5 },
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					mt: 1.5,
					overflowX: "auto",
					pb: .5
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						minWidth: 1280,
						display: "grid",
						gridTemplateColumns: "140px repeat(6,minmax(170px,1fr))",
						border: "1px solid #D9E6F2",
						borderRadius: 3,
						overflow: "hidden",
						background: "#FFF",
						boxShadow: "0 6px 20px rgba(15,23,42,.045)"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								p: 1.25,
								bgcolor: "#0F172A",
								color: "#FFF",
								display: "flex",
								alignItems: "center"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 10.5,
									fontWeight: 900
								},
								children: "CATEGORY ↓ / PROCESS →"
							})
						}),
						stages.map((stage, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								position: "relative",
								p: 1.05,
								borderLeft: "1px solid #E2E8F0",
								borderTop: `4px solid ${stage.color}`,
								bgcolor: stage.tint
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 8.5,
										color: stage.color,
										fontWeight: 900,
										textTransform: "uppercase"
									},
									children: stage.eyebrow
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										mt: .1,
										fontSize: 12.2,
										color: "#0F172A",
										fontWeight: 900
									},
									children: stage.title
								}),
								index < stages.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										position: "absolute",
										zIndex: 3,
										right: -11,
										top: "50%",
										mt: -.2,
										width: 21,
										height: 21,
										display: "grid",
										placeItems: "center",
										borderRadius: "50%",
										color: stage.color,
										bgcolor: "#FFF",
										border: "1px solid #D9E6F2"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 })
								})
							]
						}, stage.id)),
						categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: { display: "contents" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									p: 1.05,
									borderTop: "1px solid #D9E6F2",
									borderLeft: `4px solid ${category.color}`,
									bgcolor: category.tint
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										display: "flex",
										alignItems: "center",
										gap: .7
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											width: 30,
											height: 30,
											borderRadius: "50%",
											display: "grid",
											placeItems: "center",
											color: category.color,
											bgcolor: "#FFF"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(category.icon, { size: 16 })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 12.5,
											fontWeight: 950,
											color: category.color
										},
										children: category.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 8.4,
											color: "#64748B",
											lineHeight: 1.2
										},
										children: category.subtitle
									})] })]
								})
							}), stages.map((stage) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								spacing: .55,
								sx: {
									minWidth: 0,
									p: .7,
									borderLeft: "1px solid #E7EDF3",
									borderTop: "1px solid #D9E6F2",
									bgcolor: `${category.color}0D`
								},
								children: [(category.actions[stage.id] || []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionCard, {
									item,
									stage,
									actions,
									onOpen: openAction,
									checking: loading && !summary
								}, `${category.id}-${item.key}-${item.title}`)), !(category.actions[stage.id] || []).length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										py: 1.6,
										textAlign: "center",
										color: `${category.color}45`,
										fontSize: 10
									},
									children: "—"
								})]
							}, `${category.id}-${stage.id}`))]
						}, category.id))
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					mt: 1.2,
					fontSize: 11,
					color: "#64748B"
				},
				children: "Read every coloured row from left to right. Replacement is kept in one process column; tracking and reports are the final two steps."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(applicationPopup),
				onClose: () => setApplicationPopup(""),
				fullWidth: true,
				maxWidth: "xl",
				PaperProps: { sx: {
					maxHeight: "92dvh",
					borderRadius: 3
				} },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						borderBottom: "1px solid #E2E8F0"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 18,
							fontWeight: 950
						},
						children: applicationPopup === "special-event" ? "Special Event roster" : `New ${applicationPopup || "crew"} application`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 10.5,
							color: "#64748B"
						},
						children: applicationPopup === "special-event" ? "Manage leave-block periods, date-wise staffing and Excel export." : "Complete the application without leaving Operations."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setApplicationPopup(""),
						sx: {
							textTransform: "none",
							fontWeight: 850
						},
						children: "Close"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					sx: {
						p: {
							xs: 1.2,
							md: 2
						},
						background: "#F8FAFC"
					},
					children: [
						applicationPopup === "leave" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveManagement, {
							embeddedApplication: true,
							onApplicationChanged: closeApplicationPopup
						}),
						applicationPopup === "training" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrainingHolidayMaster, {
							embeddedRequest: true,
							onRequestSubmitted: closeApplicationPopup
						}),
						applicationPopup === "sports" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SportsManagement, {
							embedded: true,
							onSubmitted: closeApplicationPopup
						}),
						applicationPopup === "special-event" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveBlockedPeriods, { isAdmin: true })
					]
				})]
			})
		]
	}) });
}
export { CrewOperations as default };
