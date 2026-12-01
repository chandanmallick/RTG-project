import { I as createLucideIcon, Jn as __toESM, Jt as Paper, Nt as Chip, R as api, St as Box, Un as require_react, Vt as Alert, X as TextField, Z as Stack, ft as DialogTitle, ht as Dialog, mt as DialogActions, pt as DialogContent, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Collapse } from "./Collapse-DihJOjI5.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as Eye } from "./eye-Dnn-c-H6.js";
import { t as Plus } from "./plus-76vJzxh6.js";
import { t as RotateCcw } from "./rotate-ccw-Dr-Wxo02.js";
import { t as ShieldCheck } from "./shield-check-BeQdMK9g.js";
import { t as Trash2 } from "./trash-2-woUC0FPC.js";
// node_modules/lucide-react/dist/esm/icons/calendar-range.js
/**
* lucide-react v0.284.0 - ISC
*/
var CalendarRange = createLucideIcon("CalendarRange", [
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
		d: "M17 14h-6",
		key: "bkmgh3"
	}],
	["path", {
		d: "M13 18H7",
		key: "bb0bb7"
	}],
	["path", {
		d: "M7 14h.01",
		key: "1qa3f1"
	}],
	["path", {
		d: "M17 18h.01",
		key: "1bdyru"
	}]
]);
// node_modules/lucide-react/dist/esm/icons/power.js
/**
* lucide-react v0.284.0 - ISC
*/
var Power = createLucideIcon("Power", [["path", {
	d: "M18.36 6.64a9 9 0 1 1-12.73 0",
	key: "phirl6"
}], ["line", {
	x1: "12",
	x2: "12",
	y1: "2",
	y2: "12",
	key: "aemgbe"
}]]);
// src/components/crew/LeaveBlockedPeriods.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function LeaveBlockedPeriods({ isAdmin = false, allowCreate = true }) {
	const [periods, setPeriods] = (0, import_react.useState)([]);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [revoke, setRevoke] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [form, setForm] = (0, import_react.useState)({
		startDate: "",
		endDate: "",
		reason: ""
	});
	const [staffing, setStaffing] = (0, import_react.useState)(null);
	const [staffingBusy, setStaffingBusy] = (0, import_react.useState)(false);
	const [additionalDepartment, setAdditionalDepartment] = (0, import_react.useState)("");
	const load = async () => {
		try {
			setPeriods((await api.get("/leave/blocked-periods")).data || []);
		} catch (e) {
			setError(e.response?.status === 404 ? "The backend is older than this page. Run start_server.bat on the server after git pull to load the updated leave API." : e.response?.data?.detail || "Unable to load blocked leave periods.");
		}
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const viewStaffing = async (period, department = "") => {
		setStaffingBusy(true);
		setError("");
		try {
			const { data } = await api.get(`/leave/blocked-periods/${period.id}/staffing`, { params: { additionalDepartment: department } });
			setStaffing(data);
			setAdditionalDepartment(department);
		} catch (e) {
			setError(e.response?.data?.detail || "Unable to load blocked-period staffing.");
		} finally {
			setStaffingBusy(false);
		}
	};
	const downloadStaffing = async () => {
		if (!staffing) return;
		const response = await api.get(`/leave/blocked-periods/${staffing.id}/staffing.xlsx`, {
			params: { additionalDepartment },
			responseType: "blob"
		});
		const url = URL.createObjectURL(response.data);
		const link = document.createElement("a");
		link.href = url;
		link.download = `blocked_leave_staffing_${staffing.startDate}_${staffing.endDate}.xlsx`;
		link.click();
		URL.revokeObjectURL(url);
	};
	const save = async () => {
		setBusy(true);
		setError("");
		try {
			if (revoke?.action === "delete") await api.delete(`/leave/blocked-periods/${revoke.id}/permanent`);
			else if (revoke) await api.put(`/leave/blocked-periods/${revoke.id}/status`, { active: revoke.action === "enable" });
			else await api.post("/leave/blocked-periods", form);
			setOpen(false);
			setRevoke(null);
			setForm({
				startDate: "",
				endDate: "",
				reason: ""
			});
			await load();
		} catch (e) {
			setError(e.response?.data?.detail || "Unable to update this leave period.");
		} finally {
			setBusy(false);
		}
	};
	const localNow = /* @__PURE__ */ new Date();
	const localToday = `${localNow.getFullYear()}-${String(localNow.getMonth() + 1).padStart(2, "0")}-${String(localNow.getDate()).padStart(2, "0")}`;
	const current = isAdmin ? periods : periods.filter((p) => p.endDate >= localToday);
	const activeCount = current.filter((p) => p.active !== false).length;
	const actionCopy = revoke && {
		disable: {
			title: "Disable leave block temporarily?",
			severity: "warning",
			button: "Disable temporarily",
			message: "Employees will be able to apply for these dates. The period and its audit history will be retained and can be enabled again."
		},
		enable: {
			title: "Enable leave block?",
			severity: "info",
			button: "Enable block",
			message: "New leave applications overlapping this period will be blocked again."
		},
		delete: {
			title: "Delete blocked period permanently?",
			severity: "error",
			button: "Delete permanently",
			message: "This permanently removes the selected period and cannot be undone. Existing leave requests remain unchanged."
		}
	}[revoke.action];
	const staffingSection = (title, source, tint, emptyLabel = "-") => staffing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			overflow: "auto",
			border: "1px solid #CBD5E1",
			borderRadius: 1.5
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
			sx: {
				px: 1.2,
				py: .8,
				bgcolor: tint,
				fontSize: 12,
				fontWeight: 950
			},
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
			size: "small",
			sx: { minWidth: Math.max(760, staffing.dates.length * 145) },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				sx: {
					fontWeight: 900,
					position: "sticky",
					left: 0,
					zIndex: 2,
					bgcolor: "#FFF"
				},
				children: "Date"
			}), staffing.dates.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
				align: "center",
				sx: {
					bgcolor: "#FFF200",
					fontWeight: 900
				},
				children: [value, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 11,
						fontWeight: 900,
						color: "#C2410C"
					},
					children: staffing.dayNames[value]
				})]
			}, value))] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: [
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
			}), staffing.dates.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				sx: { verticalAlign: "top" },
				children: source?.[shift]?.[value]?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
					spacing: .4,
					children: source[shift][value].map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 11,
							fontWeight: 700
						},
						children: person.name
					}, person.employeeId))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						textAlign: "center",
						color: "#64748B",
						fontSize: 11
					},
					children: emptyLabel
				})
			}, value))] }, shift)) })]
		})]
	});
	if (!isAdmin && !current.length && !error) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			p: 2,
			borderRadius: 3,
			border: "1px solid #E2E8F0",
			background: "#FAFCFF"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				sx: {
					gap: 1.5,
					alignItems: { sm: "center" },
					justifyContent: "space-between"
				},
				direction: {
					xs: "column",
					sm: "row"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					sx: {
						gap: 1.5,
						alignItems: "center"
					},
					direction: "row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							p: 1,
							display: "flex",
							borderRadius: 2,
							bgcolor: "#EEF2FF",
							color: "#4338CA"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 22 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: { fontWeight: 850 },
						children: "Leave availability"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						variant: "body2",
						color: "text.secondary",
						children: activeCount ? `${activeCount} active blocked period(s) · applies to everyone` : "Leave applications are open"
					})] })]
				}), isAdmin && allowCreate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 16 }),
					variant: "outlined",
					onClick: () => {
						setError("");
						setOpen(true);
					},
					children: "Block a period"
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: "error",
				sx: { mt: 1.5 },
				children: error
			}),
			isAdmin && allowCreate && !current.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
				severity: "info",
				sx: { mt: 1.5 },
				children: [
					"Create a blocked period first. Its row will then show ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Staffing view" }),
					", where the date-wise roster and Excel download are available."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collapse, {
				in: current.length > 0,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
					sx: {
						mt: 1.5,
						maxHeight: 220,
						overflow: "auto",
						gap: 1
					},
					children: current.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: {
							xs: "column",
							sm: "row"
						},
						sx: {
							p: 1.5,
							border: "1px solid #FED7AA",
							borderRadius: 2,
							bgcolor: "#FFF7ED",
							gap: 1.5,
							alignItems: { sm: "center" }
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarRange, {
								size: 19,
								color: p.active === false ? "#64748B" : "#B45309"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: { flex: 1 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										fontWeight: 800,
										fontSize: 13
									},
									children: [
										p.startDate,
										" — ",
										p.endDate,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											size: "small",
											label: p.active === false ? "Temporarily disabled" : "Active block",
											sx: {
												ml: 1,
												height: 21,
												bgcolor: p.active === false ? "#E2E8F0" : "#FFEDD5",
												color: p.active === false ? "#475569" : "#9A3412"
											}
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: { fontSize: 12 },
									color: "text.secondary",
									children: p.reason
								})]
							}),
							p.active !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 15 }),
								onClick: () => viewStaffing(p),
								children: "Staffing view"
							}),
							isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								startIcon: p.active === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, { size: 15 }),
								onClick: () => {
									setError("");
									setRevoke({
										...p,
										action: p.active === false ? "enable" : "disable"
									});
								},
								children: p.active === false ? "Enable" : "Disable temporarily"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "small",
								color: "error",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 15 }),
								onClick: () => {
									setError("");
									setRevoke({
										...p,
										action: "delete"
									});
								},
								children: "Delete permanently"
							})] })
						]
					}, p.id))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: open || Boolean(revoke),
				onClose: () => {
					if (!busy) {
						setOpen(false);
						setRevoke(null);
					}
				},
				fullWidth: true,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: revoke ? actionCopy?.title : "Block leave for a period" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						sx: {
							pt: 1,
							gap: 2
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: revoke ? actionCopy?.severity : "info",
								children: revoke ? actionCopy?.message : "All employees, including administrators, are covered. Existing leave requests remain unchanged. Dates are inclusive."
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
								severity: "error",
								children: error
							}),
							revoke ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, { children: [
								revoke.startDate,
								" — ",
								revoke.endDate,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								revoke.reason
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
								sx: { gap: 2 },
								direction: {
									xs: "column",
									sm: "row"
								},
								children: ["startDate", "endDate"].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									slotProps: { inputLabel: { shrink: true } },
									fullWidth: true,
									type: "date",
									label: key === "startDate" ? "From" : "Through",
									value: form[key],
									onChange: (e) => setForm({
										...form,
										[key]: e.target.value
									})
								}, key))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								slotProps: { htmlInput: { maxLength: 500 } },
								label: "Reason visible to employees",
								multiline: true,
								minRows: 2,
								value: form.reason,
								onChange: (e) => setForm({
									...form,
									reason: e.target.value
								})
							})] })
						]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
						sx: { p: 2 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: busy,
							onClick: () => {
								setOpen(false);
								setRevoke(null);
							},
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							color: revoke?.action === "delete" ? "error" : "primary",
							variant: "contained",
							disabled: busy || !revoke && (!form.startDate || !form.endDate || form.endDate < form.startDate || !form.reason.trim()),
							onClick: save,
							children: busy ? "Saving…" : revoke ? actionCopy?.button : "Block leave"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: Boolean(staffing),
				onClose: () => !staffingBusy && setStaffing(null),
				fullWidth: true,
				maxWidth: "xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						sx: { fontWeight: 900 },
						children: [
							"Blocked-period staffing · ",
							staffing?.startDate,
							" to ",
							staffing?.endDate
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						dividers: true,
						children: staffing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: 1.5,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
									severity: "warning",
									children: staffing.reason
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
									direction: {
										xs: "column",
										sm: "row"
									},
									spacing: 1,
									alignItems: { sm: "center" },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
											select: true,
											size: "small",
											label: "Additional department strength",
											value: additionalDepartment,
											onChange: (event) => viewStaffing(staffing, event.target.value),
											sx: { minWidth: 280 },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: "",
												children: "Do not show"
											}), staffing.departments.map((department) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
												value: department,
												children: department
											}, department))]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outlined",
											startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }),
											onClick: downloadStaffing,
											children: "Download Excel"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "contained",
											size: "small",
											onClick: () => window.location.assign(`/crew/replacement?tab=duty&date=${staffing.startDate}`),
											sx: {
												bgcolor: "#0057B7",
												fontWeight: 800,
												textTransform: "none"
											},
											children: "Allocate additional manpower"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											label: "Duty · Leave · Replacement views",
											sx: {
												bgcolor: "#DBEAFE",
												color: "#1D4ED8",
												fontWeight: 800
											}
										})
									]
								}),
								staffingSection("1. Main duty strength · employees on leave excluded", staffing.shifts, "#DDEBF7", "NR"),
								additionalDepartment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
									sx: {
										overflow: "auto",
										border: "1px solid #C4B5FD",
										borderRadius: 1.5
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											px: 1.2,
											py: .8,
											bgcolor: "#F3E8FF",
											fontSize: 12,
											fontWeight: 950
										},
										children: ["Additional manpower · ", additionalDepartment]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
										size: "small",
										sx: { minWidth: Math.max(760, staffing.dates.length * 145) },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												minWidth: 90,
												fontWeight: 900
											},
											children: "Additional"
										}), staffing.dates.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											sx: {
												minWidth: 135,
												verticalAlign: "top"
											},
											children: staffing.additionalStrength[value].length ? staffing.additionalStrength[value].map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: { fontSize: 11 },
												children: person.name
											}, person.employeeId)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													color: "#64748B",
													fontSize: 11
												},
												children: "-"
											})
										}, value))] }) })
									})]
								}),
								staffingSection("2. Employees on leave · shift-wise", staffing.leaveShifts, "#FCE4D6"),
								staffingSection("3. Replacement employees · shift-wise", staffing.replacementShifts, "#E2F0D9")
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogActions, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setStaffing(null),
						children: "Close"
					}) })
				]
			})
		]
	});
}
export { CalendarRange as n, LeaveBlockedPeriods as t };
