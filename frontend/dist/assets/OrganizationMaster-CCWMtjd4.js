import { $ as OutlinedInput, I as createLucideIcon, Jn as __toESM, Jt as Paper, Nt as Chip, Q as Select, R as api, St as Box, Un as require_react, Vt as Alert, X as TextField, Z as Stack, _t as Checkbox, ct as InputLabel, dt as FormControl, ft as DialogTitle, ht as Dialog, mt as DialogActions, pt as DialogContent, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as TableContainer } from "./TableContainer-CGXtb2DT.js";
import { t as Plus } from "./plus-76vJzxh6.js";
import { t as Trash2 } from "./trash-2-woUC0FPC.js";
// node_modules/lucide-react/dist/esm/icons/network.js
/**
* lucide-react v0.284.0 - ISC
*/
var Network = createLucideIcon("Network", [
	["rect", {
		x: "16",
		y: "16",
		width: "6",
		height: "6",
		rx: "1",
		key: "4q2zg0"
	}],
	["rect", {
		x: "2",
		y: "16",
		width: "6",
		height: "6",
		rx: "1",
		key: "8cvhb9"
	}],
	["rect", {
		x: "9",
		y: "2",
		width: "6",
		height: "6",
		rx: "1",
		key: "1egb70"
	}],
	["path", {
		d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",
		key: "1jsf9p"
	}],
	["path", {
		d: "M12 12V8",
		key: "2874zd"
	}]
]);
// src/crewLegacy/OrganizationMaster.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var EMPTY = {
	name: "",
	unitType: "department",
	parentId: "",
	reportingMode: "either",
	headEmployeeIds: [],
	juniorEmployeeIds: [],
	leaveApprovalLevels: "",
	isActive: true
};
var EMPTY_SHIFT_MAPPING = {
	groupNames: [],
	organizationUnitId: "",
	directSupervisorIds: []
};
var TYPE_LABELS = {
	department: "Department",
	vertical: "Vertical",
	section: "Section",
	function: "Function"
};
function OrganizationMaster() {
	const [units, setUnits] = (0, import_react.useState)([]);
	const [employees, setEmployees] = (0, import_react.useState)([]);
	const [shiftGroups, setShiftGroups] = (0, import_react.useState)([]);
	const [shiftTargets, setShiftTargets] = (0, import_react.useState)([]);
	const [shiftMappings, setShiftMappings] = (0, import_react.useState)([]);
	const [shiftMapping, setShiftMapping] = (0, import_react.useState)(EMPTY_SHIFT_MAPPING);
	const [shiftOpen, setShiftOpen] = (0, import_react.useState)(false);
	const [form, setForm] = (0, import_react.useState)(EMPTY);
	const [editId, setEditId] = (0, import_react.useState)(null);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const load = async () => {
		try {
			const [unitResponse, employeeResponse] = await Promise.all([api.get("/admin/organization/units"), api.get("/admin/employees")]);
			setUnits(unitResponse.data || []);
			setEmployees(employeeResponse.data || []);
			try {
				const mappingResponse = await api.get("/admin/organization/shift-groups");
				setShiftGroups(mappingResponse.data?.activeGroups || []);
				setShiftTargets(mappingResponse.data?.organizationUnits || []);
				setShiftMappings(mappingResponse.data?.mappings || []);
			} catch {
				setShiftGroups([]);
				setShiftTargets([]);
				setShiftMappings([]);
			}
		} catch (error) {
			setNotice({
				severity: "error",
				text: error?.response?.data?.detail || "Organization master could not be loaded."
			});
		}
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const allowedParents = (0, import_react.useMemo)(() => {
		if (form.unitType === "vertical") return units.filter((unit) => unit.unitType === "department" && unit.id !== editId);
		if (form.unitType === "section") return units.filter((unit) => unit.unitType === "vertical" && unit.id !== editId);
		if (form.unitType === "function") {
			if (form.reportingMode === "vertical") return units.filter((unit) => unit.unitType === "vertical" && unit.id !== editId);
			if (form.reportingMode === "section") return units.filter((unit) => unit.unitType === "section" && unit.id !== editId);
			return units.filter((unit) => ["vertical", "section"].includes(unit.unitType) && unit.id !== editId);
		}
		return [];
	}, [
		units,
		form.unitType,
		form.reportingMode,
		editId
	]);
	const inferFunctionReportingMode = (parentId) => {
		const parent = units.find((unit) => unit.id === parentId);
		if (!parent) return "either";
		if (parent.unitType === "vertical") return "vertical";
		if (parent.unitType === "section") return "section";
		return "either";
	};
	const openNew = () => {
		setForm(EMPTY);
		setEditId(null);
		setOpen(true);
	};
	const openEdit = (unit) => {
		setForm({
			name: unit.name || "",
			unitType: unit.unitType || "department",
			parentId: unit.parentId || "",
			reportingMode: unit.unitType === "function" ? inferFunctionReportingMode(unit.parentId) : "either",
			headEmployeeIds: unit.headEmployeeIds || [],
			juniorEmployeeIds: unit.juniorEmployeeIds || [],
			leaveApprovalLevels: unit.leaveApprovalLevels || "",
			isActive: unit.isActive !== false
		});
		setEditId(unit.id);
		setOpen(true);
	};
	const changeType = (event) => {
		const unitType = event.target.value;
		setForm((current) => ({
			...current,
			unitType,
			parentId: "",
			reportingMode: "either",
			juniorEmployeeIds: unitType === "function" ? current.juniorEmployeeIds : []
		}));
	};
	const save = async () => {
		try {
			if (editId) await api.put(`/admin/organization/units/${editId}`, form);
			else await api.post("/admin/organization/units", form);
			setNotice({
				severity: "success",
				text: `Organization unit ${editId ? "updated" : "created"}.`
			});
			setOpen(false);
			await load();
		} catch (error) {
			setNotice({
				severity: "error",
				text: error?.response?.data?.detail || "Organization unit could not be saved."
			});
		}
	};
	const remove = async (unit) => {
		if (!window.confirm(`Delete ${unit.name}?`)) return;
		try {
			await api.delete(`/admin/organization/units/${unit.id}`);
			setNotice({
				severity: "success",
				text: "Organization unit deleted."
			});
			await load();
		} catch (error) {
			setNotice({
				severity: "error",
				text: error?.response?.data?.detail || "Organization unit could not be deleted."
			});
		}
	};
	const openShiftMapping = (mapping = null) => {
		setShiftMapping(mapping ? {
			groupNames: mapping.groupName ? [mapping.groupName] : [],
			organizationUnitId: mapping.organizationUnitId || "",
			directSupervisorIds: mapping.directSupervisorIds || []
		} : EMPTY_SHIFT_MAPPING);
		setShiftOpen(true);
	};
	const saveShiftMapping = async () => {
		try {
			await api.post("/admin/organization/shift-groups/attach", shiftMapping);
			setNotice({
				severity: "success",
				text: "Shift-group reporting unit updated."
			});
			setShiftOpen(false);
			await load();
		} catch (error) {
			setNotice({
				severity: "error",
				text: error?.response?.data?.detail || "Shift group could not be attached."
			});
		}
	};
	const removeShiftMapping = async (mapping) => {
		const targets = [mapping.organizationUnitName, ...mapping.directSupervisorNames || []].filter(Boolean).join(", ") || "its reporting hierarchy";
		if (!window.confirm(`Detach ${mapping.groupName} from ${targets}?`)) return;
		try {
			await api.delete(`/admin/organization/shift-groups/${mapping.id}`);
			setNotice({
				severity: "success",
				text: "Shift group detached."
			});
			await load();
		} catch (error) {
			setNotice({
				severity: "error",
				text: error?.response?.data?.detail || "Shift group could not be detached."
			});
		}
	};
	const employeeSelect = (label, field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormControl, {
		size: "small",
		fullWidth: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputLabel, {
			shrink: true,
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
			multiple: true,
			notched: true,
			value: form[field] || [],
			onChange: (event) => setForm((current) => ({
				...current,
				[field]: event.target.value
			})),
			input: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OutlinedInput, { label }),
			renderValue: (selected) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					display: "flex",
					flexWrap: "wrap",
					gap: .5
				},
				children: selected.map((id) => {
					const employee = employees.find((item) => item.userId === id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						label: employee?.name || id,
						size: "small"
					}, id);
				})
			}),
			children: employees.filter((employee) => employee.isActive !== false).map((employee) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
				value: employee.userId,
				children: [
					employee.name,
					" (",
					employee.userId,
					")"
				]
			}, employee.id))
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: {
			width: "100%",
			p: {
				xs: 1.5,
				md: 2.5
			}
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				elevation: 0,
				sx: {
					p: 2.5,
					mb: 2,
					borderRadius: 3,
					color: "white",
					background: "linear-gradient(110deg,#071F5A,#0057B7 65%,#1676DE)"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						sm: "row"
					},
					justifyContent: "space-between",
					alignItems: { sm: "center" },
					spacing: 2,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, { size: 22 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							variant: "h5",
							sx: { fontWeight: 900 },
							children: "Organization Hierarchy Master"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: .5,
							fontSize: 12.5,
							opacity: .88
						},
						children: "Department → Vertical/Section → Function → Employee"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						flexWrap: "wrap",
						useFlexGap: true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, { size: 16 }),
							onClick: () => openShiftMapping(),
							sx: {
								bgcolor: "#E8F5F1",
								color: "#03624C"
							},
							children: "Attach shift group"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 16 }),
							onClick: openNew,
							sx: {
								bgcolor: "white",
								color: "#0057B7"
							},
							children: "Add organization unit"
						})]
					})]
				})
			}),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				severity: notice.severity,
				onClose: () => setNotice(null),
				sx: { mb: 2 },
				children: notice.text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
				component: Paper,
				elevation: 0,
				sx: {
					border: "1px solid #CFE0F5",
					borderRadius: 3
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					size: "small",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						sx: { bgcolor: "#EAF2FF" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Type" }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Name" }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Reports under" }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Head(s)" }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Function Junior(s)" }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Leave approval" }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Action" })
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [units.map((unit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						hover: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								label: TYPE_LABELS[unit.unitType] || unit.unitType,
								size: "small",
								color: unit.unitType === "department" ? "primary" : "default"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								sx: { fontWeight: 800 },
								children: unit.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: unit.parentName || "Top level" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: (unit.headEmployeeNames || []).join(", ") || "-" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: (unit.juniorEmployeeNames || []).join(", ") || "-" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: unit.leaveApprovalLevels ? `${unit.leaveApprovalLevels} levels` : "Inherit" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
								align: "right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									onClick: () => openEdit(unit),
									children: "Edit"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									color: "error",
									startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 }),
									onClick: () => remove(unit),
									children: "Delete"
								})]
							})
						]
					}, unit.id)), !units.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						colSpan: 7,
						align: "center",
						sx: {
							py: 5,
							color: "text.secondary"
						},
						children: "Create the first Department to start the hierarchy."
					}) })] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
				elevation: 0,
				sx: {
					mt: 2,
					border: "1px solid #BFE6DB",
					borderRadius: 3,
					overflow: "hidden"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					justifyContent: "space-between",
					alignItems: "center",
					sx: {
						px: 2,
						py: 1.5,
						bgcolor: "#E8F5F1"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontWeight: 900,
							color: "#03624C"
						},
						children: "Shift-group reporting"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 12,
							color: "#475569"
						},
						children: "Automatic chain: group member → configured SIC → attached vertical head. The department head remains HOD."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						size: "small",
						onClick: () => openShiftMapping(),
						sx: { bgcolor: "#03624C" },
						children: "Attach shift group"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					size: "small",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Shift group" }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Reports to organization unit" }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "SIC fallback officer" }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Unit type" }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							align: "right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Action" })
						})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [shiftMappings.map((mapping) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						hover: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								sx: { fontWeight: 900 },
								children: mapping.groupName
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: mapping.organizationUnitName || "-" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: (mapping.directSupervisorNames || []).join(", ") || "-" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								size: "small",
								label: TYPE_LABELS[mapping.organizationUnitType] || mapping.organizationUnitType || "-"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
								align: "right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									onClick: () => openShiftMapping(mapping),
									children: "Change"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									color: "error",
									onClick: () => removeShiftMapping(mapping),
									children: "Detach"
								})]
							})
						]
					}, mapping.id)), !shiftMappings.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						colSpan: 5,
						align: "center",
						sx: {
							py: 3,
							color: "#64748B"
						},
						children: "No shift group is attached to the organization hierarchy."
					}) })] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open,
				onClose: () => setOpen(false),
				fullWidth: true,
				maxWidth: "md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: [editId ? "Update" : "Add", " organization unit"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						dividers: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
							sx: {
								display: "grid",
								gridTemplateColumns: {
									xs: "1fr",
									md: "1fr 1fr"
								},
								gap: 2,
								pt: 1
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									size: "small",
									label: "Unit name",
									value: form.name,
									onChange: (event) => setForm((current) => ({
										...current,
										name: event.target.value
									})),
									fullWidth: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									size: "small",
									select: true,
									label: "Unit type",
									value: form.unitType,
									onChange: changeType,
									fullWidth: true,
									children: Object.entries(TYPE_LABELS).map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value,
										children: label
									}, value))
								}),
								form.unitType === "function" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
									size: "small",
									select: true,
									label: "Function reporting route",
									value: form.reportingMode,
									onChange: (event) => setForm((current) => ({
										...current,
										reportingMode: event.target.value,
										parentId: ""
									})),
									fullWidth: true,
									helperText: "Choose whether this function reports directly to a Vertical or through a Section.",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "either",
											children: "Either Vertical or Section"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "vertical",
											children: "Direct to Vertical"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "section",
											children: "Through Section"
										})
									]
								}),
								form.unitType !== "department" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									size: "small",
									select: true,
									label: form.unitType === "function" ? "Reports under" : "Reports under Vertical",
									value: form.parentId,
									onChange: (event) => setForm((current) => ({
										...current,
										parentId: event.target.value
									})),
									fullWidth: true,
									helperText: form.unitType === "function" ? "Pick the exact Vertical or Section this function should report to." : "Pick the Vertical this section should report to.",
									children: allowedParents.map((unit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
										value: unit.id,
										children: [
											unit.name,
											" (",
											TYPE_LABELS[unit.unitType],
											")"
										]
									}, unit.id))
								}),
								employeeSelect(`${TYPE_LABELS[form.unitType]} Head(s)`, "headEmployeeIds"),
								form.unitType === "function" && employeeSelect("Function Junior(s)", "juniorEmployeeIds"),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
									size: "small",
									select: true,
									label: "Non-shift leave approval levels",
									value: form.leaveApprovalLevels || "",
									onChange: (event) => setForm((current) => ({
										...current,
										leaveApprovalLevels: event.target.value
									})),
									helperText: "Inherited by child units unless they configure their own value.",
									fullWidth: true,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: "",
											children: "Inherit (system default: 2)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: 1,
											children: "1 level: Reporting Officer / HOD (Vertical head)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: 2,
											children: "2 levels: Reporting Officer → HOD"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
											value: 3,
											children: "3 levels: Reporting Officer → Intermediary → HOD"
										})
									]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setOpen(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						onClick: save,
						children: "Save mapping"
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: shiftOpen,
				onClose: () => setShiftOpen(false),
				fullWidth: true,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Attach shift group to organization" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						dividers: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							spacing: 2,
							sx: { pt: 1 },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									select: true,
									size: "small",
									label: "Active shift group(s)",
									value: shiftMapping.groupNames,
									onChange: (event) => setShiftMapping((current) => ({
										...current,
										groupNames: typeof event.target.value === "string" ? event.target.value.split(",") : event.target.value
									})),
									SelectProps: {
										multiple: true,
										renderValue: (selected) => selected.join(", ")
									},
									helperText: "Select all four groups here to attach them together.",
									fullWidth: true,
									children: shiftGroups.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
										value: name,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											size: "small",
											checked: shiftMapping.groupNames.includes(name)
										}), name]
									}, name))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormControl, {
									size: "small",
									fullWidth: true,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputLabel, { children: "SIC reporting fallback (optional)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
										multiple: true,
										value: shiftMapping.directSupervisorIds,
										onChange: (event) => setShiftMapping((current) => ({
											...current,
											directSupervisorIds: typeof event.target.value === "string" ? event.target.value.split(",") : event.target.value
										})),
										input: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OutlinedInput, { label: "SIC reporting fallback (optional)" }),
										renderValue: (selected) => selected.map((id) => employees.find((item) => item.userId === id)?.name || id).join(", "),
										MenuProps: { PaperProps: { sx: { maxHeight: 380 } } },
										children: employees.filter((employee) => employee.isActive !== false).map((employee) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
											value: employee.userId,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
													size: "small",
													checked: shiftMapping.directSupervisorIds.includes(employee.userId)
												}),
												employee.name,
												" (",
												employee.userId,
												") · ",
												employee.designation || "No designation"
											]
										}, employee.id))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									select: true,
									size: "small",
									label: "Reports to",
									value: shiftMapping.organizationUnitId,
									onChange: (event) => setShiftMapping((current) => ({
										...current,
										organizationUnitId: event.target.value
									})),
									helperText: "Attach the group to its Vertical. Members report to the Group SIC; the SIC reports to that Vertical's head.",
									fullWidth: true,
									children: shiftTargets.map((unit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
										value: unit.id,
										children: [
											unit.name,
											" (",
											TYPE_LABELS[unit.unitType],
											")"
										]
									}, unit.id))
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setShiftOpen(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						disabled: !shiftMapping.groupNames.length || !shiftMapping.organizationUnitId && !shiftMapping.directSupervisorIds.length,
						onClick: saveShiftMapping,
						children: "Save reporting mapping"
					})] })
				]
			})
		]
	});
}
export { OrganizationMaster as default };
