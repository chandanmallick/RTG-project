import { I as createLucideIcon, Jn as __toESM, Jt as Paper, Nt as Chip, R as api, St as Box, Un as require_react, Ut as IconButton, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, ft as DialogTitle, g as RefreshCw, h as Repeat2, ht as Dialog, l as X, n as AppShell, pt as DialogContent, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as TableContainer } from "./TableContainer-CGXtb2DT.js";
import { t as CalendarDays } from "./calendar-days-D21JSzS0.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as ShieldAlert } from "./shield-alert-B1MYwlWw.js";
// node_modules/lucide-react/dist/esm/icons/user-cog.js
/**
* lucide-react v0.284.0 - ISC
*/
var UserCog = createLucideIcon("UserCog", [
	["circle", {
		cx: "18",
		cy: "15",
		r: "3",
		key: "gjjjvw"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}],
	["path", {
		d: "M10 15H6a4 4 0 0 0-4 4v2",
		key: "1nfge6"
	}],
	["path", {
		d: "m21.7 16.4-.9-.3",
		key: "12j9ji"
	}],
	["path", {
		d: "m15.2 13.9-.9-.3",
		key: "1fdjdi"
	}],
	["path", {
		d: "m16.6 18.7.3-.9",
		key: "heedtr"
	}],
	["path", {
		d: "m19.1 12.2.3-.9",
		key: "1af3ki"
	}],
	["path", {
		d: "m19.6 18.7-.4-1",
		key: "1x9vze"
	}],
	["path", {
		d: "m16.8 12.3-.4-1",
		key: "vqeiwj"
	}],
	["path", {
		d: "m14.3 16.6 1-.4",
		key: "1qlj63"
	}],
	["path", {
		d: "m20.7 13.8 1-.4",
		key: "1v5t8k"
	}]
]);
// src/pages/AdminLeaveDutyReport.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var todayIso = () => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
var yearStartIso = () => `${(/* @__PURE__ */ new Date()).getFullYear()}-01-01`;
var formatDate = (value) => {
	if (!value) return "—";
	const parsed = /* @__PURE__ */ new Date(`${String(value).slice(0, 10)}T00:00:00`);
	if (Number.isNaN(parsed.getTime())) return String(value);
	return parsed.toLocaleDateString("en-IN", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	});
};
var csvEscape = (value) => `"${String(value ?? "").replace(/"/g, "\"\"")}"`;
var formatBreakupText = (breakup = {}) => Object.entries(breakup).map(([k, v]) => `${k}: ${v}`).join("; ");
var SECTIONS = {
	special: {
		title: "Leave During Special Events",
		color: "#B45309",
		tint: "#FEF3C7",
		icon: ShieldAlert,
		subtitle: "Leaves overlapping marked special events (Durga Puja, Diwali, etc.)"
	},
	other: {
		title: "Leave During Other Period",
		color: "#0057B7",
		tint: "#EAF3FC",
		icon: CalendarDays,
		subtitle: "Leaves outside special marked events"
	},
	extra: {
		title: "Double / Off-Day / Holiday Duty",
		color: "#0F766E",
		tint: "#E5F4F0",
		icon: Repeat2,
		subtitle: "Off-day, double, weekend or holiday duty for others"
	},
	admin: {
		title: "Duty Change by Admin",
		color: "#6D28D9",
		tint: "#F3E8FF",
		icon: UserCog,
		subtitle: "Admin/authority duty changes to Night (excl. own exchanges & acting SIC)"
	}
};
function KpiCard({ title, count, subtitle, color, tint, icon: Icon, active, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		onClick,
		sx: {
			p: 2,
			minWidth: 0,
			borderRadius: 3,
			cursor: "pointer",
			background: tint,
			border: active ? `2px solid ${color}` : `1px solid ${color}33`,
			boxShadow: "none",
			transition: "transform 0.12s ease, border-color 0.12s ease",
			"&:hover": { transform: "translateY(-1px)" }
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				justifyContent: "space-between",
				alignItems: "flex-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontWeight: 900,
						color: "#0F172A"
					},
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					size: 19,
					color
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					mt: 1,
					fontSize: 28,
					fontWeight: 950,
					color,
					lineHeight: 1
				},
				children: count ?? 0
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					mt: .6,
					fontSize: 11.5,
					color: "#475569",
					fontWeight: 750
				},
				children: subtitle
			})
		]
	});
}
function CountPill({ count, color, tint, onClick, tooltip }) {
	if (!count) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
		sx: {
			fontSize: 13,
			color: "#94A3B8",
			fontWeight: 600
		},
		children: "0"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
		size: "small",
		label: count,
		title: tooltip || "Click to view breakup & details",
		onClick,
		sx: {
			minWidth: 38,
			fontWeight: 900,
			fontSize: 13,
			cursor: "pointer",
			bgcolor: tint,
			color,
			border: `1px solid ${color}44`,
			"&:hover": {
				bgcolor: tint,
				filter: "brightness(0.95)",
				transform: "scale(1.04)"
			}
		}
	});
}
function AdminLeaveDutyReport({ embedded = false, refreshTrigger = 0 }) {
	const [startDate, setStartDate] = (0, import_react.useState)(yearStartIso);
	const [endDate, setEndDate] = (0, import_react.useState)(todayIso);
	const [department, setDepartment] = (0, import_react.useState)("All");
	const [leaveStatus, setLeaveStatus] = (0, import_react.useState)("Active");
	const [search, setSearch] = (0, import_react.useState)("");
	const [categoryFilter, setCategoryFilter] = (0, import_react.useState)("all");
	const [detailModal, setDetailModal] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [report, setReport] = (0, import_react.useState)({
		departments: [],
		specialEvents: [],
		summary: {
			employeeCount: 0,
			specialEventLeaveCount: 0,
			otherPeriodLeaveCount: 0,
			totalLeaveCount: 0,
			extraDutyCount: 0,
			adminDutyChangeCount: 0
		},
		employeeRows: []
	});
	const loadReport = (0, import_react.useCallback)(async () => {
		setLoading(true);
		setError("");
		try {
			const { data } = await api.get("/admin/leave-duty-report", { params: {
				startDate,
				endDate,
				department: department !== "All" ? department : void 0,
				leaveStatus
			} });
			setReport(data || {});
		} catch (err) {
			setError(err?.response?.data?.detail || "Failed to load Leave & Duty Segregation Report");
		} finally {
			setLoading(false);
		}
	}, [
		startDate,
		endDate,
		department,
		leaveStatus
	]);
	(0, import_react.useEffect)(() => {
		loadReport();
	}, [loadReport, refreshTrigger]);
	const filteredEmployees = (0, import_react.useMemo)(() => {
		const q = search.trim().toLowerCase();
		return (report.employeeRows || []).filter((emp) => {
			if (categoryFilter === "special" && !emp.specialEventLeaveCount) return false;
			if (categoryFilter === "other" && !emp.otherPeriodLeaveCount) return false;
			if (categoryFilter === "extra" && !emp.extraDutyCount) return false;
			if (categoryFilter === "admin" && !emp.adminDutyChangeCount) return false;
			if (!q) return true;
			return [
				emp.employeeId,
				emp.employeeName,
				emp.designation,
				emp.department,
				emp.groupName,
				...Object.keys(emp.specialEventBreakup || {}),
				...Object.keys(emp.otherPeriodBreakup || {}),
				...Object.keys(emp.extraDutyBreakup || {}),
				...Object.keys(emp.adminDutyChangeBreakup || {})
			].join(" ").toLowerCase().includes(q);
		});
	}, [
		report.employeeRows,
		categoryFilter,
		search
	]);
	const handleExportCsv = () => {
		const headers = [
			"Employee ID",
			"Employee Name",
			"Designation",
			"Department",
			"Leave During Special Events",
			"Special Event Breakup",
			"Leave During Other Period",
			"Other Leave Breakup",
			"Total Leaves",
			"Double / Off-Day / Holiday Duty",
			"Extra Duty Breakup",
			"Duty Change by Admin",
			"Admin Duty Change Breakup"
		];
		const rows = filteredEmployees.map((emp) => [
			emp.employeeId,
			emp.employeeName,
			emp.designation,
			emp.department,
			emp.specialEventLeaveCount,
			formatBreakupText(emp.specialEventBreakup),
			emp.otherPeriodLeaveCount,
			formatBreakupText(emp.otherPeriodBreakup),
			emp.totalLeaveCount,
			emp.extraDutyCount,
			formatBreakupText(emp.extraDutyBreakup),
			emp.adminDutyChangeCount,
			formatBreakupText(emp.adminDutyChangeBreakup)
		]);
		const csvContent = [headers.map(csvEscape).join(","), ...rows.map((r) => r.map(csvEscape).join(","))].join("\r\n");
		const blob = new Blob(["﻿" + csvContent], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `leave_duty_segregation_${startDate}_${endDate}.csv`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
	};
	const toggleCategory = (key) => {
		setCategoryFilter((prev) => prev === key ? "all" : key);
	};
	const summary = report.summary || {};
	const modalData = (0, import_react.useMemo)(() => {
		if (!detailModal) return null;
		const { emp, section } = detailModal;
		if (section === "special") return {
			title: `Leave During Special Events · ${emp.employeeName}`,
			subtitle: `${emp.employeeId}${emp.department ? ` • ${emp.department}` : ""} • ${emp.specialEventLeaveCount} leave day(s)`,
			breakup: emp.specialEventBreakup || {},
			color: SECTIONS.special.color,
			tint: SECTIONS.special.tint,
			kind: "leave",
			rows: emp.specialEventLeaves || []
		};
		if (section === "other") return {
			title: `Leave During Other Period · ${emp.employeeName}`,
			subtitle: `${emp.employeeId}${emp.department ? ` • ${emp.department}` : ""} • ${emp.otherPeriodLeaveCount} leave day(s)`,
			breakup: emp.otherPeriodBreakup || {},
			color: SECTIONS.other.color,
			tint: SECTIONS.other.tint,
			kind: "leave",
			rows: emp.otherPeriodLeaves || []
		};
		if (section === "total") {
			const combinedBreakup = {
				...emp.specialEventLeaveCount ? { "Special Events": emp.specialEventLeaveCount } : {},
				...emp.otherPeriodLeaveCount ? { "Other Period": emp.otherPeriodLeaveCount } : {}
			};
			const allLeaves = [...emp.specialEventLeaves || [], ...emp.otherPeriodLeaves || []].sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
			return {
				title: `All Leaves Breakup · ${emp.employeeName}`,
				subtitle: `${emp.employeeId}${emp.department ? ` • ${emp.department}` : ""} • ${emp.totalLeaveCount} total leave day(s)`,
				breakup: combinedBreakup,
				color: "#0F172A",
				tint: "#F1F5F9",
				kind: "leave",
				rows: allLeaves
			};
		}
		if (section === "extra") return {
			title: `Double / Off-Day / Holiday Duty · ${emp.employeeName}`,
			subtitle: `${emp.employeeId}${emp.department ? ` • ${emp.department}` : ""} • ${emp.extraDutyCount} duty record(s)`,
			breakup: emp.extraDutyBreakup || {},
			color: SECTIONS.extra.color,
			tint: SECTIONS.extra.tint,
			kind: "extra",
			rows: emp.extraDuties || []
		};
		return {
			title: `Duty Change by Admin · ${emp.employeeName}`,
			subtitle: `${emp.employeeId}${emp.department ? ` • ${emp.department}` : ""} • ${emp.adminDutyChangeCount} Night change(s) (excl. own exchanges & acting SIC)`,
			breakup: emp.adminDutyChangeBreakup || {},
			color: SECTIONS.admin.color,
			tint: SECTIONS.admin.tint,
			kind: "admin",
			rows: emp.adminDutyChanges || []
		};
	}, [detailModal]);
	const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
		spacing: 2,
		children: [
			!embedded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					fontSize: 22,
					fontWeight: 950,
					color: "#0F172A"
				},
				children: "Leave & Duty Segregation Report"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				sx: {
					fontSize: 12.5,
					color: "#64748B",
					mt: .3
				},
				children: "Consolidated employee-wise table of special-event leaves, regular leaves, extra/off-day/holiday duties, and admin duty changes (excluding own exchanges)."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				elevation: 0,
				sx: {
					p: 2,
					borderRadius: 3,
					border: "1px solid #E2E8F0"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						md: "row"
					},
					gap: 1.5,
					alignItems: { md: "center" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							label: "From Date",
							type: "date",
							size: "small",
							value: startDate,
							onChange: (e) => setStartDate(e.target.value),
							InputLabelProps: { shrink: true },
							sx: { minWidth: 155 }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							label: "To Date",
							type: "date",
							size: "small",
							value: endDate,
							onChange: (e) => setEndDate(e.target.value),
							InputLabelProps: { shrink: true },
							sx: { minWidth: 155 }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
							select: true,
							label: "Department",
							size: "small",
							value: department,
							onChange: (e) => setDepartment(e.target.value),
							sx: { minWidth: 190 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "All",
								children: "All Departments"
							}), (report.departments || []).map((dept) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: dept,
								children: dept
							}, dept))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
							select: true,
							label: "Leave Status",
							size: "small",
							value: leaveStatus,
							onChange: (e) => setLeaveStatus(e.target.value),
							sx: { minWidth: 170 },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "Active",
									children: "Active (Approved + Applied)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "Approved",
									children: "Approved Only"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "Applied",
									children: "Applied Only"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "All",
									children: "All (Incl. Cancelled/Rejected)"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							label: "Search employee, department, event...",
							size: "small",
							value: search,
							onChange: (e) => setSearch(e.target.value),
							sx: {
								flex: 1,
								minWidth: 210
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outlined",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 15 }),
							onClick: loadReport,
							disabled: loading,
							sx: {
								textTransform: "none",
								fontWeight: 850,
								whiteSpace: "nowrap"
							},
							children: "Refresh"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 }),
							onClick: handleExportCsv,
							disabled: loading,
							sx: {
								textTransform: "none",
								fontWeight: 850,
								whiteSpace: "nowrap",
								bgcolor: "#03624C",
								"&:hover": { bgcolor: "#024D3C" }
							},
							children: "Export CSV"
						})
					]
				})
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "error",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					display: "grid",
					gridTemplateColumns: {
						xs: "1fr",
						sm: "repeat(2, 1fr)",
						lg: "repeat(4, 1fr)"
					},
					gap: 2
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
						title: SECTIONS.special.title,
						count: summary.specialEventLeaveCount,
						subtitle: `${SECTIONS.special.subtitle}${categoryFilter === "special" ? " • Filtered" : ""}`,
						color: SECTIONS.special.color,
						tint: SECTIONS.special.tint,
						icon: SECTIONS.special.icon,
						active: categoryFilter === "special",
						onClick: () => toggleCategory("special")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
						title: SECTIONS.other.title,
						count: summary.otherPeriodLeaveCount,
						subtitle: `${SECTIONS.other.subtitle}${categoryFilter === "other" ? " • Filtered" : ""}`,
						color: SECTIONS.other.color,
						tint: SECTIONS.other.tint,
						icon: SECTIONS.other.icon,
						active: categoryFilter === "other",
						onClick: () => toggleCategory("other")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
						title: SECTIONS.extra.title,
						count: summary.extraDutyCount,
						subtitle: `${SECTIONS.extra.subtitle}${categoryFilter === "extra" ? " • Filtered" : ""}`,
						color: SECTIONS.extra.color,
						tint: SECTIONS.extra.tint,
						icon: SECTIONS.extra.icon,
						active: categoryFilter === "extra",
						onClick: () => toggleCategory("extra")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
						title: SECTIONS.admin.title,
						count: summary.adminDutyChangeCount,
						subtitle: `${SECTIONS.admin.subtitle}${categoryFilter === "admin" ? " • Filtered" : ""}`,
						color: SECTIONS.admin.color,
						tint: SECTIONS.admin.tint,
						icon: SECTIONS.admin.icon,
						active: categoryFilter === "admin",
						onClick: () => toggleCategory("admin")
					})
				]
			}),
			(report.specialEvents || []).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				elevation: 0,
				sx: {
					p: 1.5,
					borderRadius: 2.5,
					border: "1px solid #FDE68A",
					bgcolor: "#FFFBEB"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					flexWrap: "wrap",
					alignItems: "center",
					gap: 1,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 12.5,
							fontWeight: 850,
							color: "#92400E",
							mr: .5
						},
						children: "Special Marked Events in Range:"
					}), report.specialEvents.map((ev) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						size: "small",
						label: `${ev.title} (${formatDate(ev.startDate)} – ${formatDate(ev.endDate)})${ev.leaveBlocked ? " • Blocked" : ""}`,
						sx: {
							bgcolor: ev.leaveBlocked ? "#FEE2E2" : "#FEF3C7",
							color: "#78350F",
							fontWeight: 750
						}
					}, ev.id))]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				elevation: 0,
				sx: {
					borderRadius: 3,
					border: "1px solid #E2E8F0",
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
						borderBottom: "1px solid #E2E8F0",
						bgcolor: "#F8FAFC"
					},
					spacing: 1,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							fontWeight: 950,
							color: "#0F172A"
						},
						children: [
							"Employee-wise Leave & Duty Summary (",
							filteredEmployees.length,
							" employees)"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 12,
							color: "#64748B"
						},
						children: "Click any count badge to view the period/category breakup and detailed records for that employee."
					})] }), categoryFilter !== "all" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "small",
						onClick: () => setCategoryFilter("all"),
						sx: {
							textTransform: "none",
							fontWeight: 800
						},
						children: "Show all employees"
					})]
				}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
					sx: {
						p: 6,
						textAlign: "center"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 28 })
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
					sx: { maxHeight: 600 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						stickyHeader: true,
						size: "small",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								sx: { fontWeight: 900 },
								children: "Employee"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								sx: { fontWeight: 900 },
								children: "Department"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "center",
								sx: {
									fontWeight: 900,
									color: SECTIONS.special.color
								},
								children: "Leave During Special Events"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "center",
								sx: {
									fontWeight: 900,
									color: SECTIONS.other.color
								},
								children: "Leave During Other Period"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "center",
								sx: { fontWeight: 900 },
								children: "Total Leaves"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "center",
								sx: {
									fontWeight: 900,
									color: SECTIONS.extra.color
								},
								children: "Double / Off-Day / Holiday Duty"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "center",
								sx: {
									fontWeight: 900,
									color: SECTIONS.admin.color
								},
								children: "Duty Change by Admin"
							})
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: filteredEmployees.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							colSpan: 7,
							align: "center",
							sx: {
								py: 5,
								color: "#64748B"
							},
							children: "No matching employee leave or duty records found for the selected range."
						}) }) : filteredEmployees.map((emp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							hover: true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 13,
										fontWeight: 800,
										color: "#0F172A"
									},
									children: emp.employeeName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										fontSize: 11.5,
										color: "#64748B"
									},
									children: [
										emp.employeeId,
										emp.designation ? ` • ${emp.designation}` : "",
										emp.groupName ? ` • ${emp.groupName}` : ""
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { fontSize: 12.5 },
									children: emp.department || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountPill, {
										count: emp.specialEventLeaveCount,
										color: SECTIONS.special.color,
										tint: SECTIONS.special.tint,
										tooltip: formatBreakupText(emp.specialEventBreakup),
										onClick: () => setDetailModal({
											emp,
											section: "special"
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountPill, {
										count: emp.otherPeriodLeaveCount,
										color: SECTIONS.other.color,
										tint: SECTIONS.other.tint,
										tooltip: formatBreakupText(emp.otherPeriodBreakup),
										onClick: () => setDetailModal({
											emp,
											section: "other"
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountPill, {
										count: emp.totalLeaveCount,
										color: "#0F172A",
										tint: "#F1F5F9",
										onClick: () => setDetailModal({
											emp,
											section: "total"
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountPill, {
										count: emp.extraDutyCount,
										color: SECTIONS.extra.color,
										tint: SECTIONS.extra.tint,
										tooltip: formatBreakupText(emp.extraDutyBreakup),
										onClick: () => setDetailModal({
											emp,
											section: "extra"
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountPill, {
										count: emp.adminDutyChangeCount,
										color: SECTIONS.admin.color,
										tint: SECTIONS.admin.tint,
										tooltip: formatBreakupText(emp.adminDutyChangeBreakup),
										onClick: () => setDetailModal({
											emp,
											section: "admin"
										})
									})
								})
							]
						}, emp.employeeId)) })]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: Boolean(modalData),
				onClose: () => setDetailModal(null),
				fullWidth: true,
				maxWidth: "lg",
				children: modalData && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					sx: {
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						pb: 1
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontWeight: 950,
							fontSize: 17,
							color: "#0F172A"
						},
						children: modalData.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 12,
							color: "#64748B",
							mt: .2
						},
						children: modalData.subtitle
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						onClick: () => setDetailModal(null),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 19 })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 1.5,
						children: [Object.keys(modalData.breakup).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							flexWrap: "wrap",
							gap: .8,
							alignItems: "center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 12,
									fontWeight: 850,
									color: "#475569",
									mr: .5
								},
								children: "Breakup:"
							}), Object.entries(modalData.breakup).map(([label, count]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								label: `${label}: ${count}`,
								sx: {
									bgcolor: modalData.tint,
									color: modalData.color,
									fontWeight: 850
								}
							}, label))]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableContainer, {
							sx: {
								maxHeight: 440,
								border: "1px solid #E2E8F0",
								borderRadius: 2
							},
							children: [
								modalData.kind === "leave" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									stickyHeader: true,
									size: "small",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Date"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Leave Type"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Period / Special Event"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Status"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Replacement"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Reason"
										})
									] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: modalData.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										hover: true,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													whiteSpace: "nowrap",
													fontWeight: 700
												},
												children: formatDate(row.date)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: row.leaveType || "—"
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: (row.specialEvents || []).length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
												direction: "row",
												flexWrap: "wrap",
												gap: .5,
												children: row.specialEvents.map((ev) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													size: "small",
													label: ev,
													sx: {
														bgcolor: "#FEF3C7",
														color: "#92400E",
														fontWeight: 750
													}
												}, ev))
											}) : row.holidayName ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: `Holiday: ${row.holidayName}`,
												variant: "outlined"
											}) : row.isWeekend ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: "Weekend",
												variant: "outlined"
											}) : "Other Period" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: row.finalStatus,
												color: row.finalStatus === "Approved" ? "success" : "warning",
												variant: "outlined"
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.replacementName || "—" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { maxWidth: 280 },
												children: row.reason || "—"
											})
										]
									}, row.id)) })]
								}),
								modalData.kind === "extra" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									stickyHeader: true,
									size: "small",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Date"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Category"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Duty Transition"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Worked For"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "C-OFF Status"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Source / Reason"
										})
									] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: modalData.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										hover: true,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													whiteSpace: "nowrap",
													fontWeight: 700
												},
												children: formatDate(row.date)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: row.category,
												sx: {
													bgcolor: "#E5F4F0",
													color: "#0F766E",
													fontWeight: 750
												}
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { whiteSpace: "nowrap" },
												children: row.previousDuty || row.assignedDuty ? `${row.previousDuty || "—"} → ${row.assignedDuty || "—"}` : "—"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.forEmployee || "—" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: row.compOffStatus || "—",
												variant: "outlined"
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
												sx: { maxWidth: 280 },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 12.5,
														fontWeight: 750
													},
													children: row.source
												}), row.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
													sx: {
														fontSize: 11.5,
														color: "#64748B"
													},
													children: row.reason
												})]
											})
										]
									}, row.id)) })]
								}),
								modalData.kind === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									stickyHeader: true,
									size: "small",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Duty Date"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Duty Change"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Changed By (Admin)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Source"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Reason"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: { fontWeight: 900 },
											children: "Changed On"
										})
									] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: modalData.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										hover: true,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													whiteSpace: "nowrap",
													fontWeight: 700
												},
												children: formatDate(row.date)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
												sx: {
													whiteSpace: "nowrap",
													fontWeight: 700
												},
												children: [
													row.previousDuty,
													" → ",
													row.updatedDuty
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 12.5,
													fontWeight: 750
												},
												children: row.changedByName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 11.5,
													color: "#64748B"
												},
												children: row.changedBy
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												size: "small",
												label: row.source,
												sx: {
													bgcolor: "#F3E8FF",
													color: "#6D28D9",
													fontWeight: 750
												}
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: { maxWidth: 280 },
												children: row.reason || "—"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												sx: {
													whiteSpace: "nowrap",
													fontSize: 12,
													color: "#475569"
												},
												children: row.changedOn || "—"
											})
										]
									}, row.id)) })]
								})
							]
						})]
					})
				})] })
			})
		]
	});
	if (embedded) return content;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
		sx: {
			p: {
				xs: 2,
				md: 3
			},
			maxWidth: 1480,
			mx: "auto"
		},
		children: content
	}) });
}
export { AdminLeaveDutyReport as default };
