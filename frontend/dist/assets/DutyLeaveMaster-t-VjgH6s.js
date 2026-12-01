import { Jn as __toESM, Jt as Paper, Nt as Chip, R as api, St as Box, Un as require_react, Ut as IconButton, X as TextField, Z as Stack, gn as createSvgIcon, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Grid } from "./Grid-BMhnBgjb.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as TableContainer } from "./TableContainer-CGXtb2DT.js";
import { t as Edit_default } from "./Edit-Rff_5bi7.js";
// node_modules/@mui/icons-material/ArrowDownward.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var ArrowDownward_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "m20 12-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8z" }), "ArrowDownward");
// node_modules/@mui/icons-material/ArrowUpward.mjs
var ArrowUpward_default = createSvgIcon(/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", { d: "m4 12 1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8z" }), "ArrowUpward");
// src/crewLegacy/DutyLeaveMaster.jsx
function DutyLeaveMaster() {
	const [masterType, setMasterType] = (0, import_react.useState)("");
	const [value, setValue] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("Active");
	const [list, setList] = (0, import_react.useState)([]);
	const [editId, setEditId] = (0, import_react.useState)(null);
	const [search, setSearch] = (0, import_react.useState)("");
	const [sortAsc, setSortAsc] = (0, import_react.useState)(true);
	const fetchData = async (type) => {
		if (!type) {
			setList([]);
			return;
		}
		try {
			const res = await api.get(`admin/DutyLeaveType/${type}`);
			setList(res.data || []);
		} catch (err) {
			console.error(err);
		}
	};
	(0, import_react.useEffect)(() => {
		fetchData(masterType);
	}, [masterType]);
	const handleSubmit = async () => {
		if (!masterType || !value.trim()) return;
		try {
			const payload = {
				dutyLeaveType_cat: masterType,
				value,
				status
			};
			if (editId) await api.put(`admin/DutyLeaveType/${editId}`, payload);
			else await api.post(`admin/DutyLeaveType`, payload);
			setEditId(null);
			setValue("");
			setStatus("Active");
			fetchData(masterType);
		} catch (err) {
			console.error(err);
		}
	};
	const handleDelete = async (id) => {
		if (!window.confirm("Delete this item?")) return;
		try {
			await api.delete(`admin/DutyLeaveType/${id}`);
			fetchData(masterType);
		} catch (err) {
			console.error(err);
		}
	};
	const handleEdit = (item) => {
		setValue(item.value);
		setStatus(item.status || "Active");
		setEditId(item.id);
	};
	const handleReorder = (index, direction) => {
		const newList = [...list];
		const swapIndex = direction === "up" ? index - 1 : index + 1;
		if (swapIndex < 0 || swapIndex >= list.length) return;
		[newList[index], newList[swapIndex]] = [newList[swapIndex], newList[index]];
		setList(newList);
	};
	const filteredList = list.filter((item) => item.value.toLowerCase().includes(search.toLowerCase())).sort((a, b) => sortAsc ? a.value.localeCompare(b.value) : b.value.localeCompare(a.value));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		sx: { p: 2 },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
				variant: "h5",
				fontWeight: 600,
				gutterBottom: true,
				children: "Duty & Leave Type Management"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				elevation: 3,
				sx: {
					p: 3,
					mb: 4,
					borderRadius: 3
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
					container: true,
					spacing: 2,
					alignItems: "center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
							item: true,
							xs: 12,
							md: 3,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
								select: true,
								label: "Type",
								fullWidth: true,
								value: masterType,
								onChange: (e) => setMasterType(e.target.value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "leaveType",
									children: "Leave Type"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "dutyType",
									children: "Duty Type"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
							item: true,
							xs: 12,
							md: 4,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Name",
								fullWidth: true,
								value,
								onChange: (e) => setValue(e.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
							item: true,
							xs: 12,
							md: 3,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								fullWidth: true,
								sx: {
									height: "56px",
									borderRadius: 2
								},
								onClick: handleSubmit,
								children: editId ? "Update" : "Add"
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				sx: {
					p: 2,
					mb: 2,
					borderRadius: 3
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
					container: true,
					spacing: 2,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
						item: true,
						xs: 12,
						md: 4,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							label: "Search",
							fullWidth: true,
							value: search,
							onChange: (e) => setSearch(e.target.value)
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
						item: true,
						xs: 12,
						md: 2,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outlined",
							fullWidth: true,
							sx: { height: "56px" },
							onClick: () => setSortAsc(!sortAsc),
							children: ["Sort ", sortAsc ? "â†“" : "â†‘"]
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
				variant: "h6",
				mb: 1,
				children: [
					masterType || "Records",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						label: filteredList.length,
						color: "success",
						size: "small"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
				component: Paper,
				sx: { borderRadius: 3 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
					sx: { backgroundColor: "#f1f8e9" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Name" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Status" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							align: "center",
							children: "Order"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							align: "center",
							children: "Actions"
						})
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [filteredList.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
					hover: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: item.value }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							label: item.status || "Active",
							color: item.status === "Inactive" ? "default" : "success",
							size: "small"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							align: "center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
								direction: "row",
								justifyContent: "center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
									onClick: () => handleReorder(index, "up"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpward_default, { fontSize: "small" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
									onClick: () => handleReorder(index, "down"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownward_default, { fontSize: "small" })
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							align: "center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								color: "primary",
								onClick: () => handleEdit(item),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Edit_default, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								color: "error",
								size: "small",
								onClick: () => handleDelete(item.id),
								children: "Delete"
							})]
						})
					]
				}, item.id)), filteredList.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: 4,
					align: "center",
					children: "No records found"
				}) })] })] })
			})
		]
	});
}
export { DutyLeaveMaster as default };
