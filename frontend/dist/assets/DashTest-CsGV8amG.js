import { H as require_dayjs_min, I as createLucideIcon, Jn as __toESM, Jt as Paper, K as useNavigate, Nt as Chip, O as ClipboardList, R as api, St as Box, Un as require_react, Ut as IconButton, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, ft as DialogTitle, g as RefreshCw, ht as Dialog, l as X, mt as DialogActions, p as Settings2, pt as DialogContent, s as useAuth, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-GYm6gZE8.js";
import { n as Tab, t as Tabs } from "./Tabs-CaHNpl79.js";
import { t as MenuItem } from "./MenuItem-njYqNOA8.js";
import { t as Tooltip } from "./Tooltip-jSyn3Tg4.js";
import { t as ArrowLeftRight } from "./arrow-left-right-C_1k1YBS.js";
import { t as CheckCheck } from "./check-check-RjM7sgMf.js";
import { t as ChevronLeft } from "./chevron-left-CM5vDENG.js";
import { t as ChevronRight } from "./chevron-right-DB8R4m3j.js";
import { t as History } from "./history-B_4fr3yu.js";
import { t as Plus } from "./plus-kQjnpxSl.js";
import { t as CalendarDays } from "./calendar-days-CFbjEEvo.js";
import { t as ShieldCheck } from "./shield-check-C5e9ogMn.js";
import { t as Users } from "./users-BJLtgKP0.js";
import { t as Sparkles } from "./sparkles-Ch7gLtBj.js";
import { t as crewApi } from "./crewApi-Blp8NvGx.js";
import CrewCalendar from "./CrewCalendar-Zdwy5NQO.js";
import ReplacementManagement from "./ReplacementManagement-DEyRmh5I.js";
import { a as groupLeaveApplications, i as LeaveProgress, r as LeaveTracking } from "./LeaveManagement-CWeROQpm.js";
import { r as TrainingCalendarReview } from "./TrainingHolidayMaster-BksDlvxg.js";
// node_modules/lucide-react/dist/esm/icons/arrow-up-right.js
/**
* lucide-react v0.284.0 - ISC
*/
var ArrowUpRight = createLucideIcon("ArrowUpRight", [["path", {
	d: "M7 7h10v10",
	key: "1tivn9"
}], ["path", {
	d: "M7 17 17 7",
	key: "1vkiza"
}]]);
// node_modules/lucide-react/dist/esm/icons/presentation.js
/**
* lucide-react v0.284.0 - ISC
*/
var Presentation = createLucideIcon("Presentation", [
	["path", {
		d: "M2 3h20",
		key: "91anmk"
	}],
	["path", {
		d: "M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3",
		key: "2k9sn8"
	}],
	["path", {
		d: "m7 21 5-5 5 5",
		key: "bip4we"
	}]
]);
// node_modules/lucide-react/dist/esm/icons/trophy.js
/**
* lucide-react v0.284.0 - ISC
*/
var Trophy = createLucideIcon("Trophy", [
	["path", {
		d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6",
		key: "17hqa7"
	}],
	["path", {
		d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18",
		key: "lmptdp"
	}],
	["path", {
		d: "M4 22h16",
		key: "57wxv0"
	}],
	["path", {
		d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",
		key: "1nw9bq"
	}],
	["path", {
		d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",
		key: "1np0yb"
	}],
	["path", {
		d: "M18 2H6v7a6 6 0 0 0 12 0V2Z",
		key: "u46fv3"
	}]
]);
// src/components/crew/upcomingShiftPeople.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_dayjs_min = /* @__PURE__ */ __toESM(require_dayjs_min(), 1);
function upcomingShiftPeople(groups, date, code, shiftCode) {
	const entries = /* @__PURE__ */ new Map();
	const add = (person) => {
		const key = String(person.employeeId || person.name || "").trim();
		if (!key) return;
		entries.set(key, {
			...entries.get(key),
			...person,
			name: person.name && person.name !== person.employeeId ? person.name : entries.get(key)?.name || person.name,
			IsSIC: Boolean(entries.get(key)?.IsSIC || person.IsSIC),
			isReplacement: Boolean(entries.get(key)?.isReplacement || person.isReplacement)
		});
	};
	for (const group of groups || []) for (const person of group.employees || []) {
		const duty = person.duties?.[date] || {};
		if (shiftCode(duty.shift) === code && !/approved/i.test(duty.leaveStatus || "")) add({
			...person,
			IsSIC: Boolean(person.IsSIC || duty.isActingSIC),
			isReplacement: Boolean(duty.replacementFor),
			replacementFor: duty.replacementFor
		});
		for (const extra of duty.additionalDuties || []) if (shiftCode(extra.shift) === code) add({
			...person,
			IsSIC: false,
			isReplacement: true,
			replacementFor: extra.replacementFor
		});
		const replacement = duty.replacementEmployee;
		if (replacement && shiftCode(replacement.shift || duty.originalShift || duty.trainingOriginalDuty || duty.shift) === code) add({
			employeeId: replacement.employeeId,
			name: replacement.name || replacement.employeeId,
			IsSIC: Boolean(replacement.isActingSIC),
			isReplacement: true,
			replacementFor: {
				employeeId: person.employeeId,
				name: person.name
			},
			duties: { [date]: { isActingSIC: Boolean(replacement.isActingSIC) } }
		});
	}
	return [...entries.values()].sort((a, b) => Number(b.IsSIC) - Number(a.IsSIC));
}
// src/crewLegacy/dashDemoData.js
var demoEmployeeId = "DEMO101";
function createDashDemo(today) {
	const names = [
		"Anil Sharma",
		"Priya Das",
		"Ravi Kumar",
		"Neha Singh",
		"Arjun Sen",
		"Meera Roy"
	];
	const dates = Array.from({ length: 9 }, (_, i) => (0, import_dayjs_min.default)(today).add(i - 1, "day").format("YYYY-MM-DD"));
	const groups = Array.from({ length: 4 }, (_, g) => ({
		groupName: `Group ${g + 1}`,
		employees: names.map((name, i) => ({
			employeeId: g === 0 && i === 0 ? demoEmployeeId : `DEMO${g}${i}`,
			name: g === 0 ? name : `${[
				"Suresh",
				"Kavita",
				"Rahul",
				"Ananya",
				"Vikram",
				"Sonal"
			][i]} ${[
				"Gupta",
				"Bose",
				"Nair",
				"Patel"
			][g]}`,
			IsSIC: i === 0,
			duties: Object.fromEntries(dates.map((date, d) => [date, {
				shift: [
					"Evening",
					"Evening",
					"Morning",
					"Morning",
					"Night",
					"Night",
					"OFF",
					"OFF"
				][(d + g * 2) % 8],
				...g === 0 && i === 2 && d === 2 ? {
					leaveStatus: "Approved",
					leaveType: "CL",
					replacementRequired: true
				} : {},
				...g === 0 && i === 1 && d === 3 ? {
					leaveStatus: "Applied",
					leaveType: "CL"
				} : {},
				...g === 1 && i === 2 && d === 4 ? {
					trainingName: "Safety refresher",
					trainingStatus: "Approved"
				} : {}
			}]))
		}))
	}));
	const coveredDate = (0, import_dayjs_min.default)(today).add(4, "day").format("YYYY-MM-DD");
	groups[0].employees[3].duties[coveredDate] = {
		shift: "Night",
		leaveStatus: "Approved",
		leaveType: "CL",
		replacementRequired: true,
		replacementEmployee: {
			employeeId: "DEMO-COVER",
			name: "Kiran Rao",
			shift: "Night"
		}
	};
	const records = [
		{
			id: "demo-leave",
			leaveGroupId: "demo-leave-group",
			kind: "Leave",
			employeeId: demoEmployeeId,
			name: names[0],
			leaveType: "Casual leave",
			date: (0, import_dayjs_min.default)(today).add(2, "day").format("YYYY-MM-DD"),
			finalStatus: "Applied",
			sicApprovalStatus: "Pending",
			isOwner: true,
			canCancel: true
		},
		{
			id: "demo-training",
			kind: "Training",
			employeeId: demoEmployeeId,
			employeeName: names[0],
			trainingName: "Grid operations refresher",
			startDate: (0, import_dayjs_min.default)(today).add(4, "day").format("YYYY-MM-DD"),
			endDate: (0, import_dayjs_min.default)(today).add(6, "day").format("YYYY-MM-DD"),
			status: "Pending Approval"
		},
		{
			id: "demo-sports",
			kind: "Sports",
			employeeId: demoEmployeeId,
			employeeName: names[0],
			eventName: "Inter-region athletics",
			startDate: (0, import_dayjs_min.default)(today).add(12, "day").format("YYYY-MM-DD"),
			endDate: (0, import_dayjs_min.default)(today).add(14, "day").format("YYYY-MM-DD"),
			status: "Approved"
		},
		{
			id: "demo-exchange",
			kind: "Exchange",
			firstEmployee: {
				employeeId: demoEmployeeId,
				name: names[0]
			},
			employeeName: names[0],
			date: (0, import_dayjs_min.default)(today).add(3, "day").format("YYYY-MM-DD"),
			assignedDuty: "Morning ↔ Evening",
			status: "Pending"
		},
		{
			id: "demo-replacement",
			kind: "Replacement",
			employeeId: demoEmployeeId,
			employeeName: names[0],
			date: (0, import_dayjs_min.default)(today).subtract(1, "day").format("YYYY-MM-DD"),
			assignedDuty: "Night",
			status: "Accepted"
		},
		{
			id: "demo-history",
			kind: "Leave",
			employeeId: demoEmployeeId,
			name: names[0],
			date: (0, import_dayjs_min.default)(today).subtract(10, "day").format("YYYY-MM-DD"),
			leaveType: "Earned leave",
			finalStatus: "Approved",
			isOwner: true,
			canCancel: false
		},
		{
			id: "demo-other",
			kind: "Leave",
			employeeId: "DEMO01",
			name: names[1],
			date: (0, import_dayjs_min.default)(today).add(1, "day").format("YYYY-MM-DD"),
			leaveType: "CL",
			finalStatus: "Applied",
			sicApprovalStatus: "Pending",
			canCancel: true
		}
	];
	records.push({
		...records[0],
		id: "demo-leave-day-2",
		date: (0, import_dayjs_min.default)(today).add(3, "day").format("YYYY-MM-DD")
	});
	return {
		groups,
		records,
		actions: {
			specialEventRoster: { enabled: true },
			leaveApproval: {
				enabled: true,
				pending: 2
			},
			leaveReplacement: {
				enabled: true,
				pending: 1
			},
			trainingApproval: {
				enabled: true,
				pending: 1
			},
			sportsApproval: {
				enabled: true,
				pending: 0
			},
			exchangeApproval: {
				enabled: true,
				pending: 1
			},
			delegate: { enabled: true }
		},
		leaderboard: names.slice(0, 5).map((name, i) => ({
			name,
			value: [
				16,
				12,
				9,
				7,
				5
			][i]
		})),
		leaveStats: [
			8,
			5,
			11,
			4
		].map((count, i) => ({
			group: `Group ${i + 1}`,
			count
		}))
	};
}
function demoEvents(month) {
	const start = month.startOf("month");
	return [
		{
			id: "demo-holiday",
			kind: "holiday",
			title: "Public holiday",
			detail: "Sample holiday · all groups",
			startDate: start.add(4, "day").format("YYYY-MM-DD"),
			endDate: start.add(4, "day").format("YYYY-MM-DD")
		},
		{
			id: "demo-training-event",
			kind: "training",
			title: "Grid operations refresher",
			detail: "Training centre · 09:00–17:00",
			startDate: start.add(11, "day").format("YYYY-MM-DD"),
			endDate: start.add(13, "day").format("YYYY-MM-DD")
		},
		{
			id: "demo-sports-event",
			kind: "sports",
			title: "Inter-region athletics",
			detail: "Sports ground · three-day event",
			startDate: start.add(20, "day").format("YYYY-MM-DD"),
			endDate: start.add(22, "day").format("YYYY-MM-DD")
		}
	];
}
// src/crewLegacy/DashDemoWorkspace.jsx
var import_jsx_runtime = require_jsx_runtime();
function DashDemoWorkspace({ workspace, records, events, groups, onSubmit }) {
	const [activity, setActivity] = (0, import_react.useState)(workspace === "apply-exchange" ? "Exchange" : "Leave");
	const [from, setFrom] = (0, import_react.useState)((0, import_dayjs_min.default)().add(1, "day").format("YYYY-MM-DD"));
	const [to, setTo] = (0, import_react.useState)(from);
	const [reason, setReason] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const [eventMarked, setEventMarked] = (0, import_react.useState)(false);
	const [eventBlocked, setEventBlocked] = (0, import_react.useState)(false);
	const [eventDeadline, setEventDeadline] = (0, import_react.useState)((0, import_dayjs_min.default)().add(1, "day").format("YYYY-MM-DD"));
	if (workspace === "special-event") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
		spacing: 2,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "info",
				children: "Sample Special Event roster. Announce the event first; blocking leave is a separate action. Live administrators may select all or specific departments, and HODs manage their own departments."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				fontWeight: 800,
				children: "Special operations period"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				type: "date",
				label: "Event from",
				value: from,
				onChange: (e) => setFrom(e.target.value),
				InputLabelProps: { shrink: true }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				type: "date",
				label: "Last application submission",
				value: eventDeadline,
				onChange: (e) => setEventDeadline(e.target.value),
				InputLabelProps: { shrink: true }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, { children: [
				"Operations department | ",
				from,
				" to ",
				(0, import_dayjs_min.default)(from).add(3, "day").format("YYYY-MM-DD")
			] }),
			!eventMarked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "contained",
				onClick: () => setEventMarked(true),
				children: "Mark special event"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
				severity: eventBlocked ? "warning" : "success",
				children: [
					"Event announced. Last application submission: ",
					eventDeadline,
					". ",
					eventBlocked ? "No leave application in this period" : "Leave applications remain open"
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => setEventBlocked((value) => !value),
				children: eventBlocked ? "Reopen leave" : "Block leave"
			})] }),
			groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					p: 2,
					bgcolor: "#F5F7F9",
					borderRadius: 2
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					fontWeight: 800,
					children: [group.groupName, " | Sample staffing"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					variant: "body2",
					children: group.employees.map((person) => person.name).join(", ")
				})]
			}, group.groupName))
		]
	});
	if (workspace === "apply" || workspace === "apply-exchange" || workspace === "replacement") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
		spacing: 2,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "info",
				children: "Sample data preview. Changes stay in this page until it is reloaded."
			}),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "success",
				children: notice
			}),
			workspace === "apply" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
				value: activity,
				onChange: (_, value) => setActivity(value),
				variant: "scrollable",
				children: [
					"Leave",
					"Training",
					"Sports",
					"Exchange"
				].map((kind) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
					value: kind,
					label: kind
				}, kind))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: { fontWeight: 800 },
				children: workspace === "replacement" ? "Assign duty coverage" : `New ${activity.toLowerCase()} application`
			}),
			workspace === "replacement" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
				select: true,
				label: "Duty",
				defaultValue: "Morning",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
						value: "Morning",
						children: "Morning"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
						value: "Evening",
						children: "Evening"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
						value: "Night",
						children: "Night"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				select: true,
				label: "Replacement employee",
				defaultValue: "Priya Das",
				children: groups[0].employees.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
					value: person.name,
					children: person.name
				}, person.employeeId))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: {
					xs: "column",
					sm: "row"
				},
				spacing: 2,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					fullWidth: true,
					type: "date",
					label: "From",
					value: from,
					onChange: (event) => {
						setFrom(event.target.value);
						if (event.target.value > to) setTo(event.target.value);
					},
					InputLabelProps: { shrink: true }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					fullWidth: true,
					type: "date",
					label: "To",
					value: to,
					inputProps: { min: from },
					onChange: (event) => setTo(event.target.value),
					InputLabelProps: { shrink: true }
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "Reason / remarks",
				multiline: true,
				minRows: 2,
				value: reason,
				onChange: (event) => setReason(event.target.value)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "contained",
				disabled: !from || !to || to < from,
				onClick: () => {
					onSubmit({
						kind: workspace === "replacement" ? "Replacement" : activity,
						date: from,
						startDate: from,
						endDate: to,
						reason
					});
					setNotice("Saved in this sample preview. Open Tracking or History to see the new record.");
				},
				children: ["Save sample ", workspace === "replacement" ? "replacement" : "application"]
			})
		]
	});
	if (workspace.includes("view=events")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
		spacing: 1.4,
		children: events.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				p: 2,
				borderRadius: 2,
				bgcolor: {
					holiday: "#FDEEF0",
					training: "#F1EDFC",
					sports: "#EDF7F2"
				}[event.kind]
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					fontWeight: 800,
					children: event.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					variant: "body2",
					children: [
						event.startDate,
						" – ",
						event.endDate
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					variant: "caption",
					children: event.detail
				})
			]
		}, event.id))
	});
	if (workspace.includes("operations")) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
		spacing: 1.5,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "info",
				children: "Sample approval inbox for a reporting officer."
			}),
			records.filter((row) => /pending|applied/i.test(row.finalStatus || row.status || "")).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					p: 2,
					bgcolor: "#FFF8E5",
					borderRadius: 2
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						fontWeight: 800,
						children: [
							row.kind,
							" · ",
							row.employeeName || row.name || row.firstEmployee?.name
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						variant: "body2",
						children: row.startDate || row.date
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setNotice(`Sample ${row.kind.toLowerCase()} approval selected.`),
						children: "Review approval"
					})
				]
			}, row.id)),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "success",
				children: notice
			})
		]
	});
	if (workspace.includes("calendar")) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
		spacing: 2,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
			severity: "info",
			children: "The dashboard shows the complete sample roster for D−1 through D+7. Close this window to explore the shift cells."
		}), groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
			fontWeight: 800,
			children: group.groupName
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
			variant: "body2",
			children: group.employees.map((person) => person.name).join(" · ")
		})] }, group.groupName))]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
		spacing: 1.5,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
			severity: "info",
			children: "Sample application details"
		}), records.filter((row) => workspace.includes(row.kind.toLowerCase()) || workspace.includes("replacement") && ["Exchange", "Replacement"].includes(row.kind)).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				p: 2,
				bgcolor: "#F5F7F9",
				borderRadius: 2
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
				fontWeight: 800,
				children: [
					row.kind,
					" · ",
					row.employeeName || row.name || row.firstEmployee?.name
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
				variant: "body2",
				children: [
					row.startDate || row.date,
					" · ",
					row.finalStatus || row.status
				]
			})]
		}, row.id))]
	});
}
// src/crewLegacy/DashTest.jsx
var palette = {
	holiday: "#E35464",
	training: "#8B5CF6",
	sports: "#16A677"
};
var shifts = {
	M: {
		name: "Morning",
		color: "#108572",
		bg: "#E4F5EE"
	},
	E: {
		name: "Evening",
		color: "#B47A19",
		bg: "#FFF4D9"
	},
	N: {
		name: "Night",
		color: "#6660C6",
		bg: "#EFEDFC"
	},
	O: {
		name: "Off",
		color: "#87919F",
		bg: "#F0F2F6"
	}
};
var shortShift = (value) => {
	const text = String(value || "").toUpperCase();
	if (/^(M|MORNING)(\d)?$/.test(text)) return "M";
	if (/^(E|EVENING)(\d)?$/.test(text)) return "E";
	if (/^(N|NIGHT)(\d)?$/.test(text)) return "N";
	if (/^(O|OFF)(\d)?$/.test(text)) return "O";
	return text || "—";
};
var compactName = (name) => {
	const words = String(name || "").trim().split(/\s+/);
	return words.length > 1 ? `${words.slice(0, -1).map((word) => word[0]).join(". ")}. ${words.at(-1)}` : words[0];
};
var isPending = (status) => /pending|applied|nominated|forwarded|requested/i.test(String(status || ""));
var destinations = {
	Leave: "/crew/leave?section=tracking",
	Training: "/crew/reports?tab=training-history",
	Sports: "/crew/sports?section=approval",
	Exchange: "/crew/replacement?section=duty&focus=history",
	Replacement: "/crew/replacement?tab=duty"
};
var approvalOptions = [
	{
		title: "Leave approval",
		path: "/crew/leave?section=pending",
		subtitle: "Process pending leave applications",
		key: "leaveApproval"
	},
	{
		title: "Approval for Exchange request by shift",
		path: "/crew/replacement?section=duty&focus=approvals",
		subtitle: "Review and approve pending mutual duty exchanges",
		key: "exchangeApproval"
	},
	{
		title: "Replacement approval",
		path: "/crew/replacement?tab=duty",
		subtitle: "Review pending duty replacement assignments",
		key: "leaveReplacement"
	},
	{
		title: "Training Assignment",
		path: "/crew/training?section=assign",
		subtitle: "Nominate & assign employee training",
		key: "trainingAssignment"
	},
	{
		title: "Training approval",
		path: "/crew/training?section=pending",
		subtitle: "Review training approvals",
		key: "trainingApproval"
	},
	{
		title: "Sports approval",
		path: "/crew/sports?section=approval",
		subtitle: "Review sports participation requests",
		key: "sportsApproval"
	}
];
var adminModuleOptions = [
	{
		title: "Duty Roster",
		note: "Prepare, publish and review shift rosters",
		path: "/crew/roster",
		key: "crew_roster",
		icon: CalendarDays,
		badge: "Master"
	},
	{
		title: "Organizational Master",
		note: "Department, section & reporting hierarchy",
		path: "/crew/organization-master",
		key: "crew_admin",
		icon: ShieldCheck,
		badge: "Hierarchy"
	},
	{
		title: "Morning Presentation",
		note: "Daily shift handover & presentation roster",
		path: "/crew/morning-presentation",
		key: "crew_presentation",
		icon: Presentation,
		badge: "Daily"
	},
	{
		title: "Personnel",
		note: "Personnel database & replacement pool designation",
		path: "/crew/employees",
		key: "crew_employees",
		icon: Users,
		badge: "Personnel"
	},
	{
		title: "Dropdown Master",
		note: "Lookup values & master configurations",
		path: "/crew/dropdowns",
		key: "dropdown_master",
		icon: Settings2,
		badge: "Master"
	},
	{
		title: "Group Setup",
		note: "Groups, duty cycles & roster configurations",
		path: "/crew/setup",
		key: "crew_setup",
		icon: Settings2,
		badge: "Config"
	},
	{
		title: "System Audit Trail",
		note: "Audit logs of duty changes & administrative actions",
		path: "/admin/audit-trail",
		key: "audit_trail",
		icon: History,
		badge: "Audit"
	}
];
var replacementOptions = [
	{
		title: "Duty Assignment (Additional Manpower & Switching)",
		path: "/crew/replacement?tab=duty",
		badge: "Duty Workspace",
		subtitle: "Deploy extra manpower, switch shifts, or cover urgent slots"
	},
	{
		title: "Replacement Roster & Duty Matrix",
		path: "/crew/replacement?tab=roster",
		badge: "Sequential Roster",
		subtitle: "Sequential D-5 replacement matrix & roster review"
	},
	{
		title: "Interactive Duty Matrix (Drag & Drop Special Roster)",
		path: "/crew/replacement?tab=matrix",
		badge: "Drag & Drop",
		subtitle: "Visual shift grid calendar with drag & drop duty rearrangement"
	},
	{
		title: "Special Event Rostering & Coverage Tower",
		path: "/crew/special-events",
		badge: "Event Roster",
		subtitle: "Special event staffing, leave blocking & additional manpower"
	},
	{
		title: "Leave Duty Replacement",
		path: "/crew/replacement?tab=leave",
		badge: "Leave Cover",
		subtitle: "Process and assign duty coverage for approved leave applications"
	},
	{
		title: "Replacement & Exchange Approval",
		path: "/crew/replacement?section=duty&focus=approvals",
		badge: "Approvals",
		subtitle: "Review and approve pending mutual duty exchanges"
	}
];
var destinationLabels = {
	Leave: "Leave tracking",
	Training: "Training history",
	Sports: "Sports approval",
	Exchange: "Exchange history",
	Replacement: "Duty assignment"
};
var popupPaper = {
	borderRadius: "28px",
	background: "#FFFCFC",
	backgroundImage: "none",
	boxShadow: "0 24px 90px #7D43552A",
	border: "1px solid #FFF",
	"& .MuiDialogTitle-root": {
		px: 3,
		py: 2.5,
		background: "linear-gradient(120deg,#FFF1E8,#FCE7EE)",
		fontWeight: 850
	},
	"& .MuiDialogContent-root": { p: 3 },
	"& .MuiButton-root": { borderRadius: "14px" }
};
var card = {
	p: 1.8,
	borderRadius: "20px",
	border: "1px solid #E8EDF1",
	boxShadow: "0 5px 22px #19314B05",
	background: "#FFF",
	backgroundImage: "none",
	minWidth: 0
};
function Heading({ number, title, note, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			display: "flex",
			alignItems: "center",
			gap: 1,
			mb: 2
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					color: "#9AA4AF",
					fontSize: 10,
					fontWeight: 800
				},
				children: String(number).padStart(2, "0")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: { flex: 1 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						color: "#233442",
						fontSize: 16,
						fontWeight: 800
					},
					children: title
				}), note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 10.5,
						color: "#8A95A1",
						mt: .3
					},
					children: note
				})]
			}),
			action
		]
	});
}
function DashTest({ demo = false }) {
	const routeNavigate = useNavigate();
	const [demoWorkspace, setDemoWorkspace] = (0, import_react.useState)("");
	const navigate = (path) => demo ? setDemoWorkspace(path) : routeNavigate(path);
	const { user } = useAuth();
	const today = (0, import_dayjs_min.default)().format("YYYY-MM-DD");
	const dates = (0, import_react.useMemo)(() => Array.from({ length: 9 }, (_, i) => (0, import_dayjs_min.default)(today).add(i - 1, "day").format("YYYY-MM-DD")), [today]);
	const [month, setMonth] = (0, import_react.useState)((0, import_dayjs_min.default)().startOf("month"));
	const [groups, setGroups] = (0, import_react.useState)([]);
	const [events, setEvents] = (0, import_react.useState)([]);
	const [leaderboard, setLeaderboard] = (0, import_react.useState)([]);
	const [leaveStats, setLeaveStats] = (0, import_react.useState)([]);
	const [actions, setActions] = (0, import_react.useState)({});
	const [records, setRecords] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [errors, setErrors] = (0, import_react.useState)([]);
	const [eventError, setEventError] = (0, import_react.useState)("");
	const [eventLoading, setEventLoading] = (0, import_react.useState)(false);
	const [popup, setPopup] = (0, import_react.useState)("");
	const [replacementTab, setReplacementTab] = (0, import_react.useState)("duty");
	const [historyFrom, setHistoryFrom] = (0, import_react.useState)("");
	const [historyTo, setHistoryTo] = (0, import_react.useState)("");
	const [kind, setKind] = (0, import_react.useState)("All");
	const [search, setSearch] = (0, import_react.useState)("");
	const [scope, setScope] = (0, import_react.useState)("mine");
	const [recordStatus, setRecordStatus] = (0, import_react.useState)("All");
	const [refreshKey, setRefreshKey] = (0, import_react.useState)(0);
	const [mutation, setMutation] = (0, import_react.useState)(null);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [mutationError, setMutationError] = (0, import_react.useState)("");
	const [trainingReview, setTrainingReview] = (0, import_react.useState)("");
	const [dutyNotifs, setDutyNotifs] = (0, import_react.useState)([]);
	const [dutyNotifsLoading, setDutyNotifsLoading] = (0, import_react.useState)(false);
	const [dutyFullListOpen, setDutyFullListOpen] = (0, import_react.useState)(false);
	const [denyDialogOpen, setDenyDialogOpen] = (0, import_react.useState)(false);
	const [selectedNotifForDeny, setSelectedNotifForDeny] = (0, import_react.useState)(null);
	const [denyReason, setDenyReason] = (0, import_react.useState)("");
	const [denySubmitting, setDenySubmitting] = (0, import_react.useState)(false);
	const [actionFeedback, setActionFeedback] = (0, import_react.useState)(null);
	const [adminModalOpen, setAdminModalOpen] = (0, import_react.useState)(false);
	const [activationProcessMode, setActivationProcessMode] = (0, import_react.useState)("manual");
	const [reallocatingId, setReallocatingId] = (0, import_react.useState)("");
	const isDenialActive = (0, import_react.useCallback)((n) => {
		if (!n) return false;
		if (!Boolean(n.isDenied || n.status === "Denied")) return false;
		if (n.unread === false || n.isSlotReassigned) return false;
		if (n.date && (0, import_dayjs_min.default)(n.date).isBefore((0, import_dayjs_min.default)(today), "day")) return false;
		return true;
	}, [today]);
	const handleMarkDenialRead = async (notifId) => {
		try {
			await api.put(`/notifications/read/${notifId}`);
			setDutyNotifs((prev) => prev.map((item) => item._id === notifId ? {
				...item,
				unread: false,
				isDenied: false
			} : item));
		} catch {}
	};
	const loadActivationProcessMode = (0, import_react.useCallback)(async () => {
		try {
			const { data } = await api.get("/replacement/denial-activation-process");
			if (data?.mode) setActivationProcessMode(data.mode);
		} catch {
			setActivationProcessMode("manual");
		}
	}, []);
	const handleToggleActivationProcess = async (newMode) => {
		try {
			await api.put("/replacement/denial-activation-process", { mode: newMode });
			setActivationProcessMode(newMode);
			setActionFeedback({
				severity: "success",
				text: `Activation process updated to ${newMode === "auto_sequential" ? "Auto Sequential (Cron)" : "Manual Sequential"}.`
			});
		} catch (err) {
			setActionFeedback({
				severity: "error",
				text: err.response?.data?.detail || "Failed to update activation mode."
			});
		}
	};
	const handleAutoReallocate = async (notifId) => {
		setReallocatingId(notifId);
		try {
			const res = await api.post(`/replacement/reallocate-denied/${notifId}`, { mode: "auto" });
			setActionFeedback({
				severity: "success",
				text: res.data?.detail || "Duty reallocated to next candidate in sequential roster pool!"
			});
			loadDutyNotifs();
			refresh();
		} catch (err) {
			setActionFeedback({
				severity: "error",
				text: err.response?.data?.detail || "Sequential reallocation failed."
			});
		} finally {
			setReallocatingId("");
		}
	};
	const loadDutyNotifs = (0, import_react.useCallback)(async () => {
		try {
			setDutyNotifsLoading(true);
			const { data } = await api.get("/replacement/notifications");
			setDutyNotifs(Array.isArray(data) ? data : []);
		} catch {
			setDutyNotifs([]);
		} finally {
			setDutyNotifsLoading(false);
		}
	}, []);
	const handleAcceptDuty = async (notifId) => {
		try {
			await api.put(`/replacement/notifications/accept/${notifId}`);
			setActionFeedback({
				severity: "success",
				text: "Replacement duty accepted successfully!"
			});
			loadDutyNotifs();
			refresh();
		} catch (err) {
			setActionFeedback({
				severity: "error",
				text: err.response?.data?.detail || "Failed to accept duty."
			});
		}
	};
	const handleOpenDenyDialog = (notif) => {
		setSelectedNotifForDeny(notif);
		setDenyReason("");
		setDenyDialogOpen(true);
	};
	const handleConfirmDeny = async () => {
		if (!selectedNotifForDeny || !denyReason.trim()) return;
		setDenySubmitting(true);
		try {
			await api.put(`/replacement/notifications/deny/${selectedNotifForDeny._id}`, { reason: denyReason.trim() });
			setActionFeedback({
				severity: "info",
				text: "Replacement duty denied. Admin notified via mail."
			});
			setDenyDialogOpen(false);
			setSelectedNotifForDeny(null);
			loadDutyNotifs();
			refresh();
		} catch (err) {
			setActionFeedback({
				severity: "error",
				text: err.response?.data?.detail || "Failed to deny duty."
			});
		} finally {
			setDenySubmitting(false);
		}
	};
	const handleRevertAssignment = async (notif) => {
		if (!notif?.leaveId) return;
		const confirmMsg = `Revert replacement assignment for ${notif.employeeName || notif.employeeId} on ${(0, import_dayjs_min.default)(notif.date).format("DD-MMM-YYYY")} (${notif.assignedDuty})?\n\nThis restores the slot to open/unassigned so you can test sequential or manual allocation again.`;
		if (!window.confirm(confirmMsg)) return;
		try {
			await api.delete(`/replacement/assign/${notif.leaveId}`, { data: { reason: "Reverted by reporting officer / admin for re-testing" } });
			setActionFeedback({
				severity: "success",
				text: `Replacement assignment for ${notif.employeeName || notif.employeeId} successfully reverted! Slot is now open for test.`
			});
			loadDutyNotifs();
			refresh();
		} catch (err) {
			setActionFeedback({
				severity: "error",
				text: err.response?.data?.detail || "Failed to revert replacement assignment."
			});
		}
	};
	const refresh = (0, import_react.useCallback)(() => {
		setRefreshKey((value) => value + 1);
		loadDutyNotifs();
	}, [loadDutyNotifs]);
	(0, import_react.useEffect)(() => {
		loadDutyNotifs();
		loadActivationProcessMode();
	}, [loadDutyNotifs, loadActivationProcessMode]);
	(0, import_react.useEffect)(() => {
		if (demo) {
			const sample = createDashDemo(today);
			setGroups(sample.groups);
			setActions(sample.actions);
			setLeaderboard(sample.leaderboard);
			setLeaveStats(sample.leaveStats);
			setRecords(sample.records);
			setLoading(false);
			setErrors([]);
			return;
		}
		let active = true;
		setLoading(true);
		const tasks = [
			[
				"Roster",
				() => crewApi.calendar(dates[0], dates.at(-1)),
				setGroups
			],
			[
				"Approval access",
				() => api.get("/operations/summary").then((r) => r.data.actions),
				setActions
			],
			[
				"Leader board",
				() => api.get("/dashboard/top-replacements").then((r) => r.data),
				setLeaderboard
			],
			[
				"Leave statistics",
				() => api.get("/dashboard/analytics/group-wise", { params: {
					year: (0, import_dayjs_min.default)(today).year(),
					month: (0, import_dayjs_min.default)(today).month() + 1
				} }).then((r) => r.data),
				setLeaveStats
			],
			...[
				[
					"Leave",
					"/leave/list",
					{ completedFrom: (0, import_dayjs_min.default)(today).subtract(90, "day").format("YYYY-MM-DD") }
				],
				["Training", "/training-assign/history"],
				["Sports", "/sports/applications"],
				[
					"Exchange",
					"/replacement/duty-switch/exchange-requests",
					{ status: "All" }
				],
				[
					"Replacement",
					"/replacement/history",
					{ employeeId: user?.employeeId || localStorage.getItem("crewEmployeeId") }
				]
			].map(([type, endpoint, params]) => [
				type,
				() => api.get(endpoint, { params }).then((r) => (r.data || []).map((row) => ({
					...row,
					kind: type
				}))),
				null
			])
		];
		Promise.allSettled(tasks.map(([, fetch]) => fetch())).then((results) => {
			if (!active) return;
			const failures = [], rows = [];
			results.forEach((result, index) => {
				const [label, , setValue] = tasks[index];
				if (result.status === "fulfilled") {
					if (setValue) setValue(result.value || []);
					else rows.push(...result.value);
				} else {
					failures.push(label);
					if (setValue) setValue(label === "Approval access" ? {} : []);
				}
			});
			setRecords(rows.map((row) => row.kind === "Replacement" ? {
				...row,
				employeeId: user?.employeeId || localStorage.getItem("crewEmployeeId")
			} : row));
			setErrors(failures);
			setLoading(false);
		});
		const timer = window.setInterval(refresh, 6e4);
		window.addEventListener("crew-workflows-changed", refresh);
		return () => {
			active = false;
			window.clearInterval(timer);
			window.removeEventListener("crew-workflows-changed", refresh);
		};
	}, [
		dates,
		today,
		refresh,
		refreshKey,
		user?.employeeId,
		demo
	]);
	(0, import_react.useEffect)(() => {
		if (demo) {
			setEvents(demoEvents(month));
			setEventLoading(false);
			setEventError("");
			return;
		}
		let active = true;
		setEventLoading(true);
		setEventError("");
		crewApi.calendarEvents(month.startOf("month").format("YYYY-MM-DD"), month.endOf("month").format("YYYY-MM-DD")).then((data) => {
			if (active) setEvents(data || []);
		}).catch(() => {
			if (active) {
				setEvents([]);
				setEventError("Events could not be loaded.");
			}
		}).finally(() => {
			if (active) setEventLoading(false);
		});
		return () => {
			active = false;
		};
	}, [
		month,
		refreshKey,
		demo
	]);
	const actor = demo ? demoEmployeeId : String(user?.employeeId || localStorage.getItem("crewEmployeeId") || localStorage.getItem("employeeId") || "");
	const owns = (row) => String(row.employeeId || row.requesterEmployeeId || row.requesterId || row.firstEmployee?.employeeId || row.firstEmployeeId || "") === actor || String(row.secondEmployee?.employeeId || "") === actor;
	const statusOf = (row) => row.finalStatus || row.status || "Recorded";
	const dateOf = (row) => row.startDate || row.date || row.sourceDate || "";
	const endOf = (row) => row.endDate || row.destinationDate || dateOf(row);
	const approvalKeys = [
		"leaveApproval",
		"trainingApproval",
		"sportsApproval",
		"exchangeApproval",
		"leaveReplacement",
		"trainingAssignment"
	];
	const isAdmin = String(user?.role || "").toLowerCase() === "admin" || user?.isAdmin === true || String(user?.employeeId || "") === "50041";
	const pendingDutyNotifsCount = dutyNotifs.filter((n) => n.status === "Pending" && (n.canAccept || n.canDeny)).length;
	const approvalAccess = isAdmin || approvalKeys.some((key) => actions[key]?.enabled) || actions.delegate?.enabled || pendingDutyNotifsCount > 0;
	const pendingApprovals = approvalKeys.reduce((sum, key) => {
		if (key === "leaveReplacement") return sum + Math.max(Number(actions[key]?.pending || 0), pendingDutyNotifsCount);
		return sum + Number(actions[key]?.pending || 0);
	}, 0);
	const clubRecords = (rows) => [...groupLeaveApplications(rows.filter((row) => row.kind === "Leave")).map((application) => {
		const anchor = (application.rows || []).filter((r) => ![
			"Rejected",
			"Cancelled",
			"Canceled",
			"Withdrawn"
		].includes(r.finalStatus))[0] || application.anchor;
		return {
			...anchor,
			...application,
			anchor,
			finalStatus: anchor?.finalStatus || application.finalStatus,
			kind: "Leave"
		};
	}), ...rows.filter((row) => row.kind !== "Leave")];
	const pendingMine = clubRecords(records.filter((row) => owns(row) && isPending(statusOf(row)) && endOf(row) >= (0, import_dayjs_min.default)(today).subtract(2, "day").format("YYYY-MM-DD"))).length;
	const visibleRecords = clubRecords(records.filter((row) => (kind === "All" || row.kind === kind) && (recordStatus === "All" || (recordStatus === "Pending" ? isPending(statusOf(row)) : statusOf(row) === recordStatus)) && (scope === "all" || owns(row)) && (popup !== "tracking" || ![
		"Rejected",
		"Cancelled",
		"Canceled",
		"Withdrawn"
	].includes(statusOf(row)) && endOf(row) >= (0, import_dayjs_min.default)(today).subtract(2, "day").format("YYYY-MM-DD")) && `${row.employeeName || row.name || ""} ${row.kind} ${row.trainingName || row.sportsName || row.eventName || row.leaveType || ""} ${dateOf(row)} ${statusOf(row)}`.toLowerCase().includes(search.toLowerCase()))).filter((row) => popup !== "history" || (!historyFrom || endOf(row) >= historyFrom) && (!historyTo || dateOf(row) <= historyTo)).sort((a, b) => dateOf(b).localeCompare(dateOf(a)));
	const openRecords = (type) => {
		setKind("All");
		setSearch("");
		setScope("mine");
		setRecordStatus("All");
		setPopup(type);
	};
	const requestMutation = (action, row, dates = []) => {
		setMutationError("");
		setMutation({
			action,
			row,
			dates
		});
	};
	const performMutation = async () => {
		setSaving(true);
		setMutationError("");
		try {
			if (demo) {
				setRecords((rows) => rows.map((row) => row.kind === "Leave" && (mutation.action === "cancel-group" ? (mutation.row.leaveGroupId ? row.leaveGroupId === mutation.row.leaveGroupId : row.employeeId === mutation.row.employeeId) && mutation.dates.includes(row.date) : row.id === mutation.row.id) ? {
					...row,
					finalStatus: mutation.action === "withdraw" ? "Withdrawn" : "Cancelled",
					canCancel: false
				} : row));
				setMutation(null);
				return;
			}
			if (mutation.action === "cancel-group") await api.put("/leave/cancel-group", {
				leaveId: mutation.row.id,
				leaveGroupId: mutation.row.leaveGroupId,
				dates: mutation.dates
			});
			else await api.put(`/leave/${mutation.action}/${mutation.row.id}`);
			setMutation(null);
			refresh();
			window.dispatchEvent(new Event("crew-workflows-changed"));
			localStorage.setItem("crew-workflows-changed", String(Date.now()));
		} catch (failure) {
			setMutationError(failure.response?.data?.detail || failure.message || "The application could not be updated.");
		} finally {
			setSaving(false);
		}
	};
	const monthCells = Array.from({ length: 42 }, (_, index) => month.startOf("month").subtract((month.startOf("month").day() + 6) % 7, "day").add(index, "day"));
	const totalLeaves = leaveStats.reduce((sum, row) => sum + Number(row.count || 0), 0);
	const maxLeave = Math.max(...leaveStats.map((row) => Number(row.count || 0)), 1);
	const maxReplacement = Math.max(...leaderboard.map((row) => Number(row.value || 0)), 1);
	const quickActions = [
		{
			number: 1,
			title: "Apply",
			subtitle: "(Leave, training, sports & Exchange)",
			icon: Plus,
			color: "#087E78",
			bg: "#E6F5F1",
			click: () => setPopup("apply"),
			foot: "Start an application"
		},
		{
			number: 2,
			title: "Approval",
			subtitle: "(for Reporting officer only)",
			icon: CheckCheck,
			color: "#BA841B",
			bg: "#FFF5DC",
			disabled: !approvalAccess && (loading || errors.includes("Approval access")),
			click: () => approvalAccess ? setPopup("approval") : !loading && setPopup("restricted"),
			count: approvalAccess ? pendingApprovals : 0,
			foot: approvalAccess ? "Awaiting your decision" : loading ? "Checking approval access..." : errors.includes("Approval access") ? "Approval access unavailable" : "Access Restricted"
		},
		{
			number: 3,
			title: "Tracking",
			subtitle: "(for all application)",
			icon: ClipboardList,
			color: "#7760CD",
			bg: "#F0EBFC",
			click: () => openRecords("tracking"),
			count: pendingMine,
			foot: "Your pending applications"
		},
		{
			number: 4,
			title: "History",
			subtitle: "(for all application)",
			icon: History,
			color: "#B46D83",
			bg: "#FAEDF2",
			click: () => openRecords("history"),
			foot: "Records & cancellation"
		},
		{
			number: 11,
			title: "Report",
			subtitle: "Employee & period analysis",
			icon: ClipboardList,
			color: "#426B8D",
			bg: "#EAF3F8",
			click: () => navigate("/crew/reports"),
			foot: "Open crew reports"
		},
		{
			number: 5,
			title: "Admin",
			subtitle: "(Master & System Settings)",
			icon: Settings2,
			color: "#3B4263",
			bg: "#ECEEF5",
			click: () => setAdminModalOpen(true),
			foot: "Admin modules & controls"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			p: {
				xs: 1.5,
				md: 3
			},
			background: "#F5F7F9",
			minHeight: "100%",
			color: "#233442"
		},
		children: [
			demo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "info",
				sx: { mb: 2 },
				children: "Interactive sample preview · No login or database needed. All names, duties and counts are sample data."
			}),
			errors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
				severity: "warning",
				sx: { mb: 2 },
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: refresh,
					children: "Retry"
				}),
				children: [
					"Could not load: ",
					errors.join(", "),
					". Other available sections remain usable."
				]
			}),
			dutyNotifs.some((n) => n.canAccept || n.canDeny) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				elevation: 0,
				sx: {
					p: 1.5,
					mb: 2,
					borderRadius: 3,
					bgcolor: "#FFFBEB",
					border: "1px solid #FCD34D",
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: 2,
					flexWrap: "wrap",
					boxShadow: "0 4px 12px rgba(245, 158, 11, 0.12)"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					alignItems: "center",
					spacing: 1.5,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							width: 38,
							height: 38,
							borderRadius: "50%",
							bgcolor: "#FEF3C7",
							color: "#B45309",
							display: "grid",
							placeItems: "center",
							border: "1px solid #FCD34D"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeftRight, { size: 20 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						fontSize: 13.5,
						fontWeight: 900,
						color: "#92400E",
						children: dutyNotifs.some((n) => n.canDeny) ? "Duty Replacement Pending Your Review" : "Duty Replacement Pending Your Acceptance"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						fontSize: 11.5,
						color: "#78350F",
						children: dutyNotifs.filter((n) => n.canAccept || n.canDeny).map((n) => `${n.employeeName} (${(0, import_dayjs_min.default)(n.date).format("DD-MMM")} · ${n.assignedDuty})`).join(", ")
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
					direction: "row",
					spacing: 1,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "small",
						variant: "contained",
						onClick: () => setDutyFullListOpen(true),
						sx: {
							bgcolor: "#D97706",
							"&:hover": { bgcolor: "#B45309" },
							textTransform: "none",
							fontWeight: 900,
							fontSize: 12,
							borderRadius: 2,
							px: 1.8
						},
						children: dutyNotifs.some((n) => n.canDeny) ? "Review & Decide (Accept / Deny) ↗" : "Review & Accept Duty ↗"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					display: "grid",
					gridTemplateColumns: {
						xs: "1fr",
						xl: "minmax(0,1fr) 360px"
					},
					gap: 2.2,
					alignItems: "start"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: { minWidth: 0 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							display: "grid",
							gridTemplateColumns: {
								xs: "repeat(2,minmax(0,1fr))",
								md: "repeat(6,minmax(0,1fr))"
							},
							gap: 1,
							mb: 1.8
						},
						children: quickActions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: item.click,
							disabled: item.disabled,
							sx: {
								display: "flex",
								flexDirection: "column",
								alignItems: "stretch",
								textAlign: "left",
								textTransform: "none",
								p: 1.2,
								minHeight: 120,
								borderRadius: "20px",
								color: item.color,
								bgcolor: item.bg,
								border: `1px solid ${item.color}16`,
								transition: "transform .18s,box-shadow .18s",
								"&:hover": {
									bgcolor: item.bg,
									transform: "translateY(-3px)",
									boxShadow: `0 8px 20px ${item.color}15`
								}
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										display: "flex",
										alignItems: "center",
										justifyContent: "space-between",
										mb: 1
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
										size: 19,
										strokeWidth: 1.7
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 10,
											opacity: .65
										},
										children: String(item.number).padStart(2, "0")
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 15,
										fontWeight: 850,
										color: "#263746"
									},
									children: item.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 9,
										lineHeight: 1.5,
										minHeight: 27,
										mt: .3,
										color: "#71808E"
									},
									children: item.subtitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										display: "flex",
										alignItems: "center",
										gap: .5,
										mt: 1.2
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 9,
											flex: 1
										},
										children: item.foot
									}), item.count > 0 || item.number === 2 && approvalAccess ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: item.count,
										sx: {
											bgcolor: "#FFF",
											color: item.color,
											fontWeight: 950,
											fontSize: item.number === 2 ? 20 : 13,
											height: item.number === 2 ? 34 : 24,
											minWidth: item.number === 2 ? 42 : 24
										}
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 13 })]
								})
							]
						}, item.number))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							display: "grid",
							gridTemplateColumns: {
								xs: "1fr",
								lg: "minmax(0,1.65fr) minmax(280px,1fr)"
							},
							gap: 2.2,
							alignItems: "start"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: 2.2,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								sx: {
									...card,
									p: 0,
									overflow: "hidden"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											px: 2.3,
											pt: 2.3
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
											number: 7,
											title: "Roster Calendar",
											note: "Yesterday through the next 7 days",
											action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
												"aria-label": "Open full roster calendar",
												onClick: () => navigate("/crew/calendar"),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 17 })
											})
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											overflow: "auto",
											maxHeight: 640
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											component: "table",
											"data-crew-table-tools": "off",
											sx: {
												width: "100%",
												borderCollapse: "collapse",
												minWidth: 520,
												fontSize: 10,
												"& th,& td": {
													borderBottom: "1px solid #EFF2F5",
													p: .75,
													textAlign: "center"
												}
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
												component: "th",
												sx: {
													position: "sticky",
													top: 0,
													left: 0,
													zIndex: 3,
													bgcolor: "#FFF",
													width: 130,
													textAlign: "left !important",
													pl: "18px !important"
												},
												children: "Personnel"
											}), dates.map((date) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												component: "th",
												sx: {
													position: "sticky",
													top: 0,
													zIndex: 2,
													bgcolor: date === today ? "#EAF6F0" : "#FFF",
													color: date === today ? "#11806A" : "#788594",
													fontWeight: 600
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: { fontSize: 8.5 },
													children: date === today ? "Today" : (0, import_dayjs_min.default)(date).format("ddd")
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 12,
														fontWeight: 850
													},
													children: (0, import_dayjs_min.default)(date).format("DD")
												})]
											}, date))] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RosterGroup, {
												group,
												dates,
												onOpen: () => navigate("/crew/calendar")
											}, group.groupId || group.groupName)) })]
										})
									}),
									!groups.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											p: 5,
											textAlign: "center",
											color: "#83909E"
										},
										children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 22 }) : "No roster available for this period."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										spacing: 1.2,
										sx: {
											p: 1.7,
											borderTop: "1px solid #EDF1F4"
										},
										flexWrap: "wrap",
										children: [Object.entries(shifts).map(([key, tone]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												fontSize: 9,
												color: tone.color
											},
											children: [
												key,
												" · ",
												tone.name
											]
										}, key)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 9,
												color: "#B7791D"
											},
											children: "Amber · Pending"
										})]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
								onClick: () => setDutyFullListOpen(true),
								sx: {
									...card,
									p: 1.8,
									borderRadius: "20px",
									cursor: "pointer",
									transition: "all .18s ease",
									"&:hover": {
										transform: "translateY(-2px)",
										boxShadow: "0 8px 24px rgba(0,0,0,0.08)"
									},
									...dutyNotifs.some(isDenialActive) ? {
										border: "2px solid #DC2626",
										bgcolor: "#FEF2F2",
										animation: "adminDenialBlink 1.4s ease-in-out infinite",
										"@keyframes adminDenialBlink": {
											"0%, 100%": {
												opacity: 1,
												borderColor: "#DC2626",
												boxShadow: "0 0 16px rgba(220, 38, 38, 0.75)",
												backgroundColor: "#FEF2F2"
											},
											"50%": {
												opacity: .35,
												borderColor: "#EF4444",
												boxShadow: "0 0 4px rgba(220, 38, 38, 0.2)",
												backgroundColor: "#FFF"
											}
										},
										"@media (prefers-reduced-motion: reduce)": { animation: "none" }
									} : { bgcolor: "#FFFFFF" }
								},
								children: dutyNotifs.some(isDenialActive) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { children: dutyNotifs.filter(isDenialActive).slice(0, 1).map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: {
											xs: "column",
											sm: "row"
										},
										alignItems: { sm: "center" },
										justifyContent: "space-between",
										spacing: 1,
										sx: { mb: 1 },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											alignItems: "center",
											spacing: 1,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: "⚠️ DUTY DENIED",
												sx: {
													height: 22,
													fontSize: "0.7rem",
													fontWeight: 950,
													bgcolor: "#DC2626",
													color: "#FFF",
													letterSpacing: .5
												}
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												fontSize: 12,
												color: "#991B1B",
												fontWeight: 900,
												children: (0, import_dayjs_min.default)(n.date).format("DD-MMM-YYYY")
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											spacing: .75,
											alignItems: "center",
											children: [
												dutyNotifs.filter(isDenialActive).length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: `+${dutyNotifs.filter(isDenialActive).length - 1} more unread`,
													sx: {
														height: 22,
														fontSize: "0.68rem",
														fontWeight: 850,
														bgcolor: "#FEE2E2",
														color: "#991B1B"
													}
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "small",
													variant: "outlined",
													onClick: (e) => {
														e.stopPropagation();
														handleMarkDenialRead(n._id);
													},
													sx: {
														fontSize: 11,
														fontWeight: 850,
														textTransform: "none",
														color: "#03624C",
														borderColor: "#86EFAC",
														bgcolor: "#F0FDF4",
														"&:hover": { bgcolor: "#DCFCE7" }
													},
													children: "Mark Read ✓"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "small",
													variant: "outlined",
													onClick: (e) => {
														e.stopPropagation();
														setDutyFullListOpen(true);
													},
													sx: {
														fontSize: 11,
														fontWeight: 850,
														textTransform: "none",
														color: "#991B1B",
														borderColor: "#FCA5A5",
														bgcolor: "#FFF",
														"&:hover": { bgcolor: "#FEE2E2" }
													},
													children: "View Full List (Pop-up) ↗"
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											display: "grid",
											gridTemplateColumns: {
												xs: "1fr",
												md: "1.4fr 1fr 1.6fr"
											},
											gap: 1.5,
											alignItems: "center",
											bgcolor: "rgba(255, 255, 255, 0.85)",
											p: 1.2,
											borderRadius: 2
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												fontSize: 13,
												fontWeight: 900,
												color: "#991B1B",
												children: [
													n.assignedDuty,
													" Shift — ",
													n.employeeName
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												fontSize: 10.5,
												color: "#7F1D1D",
												fontWeight: 750,
												children: ["Emp ID: ", n.employeeId]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												fontSize: 11,
												color: "#7F1D1D",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Denied By:" }),
													" ",
													n.deniedByRole || "Reporting/HOD Officer"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												fontSize: 10,
												color: "#991B1B",
												children: [
													"(",
													n.deniedBy,
													")"
												]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												fontSize: 11,
												color: "#991B1B",
												sx: {
													fontStyle: "italic",
													bgcolor: "#FEE2E2",
													p: .6,
													borderRadius: 1.5
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Reason:" }),
													" ",
													n.reason || "Unable to perform assigned duty"
												]
											}) })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: {
											xs: "column",
											sm: "row"
										},
										alignItems: { sm: "center" },
										justifyContent: "space-between",
										spacing: 1,
										sx: {
											mt: 1.2,
											pt: 1,
											borderTop: "1px dashed #FECACA"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											spacing: .8,
											alignItems: "center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												fontSize: 11,
												fontWeight: 850,
												color: "#7F1D1D",
												children: "Activation Process:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: activationProcessMode === "auto_sequential" ? "Auto Sequential (Cron Active)" : "Manual Sequential",
												onClick: (e) => {
													e.stopPropagation();
													handleToggleActivationProcess(activationProcessMode === "auto_sequential" ? "manual" : "auto_sequential");
												},
												sx: {
													height: 22,
													fontSize: "0.68rem",
													fontWeight: 900,
													cursor: "pointer",
													bgcolor: activationProcessMode === "auto_sequential" ? "#DCFCE7" : "#FEE2E2",
													color: activationProcessMode === "auto_sequential" ? "#166534" : "#991B1B",
													border: `1px solid ${activationProcessMode === "auto_sequential" ? "#86EFAC" : "#FCA5A5"}`
												}
											})]
										}), isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											spacing: 1,
											alignItems: "center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "outlined",
												onClick: (e) => {
													e.stopPropagation();
													navigate(`/crew/replacement?tab=duty&date=${n.date}&shift=${n.assignedDuty}`);
												},
												sx: {
													fontSize: 11,
													fontWeight: 850,
													textTransform: "none",
													color: "#1E3A8A",
													borderColor: "#93C5FD",
													bgcolor: "#EFF6FF",
													"&:hover": { bgcolor: "#DBEAFE" }
												},
												children: "Allocate Another Duty ↗"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "contained",
												disabled: reallocatingId === n._id,
												onClick: (e) => {
													e.stopPropagation();
													handleAutoReallocate(n._id);
												},
												sx: {
													fontSize: 11,
													fontWeight: 900,
													textTransform: "none",
													bgcolor: "#DC2626",
													"&:hover": { bgcolor: "#B91C1C" }
												},
												children: reallocatingId === n._id ? "Allocating..." : "Auto Sequential Allocate ⚡"
											})]
										})]
									})
								] }, `denied-bar-${n._id}`)) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: {
										xs: "column",
										sm: "row"
									},
									alignItems: "center",
									justifyContent: "space-between",
									spacing: 1.5,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										alignItems: "center",
										spacing: 1.2,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
											sx: {
												width: 34,
												height: 34,
												borderRadius: "10px",
												bgcolor: "#EAF2FB",
												color: "#2563EB",
												display: "grid",
												placeItems: "center"
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeftRight, { size: 18 })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											fontSize: 13,
											fontWeight: 900,
											color: "#1E293B",
											children: "Duty Assignments & Approvals"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											fontSize: 10.5,
											color: "#64748B",
											children: "Accept or deny replacement duties"
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										alignItems: "center",
										spacing: 1,
										flexWrap: "wrap",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: `${dutyNotifs.filter((n) => n.status === "Pending").length} Pending`,
												sx: {
													height: 22,
													fontSize: "0.68rem",
													fontWeight: 850,
													bgcolor: dutyNotifs.some((n) => n.status === "Pending") ? "#FEF3C7" : "#F1F5F9",
													color: dutyNotifs.some((n) => n.status === "Pending") ? "#92400E" : "#64748B"
												}
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: `${dutyNotifs.filter((n) => n.status === "Accepted").length} Accepted`,
												sx: {
													height: 22,
													fontSize: "0.68rem",
													fontWeight: 850,
													bgcolor: "#DCFCE7",
													color: "#166534"
												}
											}),
											dutyNotifs.find((n) => n.canAccept) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "contained",
												onClick: (e) => {
													e.stopPropagation();
													handleAcceptDuty(dutyNotifs.find((n) => n.canAccept)._id);
												},
												sx: {
													py: .3,
													px: 1.2,
													fontSize: 10.5,
													fontWeight: 900,
													bgcolor: "#16A34A",
													"&:hover": { bgcolor: "#15803D" },
													textTransform: "none"
												},
												children: "Accept Duty"
											}),
											dutyNotifs.find((n) => n.canDeny) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "outlined",
												color: "error",
												onClick: (e) => {
													e.stopPropagation();
													handleOpenDenyDialog(dutyNotifs.find((n) => n.canDeny));
												},
												sx: {
													py: .3,
													px: 1.2,
													fontSize: 10.5,
													fontWeight: 900,
													borderColor: "#DC2626",
													color: "#DC2626",
													"&:hover": {
														bgcolor: "#FEE2E2",
														borderColor: "#B91C1C"
													},
													textTransform: "none"
												},
												children: "Deny Duty"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "outlined",
												onClick: (e) => {
													e.stopPropagation();
													setDutyFullListOpen(true);
												},
												sx: {
													py: .3,
													px: 1.2,
													fontSize: 11,
													fontWeight: 850,
													textTransform: "none",
													borderColor: "#CBD5E1",
													color: "#334155",
													"&:hover": { bgcolor: "#F1F5F9" }
												},
												children: "View Full List ↗"
											})
										]
									})]
								})
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: 2.2,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								sx: card,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
										number: 8,
										title: "Leader Board",
										note: "Replacement duties · last 60 days"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
										spacing: 1.6,
										children: leaderboard.slice(0, 5).map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											spacing: 1,
											alignItems: "center",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
													sx: {
														width: 26,
														height: 26,
														borderRadius: "9px",
														bgcolor: index === 0 ? "#FFF2D4" : "#F2F5F8",
														color: index === 0 ? "#B88624" : "#8C97A4",
														display: "grid",
														placeItems: "center",
														fontSize: 11
													},
													children: index === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { size: 14 }) : String(index + 1).padStart(2, "0")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													noWrap: true,
													sx: {
														flex: 1,
														fontSize: 11,
														fontWeight: 750
													},
													children: row.name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 14,
														fontWeight: 850
													},
													children: row.value
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
											sx: {
												mt: .8,
												ml: 4.3,
												height: 5,
												bgcolor: "#F1F4F6",
												borderRadius: 9
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
												height: "100%",
												width: `${Number(row.value || 0) / maxReplacement * 100}%`,
												bgcolor: index === 0 ? "#0D9685" : "#B0DCD1",
												borderRadius: 9
											} })
										})] }, `${row.name}-${index}`))
									}),
									!leaderboard.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
										loading,
										text: "No replacement duties recorded."
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								sx: card,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
										number: 9,
										title: "Stat of leave",
										note: (0, import_dayjs_min.default)(today).format("MMMM YYYY · Group wise")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										spacing: 1,
										alignItems: "baseline",
										sx: { mb: 2 },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 30,
												fontWeight: 850,
												letterSpacing: -1
											},
											children: totalLeaves
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												color: "#929DA9",
												fontSize: 10
											},
											children: "leave days"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											display: "flex",
											gap: 1.2,
											height: 160,
											alignItems: "end",
											overflowX: "auto"
										},
										children: leaveStats.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
											title: `${row.group}: ${row.count} leave days`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
												sx: {
													minWidth: 38,
													flex: 1,
													height: "100%",
													display: "flex",
													flexDirection: "column",
													justifyContent: "end",
													alignItems: "center"
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															fontSize: 10,
															color: "#6F7C8A",
															mb: .5
														},
														children: row.count
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
														width: "75%",
														maxWidth: 42,
														height: `${Number(row.count || 0) / maxLeave * 115}px`,
														bgcolor: [
															"#8EBCB0",
															"#A69BDE",
															"#E4C681",
															"#93BED8"
														][index % 4],
														borderRadius: "7px 7px 2px 2px"
													} }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														noWrap: true,
														sx: {
															fontSize: 8.5,
															maxWidth: 55,
															mt: 1
														},
														children: row.group || "Group"
													})
												]
											})
										}, `${row.group}-${index}`))
									}),
									!leaveStats.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
										loading,
										text: "No leave data this month."
									})
								]
							})]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					spacing: 2.2,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						sx: card,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
								number: 6,
								title: "Event Calendar",
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
									"aria-label": "Open event calendar",
									onClick: () => navigate("/crew/calendar?view=events"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 16 })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								alignItems: "center",
								justifyContent: "space-between",
								sx: { mb: 1.4 },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
										size: "small",
										"aria-label": "Previous month",
										onClick: () => setMonth((value) => value.subtract(1, "month")),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 16 })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 12,
											fontWeight: 800
										},
										children: month.format("MMMM YYYY")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
										size: "small",
										"aria-label": "Next month",
										onClick: () => setMonth((value) => value.add(1, "month")),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 16 })
									})
								]
							}),
							eventError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "warning",
								sx: { fontSize: 10 },
								children: eventError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									display: "grid",
									gridTemplateColumns: "repeat(7,1fr)",
									gap: .5,
									opacity: eventLoading ? .5 : 1
								},
								children: [[
									"M",
									"T",
									"W",
									"T",
									"F",
									"S",
									"S"
								].map((day, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										textAlign: "center",
										fontSize: 9,
										color: "#A0A9B3",
										mb: .6
									},
									children: day
								}, index)), monthCells.map((date) => {
									const key = date.format("YYYY-MM-DD"), dayEvents = events.filter((event) => event.startDate <= key && (event.endDate || event.startDate) >= key), inMonth = date.month() === month.month();
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
										title: dayEvents.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { children: dayEvents.map((event, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: { fontSize: 11 },
											children: [
												event.title,
												" · ",
												event.kind,
												event.detail ? ` · ${event.detail}` : ""
											]
										}, index)) }) : date.format("DD-MMM-YYYY"),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											onClick: () => navigate("/crew/calendar?view=events"),
											"aria-label": `${date.format("DD-MMM-YYYY")}${dayEvents.length ? `, ${dayEvents.map((event) => event.title).join(", ")}` : ""}`,
											sx: {
												minWidth: 0,
												height: 31,
												p: 0,
												borderRadius: "10px",
												flexDirection: "column",
												fontSize: 11,
												color: key === today ? "#FFF" : dayEvents.length ? palette[dayEvents[0].kind] : "#536170",
												bgcolor: key === today ? "#188F7B" : dayEvents.length ? `${palette[dayEvents[0].kind] || "#8B5CF6"}12` : "transparent",
												opacity: inMonth ? 1 : .28,
												"&:hover": {
													bgcolor: "#DDEFE8",
													color: "#233442"
												}
											},
											children: [date.date(), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
												sx: {
													display: "flex",
													gap: "2px"
												},
												children: [...new Set(dayEvents.map((event) => event.kind))].map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
													width: 3,
													height: 3,
													borderRadius: "50%",
													bgcolor: palette[type]
												} }, type))
											})]
										})
									}, key);
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
								direction: "row",
								spacing: 1.4,
								sx: { mt: 2 },
								children: Object.entries(palette).map(([label, color]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									alignItems: "center",
									spacing: .5,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
										width: 5,
										height: 5,
										bgcolor: color,
										borderRadius: "50%"
									} }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 8.5,
											color: "#87929F",
											textTransform: "capitalize"
										},
										children: label
									})]
								}, label))
							}),
							actions.specialEventRoster?.enabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								fullWidth: true,
								size: "small",
								onClick: () => demo ? setDemoWorkspace("special-event") : navigate("/crew/special-events"),
								sx: {
									mt: 1.5,
									textTransform: "none"
								},
								children: "Special Event roster"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						sx: card,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
							number: 10,
							title: "Upcoming shift",
							note: "From tomorrow · next 5 days"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								maxHeight: 560,
								overflowY: "auto",
								pr: .5
							},
							children: Array.from({ length: 5 }, (_, i) => (0, import_dayjs_min.default)(today).add(i + 1, "day").format("YYYY-MM-DD")).map((date) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: { mb: 2.2 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 14,
										fontWeight: 800,
										color: "#536170",
										mb: 1.5
									},
									children: (0, import_dayjs_min.default)(date).format("ddd, DD MMM")
								}), [
									"M",
									"E",
									"N"
								].map((code) => {
									const people = upcomingShiftPeople(groups, date, code, shortShift);
									const shiftLeaders = people.filter((person) => person.IsSIC);
									const crewMembers = people.filter((person) => !shiftLeaders.includes(person));
									const vacancies = groups.flatMap((group) => (group.employees || []).filter((person) => {
										const duty = person.duties?.[date] || {};
										return shortShift(duty.originalShift || duty.shift) === code && duty.replacementRequired && !duty.replacementEmployee?.employeeId && !duty.replacementEmployee?.name;
									}));
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
										sx: {
											display: "flex",
											alignItems: "start",
											gap: 1.5,
											mb: 1.5,
											p: 1.3,
											bgcolor: shifts[code].bg,
											borderRadius: 3
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
											sx: {
												width: 42,
												height: 48,
												flexShrink: 0,
												borderRadius: "10px",
												bgcolor: shifts[code].bg,
												color: shifts[code].color,
												display: "grid",
												placeItems: "center",
												fontWeight: 850,
												fontSize: 20
											},
											children: code
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: {
												borderLeft: `2px solid ${shifts[code].color}70`,
												pl: 1,
												minWidth: 0
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													sx: {
														fontSize: 15,
														fontWeight: 800
													},
													children: [shiftLeaders.length ? shiftLeaders.map((person) => person.name || person.employeeId).join(" / ") : loading ? "Loading..." : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														onClick: () => demo ? setDemoWorkspace("/crew/setup") : navigate("/crew/setup"),
														sx: {
															p: 0,
															minWidth: 0,
															fontSize: 15,
															fontWeight: 850,
															color: shifts[code].color,
															textTransform: "none"
														},
														children: "Assign SIC"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
														component: "span",
														sx: {
															ml: .6,
															color: "#9AA4AE",
															fontSize: 12,
															fontWeight: 650
														},
														children: people.length
													})]
												}),
												vacancies.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													"aria-label": `Replacement required: ${vacancies.length}, ${date}, ${shifts[code].name}`,
													onClick: () => navigate("/crew/calendar?filter=coverage"),
													sx: {
														display: "block",
														mt: .7,
														p: .6,
														fontSize: 12,
														fontWeight: 950,
														textTransform: "none",
														color: "#B42318",
														bgcolor: "#FFE4DE",
														animation: "replacementBlink 1.8s ease-in-out infinite",
														"@keyframes replacementBlink": {
															"0%,100%": { opacity: 1 },
															"50%": { opacity: .45 }
														},
														"@media (prefers-reduced-motion: reduce)": { animation: "none" }
													},
													children: [
														"Replacement required: ",
														vacancies.length,
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															sx: { fontSize: 10 },
															children: vacancies.map((person) => compactName(person.name || person.employeeId)).join(", ")
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 13,
														lineHeight: 1.7,
														color: "#465663",
														mt: .3
													},
													children: crewMembers.length ? crewMembers.map((person, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
														component: "span",
														children: [index > 0 && " / ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
															title: person.isReplacement ? `Replacement for ${person.replacementFor?.name || person.replacementFor?.employeeId || "duty coverage"}` : person.name || person.employeeId,
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
																component: "span",
																sx: person.isReplacement ? {
																	color: "#7252BD",
																	fontWeight: 850
																} : {},
																children: [compactName(person.name || person.employeeId), person.isReplacement && " (Replacement)"]
															})
														})]
													}, person.employeeId || person.name)) : loading ? "Loading..." : people.length ? "SIC on duty" : "No personnel scheduled"
												})
											]
										})]
									}, code);
								})]
							}, date))
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				PaperProps: { sx: popupPaper },
				open: Boolean(mutation),
				onClose: () => !saving && setMutation(null),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: mutation?.action === "withdraw" ? "Withdraw application?" : "Cancel leave?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: { mb: 2 },
						children: [
							mutation?.row.name || mutation?.row.employeeName,
							" · ",
							mutation?.row.date,
							mutation?.dates.length > 0 ? ` · ${mutation.dates.length} date(s): ${mutation.dates.join(", ")}` : ""
						]
					}),
					mutationError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: "error",
						sx: { mb: 2 },
						children: mutationError
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: saving,
							onClick: () => setMutation(null),
							children: "Keep application"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: saving,
							color: "warning",
							variant: "contained",
							onClick: performMutation,
							children: saving ? "Saving…" : "Confirm"
						})]
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				PaperProps: { sx: popupPaper },
				open: demo && (Boolean(demoWorkspace) || popup === "apply"),
				onClose: () => {
					setDemoWorkspace("");
					if (popup === "apply") setPopup("");
				},
				fullWidth: true,
				maxWidth: "md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center"
					},
					children: [demoWorkspace ? demoWorkspace.includes("operations") ? "Approval preview" : demoWorkspace.includes("view=events") ? "Event calendar preview" : "Crew workspace preview" : popup === "apply" ? "New crew application" : "Replacement", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						"aria-label": "Close sample workspace",
						onClick: () => {
							setDemoWorkspace("");
							if (popup === "apply") setPopup("");
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					children: demo && (demoWorkspace || popup === "apply") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashDemoWorkspace, {
						workspace: demoWorkspace || popup,
						groups,
						records,
						events,
						onSubmit: (row) => setRecords((rows) => [{
							...row,
							id: `demo-${Date.now()}`,
							employeeId: "DEMO101",
							employeeName: "Anil Sharma",
							status: "Pending",
							...row.kind === "Leave" ? {
								finalStatus: "Applied",
								sicApprovalStatus: "Pending",
								isOwner: true,
								canCancel: true
							} : {}
						}, ...rows])
					}, demoWorkspace || popup)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				PaperProps: { sx: popupPaper },
				open: !demo && Boolean(trainingReview),
				onClose: () => setTrainingReview(""),
				fullWidth: true,
				maxWidth: "md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						justifyContent: "space-between"
					},
					children: ["Training details & management", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						"aria-label": "Close training review",
						onClick: () => setTrainingReview(""),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					children: !demo && trainingReview && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrainingCalendarReview, {
						requestId: trainingReview,
						onChanged: refresh,
						onReplacement: () => navigate("/crew/calendar?filter=coverage")
					})
				})]
			}),
			!demo && popup === "apply" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrewCalendar, {
				applicationOnly: true,
				onApplicationClose: () => {
					setPopup("");
					refresh();
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				PaperProps: { sx: popupPaper },
				open: popup === "replacement",
				onClose: () => setPopup(""),
				fullWidth: true,
				maxWidth: "lg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between"
					},
					children: ["Replacement", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						"aria-label": "Close replacement",
						onClick: () => setPopup(""),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					dividers: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
						"aria-label": "Replacement options",
						value: replacementTab,
						onChange: (_, value) => setReplacementTab(value),
						variant: "scrollable",
						scrollButtons: "auto",
						sx: { mb: 2 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
								value: "roster",
								label: "Sequential Roster & Matrix"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
								value: "duty",
								label: "Exchange"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
								value: "leave",
								label: "Replacement by other employees"
							})
						]
					}), popup === "replacement" && (demo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashDemoWorkspace, {
						workspace: replacementTab === "duty" ? "apply-exchange" : "replacement",
						groups,
						records,
						events,
						onSubmit: (row) => setRecords((rows) => [{
							...row,
							id: `demo-${Date.now()}`,
							employeeId: "DEMO101",
							employeeName: "Anil Sharma",
							status: "Pending"
						}, ...rows])
					}, replacementTab) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReplacementManagement, { initialWorkflow: replacementTab }, replacementTab))]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				PaperProps: { sx: popupPaper },
				open: popup === "approval",
				onClose: () => setPopup(""),
				fullWidth: true,
				maxWidth: "sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center"
					},
					children: ["Approval options", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						"aria-label": "Close approval options",
						onClick: () => setPopup(""),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					dividers: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							textAlign: "center",
							mb: 3
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									width: 78,
									height: 78,
									mx: "auto",
									mb: 1.8,
									borderRadius: "50%",
									bgcolor: "#FFF2A1",
									color: "#F63B78",
									border: "4px solid #FF5D89",
									display: "grid",
									placeItems: "center",
									boxShadow: "0 0 0 10px #FFF7D8"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { size: 40 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 23,
									fontWeight: 850
								},
								children: "Ready for your review"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									color: "#7F7881",
									mt: .7
								},
								children: "Choose the approval or assignment you want to manage."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
						spacing: 1.3,
						children: approvalOptions.map((option) => {
							const count = option.key === "leaveReplacement" ? Math.max(Number(actions[option.key]?.pending || 0), dutyNotifs.filter((n) => n.status === "Pending" && (n.canAccept || n.canDeny)).length) : Number(actions[option.key]?.pending || 0);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outlined",
								endIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 18 }),
								onClick: () => {
									setPopup("");
									if (option.key === "leaveReplacement") setDutyFullListOpen(true);
									else navigate(option.path);
								},
								sx: {
									justifyContent: "space-between",
									textTransform: "none",
									fontSize: 15,
									p: 1.8,
									color: "#A82B58",
									borderColor: count > 0 ? "#FF5D89" : "#F5C9D6",
									bgcolor: count > 0 ? "#FFF0F4" : "#FFF4F7",
									"&:hover": {
										bgcolor: "#FFE6EE",
										borderColor: "#F63B78"
									}
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										display: "flex",
										alignItems: "center",
										gap: 1
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 15,
											fontWeight: count > 0 ? 850 : 700
										},
										children: option.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										component: "span",
										sx: {
											fontSize: 14,
											fontWeight: 900,
											color: count > 0 ? "#DC2626" : "#64748B"
										},
										children: [
											"(",
											count,
											")"
										]
									})]
								})
							}, option.path);
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				PaperProps: { sx: {
					...popupPaper,
					"& .MuiDialogTitle-root": {
						px: 3,
						py: 2.5,
						background: "linear-gradient(120deg,#EBF5FB,#EFF6FF)",
						fontWeight: 850
					}
				} },
				open: popup === "replacement-options",
				onClose: () => setPopup(""),
				fullWidth: true,
				maxWidth: "sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center"
					},
					children: ["Replacement & Rostering", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						"aria-label": "Close replacement options",
						onClick: () => setPopup(""),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					dividers: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							textAlign: "center",
							mb: 3
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									width: 78,
									height: 78,
									mx: "auto",
									mb: 1.8,
									borderRadius: "50%",
									bgcolor: "#E0F2FE",
									color: "#0284C7",
									border: "4px solid #38BDF8",
									display: "grid",
									placeItems: "center",
									boxShadow: "0 0 0 10px #F0F9FF"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeftRight, { size: 38 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 23,
									fontWeight: 850,
									color: "#0F172A"
								},
								children: "Replacement & Rostering"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									color: "#64748B",
									mt: .7
								},
								children: "Choose the duty replacement, exchange, or special event rostering module."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
						spacing: 1.3,
						children: replacementOptions.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outlined",
							endIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 18 }),
							onClick: () => {
								setPopup("");
								navigate(option.path);
							},
							sx: {
								justifyContent: "space-between",
								textTransform: "none",
								textAlign: "left",
								p: 1.8,
								borderRadius: "16px !important",
								color: "#0369A1",
								borderColor: "#BAE6FD",
								bgcolor: "#F0F9FF",
								"&:hover": {
									bgcolor: "#E0F2FE",
									borderColor: "#0284C7"
								}
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								alignItems: "center",
								spacing: 1,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									fontSize: 14.5,
									fontWeight: 850,
									children: option.title
								}), option.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: option.badge,
									sx: {
										height: 20,
										fontSize: 10.5,
										fontWeight: 800,
										bgcolor: "#E0F2FE",
										color: "#0369A1"
									}
								})]
							}), option.subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								fontSize: 11.5,
								color: "#64748B",
								sx: { mt: .3 },
								children: option.subtitle
							})] })
						}, option.path))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				PaperProps: { sx: popupPaper },
				open: popup === "restricted",
				onClose: () => setPopup(""),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Access Restricted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, { children: "Approval is available to reporting officers and employees with delegated approval power." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => setPopup(""),
					sx: { mt: 2 },
					children: "Close"
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				PaperProps: { sx: popupPaper },
				open: ["tracking", "history"].includes(popup),
				onClose: () => setPopup(""),
				fullWidth: true,
				maxWidth: "lg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [popup === "tracking" ? "Application Tracking" : "Application History", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 11,
							color: "#83909E"
						},
						children: popup === "tracking" ? "From D−2 through all future applications. Pending rows are amber." : "Leave, training, sports, exchange and replacement records."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						"aria-label": "Close applications",
						onClick: () => setPopup(""),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					dividers: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
							value: kind,
							onChange: (_, value) => setKind(value),
							variant: "scrollable",
							scrollButtons: "auto",
							children: ["All", ...Object.keys(destinations)].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
								value,
								label: value,
								sx: { textTransform: "none" }
							}, value))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: {
								xs: "column",
								sm: "row"
							},
							spacing: 1,
							sx: { my: 2 },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: "Search applications",
									size: "small",
									value: search,
									onChange: (event) => setSearch(event.target.value),
									sx: { flex: 1 }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									select: true,
									label: "Application status",
									size: "small",
									value: recordStatus,
									onChange: (event) => setRecordStatus(event.target.value),
									sx: { minWidth: 160 },
									children: [
										"All",
										"Pending",
										"Approved",
										"Cancelled",
										"Rejected",
										"Withdrawn"
									].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value,
										children: value === "All" ? "All statuses" : value
									}, value))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: recordStatus === "Approved" && kind === "Leave" ? "contained" : "outlined",
									onClick: () => {
										setKind("Leave");
										setRecordStatus("Approved");
									},
									children: "Approved leave"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: scope === "mine" ? "contained" : "outlined",
									onClick: () => setScope("mine"),
									children: "My applications"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: scope === "all" ? "contained" : "outlined",
									onClick: () => setScope("all"),
									children: "Authorised records"
								})
							]
						}),
						popup === "history" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: {
								xs: "column",
								sm: "row"
							},
							spacing: 1.5,
							sx: {
								mb: 2,
								p: 2,
								bgcolor: "#FFF1F4",
								borderRadius: 3
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: "History from",
									type: "date",
									size: "small",
									value: historyFrom,
									onChange: (event) => setHistoryFrom(event.target.value),
									InputLabelProps: { shrink: true }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: "History to",
									type: "date",
									size: "small",
									value: historyTo,
									onChange: (event) => setHistoryTo(event.target.value),
									InputLabelProps: { shrink: true },
									error: Boolean(historyFrom && historyTo && historyTo < historyFrom),
									helperText: historyFrom && historyTo && historyTo < historyFrom ? "End date must follow start date" : ""
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => {
										setHistoryFrom("");
										setHistoryTo("");
									},
									children: "All dates"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										alignSelf: "center",
										fontSize: 12,
										color: "#786B74"
									},
									children: [visibleRecords.length, " matching applications"]
								})
							]
						}),
						errors.some((error) => Object.keys(destinations).includes(error)) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
							severity: "warning",
							sx: { mb: 2 },
							children: "Some application records could not be loaded. Use Refresh on the dashboard to retry."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
							spacing: 1,
							children: visibleRecords.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								variant: "outlined",
								sx: {
									p: 1.6,
									borderRadius: 2,
									background: isPending(statusOf(row)) ? "#FFF8E5" : "#FAFCFD",
									borderColor: isPending(statusOf(row)) ? "#EED28D" : "#E5EAF0"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: {
										xs: "column",
										sm: "row"
									},
									spacing: 1,
									alignItems: { sm: "center" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
											sx: { flex: 1 },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												sx: {
													fontSize: 13,
													fontWeight: 800
												},
												children: [
													row.employeeName || row.name || row.employeeId || row.firstEmployee?.name || row.requesterName || "Application",
													" · ",
													row.kind
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												sx: {
													fontSize: 11,
													color: "#788493",
													mt: .4
												},
												children: [
													row.leaveType || row.trainingName || row.sportsName || row.eventName || row.assignedDuty || "Duty application",
													" · ",
													dateOf(row) || "Date unavailable",
													endOf(row) !== dateOf(row) ? ` → ${endOf(row)}` : ""
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: statusOf(row),
											color: isPending(statusOf(row)) ? "warning" : "default"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationActions, {
											row,
											saving,
											selectedDatesOnly: popup === "tracking" && (recordStatus === "Approved" || row.finalStatus === "Approved"),
											allowReapply: popup === "history",
											onReapply: (record) => demo ? setDemoWorkspace("apply") : navigate(`/crew/leave?${new URLSearchParams({
												section: "apply",
												employeeId: record.employeeId,
												from: record.startDate || record.date,
												to: record.endDate || record.date,
												reviseLeaveId: (record.anchor || record).id
											})}`),
											demo,
											onUpdated: refresh,
											onDemoDelete: (ids) => setRecords((current) => current.filter((item) => !ids.includes(item.id))),
											onDemoEdit: (leave, originals, applications, reason) => setRecords((current) => [...current.filter((item) => !originals.some((original) => original.id === item.id)), ...applications.map((application, i) => ({
												...leave,
												...application,
												reason,
												kind: "Leave",
												id: `demo-edit-${Date.now()}-${i}`,
												leaveGroupId: leave.leaveGroupId || `demo-group-${Date.now()}`,
												finalStatus: "Applied"
											}))]),
											onMutation: requestMutation,
											onTrainingReview: (record) => demo ? setDemoWorkspace(destinations.Training) : setTrainingReview(record.id)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											onClick: () => navigate(destinations[row.kind]),
											endIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 13 }),
											sx: { textTransform: "none" },
											children: destinationLabels[row.kind]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										mt: 1.3,
										borderTop: "1px solid #E6E6EF",
										pt: .5
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveProgress, {
										leave: row.kind === "Leave" ? row.anchor || row : {
											...row,
											finalStatus: statusOf(row),
											approvalChain: [{
												name: `${row.kind} review`,
												status: /^(approved|accepted|completed)$/i.test(statusOf(row)) ? "Approved" : "Pending"
											}]
										},
										compact: true
									})
								})]
							}, `${row.kind}-${row.id || row._id || index}`))
						}),
						!visibleRecords.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
							loading,
							text: "No applications match this view."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				PaperProps: { sx: popupPaper },
				open: dutyFullListOpen,
				onClose: () => setDutyFullListOpen(false),
				maxWidth: "md",
				fullWidth: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: {
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							fontSize: 17,
							fontWeight: 900,
							children: "Duty Assignments & Approvals"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							fontSize: 11,
							color: "#64748B",
							children: "Accept or deny replacement duties"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1,
							alignItems: "center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								size: "small",
								onClick: loadDutyNotifs,
								disabled: dutyNotifsLoading,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
									size: 15,
									className: dutyNotifsLoading ? "animate-spin" : ""
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								"aria-label": "Close",
								onClick: () => setDutyFullListOpen(false),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						dividers: true,
						children: [actionFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
							severity: actionFeedback.severity,
							onClose: () => setActionFeedback(null),
							sx: {
								mb: 2,
								fontSize: 12
							},
							children: actionFeedback.text
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: 1.5,
							children: [
								dutyNotifs.filter(isDenialActive).map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										p: 1.5,
										borderRadius: 2,
										border: "2px solid #DC2626",
										bgcolor: "#FEF2F2",
										animation: "adminDenialBlink 1.4s ease-in-out infinite"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											alignItems: "center",
											justifyContent: "space-between",
											sx: { mb: .6 },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: "⚠️ DUTY DENIED",
												sx: {
													height: 20,
													fontSize: "0.65rem",
													fontWeight: 950,
													bgcolor: "#DC2626",
													color: "#FFF"
												}
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												fontSize: 11,
												color: "#991B1B",
												fontWeight: 850,
												children: (0, import_dayjs_min.default)(n.date).format("DD-MMM-YYYY")
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											fontSize: 13,
											fontWeight: 850,
											color: "#991B1B",
											children: [
												n.assignedDuty,
												" Shift — ",
												n.employeeName,
												" (",
												n.employeeId,
												")"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											fontSize: 11.5,
											color: "#7F1D1D",
											sx: { mt: .3 },
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Denied By:" }),
												" ",
												n.deniedByRole || "Reporting/HOD Officer",
												" (",
												n.deniedBy,
												")"
											]
										}),
										n.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											fontSize: 11.5,
											color: "#991B1B",
											sx: {
												mt: .5,
												fontStyle: "italic",
												bgcolor: "rgba(254, 226, 226, 0.7)",
												p: .8,
												borderRadius: 1.5
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Reason:" }),
												" ",
												n.reason
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											spacing: 1,
											flexWrap: "wrap",
											sx: {
												mt: 1.2,
												pt: 1,
												borderTop: "1px dashed #FECACA"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "outlined",
												onClick: () => handleMarkDenialRead(n._id),
												sx: {
													fontSize: 11,
													fontWeight: 850,
													textTransform: "none",
													color: "#03624C",
													borderColor: "#86EFAC",
													bgcolor: "#F0FDF4",
													"&:hover": { bgcolor: "#DCFCE7" }
												},
												children: "Mark Read ✓"
											}), isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "outlined",
												onClick: () => {
													setDutyFullListOpen(false);
													navigate(`/crew/replacement?tab=duty&date=${n.date}&shift=${n.assignedDuty}`);
												},
												sx: {
													fontSize: 11,
													fontWeight: 850,
													textTransform: "none",
													color: "#1E3A8A",
													borderColor: "#93C5FD",
													bgcolor: "#EFF6FF",
													"&:hover": { bgcolor: "#DBEAFE" }
												},
												children: "Allocate Another Duty ↗"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "contained",
												disabled: reallocatingId === n._id,
												onClick: () => handleAutoReallocate(n._id),
												sx: {
													fontSize: 11,
													fontWeight: 900,
													textTransform: "none",
													bgcolor: "#DC2626",
													"&:hover": { bgcolor: "#B91C1C" }
												},
												children: reallocatingId === n._id ? "Allocating..." : "Auto Sequential Allocate ⚡"
											})] })]
										})
									]
								}, `pop-denied-${n._id}`)),
								dutyNotifs.filter((n) => n.status === "Pending" || n.status === "Accepted").map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										p: 1.5,
										borderRadius: 2,
										border: "1px solid #E2E8F0",
										borderLeft: n.status === "Accepted" ? "4px solid #16A34A" : "4px solid #F59E0B",
										bgcolor: n.status === "Accepted" ? "#F0FDF4" : "#FFFBEB"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											alignItems: "center",
											justifyContent: "space-between",
											sx: { mb: .5 },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: n.status === "Accepted" ? "Accepted" : "Pending Response",
												sx: {
													height: 18,
													fontSize: "0.62rem",
													fontWeight: 850,
													bgcolor: n.status === "Accepted" ? "#DCFCE7" : "#FEF3C7",
													color: n.status === "Accepted" ? "#166534" : "#92400E"
												}
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												fontSize: 11.5,
												fontWeight: 800,
												color: "#475569",
												children: (0, import_dayjs_min.default)(n.date).format("DD-MMM-YYYY")
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											fontSize: 13,
											fontWeight: 850,
											color: "#1E293B",
											children: [
												n.assignedDuty,
												" Shift · ",
												n.employeeName,
												" (",
												n.employeeId,
												")"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											fontSize: 11,
											color: "#64748B",
											children: [
												"Role: ",
												n.viewerRole,
												" ",
												n.leaveId ? `· Replacement for leave` : ""
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											spacing: 1,
											sx: { mt: 1.2 },
											children: [
												n.canAccept && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "small",
													variant: "contained",
													onClick: () => handleAcceptDuty(n._id),
													sx: {
														py: .4,
														px: 1.4,
														fontSize: 11,
														fontWeight: 850,
														bgcolor: "#16A34A",
														"&:hover": { bgcolor: "#15803D" },
														textTransform: "none"
													},
													children: "Accept Duty"
												}),
												n.canDeny && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "small",
													variant: "outlined",
													color: "error",
													onClick: () => handleOpenDenyDialog(n),
													sx: {
														py: .4,
														px: 1.4,
														fontSize: 11,
														fontWeight: 850,
														textTransform: "none",
														borderColor: "#DC2626",
														color: "#DC2626",
														"&:hover": {
															bgcolor: "#FEE2E2",
															borderColor: "#B91C1C"
														}
													},
													children: "Deny Duty (HOD)"
												}),
												n.canRevert && isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "small",
													variant: "outlined",
													color: "warning",
													onClick: () => handleRevertAssignment(n),
													sx: {
														py: .4,
														px: 1.4,
														fontSize: 11,
														fontWeight: 850,
														textTransform: "none",
														borderColor: "#D97706",
														color: "#B45309",
														bgcolor: "#FFFBEB",
														"&:hover": {
															bgcolor: "#FEF3C7",
															borderColor: "#B45309"
														}
													},
													children: "Revert Assignment (Test)"
												})
											]
										})
									]
								}, `pop-duty-${n._id}`)),
								dutyNotifs.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									fontSize: 12,
									color: "#94A3B8",
									sx: {
										py: 3,
										textAlign: "center"
									},
									children: "No replacement duty assignments or approvals found."
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							display: "flex",
							justifyContent: "flex-end",
							p: 2
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setDutyFullListOpen(false),
							children: "Close"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				PaperProps: { sx: popupPaper },
				open: denyDialogOpen,
				onClose: () => !denySubmitting && setDenyDialogOpen(false),
				maxWidth: "xs",
				fullWidth: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: {
							fontSize: 16,
							fontWeight: 850,
							color: "#DC2626"
						},
						children: "Deny Replacement Duty (HOD Review)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						dividers: true,
						children: selectedNotifForDeny && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: 1.5,
							sx: { pt: .5 },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									fontSize: 13,
									color: "#334155",
									children: [
										"Denying ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: selectedNotifForDeny.assignedDuty }),
										" duty on",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: (0, import_dayjs_min.default)(selectedNotifForDeny.date).format("DD-MMM-YYYY") }),
										" for employee",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: selectedNotifForDeny.employeeName }),
										"."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									fontSize: 11,
									color: "#64748B",
									children: "This action will email the Admin and highlight this duty as DENIED with a blinking alert on the Dashboard."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: "Reason for Denial *",
									multiline: true,
									rows: 3,
									fullWidth: true,
									size: "small",
									value: denyReason,
									onChange: (e) => setDenyReason(e.target.value),
									placeholder: "Provide reason for inability to perform assigned duty..."
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							display: "flex",
							justifyContent: "flex-end",
							gap: 1,
							p: 2
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: denySubmitting,
							onClick: () => setDenyDialogOpen(false),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							color: "error",
							disabled: denySubmitting || !denyReason.trim(),
							onClick: handleConfirmDeny,
							sx: { fontWeight: 850 },
							children: denySubmitting ? "Submitting..." : "Confirm Denial"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: adminModalOpen,
				onClose: () => setAdminModalOpen(false),
				fullWidth: true,
				maxWidth: "md",
				slotProps: { paper: { sx: {
					borderRadius: "28px !important",
					background: "#FAF9FD !important",
					boxShadow: "0 30px 100px rgba(15, 23, 42, 0.25) !important",
					overflow: "hidden",
					border: "1px solid rgba(255, 255, 255, 0.8)"
				} } },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: {
							px: 3,
							py: 2.5,
							background: "linear-gradient(120deg, #0F172A 0%, #1E293B 55%, #334155 100%)",
							color: "#FFFFFF"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							justifyContent: "space-between",
							alignItems: "center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								alignItems: "center",
								spacing: 1.5,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										width: 44,
										height: 44,
										borderRadius: "50%",
										background: "radial-gradient(circle at 35% 25%, #64748B 0%, #1E293B 55%, #0F172A 100%)",
										boxShadow: "inset 0 1.5px 2px rgba(255,255,255,0.6), 0 8px 24px rgba(0,0,0,0.35)",
										display: "grid",
										placeItems: "center",
										color: "#FFFFFF",
										position: "relative"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
										size: 20,
										color: "#F8FAFC"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									fontSize: 18,
									fontWeight: 900,
									color: "#FFFFFF",
									children: "System & Module Administration"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									fontSize: 11,
									color: "#94A3B8",
									children: "Master rosters, organization structure, access security & system configurations"
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								onClick: () => setAdminModalOpen(false),
								sx: {
									color: "#94A3B8",
									"&:hover": { color: "#FFF" }
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20 })
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						sx: {
							p: 3,
							bgcolor: "#F8FAFC"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								display: "grid",
								gridTemplateColumns: {
									xs: "1fr",
									sm: "repeat(2, 1fr)"
								},
								gap: 1.8
							},
							children: adminModuleOptions.map((item, idx) => {
								const IconComp = item.icon;
								const isDarkOrb = idx % 2 === 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									onClick: () => {
										setAdminModalOpen(false);
										navigate(item.path);
									},
									sx: {
										p: 2,
										borderRadius: "20px",
										bgcolor: "#FFFFFF",
										border: "1px solid #E2E8F0",
										boxShadow: "0 4px 18px rgba(15, 23, 42, 0.04)",
										textTransform: "none",
										textAlign: "left",
										alignItems: "stretch",
										display: "flex",
										flexDirection: "column",
										transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
										"&:hover": {
											bgcolor: "#FFFFFF",
											transform: "translateY(-3px)",
											boxShadow: "0 12px 30px rgba(15, 23, 42, 0.09)",
											borderColor: "#CBD5E1"
										}
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											justifyContent: "space-between",
											alignItems: "center",
											sx: { mb: 1.2 },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
												sx: {
													width: 42,
													height: 42,
													borderRadius: "50%",
													background: isDarkOrb ? "radial-gradient(circle at 35% 25%, #475569 0%, #1E293B 55%, #0F172A 100%)" : "radial-gradient(circle at 35% 25%, #FFFFFF 0%, #F1F5F9 55%, #CBD5E1 100%)",
													boxShadow: isDarkOrb ? "inset 0 1.5px 2px rgba(255,255,255,0.45), 0 6px 16px rgba(15,23,42,0.22)" : "inset 0 1.5px 2px rgba(255,255,255,0.95), 0 6px 16px rgba(0,0,0,0.08)",
													display: "grid",
													placeItems: "center",
													color: isDarkOrb ? "#FFFFFF" : "#1E293B",
													border: isDarkOrb ? "1px solid rgba(255,255,255,0.12)" : "1px solid rgba(255,255,255,0.8)"
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconComp, {
													size: 18,
													strokeWidth: 2.2
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
												direction: "row",
												spacing: .6,
												alignItems: "center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: item.badge,
													sx: {
														height: 20,
														fontSize: "0.68rem",
														fontWeight: 900,
														bgcolor: isDarkOrb ? "#EFF6FF" : "#F3E8FF",
														color: isDarkOrb ? "#1E40AF" : "#6B21A8",
														border: isDarkOrb ? "1px solid #BFDBFE" : "1px solid #E9D5FF"
													}
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
													size: 14,
													color: "#94A3B8"
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											fontSize: 14.5,
											fontWeight: 900,
											color: "#0F172A",
											children: item.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											fontSize: 11,
											color: "#64748B",
											sx: {
												mt: .3,
												lineHeight: 1.4
											},
											children: item.note
										})
									]
								}, item.path);
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogActions, {
						sx: {
							p: 2,
							bgcolor: "#F1F5F9",
							borderTop: "1px solid #E2E8F0"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setAdminModalOpen(false),
							sx: { fontWeight: 800 },
							children: "Close"
						})
					})
				]
			})
		]
	});
}
function Empty({ loading, text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
		sx: {
			py: 3,
			color: "#96A0AA",
			textAlign: "center",
			fontSize: 11
		},
		children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 20 }) : text
	});
}
function ApplicationActions({ row, saving, onMutation, onTrainingReview, demo, onUpdated, onDemoEdit, selectedDatesOnly, allowReapply, onReapply, onDemoDelete }) {
	if (row.kind === "Training") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		size: "small",
		onClick: () => onTrainingReview(row),
		children: "Review / Manage training"
	});
	if (row.kind !== "Leave") return null;
	const groupRows = row.rows || [row];
	const anchor = row.finalStatus === "Approved" || selectedDatesOnly ? groupRows.find((record) => record.finalStatus === "Approved") || row.anchor || row : row.anchor || row;
	const canWithdraw = anchor.isOwner && anchor.finalStatus === "Applied" && (anchor.approvalMode === "Organization" ? (anchor.approvalChain || [])[0]?.status === "Pending" : anchor.sicApprovalStatus === "Pending");
	const cancelGroup = ({ leave, dates }) => onMutation("cancel-group", leave, dates);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
		direction: "row",
		spacing: .6,
		flexWrap: "wrap",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveTracking, {
				leave: anchor,
				groupRows,
				busy: saving,
				demo,
				onUpdated,
				onDemoDelete,
				onDemoEdit,
				selectedDatesOnly,
				onReapply: allowReapply ? () => onReapply(row) : void 0,
				onCancel: (leave) => onMutation("cancel", leave),
				onCancelGroup: cancelGroup
			}),
			!selectedDatesOnly && row.canCancel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				disabled: saving,
				size: "small",
				color: "warning",
				onClick: () => groupRows.length > 1 ? cancelGroup({
					leave: anchor,
					dates: groupRows.filter((leave) => leave.canCancel).map((leave) => leave.date)
				}) : onMutation("cancel", anchor),
				children: groupRows.length > 1 ? "Cancel all" : "Cancel"
			}),
			!selectedDatesOnly && canWithdraw && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				disabled: saving,
				size: "small",
				color: "warning",
				onClick: () => onMutation("withdraw", anchor),
				children: groupRows.length > 1 ? "Withdraw first date" : "Withdraw"
			}),
			!selectedDatesOnly && row.isOwner && (allowReapply && groupRows.some((record) => record.finalStatus === "Approved") || groupRows.every((record) => [
				"Cancelled",
				"Canceled",
				"Withdrawn",
				"Rejected"
			].includes(record.finalStatus))) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "small",
				onClick: () => onReapply(row),
				children: groupRows.some((record) => record.finalStatus === "Approved") ? "Change dates" : "Reapply leave"
			})
		]
	});
}
function RosterGroup({ group, dates, onOpen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		component: "td",
		colSpan: 10,
		sx: {
			bgcolor: "#F5F8FA",
			textAlign: "left !important",
			pl: "18px !important",
			color: "#71818D",
			fontSize: 9,
			fontWeight: 850
		},
		children: [group.groupName || "Group", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			component: "span",
			sx: {
				ml: 1,
				color: "#A4ADB7",
				fontWeight: 500
			},
			children: [group.employees?.length || 0, " personnel"]
		})]
	}) }), (group.employees || []).map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
		component: "td",
		sx: {
			position: "sticky",
			left: 0,
			zIndex: 1,
			bgcolor: "#FFF",
			textAlign: "left !important",
			pl: "18px !important",
			fontSize: 10,
			fontWeight: 700,
			whiteSpace: "nowrap"
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
			title: `${person.name || person.employeeId} · ${person.employeeId}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: onOpen,
				sx: {
					p: 0,
					minWidth: 0,
					color: "#465663",
					textTransform: "none",
					fontSize: "inherit"
				},
				children: [compactName(person.name || person.employeeId), person.IsSIC && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					component: "span",
					sx: {
						ml: .6,
						fontSize: 7,
						color: "#148673"
					},
					children: "SIC"
				})]
			})
		})
	}), dates.map((date) => {
		const duty = person.duties?.[date] || {}, pending = isPending(duty.leaveStatus) || isPending(duty.trainingStatus) || isPending(duty.sportsStatus);
		const code = duty.leaveStatus && !/rejected|cancelled|withdrawn/i.test(duty.leaveStatus) ? "L" : duty.trainingName ? "T" : duty.sportsName ? "S" : shortShift(duty.shift);
		const tone = pending ? {
			color: "#B78119",
			bg: "#FFF1D2"
		} : shifts[code] || {
			color: code === "L" ? "#CF6A78" : code === "T" ? "#8B5CF6" : "#16A677",
			bg: code === "L" ? "#FDEEF0" : code === "T" ? "#F1EDFC" : "#EDF7F2"
		};
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
			title: `${person.name || person.employeeId} · ${date} · ${duty.leaveType || duty.trainingName || duty.sportsName || duty.shift || "No duty"}${pending ? " · Pending" : ""}${duty.replacementEmployee?.name ? ` · Cover: ${duty.replacementEmployee.name}` : ""}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				"aria-label": `${person.name || person.employeeId}, ${date}, ${code}`,
				onClick: onOpen,
				sx: {
					minWidth: 26,
					p: .35,
					height: 25,
					fontSize: 9,
					fontWeight: 800,
					color: tone.color,
					bgcolor: tone.bg,
					borderRadius: "7px"
				},
				children: [code, duty.additionalDuties?.length ? "+" : ""]
			})
		}) }, date);
	})] }, person.employeeId))] });
}
export { DashTest as default };
