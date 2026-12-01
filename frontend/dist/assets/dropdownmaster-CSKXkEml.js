import { Jn as __toESM, Jt as Paper, Nt as Chip, R as api, St as Box, Un as require_react, Ut as IconButton, Vt as Alert, X as TextField, Z as Stack, ft as DialogTitle, g as RefreshCw, gn as createSvgIcon, ht as Dialog, m as Search, mt as DialogActions, pt as DialogContent, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Grid } from "./Grid-BMhnBgjb.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as TableContainer } from "./TableContainer-CGXtb2DT.js";
import { t as Edit_default } from "./Edit-Rff_5bi7.js";
import { t as Switch } from "./Switch-5KtoXvbI.js";
import { t as CheckCircle2 } from "./check-circle-2-Dp2fX_gS.js";
import { t as PenLine } from "./pen-line-Cn08z02o.js";
import { t as Tags } from "./tags-B4Cj-Br0.js";
// node_modules/@mui/icons-material/Delete.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var Delete_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z" }), "Delete");
// src/crewLegacy/DesignationMasterPanel.jsx
var emptyForm = {
	id: "",
	name: "",
	nameHindi: "",
	shortName: "",
	seniorityOrder: "",
	aliases: "",
	isActive: true
};
function DesignationMasterPanel({ onChanged }) {
	const [data, setData] = (0, import_react.useState)({
		masters: [],
		unmatched: [],
		blankEmployees: [],
		stats: {}
	});
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)(emptyForm);
	const [dialogOpen, setDialogOpen] = (0, import_react.useState)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	const load = async () => {
		setLoading(true);
		try {
			const response = await api.get("/admin/designations");
			setData(response.data || {
				masters: [],
				unmatched: [],
				blankEmployees: [],
				stats: {}
			});
			onChanged?.(response.data?.masters || []);
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Designation master could not be loaded."
			});
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const visibleMasters = (0, import_react.useMemo)(() => {
		const needle = query.trim().toLowerCase();
		if (!needle) return data.masters || [];
		return (data.masters || []).filter((item) => `${item.name} ${item.nameHindi} ${item.shortName} ${(item.aliases || []).join(" ")}`.toLowerCase().includes(needle));
	}, [data.masters, query]);
	const openNew = () => {
		setForm(emptyForm);
		setDialogOpen(true);
	};
	const openEdit = (item) => {
		setForm({
			id: item.id,
			name: item.name || "",
			nameHindi: item.nameHindi || "",
			shortName: item.shortName || "",
			seniorityOrder: item.seniorityOrder || "",
			aliases: (item.aliases || []).join(", "),
			isActive: item.isActive !== false
		});
		setDialogOpen(true);
	};
	const save = async () => {
		if (!form.name.trim()) {
			setNotice({
				severity: "warning",
				text: "Enter the designation name."
			});
			return;
		}
		setLoading(true);
		try {
			const payload = {
				name: form.name.trim(),
				nameHindi: form.nameHindi.trim(),
				shortName: form.shortName.trim(),
				seniorityOrder: form.seniorityOrder === "" ? null : Number(form.seniorityOrder),
				aliases: form.aliases.split(",").map((item) => item.trim()).filter(Boolean),
				isActive: form.isActive,
				reviewRequired: false
			};
			if (form.id) await api.put(`/admin/designations/${form.id}`, payload);
			else await api.post("/admin/designations", payload);
			setDialogOpen(false);
			setForm(emptyForm);
			setNotice({
				severity: "success",
				text: "Designation master saved."
			});
			await load();
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Designation could not be saved."
			});
			setLoading(false);
		}
	};
	const masterStats = {
		total: (data.masters || []).length,
		active: (data.masters || []).filter((item) => item.isActive !== false).length,
		inactive: (data.masters || []).filter((item) => item.isActive === false).length,
		rankPending: (data.masters || []).filter((item) => !item.seniorityOrder).length
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			mb: 3,
			border: "1px solid #BFDBFE",
			borderRadius: 3,
			overflow: "hidden"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					px: 2.5,
					py: 1.8,
					color: "#FFFFFF",
					background: "linear-gradient(105deg,#08103A 0%,#0057B7 70%,#0F6FDB 100%)"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						md: "row"
					},
					justifyContent: "space-between",
					alignItems: { md: "center" },
					gap: 1.5,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						alignItems: "center",
						spacing: 1,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tags, { size: 19 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								fontSize: 19,
								fontWeight: 950
							},
							children: "Designation Master"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: .35,
							fontSize: 11.5,
							opacity: .9
						},
						children: "Maintain designation names and their manually defined seniority order."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stack, {
						direction: "row",
						spacing: 1,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: load,
							disabled: loading,
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 15 }),
							sx: {
								color: "#FFFFFF",
								border: "1px solid rgba(255,255,255,.55)",
								fontWeight: 850
							},
							children: "Refresh comparison"
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: { p: 2.5 },
				children: [
					notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
						severity: notice.severity,
						onClose: () => setNotice(null),
						sx: { mb: 2 },
						children: notice.text
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
						container: true,
						spacing: 1.5,
						sx: { mb: 2 },
						children: [
							[
								"Master entries",
								masterStats.total,
								"#EFF6FF",
								"#0057B7"
							],
							[
								"Active",
								masterStats.active,
								"#ECFDF5",
								"#047857"
							],
							[
								"Inactive",
								masterStats.inactive,
								"#F8FAFC",
								"#475569"
							],
							[
								"Seniority pending",
								masterStats.rankPending,
								"#FFF7ED",
								"#C2410C"
							]
						].map(([label, value, background, color]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
							item: true,
							xs: 6,
							md: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
								sx: {
									p: 1.25,
									borderRadius: 2,
									background,
									border: "1px solid #E2E8F0"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										color: "#64748B",
										fontSize: 10.5,
										fontWeight: 800
									},
									children: label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										mt: .15,
										color,
										fontSize: 19,
										fontWeight: 950
									},
									children: value
								})]
							})
						}, label))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: {
							xs: "column",
							sm: "row"
						},
						justifyContent: "space-between",
						alignItems: { sm: "center" },
						gap: 1,
						sx: { mb: 1.2 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#0F172A",
								fontWeight: 900
							},
							children: "Prepared designation list"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								value: query,
								onChange: (event) => setQuery(event.target.value),
								placeholder: "Search designation",
								InputProps: { startAdornment: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
									size: 15,
									style: {
										marginRight: 8,
										color: "#64748B"
									}
								}) }
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								onClick: openNew,
								sx: { fontWeight: 900 },
								children: "Add designation"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
						sx: {
							maxHeight: 360,
							border: "1px solid #E2E8F0",
							borderRadius: 2
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
							size: "small",
							stickyHeader: true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Seniority" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Designation" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Hindi" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Short name" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Aliases" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Status" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "right",
									children: "Action"
								})
							] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [visibleMasters.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
								hover: true,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: {
											fontWeight: 900,
											color: "#0057B7"
										},
										children: item.seniorityOrder || "-"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										sx: { fontWeight: 850 },
										children: item.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.nameHindi || /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: "Hindi pending",
										color: "warning",
										variant: "outlined"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.shortName || "-" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: (item.aliases || []).join(", ") || "-" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.isActive !== false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { size: 13 }),
										label: "Active",
										color: "success",
										variant: "outlined"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
										size: "small",
										label: "Inactive"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										align: "right",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											onClick: () => openEdit(item),
											startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { size: 14 }),
											children: "Edit"
										})
									})
								]
							}, item.id)), !visibleMasters.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								colSpan: 7,
								align: "center",
								children: "No designation master entries found."
							}) })] })]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open: dialogOpen,
				onClose: () => setDialogOpen(false),
				fullWidth: true,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						sx: { fontWeight: 900 },
						children: form.id ? "Update designation" : "Add designation"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
						dividers: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
							container: true,
							spacing: 2,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
									item: true,
									xs: 12,
									md: 6,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										fullWidth: true,
										label: "Designation (English)",
										value: form.name,
										onChange: (event) => setForm((current) => ({
											...current,
											name: event.target.value
										}))
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
									item: true,
									xs: 12,
									md: 6,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										fullWidth: true,
										label: "Designation (Hindi)",
										value: form.nameHindi,
										onChange: (event) => setForm((current) => ({
											...current,
											nameHindi: event.target.value
										}))
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
									item: true,
									xs: 12,
									md: 4,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										fullWidth: true,
										label: "Short name",
										value: form.shortName,
										onChange: (event) => setForm((current) => ({
											...current,
											shortName: event.target.value
										}))
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
									item: true,
									xs: 12,
									md: 4,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										fullWidth: true,
										type: "number",
										label: "Seniority order",
										value: form.seniorityOrder,
										inputProps: {
											min: 1,
											step: 1
										},
										onChange: (event) => setForm((current) => ({
											...current,
											seniorityOrder: event.target.value
										})),
										helperText: "1 is the highest rank"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
									item: true,
									xs: 12,
									md: 4,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										fullWidth: true,
										label: "Aliases",
										value: form.aliases,
										onChange: (event) => setForm((current) => ({
											...current,
											aliases: event.target.value
										})),
										helperText: "Comma-separated variants"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
									item: true,
									xs: 12,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										direction: "row",
										alignItems: "center",
										spacing: 1,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
											checked: form.isActive,
											onChange: (event) => setForm((current) => ({
												...current,
												isActive: event.target.checked
											}))
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
											sx: { fontWeight: 800 },
											children: "Active designation"
										})]
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setDialogOpen(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						onClick: save,
						disabled: loading,
						children: form.id ? "Update" : "Add"
					})] })
				]
			})
		]
	});
}
// src/crewLegacy/dropdownmaster.jsx
function DropdownMaster() {
	const [type, setType] = (0, import_react.useState)("");
	const [value, setValue] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("Active");
	const [dropdownList, setDropdownList] = (0, import_react.useState)([]);
	const [editId, setEditId] = (0, import_react.useState)(null);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const fetchDropdownValues = async (selectedType) => {
		if (!selectedType) {
			setDropdownList([]);
			return;
		}
		try {
			const res = selectedType === "leaveType" ? await api.get("/admin/DutyLeaveType/leaveType") : await api.get(`/admin/dropdown/${selectedType}`);
			setDropdownList(res.data);
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Dropdown values could not be loaded."
			});
		}
	};
	(0, import_react.useEffect)(() => {
		setEditId(null);
		setValue("");
		setStatus("Active");
		fetchDropdownValues(type);
	}, [type]);
	const handleSubmit = async () => {
		if (!type || !value) return;
		try {
			if (type === "leaveType") {
				const payload = {
					dutyLeaveType_cat: "leaveType",
					value: value.trim(),
					status
				};
				if (editId) await api.put(`/admin/DutyLeaveType/${editId}`, payload);
				else await api.post("/admin/DutyLeaveType", payload);
			} else if (editId) await api.put(`/admin/dropdown/${editId}`, {
				type,
				value: value.trim()
			});
			else await api.post(`/admin/dropdown`, {
				type,
				value: value.trim()
			});
			setValue("");
			setEditId(null);
			setNotice({
				severity: "success",
				text: editId ? "Dropdown value updated." : "Dropdown value added."
			});
			fetchDropdownValues(type);
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Dropdown value could not be saved."
			});
		}
	};
	const handleEdit = (item) => {
		setEditId(item.id);
		setValue(item.value || "");
		setStatus(item.status || "Active");
	};
	const handleDelete = async (item) => {
		if (!window.confirm(`Delete "${item.value}"?`)) return;
		try {
			if (type === "leaveType") await api.delete(`/admin/DutyLeaveType/${item.id}`);
			else await api.delete(`/admin/dropdown/${item.id}`);
			if (editId === item.id) {
				setEditId(null);
				setValue("");
				setStatus("Active");
			}
			setNotice({
				severity: "success",
				text: "Dropdown value deleted."
			});
			fetchDropdownValues(type);
		} catch (error) {
			setNotice({
				severity: "error",
				text: error.response?.data?.detail || "Dropdown value could not be deleted."
			});
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
			variant: "h5",
			gutterBottom: true,
			children: "Dropdown Management"
		}),
		notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
			severity: notice.severity,
			onClose: () => setNotice(null),
			sx: { mb: 2 },
			children: notice.text
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DesignationMasterPanel, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
			sx: {
				p: 3,
				mb: 4
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
				container: true,
				spacing: 2,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
						item: true,
						xs: 12,
						md: 4,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
							select: true,
							label: "Dropdown Type",
							fullWidth: true,
							value: type,
							onChange: (e) => setType(e.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "dutyType",
									children: "Duty Type"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "leaveType",
									children: "Leave Type"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "category",
									children: "Category"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "vertical",
									children: "Vertical"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "department",
									children: "Department"
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
						item: true,
						xs: 12,
						md: 4,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							label: "New Value",
							fullWidth: true,
							value,
							onChange: (e) => setValue(e.target.value)
						})
					}),
					type === "leaveType" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
						item: true,
						xs: 12,
						md: 2,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
							select: true,
							label: "Status",
							fullWidth: true,
							value: status,
							onChange: (e) => setStatus(e.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "Active",
								children: "Active"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "Inactive",
								children: "Inactive"
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
						item: true,
						xs: 12,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "contained",
							onClick: handleSubmit,
							children: editId ? "Update Value" : "Add Value"
						}), editId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							sx: { ml: 1 },
							variant: "outlined",
							onClick: () => {
								setEditId(null);
								setValue("");
								setStatus("Active");
							},
							children: "Cancel"
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
			variant: "h6",
			children: "Existing Values"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
			component: Paper,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
				sx: { backgroundColor: "#d9f2d9" },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Value" }) }),
					type === "leaveType" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Status" }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						align: "right",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Actions" })
					})
				]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [dropdownList.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.value }),
				type === "leaveType" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.status || "Active" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					align: "right",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: .5,
						justifyContent: "flex-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							size: "small",
							color: "primary",
							title: "Edit",
							onClick: () => handleEdit(item),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Edit_default, { fontSize: "small" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							size: "small",
							color: "error",
							title: "Delete",
							onClick: () => handleDelete(item),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delete_default, { fontSize: "small" })
						})]
					})
				})
			] }, item.id)), dropdownList.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				colSpan: type === "leaveType" ? 3 : 2,
				align: "center",
				children: "No values available"
			}) })] })] })
		})
	] });
}
export { DropdownMaster as default };
