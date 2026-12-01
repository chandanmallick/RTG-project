import { Jn as __toESM, Jt as Paper, K as useNavigate, Nt as Chip, Q as Select, R as api, St as Box, Un as require_react, Ut as IconButton, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, a as HalfDutyDeclarationModal, ct as InputLabel, dt as FormControl, ft as DialogTitle, g as RefreshCw, ht as Dialog, l as X, mt as DialogActions, n as AppShell, pt as DialogContent, s as useAuth, v as Medal, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as TableContainer } from "./TableContainer-CGXtb2DT.js";
import { t as Tooltip } from "./Tooltip-DEgxCZ9V.js";
import { t as ArrowLeftRight } from "./arrow-left-right-CZylQkFv.js";
import { t as CalendarDays } from "./calendar-days-D21JSzS0.js";
import { t as CheckCircle2 } from "./check-circle-2-Dp2fX_gS.js";
import { t as ChevronLeft } from "./chevron-left-VklV3Hlv.js";
import { t as ChevronRight } from "./chevron-right-BqE9wYS4.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { r as GraduationCap } from "./TravelOffManager-CHQrAKsN.js";
import { t as MousePointer2 } from "./mouse-pointer-2-BKdRffLC.js";
import { t as Umbrella } from "./umbrella--eXP5fFR.js";
import "./GlassCard-B5KdjJDE.js";
import { t as DutyReassignmentPanel } from "./DutyReassignmentPanel-BitskP6Y.js";
import { r as TrainingCalendarReview, t as TrainingHolidayMaster } from "./TrainingHolidayMaster-A2AMu7xP.js";
import { t as crewApi } from "./crewApi-CDKO4ERT.js";
import { t as LeaveManagement } from "./LeaveManagement-DasvEebG.js";
import { t as SportsManagement } from "./SportsManagement-BeAlP-n6.js";
import { t as SpecialRosterMatrix } from "./SpecialRosterMatrix-Do5V_tAZ.js";
// src/pages/crew/CrewCalendar.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var iso = (date) => {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
var addDays = (dateStr, amount) => {
	if (!dateStr || typeof dateStr !== "string" || !dateStr.includes("-")) return iso(/* @__PURE__ */ new Date());
	const parts = dateStr.split("-").map(Number);
	if (parts.some(isNaN) || parts.length < 3) return iso(/* @__PURE__ */ new Date());
	const next = new Date(parts[0], parts[1] - 1, parts[2]);
	next.setDate(next.getDate() + amount);
	return iso(next);
};
var shiftMonth = (month, amount) => {
	const [year, value] = String(month).split("-").map(Number);
	const next = new Date(year, value - 1 + amount, 1);
	return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}`;
};
var monthGrid = (month) => {
	const [year, value] = String(month).split("-").map(Number);
	const first = new Date(year, value - 1, 1);
	first.setDate(first.getDate() - first.getDay());
	return Array.from({ length: 42 }, (_, index) => {
		const date = new Date(first);
		date.setDate(first.getDate() + index);
		return iso(date);
	});
};
var parseLocalDate = (dateStr) => {
	if (!dateStr || typeof dateStr !== "string" || !dateStr.includes("-")) return /* @__PURE__ */ new Date();
	const parts = dateStr.split("-").map(Number);
	if (parts.some(isNaN) || parts.length < 3) return /* @__PURE__ */ new Date();
	return new Date(parts[0], parts[1] - 1, parts[2]);
};
var displayDate = (dateStr) => {
	const d = parseLocalDate(dateStr);
	if (!d || isNaN(d)) return dateStr;
	return `${String(d.getDate()).padStart(2, "0")}-${d.toLocaleString("en-US", { month: "short" })}`;
};
var displayFullDate = (dateStr) => {
	const d = parseLocalDate(dateStr);
	if (!d || isNaN(d)) return dateStr;
	return `${String(d.getDate()).padStart(2, "0")}-${d.toLocaleString("en-US", { month: "short" })}-${d.getFullYear()}`;
};
var weekday = (dateStr) => new Intl.DateTimeFormat("en-IN", { weekday: "short" }).format(parseLocalDate(dateStr));
var compactShift = (value) => {
	const duty = String(value || "").trim().toUpperCase();
	if ([
		"M",
		"M1",
		"M2",
		"MORNING"
	].includes(duty)) return "Morning";
	if ([
		"E",
		"E1",
		"E2",
		"EVENING"
	].includes(duty)) return "Evening";
	if ([
		"N",
		"N1",
		"N2",
		"NIGHT"
	].includes(duty)) return "Night";
	if ([
		"O",
		"O1",
		"O2",
		"OFF"
	].includes(duty)) return "OFF";
	return duty || "-";
};
var replacementSourceLabel = (source) => ({
	replacement: "Replacement tagged",
	shift: "Same shift",
	otherShift: "Other shift",
	organization: "Organization"
})[source] || "Eligible";
var replacementLabelSx = {
	alignSelf: "center",
	justifyContent: "center",
	width: "100%",
	mt: .15,
	px: .5,
	py: .1,
	borderRadius: 1,
	border: "1px solid #93C5FD",
	background: "#DBEAFE",
	color: "#1D4ED8",
	fontSize: 9,
	fontWeight: 950,
	lineHeight: 1.2,
	display: "flex",
	alignItems: "center",
	textAlign: "center",
	gap: .4
};
var shiftStyle = (duty) => {
	const leave = String(duty?.leaveStatus || "").trim().toLowerCase();
	const adjacentOff = String(duty?.trainingAdjacentOffStatus || "").trim().toLowerCase();
	const shift = String(duty?.shift || "").trim().toUpperCase();
	const activeLeave = leave && ![
		"rejected",
		"cancelled",
		"canceled",
		"withdrawn"
	].includes(leave);
	if (adjacentOff && adjacentOff !== "approved") return {
		background: "#FFF7ED",
		color: "#9A3412",
		border: "#FB923C"
	};
	if (leave === "approved") return {
		background: "#FEE2E2",
		color: "#B91C1C",
		border: "#F87171"
	};
	if (activeLeave) return {
		background: "#FFEDD5",
		color: "#C2410C",
		border: "#FB923C"
	};
	if (duty?.trainingName || shift.includes("TRAINING") || shift.includes("TOUR")) return {
		background: "#F3E8FF",
		color: "#6B21A8",
		border: "#C4B5FD"
	};
	if (duty?.sportsName || shift.includes("SPORTS")) return {
		background: "#D1FAE5",
		color: "#065F46",
		border: "#6EE7B7"
	};
	if ([
		"MORNING",
		"M1",
		"M2"
	].includes(shift)) return {
		background: "#DCFCE7",
		color: "#14532D",
		border: "#86EFAC"
	};
	if ([
		"EVENING",
		"E1",
		"E2"
	].includes(shift)) return {
		background: "#FEF3C7",
		color: "#78350F",
		border: "#FCD34D"
	};
	if ([
		"NIGHT",
		"N1",
		"N2"
	].includes(shift)) return {
		background: "#DBEAFE",
		color: "#1E3A8A",
		border: "#93C5FD"
	};
	if ([
		"OFF",
		"O1",
		"O2"
	].includes(shift)) return {
		background: "#E5E7EB",
		color: "#111827",
		border: "#9CA3AF"
	};
	return {
		background: "#F8FAFC",
		color: "#000000",
		border: "#D6DEE8"
	};
};
var isPendingDuty = (duty) => Boolean(duty.leaveStatus && ![
	"approved",
	"rejected",
	"cancelled",
	"canceled",
	"withdrawn"
].includes(String(duty.leaveStatus).toLowerCase()) || ["Pending Approval", "Nominated"].includes(duty.trainingStatus) || ["Pending Approval", "Nominated"].includes(duty.trainingAdjacentOffStatus));
var leaveLabel = (duty) => {
	if (duty?.stationLeaveOnly) return "Station Leave";
	const leaveType = duty?.leaveType || "Leave";
	return duty?.stationLeave ? `${leaveType} + Station Leave` : leaveType;
};
function PublicCalendarShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
		sx: {
			height: "100dvh",
			p: 1,
			boxSizing: "border-box",
			background: "#F8FAFC",
			overflow: "hidden"
		},
		children
	});
}
var eventTone = {
	holiday: {
		label: "Holiday",
		color: "#7E22CE",
		background: "#F3E8FF",
		border: "#C4B5FD",
		icon: CalendarDays
	},
	training: {
		label: "Training",
		color: "#0F766E",
		background: "#ECFDF5",
		border: "#6EE7B7",
		icon: GraduationCap
	},
	sports: {
		label: "Sports",
		color: "#B45309",
		background: "#FFF7ED",
		border: "#FDBA74",
		icon: Medal
	}
};
function EventCalendar({ dates, month, events, loading, onAddHoliday, onOpenTraining, onOpenSports }) {
	const [selected, setSelected] = (0, import_react.useState)(null);
	const monthEvents = events.filter((item) => String(item.startDate || "").slice(0, 7) <= month && String(item.endDate || item.startDate || "").slice(0, 7) >= month);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			overflow: "hidden",
			flex: 1,
			minHeight: 0,
			display: "flex",
			flexDirection: "column",
			border: "1px solid #B7E4D5",
			borderRadius: 2.5
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				px: 1.5,
				py: .9,
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: 1,
				flexWrap: "wrap",
				color: "#FFF",
				background: "linear-gradient(90deg,#08624F,#12B981)",
				flexShrink: 0
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					fontSize: 15.5,
					fontWeight: 950
				},
				children: "Event calendar"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					fontSize: 10,
					opacity: .9
				},
				children: "Training, holidays and sports in one calendar."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: .7,
				useFlexGap: true,
				flexWrap: "wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "small",
						variant: "outlined",
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { size: 14 }),
						onClick: onAddHoliday,
						sx: {
							color: "#FFF",
							borderColor: "#FFFFFFAA",
							textTransform: "none",
							fontWeight: 900
						},
						children: "Add holiday"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "small",
						variant: "outlined",
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 14 }),
						onClick: onOpenTraining,
						sx: {
							color: "#FFF",
							borderColor: "#FFFFFFAA",
							textTransform: "none",
							fontWeight: 850
						},
						children: "Training"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "small",
						variant: "outlined",
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Medal, { size: 14 }),
						onClick: onOpenSports,
						sx: {
							color: "#FFF",
							borderColor: "#FFFFFFAA",
							textTransform: "none",
							fontWeight: 850
						},
						children: "Sports"
					})
				]
			})]
		}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			sx: {
				flex: 1,
				minHeight: 280,
				display: "grid",
				placeItems: "center"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				flex: 1,
				minHeight: 0,
				display: "grid",
				gridTemplateColumns: {
					xs: "1fr",
					lg: "minmax(760px,1fr) 240px"
				},
				overflow: "hidden"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					minWidth: 0,
					overflow: "auto",
					background: "#FFF"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						minWidth: 760,
						display: "grid",
						gridTemplateColumns: "repeat(7,minmax(105px,1fr))",
						borderTop: "1px solid #D9E4EC",
						borderLeft: "1px solid #D9E4EC"
					},
					children: [[
						"SUN",
						"MON",
						"TUE",
						"WED",
						"THU",
						"FRI",
						"SAT"
					].map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							py: .55,
							textAlign: "center",
							fontSize: 9,
							fontWeight: 950,
							color: "#475569",
							background: "#F1F5F9",
							borderRight: "1px solid #D9E4EC",
							borderBottom: "1px solid #D9E4EC"
						},
						children: day
					}, day)), dates.map((date) => {
						const dayEvents = events.filter((item) => item.startDate <= date && item.endDate >= date);
						const inMonth = date.slice(0, 7) === month;
						const isToday = date === iso(/* @__PURE__ */ new Date());
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								minHeight: 100,
								p: .55,
								background: inMonth ? "#FFF" : "#F8FAFC",
								borderRight: "1px solid #D9E4EC",
								borderBottom: "1px solid #D9E4EC",
								opacity: inMonth ? 1 : .58
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									mb: .4,
									width: 22,
									height: 22,
									display: "grid",
									placeItems: "center",
									borderRadius: "50%",
									fontSize: 10,
									fontWeight: 950,
									color: isToday ? "#FFF" : "#334155",
									background: isToday ? "#2563EB" : "transparent"
								},
								children: Number(date.slice(-2))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								spacing: .35,
								children: [dayEvents.slice(0, 3).map((item) => {
									const tone = eventTone[item.kind] || eventTone.training;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										onClick: () => setSelected(item),
										title: item.title,
										sx: {
											minWidth: 0,
											width: "100%",
											px: .55,
											py: .35,
											display: "block",
											overflow: "hidden",
											textAlign: "left",
											textTransform: "none",
											color: tone.color,
											background: tone.background,
											borderLeft: `3px solid ${tone.color}`,
											borderRadius: 1,
											"&:hover": {
												background: tone.background,
												filter: "brightness(.97)"
											}
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											noWrap: true,
											sx: {
												fontSize: 9,
												fontWeight: 950
											},
											children: item.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											noWrap: true,
											sx: {
												fontSize: 7.5,
												color: "#64748B"
											},
											children: item.detail
										})]
									}, `${item.kind}-${item.id}`);
								}), dayEvents.length > 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										pl: .4,
										fontSize: 8.5,
										fontWeight: 900,
										color: "#64748B"
									},
									children: [
										"+",
										dayEvents.length - 3,
										" more"
									]
								})]
							})]
						}, date);
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					minHeight: 0,
					p: 1.2,
					overflowY: "auto",
					borderLeft: { lg: "1px solid #D9E4EC" },
					background: "#FBFDFE"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 9.5,
						fontWeight: 950,
						color: "#475569",
						textTransform: "uppercase",
						letterSpacing: ".05em"
					},
					children: selected ? "Selected event" : "Events this month"
				}), selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						mt: 1,
						p: 1.2,
						borderRadius: 2,
						border: `1px solid ${(eventTone[selected.kind] || eventTone.training).border}`,
						background: (eventTone[selected.kind] || eventTone.training).background
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							size: "small",
							label: (eventTone[selected.kind] || eventTone.training).label,
							sx: {
								height: 21,
								fontWeight: 900
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								mt: .8,
								fontSize: 12,
								fontWeight: 950,
								color: "#0F172A"
							},
							children: selected.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								mt: .45,
								fontSize: 9.5,
								color: "#475569"
							},
							children: [displayDate(selected.startDate), selected.endDate !== selected.startDate ? ` – ${displayDate(selected.endDate)}` : ""]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								mt: .35,
								fontSize: 9.5,
								color: "#64748B"
							},
							children: selected.detail
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							onClick: () => setSelected(null),
							sx: {
								mt: .7,
								px: 0,
								textTransform: "none"
							},
							children: "Back to all events"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					spacing: .65,
					sx: { mt: 1 },
					children: [monthEvents.map((item) => {
						const tone = eventTone[item.kind] || eventTone.training;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: () => setSelected(item),
							sx: {
								p: .8,
								display: "block",
								textAlign: "left",
								textTransform: "none",
								borderRadius: 1.7,
								color: "#0F172A",
								background: "#FFF",
								border: "1px solid #D9E4EC",
								borderLeft: `4px solid ${tone.color}`,
								"&:hover": { background: tone.background }
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 10,
									fontWeight: 950,
									lineHeight: 1.2
								},
								children: item.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									mt: .25,
									fontSize: 8.4,
									color: "#64748B"
								},
								children: [displayDate(item.startDate), item.endDate !== item.startDate ? ` – ${displayDate(item.endDate)}` : ""]
							})]
						}, `${item.kind}-${item.id}-side`);
					}), !monthEvents.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							py: 3,
							textAlign: "center",
							color: "#94A3B8",
							fontSize: 10
						},
						children: "No events this month"
					})]
				})]
			})]
		})]
	});
}
var EmployeeRow = (0, import_react.memo)(({ person, groupName, active, dates, selectedColumn, onSelectRow, onSelectDuty, onTrainingDrop, applicationMode = false, applicationKeys = /* @__PURE__ */ new Set(), readOnly = false, currentEmployeeId = "", halfDutyByDate = {}, onOpenHalfDuty = null }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
		hover: !readOnly,
		onClick: () => !readOnly && onSelectRow(person.employeeId),
		sx: {
			cursor: readOnly ? "default" : "pointer",
			background: active ? "#F0FDFA" : person.IsSIC ? "#F8FFFC" : "#FFF"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			sx: {
				position: "sticky",
				left: 0,
				zIndex: 2,
				minWidth: 210,
				py: .65,
				background: active ? "#D1FAE5" : person.IsSIC ? "#ECFDF5" : "#FFF",
				borderRight: "1px solid #E2E8F0"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: .7,
				alignItems: "center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 12.5,
						fontWeight: 900,
						color: "#0F172A"
					},
					children: person.name || person.employeeId
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 10.5,
						color: "#64748B"
					},
					children: person.designation || "—"
				})] }), person.IsSIC && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					label: "SIC",
					size: "small",
					sx: {
						height: 18,
						fontSize: 9,
						fontWeight: 900,
						background: "#D1FAE5",
						color: "#03624C"
					}
				})]
			})
		}), dates.map((date) => {
			const duty = person.duties?.[date] || { shift: "-" };
			const palette = shiftStyle(duty);
			const columnActive = selectedColumn === date;
			const replacementPending = Boolean(duty.replacementRequired && !duty.replacementEmployee?.name);
			const leaveApproved = String(duty.leaveStatus || "").toLowerCase() === "approved";
			const hasLeave = Boolean(duty.leaveStatus);
			const isHoliday = Boolean(duty.isHoliday);
			const additionalDuties = duty.additionalDuties || [];
			const primaryDutyLabel = duty.vacatedDuty ? `Vacant (${compactShift(duty.vacatedDuty)})` : compactShift(duty.shift);
			const leaveTip = duty.leaveStatus ? `${leaveLabel(duty)} · ${duty.leaveStatus}` : "";
			const applicationSelected = applicationKeys.has(`${person.employeeId}:${date}`);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				align: "center",
				sx: {
					p: .4,
					background: active ? "#F0FDFA" : columnActive ? "#F0FDF4" : "#FFF"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					role: readOnly ? void 0 : "button",
					tabIndex: readOnly ? void 0 : 0,
					"aria-label": `${person.name || person.employeeId}, ${date}, ${duty.shift || "no duty"}`,
					onClick: (event) => {
						if (!readOnly) {
							event.stopPropagation();
							onSelectDuty({
								person,
								groupName,
								date,
								duty
							});
						}
					},
					onKeyDown: (event) => {
						if (!readOnly && (event.key === "Enter" || event.key === " ")) {
							event.preventDefault();
							event.stopPropagation();
							onSelectDuty({
								person,
								groupName,
								date,
								duty
							});
						}
					},
					className: "crew-calendar-duty-cell",
					draggable: !readOnly && !applicationMode && Boolean(duty.trainingNominationId) && !duty.trainingAdjacentOffRequestId,
					onDragStart: (event) => {
						event.stopPropagation();
						event.dataTransfer.setData("application/crew-training", JSON.stringify({
							id: duty.trainingNominationId,
							employeeId: person.employeeId
						}));
						event.dataTransfer.effectAllowed = "move";
					},
					onDragOver: (event) => {
						if (!readOnly && !applicationMode && event.dataTransfer.types.includes("application/crew-training")) event.preventDefault();
					},
					onDrop: (event) => {
						event.preventDefault();
						event.stopPropagation();
						if (readOnly || applicationMode) return;
						try {
							const item = JSON.parse(event.dataTransfer.getData("application/crew-training"));
							if (item.employeeId === person.employeeId && item.id) onTrainingDrop({
								person,
								groupName,
								date,
								duty: { trainingNominationId: item.id },
								proposedStartDate: date
							});
						} catch {}
					},
					sx: {
						position: "relative",
						minHeight: 42,
						width: "100%",
						boxSizing: "border-box",
						px: .5,
						py: .4,
						display: "grid",
						placeItems: "center",
						alignContent: "center",
						textAlign: "center",
						cursor: readOnly ? "default" : "pointer",
						borderRadius: 1.7,
						backgroundColor: palette.background,
						backgroundImage: isHoliday ? "linear-gradient(90deg,#A855F7 0 4px,transparent 4px)" : "none",
						color: palette.color,
						border: `1px solid ${applicationSelected ? "#0057B7" : isHoliday ? "#A855F7" : palette.border}`,
						boxShadow: applicationSelected ? "0 0 0 3px rgba(0,87,183,.24)" : "none",
						"& .MuiTypography-root": {
							color: "inherit",
							textAlign: "center"
						},
						"&:hover": readOnly ? {} : { boxShadow: "0 0 0 2px rgba(0,87,183,.18)" }
					},
					children: [
						applicationMode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								position: "absolute",
								top: 2,
								left: 2,
								width: 14,
								height: 14,
								borderRadius: "50%",
								display: "grid",
								placeItems: "center",
								color: "#FFF",
								background: applicationSelected ? "#0057B7" : "rgba(100,116,139,.55)",
								fontSize: 9,
								fontWeight: 950
							},
							children: applicationSelected ? "✓" : "+"
						}),
						isHoliday && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							title: `${duty.holidayName || "Holiday"} · shift duty continues`,
							arrow: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								"aria-label": duty.holidayName || "Holiday",
								sx: {
									position: "absolute",
									top: 2,
									right: 2,
									width: 14,
									height: 14,
									borderRadius: "50%",
									display: "grid",
									placeItems: "center",
									background: "#9333EA",
									color: "#FFF",
									fontSize: 7.5,
									fontWeight: 950,
									lineHeight: 1
								},
								children: "H"
							})
						}),
						hasLeave ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							title: `${duty.shift || "Duty"} · ${leaveTip}`,
							arrow: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								className: "crew-calendar-duty-content",
								direction: "row",
								spacing: .45,
								alignItems: "center",
								justifyContent: "center",
								sx: {
									width: "100%",
									minWidth: 0,
									mx: "auto",
									cursor: "help",
									textAlign: "center"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										component: "span",
										sx: {
											fontSize: 10.5,
											fontWeight: 950,
											lineHeight: 1
										},
										children: compactShift(duty.shift)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										component: "span",
										sx: {
											fontSize: 10.5,
											fontWeight: 950,
											lineHeight: 1
										},
										children: leaveLabel(duty)
									}),
									leaveApproved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, {
										size: 13,
										color: "#15803D",
										strokeWidth: 3,
										"aria-label": "Approved leave"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										"aria-label": "Pending leave",
										sx: {
											width: 10,
											height: 10,
											borderRadius: "50%",
											background: "#FB923C",
											border: "1px solid #C2410C"
										}
									})
								]
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							className: "crew-calendar-duty-content",
							direction: "row",
							spacing: .45,
							alignItems: "center",
							justifyContent: "center",
							sx: {
								width: "100%",
								minWidth: 0,
								textAlign: "center"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11.5,
									fontWeight: 900
								},
								children: primaryDutyLabel
							}), additionalDuties.map((extra, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
								title: `Additional replacement duty: ${extra.shift}${extra.groupName ? ` · ${extra.groupName}` : ""}${extra.replacementFor?.name ? ` · for ${extra.replacementFor.name}` : ""}`,
								arrow: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 10.5,
										fontWeight: 950,
										color: "#1E3A8A"
									},
									children: `(Add. ${compactShift(extra.shift)})`
								})
							}, `${extra.shift}-${index}`))]
						}),
						duty.trainingName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							title: `Training: ${duty.trainingName}`,
							arrow: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								component: "span",
								sx: {
									width: "100%",
									fontSize: 9,
									fontWeight: 800,
									textAlign: "center"
								},
								children: duty.trainingName
							})
						}),
						["Pending Approval", "Nominated"].includes(duty.trainingStatus) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 9,
								fontWeight: 900
							},
							children: "Training · Pending approval"
						}),
						duty.trainingAdjacentOffStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							title: `${duty.trainingAdjacentOffPosition || "Training adjacent OFF"} · ${duty.trainingAdjacentOffStatus}${duty.trainingAdjacentOffCurrentApproverName ? ` · awaiting ${duty.trainingAdjacentOffCurrentApproverName}` : ""}`,
							arrow: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								component: "span",
								sx: {
									width: "100%",
									fontSize: 9,
									fontWeight: 950,
									textAlign: "center",
									color: duty.trainingAdjacentOffStatus === "Approved" ? "#15803D" : "#C2410C"
								},
								children: `OFF request · ${duty.trainingAdjacentOffStatus}`
							})
						}),
						duty.sportsAdjacentOffStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							title: `${duty.sportsAdjacentOffPosition || "Sports Travel OFF"} · ${duty.sportsAdjacentOffStatus}${duty.sportsAdjacentOffCurrentApproverName ? ` · awaiting ${duty.sportsAdjacentOffCurrentApproverName}` : ""}`,
							arrow: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								component: "span",
								sx: {
									width: "100%",
									fontSize: 9,
									fontWeight: 950,
									textAlign: "center",
									color: duty.sportsAdjacentOffStatus === "Approved" ? "#15803D" : "#C2410C"
								},
								children: `Sports OFF · ${duty.sportsAdjacentOffStatus}`
							})
						}),
						duty.sportsName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							title: `Sports: ${duty.sportsName}`,
							arrow: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								component: "span",
								sx: {
									width: "100%",
									fontSize: 9,
									fontWeight: 800,
									textAlign: "center"
								},
								children: duty.sportsName
							})
						}),
						replacementPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							title: "Replacement required; assignment pending",
							arrow: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									mt: .15,
									width: 17,
									height: 17,
									borderRadius: .7,
									display: "grid",
									placeItems: "center",
									alignSelf: "center",
									background: "#F59E0B",
									color: "#FFFFFF",
									fontSize: 9,
									fontWeight: 950,
									animation: "calendarReplacementPulse .9s ease-in-out infinite",
									"@keyframes calendarReplacementPulse": { "50%": {
										opacity: .3,
										transform: "scale(.84)"
									} }
								},
								children: "R"
							})
						}),
						duty.replacementEmployee?.name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							title: `Replacement assigned: ${duty.replacementEmployee.name}${duty.replacementEmployee.employeeId ? ` (${duty.replacementEmployee.employeeId})` : ""}`,
							arrow: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								spacing: .2,
								sx: {
									width: "100%",
									alignItems: "center"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: replacementLabelSx,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
											sx: {
												width: 15,
												height: 15,
												borderRadius: .6,
												display: "grid",
												placeItems: "center",
												background: "#2563EB",
												color: "#FFF",
												fontSize: 8.5,
												flex: "0 0 auto"
											},
											children: "R"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { children: duty.replacementEmployee.name })]
									}),
									String(duty.replacementEmployee.employeeId || "").trim() === String(currentEmployeeId || "").trim() && halfDutyByDate[date] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										onClick: (event) => {
											event.stopPropagation();
											if (!halfDutyByDate[date].halfDutyDeclared && onOpenHalfDuty) onOpenHalfDuty(halfDutyByDate[date]);
										},
										sx: {
											px: .55,
											py: .15,
											borderRadius: .8,
											bgcolor: halfDutyByDate[date].halfDutyDeclared ? "#DCFCE7" : "#FEF3C7",
											border: "1px solid",
											borderColor: halfDutyByDate[date].halfDutyDeclared ? "#86EFAC" : "#F59E0B",
											color: halfDutyByDate[date].halfDutyDeclared ? "#166534" : "#92400E",
											fontSize: 8.5,
											fontWeight: 900,
											lineHeight: 1.15,
											textAlign: "center",
											cursor: halfDutyByDate[date].halfDutyDeclared ? "default" : "pointer"
										},
										children: halfDutyByDate[date].halfDutyDeclared ? "Half-Duty Declared ✓" : "Declare Half-Duty (C-OFF)"
									}),
									(duty.replacementEmployee.isActingSIC || duty.actingSIC?.name || person.IsSIC) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											px: .5,
											py: .15,
											borderRadius: .8,
											bgcolor: "#FEF3C7",
											border: "1px solid #FCD34D",
											color: "#92400E",
											fontSize: 8.5,
											fontWeight: 900,
											lineHeight: 1.1,
											textAlign: "center"
										},
										children: ["Acting SIC: ", duty.actingSIC?.name || duty.replacementEmployee.name]
									})
								]
							})
						}),
						!duty.replacementFor && duty.isActingSIC && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								fontSize: 9.5,
								fontWeight: 900,
								color: "#6A1B9A"
							},
							children: ["Acting SIC · ", duty.actingSICGroup || groupName]
						}),
						(duty.exchangeRequestId || duty.exchangeStatus === "Pending") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							title: "Duty Exchange pending approval",
							arrow: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									mt: .2,
									px: .5,
									py: .1,
									borderRadius: .6,
									display: "inline-flex",
									alignItems: "center",
									gap: .3,
									background: "#FEF3C7",
									border: "1px solid #F59E0B",
									color: "#B45309",
									fontSize: 8,
									fontWeight: 950
								},
								children: "⇄ Exchange Pending"
							})
						})
					]
				})
			}, date);
		})]
	});
});
var ApplicationOnlyShell = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
function CrewCalendar({ publicView = false, applicationOnly = false, onApplicationClose }) {
	const { user } = useAuth();
	const navigate = useNavigate();
	const today = iso(/* @__PURE__ */ new Date());
	const [startDate, setStartDate] = (0, import_react.useState)(publicView ? today : addDays(today, -2));
	const [endDate, setEndDate] = (0, import_react.useState)(publicView ? addDays(today, 7) : addDays(today, 10));
	const [data, setData] = (0, import_react.useState)([]);
	const [events, setEvents] = (0, import_react.useState)([]);
	const [calendarView, setCalendarView] = (0, import_react.useState)(() => {
		const v = new URLSearchParams(window.location.search).get("view");
		if (v === "matrix_alternate" || v === "matrix") return "matrix_alternate";
		if (v === "events") return "events";
		return "duty";
	});
	const [eventMonth, setEventMonth] = (0, import_react.useState)(today.slice(0, 7));
	const currentEmployeeId = String(user?.employeeId || user?.userId || localStorage.getItem("crewEmployeeId") || localStorage.getItem("employeeId") || "").trim();
	const [halfDutyByDate, setHalfDutyByDate] = (0, import_react.useState)({});
	const [halfDutyModalItem, setHalfDutyModalItem] = (0, import_react.useState)(null);
	const [syncingSheet, setSyncingSheet] = (0, import_react.useState)(false);
	const loadHalfDutyEligible = () => {
		if (publicView || !currentEmployeeId) return;
		api.get("/replacement/half-duty-eligible").then((res) => {
			const map = {};
			(Array.isArray(res.data) ? res.data : []).forEach((it) => {
				if (it?.date) map[it.date] = it;
			});
			setHalfDutyByDate(map);
		}).catch(() => {});
	};
	(0, import_react.useEffect)(() => {
		loadHalfDutyEligible();
	}, [publicView, currentEmployeeId]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [selectedRow, setSelectedRow] = (0, import_react.useState)("");
	const [selectedColumn, setSelectedColumn] = (0, import_react.useState)("");
	const [exchangeOpen, setExchangeOpen] = (0, import_react.useState)(false);
	const [reassignmentContext, setReassignmentContext] = (0, import_react.useState)({
		mode: "exchange",
		date: "",
		employeeId: ""
	});
	const [selectedDuty, setSelectedDuty] = (0, import_react.useState)(null);
	const [leaveApprovalPopup, setLeaveApprovalPopup] = (0, import_react.useState)(null);
	const [directApproveDialog, setDirectApproveDialog] = (0, import_react.useState)({
		open: false,
		dutySelection: null,
		comment: "",
		replacementRequired: false,
		submitting: false,
		notice: null
	});
	const [trainingApprovalPopup, setTrainingApprovalPopup] = (0, import_react.useState)(null);
	const [replacementPopup, setReplacementPopup] = (0, import_react.useState)(null);
	const [replacementCandidates, setReplacementCandidates] = (0, import_react.useState)([]);
	const [replacementLoading, setReplacementLoading] = (0, import_react.useState)(false);
	const [replacementError, setReplacementError] = (0, import_react.useState)("");
	const [assigningCandidate, setAssigningCandidate] = (0, import_react.useState)("");
	const [replacementCandidateFilter, setReplacementCandidateFilter] = (0, import_react.useState)("shift_engineer");
	const [candidateHistory, setCandidateHistory] = (0, import_react.useState)({
		open: false,
		employee: null,
		rows: [],
		loading: false,
		error: ""
	});
	const [applicationMode, setApplicationMode] = (0, import_react.useState)(false);
	const [applicationSelections, setApplicationSelections] = (0, import_react.useState)([]);
	const [applicationNotice, setApplicationNotice] = (0, import_react.useState)("");
	const [applicationDialogOpen, setApplicationDialogOpen] = (0, import_react.useState)(applicationOnly);
	const [applicationActivity, setApplicationActivity] = (0, import_react.useState)("leave");
	const [applicationFrom, setApplicationFrom] = (0, import_react.useState)(today);
	const [applicationTo, setApplicationTo] = (0, import_react.useState)(today);
	const [applicationEmployee, setApplicationEmployee] = (0, import_react.useState)(null);
	const [calendarFilter, setCalendarFilter] = (0, import_react.useState)(() => {
		const filter = new URLSearchParams(window.location.search).get("filter");
		return ["pending", "coverage"].includes(filter) ? filter : "all";
	});
	const [employeeSearch, setEmployeeSearch] = (0, import_react.useState)("");
	const [candidateSearch, setCandidateSearch] = (0, import_react.useState)("");
	const [calendarNotice, setCalendarNotice] = (0, import_react.useState)("");
	const [crewRole, setCrewRole] = (0, import_react.useState)({});
	const [calendarExchangeRequest, setCalendarExchangeRequest] = (0, import_react.useState)(null);
	const [exchangeActionLoading, setExchangeActionLoading] = (0, import_react.useState)(false);
	const loadIdRef = (0, import_react.useRef)(0);
	const dates = (0, import_react.useMemo)(() => {
		const output = [];
		if (!startDate || !endDate || startDate > endDate) return output;
		let current = startDate;
		let limit = 0;
		while (current <= endDate && limit < 60) {
			output.push(current);
			current = addDays(current, 1);
			limit++;
		}
		return output;
	}, [startDate, endDate]);
	const eventDates = (0, import_react.useMemo)(() => monthGrid(eventMonth), [eventMonth]);
	const load = async ({ quiet = false } = {}) => {
		if (calendarView === "matrix_alternate") {
			setLoading(false);
			return;
		}
		const loadId = loadIdRef.current + 1;
		loadIdRef.current = loadId;
		if (!quiet) setLoading(true);
		setError("");
		try {
			const response = calendarView === "events" ? await crewApi.calendarEvents(eventDates[0], eventDates[eventDates.length - 1]) : await crewApi.calendar(startDate, endDate);
			if (loadId !== loadIdRef.current) return;
			if (calendarView === "events") {
				setEvents(response || []);
				return;
			}
			const sortedResponse = response.map((group) => ({
				...group,
				employees: [...group.employees].sort((a, b) => {
					if (a.IsSIC && !b.IsSIC) return -1;
					if (!a.IsSIC && b.IsSIC) return 1;
					return 0;
				})
			}));
			setData(sortedResponse);
			setLeaveApprovalPopup((current) => {
				if (!current) return null;
				const person = sortedResponse.flatMap((group) => group.employees).find((item) => item.employeeId === current.person.employeeId);
				return person?.duties?.[current.date] ? {
					...current,
					person,
					duty: {
						...person.duties[current.date],
						leaveRequestId: current.duty.leaveRequestId
					}
				} : current;
			});
		} catch (requestError) {
			if (loadId !== loadIdRef.current) return;
			setData([]);
			setError(requestError.response?.data?.detail || `Unable to load the ${calendarView === "events" ? "event" : "duty"} calendar.`);
		} finally {
			if (loadId === loadIdRef.current) setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		if (!applicationOnly) load();
	}, [
		startDate,
		endDate,
		eventMonth,
		calendarView,
		applicationOnly
	]);
	(0, import_react.useEffect)(() => {
		if (applicationOnly) return;
		const refresh = () => {
			if (document.visibilityState === "visible") load({ quiet: true });
		};
		const timer = window.setInterval(refresh, 6e4);
		window.addEventListener("focus", refresh);
		window.addEventListener("crew-holidays-changed", refresh);
		window.addEventListener("crew-workflows-changed", refresh);
		window.addEventListener("storage", refresh);
		return () => {
			window.clearInterval(timer);
			window.removeEventListener("focus", refresh);
			window.removeEventListener("crew-holidays-changed", refresh);
			window.removeEventListener("crew-workflows-changed", refresh);
			window.removeEventListener("storage", refresh);
		};
	}, [
		startDate,
		endDate,
		eventMonth,
		calendarView
	]);
	(0, import_react.useEffect)(() => {
		if (!publicView) crewApi.myRole().then(setCrewRole).catch(() => setCrewRole({}));
	}, [publicView, user?.employeeId]);
	(0, import_react.useEffect)(() => {
		const previousBodyOverflow = document.body.style.overflow;
		if (applicationOnly) return;
		const previousHtmlOverflow = document.documentElement.style.overflow;
		document.body.style.overflow = "hidden";
		document.documentElement.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = previousBodyOverflow;
			document.documentElement.style.overflow = previousHtmlOverflow;
		};
	}, []);
	const move = (days) => {
		setStartDate((value) => addDays(value, days));
		setEndDate((value) => addDays(value, days));
	};
	const activeGroups = (0, import_react.useMemo)(() => data.map((group) => ({
		...group,
		employees: group.employees.filter((person) => {
			const matchesName = `${person.name} ${person.employeeId} ${group.groupName}`.toLowerCase().includes(employeeSearch.trim().toLowerCase());
			const duties = Object.values(person.duties || {});
			return matchesName && (calendarFilter === "all" || (calendarFilter === "pending" ? duties.some(isPendingDuty) : duties.some((duty) => duty.replacementRequired && !duty.replacementEmployee?.employeeId)));
		})
	})).filter((group) => group.employees.length), [
		data,
		employeeSearch,
		calendarFilter
	]);
	const visibleCandidates = replacementCandidates.filter((candidate) => `${candidate.name} ${candidate.employeeId} ${candidate.groupName || ""}`.toLowerCase().includes(candidateSearch.trim().toLowerCase()));
	const holidayByDate = (0, import_react.useMemo)(() => {
		const result = {};
		data.forEach((group) => (group.employees || []).forEach((person) => Object.entries(person.duties || {}).forEach(([date, duty]) => {
			if (duty?.isHoliday) result[date] = duty.holidayName || "Holiday";
		})));
		return result;
	}, [data]);
	const canManageReplacement = !publicView && Boolean(crewRole.isAdmin || crewRole.isSIC || crewRole.isDeptIC || crewRole.isLeaveAuthority || user?.role === "admin" || user?.permissions?.crew_replacement?.write || user?.permissions?.crew_leave?.write || user?.permissions?.crew_training?.write || user?.permissions?.crew_training?.approve);
	const canApproveExchangeAsDIC = !publicView && Boolean(crewRole.isAdmin || crewRole.isDeptIC || crewRole.isLeaveAuthority || crewRole.isReportingOfficer || crewRole.isHOD || user?.role === "admin" || user?.role === "hod" || user?.role === "reporting_officer" || user?.permissions?.crew_replacement?.write);
	(0, import_react.useEffect)(() => {
		if (!selectedDuty?.duty) {
			setCalendarExchangeRequest(null);
			return;
		}
		if (!(selectedDuty.duty.exchangeRequestId || selectedDuty.duty.exchangeStatus === "Pending")) {
			setCalendarExchangeRequest(null);
			return;
		}
		api.get("/replacement/duty-switch/exchange-requests", { params: { status: "Pending" } }).then((res) => {
			const list = res.data || [];
			const reqId = selectedDuty.duty.exchangeRequestId;
			const matched = list.find((item) => reqId && (String(item.id) === String(reqId) || String(item.requestId) === String(reqId)) || item.date === selectedDuty.date && (item.firstEmployee?.employeeId === selectedDuty.person.employeeId || item.secondEmployee?.employeeId === selectedDuty.person.employeeId));
			setCalendarExchangeRequest(matched || null);
		}).catch(() => setCalendarExchangeRequest(null));
	}, [selectedDuty]);
	const openLeaveWorkflow = () => {
		if (!selectedDuty) return;
		setLeaveApprovalPopup(selectedDuty);
		setSelectedDuty(null);
	};
	const openDirectApproveModal = (selection) => {
		setSelectedDuty(null);
		setDirectApproveDialog({
			open: true,
			dutySelection: selection,
			comment: "",
			replacementRequired: Boolean(selection?.duty?.replacementRequired),
			submitting: false,
			notice: null
		});
	};
	const confirmDirectApprove = async () => {
		const selection = directApproveDialog.dutySelection;
		if (!selection) return;
		if (!directApproveDialog.comment.trim()) {
			setDirectApproveDialog((prev) => ({
				...prev,
				notice: "Please enter approval remarks."
			}));
			return;
		}
		const leaveId = selection.duty?.leaveRequestId;
		if (!leaveId) {
			setDirectApproveDialog((prev) => ({
				...prev,
				notice: "Missing leave request reference ID. Open full workflow to approve."
			}));
			return;
		}
		setDirectApproveDialog((prev) => ({
			...prev,
			submitting: true,
			notice: null
		}));
		try {
			const endpoint = selection.duty?.leaveStatus === "Applied" ? "/leave/sic-forward-bulk" : "/leave/approve-bulk";
			await api.put(endpoint, {
				leaves: [{
					id: leaveId,
					replacementRequired: directApproveDialog.replacementRequired
				}],
				comment: directApproveDialog.comment.trim()
			});
			setDirectApproveDialog({
				open: false,
				dutySelection: null,
				comment: "",
				replacementRequired: false,
				submitting: false,
				notice: null
			});
			setCalendarNotice("Leave approved successfully.");
			await load();
			window.dispatchEvent(new Event("crew-workflows-changed"));
		} catch (err) {
			try {
				await api.put("/leave/approve-bulk", {
					leaves: [{
						id: leaveId,
						replacementRequired: directApproveDialog.replacementRequired
					}],
					comment: directApproveDialog.comment.trim()
				});
				setDirectApproveDialog({
					open: false,
					dutySelection: null,
					comment: "",
					replacementRequired: false,
					submitting: false,
					notice: null
				});
				setCalendarNotice("Leave approved successfully.");
				await load();
				window.dispatchEvent(new Event("crew-workflows-changed"));
			} catch (fallbackErr) {
				setDirectApproveDialog((prev) => ({
					...prev,
					submitting: false,
					notice: fallbackErr.response?.data?.detail || err.response?.data?.detail || "Approval could not be completed."
				}));
			}
		}
	};
	const openReplacementWorkflow = () => {
		if (!selectedDuty) return;
		openReplacementCandidates(selectedDuty);
	};
	const openTrainingWorkflow = () => {
		if (!selectedDuty) return;
		if (selectedDuty.duty.trainingAdjacentOffRequestId || selectedDuty.duty.trainingNominationId) {
			setTrainingApprovalPopup(selectedDuty);
			setSelectedDuty(null);
			return;
		}
		navigate(`/crew/training?section=pending&date=${selectedDuty.date}&employeeId=${encodeURIComponent(selectedDuty.person.employeeId)}`);
	};
	const openReplacementCandidates = (0, import_react.useCallback)(async (selection) => {
		setSelectedRow(selection.person.employeeId);
		setSelectedColumn(selection.date);
		setSelectedDuty(null);
		setReplacementPopup({
			...selection,
			source: null
		});
		setReplacementCandidates([]);
		setCandidateSearch("");
		setReplacementError("");
		setReplacementLoading(true);
		try {
			const trainingNominationId = String(selection.duty.trainingAdjacentOffRequestId || selection.duty.trainingNominationId || "").trim();
			if (selection.duty.trainingName || selection.duty.trainingAdjacentOffStatus) {
				if (!trainingNominationId) {
					setReplacementError("This approved training entry is missing its nomination reference. Refresh the calendar or open Training Management to review it.");
					return;
				}
				const candidates = ((await crewApi.trainingReplacementCandidates(trainingNominationId))?.candidates || []).map((candidate, index) => ({
					...candidate,
					serialNo: index + 1,
					assignedDuty: candidate.dutySummary,
					source: candidate.source,
					eligibility: candidate.hasConflict ? "Leave/training conflict recorded" : "Available for the training period",
					requiredDuty: selection.duty.trainingOriginalDuty || "Training coverage"
				}));
				setReplacementCandidateFilter("all");
				setReplacementPopup((current) => current ? {
					...current,
					source: {
						kind: "training",
						id: trainingNominationId
					}
				} : current);
				setReplacementCandidates(candidates);
				return;
			}
			const sportsApplicationId = String(selection.duty.sportsAdjacentOffRequestId || selection.duty.sportsApplicationId || "").trim();
			if (selection.duty.sportsName || selection.duty.sportsAdjacentOffStatus) {
				if (!sportsApplicationId) {
					setReplacementError("This approved sports entry is missing its application reference. Refresh the calendar or open Sports Management to review it.");
					return;
				}
				const candidates = ((await crewApi.sportsReplacementCandidates(sportsApplicationId))?.candidates || []).map((candidate, index) => ({
					...candidate,
					serialNo: index + 1,
					assignedDuty: candidate.dutySummary,
					eligibility: candidate.hasConflict ? "Leave/training/sports conflict recorded" : "Available for the sports period",
					requiredDuty: selection.duty.sportsOriginalDuty || "Sports coverage"
				}));
				setReplacementCandidateFilter("all");
				setReplacementPopup((current) => current ? {
					...current,
					source: {
						kind: "sports",
						id: sportsApplicationId
					}
				} : current);
				setReplacementCandidates(candidates);
				return;
			}
			const leaveRequestId = String(selection.duty.leaveRequestId || "").trim();
			let leave = leaveRequestId ? {
				id: leaveRequestId,
				date: selection.date,
				employeeId: selection.person.employeeId,
				name: selection.person.name,
				groupName: selection.groupName,
				assignedDuty: selection.duty.shift,
				isSIC: Boolean(selection.person.IsSIC)
			} : null;
			if (!leave) leave = (await crewApi.pendingReplacements()).find((item) => item.date === selection.date && String(item.employeeId || "") === String(selection.person.employeeId || ""));
			if (!leave) {
				setReplacementError("This replacement request is not available in your current approval scope. Open Replacement Management to review it.");
				return;
			}
			const defaultFilter = leave.isSIC ? "sic" : "shift_engineer";
			setReplacementCandidateFilter(defaultFilter);
			const candidates = await crewApi.replacementCandidates(leave.id, defaultFilter);
			setReplacementPopup((current) => current ? {
				...current,
				source: {
					kind: "leave",
					id: leave.id
				},
				leave
			} : current);
			setReplacementCandidates(candidates || []);
		} catch (requestError) {
			setReplacementError(requestError.response?.data?.detail || "Replacement candidates could not be loaded.");
		} finally {
			setReplacementLoading(false);
		}
	}, []);
	const changeReplacementCandidateFilter = async (value) => {
		setReplacementCandidateFilter(value);
		if (replacementPopup?.source?.kind === "training") return;
		if (!replacementPopup?.leave?.id) return;
		setReplacementLoading(true);
		setReplacementError("");
		try {
			const candidates = await crewApi.replacementCandidates(replacementPopup.leave.id, value);
			setReplacementCandidates(candidates || []);
		} catch (requestError) {
			setReplacementError(requestError.response?.data?.detail || "Replacement candidates could not be loaded.");
		} finally {
			setReplacementLoading(false);
		}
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
			const rows = await crewApi.replacementHistory(candidate.employeeId);
			setCandidateHistory((current) => ({
				...current,
				rows: rows || [],
				loading: false
			}));
		} catch (requestError) {
			setCandidateHistory((current) => ({
				...current,
				loading: false,
				error: requestError.response?.data?.detail || "Replacement-duty history could not be loaded."
			}));
		}
	};
	const assignCandidate = async (candidate) => {
		if (!replacementPopup?.source?.id) return;
		setAssigningCandidate(candidate.employeeId);
		setReplacementError("");
		try {
			const payload = {
				replacementEmployeeId: candidate.employeeId,
				mode: "normal",
				halfDuty: false,
				reason: "Assigned from the duty calendar"
			};
			if (replacementPopup.source.kind === "training") await crewApi.assignTrainingReplacement(replacementPopup.source.id, payload);
			else if (replacementPopup.source.kind === "sports") await crewApi.assignSportsReplacement(replacementPopup.source.id, payload);
			else await crewApi.assignReplacement(replacementPopup.source.id, payload);
			setReplacementPopup(null);
			setCalendarNotice(`Replacement assigned to ${candidate.name || candidate.employeeId}.`);
			await load();
		} catch (requestError) {
			setReplacementError(requestError.response?.data?.detail || "Replacement could not be assigned.");
		} finally {
			setAssigningCandidate("");
		}
	};
	const openExchangeFromReplacement = () => {
		if (!replacementPopup) return;
		setReassignmentContext({
			mode: "exchange",
			date: replacementPopup.date,
			employeeId: ""
		});
		setReplacementPopup(null);
		setExchangeOpen(true);
	};
	const handleSelectRow = (0, import_react.useCallback)((employeeId) => {
		setSelectedRow(employeeId);
	}, []);
	const handleSelectDuty = (0, import_react.useCallback)((selection) => {
		if (applicationMode) {
			setApplicationNotice("");
			setApplicationSelections((current) => {
				const key = `${selection.person.employeeId}:${selection.date}`;
				if (current.some((item) => `${item.person.employeeId}:${item.date}` === key)) return current.filter((item) => `${item.person.employeeId}:${item.date}` !== key);
				if (current.some((item) => item.person.employeeId !== selection.person.employeeId)) {
					setApplicationNotice("One application can contain dates for one employee. Selection restarted for the newly selected employee.");
					return [selection];
				}
				return [...current, selection].sort((a, b) => a.date.localeCompare(b.date));
			});
			return;
		}
		setSelectedRow(selection.person.employeeId);
		setSelectedColumn(selection.date);
		if (selection.duty.trainingAdjacentOffRequestId) {
			setTrainingApprovalPopup(selection);
			return;
		}
		if (selection.duty.leaveStatus && String(selection.duty.leaveStatus).toLowerCase() !== "approved") {
			setLeaveApprovalPopup(selection);
			return;
		}
		if (["Pending Approval", "Nominated"].includes(selection.duty.trainingStatus)) {
			setTrainingApprovalPopup(selection);
			return;
		}
		if (canManageReplacement && selection.duty.replacementRequired && !selection.duty.replacementEmployee?.name) {
			openReplacementCandidates(selection);
			return;
		}
		if (selection.duty.trainingNominationId) {
			setTrainingApprovalPopup(selection);
			return;
		}
		if (selection.duty.leaveStatus) {
			setLeaveApprovalPopup(selection);
			return;
		}
		if (!selection.duty.sportsName && !selection.duty.replacementFor && !selection.duty.vacatedDuty && !selection.duty.isActingSIC) {
			setApplicationSelections([selection]);
			setApplicationEmployee(selection.person);
			setApplicationFrom(selection.date);
			setApplicationTo(selection.date);
			setApplicationActivity("leave");
			setApplicationDialogOpen(true);
			return;
		}
		setSelectedDuty(selection);
	}, [
		applicationMode,
		canManageReplacement,
		openReplacementCandidates
	]);
	const applicationKeys = (0, import_react.useMemo)(() => new Set(applicationSelections.map((item) => `${item.person.employeeId}:${item.date}`)), [applicationSelections]);
	const selectedApplicationDates = applicationSelections.map((item) => item.date);
	const selectedApplicationEmployee = applicationSelections[0]?.person;
	const popupApplicationEmployee = selectedApplicationEmployee || applicationEmployee;
	const typedApplicationDates = (0, import_react.useMemo)(() => {
		const output = [];
		if (!applicationFrom || !applicationTo || applicationFrom > applicationTo) return output;
		let current = applicationFrom;
		let guard = 0;
		while (current <= applicationTo && guard < 60) {
			output.push(current);
			current = addDays(current, 1);
			guard += 1;
		}
		return output;
	}, [applicationFrom, applicationTo]);
	const effectiveApplicationDates = selectedApplicationDates.length ? selectedApplicationDates : typedApplicationDates;
	const openCalendarApplication = () => {
		const firstDate = selectedApplicationDates[0] || selectedColumn || today;
		const lastDate = selectedApplicationDates[selectedApplicationDates.length - 1] || firstDate;
		setApplicationEmployee(selectedApplicationEmployee || null);
		setApplicationFrom(firstDate);
		setApplicationTo(lastDate);
		setApplicationDialogOpen(true);
	};
	const dismissCalendarApplication = () => {
		if (applicationOnly) onApplicationClose?.();
		setApplicationDialogOpen(false);
		setApplicationMode(false);
		setApplicationSelections([]);
		setApplicationEmployee(null);
		setApplicationNotice("");
	};
	const closeCalendarApplication = () => {
		dismissCalendarApplication();
		if (applicationOnly) return;
		setCalendarNotice("Request saved. The calendar has been refreshed.");
		load();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(applicationOnly ? ApplicationOnlyShell : publicView ? PublicCalendarShell : AppShell, {
		viewportLocked: !publicView,
		children: [
			!applicationOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					height: publicView ? "calc(100dvh - 16px)" : "100%",
					flex: 1,
					minHeight: 0,
					overflow: "hidden",
					display: "flex",
					flexDirection: "column",
					gap: .85
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							px: {
								xs: 1.2,
								md: 1.8
							},
							py: .85,
							borderRadius: 2.5,
							background: "linear-gradient(105deg,#081F5C 0%,#075DB8 62%,#1678D4 100%)",
							color: "#FFF",
							display: "flex",
							alignItems: "center",
							gap: 1,
							flexWrap: {
								xs: "wrap",
								xl: "nowrap"
							},
							flexShrink: 0
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								minWidth: { md: 220 },
								mr: { xl: "auto" }
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 18,
									fontWeight: 950,
									lineHeight: 1.05
								},
								children: calendarView === "events" ? "Crew Event Calendar" : calendarView === "matrix_alternate" ? "Compact Duty Matrix (Alternate Test View)" : "Daily Duty Calendar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									mt: .2,
									fontSize: 10,
									color: "rgba(255,255,255,.82)"
								},
								children: calendarView === "events" ? "Training, holidays and sports in one planning view" : calendarView === "matrix_alternate" ? "Compact 4-group shift view · SIC on top · Names only · Unified leave & replacement" : "Click a duty to apply, review approval or assign cover"
							})]
						}), !publicView && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: .35,
								alignItems: "center",
								sx: {
									p: .3,
									border: "1px solid rgba(255,255,255,.4)",
									borderRadius: 2
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										onClick: () => {
											setCalendarView("duty");
											window.history.replaceState(null, "", `${window.location.pathname}?view=duty`);
										},
										sx: {
											minHeight: 28,
											px: 1,
											color: calendarView === "duty" ? "#073B75" : "#FFF",
											background: calendarView === "duty" ? "#FFF" : "transparent",
											textTransform: "none",
											fontWeight: 900
										},
										children: "Duty view"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										onClick: () => {
											setCalendarView("events");
											window.history.replaceState(null, "", `${window.location.pathname}?view=events`);
										},
										sx: {
											minHeight: 28,
											px: 1,
											color: calendarView === "events" ? "#073B75" : "#FFF",
											background: calendarView === "events" ? "#FFF" : "transparent",
											textTransform: "none",
											fontWeight: 900
										},
										children: "Event view"
									}),
									(!user?.permissions || user?.permissions?.crew_compact_matrix?.view !== false) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										onClick: () => {
											setCalendarView("matrix_alternate");
											window.history.replaceState(null, "", `${window.location.pathname}?view=matrix_alternate`);
										},
										sx: {
											minHeight: 28,
											px: 1,
											color: calendarView === "matrix_alternate" ? "#073B75" : "#FFF",
											background: calendarView === "matrix_alternate" ? "#FFF" : "transparent",
											textTransform: "none",
											fontWeight: 900
										},
										children: "Compact Matrix View (Test)"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: .35,
								alignItems: "center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
										title: calendarView === "events" ? "Previous month" : "Previous 7 days",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
											size: "small",
											onClick: () => calendarView === "events" ? setEventMonth((value) => shiftMonth(value, -1)) : move(-7),
											sx: {
												color: "#FFF",
												border: "1px solid rgba(255,255,255,.35)"
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 17 })
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										onClick: () => calendarView === "events" ? setEventMonth(today.slice(0, 7)) : (setStartDate(addDays(today, -7)), setEndDate(addDays(today, 7))),
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { size: 15 }),
										size: "small",
										sx: {
											minHeight: 30,
											color: "#073B75",
											background: "#FFF",
											borderRadius: 2,
											textTransform: "none",
											fontWeight: 900,
											"&:hover": { background: "#F1F5F9" }
										},
										children: "Today"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
										title: calendarView === "events" ? "Next month" : "Next 7 days",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
											size: "small",
											onClick: () => calendarView === "events" ? setEventMonth((value) => shiftMonth(value, 1)) : move(7),
											sx: {
												color: "#FFF",
												border: "1px solid rgba(255,255,255,.35)"
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 17 })
										})
									})
								]
							}),
							calendarView === "events" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								"aria-label": "Event month",
								type: "month",
								value: eventMonth,
								onChange: (event) => setEventMonth(event.target.value),
								style: {
									width: 132,
									border: "1px solid rgba(255,255,255,.55)",
									borderRadius: 8,
									padding: "5px 8px",
									fontSize: 11,
									fontWeight: 750
								}
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: .55,
								alignItems: "center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										"aria-label": "Start date",
										type: "date",
										value: startDate,
										onChange: (event) => setStartDate(event.target.value),
										style: {
											width: 126,
											border: "1px solid rgba(255,255,255,.55)",
											borderRadius: 8,
											padding: "5px 8px",
											fontSize: 11,
											fontWeight: 750
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											color: "rgba(255,255,255,.8)",
											fontSize: 11
										},
										children: "to"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										"aria-label": "End date",
										type: "date",
										min: startDate,
										value: endDate,
										onChange: (event) => setEndDate(event.target.value),
										style: {
											width: 126,
											border: "1px solid rgba(255,255,255,.55)",
											borderRadius: 8,
											padding: "5px 8px",
											fontSize: 11,
											fontWeight: 750
										}
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 15 }),
								onClick: load,
								sx: {
									minHeight: 30,
									color: "#FFF",
									border: "1px solid rgba(255,255,255,.55)",
									borderRadius: 2,
									textTransform: "none",
									fontWeight: 850
								},
								children: "Refresh"
							}),
							calendarView === "matrix_alternate" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								disabled: syncingSheet,
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 15 }),
								onClick: async () => {
									setSyncingSheet(true);
									try {
										const res = await api.post("/google-sheet/sync-active-months");
										const cur = res.data?.currentMonth?.cellsUpdated ?? 0;
										const nxt = res.data?.nextMonth?.cellsUpdated ?? 0;
										alert(`Google Sheet synced! Current month: ${cur} cells, Next month: ${nxt} cells.`);
									} catch (e) {
										alert(e?.response?.data?.detail || "Google Sheet sync failed");
									} finally {
										setSyncingSheet(false);
									}
								},
								sx: {
									minHeight: 30,
									color: "#FFF",
									border: "1px solid rgba(255,255,255,.55)",
									borderRadius: 2,
									textTransform: "none",
									fontWeight: 850,
									mr: .5
								},
								children: syncingSheet ? "Syncing Sheet..." : "Sync Google Sheet"
							}),
							calendarView === "matrix_alternate" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 }),
								onClick: async () => {
									try {
										const res = await api.get("/special-events/matrix/export-excel", {
											params: {
												startDate,
												endDate
											},
											responseType: "blob"
										});
										const blob = new Blob([res.data], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
										const url = window.URL.createObjectURL(blob);
										const a = document.createElement("a");
										a.href = url;
										a.download = `Duty_Matrix_${startDate}_to_${endDate}.xlsx`;
										document.body.appendChild(a);
										a.click();
										a.remove();
										window.URL.revokeObjectURL(url);
									} catch (e) {
										console.error("Failed to download excel", e);
									}
								},
								sx: {
									minHeight: 30,
									color: "#073B75",
									background: "#FFF",
									borderRadius: 2,
									textTransform: "none",
									fontWeight: 900,
									whiteSpace: "nowrap",
									"&:hover": { background: "#F1F5F9" }
								},
								children: "Download Excel"
							}),
							calendarView === "duty" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MousePointer2, { size: 15 }),
									onClick: openCalendarApplication,
									sx: {
										minHeight: 30,
										color: applicationMode ? "#073B75" : "#FFF",
										background: applicationMode ? "#FFF" : "transparent",
										border: "1px solid rgba(255,255,255,.65)",
										borderRadius: 2,
										textTransform: "none",
										fontWeight: 900
									},
									children: applicationMode ? `Continue application${applicationSelections.length ? ` (${applicationSelections.length})` : ""}` : "Apply from calendar"
								}),
								applicationMode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									title: "Cancel application selection",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
										size: "small",
										onClick: () => {
											setApplicationMode(false);
											setApplicationSelections([]);
											setApplicationNotice("");
										},
										sx: {
											color: "#FFF",
											border: "1px solid rgba(255,255,255,.55)"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeftRight, { size: 15 }),
									onClick: () => {
										setReassignmentContext({
											mode: "exchange",
											date: selectedColumn || today,
											employeeId: ""
										});
										setExchangeOpen(true);
									},
									sx: {
										minHeight: 30,
										color: "#0755A5",
										background: "#FFF",
										borderRadius: 2,
										textTransform: "none",
										fontWeight: 900,
										whiteSpace: "nowrap",
										"&:hover": { background: "#F1F5F9" }
									},
									children: "Duty exchange / reassignment"
								})
							] })
						] })]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: "error",
						sx: {
							py: .25,
							flexShrink: 0
						},
						children: error
					}),
					calendarNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: "success",
						onClose: () => setCalendarNotice(""),
						sx: {
							py: .25,
							flexShrink: 0
						},
						children: calendarNotice
					}),
					applicationNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: "info",
						sx: {
							py: 0,
							flexShrink: 0
						},
						children: applicationNotice
					}),
					calendarView === "events" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCalendar, {
						dates: eventDates,
						month: eventMonth,
						events,
						loading,
						onAddHoliday: () => navigate("/crew/training?section=holiday"),
						onOpenTraining: () => navigate("/crew/training?section=training"),
						onOpenSports: () => navigate("/crew/sports?section=events")
					}) : calendarView === "matrix_alternate" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							flex: 1,
							minHeight: 0,
							width: "100%",
							overflow: "hidden",
							display: "flex",
							flexDirection: "column"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpecialRosterMatrix, {
							initialStartDate: startDate,
							initialEndDate: endDate
						}, `matrix-${startDate}-${endDate}`)
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						!publicView && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1,
							alignItems: "center",
							flexWrap: "wrap",
							useFlexGap: true,
							sx: { flexShrink: 0 },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									size: "small",
									label: "Find employee or group",
									value: employeeSearch,
									onChange: (event) => setEmployeeSearch(event.target.value),
									sx: { minWidth: 220 }
								}),
								[
									["all", "All duties"],
									["pending", "Pending approval"],
									["coverage", "Replacement needed"]
								].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: calendarFilter === value ? "contained" : "outlined",
									onClick: () => setCalendarFilter(value),
									sx: { textTransform: "none" },
									children: label
								}, value)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => {
										setApplicationActivity("training");
										openCalendarApplication();
									},
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 16 }),
									children: "Apply training"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => {
										setApplicationMode(true);
										setApplicationSelections([]);
										setApplicationNotice("Select dates for one employee, then click Continue application.");
									},
									children: "Select several dates"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								px: 1,
								py: .35,
								display: "flex",
								alignItems: "center",
								gap: 1.05,
								flexWrap: "wrap",
								border: "1px solid #CBD5E1",
								borderRadius: 2,
								background: "#FFFFFF",
								flexShrink: 0
							},
							children: [
								[
									[
										"Morning",
										"#DCFCE7",
										"#86EFAC"
									],
									[
										"Evening",
										"#FEF3C7",
										"#FCD34D"
									],
									[
										"Night",
										"#DBEAFE",
										"#93C5FD"
									],
									[
										"OFF",
										"#E5E7EB",
										"#9CA3AF"
									]
								].map(([label, background, border]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: .45,
									alignItems: "center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
										width: 18,
										height: 14,
										borderRadius: .7,
										background,
										border: `1px solid ${border}`
									} }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											color: "#475569",
											fontSize: 10,
											fontWeight: 800
										},
										children: label
									})]
								}, label)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: .4,
									alignItems: "center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											width: 24,
											height: 18,
											borderRadius: .7,
											display: "grid",
											placeItems: "center",
											background: "#FFEDD5",
											border: "1px solid #FB923C"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
											width: 9,
											height: 9,
											borderRadius: "50%",
											background: "#FB923C",
											border: "1px solid #C2410C"
										} })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											color: "#475569",
											fontSize: 10,
											fontWeight: 800
										},
										children: "Pending leave"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: .4,
									alignItems: "center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											width: 24,
											height: 18,
											borderRadius: .7,
											display: "grid",
											placeItems: "center",
											background: "#FEE2E2",
											border: "1px solid #F87171"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, {
											size: 12,
											color: "#15803D",
											strokeWidth: 3
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											color: "#475569",
											fontSize: 10,
											fontWeight: 800
										},
										children: "Approved leave"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: .4,
									alignItems: "center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											width: 18,
											height: 18,
											borderRadius: .7,
											display: "grid",
											placeItems: "center",
											background: "#F59E0B",
											color: "#FFF",
											fontSize: 9,
											fontWeight: 950,
											animation: "calendarReplacementPulse 1s ease-in-out infinite",
											"@keyframes calendarReplacementPulse": { "50%": {
												opacity: .35,
												transform: "scale(.86)"
											} }
										},
										children: "R"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											color: "#475569",
											fontSize: 10,
											fontWeight: 800
										},
										children: "Replacement required"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: .4,
									alignItems: "center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											width: 18,
											height: 18,
											borderRadius: .7,
											display: "grid",
											placeItems: "center",
											background: "#2563EB",
											color: "#FFF",
											fontSize: 9,
											fontWeight: 950
										},
										children: "R"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											color: "#475569",
											fontSize: 10,
											fontWeight: 800
										},
										children: "Replacement assigned"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									spacing: .4,
									alignItems: "center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											width: 18,
											height: 18,
											borderRadius: "50%",
											display: "grid",
											placeItems: "center",
											background: "#9333EA",
											color: "#FFF",
											fontSize: 9,
											fontWeight: 950
										},
										children: "H"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											color: "#475569",
											fontSize: 10,
											fontWeight: 800
										},
										children: "Holiday (shift duty continues)"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
							elevation: 0,
							sx: {
								overflow: "hidden",
								flex: 1,
								minHeight: 0,
								display: "flex",
								flexDirection: "column",
								borderRadius: 2.5,
								border: "1px solid #CBD5E1",
								boxShadow: "0 4px 18px rgba(15, 23, 42, 0.05)",
								background: "#FFFFFF"
							},
							children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									minHeight: 360,
									display: "grid",
									placeItems: "center"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { sx: { color: "#03624C" } })
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									position: "relative",
									flex: 1,
									minHeight: 0,
									width: "100%",
									height: "100%",
									overflow: "auto",
									overscrollBehavior: "contain",
									"&::-webkit-scrollbar": {
										width: 10,
										height: 10
									},
									"&::-webkit-scrollbar-thumb": {
										background: "#94A3B8",
										borderRadius: 5
									},
									"&::-webkit-scrollbar-track": { background: "#F1F5F9" }
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									stickyHeader: true,
									size: "small",
									sx: {
										borderCollapse: "separate",
										borderSpacing: 0
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											position: "sticky !important",
											top: 0,
											left: 0,
											zIndex: 8,
											minWidth: 210,
											py: .65,
											background: "#F8FAFC",
											fontWeight: 900,
											color: "#334155",
											borderRight: "1px solid #E2E8F0"
										},
										children: "Name / designation"
									}), dates.map((date) => {
										const holidayName = holidayByDate[date];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
											title: holidayName || void 0,
											align: "center",
											onClick: () => setSelectedColumn(date),
											sx: {
												position: "sticky !important",
												top: 0,
												zIndex: 7,
												minWidth: 96,
												py: .5,
												cursor: "pointer",
												fontWeight: 900,
												color: holidayName ? "#6B21A8" : date === today ? "#03624C" : "#334155",
												background: holidayName ? "#F3E8FF" : selectedColumn === date ? "#D1FAE5" : date === today ? "#ECFDF5" : "#F8FAFC",
												borderBottom: holidayName ? "3px solid #A855F7" : date === today ? "3px solid #00A86B" : void 0
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { children: displayDate(date) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												variant: "caption",
												sx: {
													fontWeight: 800,
													color: holidayName ? "#7E22CE" : "#94A3B8"
												},
												children: [weekday(date), holidayName ? " · Holiday" : ""]
											})]
										}, date);
									})] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [!activeGroups.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										colSpan: dates.length + 1,
										align: "center",
										sx: {
											py: 8,
											color: "#64748B",
											fontWeight: 700
										},
										children: data.length ? "No duties match this filter. Choose All duties or clear the search." : "No calendar roster has been published yet."
									}) }), activeGroups.map((group) => [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										colSpan: dates.length + 1,
										sx: {
											py: .55,
											background: "linear-gradient(90deg,#E8F5F1,#F8FAFC)",
											color: "#03624C",
											fontWeight: 900,
											letterSpacing: ".03em"
										},
										children: group.groupName
									}) }, `${group.groupName}-header`), ...group.employees.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmployeeRow, {
										person,
										groupName: group.groupName,
										active: selectedRow === person.employeeId,
										dates,
										selectedColumn,
										onSelectRow: handleSelectRow,
										onSelectDuty: handleSelectDuty,
										onTrainingDrop: setTrainingApprovalPopup,
										applicationMode,
										applicationKeys,
										readOnly: publicView,
										currentEmployeeId,
										halfDutyByDate,
										onOpenHalfDuty: setHalfDutyModalItem
									}, `${group.groupName}-${person.employeeId}`))])] })]
								})
							})
						})
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: applicationDialogOpen,
				onClose: dismissCalendarApplication,
				fullWidth: true,
				maxWidth: "xl",
				PaperProps: { sx: {
					maxHeight: "92dvh",
					borderRadius: 3
				} },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: {
							px: {
								xs: 1.5,
								md: 2.5
							},
							py: 1.4,
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							gap: 1,
							borderBottom: "1px solid #E2E8F0"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#0F172A",
								fontSize: 19,
								fontWeight: 950
							},
							children: "New crew application"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								mt: .15,
								color: "#64748B",
								fontSize: 10.8
							},
							children: "Complete the selected activity without leaving the duty calendar."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							onClick: dismissCalendarApplication,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 19 })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						sx: {
							p: {
								xs: 1.2,
								md: 2
							},
							background: "#F8FAFC"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									mb: 1.5,
									p: .7,
									display: "grid",
									gridTemplateColumns: {
										xs: "1fr 1fr",
										md: "repeat(4, minmax(0, 1fr))"
									},
									gap: .7,
									border: "1px solid #D9E4F0",
									borderRadius: 2.5,
									background: "#FFF"
								},
								children: [
									[
										"leave",
										"Leave / Station Leave",
										Umbrella,
										"#0057B7"
									],
									[
										"training",
										"Training",
										GraduationCap,
										"#6D28D9"
									],
									[
										"sports",
										"Sports",
										Medal,
										"#047857"
									],
									[
										"exchange",
										"Duty Exchange",
										ArrowLeftRight,
										"#B45309"
									]
								].map(([key, label, Icon, color]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 16 }),
									onClick: () => setApplicationActivity(key),
									sx: {
										minHeight: 42,
										color: applicationActivity === key ? "#FFF" : color,
										background: applicationActivity === key ? color : `${color}0D`,
										border: `1px solid ${applicationActivity === key ? color : `${color}35`}`,
										textTransform: "none",
										fontWeight: 900,
										"&:hover": { background: applicationActivity === key ? color : `${color}18` }
									},
									children: label
								}, key))
							}),
							popupApplicationEmployee && selectedApplicationDates.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
								severity: "info",
								sx: {
									mb: 1.2,
									py: .25
								},
								children: [
									popupApplicationEmployee.name || popupApplicationEmployee.employeeId,
									" · ",
									selectedApplicationDates.length,
									" selected date(s): ",
									displayFullDate(selectedApplicationDates[0]),
									selectedApplicationDates.length > 1 ? ` to ${displayFullDate(selectedApplicationDates[selectedApplicationDates.length - 1])}` : ""
								]
							}),
							applicationActivity !== "training" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
								variant: "outlined",
								sx: {
									mb: 1.3,
									p: 1.25,
									borderColor: "#C9D9EA",
									borderRadius: 2.2,
									background: "#FFF"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: {
										xs: "column",
										sm: "row"
									},
									spacing: 1,
									alignItems: { sm: "center" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												minWidth: 190,
												mr: { sm: "auto" }
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													color: "#0F172A",
													fontSize: 12.5,
													fontWeight: 900
												},
												children: "Application dates"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													color: "#64748B",
													fontSize: 10.3
												},
												children: selectedApplicationDates.length ? "Dates selected from the duty calendar. Editing below switches to a continuous popup range." : "Enter a continuous date range in this popup."
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											size: "small",
											type: "date",
											label: "From",
											value: applicationFrom,
											onChange: (event) => {
												setApplicationSelections([]);
												setApplicationFrom(event.target.value);
												if (!applicationTo || event.target.value > applicationTo) setApplicationTo(event.target.value);
											},
											InputLabelProps: { shrink: true },
											sx: { minWidth: 155 }
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											size: "small",
											type: "date",
											label: "To",
											value: applicationTo,
											inputProps: { min: applicationFrom },
											onChange: (event) => {
												setApplicationSelections([]);
												setApplicationTo(event.target.value);
											},
											InputLabelProps: { shrink: true },
											sx: { minWidth: 155 }
										})
									]
								})
							}),
							applicationActivity === "leave" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveManagement, {
								embeddedApplication: true,
								initialEmployeeId: popupApplicationEmployee?.employeeId || "",
								initialApplicationDates: effectiveApplicationDates,
								onApplicationChanged: closeCalendarApplication
							}, `leave-${popupApplicationEmployee?.employeeId || "self"}-${effectiveApplicationDates.join("-")}`),
							applicationActivity === "training" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrainingHolidayMaster, {
								embeddedRequest: true,
								initialEmployeeId: popupApplicationEmployee?.employeeId || "",
								initialEmployeeName: popupApplicationEmployee?.name || "",
								onRequestSubmitted: closeCalendarApplication
							}, `training-${popupApplicationEmployee?.employeeId || "self"}`),
							applicationActivity === "sports" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SportsManagement, {
								embedded: true,
								initialDates: effectiveApplicationDates,
								onSubmitted: closeCalendarApplication
							}, `sports-${effectiveApplicationDates.join("-")}`),
							applicationActivity === "exchange" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DutyReassignmentPanel, {
								initialMode: "exchange",
								initialDate: effectiveApplicationDates[0] || selectedColumn || today,
								initialEmployeeId: popupApplicationEmployee?.employeeId || "",
								onChanged: closeCalendarApplication
							}, `exchange-${popupApplicationEmployee?.employeeId || "employee"}-${effectiveApplicationDates[0] || selectedColumn || today}`)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
						sx: {
							px: 2,
							py: 1,
							borderTop: "1px solid #E2E8F0",
							justifyContent: "space-between"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: .7,
							children: [!applicationOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => {
									setApplicationDialogOpen(false);
									setApplicationMode(true);
									setApplicationNotice("Select one or more duty cells for one employee, then click Continue application.");
								},
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MousePointer2, { size: 14 }),
								sx: {
									textTransform: "none",
									fontWeight: 850
								},
								children: "Pick dates on calendar"
							}), !!applicationSelections.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								color: "inherit",
								onClick: () => setApplicationSelections([]),
								sx: {
									textTransform: "none",
									fontWeight: 800
								},
								children: "Clear dates"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: dismissCalendarApplication,
							sx: {
								textTransform: "none",
								fontWeight: 850
							},
							children: "Close"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(selectedDuty),
				onClose: () => setSelectedDuty(null),
				fullWidth: true,
				maxWidth: "xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						color: "#0F172A",
						fontWeight: 900
					},
					children: ["Duty details", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						onClick: () => setSelectedDuty(null),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 19 })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					sx: { p: 2.5 },
					children: selectedDuty && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 1.5,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 18,
									fontWeight: 900,
									color: "#0F172A"
								},
								children: selectedDuty.person.name || selectedDuty.person.employeeId
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									color: "#64748B",
									fontWeight: 700
								},
								children: [
									selectedDuty.person.designation || "—",
									" · ",
									selectedDuty.person.employeeId
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: 1,
								flexWrap: "wrap",
								useFlexGap: true,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										label: displayDate(selectedDuty.date),
										sx: { fontWeight: 800 }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										label: selectedDuty.groupName,
										sx: { fontWeight: 800 }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										label: selectedDuty.duty.shift || "No duty",
										sx: {
											fontWeight: 900,
											color: "#0057B7",
											background: "#E8F1FF"
										}
									}),
									selectedDuty.duty.isHoliday && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										label: `Holiday · ${selectedDuty.duty.holidayName || "Holiday"}`,
										sx: {
											fontWeight: 900,
											color: "#6B21A8",
											background: "#F3E8FF",
											border: "1px solid #A855F7"
										}
									})
								]
							}),
							selectedDuty.duty.leaveStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
								severity: "info",
								children: [
									leaveLabel(selectedDuty.duty),
									" · ",
									selectedDuty.duty.leaveStatus
								]
							}),
							selectedDuty.duty.trainingAdjacentOffStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
								severity: selectedDuty.duty.trainingAdjacentOffStatus === "Approved" ? "success" : "warning",
								children: [
									selectedDuty.duty.trainingAdjacentOffPosition || "Adjacent OFF",
									" request for ",
									selectedDuty.duty.trainingAdjacentOffName || "training",
									" · ",
									selectedDuty.duty.trainingAdjacentOffStatus,
									selectedDuty.duty.trainingAdjacentOffCurrentApproverName ? ` · awaiting ${selectedDuty.duty.trainingAdjacentOffCurrentApproverName} (${selectedDuty.duty.trainingAdjacentOffCurrentApproverLevel || "approver"})` : ""
								]
							}),
							selectedDuty.duty.sportsAdjacentOffStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
								severity: selectedDuty.duty.sportsAdjacentOffStatus === "Approved" ? "success" : "warning",
								children: [
									selectedDuty.duty.sportsAdjacentOffPosition || "Sports Travel OFF",
									" request for ",
									selectedDuty.duty.sportsAdjacentOffName || "sports",
									" · ",
									selectedDuty.duty.sportsAdjacentOffStatus,
									selectedDuty.duty.sportsAdjacentOffCurrentApproverName ? ` · awaiting ${selectedDuty.duty.sportsAdjacentOffCurrentApproverName} (${selectedDuty.duty.sportsAdjacentOffCurrentApproverLevel || "approver"})` : ""
								]
							}),
							selectedDuty.duty.vacatedDuty && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
								severity: "warning",
								action: canManageReplacement && !selectedDuty.duty.replacementEmployee?.name ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									color: "warning",
									size: "small",
									onClick: () => {
										setReassignmentContext({
											mode: "vacancy",
											date: selectedDuty.date,
											employeeId: selectedDuty.person.employeeId
										});
										setSelectedDuty(null);
										setExchangeOpen(true);
									},
									sx: {
										fontWeight: 900,
										whiteSpace: "nowrap"
									},
									children: "Fill vacancy"
								}) : void 0,
								children: [
									"Vacant ",
									selectedDuty.duty.vacatedDuty,
									" duty",
									selectedDuty.duty.vacancyReason ? ` · ${selectedDuty.duty.vacancyReason}` : ""
								]
							}),
							(calendarExchangeRequest || selectedDuty.duty.exchangeRequestId || selectedDuty.duty.exchangeStatus === "Pending") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								variant: "outlined",
								sx: {
									p: 1.5,
									borderColor: "#FCD34D",
									background: "#FFFBEB",
									borderRadius: 2
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									justifyContent: "space-between",
									alignItems: "center",
									sx: { mb: 1 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 12,
											fontWeight: 950,
											color: "#92400E",
											textTransform: "uppercase"
										},
										children: "⇄ Duty Exchange Pending"
									}), calendarExchangeRequest?.stage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										color: calendarExchangeRequest.stage === "dic" ? "warning" : "info",
										label: calendarExchangeRequest.stage === "other_employee" ? "Colleague Approval" : calendarExchangeRequest.stage === "sic" ? "SIC Approval" : "Final DIC / RO Approval",
										sx: {
											height: 20,
											fontSize: 10,
											fontWeight: 900
										}
									})]
								}), calendarExchangeRequest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											fontSize: 12,
											fontWeight: 800,
											color: "#1E293B",
											mb: .5
										},
										children: [
											"Between ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: calendarExchangeRequest.firstEmployee?.name || calendarExchangeRequest.firstEmployee?.employeeId }),
											" (",
											calendarExchangeRequest.firstEmployee?.assignedDuty || "-",
											") and ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: calendarExchangeRequest.secondEmployee?.name || calendarExchangeRequest.secondEmployee?.employeeId }),
											" (",
											calendarExchangeRequest.secondEmployee?.assignedDuty || "-",
											")"
										]
									}),
									calendarExchangeRequest.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											fontSize: 11,
											color: "#64748B",
											mb: 1
										},
										children: ["Reason: ", calendarExchangeRequest.reason]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											p: 1,
											borderRadius: 1.5,
											bgcolor: "#FFFFFF",
											border: "1px solid #E2E8F0",
											mb: 1
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 10.5,
												fontWeight: 900,
												color: "#475569",
												textTransform: "uppercase",
												mb: .6
											},
											children: "Approval Sections Breakdown"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											spacing: .5,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
													sx: {
														display: "flex",
														justifyContent: "space-between",
														alignItems: "center",
														fontSize: 11
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"1. Colleague (",
														calendarExchangeRequest.secondEmployee?.name || "Other Employee",
														"):"
													] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
														size: "small",
														label: calendarExchangeRequest.stage === "other_employee" ? "Pending" : "Approved",
														color: calendarExchangeRequest.stage === "other_employee" ? "warning" : "success",
														sx: {
															height: 18,
															fontSize: 9.5,
															fontWeight: 800
														}
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
													sx: {
														display: "flex",
														justifyContent: "space-between",
														alignItems: "center",
														fontSize: 11
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "2. Shift In-Charge (SIC):" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
														size: "small",
														label: calendarExchangeRequest.stage === "sic" ? "Pending" : calendarExchangeRequest.stage === "dic" || calendarExchangeRequest.stage === "complete" ? "Approved" : "Awaiting Colleague",
														color: calendarExchangeRequest.stage === "sic" ? "warning" : calendarExchangeRequest.stage === "dic" || calendarExchangeRequest.stage === "complete" ? "success" : "default",
														sx: {
															height: 18,
															fontSize: 9.5,
															fontWeight: 800
														}
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
													sx: {
														display: "flex",
														justifyContent: "space-between",
														alignItems: "center",
														fontSize: 11
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "3. DIC / Reporting Officer:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
														size: "small",
														label: calendarExchangeRequest.stage === "dic" ? "Pending Approval" : calendarExchangeRequest.stage === "complete" ? "Approved" : "Awaiting Stages",
														color: calendarExchangeRequest.stage === "dic" ? "warning" : calendarExchangeRequest.stage === "complete" ? "success" : "default",
														sx: {
															height: 18,
															fontSize: 9.5,
															fontWeight: 800
														}
													})]
												})
											]
										})]
									}),
									(canApproveExchangeAsDIC || calendarExchangeRequest.canAct) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										spacing: 1,
										sx: { mt: 1 },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: "contained",
											color: "success",
											disabled: exchangeActionLoading,
											onClick: async () => {
												setExchangeActionLoading(true);
												try {
													await api.put(`/replacement/duty-switch/exchange-requests/${calendarExchangeRequest.id}/decision`, {
														decision: "approve",
														comment: "Approved by DIC/Reporting Officer from Calendar"
													});
													setCalendarNotice("Duty exchange approved and applied successfully.");
													setSelectedDuty(null);
													setCalendarExchangeRequest(null);
													load({ quiet: true });
												} catch (err) {
													setError(err.response?.data?.detail || "Failed to approve duty exchange");
												} finally {
													setExchangeActionLoading(false);
												}
											},
											sx: {
												textTransform: "none",
												fontWeight: 900
											},
											children: "Approve Exchange (as DIC / RO)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: "outlined",
											color: "error",
											disabled: exchangeActionLoading,
											onClick: async () => {
												const comment = window.prompt("Enter rejection reason:");
												if (!comment?.trim()) return;
												setExchangeActionLoading(true);
												try {
													await api.put(`/replacement/duty-switch/exchange-requests/${calendarExchangeRequest.id}/decision`, {
														decision: "reject",
														comment: comment.trim()
													});
													setCalendarNotice("Duty exchange rejected.");
													setSelectedDuty(null);
													setCalendarExchangeRequest(null);
													load({ quiet: true });
												} catch (err) {
													setError(err.response?.data?.detail || "Failed to reject duty exchange");
												} finally {
													setExchangeActionLoading(false);
												}
											},
											sx: {
												textTransform: "none",
												fontWeight: 900
											},
											children: "Reject"
										})]
									})
								] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										display: "flex",
										alignItems: "center",
										justifyContent: "space-between"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 11.5,
											color: "#64748B"
										},
										children: "Exchange request is pending approval."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										onClick: () => {
											setReassignmentContext({
												mode: "exchange",
												date: selectedDuty.date,
												employeeId: selectedDuty.person.employeeId
											});
											setSelectedDuty(null);
											setExchangeOpen(true);
										},
										sx: {
											fontWeight: 900,
											fontSize: 11,
											textTransform: "none"
										},
										children: "Open Exchange Review"
									})]
								})]
							}),
							(selectedDuty.duty.leaveStatus || selectedDuty.duty.trainingName || selectedDuty.duty.trainingAdjacentOffStatus || selectedDuty.duty.sportsName) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								spacing: 1,
								flexWrap: "wrap",
								useFlexGap: true,
								children: [
									selectedDuty.duty.leaveStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [String(selectedDuty.duty.leaveStatus).toLowerCase() !== "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "contained",
										color: "success",
										startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 14 }),
										onClick: () => openDirectApproveModal(selectedDuty),
										sx: {
											textTransform: "none",
											fontWeight: 900
										},
										children: "Approve leave"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "contained",
										onClick: openLeaveWorkflow,
										sx: {
											textTransform: "none",
											fontWeight: 900,
											background: "#0057B7"
										},
										children: "Track / manage leave"
									})] }),
									(selectedDuty.duty.trainingName || selectedDuty.duty.trainingAdjacentOffStatus) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "contained",
										onClick: openTrainingWorkflow,
										sx: {
											textTransform: "none",
											fontWeight: 900,
											background: "#6A1B9A"
										},
										children: selectedDuty.duty.trainingAdjacentOffStatus ? "Review OFF approval" : "Manage training"
									}),
									selectedDuty.duty.sportsName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "contained",
										onClick: () => navigate("/crew/sports?section=approval"),
										sx: {
											textTransform: "none",
											fontWeight: 900,
											background: "#047857"
										},
										children: "Open sports approval"
									}),
									canManageReplacement && String(selectedDuty.duty.leaveStatus || "").toLowerCase() === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "outlined",
										onClick: openReplacementWorkflow,
										sx: {
											textTransform: "none",
											fontWeight: 900,
											borderColor: "#D97706",
											color: "#B45309",
											...selectedDuty.duty.replacementRequired && !selectedDuty.duty.replacementEmployee?.name ? { animation: "calendarReplacementPulse 1s ease-in-out infinite" } : {}
										},
										children: "Assign replacement"
									}),
									canManageReplacement && (selectedDuty.duty.trainingName || selectedDuty.duty.trainingAdjacentOffStatus === "Approved") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "outlined",
										onClick: openReplacementWorkflow,
										sx: {
											textTransform: "none",
											fontWeight: 900,
											borderColor: "#D97706",
											color: "#B45309",
											...selectedDuty.duty.replacementRequired && !selectedDuty.duty.replacementEmployee?.name ? { animation: "calendarReplacementPulse 1s ease-in-out infinite" } : {}
										},
										children: "Assign replacement"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "outlined",
										onClick: async () => {
											const trainId = selectedDuty.duty.trainingAdjacentOffRequestId || selectedDuty.duty.trainingNominationId;
											if (!trainId) return;
											const nextReq = !selectedDuty.duty.replacementRequired;
											try {
												await crewApi.setTrainingReplacementRequired(trainId, {
													date: selectedDuty.date,
													replacementRequired: nextReq
												});
												setCalendarNotice(`Training / Travel OFF replacement requirement set to ${nextReq ? "Required" : "Not Required"}.`);
												await load();
											} catch (err) {
												setCalendarNotice("Could not update training replacement requirement.");
											}
										},
										sx: {
											textTransform: "none",
											fontWeight: 850,
											fontSize: 11
										},
										children: selectedDuty.duty.replacementRequired ? "Mark No Replacement" : "Mark Replacement Required"
									})] }),
									canManageReplacement && (selectedDuty.duty.sportsName || selectedDuty.duty.sportsAdjacentOffStatus === "Approved") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "outlined",
										onClick: openReplacementWorkflow,
										sx: {
											textTransform: "none",
											fontWeight: 900,
											borderColor: "#D97706",
											color: "#B45309",
											...selectedDuty.duty.replacementRequired && !selectedDuty.duty.replacementEmployee?.name ? { animation: "calendarReplacementPulse 1s ease-in-out infinite" } : {}
										},
										children: "Assign replacement"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										variant: "outlined",
										onClick: async () => {
											const sportsId = selectedDuty.duty.sportsAdjacentOffRequestId || selectedDuty.duty.sportsApplicationId;
											if (!sportsId) return;
											const nextReq = !selectedDuty.duty.replacementRequired;
											try {
												await crewApi.setSportsReplacementRequired(sportsId, {
													date: selectedDuty.date,
													replacementRequired: nextReq
												});
												setCalendarNotice(`Sports / Travel OFF replacement requirement set to ${nextReq ? "Required" : "Not Required"}.`);
												await load();
											} catch (err) {
												setCalendarNotice("Could not update sports replacement requirement.");
											}
										},
										sx: {
											textTransform: "none",
											fontWeight: 850,
											fontSize: 11
										},
										children: selectedDuty.duty.replacementRequired ? "Mark No Replacement" : "Mark Replacement Required"
									})] })
								]
							}),
							selectedDuty.duty.replacementEmployee?.name && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								variant: "outlined",
								sx: {
									p: 1.5,
									borderColor: "#86D3A5",
									background: "#F0FDF4"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 11,
										fontWeight: 900,
										color: "#64748B",
										textTransform: "uppercase"
									},
									children: "Replacement duty assigned to"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										mt: .4,
										fontSize: 16,
										fontWeight: 900,
										color: "#15803D"
									},
									children: [selectedDuty.duty.replacementEmployee.name, selectedDuty.duty.replacementEmployee.employeeId ? ` (${selectedDuty.duty.replacementEmployee.employeeId})` : ""]
								})]
							}),
							selectedDuty.duty.replacementFor?.name && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								variant: "outlined",
								sx: {
									p: 1.5,
									borderColor: "#86D3A5",
									background: "#F0FDF4"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 11,
										fontWeight: 900,
										color: "#64748B",
										textTransform: "uppercase"
									},
									children: "Replacement duty for"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										mt: .4,
										fontSize: 16,
										fontWeight: 900,
										color: "#15803D"
									},
									children: [selectedDuty.duty.replacementFor.name, selectedDuty.duty.replacementFor.employeeId ? ` (${selectedDuty.duty.replacementFor.employeeId})` : ""]
								})]
							}),
							selectedDuty.duty.isActingSIC && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								variant: "outlined",
								sx: {
									p: 1.5,
									borderColor: "#C4B5FD",
									background: "#F5F3FF"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 11,
										fontWeight: 900,
										color: "#64748B",
										textTransform: "uppercase"
									},
									children: "Acting Shift In-Charge"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										mt: .4,
										fontSize: 15,
										fontWeight: 900,
										color: "#6A1B9A"
									},
									children: [selectedDuty.duty.actingSICGroup || selectedDuty.groupName, selectedDuty.duty.actingSICFor?.name ? ` in place of ${selectedDuty.duty.actingSICFor.name}` : ""]
								})]
							}),
							!selectedDuty.duty.leaveStatus && !selectedDuty.duty.trainingAdjacentOffStatus && !selectedDuty.duty.replacementEmployee?.name && !selectedDuty.duty.replacementFor?.name && !selectedDuty.duty.isActingSIC && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: { color: "#64748B" },
								children: "This is a regular roster duty."
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(leaveApprovalPopup),
				onClose: () => setLeaveApprovalPopup(null),
				fullWidth: true,
				maxWidth: "xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						color: "#0F172A",
						fontWeight: 900
					},
					children: ["Leave calendar approval", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						onClick: () => setLeaveApprovalPopup(null),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 19 })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					dividers: true,
					sx: {
						p: {
							xs: 1,
							md: 2
						},
						background: "#F8FAFC",
						minHeight: 480,
						position: "relative"
					},
					children: [leaveApprovalPopup && canManageReplacement && String(leaveApprovalPopup.duty.leaveStatus).toLowerCase() === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						sx: { mb: 2 },
						onClick: () => {
							const selection = leaveApprovalPopup;
							setLeaveApprovalPopup(null);
							openReplacementCandidates(selection);
						},
						children: leaveApprovalPopup.duty.replacementEmployee?.employeeId ? "Change replacement" : "Assign replacement"
					}), leaveApprovalPopup && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveManagement, {
						embeddedApproval: true,
						initialApprovalDate: leaveApprovalPopup.date,
						initialLeaveId: leaveApprovalPopup.duty.leaveRequestId || "",
						initialEmployeeId: leaveApprovalPopup.person.employeeId,
						onApprovalChanged: load
					}, `${leaveApprovalPopup.person.employeeId}-${leaveApprovalPopup.date}-${leaveApprovalPopup.duty.leaveRequestId || "leave"}`)]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: directApproveDialog.open,
				onClose: () => setDirectApproveDialog((prev) => ({
					...prev,
					open: false
				})),
				fullWidth: true,
				maxWidth: "sm",
				PaperProps: { sx: { borderRadius: 3 } },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: {
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							color: "#0F172A",
							fontWeight: 900
						},
						children: ["Approve Leave", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							onClick: () => setDirectApproveDialog((prev) => ({
								...prev,
								open: false
							})),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 19 })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						dividers: true,
						sx: { p: 2.5 },
						children: [directApproveDialog.notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
							severity: "error",
							sx: {
								mb: 2,
								borderRadius: 2
							},
							children: directApproveDialog.notice
						}), directApproveDialog.dutySelection && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: 2,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
									variant: "outlined",
									sx: {
										p: 1.5,
										background: "#F8FAFC",
										borderRadius: 2
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontWeight: 900,
												fontSize: 15,
												color: "#0F172A"
											},
											children: directApproveDialog.dutySelection.person.name || directApproveDialog.dutySelection.person.employeeId
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												color: "#64748B",
												fontSize: 12,
												fontWeight: 700
											},
											children: [
												directApproveDialog.dutySelection.person.designation || "Shift Crew",
												" · ",
												directApproveDialog.dutySelection.person.employeeId
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											spacing: 1,
											sx: { mt: 1 },
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: displayDate(directApproveDialog.dutySelection.date),
													sx: { fontWeight: 800 }
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: directApproveDialog.dutySelection.duty.shift || "Duty",
													sx: {
														fontWeight: 800,
														color: "#0057B7",
														background: "#E8F1FF"
													}
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: directApproveDialog.dutySelection.duty.leaveStatus || "Pending",
													color: "warning",
													sx: { fontWeight: 800 }
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									autoFocus: true,
									required: true,
									fullWidth: true,
									multiline: true,
									minRows: 3,
									label: "Approval remarks *",
									placeholder: "Enter remarks for approving this leave...",
									value: directApproveDialog.comment,
									onChange: (e) => setDirectApproveDialog((prev) => ({
										...prev,
										comment: e.target.value
									})),
									helperText: "Remarks are recorded with your employee ID and timestamp."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
									control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										size: "small",
										checked: directApproveDialog.replacementRequired,
										onChange: (e) => setDirectApproveDialog((prev) => ({
											...prev,
											replacementRequired: e.target.checked
										}))
									}),
									label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 12,
											fontWeight: 700
										},
										children: "Replacement required for this duty"
									})
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
						sx: {
							px: 3,
							py: 2
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setDirectApproveDialog((prev) => ({
								...prev,
								open: false
							})),
							sx: {
								textTransform: "none",
								fontWeight: 700,
								color: "#64748B"
							},
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							color: "success",
							variant: "contained",
							disabled: directApproveDialog.submitting || !directApproveDialog.comment.trim(),
							onClick: confirmDirectApprove,
							sx: {
								fontWeight: 800,
								textTransform: "none",
								borderRadius: 2,
								px: 2.5
							},
							children: directApproveDialog.submitting ? "Approving..." : "Confirm & Approve"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(trainingApprovalPopup),
				onClose: () => setTrainingApprovalPopup(null),
				fullWidth: true,
				maxWidth: "sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						color: "#0F172A",
						fontWeight: 900
					},
					children: ["Training and OFF request", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						onClick: () => setTrainingApprovalPopup(null),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 19 })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					sx: {
						p: {
							xs: 1,
							md: 2
						},
						background: "#F8FAFC",
						minHeight: 420
					},
					children: trainingApprovalPopup && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrainingCalendarReview, {
						requestId: trainingApprovalPopup.duty.trainingAdjacentOffRequestId || trainingApprovalPopup.duty.trainingNominationId,
						proposedStartDate: trainingApprovalPopup.proposedStartDate,
						onChanged: load,
						onReplacement: () => {
							const selection = trainingApprovalPopup;
							setTrainingApprovalPopup(null);
							openReplacementCandidates(selection);
						}
					}, trainingApprovalPopup.duty.trainingAdjacentOffRequestId || trainingApprovalPopup.duty.trainingNominationId)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(replacementPopup),
				onClose: () => setReplacementPopup(null),
				fullWidth: true,
				maxWidth: "lg",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: {
							background: "linear-gradient(90deg,#4a148c,#7b1fa2)",
							color: "#fff",
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between"
						},
						children: ["Assign replacement", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							onClick: () => setReplacementPopup(null),
							sx: { color: "#fff" },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 19 })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						sx: { pt: 2 },
						children: replacementPopup && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: 1.5,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
									severity: "warning",
									sx: { fontWeight: 700 },
									children: [
										"Coverage for ",
										replacementPopup.person.name || replacementPopup.person.employeeId,
										" on ",
										displayFullDate(replacementPopup.date),
										" · ",
										replacementPopup.duty.shift || "Duty",
										" · ",
										replacementPopup.groupName,
										!replacementPopup.duty.replacementRequired && " · optional administrator assignment"
									]
								}),
								replacementPopup.duty.replacementEmployee?.name && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
									severity: "info",
									children: [
										"Current assignment: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: replacementPopup.duty.replacementEmployee.name }),
										replacementPopup.duty.replacementEmployee.employeeId ? ` (${replacementPopup.duty.replacementEmployee.employeeId})` : "",
										". Selecting another candidate will change the assignment."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
									variant: "outlined",
									sx: {
										p: 1.2,
										borderColor: "#C4B5FD",
										background: "#FAF5FF"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: {
											xs: "column",
											sm: "row"
										},
										spacing: 1,
										alignItems: { sm: "center" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: { flex: 1 },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontWeight: 900,
													color: "#4C1D95"
												},
												children: "Choose how the duty will be covered"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												variant: "caption",
												color: "text.secondary",
												children: "Normal replacement moves the employee to this duty. Use duty exchange to swap duties through the approval workflow."
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outlined",
											startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeftRight, { size: 16 }),
											onClick: openExchangeFromReplacement,
											sx: {
												textTransform: "none",
												fontWeight: 900,
												whiteSpace: "nowrap"
											},
											children: "Replacement by exchange"
										})]
									})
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
										gap: 2
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										variant: "body2",
										color: "text.secondary",
										children: "Choose an available employee. Click their name to review previous replacement duties."
									}), !["training", "sports"].includes(replacementPopup.source?.kind) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormControl, {
										size: "small",
										sx: { minWidth: 240 },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputLabel, { children: "Candidate filter" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: replacementCandidateFilter,
											label: "Candidate filter",
											onChange: (event) => changeReplacementCandidateFilter(event.target.value),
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
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									variant: "subtitle2",
									children: ["Candidate selection order · required duty: ", replacementCandidates[0]?.requiredDuty || replacementPopup.duty.shift || "-"]
								}),
								replacementError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
									severity: "error",
									action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "small",
										onClick: () => navigate(`/crew/replacement?action=leave&date=${replacementPopup.date}&employeeId=${encodeURIComponent(replacementPopup.person.employeeId)}`),
										children: "Open module"
									}),
									children: replacementError
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									size: "small",
									label: "Find replacement by name, ID or group",
									value: candidateSearch,
									onChange: (event) => setCandidateSearch(event.target.value)
								}),
								replacementLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										py: 5,
										display: "grid",
										placeItems: "center"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
								}) : !replacementError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
									sx: {
										border: "1px solid #CBD5E1",
										borderRadius: 2,
										maxHeight: "55vh"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
										size: "small",
										stickyHeader: true,
										sx: { minWidth: 560 },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Employee" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Current duty" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Last matching duty" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												align: "right",
												children: "Action"
											})
										] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [!visibleCandidates.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											colSpan: 4,
											align: "center",
											sx: { py: 4 },
											children: "No candidates match. Try another name or candidate filter."
										}) }), visibleCandidates.map((candidate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											hover: true,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														onClick: () => openCandidateHistory(candidate),
														sx: {
															p: 0,
															textTransform: "none",
															fontWeight: 900
														},
														children: candidate.name || candidate.employeeId
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
														variant: "caption",
														display: "block",
														children: [
															candidate.employeeId,
															" ? ",
															candidate.groupName || replacementSourceLabel(candidate.source)
														]
													}),
													candidate.replacementMonthlyTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
														variant: "caption",
														display: "block",
														sx: {
															color: "#7C3AED",
															fontWeight: 800
														},
														children: [
															"This month: ",
															candidate.replacementCountMonth ?? 0,
															" / ",
															candidate.replacementMonthlyTarget,
															" replacement duties"
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														variant: "caption",
														color: "text.secondary",
														children: "Click name for history"
													})
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
													candidate.assignedDuty || "No duty",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
														variant: "caption",
														display: "block",
														children: ["Next day: ", candidate.nextDayDuty || "Not recorded"]
													}),
													candidate.hasConflict && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														variant: "caption",
														display: "block",
														color: "error",
														sx: { fontWeight: 800 },
														children: candidate.conflictReason || "Unavailable for this period"
													})
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: candidate.lastMatchingDutyDate ? displayFullDate(candidate.lastMatchingDutyDate) : "Not recorded" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													align: "right",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														variant: "contained",
														size: "small",
														disabled: Boolean(assigningCandidate) || candidate.hasConflict,
														onClick: () => assignCandidate(candidate),
														children: assigningCandidate === candidate.employeeId ? "Saving?" : "Assign replacement"
													})
												})
											]
										}, candidate.employeeId))] })]
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogActions, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setReplacementPopup(null),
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
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 19 })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						dividers: true,
						children: candidateHistory.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								py: 5,
								display: "grid",
								placeItems: "center"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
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
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.date ? displayFullDate(item.date) : "-" }),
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
				open: exchangeOpen,
				onClose: () => setExchangeOpen(false),
				fullWidth: true,
				maxWidth: "lg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						color: "#0F172A",
						fontWeight: 900
					},
					children: ["Duty exchange and reassignment", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						onClick: () => setExchangeOpen(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 19 })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					sx: {
						p: {
							xs: 1.5,
							md: 2.5
						},
						background: "#F8FAFC"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DutyReassignmentPanel, {
						initialDate: reassignmentContext.date || selectedColumn || today,
						initialMode: reassignmentContext.mode || "exchange",
						initialEmployeeId: reassignmentContext.employeeId || "",
						onChanged: () => {
							load();
						}
					}, `${reassignmentContext.mode}-${reassignmentContext.date}-${reassignmentContext.employeeId}`)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HalfDutyDeclarationModal, {
				open: Boolean(halfDutyModalItem),
				onClose: () => setHalfDutyModalItem(null),
				item: halfDutyModalItem,
				onDeclared: async () => {
					loadHalfDutyEligible();
					await load();
				}
			})
		]
	});
}
export { CrewCalendar as default };
