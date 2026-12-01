import { $ as OutlinedInput, Jn as __toESM, Jt as Paper, Nt as Chip, Q as Select, R as api, St as Box, Un as require_react, Wt as CircularProgress, X as TextField, Z as Stack, ct as InputLabel, dt as FormControl, ft as DialogTitle, ht as Dialog, mt as DialogActions, pt as DialogContent, ut as FormControlLabel, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as TableContainer } from "./TableContainer-CGXtb2DT.js";
import { t as Grid } from "./Grid-BMhnBgjb.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { t as TablePagination } from "./TablePagination-BVf765E2.js";
import { t as Switch } from "./Switch-5KtoXvbI.js";
// src/crewLegacy/EmployeeMaster.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function EmployeeMaster() {
	const [formData, setFormData] = (0, import_react.useState)({
		name: "",
		nameHindi: "",
		designation: "",
		designationHindi: "",
		designationMasterId: "",
		userId: "",
		seniorityOrder: "",
		password: "",
		phone: "",
		gmail: "",
		dutyType: "",
		category: [],
		gender: "Male",
		verticals: [],
		department: "",
		reportingOfficerIds: [],
		functionIds: [],
		intermediaryReportingId: "",
		hodId: "",
		leaveApprovalLevelsOverride: ""
	});
	const [employees, setEmployees] = (0, import_react.useState)([]);
	const [dutyTypes, setDutyTypes] = (0, import_react.useState)([]);
	const [categories, setCategories] = (0, import_react.useState)([]);
	const [editId, setEditId] = (0, import_react.useState)(null);
	const [groupLeaveRule, setGroupLeaveRule] = (0, import_react.useState)(false);
	const [organizationUnits, setOrganizationUnits] = (0, import_react.useState)([]);
	const [designationMasters, setDesignationMasters] = (0, import_react.useState)([]);
	const [organizationResolving, setOrganizationResolving] = (0, import_react.useState)(false);
	const [formOpen, setFormOpen] = (0, import_react.useState)(false);
	const [searchText, setSearchText] = (0, import_react.useState)("");
	const [orderBy, setOrderBy] = (0, import_react.useState)("seniorityOrder");
	const [orderDirection, setOrderDirection] = (0, import_react.useState)("asc");
	const [page, setPage] = (0, import_react.useState)(0);
	const [rowsPerPage, setRowsPerPage] = (0, import_react.useState)(5);
	const fetchEmployees = async () => {
		const res = await api.get(`/admin/employees`);
		setEmployees(res.data);
	};
	const fetchLeaveRule = async () => {
		const res = await api.get(`/admin/settings/group-leave-rule`);
		setGroupLeaveRule(res.data.enabled);
	};
	const downloadEmployees = async () => {
		const res = await api.get("/admin/employees/export-excel", { responseType: "blob" });
		const url = window.URL.createObjectURL(new Blob([res.data]));
		const a = document.createElement("a");
		a.href = url;
		a.download = "employees.xlsx";
		a.click();
	};
	const uploadEmployees = async (file) => {
		if (!file) return;
		const formData = new FormData();
		formData.append("file", file);
		await api.post("/admin/employees/import-excel", formData, { headers: { "Content-Type": "multipart/form-data" } });
		alert("Excel uploaded successfully");
		fetchEmployees();
	};
	const fetchDropdowns = async () => {
		const dutyRes = await api.get(`/admin/dropdown/dutyType`);
		const catRes = await api.get(`/admin/dropdown/category`);
		const orgRes = await api.get(`/admin/organization/units`);
		const designationRes = await api.get(`/admin/designations`);
		const dutyData = dutyRes.data || [];
		const catData = catRes.data || [];
		const dutyList = dutyData.some((x) => x.value === "None") ? dutyData : [{
			id: "none_dt",
			value: "None"
		}, ...dutyData];
		const catList = catData.some((x) => x.value === "None") ? catData : [{
			id: "none_cat",
			value: "None"
		}, ...catData];
		setDutyTypes(dutyList);
		setCategories(catList);
		setOrganizationUnits(orgRes.data || []);
		setDesignationMasters(designationRes.data?.masters || []);
	};
	(0, import_react.useEffect)(() => {
		fetchEmployees();
		fetchDropdowns();
		fetchLeaveRule();
	}, []);
	const normalizeListValue = (value) => {
		if (Array.isArray(value)) return value.filter(Boolean);
		if (!value) return [];
		return String(value).split(",").map((item) => item.trim()).filter(Boolean);
	};
	const emptyForm = {
		name: "",
		nameHindi: "",
		designation: "",
		designationHindi: "",
		designationMasterId: "",
		userId: "",
		seniorityOrder: "",
		password: "",
		phone: "",
		gmail: "",
		dutyType: "",
		category: [],
		gender: "Male",
		verticals: [],
		department: "",
		reportingOfficerIds: [],
		functionIds: [],
		intermediaryReportingId: "",
		hodId: "",
		leaveApprovalLevelsOverride: ""
	};
	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value
		}));
	};
	const handleDesignationChange = (event) => {
		const master = designationMasters.find((item) => item.id === event.target.value);
		setFormData((current) => ({
			...current,
			designationMasterId: master?.id || "",
			designation: master?.name || "",
			designationHindi: master?.nameHindi || ""
		}));
	};
	const resolveOrganization = async (functionIds, userId, baseData = formData) => {
		try {
			setOrganizationResolving(true);
			const resolved = (await api.post("/admin/organization/resolve-employee", {
				functionIds: normalizeListValue(functionIds),
				userId
			})).data || {};
			const next = {
				...baseData,
				...resolved,
				functionIds: normalizeListValue(resolved.functionIds),
				verticals: normalizeListValue(resolved.verticals),
				reportingOfficerIds: normalizeListValue(resolved.reportingOfficerIds)
			};
			setFormData((prev) => ({
				...prev,
				...resolved,
				functionIds: normalizeListValue(resolved.functionIds),
				verticals: normalizeListValue(resolved.verticals),
				reportingOfficerIds: normalizeListValue(resolved.reportingOfficerIds)
			}));
			return next;
		} finally {
			setOrganizationResolving(false);
		}
	};
	const handleFunctionsChange = async (event) => {
		const functionIds = normalizeListValue(event.target.value);
		await resolveOrganization(functionIds, formData.userId, {
			...formData,
			functionIds
		});
	};
	const handleSubmit = async () => {
		try {
			const payload = {
				...formData,
				gender: formData.gender || "Male"
			};
			if (editId) {
				await api.put(`/admin/employees/${editId}`, payload);
				setEditId(null);
			} else await api.post(`/admin/employees`, payload);
			await fetchEmployees();
			setFormData(emptyForm);
			setFormOpen(false);
		} catch (err) {
			console.error("Failed to save employee:", err);
			alert(err.response?.data?.detail || err.message || "Failed to save employee");
		}
	};
	const openNewEmployeeForm = () => {
		setEditId(null);
		setFormData(emptyForm);
		setFormOpen(true);
	};
	const handleEdit = async (employee) => {
		const employeeForm = {
			...employee,
			password: "",
			category: normalizeListValue(employee.category),
			gender: employee.gender || "Male",
			verticals: normalizeListValue(employee.verticals || employee.vertical),
			reportingOfficerIds: normalizeListValue(employee.reportingOfficerIds || employee.reportingOfficerId),
			functionIds: normalizeListValue(employee.functionIds)
		};
		setFormData(employeeForm);
		setEditId(employee.id || employee._id || employee.userId);
		setFormOpen(true);
		await resolveOrganization(employeeForm.functionIds, employeeForm.userId, employeeForm);
	};
	const closeForm = () => {
		setFormOpen(false);
		setEditId(null);
		setFormData(emptyForm);
	};
	const toggleEmployeeStatus = async (employee) => {
		const activate = employee.isActive === false;
		const reason = activate ? "Reactivated by administrator" : window.prompt("Reason for deactivation / transfer", "Transferred / relieved");
		if (!activate && reason === null) return;
		await api.patch(`/admin/employees/${employee.id}/status`, {
			isActive: activate,
			reason: reason || "Transferred / relieved"
		});
		await fetchEmployees();
	};
	const handleSort = (column) => {
		setOrderDirection(orderBy === column && orderDirection === "asc" ? "desc" : "asc");
		setOrderBy(column);
	};
	const handleToggleLeaveRule = async (event) => {
		const enabled = event.target.checked;
		setGroupLeaveRule(enabled);
		await api.put(`/admin/settings/group-leave-rule`, { enabled });
	};
	const processedEmployees = employees.filter((emp) => emp.name?.toLowerCase().includes(searchText.toLowerCase()) || emp.userId?.toLowerCase().includes(searchText.toLowerCase()) || emp.designation?.toLowerCase().includes(searchText.toLowerCase())).sort((a, b) => {
		if (orderBy === "seniorityOrder") {
			const difference = (Number(a.seniorityOrder) || Number.MAX_SAFE_INTEGER) - (Number(b.seniorityOrder) || Number.MAX_SAFE_INTEGER);
			if (difference !== 0) return orderDirection === "asc" ? difference : -difference;
			return String(a.name || "").localeCompare(String(b.name || ""));
		}
		const valueA = String(a[orderBy] || "");
		const valueB = String(b[orderBy] || "");
		return orderDirection === "asc" ? valueA.localeCompare(valueB) : valueB.localeCompare(valueA);
	});
	const paginatedData = processedEmployees.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
			variant: "h5",
			gutterBottom: true,
			children: "Employee Master Entry"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
			sx: {
				p: 2,
				mb: 2,
				background: "#f4f6fb"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
				container: true,
				spacing: 2,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
						item: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							onClick: downloadEmployees,
							children: "Download Employees"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
						item: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outlined",
							component: "label",
							children: ["Upload Employees", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "file",
								hidden: true,
								accept: ".json",
								onChange: (e) => uploadEmployees(e.target.files[0])
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
						item: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							color: "success",
							onClick: openNewEmployeeForm,
							children: "Add Employee"
						})
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
			sx: {
				p: 2.5,
				mb: 4,
				background: "#F8FBFF",
				border: "1px solid #D9E6F2"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: {
					xs: "column",
					md: "row"
				},
				spacing: 1.5,
				alignItems: { md: "center" },
				justifyContent: "space-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 18,
						fontWeight: 800,
						color: "#0F172A"
					},
					children: "Employee master form"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: 13,
						color: "#64748B"
					},
					children: "Open the popup form to add or edit employee details in a two-column layout."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outlined",
					onClick: editId ? () => setFormOpen(true) : openNewEmployeeForm,
					children: editId ? "Continue Editing" : "Open Form"
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
			open: formOpen,
			onClose: closeForm,
			fullWidth: true,
			maxWidth: "lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					sx: { pb: 1.5 },
					children: editId ? "Update Employee" : "Add Employee"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					dividers: true,
					sx: {
						px: 3,
						py: 2.5
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
						sx: {
							display: "grid",
							gridTemplateColumns: {
								xs: "1fr",
								md: "repeat(2, minmax(0, 1fr))"
							},
							gap: 2
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								label: "Name",
								name: "name",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								value: formData.name,
								onChange: handleChange
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								label: "Name (Hindi)",
								name: "nameHindi",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								value: formData.nameHindi,
								onChange: handleChange
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
								size: "small",
								select: true,
								label: "Designation",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								value: formData.designationMasterId || "",
								onChange: handleDesignationChange,
								helperText: formData.designation && !formData.designationMasterId ? `Current unmatched value: ${formData.designation}` : "Fetched from Designation Master",
								children: [formData.designation && !formData.designationMasterId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
									value: "",
									disabled: true,
									children: [formData.designation, " — unmatched"]
								}), designationMasters.filter((item) => item.isActive !== false).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
									value: item.id,
									children: [item.name, item.shortName ? ` (${item.shortName})` : ""]
								}, item.id))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								label: "Designation (Hindi)",
								name: "designationHindi",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								value: formData.designationHindi,
								InputProps: { readOnly: true },
								helperText: "Auto-fetched from Designation Master"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								label: "User ID",
								name: "userId",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								value: formData.userId,
								onChange: handleChange
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								type: "number",
								label: "Employee seniority order",
								name: "seniorityOrder",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								inputProps: {
									min: 1,
									step: 1
								},
								value: formData.seniorityOrder ?? "",
								onChange: handleChange,
								helperText: "Lower number means higher seniority"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								label: "Password",
								type: "password",
								name: "password",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								value: formData.password,
								onChange: handleChange
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								label: "Phone",
								name: "phone",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								value: formData.phone,
								onChange: handleChange
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								label: "Gmail",
								name: "gmail",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								value: formData.gmail,
								onChange: handleChange
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
								size: "small",
								select: true,
								label: "Type of Duty",
								name: "dutyType",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								value: formData.dutyType || "None",
								onChange: handleChange,
								helperText: formData.dutyType === "None" ? "Excluded from sequential replacement roster" : "Assigned duty type",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "None",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "None (Exclude from Sequence)" })
								}), dutyTypes.filter((item) => item.value !== "None").map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: item.value,
									children: item.value
								}, item.id))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
								size: "small",
								select: true,
								label: "Gender",
								name: "gender",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								value: formData.gender || "Male",
								onChange: handleChange,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: "Male",
										children: "Male"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: "Female",
										children: "Female"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: "Other",
										children: "Other"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormControl, {
								size: "small",
								fullWidth: true,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputLabel, {
									shrink: true,
									children: "Category"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									multiple: true,
									notched: true,
									name: "category",
									value: normalizeListValue(formData.category),
									onChange: (e) => {
										const val = typeof e.target.value === "string" ? e.target.value.split(",") : e.target.value;
										let nextVal = val;
										const hadNone = (normalizeListValue(formData.category) || []).includes("None");
										const hasNone = val.includes("None");
										if (hasNone && !hadNone) nextVal = ["None"];
										else if (hasNone && val.length > 1) nextVal = val.filter((x) => x !== "None");
										handleChange({ target: {
											name: "category",
											value: nextVal
										} });
									},
									input: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OutlinedInput, { label: "Category" }),
									renderValue: (selected) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											display: "flex",
											flexWrap: "wrap",
											gap: .5
										},
										children: selected.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											label: value === "None" ? "None (Excluded from Sequence)" : value,
											size: "small",
											color: value === "None" ? "default" : "primary",
											variant: value === "None" ? "outlined" : "filled"
										}, value))
									}),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: "None",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "None (Exclude from Sequence)" })
									}), categories.filter((item) => item.value !== "None").map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: item.value,
										children: item.value
									}, item.id))]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormControl, {
								size: "small",
								fullWidth: true,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputLabel, {
									shrink: true,
									children: "Function(s)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
									multiple: true,
									notched: true,
									name: "functionIds",
									value: normalizeListValue(formData.functionIds),
									onChange: handleFunctionsChange,
									disabled: organizationResolving,
									input: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OutlinedInput, { label: "Function(s)" }),
									renderValue: (selected) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
										sx: {
											display: "flex",
											flexWrap: "wrap",
											gap: .5
										},
										children: selected.map((unitId) => {
											const unit = organizationUnits.find((item) => item.id === unitId);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
												label: unit?.name || unitId,
												size: "small"
											}, unitId);
										})
									}),
									children: organizationUnits.filter((item) => item.unitType === "function" && item.isActive !== false).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
										value: item.id,
										children: [item.name, item.parentName ? ` — ${item.parentName}` : ""]
									}, item.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								label: "Vertical(s)",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								value: normalizeListValue(formData.verticals).join(", "),
								InputProps: { readOnly: true },
								helperText: "Auto-fetched from Organization Master"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								label: "Department",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								value: formData.department || "",
								InputProps: { readOnly: true },
								helperText: "Auto-fetched from Organization Master"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								label: "Reporting Officer(s)",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								value: normalizeListValue(formData.reportingOfficerNames).join(", "),
								InputProps: { readOnly: true },
								helperText: "Function head(s) configured in Organization Master"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								label: "Intermediary Reporting",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								value: formData.intermediaryReportingName || "",
								InputProps: { readOnly: true },
								helperText: "Section/Vertical head configured in Organization Master"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								label: "HOD",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								value: formData.hodName || "",
								InputProps: { readOnly: true },
								helperText: "Department head configured in Organization Master"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
								size: "small",
								select: true,
								label: "Leave approval levels",
								name: "leaveApprovalLevelsOverride",
								fullWidth: true,
								InputLabelProps: { shrink: true },
								value: formData.leaveApprovalLevelsOverride || "",
								onChange: handleChange,
								helperText: `Employee override; organization currently resolves to ${formData.organizationLeaveApprovalLevels || 2} levels`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
										value: "",
										children: "Use Organization Master"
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
										value: "2_intermediary",
										children: "2 levels: Reporting Officer → Intermediary"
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, {
					sx: {
						px: 3,
						py: 2
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: closeForm,
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						onClick: handleSubmit,
						disabled: organizationResolving,
						startIcon: organizationResolving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
							size: 15,
							color: "inherit"
						}) : null,
						children: organizationResolving ? "Reading Organization Master..." : editId ? "Update Employee" : "Add Employee"
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
			sx: {
				p: 2,
				mb: 3,
				background: "#f0f7ff"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
				control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
					checked: groupLeaveRule,
					onChange: handleToggleLeaveRule,
					color: "primary"
				}),
				label: groupLeaveRule ? "Group Leave Restriction: ON (Only 1 leave per group per day)" : "Group Leave Restriction: OFF (Multiple leave allowed)"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
			variant: "h6",
			children: "Employee List"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableContainer, {
			component: Paper,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableHead, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
				sx: { backgroundColor: "#d9f2d9" },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						onClick: () => handleSort("seniorityOrder"),
						sx: { cursor: "pointer" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Seniority" }),
							" ",
							orderBy === "seniorityOrder" ? orderDirection === "asc" ? "↑" : "↓" : ""
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						onClick: () => handleSort("name"),
						sx: { cursor: "pointer" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Name" }),
							" ",
							orderBy === "name" ? orderDirection === "asc" ? "â†‘" : "â†“" : ""
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						onClick: () => handleSort("designation"),
						sx: { cursor: "pointer" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Designation" }),
							" ",
							orderBy === "designation" ? orderDirection === "asc" ? "â†‘" : "â†“" : ""
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Name (Hindi)" }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Designation (Hindi)" }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						onClick: () => handleSort("userId"),
						sx: { cursor: "pointer" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "User ID" }),
							" ",
							orderBy === "userId" ? orderDirection === "asc" ? "â†‘" : "â†“" : ""
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Gender" }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Duty Type" }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Phone No" }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Category" }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Vertical(s)" }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Reporting Officer(s)" }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Function(s)" }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Status" }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Action" }) })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				colSpan: 15,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					fullWidth: true,
					size: "small",
					placeholder: "Search by Name / User ID / Designation...",
					value: searchText,
					onChange: (e) => {
						setSearchText(e.target.value);
						setPage(0);
					}
				})
			}) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: paginatedData.map((emp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
				sx: { opacity: emp.isActive === false ? .62 : 1 },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: emp.seniorityOrder || "-" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: emp.name }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: emp.designation }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: emp.nameHindi }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: emp.designationHindi }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: emp.userId }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						size: "small",
						label: emp.gender || "Male",
						color: emp.gender === "Female" ? "secondary" : "default",
						sx: {
							height: 20,
							fontSize: "0.72rem",
							fontWeight: 700
						}
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: emp.dutyType === "None" || !emp.dutyType ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						size: "small",
						label: "None",
						variant: "outlined",
						sx: {
							height: 20,
							fontSize: "0.72rem",
							color: "#64748B"
						}
					}) : emp.dutyType }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: emp.phone }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: normalizeListValue(emp.category).includes("None") || !normalizeListValue(emp.category).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						size: "small",
						label: "None",
						variant: "outlined",
						sx: {
							height: 20,
							fontSize: "0.72rem",
							color: "#64748B"
						}
					}) : normalizeListValue(emp.category).join(", ") }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: normalizeListValue(emp.verticals || emp.vertical).join(", ") || "-" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: normalizeListValue(emp.reportingOfficerNames || emp.reportingOfficerName).join(", ") || "-" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: normalizeListValue(emp.functionNames).join(", ") || "-" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						size: "small",
						label: emp.isActive === false ? "Inactive / Transferred" : "Active",
						color: emp.isActive === false ? "default" : "success",
						sx: { fontWeight: 800 }
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: .5,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => handleEdit(emp),
							disabled: emp.isActive === false,
							children: "Edit"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							color: emp.isActive === false ? "success" : "warning",
							onClick: () => toggleEmployeeStatus(emp),
							children: emp.isActive === false ? "Activate" : "Deactivate"
						})]
					}) })
				]
			}, emp.id)) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TablePagination, {
				component: "div",
				count: processedEmployees.length,
				page,
				onPageChange: (e, newPage) => setPage(newPage),
				rowsPerPage,
				onRowsPerPageChange: (e) => {
					setRowsPerPage(parseInt(e.target.value, 10));
					setPage(0);
				},
				rowsPerPageOptions: [
					5,
					10,
					25
				]
			})]
		})
	] });
}
export { EmployeeMaster as default };
