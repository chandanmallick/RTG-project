const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/TrainingHolidayMaster-A2AMu7xP.js","assets/index-Deu2YKSe.js","assets/index-BQY3CUaN.css","assets/Grid-BMhnBgjb.js","assets/TableRow-pcThRHno.js","assets/MenuItem-BQ7RZ8HK.js","assets/dividerClasses-B3BxJUDV.js","assets/Collapse-DihJOjI5.js","assets/AccordionSummary-DJ-YVOnS.js","assets/Tooltip-DEgxCZ9V.js","assets/Popper-LB5Nn73b.js","assets/ExpandMore-BnRuKSUo.js","assets/calendar-days-D21JSzS0.js","assets/chevron-left-VklV3Hlv.js","assets/chevron-right-BqE9wYS4.js","assets/map-pin-C5o2rRsL.js","assets/users-B1f1gJvY.js","assets/pencil-nnv66wfG.js","assets/plus-76vJzxh6.js","assets/trash-2-woUC0FPC.js","assets/Autocomplete-C4iiUB99.js","assets/WorkflowHeader-BXaNzdia.js","assets/arrow-left-DLiUQ2bS.js","assets/ReplacementRosterPanel-CHGU7ayH.js","assets/getValidReactChildren-CR9TUavm.js","assets/Divider-CxcBsH4A.js","assets/TableContainer-CGXtb2DT.js","assets/Switch-5KtoXvbI.js","assets/RadioGroup-CFnaJ311.js","assets/Tabs-8KoQEttD.js","assets/KeyboardArrowRight-D0AbyMcz.js","assets/clock-CqMKOJlD.js","assets/check-circle-2-Dp2fX_gS.js","assets/arrow-up-BE0P9Jn6.js","assets/play-DGKMFUyf.js","assets/shield-DWsnBOQ5.js","assets/sparkles-CLwXdRlI.js","assets/PastCompOffAdmin-EJV4HPmX.js","assets/download-Do9QLVWB.js","assets/upload-BQ0L8iRZ.js","assets/GlassCard-B5KdjJDE.js","assets/crewApi-CDKO4ERT.js","assets/AdminLeaveDutyReport-C7VIFc8Q.js","assets/shield-alert-B1MYwlWw.js"])))=>i.map(i=>d[i]);
import { B as storedPermissions, I as createLucideIcon, Jn as __toESM, Jt as Paper, Nt as Chip, R as api, St as Box, Un as require_react, Ut as IconButton, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, _t as Checkbox, a as HalfDutyDeclarationModal, ft as DialogTitle, g as RefreshCw, h as Repeat2, ht as Dialog, l as X, n as AppShell, pt as DialogContent, q as useSearchParams, t as __vitePreload, v as Medal, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { n as Tab, t as Tabs } from "./Tabs-8KoQEttD.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as Award } from "./award-DhqQG6JN.js";
import { t as Briefcase } from "./briefcase-DtRrdcE6.js";
import { t as Autocomplete } from "./Autocomplete-C4iiUB99.js";
// node_modules/lucide-react/dist/esm/icons/calendar-check-2.js
/**
* lucide-react v0.284.0 - ISC
*/
var CalendarCheck2 = createLucideIcon("CalendarCheck2", [
	["path", {
		d: "M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8",
		key: "bce9hv"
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
		d: "m16 20 2 2 4-4",
		key: "13tcca"
	}]
]);
// src/components/crew/EmployeeMultiSelect.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function EmployeeMultiSelect({ options, value, onChange, label = "Find people by name or ID", allOption = false }) {
	const items = (allOption ? [{
		employeeId: "all",
		name: "All employees"
	}, ...options] : options).map((e) => ({
		...e,
		employeeId: String(e.employeeId),
		name: e.name || e.employeeName || e.employeeId
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
		multiple: true,
		disableCloseOnSelect: true,
		limitTags: 2,
		size: "small",
		options: items,
		value: items.filter((e) => value.includes(e.employeeId)),
		isOptionEqualToValue: (a, b) => a.employeeId === b.employeeId,
		getOptionLabel: (e) => `${e.name} ${e.employeeId === "all" ? "" : e.employeeId}`,
		onChange: (_, selected) => {
			const ids = selected.map((e) => e.employeeId);
			onChange(allOption && !value.includes("all") && ids.includes("all") ? ["all"] : ids.filter((id) => id !== "all"));
		},
		renderOption: (props, item, state) => {
			const { key, ...rest } = props;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				...rest,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
					size: "small",
					checked: state.selected
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 13,
						fontWeight: 750
					},
					children: item.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: { fontSize: 11 },
					color: "text.secondary",
					children: item.employeeId === "all" ? "Entire permitted directory" : `${item.employeeId}${item.designation ? ` · ${item.designation}` : ""}`
				})] })]
			}, key);
		},
		renderValue: (selected, getItemProps) => selected.map((item, index) => {
			const { key, ...props } = getItemProps({ index });
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
				...props,
				size: "small",
				label: item.name
			}, key);
		}),
		renderInput: (params) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
			...params,
			label,
			placeholder: value.length ? "Add another person" : "Type to search…"
		}),
		sx: {
			width: {
				xs: "100%",
				sm: 350
			},
			minWidth: 250,
			"& .MuiAutocomplete-inputRoot": { flexWrap: "wrap" }
		}
	});
}
// src/components/crew/CrewActivityComparison.jsx
var kinds = [
	["Leave", "#E11D48"],
	["Training", "#7C3AED"],
	["C-OFF", "#D97706"],
	["Replacement duty", "#059669"]
];
function CrewActivityComparison({ rows }) {
	const people = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		rows.forEach((row) => {
			const id = row.employeeId || row.employeeName;
			if (!map.has(id)) map.set(id, {
				id,
				name: row.employeeName || id,
				counts: {},
				total: 0
			});
			const person = map.get(id);
			person.total++;
			person.counts[row.kind] = (person.counts[row.kind] || 0) + 1;
		});
		return [...map.values()].sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
	}, [rows]);
	if (!people.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
		sx: {
			p: 6,
			textAlign: "center",
			color: "text.secondary"
		},
		children: "No activity matches your filters."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: { p: 2 },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
				direction: "row",
				sx: {
					mb: 2,
					gap: 2,
					flexWrap: "wrap"
				},
				children: kinds.map(([kind, color]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					sx: {
						gap: .6,
						alignItems: "center"
					},
					direction: "row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
						width: 8,
						height: 8,
						borderRadius: 2,
						bgcolor: color
					} }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						variant: "caption",
						children: kind
					})]
				}, kind))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					display: "grid",
					gridTemplateColumns: {
						xs: "1fr",
						md: "repeat(2,1fr)",
						xl: "repeat(3,1fr)"
					},
					gap: 1.5,
					maxHeight: "55vh",
					overflow: "auto"
				},
				children: people.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					variant: "outlined",
					sx: {
						p: 2,
						borderRadius: 3
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							sx: {
								justifyContent: "space-between",
								gap: 1
							},
							direction: "row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: { fontWeight: 850 },
								children: p.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "caption",
								color: "text.secondary",
								children: p.id
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								label: `${p.total} records`
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							"aria-label": `Activity distribution for ${p.name}`,
							sx: {
								mt: 2,
								mb: 1.5,
								display: "flex",
								height: 7,
								borderRadius: 4,
								overflow: "hidden",
								bgcolor: "#F1F5F9"
							},
							children: kinds.map(([kind, color]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: {
								width: `${100 * (p.counts[kind] || 0) / p.total}%`,
								bgcolor: color
							} }, kind))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								display: "grid",
								gridTemplateColumns: "1fr 1fr",
								gap: 1
							},
							children: kinds.map(([kind, color]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								sx: { justifyContent: "space-between" },
								direction: "row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: { fontSize: 11 },
									color: "text.secondary",
									children: kind
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 13,
										fontWeight: 850
									},
									color,
									children: p.counts[kind] || 0
								})]
							}, kind))
						})
					]
				}, p.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				variant: "caption",
				color: "text.secondary",
				sx: {
					display: "block",
					mt: 1.5
				},
				children: "Counts show matching activity records, including their current approval status; they are not a count of approved days."
			})
		]
	});
}
// src/pages/crew/CrewActivityReport.jsx
var TrainingReports = (0, import_react.lazy)(() => __vitePreload(() => import("./TrainingHolidayMaster-A2AMu7xP.js").then((n) => n.n), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22])));
var ReplacementRosterPanel = (0, import_react.lazy)(() => __vitePreload(() => import("./ReplacementRosterPanel-CHGU7ayH.js").then((n) => n.n), __vite__mapDeps([23,1,2,4,24,25,6,26,5,3,27,9,10,28,29,30,31,16,32,33,34,35,36])));
var PastCompOffAdmin = (0, import_react.lazy)(() => __vitePreload(() => import("./PastCompOffAdmin-EJV4HPmX.js"), __vite__mapDeps([37,1,2,20,10,3,5,6,27,4,38,39,40,41])));
var AdminLeaveDutyReport = (0, import_react.lazy)(() => __vitePreload(() => import("./AdminLeaveDutyReport-C7VIFc8Q.js"), __vite__mapDeps([42,1,2,5,6,4,26,12,38,43])));
var adminReportTab = {
	label: "Leave & Duty Segregation",
	color: "#9F1239",
	tint: "#FFE4E6"
};
var reportTabs = {
	detail: {
		label: "Detailed activity report",
		color: "#0057B7",
		tint: "#EAF3FC"
	},
	matrix: {
		label: "Consolidated activity matrix",
		color: "#0F766E",
		tint: "#E5F4F0"
	},
	crms: {
		label: "CRMS duty reconciliation",
		color: "#B45309",
		tint: "#FFF3E3"
	},
	"training-history": {
		label: "Training nomination history",
		color: "#7C3AED",
		tint: "#F3EBFF"
	},
	"training-matrix": {
		label: "Training nomination matrix",
		color: "#5B21B6",
		tint: "#EEE8FF"
	},
	"replacement-pool": {
		label: "Replacement pool record",
		color: "#0284C7",
		tint: "#E0F2FE"
	},
	coff: {
		label: "C-OFF reports & upload",
		color: "#9A6700",
		tint: "#FFF4CC"
	}
};
var activityTone = (kind) => TILE[{
	Leave: "leave",
	Training: "training",
	Sports: "sports",
	"C-OFF": "coff",
	"Replacement duty": "replacement"
}[kind]] || {
	tint: "#F1F5F9",
	color: "#475569"
};
var today = () => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
var yearStart = () => `${(/* @__PURE__ */ new Date()).getFullYear()}-01-01`;
var currentMonth = () => today().slice(0, 7);
var monthBounds = (value) => {
	const [year, month] = String(value || "").split("-").map(Number);
	if (!year || !month) return {
		startDate: yearStart(),
		endDate: today()
	};
	const lastDay = new Date(year, month, 0).getDate();
	return {
		startDate: `${value}-01`,
		endDate: `${value}-${String(lastDay).padStart(2, "0")}`
	};
};
var displayDate = (value) => {
	if (!value) return "—";
	const parsed = /* @__PURE__ */ new Date(`${String(value).slice(0, 10)}T00:00:00`);
	return Number.isNaN(parsed.getTime()) ? String(value) : parsed.toLocaleDateString("en-IN", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	});
};
var TILE = {
	leave: {
		tint: "#FDE8EC",
		color: "#C62828",
		icon: CalendarCheck2
	},
	training: {
		tint: "#F0E7FA",
		color: "#6A1B9A",
		icon: Briefcase
	},
	sports: {
		tint: "#E5F7ED",
		color: "#16834E",
		icon: Medal
	},
	coff: {
		tint: "#FFF4CC",
		color: "#9A6700",
		icon: Award
	},
	replacement: {
		tint: "#E8F1FF",
		color: "#3466B5",
		icon: Repeat2
	}
};
function SummaryTile({ title, value, detail, tone }) {
	const item = TILE[tone];
	const Icon = item.icon;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			p: 2,
			minWidth: 0,
			borderRadius: 3,
			background: item.tint,
			border: `1px solid ${item.color}33`,
			boxShadow: "none"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				sx: {
					justifyContent: "space-between",
					alignItems: "flex-start"
				},
				direction: "row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontWeight: 900,
						color: "#0F172A"
					},
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					size: 19,
					color: item.color
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					mt: 1,
					color: item.color,
					fontSize: 28,
					fontWeight: 950,
					lineHeight: 1
				},
				children: value || 0
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					mt: .6,
					fontSize: 11.5,
					color: "#475569",
					fontWeight: 750
				},
				children: detail
			})
		]
	});
}
function CrewActivityReport() {
	const currentEmployeeId = localStorage.getItem("crewEmployeeId") || localStorage.getItem("employeeId") || "";
	const [employeeIds, setEmployeeIds] = (0, import_react.useState)(currentEmployeeId ? [currentEmployeeId] : []);
	const [startDate, setStartDate] = (0, import_react.useState)(yearStart());
	const [endDate, setEndDate] = (0, import_react.useState)(today());
	const [selectedDepartment, setSelectedDepartment] = (0, import_react.useState)("All");
	const [kind, setKind] = (0, import_react.useState)(() => {
		const requested = new URLSearchParams(window.location.search).get("kind") || "All";
		return [
			"All",
			"Leave",
			"Training",
			"Sports",
			"C-OFF",
			"Replacement duty"
		].includes(requested) ? requested : "All";
	});
	const [matrixKind, setMatrixKind] = (0, import_react.useState)("All");
	const [matrixPeriod, setMatrixPeriod] = (0, import_react.useState)("Date range");
	const [matrixMonth, setMatrixMonth] = (0, import_react.useState)(currentMonth());
	const [matrixDepartment, setMatrixDepartment] = (0, import_react.useState)("All");
	const [matrixSubDepartment, setMatrixSubDepartment] = (0, import_react.useState)("All");
	const [matrixActivitySubtype, setMatrixActivitySubtype] = (0, import_react.useState)("All");
	const [matrixGroup, setMatrixGroup] = (0, import_react.useState)("All");
	const [matrixEmployee, setMatrixEmployee] = (0, import_react.useState)([]);
	const [detailView, setDetailView] = (0, import_react.useState)("table");
	const [recordSearch, setRecordSearch] = (0, import_react.useState)("");
	const [recordStatus, setRecordStatus] = (0, import_react.useState)("All");
	const [crmsShift, setCrmsShift] = (0, import_react.useState)("All");
	const [crmsStatus, setCrmsStatus] = (0, import_react.useState)("All");
	const [crmsDesk, setCrmsDesk] = (0, import_react.useState)("All");
	const [crmsSearch, setCrmsSearch] = (0, import_react.useState)("");
	const [crmsEmployeeDetails, setCrmsEmployeeDetails] = (0, import_react.useState)(null);
	const [crmsShiftDetails, setCrmsShiftDetails] = (0, import_react.useState)(null);
	const [crmsOnly, setCrmsOnly] = (0, import_react.useState)(false);
	const [trainingDetails, setTrainingDetails] = (0, import_react.useState)(null);
	const [compOffDetails, setCompOffDetails] = (0, import_react.useState)(null);
	const [halfDutyByDate, setHalfDutyByDate] = (0, import_react.useState)({});
	const [halfDutyModalItem, setHalfDutyModalItem] = (0, import_react.useState)(null);
	const loadHalfDutyEligible = () => {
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
	}, []);
	const [searchParams, setSearchParams] = useSearchParams();
	const perms = storedPermissions();
	const canViewLeaveDutySegregation = Boolean(String(localStorage.getItem("crewRole") || "").toLowerCase() === "admin" || String(localStorage.getItem("crewEmployeeId") || localStorage.getItem("employeeId") || "") === "50041" || perms?.admin_leave_duty_report?.view);
	const visibleReportTabs = (0, import_react.useMemo)(() => canViewLeaveDutySegregation ? {
		...reportTabs,
		"leave-duty-segregation": adminReportTab
	} : reportTabs, [canViewLeaveDutySegregation]);
	const reportMode = Object.hasOwn(visibleReportTabs, searchParams.get("tab")) ? searchParams.get("tab") : "detail";
	const setReportMode = (value) => setSearchParams((previous) => {
		const next = new URLSearchParams(previous);
		next.set("tab", value);
		return next;
	}, { replace: true });
	const isTrainingReport = reportMode.startsWith("training-");
	const [trainingRefresh, setTrainingRefresh] = (0, import_react.useState)(0);
	const [leaveDutyRefresh, setLeaveDutyRefresh] = (0, import_react.useState)(0);
	const reportTone = visibleReportTabs[reportMode] || visibleReportTabs.detail;
	const [report, setReport] = (0, import_react.useState)({
		summary: {},
		rows: [],
		employees: [],
		canViewAll: false
	});
	const [matrix, setMatrix] = (0, import_react.useState)({
		dutyCategories: [],
		shiftDutyCategories: [],
		leaveCategories: [],
		otherCategories: [],
		departments: [],
		subDepartments: [],
		departmentSubDepartments: {},
		subDepartmentGroups: {},
		groupNames: [],
		rows: []
	});
	const [crms, setCrms] = (0, import_react.useState)({
		summary: {},
		rows: [],
		details: [],
		rosterEntries: [],
		statuses: [],
		deskRoles: []
	});
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const load = async (deptOverride) => {
		setLoading(true);
		setError("");
		try {
			const dept = deptOverride !== void 0 ? deptOverride : selectedDepartment;
			const response = await api.get("/profile/activity-report", { params: {
				employeeIds: employeeIds.join(","),
				department: dept !== "All" ? dept : void 0,
				startDate,
				endDate
			} });
			setReport(response.data || {
				summary: {},
				rows: []
			});
			if (response.data?.userDepartment && !response.data?.isAdmin) setSelectedDepartment(response.data.userDepartment);
			else if (response.data?.selectedDepartment && selectedDepartment === "All" && response.data.selectedDepartment !== "All") setSelectedDepartment(response.data.selectedDepartment);
			if (!employeeIds.length && response.data?.employeeId && response.data?.employeeId !== "all") setEmployeeIds([response.data.employeeId]);
		} catch (requestError) {
			setError(requestError.response?.data?.detail || "Crew activity report could not be loaded.");
		} finally {
			setLoading(false);
		}
	};
	const isAdminUser = Boolean(report.isAdmin || matrix.isAdmin || String(localStorage.getItem("crewRole") || "").toLowerCase() === "admin");
	(0, import_react.useEffect)(() => {
		if (reportMode === "detail") load();
		if (reportMode === "coff" && !isAdminUser && !(matrix.rows || []).length) loadMatrix();
	}, [reportMode, isAdminUser]);
	const loadMatrix = async () => {
		setLoading(true);
		setError("");
		try {
			const period = matrixPeriod === "Month" ? monthBounds(matrixMonth) : {
				startDate,
				endDate
			};
			const response = await api.get("/profile/activity-matrix", { params: period });
			setMatrix(response.data || {
				dutyCategories: [],
				shiftDutyCategories: [],
				leaveCategories: [],
				otherCategories: [],
				departments: [],
				subDepartments: [],
				departmentSubDepartments: {},
				subDepartmentGroups: {},
				groupNames: [],
				rows: []
			});
			if (response.data?.userDepartment && !response.data?.isAdmin) setMatrixDepartment(response.data.userDepartment);
		} catch (requestError) {
			setError(requestError.response?.data?.detail || "Employee activity matrix could not be loaded.");
		} finally {
			setLoading(false);
		}
	};
	const loadCrms = async (refresh = false) => {
		setLoading(true);
		setError("");
		try {
			const period = matrixPeriod === "Month" ? monthBounds(matrixMonth) : {
				startDate,
				endDate
			};
			const response = await api.get("/profile/crms-duty-reconciliation", { params: {
				...period,
				refresh
			} });
			setCrms(response.data || {
				summary: {},
				rows: [],
				details: [],
				rosterEntries: [],
				statuses: [],
				deskRoles: []
			});
		} catch (requestError) {
			setError(requestError.response?.data?.detail || "CRMS duty reconciliation could not be loaded.");
		} finally {
			setLoading(false);
		}
	};
	const clearCrmsReport = () => {
		setCrms({
			summary: {},
			rows: [],
			details: [],
			rosterEntries: [],
			statuses: [],
			deskRoles: []
		});
		setCrmsEmployeeDetails(null);
		setCrmsShiftDetails(null);
	};
	const rows = (0, import_react.useMemo)(() => (report.rows || []).filter((row) => (kind === "All" || row.kind === kind) && (recordStatus === "All" || row.status === recordStatus) && `${row.employeeName || ""} ${row.employeeId || ""} ${row.title || ""} ${row.detail || ""} ${row.groupName || ""}`.toLowerCase().includes(recordSearch.trim().toLowerCase())).sort((a, b) => String(b.date).localeCompare(String(a.date))), [
		report.rows,
		kind,
		recordStatus,
		recordSearch
	]);
	const recordStatuses = [...new Set((report.rows || []).map((row) => row.status).filter(Boolean))].sort();
	const filteredEmployeeOptions = (0, import_react.useMemo)(() => {
		if (selectedDepartment === "All" || !report.employees) return report.employees || [];
		return (report.employees || []).filter((emp) => emp.department === selectedDepartment || (emp.departments || []).includes(selectedDepartment));
	}, [report.employees, selectedDepartment]);
	const exportRows = () => {
		const cell = (value) => {
			let text = String(value ?? "");
			if (/^[=+@-]/.test(text)) text = "'" + text;
			return `"${text.replaceAll("\"", "\"\"")}"`;
		};
		const csv = [[
			"Date",
			"Employee ID",
			"Employee",
			"Type",
			"Particular",
			"Status",
			"Details"
		], ...rows.map((row) => [
			row.date,
			row.employeeId,
			row.employeeName,
			row.kind,
			row.title,
			row.status,
			row.detail
		])].map((row) => row.map(cell).join(",")).join("\r\n");
		const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
		const link = document.createElement("a");
		link.href = url;
		link.download = "crew-activity.csv";
		link.click();
		URL.revokeObjectURL(url);
	};
	const matrixActivitySubtypeOptions = (0, import_react.useMemo)(() => {
		if (matrixKind === "Shift duty") return [...matrix.shiftDutyCategories || [
			"Morning",
			"Evening",
			"Night",
			"OFF"
		], "Replacement duty"];
		if (matrixKind === "Leave") return matrix.leaveCategories || [];
		if (matrixKind === "Other") return matrix.otherCategories || ["Training", "C-OFF"];
		return [];
	}, [
		matrixKind,
		matrix.shiftDutyCategories,
		matrix.leaveCategories,
		matrix.otherCategories
	]);
	const matrixSubDepartmentOptions = (0, import_react.useMemo)(() => matrixDepartment === "All" ? matrix.subDepartments || [] : matrix.departmentSubDepartments?.[matrixDepartment] || [], [
		matrixDepartment,
		matrix.subDepartments,
		matrix.departmentSubDepartments
	]);
	const availableMatrixGroups = (0, import_react.useMemo)(() => matrixSubDepartment === "All" ? [] : matrix.subDepartmentGroups?.[matrixSubDepartment] || [], [matrixSubDepartment, matrix.subDepartmentGroups]);
	const showMatrixGroup = availableMatrixGroups.length > 0;
	const matchesMatrixOrganization = (row) => (matrixDepartment === "All" || (row.departments || []).includes(matrixDepartment)) && (matrixSubDepartment === "All" || (row.subDepartments || []).includes(matrixSubDepartment)) && (matrixGroup === "All" || (row.periodGroupNames || []).includes(matrixGroup));
	const matrixEmployeeOptions = (0, import_react.useMemo)(() => (matrix.rows || []).filter(matchesMatrixOrganization), [
		matrix.rows,
		matrixDepartment,
		matrixSubDepartment,
		matrixGroup
	]);
	const matrixRows = (0, import_react.useMemo)(() => (matrix.rows || []).filter((row) => {
		return (matrixKind === "All" || matrixKind === "Shift duty" && (matrixActivitySubtype === "All" ? row.shiftDutyDays > 0 || row.replacementDutyDays > 0 : matrixActivitySubtype === "Replacement duty" ? row.replacementDutyDays > 0 : (row.dutyCounts?.[matrixActivitySubtype] || 0) > 0) || matrixKind === "Leave" && (matrixActivitySubtype === "All" ? row.leaveTotal > 0 : (row.leaveByType?.[matrixActivitySubtype] || 0) > 0) || matrixKind === "Other" && (matrixActivitySubtype === "All" ? row.trainingDays > 0 || row.compOffDays > 0 || row.compOffNonExpired > 0 : matrixActivitySubtype === "Training" ? row.trainingDays > 0 : row.compOffDays > 0 || row.compOffNonExpired > 0)) && matchesMatrixOrganization(row) && (!matrixEmployee.length || matrixEmployee.includes(String(row.employeeId)));
	}), [
		matrix.rows,
		matrixKind,
		matrixActivitySubtype,
		matrixDepartment,
		matrixSubDepartment,
		matrixGroup,
		matrixEmployee
	]);
	const visibleDutyCategories = matrixKind === "Shift duty" && matrixActivitySubtype !== "All" && matrixActivitySubtype !== "Replacement duty" ? [matrixActivitySubtype] : matrix.shiftDutyCategories || [];
	const visibleLeaveCategories = matrixKind === "Leave" && matrixActivitySubtype !== "All" ? [matrixActivitySubtype] : matrix.leaveCategories || [];
	const showDuties = matrixKind === "All" || matrixKind === "Shift duty";
	const showReplacement = matrixKind === "All" || matrixKind === "Shift duty" && ["All", "Replacement duty"].includes(matrixActivitySubtype);
	const showTraining = matrixKind === "All" || matrixKind === "Other" && ["All", "Training"].includes(matrixActivitySubtype);
	const showCompOff = matrixKind === "All" || matrixKind === "Other" && ["All", "C-OFF"].includes(matrixActivitySubtype);
	const showLeave = matrixKind === "All" || matrixKind === "Leave";
	const matrixColumnCount = 1 + (showDuties ? 1 + visibleDutyCategories.length : 0) + (showReplacement ? 1 : 0) + (showTraining ? 1 : 0) + (showCompOff ? 1 : 0) + (showLeave ? 1 + visibleLeaveCategories.length : 0);
	const matrixTotals = (0, import_react.useMemo)(() => matrixRows.reduce((totals, row) => {
		totals.assignedDutyDays += row.shiftDutyDays || 0;
		totals.replacementDutyDays += row.replacementDutyDays || 0;
		totals.trainingDays += row.trainingDays || 0;
		totals.compOffDays += row.compOffDays || 0;
		totals.compOffUsable += row.compOffUsable || 0;
		totals.compOffNonExpired += row.compOffNonExpired || 0;
		totals.leaveTotal += row.leaveTotal || 0;
		(matrix.dutyCategories || []).forEach((category) => {
			totals.dutyCounts[category] = (totals.dutyCounts[category] || 0) + (row.dutyCounts?.[category] || 0);
		});
		(matrix.leaveCategories || []).forEach((category) => {
			totals.leaveByType[category] = (totals.leaveByType[category] || 0) + (row.leaveByType?.[category] || 0);
		});
		return totals;
	}, {
		assignedDutyDays: 0,
		replacementDutyDays: 0,
		trainingDays: 0,
		compOffDays: 0,
		compOffUsable: 0,
		compOffNonExpired: 0,
		leaveTotal: 0,
		dutyCounts: {},
		leaveByType: {}
	}), [
		matrixRows,
		matrix.dutyCategories,
		matrix.leaveCategories
	]);
	const crmsRows = (0, import_react.useMemo)(() => (crms.rows || []).filter((row) => {
		const text = `${row.employeeName || ""} ${row.employeeId || ""}`.toLowerCase();
		return (!crmsSearch || text.includes(crmsSearch.toLowerCase())) && (crmsShift === "All" || (row[crmsShift] || 0) > 0) && (crmsStatus === "All" || (crms.details || []).some((item) => (item.employeeId || item.crmsName) === (row.employeeId || row.employeeName) && item.status === crmsStatus)) && (crmsDesk === "All" || (row.deskCounts?.[crmsDesk] || 0) > 0);
	}), [
		crms.rows,
		crms.details,
		crmsSearch,
		crmsShift,
		crmsStatus,
		crmsDesk
	]);
	const crmsDetailRows = (0, import_react.useMemo)(() => (crms.details || []).filter((item) => (crmsShift === "All" || item.shift === crmsShift) && (crmsStatus === "All" || item.status === crmsStatus) && (crmsDesk === "All" || item.desk === crmsDesk) && (!crmsSearch || `${item.employeeName || ""} ${item.employeeId || ""} ${item.crmsName || ""}`.toLowerCase().includes(crmsSearch.toLowerCase()))), [
		crms.details,
		crmsSearch,
		crmsShift,
		crmsStatus,
		crmsDesk
	]);
	const shiftDetailEmployeeMatches = (item, selected) => Boolean(selected) && (selected.employeeId && item.employeeId === selected.employeeId || !selected.employeeId && item.crmsName === selected.employeeName);
	const selectedCrmsShiftRows = (0, import_react.useMemo)(() => (crms.details || []).filter((item) => shiftDetailEmployeeMatches(item, crmsShiftDetails) && item.shift === crmsShiftDetails?.shift && item.status !== "Rostered but absent"), [crms.details, crmsShiftDetails]);
	const selectedRosterShiftRows = (0, import_react.useMemo)(() => (crms.rosterEntries || []).filter((item) => crmsShiftDetails?.employeeId && item.employeeId === crmsShiftDetails.employeeId && item.shift === crmsShiftDetails.shift), [crms.rosterEntries, crmsShiftDetails]);
	const selectedCrmsRowsByDate = (0, import_react.useMemo)(() => selectedCrmsShiftRows.reduce((result, item) => {
		const key = String(item.date || "");
		result[key] = [...result[key] || [], item];
		return result;
	}, {}), [selectedCrmsShiftRows]);
	const pairedShiftRows = (0, import_react.useMemo)(() => {
		return Array.from(/* @__PURE__ */ new Set([...selectedCrmsShiftRows.map((item) => String(item.date || "")), ...selectedRosterShiftRows.map((item) => String(item.date || ""))])).filter(Boolean).sort().map((date) => {
			const crmsRows = Array.from(new Map((selectedCrmsRowsByDate[date] || []).map((item) => [`${item.desk || ""}:${item.crmsName || item.employeeId || ""}`, item])).values());
			const rosterRows = selectedRosterShiftRows.filter((item) => String(item.date || "") === date);
			const crmsMatched = crmsRows.length > 0 && crmsRows.every((item) => [
				"Matched",
				"Replacement match",
				"Reassigned match"
			].includes(item.status));
			return {
				id: `${date}:${crmsShiftDetails?.employeeId || crmsShiftDetails?.employeeName}:${crmsShiftDetails?.shift}`,
				date,
				rosterRows,
				crmsRows,
				mismatch: !crmsMatched || !rosterRows.length
			};
		});
	}, [
		selectedCrmsShiftRows,
		selectedRosterShiftRows,
		selectedCrmsRowsByDate,
		crmsShiftDetails
	]);
	const rosterShiftResult = (roster) => {
		const actualRows = selectedCrmsRowsByDate[String(roster.date || "")] || [];
		if (!actualRows.length) return {
			label: "Not in CRMS",
			mismatch: true
		};
		if (actualRows.some((item) => ![
			"Matched",
			"Replacement match",
			"Reassigned match"
		].includes(item.status))) return {
			label: "Mismatch",
			mismatch: true
		};
		return {
			label: "Matched",
			mismatch: false
		};
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			sx: {
				p: {
					xs: 1.75,
					md: 2.1
				},
				borderRadius: 3,
				color: "#fff",
				bgcolor: "#0057B7",
				backgroundImage: `linear-gradient(105deg,#08103A 0%,${reportTone.color} 80%) !important`,
				boxShadow: "0 12px 28px rgba(0,87,183,.18)"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				sx: {
					justifyContent: "space-between",
					alignItems: { md: "center" }
				},
				direction: {
					xs: "column",
					md: "row"
				},
				spacing: 2,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontWeight: 950,
						fontSize: 22
					},
					children: "Crew Activity Report"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						opacity: .9,
						fontSize: 12,
						fontWeight: 700
					},
					children: "Detailed history and consolidated duty, replacement, training and leave reporting."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outlined",
					startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 16 }),
					onClick: isTrainingReport ? () => setTrainingRefresh((value) => value + 1) : reportMode === "leave-duty-segregation" ? () => setLeaveDutyRefresh((value) => value + 1) : reportMode === "matrix" ? loadMatrix : reportMode === "crms" ? () => loadCrms(true) : load,
					sx: {
						color: "#fff",
						borderColor: "rgba(255,255,255,.72)",
						textTransform: "none",
						fontWeight: 900
					},
					children: reportMode === "crms" && !(crms.rows || []).length ? "Load report" : "Refresh"
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
			elevation: 0,
			sx: {
				borderRadius: 3,
				overflow: "hidden"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
				value: reportMode,
				onChange: (_, value) => {
					setReportMode(value);
					if ((value === "matrix" || value === "coff" && !isAdminUser) && !(matrix.rows || []).length) loadMatrix();
				},
				variant: "scrollable",
				scrollButtons: "auto",
				sx: {
					px: 1.25,
					borderBottom: "1px solid #E2E8F0",
					"& .MuiTabs-indicator": { background: reportTone.color }
				},
				children: Object.entries(visibleReportTabs).map(([value, tone]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
					value,
					label: tone.label,
					sx: {
						textTransform: "none",
						fontWeight: 900,
						"&&": { color: `${tone.color} !important` },
						"&&.Mui-selected": {
							color: `${tone.color} !important`,
							background: `${tone.tint} !important`,
							boxShadow: `inset 0 -3px 0 ${tone.color}`
						}
					}
				}, value))
			})
		}),
		isTrainingReport ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					p: 4,
					textAlign: "center"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrainingReports, {
				embeddedReport: true,
				reportView: reportMode === "training-history" ? "history" : "matrix",
				reportRefresh: trainingRefresh
			})
		}) : reportMode === "leave-duty-segregation" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					minHeight: 320,
					display: "grid",
					placeItems: "center"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminLeaveDutyReport, {
				embedded: true,
				refreshTrigger: leaveDutyRefresh
			})
		}) : reportMode === "replacement-pool" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					minHeight: 320,
					display: "grid",
					placeItems: "center"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReplacementRosterPanel, {})
		}) : reportMode === "coff" ? isAdminUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					minHeight: 320,
					display: "grid",
					placeItems: "center"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PastCompOffAdmin, { embedded: true })
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
			elevation: 0,
			sx: {
				borderRadius: 3,
				overflow: "hidden"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: {
					xs: "column",
					sm: "row"
				},
				justifyContent: "space-between",
				alignItems: { sm: "center" },
				sx: {
					px: 2,
					py: 1.5,
					borderBottom: "1px solid #E2E8F0"
				},
				spacing: 1,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: { fontWeight: 950 },
					children: "C-OFF Balance & Credit Report"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 12,
						color: "#64748B"
					},
					children: "Usable and non-expired C-OFF credits across visible employees. Bulk upload & manual credit are Admin-only."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "small",
					variant: "outlined",
					onClick: loadMatrix,
					startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 14 }),
					sx: {
						textTransform: "none",
						fontWeight: 850
					},
					children: "Refresh"
				})]
			}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					minHeight: 240,
					display: "grid",
					placeItems: "center"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: { overflowX: "auto" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					size: "small",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						sx: { background: "#F8FAFC" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								sx: { fontWeight: 900 },
								children: "Employee"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								sx: { fontWeight: 900 },
								children: "Group"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: { fontWeight: 900 },
								children: "Usable C-OFF"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: { fontWeight: 900 },
								children: "Non-expired"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: { fontWeight: 900 },
								children: "All credits"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: { fontWeight: 900 },
								children: "Details"
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [(matrix.rows || []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						hover: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontWeight: 850,
									fontSize: 13
								},
								children: row.employeeName || row.employeeId
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								variant: "caption",
								color: "text.secondary",
								children: row.employeeId
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: (row.periodGroupNames || []).join(", ") || row.groupName || "—" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: {
									fontWeight: 900,
									color: "#15803D"
								},
								children: row.compOffUsable || 0
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: {
									fontWeight: 850,
									color: "#9A6700"
								},
								children: row.compOffNonExpired || 0
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								children: (row.compOffCredits || []).length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									variant: "text",
									onClick: () => setCompOffDetails(row),
									sx: {
										textTransform: "none",
										fontWeight: 850
									},
									children: "View credits"
								})
							})
						]
					}, row.employeeId)), !(matrix.rows || []).length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						colSpan: 6,
						align: "center",
						sx: {
							py: 4,
							color: "#64748B"
						},
						children: "No C-OFF records available."
					}) })] })]
				})
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				elevation: 0,
				sx: {
					p: 2,
					borderRadius: 3
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: 1,
					useFlexGap: true,
					sx: {
						flexWrap: "wrap",
						gap: 1.5,
						"& .MuiTextField-root": { minWidth: 130 },
						alignItems: "center"
					},
					children: [
						reportMode === "detail" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
							select: true,
							size: "small",
							label: "Department",
							value: selectedDepartment,
							onChange: (event) => {
								const nextDept = event.target.value;
								setSelectedDepartment(nextDept);
								setEmployeeIds([]);
								load(nextDept);
							},
							sx: { minWidth: 175 },
							disabled: !report.isAdmin && (report.departments || []).length <= 1,
							children: [report.isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "All",
								children: "All departments"
							}), (report.departments || report.allDepartments || []).map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value,
								children: value
							}, value))]
						}),
						reportMode === "detail" && (report.canViewAll || report.isAdmin || report.employees && report.employees.length > 1) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmployeeMultiSelect, {
							options: filteredEmployeeOptions,
							value: employeeIds,
							onChange: setEmployeeIds,
							allOption: true
						}),
						reportMode !== "detail" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							select: true,
							size: "small",
							label: "Period",
							value: matrixPeriod,
							onChange: (event) => {
								setMatrixPeriod(event.target.value);
								if (reportMode === "crms") clearCrmsReport();
							},
							sx: { width: 115 },
							children: ["Date range", "Month"].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value,
								children: value
							}, value))
						}),
						reportMode !== "detail" && matrixPeriod === "Month" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							slotProps: { inputLabel: { shrink: true } },
							size: "small",
							type: "month",
							label: "Month",
							value: matrixMonth,
							onChange: (event) => {
								setMatrixMonth(event.target.value);
								if (reportMode === "crms") clearCrmsReport();
							},
							sx: { width: 155 }
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							slotProps: { inputLabel: { shrink: true } },
							size: "small",
							type: "date",
							label: "From",
							value: startDate,
							onChange: (event) => {
								setStartDate(event.target.value);
								if (reportMode === "crms") clearCrmsReport();
							}
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							slotProps: { inputLabel: { shrink: true } },
							size: "small",
							type: "date",
							label: "To",
							value: endDate,
							onChange: (event) => {
								setEndDate(event.target.value);
								if (reportMode === "crms") clearCrmsReport();
							}
						})] }),
						reportMode === "detail" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							select: true,
							size: "small",
							label: "Activity type",
							value: kind,
							onChange: (event) => setKind(event.target.value),
							sx: { minWidth: 170 },
							children: [
								"All",
								"Leave",
								"Training",
								"Sports",
								"C-OFF",
								"Replacement duty"
							].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value,
								children: value
							}, value))
						}) : reportMode === "matrix" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							select: true,
							size: "small",
							label: "Activity category",
							value: matrixKind,
							onChange: (event) => {
								setMatrixKind(event.target.value);
								setMatrixActivitySubtype("All");
								setMatrixEmployee([]);
							},
							sx: { minWidth: 165 },
							children: [
								"All",
								"Shift duty",
								"Leave",
								"Other"
							].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value,
								children: value
							}, value))
						}) : null,
						reportMode === "matrix" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
							select: true,
							size: "small",
							label: "Department",
							value: matrixDepartment,
							onChange: (event) => {
								setMatrixDepartment(event.target.value);
								setMatrixSubDepartment("All");
								setMatrixGroup("All");
								setMatrixEmployee([]);
							},
							sx: { width: 180 },
							disabled: !matrix.isAdmin && (matrix.departments || []).length <= 1,
							children: [matrix.isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "All",
								children: "All departments"
							}), (matrix.departments || []).map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value,
								children: value
							}, value))]
						}),
						reportMode === "matrix" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
							select: true,
							size: "small",
							label: "Sub-department",
							value: matrixSubDepartment,
							onChange: (event) => {
								setMatrixSubDepartment(event.target.value);
								setMatrixGroup("All");
								setMatrixEmployee([]);
							},
							sx: { width: 190 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "All",
								children: "All sub-departments"
							}), matrixSubDepartmentOptions.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value,
								children: value
							}, value))]
						}),
						reportMode === "matrix" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
							select: true,
							size: "small",
							label: "Activity subtype",
							value: matrixActivitySubtype,
							onChange: (event) => {
								setMatrixActivitySubtype(event.target.value);
								setMatrixEmployee([]);
							},
							sx: { width: 180 },
							disabled: matrixKind === "All",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "All",
								children: "All"
							}), matrixActivitySubtypeOptions.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value,
								children: value
							}, value))]
						}),
						reportMode === "matrix" && showMatrixGroup && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
							select: true,
							size: "small",
							label: "Shift group",
							value: matrixGroup,
							onChange: (event) => {
								setMatrixGroup(event.target.value);
								setMatrixEmployee([]);
							},
							sx: { width: 155 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "All",
								children: "All shift groups"
							}), availableMatrixGroups.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value,
								children: value
							}, value))]
						}),
						reportMode === "matrix" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmployeeMultiSelect, {
							options: matrixEmployeeOptions,
							value: matrixEmployee,
							onChange: setMatrixEmployee,
							label: "Compare employees (blank means all)"
						}),
						reportMode === "crms" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							size: "small",
							label: "Employee search",
							value: crmsSearch,
							onChange: (event) => setCrmsSearch(event.target.value),
							sx: { width: 190 }
						}),
						reportMode === "crms" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
							select: true,
							size: "small",
							label: "Actual shift",
							value: crmsShift,
							onChange: (event) => setCrmsShift(event.target.value),
							sx: { width: 135 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "All",
								children: "All shifts"
							}), [
								"Morning",
								"Evening",
								"Night"
							].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value,
								children: value
							}, value))]
						}),
						reportMode === "crms" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
							select: true,
							size: "small",
							label: "Reconciliation",
							value: crmsStatus,
							onChange: (event) => setCrmsStatus(event.target.value),
							sx: { width: 180 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "All",
								children: "All results"
							}), (crms.statuses || []).map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value,
								children: value
							}, value))]
						}),
						reportMode === "crms" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
							select: true,
							size: "small",
							label: "CRMS desk",
							value: crmsDesk,
							onChange: (event) => setCrmsDesk(event.target.value),
							sx: { width: 210 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "All",
								children: "All desks"
							}), (crms.deskRoles || []).map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value,
								children: value
							}, value))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: loading || reportMode === "detail" && !employeeIds.length || matrixPeriod !== "Month" && startDate > endDate,
							variant: "contained",
							onClick: reportMode === "matrix" ? loadMatrix : reportMode === "crms" ? () => loadCrms(false) : load,
							sx: {
								flex: "0 0 auto",
								textTransform: "none",
								fontWeight: 900,
								background: "#0057B7",
								whiteSpace: "nowrap"
							},
							children: "Load report"
						})
					]
				})
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "error",
				children: error
			}),
			reportMode === "detail" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					display: "grid",
					gridTemplateColumns: {
						xs: "repeat(2,minmax(0,1fr))",
						md: "repeat(5,minmax(0,1fr))"
					},
					gap: 1.5
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryTile, {
						title: "Leave",
						value: report.summary?.leave,
						detail: `${report.summary?.leaveApproved || 0} approved · ${report.summary?.leaveWeekend || 0} weekend · ${report.summary?.leaveHoliday || 0} holiday`,
						tone: "leave"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryTile, {
						title: "Training",
						value: report.summary?.training,
						detail: `${report.summary?.trainingDays || 0} approved day(s)`,
						tone: "training"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryTile, {
						title: "Sports",
						value: report.summary?.sports,
						detail: `${report.summary?.sportsApproved || 0} approved application(s)`,
						tone: "sports"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryTile, {
						title: "C-OFF",
						value: report.summary?.compOff,
						detail: `${report.summary?.compOffAvailable || 0} available · ${report.summary?.compOffUsedDays || 0} used · ${(report.summary?.compOffDates || []).slice(0, 2).map(displayDate).join(", ") || "no dates"}`,
						tone: "coff"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryTile, {
						title: "Replacement duty",
						value: report.summary?.replacement,
						detail: "Duties performed for leave coverage",
						tone: "replacement"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				elevation: 0,
				sx: {
					px: 1.5,
					py: .9,
					borderRadius: 2.5,
					border: "1px solid #F2CDD4",
					background: "#FFF9FA"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					sx: {
						fontSize: 11.5,
						fontWeight: 850,
						color: "#7F1D1D"
					},
					children: [
						"Leave split: ",
						report.summary?.leaveWorkingDay || 0,
						" weekday · ",
						report.summary?.leaveWeekend || 0,
						" weekend · ",
						report.summary?.leaveHoliday || 0,
						" holiday · ",
						report.summary?.leaveAppliedWithin24Hours || 0,
						" applied within 24 hours · ",
						report.summary?.leaveAppliedPrior24Hours || 0,
						" applied more than 24 hours earlier"
					]
				})
			})] }),
			reportMode === "detail" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				elevation: 0,
				sx: {
					overflow: "hidden",
					borderRadius: 3
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						md: "row"
					},
					sx: {
						p: 2,
						borderBottom: "1px solid #E2E8F0",
						gap: 1.5,
						justifyContent: "space-between",
						alignItems: { md: "center" }
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: { fontWeight: 850 },
						children: ["Activity explorer ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							label: `${rows.length} records`,
							size: "small",
							sx: { ml: 1 }
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						variant: "caption",
						color: "text.secondary",
						children: "Search within the loaded report. Newest activity first."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						sx: {
							gap: 1,
							flexWrap: "wrap"
						},
						direction: "row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								label: "Search activity or person",
								value: recordSearch,
								onChange: (e) => setRecordSearch(e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
								select: true,
								size: "small",
								label: "Status",
								value: recordStatus,
								onChange: (e) => setRecordStatus(e.target.value),
								sx: { minWidth: 125 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "All",
									children: "All statuses"
								}), recordStatuses.map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: status,
									children: status
								}, status))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: exportRows,
								disabled: loading || !rows.length,
								children: "Export CSV"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
								direction: "row",
								sx: {
									p: .4,
									bgcolor: "#F1F5F9",
									borderRadius: 2
								},
								children: ["table", "compare"].map((view) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									variant: detailView === view ? "contained" : "text",
									onClick: () => setDetailView(view),
									sx: { textTransform: "capitalize" },
									children: view
								}, view))
							})
						]
					})]
				}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						minHeight: 300,
						display: "grid",
						placeItems: "center"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
				}) : detailView === "compare" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrewActivityComparison, { rows }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						overflow: "auto",
						maxHeight: "55vh",
						minHeight: 260
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						stickyHeader: true,
						size: "small",
						sx: {
							"& tbody tr:nth-of-type(even)": { bgcolor: "#FAFCFF" },
							"& th": {
								bgcolor: "#F8FAFC",
								whiteSpace: "nowrap"
							},
							"& td": { py: 1.25 }
						},
						children: [
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 900 },
									children: "Date"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 900 },
									children: "Applied on"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 900 },
									children: "Day"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 900 },
									children: "Type"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 900 },
									children: "Employee"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 900 },
									children: "Particular"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 900 },
									children: "Status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontWeight: 900 },
									children: "Details"
								})
							] }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [!rows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								colSpan: 8,
								align: "center",
								sx: {
									py: 7,
									color: "#64748B"
								},
								children: "No activity found for the selected period."
							}) }), rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
								hover: true,
								sx: {
									"& td": { background: `${activityTone(row.kind).tint}80` },
									"& td:first-of-type": { borderLeft: `3px solid ${activityTone(row.kind).color}` }
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
										sx: {
											whiteSpace: "nowrap",
											fontWeight: 750
										},
										children: [displayDate(row.date), row.endDate && row.endDate !== row.date && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: { display: "block" },
											variant: "caption",
											children: ["to ", displayDate(row.endDate)]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { whiteSpace: "nowrap" },
										children: row.appliedOn ? new Date(row.appliedOn).toLocaleString("en-IN", {
											day: "2-digit",
											month: "short",
											year: "numeric",
											hour: "2-digit",
											minute: "2-digit"
										}) : "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.dayLabel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: row.dayLabel,
										sx: {
											fontWeight: 800,
											...row.isHoliday ? {
												background: "#FDE8EC",
												color: "#C62828"
											} : row.isWeekend ? {
												background: "#FFF4CC",
												color: "#9A6700"
											} : {
												background: "#F1F5F9",
												color: "#475569"
											}
										}
									}) : "—" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: row.kind,
										sx: {
											fontWeight: 850,
											background: activityTone(row.kind).tint,
											color: activityTone(row.kind).color
										}
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										spacing: .1,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												fontSize: 13,
												fontWeight: 750
											},
											children: row.employeeName || row.employeeId || "—"
										}), row.employeeId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											variant: "caption",
											children: row.employeeId
										})]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 800 },
										children: row.title || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: row.status || "—",
										variant: "outlined"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
										row.detail || "—",
										row.groupName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: { display: "block" },
											variant: "caption",
											children: row.groupName
										}),
										row.kind === "Replacement duty" && String(row.employeeId || "").trim() === String(currentEmployeeId || "").trim() && halfDutyByDate[String(row.date || "").slice(0, 10)] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
											sx: { mt: .5 },
											children: halfDutyByDate[String(row.date || "").slice(0, 10)].halfDutyDeclared ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: "Half-Duty Declared ✓",
												color: "success",
												sx: {
													height: 20,
													fontSize: 10,
													fontWeight: 850
												}
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "outlined",
												onClick: () => setHalfDutyModalItem(halfDutyByDate[String(row.date || "").slice(0, 10)]),
												sx: {
													py: .1,
													px: .9,
													fontSize: 10.5,
													fontWeight: 900,
													textTransform: "none",
													color: "#9A6700",
													borderColor: "#F59E0B",
													background: "#FFFBEB"
												},
												children: "Declare Half-Duty (C-OFF)"
											})
										})
									] })
								]
							}, `${row.kind}-${row.id}`))] })
						]
					})
				})]
			}) : reportMode === "matrix" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				elevation: 0,
				sx: {
					overflow: "hidden",
					borderRadius: 3
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					sx: {
						px: 2,
						py: 1.4,
						borderBottom: "1px solid #E2E8F0",
						justifyContent: "space-between",
						alignItems: "center"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontWeight: 950,
							color: "#0F172A"
						},
						children: "Consolidated crew duty and activity matrix"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							fontSize: 11.5,
							color: "#64748B"
						},
						children: [
							"Final roster/assigned duties, replacement duties, approved training and approved leave; approved leave, training and training-linked OFF dates are excluded from duty totals · ",
							displayDate(matrix.startDate),
							" to ",
							displayDate(matrix.endDate)
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						label: `${matrixRows.length} employee(s)`,
						size: "small",
						sx: { fontWeight: 850 }
					})]
				}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						minHeight: 300,
						display: "grid",
						placeItems: "center"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						overflow: "auto",
						maxHeight: "calc(100vh - 365px)"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						stickyHeader: true,
						size: "small",
						sx: { minWidth: 900 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								sx: {
									fontWeight: 900,
									minWidth: 230,
									position: "sticky",
									left: 0,
									zIndex: 4,
									bgcolor: "#F8FAFC"
								},
								children: "Employee"
							}),
							showDuties && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: { fontWeight: 900 },
								children: "Shift duty total"
							}), visibleDutyCategories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: { fontWeight: 900 },
								children: category
							}, category))] }),
							showReplacement && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: {
									fontWeight: 900,
									background: TILE.replacement.tint,
									color: TILE.replacement.color
								},
								children: "Replacement duties"
							}),
							showTraining && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: {
									fontWeight: 900,
									background: TILE.training.tint,
									color: TILE.training.color
								},
								children: "Training days (of 7)"
							}),
							showCompOff && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
								align: "right",
								sx: {
									fontWeight: 900,
									background: TILE.coff.tint,
									color: TILE.coff.color
								},
								children: ["C-OFF", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									component: "span",
									sx: {
										display: "block",
										fontSize: 9.5,
										color: "#64748B",
										fontWeight: 750
									},
									children: "Usable / non-expired"
								})]
							}),
							showLeave && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: {
									fontWeight: 900,
									background: TILE.leave.tint,
									color: TILE.leave.color
								},
								children: "Total leave days"
							}), visibleLeaveCategories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: { fontWeight: 900 },
								children: category
							}, category))] })
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [
							!matrixRows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
								colSpan: matrixColumnCount,
								align: "center",
								sx: {
									py: 7,
									color: "#64748B"
								},
								children: [
									"No ",
									matrixKind === "All" ? "employee activity" : matrixKind.toLowerCase(),
									" found for the selected filters."
								]
							}) }),
							matrixRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
								hover: true,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
										sx: {
											position: "sticky",
											left: 0,
											zIndex: 2,
											bgcolor: "white"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: { fontWeight: 850 },
												children: row.employeeName || row.employeeId
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												sx: { display: "block" },
												variant: "caption",
												children: [
													row.designation || "—",
													" · ",
													row.employeeId
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												variant: "caption",
												sx: { color: "#64748B" },
												children: [
													(row.departments || []).join(", ") || "No department",
													(row.subDepartments || []).length ? ` / ${row.subDepartments.join(", ")}` : "",
													(row.periodGroupNames || []).length ? ` · ${row.periodGroupNames.join(", ")}` : ""
												]
											})
										]
									}),
									showDuties && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										sx: { fontWeight: 850 },
										children: row.shiftDutyDays || 0
									}), visibleDutyCategories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										children: row.dutyCounts?.[category] || 0
									}, category))] }),
									showReplacement && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										sx: {
											fontWeight: 850,
											background: TILE.replacement.tint,
											color: TILE.replacement.color
										},
										children: row.replacementDutyDays || 0
									}),
									showTraining && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										sx: { background: TILE.training.tint },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "small",
											variant: "outlined",
											disabled: !(row.trainings || []).length,
											onClick: () => setTrainingDetails(row),
											sx: {
												minWidth: 72,
												textTransform: "none",
												fontWeight: 900,
												color: "#6A1B9A",
												borderColor: "#CDB4EA"
											},
											children: [
												row.trainingDays || 0,
												" / ",
												row.trainingTargetDays || matrix.trainingTargetDays || 7
											]
										})
									}),
									showCompOff && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										sx: { background: TILE.coff.tint },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "small",
											variant: "text",
											disabled: !(row.compOffCredits || []).length,
											onClick: () => setCompOffDetails(row),
											sx: {
												minWidth: 54,
												px: .6,
												textTransform: "none",
												fontWeight: 950,
												color: row.compOffNonExpired ? "#9A6700" : "#64748B"
											},
											children: [
												row.compOffUsable || 0,
												" / ",
												row.compOffNonExpired || 0
											]
										})
									}),
									showLeave && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										sx: {
											fontWeight: 850,
											background: TILE.leave.tint,
											color: TILE.leave.color
										},
										children: row.leaveTotal || 0
									}), visibleLeaveCategories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										children: row.leaveByType?.[category] || 0
									}, category))] })
								]
							}, row.employeeId)),
							!!matrixRows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
								sx: { "& td": {
									position: "sticky",
									bottom: 0,
									background: "#E8F5F1",
									fontWeight: 950,
									borderTop: "2px solid #9FD8C8"
								} },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
										"Total (",
										matrixRows.length,
										")"
									] }),
									showDuties && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										children: matrixTotals.assignedDutyDays
									}), visibleDutyCategories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										children: matrixTotals.dutyCounts[category] || 0
									}, category))] }),
									showReplacement && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										children: matrixTotals.replacementDutyDays
									}),
									showTraining && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										children: matrixTotals.trainingDays
									}),
									showCompOff && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
										align: "right",
										children: [
											matrixTotals.compOffUsable,
											" / ",
											matrixTotals.compOffNonExpired
										]
									}),
									showLeave && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										children: matrixTotals.leaveTotal
									}), visibleLeaveCategories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										children: matrixTotals.leaveByType[category] || 0
									}, category))] })
								]
							})
						] })]
					})
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				spacing: 1.5,
				children: [
					crms.sourceWarning && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
						severity: "warning",
						children: ["Live CRMS refresh was unavailable; showing cached CRMS records. ", crms.sourceWarning]
					}),
					!loading && !(crms.rows || []).length && !crms.logCount && !crms.sourceWarning && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
						severity: "info",
						children: [
							"Choose the period, then click ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Load report" }),
							". CRMS data is not fetched automatically when this tab opens."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							display: "grid",
							gridTemplateColumns: {
								xs: "repeat(2,minmax(0,1fr))",
								md: "repeat(5,minmax(0,1fr))"
							},
							gap: 1.25
						},
						children: [
							[
								"CRMS logs",
								crms.logCount || 0,
								crms.source || "No source"
							],
							[
								"Unique CRMS duties",
								crms.summary?.actualAssignments || 0,
								"Employee + date + shift; simultaneous desks count once"
							],
							[
								"Roster matched",
								`${crms.summary?.matchPercent || 0}%`,
								`${crms.summary?.matched || 0} unique duties aligned`
							],
							[
								"Exceptions",
								crms.summary?.exceptions || 0,
								"Mismatch, missing roster or absent"
							],
							[
								"Unmapped names",
								crms.summary?.unmapped || 0,
								"Needs employee alias review"
							]
						].map(([label, value, detail]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
							elevation: 0,
							sx: {
								p: 1.5,
								borderRadius: 3,
								border: "1px solid #D9E7F5",
								background: label === "Exceptions" || label === "Unmapped names" ? "#FFF8ED" : "#F7FBFF"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 11.5,
										color: "#475569",
										fontWeight: 850
									},
									children: label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										mt: .4,
										fontSize: 25,
										lineHeight: 1.1,
										fontWeight: 950,
										color: "#0B4F8A"
									},
									children: value
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										mt: .5,
										fontSize: 10.5,
										color: "#64748B"
									},
									children: detail
								})
							]
						}, label))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						elevation: 0,
						sx: {
							overflow: "hidden",
							borderRadius: 3
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							sx: {
								px: 2,
								py: 1.35,
								borderBottom: "1px solid #E2E8F0",
								justifyContent: "space-between",
								alignItems: "center"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: { fontWeight: 950 },
								children: "Unique CRMS duties by employee"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11.5,
									color: "#64748B"
								},
								children: "One employee/date/shift is one duty; simultaneous desk postings remain available in the comparison details."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								label: `${crmsRows.length} employee(s)`,
								sx: { fontWeight: 850 }
							})]
						}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								minHeight: 260,
								display: "grid",
								placeItems: "center"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: { overflow: "auto" },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								size: "small",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 900 },
										children: "Employee"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										sx: { fontWeight: 900 },
										children: "Unique duty total"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										sx: { fontWeight: 900 },
										children: "Morning"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										sx: { fontWeight: 900 },
										children: "Evening"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										sx: { fontWeight: 900 },
										children: "Night"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										sx: { fontWeight: 900 },
										children: "Roster matched"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										sx: { fontWeight: 900 },
										children: "Replacement"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										sx: { fontWeight: 900 },
										children: "Exceptions"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										sx: { fontWeight: 900 },
										children: "Rostered absent"
									})
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [!crmsRows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									colSpan: 9,
									align: "center",
									sx: {
										py: 6,
										color: "#64748B"
									},
									children: "No CRMS duty data found for the selected filters."
								}) }), crmsRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									hover: true,
									onClick: () => setCrmsEmployeeDetails(row),
									sx: { cursor: "pointer" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: { fontWeight: 850 },
											children: row.employeeName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											variant: "caption",
											children: row.employeeId || "CRMS name not mapped"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											sx: { fontWeight: 900 },
											children: row.actualDuties || 0
										}),
										[
											"Morning",
											"Evening",
											"Night"
										].map((shift) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												onClick: (event) => {
													event.stopPropagation();
													setCrmsOnly(false);
													setCrmsShiftDetails({
														...row,
														shift
													});
												},
												sx: {
													minWidth: 34,
													px: .5,
													fontWeight: 900,
													textTransform: "none",
													color: "#0057B7"
												},
												children: row[shift] || 0
											})
										}, shift)),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											sx: {
												color: "#15803D",
												fontWeight: 850
											},
											children: row.matched || 0
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											children: row.replacementDuties || 0
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											sx: {
												color: row.exceptions ? "#C2410C" : "inherit",
												fontWeight: 850
											},
											children: row.exceptions || 0
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											align: "right",
											children: row.rosteredButAbsent || 0
										})
									]
								}, row.employeeId || row.employeeName))] })]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						elevation: 0,
						sx: {
							overflow: "hidden",
							borderRadius: 3
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							sx: {
								px: 2,
								py: 1.35,
								borderBottom: "1px solid #E2E8F0",
								justifyContent: "space-between",
								alignItems: "center"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: { fontWeight: 950 },
								children: "Reconciliation evidence"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11.5,
									color: "#64748B"
								},
								children: "CRMS name and desk are preserved beside the final Crew assignment for audit."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								label: `${crmsDetailRows.length} row(s)`,
								sx: { fontWeight: 850 }
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							sx: {
								overflow: "auto",
								maxHeight: 430
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								stickyHeader: true,
								size: "small",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 900 },
										children: "Date / shift"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 900 },
										children: "CRMS employee"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 900 },
										children: "Desk"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 900 },
										children: "Roster / assigned"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 900 },
										children: "Result"
									})
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [!crmsDetailRows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									colSpan: 5,
									align: "center",
									sx: {
										py: 5,
										color: "#64748B"
									},
									children: "No reconciliation evidence matches the filters."
								}) }), crmsDetailRows.map((item) => {
									const good = [
										"Matched",
										"Replacement match",
										"Reassigned match"
									].includes(item.status);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										hover: true,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
												sx: { whiteSpace: "nowrap" },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													sx: {
														fontSize: 12.5,
														fontWeight: 850
													},
													children: [
														displayDate(item.date),
														" · ",
														item.shift
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													variant: "caption",
													children: item.logKey
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 12.5,
													fontWeight: 800
												},
												children: item.crmsName || item.employeeName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												variant: "caption",
												children: item.employeeId ? `${item.employeeName || "Mapped"} · ${item.employeeId}` : `Unmapped · confidence ${Math.round((item.matchConfidence || 0) * 100)}%`
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.desk }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 12.5,
													fontWeight: 850
												},
												children: item.assignedDuty
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												variant: "caption",
												children: [item.groupName || "No group", item.replacementFor ? ` · for ${item.replacementFor}` : ""]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: item.status,
												sx: {
													fontWeight: 850,
													background: good ? "#DCFCE7" : "#FFF1DD",
													color: good ? "#15803D" : "#C2410C"
												}
											}) })
										]
									}, item.id);
								})] })]
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(trainingDetails),
				onClose: () => setTrainingDetails(null),
				fullWidth: true,
				maxWidth: "sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						fontWeight: 950
					},
					children: ["Training details", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						onClick: () => setTrainingDetails(null),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 19 })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					children: trainingDetails && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 1.25,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontWeight: 950,
								fontSize: 17
							},
							children: trainingDetails.employeeName || trainingDetails.employeeId
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								color: "#64748B",
								fontSize: 12
							},
							children: [
								trainingDetails.employeeId,
								" · ",
								trainingDetails.trainingDays || 0,
								" of ",
								trainingDetails.trainingTargetDays || matrix.trainingTargetDays || 7,
								" training days"
							]
						})] }), (trainingDetails.trainings || []).map((training) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
							variant: "outlined",
							sx: {
								p: 1.4,
								borderColor: "#D8C4EE",
								background: "#FCF9FF"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								sx: { justifyContent: "space-between" },
								direction: "row",
								spacing: 1,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										color: "#4A148C",
										fontWeight: 900
									},
									children: training.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										mt: .3,
										color: "#64748B",
										fontSize: 11.5
									},
									children: [
										displayDate(training.startDate),
										training.endDate && training.endDate !== training.startDate ? ` to ${displayDate(training.endDate)}` : "",
										training.location ? ` · ${training.location}` : ""
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: `${training.days || 0} day(s)`,
									sx: {
										fontWeight: 850,
										background: "#F0E7FA",
										color: "#6A1B9A"
									}
								})]
							})
						}, training.id))]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(compOffDetails),
				onClose: () => setCompOffDetails(null),
				fullWidth: true,
				maxWidth: "md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						fontWeight: 950
					},
					children: ["C-OFF details", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						onClick: () => setCompOffDetails(null),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 19 })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					children: compOffDetails && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 1.5,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontWeight: 950,
									fontSize: 17
								},
								children: compOffDetails.employeeName || compOffDetails.employeeId
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									color: "#64748B",
									fontSize: 12
								},
								children: [compOffDetails.employeeId, " · Current C-OFF credit position"]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: {
									xs: "column",
									sm: "row"
								},
								spacing: 1,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
										variant: "outlined",
										sx: {
											flex: 1,
											p: 1.4,
											borderColor: "#86EFAC",
											background: "#F0FDF4"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												color: "#64748B",
												fontSize: 10.5,
												fontWeight: 850,
												textTransform: "uppercase"
											},
											children: "Usable"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												color: "#15803D",
												fontSize: 25,
												fontWeight: 950
											},
											children: compOffDetails.compOffUsable || 0
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
										variant: "outlined",
										sx: {
											flex: 1,
											p: 1.4,
											borderColor: "#FCD34D",
											background: "#FFFBEB"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												color: "#64748B",
												fontSize: 10.5,
												fontWeight: 850,
												textTransform: "uppercase"
											},
											children: "Total non-expired"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												color: "#9A6700",
												fontSize: 25,
												fontWeight: 950
											},
											children: compOffDetails.compOffNonExpired || 0
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
										variant: "outlined",
										sx: {
											flex: 1,
											p: 1.4,
											borderColor: "#CBD5E1",
											background: "#F8FAFC"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												color: "#64748B",
												fontSize: 10.5,
												fontWeight: 850,
												textTransform: "uppercase"
											},
											children: "All credits"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: {
												color: "#334155",
												fontSize: 25,
												fontWeight: 950
											},
											children: (compOffDetails.compOffCredits || []).length
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								sx: {
									maxHeight: 430,
									overflow: "auto",
									border: "1px solid #E2E8F0",
									borderRadius: 2
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									stickyHeader: true,
									size: "small",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Earned date"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Expiry"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Status"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Reason / source"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Used date"
										})
									] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: (compOffDetails.compOffCredits || []).map((credit) => {
										const status = String(credit.status || "Available");
										const available = Boolean(credit.usable);
										const expired = status.toLowerCase() === "expired";
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											hover: true,
											sx: !credit.nonExpired ? {
												opacity: .65,
												background: "#F8FAFC"
											} : void 0,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: {
														whiteSpace: "nowrap",
														fontWeight: 800
													},
													children: displayDate(credit.earnedDate)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { whiteSpace: "nowrap" },
													children: displayDate(credit.expiryDate)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: status,
													sx: {
														fontWeight: 850,
														background: available ? "#DCFCE7" : expired ? "#E2E8F0" : "#FFF4CC",
														color: available ? "#15803D" : expired ? "#475569" : "#9A6700"
													}
												}) }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 12,
														fontWeight: 800
													},
													children: credit.reason || "—"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
													sx: {
														fontSize: 10.5,
														color: "#64748B"
													},
													children: [credit.source || "System", credit.groupName ? ` · ${credit.groupName}` : ""]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { whiteSpace: "nowrap" },
													children: credit.usedDate ? displayDate(credit.usedDate) : "—"
												})
											]
										}, credit.id);
									}) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									color: "#64748B",
									fontSize: 10.5
								},
								children: "Usable means an Available credit whose expiry date has not passed. Total non-expired includes every credit that has not reached its expiry date, including reserved or used credits."
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(crmsEmployeeDetails),
				onClose: () => setCrmsEmployeeDetails(null),
				fullWidth: true,
				maxWidth: "md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						fontWeight: 950
					},
					children: [
						"CRMS duty evidence · ",
						crmsEmployeeDetails?.employeeName || "Employee",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							onClick: () => setCrmsEmployeeDetails(null),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 19 })
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
						spacing: 1,
						children: (crms.details || []).filter((item) => crmsEmployeeDetails && (crmsEmployeeDetails.employeeId && item.employeeId === crmsEmployeeDetails.employeeId || !crmsEmployeeDetails.employeeId && item.crmsName === crmsEmployeeDetails.employeeName)).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
							variant: "outlined",
							sx: {
								p: 1.25,
								borderColor: "#D9E7F5"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								sx: { justifyContent: "space-between" },
								direction: {
									xs: "column",
									sm: "row"
								},
								spacing: 1,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: { fontWeight: 900 },
									children: [
										displayDate(item.date),
										" · ",
										item.shift,
										" · ",
										item.desk
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										mt: .25,
										fontSize: 11.5,
										color: "#64748B"
									},
									children: [
										"CRMS: ",
										item.crmsName || "Not listed",
										" · Assigned: ",
										item.assignedDuty,
										item.groupName ? ` · ${item.groupName}` : ""
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: item.status,
									sx: {
										alignSelf: "flex-start",
										fontWeight: 850
									}
								})]
							})
						}, item.id))
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(crmsShiftDetails),
				onClose: () => setCrmsShiftDetails(null),
				fullWidth: true,
				maxWidth: "lg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						fontWeight: 950
					},
					children: [
						crmsShiftDetails?.shift || "Shift",
						" duties · ",
						crmsShiftDetails?.employeeName || "Employee",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							onClick: () => setCrmsShiftDetails(null),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 19 })
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 1.5,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
								sx: {
									justifyContent: "space-between",
									alignItems: { sm: "center" },
									gap: 1
								},
								direction: {
									xs: "column",
									sm: "row"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 12,
										color: "#64748B"
									},
									children: "One row represents one employee/date/shift. Multiple simultaneous CRMS desks remain listed together and count as one duty. Red rows require review."
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: { display: "none" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
									variant: "outlined",
									sx: {
										overflow: "hidden",
										borderColor: "#B9D5F7"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										sx: {
											px: 1.5,
											py: 1,
											bgcolor: "#F3F8FE",
											borderBottom: "1px solid #D9E7F5",
											justifyContent: "space-between"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: { fontWeight: 950 },
											children: "CRMS duties"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: `${selectedCrmsShiftRows.length} posting(s)`
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											maxHeight: 440,
											overflow: "auto"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
											stickyHeader: true,
											size: "small",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 900 },
													children: "Date"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 900 },
													children: "CRMS desk / name"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 900 },
													children: "Result"
												})
											] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [!selectedCrmsShiftRows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
												colSpan: 3,
												align: "center",
												sx: {
													py: 5,
													color: "#64748B"
												},
												children: [
													"No CRMS ",
													crmsShiftDetails?.shift,
													" posting found."
												]
											}) }), selectedCrmsShiftRows.map((item) => {
												const matched = [
													"Matched",
													"Replacement match",
													"Reassigned match"
												].includes(item.status);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
													sx: matched ? void 0 : {
														bgcolor: "#FEF2F2",
														"& td": { borderColor: "#FECACA" }
													},
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
															sx: {
																whiteSpace: "nowrap",
																fontWeight: 800
															},
															children: displayDate(item.date)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															sx: {
																fontSize: 12.5,
																fontWeight: 850
															},
															children: item.desk
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															variant: "caption",
															children: item.crmsName || "Not listed"
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															size: "small",
															label: item.status,
															sx: {
																fontWeight: 850,
																bgcolor: matched ? "#DCFCE7" : "#FEE2E2",
																color: matched ? "#15803D" : "#B91C1C"
															}
														}) })
													]
												}, item.id);
											})] })]
										})
									})]
								}), !crmsOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
									variant: "outlined",
									sx: {
										overflow: "hidden",
										borderColor: "#BDE6D4"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										sx: {
											px: 1.5,
											py: 1,
											bgcolor: "#F3FCF7",
											borderBottom: "1px solid #CFE9D9",
											justifyContent: "space-between"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: { fontWeight: 950 },
											children: "Final roster duties"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: `${selectedRosterShiftRows.length} duty day(s)`
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											maxHeight: 440,
											overflow: "auto"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
											stickyHeader: true,
											size: "small",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 900 },
													children: "Date"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 900 },
													children: "Roster assignment"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													sx: { fontWeight: 900 },
													children: "CRMS check"
												})
											] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [!selectedRosterShiftRows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
												colSpan: 3,
												align: "center",
												sx: {
													py: 5,
													color: "#64748B"
												},
												children: [
													"No final ",
													crmsShiftDetails?.shift,
													" roster duty found."
												]
											}) }), selectedRosterShiftRows.map((item) => {
												const result = rosterShiftResult(item);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
													sx: result.mismatch ? {
														bgcolor: "#FEF2F2",
														"& td": { borderColor: "#FECACA" }
													} : void 0,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
															sx: {
																whiteSpace: "nowrap",
																fontWeight: 800
															},
															children: displayDate(item.date)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															sx: {
																fontSize: 12.5,
																fontWeight: 850
															},
															children: item.shift
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
															variant: "caption",
															children: [item.groupName || "No group", item.replacementDuty ? " · Replacement" : ""]
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
															size: "small",
															label: result.label,
															sx: {
																fontWeight: 850,
																bgcolor: result.mismatch ? "#FEE2E2" : "#DCFCE7",
																color: result.mismatch ? "#B91C1C" : "#15803D"
															}
														}) })
													]
												}, item.id);
											})] })]
										})
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								variant: "outlined",
								sx: {
									overflow: "hidden",
									borderColor: "#B9D5F7"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: "row",
									sx: {
										px: 1.5,
										py: 1,
										bgcolor: "#F3F8FE",
										borderBottom: "1px solid #D9E7F5",
										justifyContent: "space-between"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: { fontWeight: 950 },
										children: "CRMS and COMPASS duty comparison"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: `${pairedShiftRows.length} duty row(s)`
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
									sx: {
										maxHeight: 500,
										overflow: "auto"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
										stickyHeader: true,
										size: "small",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													width: "42%",
													fontWeight: 900
												},
												children: "CRMS"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													width: "38%",
													fontWeight: 900
												},
												children: "COMPASS"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													width: "20%",
													fontWeight: 900
												},
												children: "Remarks"
											})
										] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [!pairedShiftRows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
											colSpan: 3,
											align: "center",
											sx: {
												py: 5,
												color: "#64748B"
											},
											children: [
												"No duty comparison found for ",
												crmsShiftDetails?.shift,
												"."
											]
										}) }), pairedShiftRows.map((item) => {
											const matched = !item.mismatch;
											const remark = !item.crmsRows.length ? "Not in CRMS" : !item.rosterRows.length ? "Not in COMPASS" : matched ? "Matched" : "Mismatch";
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
												sx: item.mismatch ? {
													bgcolor: "#FEF2F2",
													"& td": { borderColor: "#FECACA" }
												} : void 0,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
														sx: {
															mb: .45,
															fontSize: 12.5,
															fontWeight: 950
														},
														children: [
															displayDate(item.date),
															" · ",
															crmsShiftDetails?.shift
														]
													}), item.crmsRows.length ? item.crmsRows.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
														sx: {
															fontSize: 11.5,
															fontWeight: 800
														},
														children: [entry.desk, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
															component: "span",
															sx: {
																ml: .5,
																fontSize: 10.5,
																color: "#64748B"
															},
															children: ["· ", entry.crmsName || "Not listed"]
														})]
													}, entry.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															color: "#B91C1C",
															fontSize: 11.5,
															fontWeight: 850
														},
														children: "No CRMS posting"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
														sx: {
															mb: .45,
															fontSize: 12.5,
															fontWeight: 950
														},
														children: [
															displayDate(item.date),
															" · ",
															crmsShiftDetails?.shift
														]
													}), item.rosterRows.length ? item.rosterRows.map((roster) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
														sx: { mb: .3 },
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															sx: {
																fontSize: 11.5,
																fontWeight: 850
															},
															children: roster.groupName || "No group"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
															sx: {
																fontSize: 10.5,
																color: "#64748B"
															},
															children: roster.assignmentType || (roster.replacementDuty ? "Replacement duty" : "Normal roster duty")
														})]
													}, roster.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
														sx: {
															color: "#B91C1C",
															fontSize: 11.5,
															fontWeight: 850
														},
														children: "No COMPASS duty"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
														size: "small",
														label: remark,
														sx: {
															fontWeight: 900,
															bgcolor: matched ? "#DCFCE7" : "#FEE2E2",
															color: matched ? "#15803D" : "#B91C1C"
														}
													}) })
												]
											}, item.id);
										})] })]
									})
								})]
							})
						]
					})
				})]
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HalfDutyDeclarationModal, {
			open: Boolean(halfDutyModalItem),
			onClose: () => setHalfDutyModalItem(null),
			item: halfDutyModalItem,
			onDeclared: async () => {
				loadHalfDutyEligible();
				await load();
			}
		})
	] });
}
export { CrewActivityReport as default };
