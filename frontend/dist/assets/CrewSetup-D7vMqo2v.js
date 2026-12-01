import { Jn as __toESM, Jt as Paper, Nt as Chip, Q as Select, St as Box, Un as require_react, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, ct as InputLabel, dt as FormControl, ft as DialogTitle, g as RefreshCw, ht as Dialog, mt as DialogActions, n as AppShell, p as Settings2, pt as DialogContent, s as useAuth, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Autocomplete } from "./Autocomplete-C4iiUB99.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { t as Switch } from "./Switch-5KtoXvbI.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as PenLine } from "./pen-line-Cn08z02o.js";
import { t as Plus } from "./plus-76vJzxh6.js";
import { t as Save } from "./save-MLaMCxoA.js";
import { t as Users } from "./users-B1f1gJvY.js";
import { t as GlassCard } from "./GlassCard-B5KdjJDE.js";
import { t as crewApi } from "./crewApi-CDKO4ERT.js";
// src/pages/crew/CrewSetup.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var DUTIES = [
	"E1",
	"E2",
	"M1",
	"M2",
	"N1",
	"N2",
	"O1",
	"O2"
];
var blankGroup = {
	groupName: "",
	startDate: "",
	endDate: "",
	shiftInCharge: null,
	members: [],
	isActive: true
};
function CrewSetup() {
	const { user } = useAuth();
	const isAdmin = String(user?.role || "").toLowerCase() === "admin" || String(user?.employeeId || "") === "50041";
	const [employees, setEmployees] = (0, import_react.useState)([]);
	const [groups, setGroups] = (0, import_react.useState)([]);
	const [baseDate, setBaseDate] = (0, import_react.useState)("");
	const [cycleGroups, setCycleGroups] = (0, import_react.useState)([]);
	const [groupDialog, setGroupDialog] = (0, import_react.useState)(false);
	const [editingId, setEditingId] = (0, import_react.useState)("");
	const [form, setForm] = (0, import_react.useState)(blankGroup);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)(null);
	const [manualCompOffs, setManualCompOffs] = (0, import_react.useState)([]);
	const [manualEmployees, setManualEmployees] = (0, import_react.useState)([]);
	const [manualEarnedDate, setManualEarnedDate] = (0, import_react.useState)("");
	const [manualReason, setManualReason] = (0, import_react.useState)("Duty performed on holiday while roster was not published");
	const [manualSaving, setManualSaving] = (0, import_react.useState)(false);
	const load = async () => {
		setLoading(true);
		try {
			const [people, groupData, cycle, manualCredits] = await Promise.all([
				crewApi.employees(),
				crewApi.groups(),
				crewApi.cycle(),
				isAdmin ? crewApi.manualCompOffs() : Promise.resolve([])
			]);
			setEmployees(people);
			setGroups(groupData);
			setBaseDate(cycle.baseDate || "");
			setManualCompOffs(manualCredits || []);
			const starts = new Map((cycle.groups || []).map((item) => [item.groupName, item.startDuty]));
			setCycleGroups(groupData.filter((item) => item.isActive).map((item) => ({
				groupName: item.groupName,
				startDuty: starts.get(item.groupName) || ""
			})));
		} catch (error) {
			setMessage({
				severity: "error",
				text: error.response?.data?.detail || "Unable to load crew configuration."
			});
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const employeeById = (0, import_react.useMemo)(() => new Map(employees.map((item) => [item.employeeId, item])), [employees]);
	(0, import_react.useMemo)(() => {
		const people = /* @__PURE__ */ new Map();
		groups.filter((group) => group.isActive !== false).forEach((group) => {
			[group.shiftInCharge, ...group.members || []].filter(Boolean).forEach((person) => {
				const employeeId = String(person.employeeId || person.userId || person.id || "").trim();
				if (!employeeId) return;
				people.set(employeeId, {
					...employeeById.get(employeeId) || person,
					employeeId,
					groupName: group.groupName
				});
			});
		});
		return Array.from(people.values()).sort((a, b) => String(a.name || a.employeeId).localeCompare(String(b.name || b.employeeId)));
	}, [groups, employeeById]);
	const openNew = () => {
		setEditingId("");
		setForm(blankGroup);
		setGroupDialog(true);
	};
	const openEdit = (group) => {
		setEditingId(group.id);
		setForm({
			...group,
			shiftInCharge: employeeById.get(group.shiftInCharge?.employeeId) || group.shiftInCharge || null,
			members: (group.members || []).map((member) => employeeById.get(member.employeeId) || member)
		});
		setGroupDialog(true);
	};
	const saveGroup = async () => {
		setSaving(true);
		try {
			if (editingId) await crewApi.updateGroup(editingId, form);
			else await crewApi.createGroup(form);
			setGroupDialog(false);
			setMessage({
				severity: "success",
				text: editingId ? "Group updated." : "Group created."
			});
			await load();
		} catch (error) {
			setMessage({
				severity: "error",
				text: error.response?.data?.detail || "Unable to save group."
			});
		} finally {
			setSaving(false);
		}
	};
	const toggle = async (group) => {
		try {
			await crewApi.toggleGroup(group.id);
			setMessage({
				severity: "success",
				text: `${group.groupName} ${group.isActive ? "deactivated" : "activated"}.`
			});
			await load();
		} catch (error) {
			setMessage({
				severity: "error",
				text: error.response?.data?.detail || "Unable to update group status."
			});
		}
	};
	const saveCycle = async () => {
		setSaving(true);
		try {
			const result = await crewApi.saveCycle({
				baseDate,
				groups: cycleGroups
			});
			setMessage({
				severity: "success",
				text: result.message
			});
		} catch (error) {
			setMessage({
				severity: "error",
				text: error.response?.data?.detail || "Unable to save roster cycle."
			});
		} finally {
			setSaving(false);
		}
	};
	manualEarnedDate && `${Number(manualEarnedDate.slice(0, 4)) + 1}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				display: "flex",
				justifyContent: "space-between",
				alignItems: {
					xs: "flex-start",
					md: "center"
				},
				gap: 2,
				flexWrap: "wrap"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 12,
						fontWeight: 900,
						color: "#17876D",
						letterSpacing: ".12em",
						textTransform: "uppercase"
					},
					children: "Crew Management"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					variant: "h4",
					sx: {
						fontWeight: 900,
						color: "#0F172A",
						letterSpacing: "-.035em",
						mt: .5
					},
					children: "Roster Setup"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						color: "#64748B",
						mt: .5
					},
					children: "Maintain shift groups and their repeating cycle anchor."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: load,
				disabled: loading,
				startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 17 }),
				variant: "outlined",
				sx: {
					borderRadius: 3,
					textTransform: "none",
					fontWeight: 900
				},
				children: "Refresh"
			})]
		}),
		message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
			severity: message.severity,
			onClose: () => setMessage(null),
			children: message.text
		}),
		loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			sx: {
				minHeight: 420,
				display: "grid",
				placeItems: "center"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { sx: { color: "#03624C" } })
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
				hover: false,
				padding: 0,
				sx: { overflow: "hidden" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						p: 2.5,
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
							size: 20,
							color: "#03624C"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontWeight: 900,
								color: "#0F172A",
								fontSize: 18
							},
							children: "Roster groups"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							color: "#64748B",
							fontSize: 13,
							mt: .5
						},
						children: "A snapshot of active groups is stored with every roster."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: openNew,
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 17 }),
						variant: "contained",
						sx: {
							borderRadius: 3,
							textTransform: "none",
							fontWeight: 900,
							background: "#03624C"
						},
						children: "Add group"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
					sx: { background: "#F8FAFC" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { fontWeight: 900 },
							children: "Group"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { fontWeight: 900 },
							children: "Shift In-Charge"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { fontWeight: 900 },
							children: "Members"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { fontWeight: 900 },
							children: "Effective period"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							align: "center",
							sx: { fontWeight: 900 },
							children: "Active"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							align: "right",
							sx: { fontWeight: 900 },
							children: "Action"
						})
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
					hover: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: { fontWeight: 900 },
							children: group.groupName
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontWeight: 800,
								fontSize: 13
							},
							children: group.shiftInCharge?.name || "Not assigned"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#64748B",
								fontSize: 11.5
							},
							children: group.shiftInCharge?.designation
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							size: "small",
							label: `${group.members?.length || 0} members`,
							sx: { fontWeight: 800 }
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							sx: { fontSize: 13 },
							children: [
								group.startDate || "—",
								" → ",
								group.endDate || "Open"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							align: "center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								checked: group.isActive,
								onChange: () => toggle(group),
								color: "success"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							align: "right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => openEdit(group),
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { size: 15 }),
								sx: {
									textTransform: "none",
									fontWeight: 900
								},
								children: "Edit"
							})
						})
					]
				}, group.id)) })] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
				hover: false,
				padding: 2.5,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						md: "row"
					},
					justifyContent: "space-between",
					alignItems: { md: "center" },
					gap: 2,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, {
							size: 20,
							color: "#03624C"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontWeight: 900,
								color: "#0F172A",
								fontSize: 18
							},
							children: "Eight-day duty cycle"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							color: "#64748B",
							fontSize: 13,
							mt: .5
						},
						children: "Sequence: E1 → E2 → M1 → M2 → N1 → N2 → O1 → O2."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1.5,
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							label: "Base date",
							type: "date",
							value: baseDate,
							onChange: (event) => setBaseDate(event.target.value),
							InputLabelProps: { shrink: true },
							size: "small"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: saveCycle,
							disabled: saving || !baseDate || cycleGroups.some((item) => !item.startDuty),
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 17 }),
							variant: "contained",
							sx: {
								borderRadius: 3,
								textTransform: "none",
								fontWeight: 900,
								background: "#0F6FDB"
							},
							children: "Save cycle"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
					direction: {
						xs: "column",
						md: "row"
					},
					spacing: 1.5,
					mt: 2.5,
					children: cycleGroups.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
						variant: "outlined",
						sx: {
							p: 1.5,
							borderRadius: 3,
							flex: 1
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontWeight: 900,
								mb: 1
							},
							children: item.groupName
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormControl, {
							fullWidth: true,
							size: "small",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputLabel, { children: "Duty on base date" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
								label: "Duty on base date",
								value: item.startDuty,
								onChange: (event) => setCycleGroups((current) => current.map((group, groupIndex) => groupIndex === index ? {
									...group,
									startDuty: event.target.value
								} : group)),
								children: DUTIES.map((duty) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: duty,
									children: duty
								}, duty))
							})]
						})]
					}, item.groupName))
				})]
			}),
			false
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: groupDialog,
			onClose: () => setGroupDialog(false),
			fullWidth: true,
			maxWidth: "md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					sx: { fontWeight: 900 },
					children: editingId ? "Edit roster group" : "Create roster group"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						spacing: 2,
						mt: .5,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: {
									xs: "column",
									md: "row"
								},
								spacing: 2,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Group name",
										value: form.groupName,
										onChange: (event) => setForm((current) => ({
											...current,
											groupName: event.target.value
										})),
										fullWidth: true,
										required: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Effective from",
										type: "date",
										value: form.startDate || "",
										onChange: (event) => setForm((current) => ({
											...current,
											startDate: event.target.value
										})),
										InputLabelProps: { shrink: true },
										fullWidth: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: "Effective until",
										type: "date",
										value: form.endDate || "",
										onChange: (event) => setForm((current) => ({
											...current,
											endDate: event.target.value
										})),
										InputLabelProps: { shrink: true },
										fullWidth: true
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
								options: employees,
								value: form.shiftInCharge,
								getOptionLabel: (option) => `${option?.name || option?.employeeId || ""}${option?.designation ? ` · ${option.designation}` : ""}`,
								isOptionEqualToValue: (option, value) => option.employeeId === value?.employeeId,
								onChange: (_, value) => setForm((current) => ({
									...current,
									shiftInCharge: value
								})),
								renderInput: (params) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									...params,
									label: "Shift In-Charge",
									required: true
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
								multiple: true,
								options: employees.filter((item) => item.employeeId !== form.shiftInCharge?.employeeId),
								value: form.members,
								getOptionLabel: (option) => `${option?.name || option?.employeeId || ""}${option?.designation ? ` · ${option.designation}` : ""}`,
								isOptionEqualToValue: (option, value) => option.employeeId === value?.employeeId,
								onChange: (_, value) => setForm((current) => ({
									...current,
									members: value
								})),
								renderInput: (params) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									...params,
									label: "Group members",
									placeholder: "Select employees"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								alignItems: "center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									checked: form.isActive,
									onChange: (event) => setForm((current) => ({
										...current,
										isActive: event.target.checked
									})),
									color: "success"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: { fontWeight: 800 },
									children: "Active group"
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => setGroupDialog(false),
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: saveGroup,
					disabled: saving || !form.groupName || !form.shiftInCharge,
					variant: "contained",
					sx: {
						background: "#03624C",
						fontWeight: 900
					},
					children: saving ? "Saving…" : "Save group"
				})] })
			]
		})
	] });
}
export { CrewSetup as default };
