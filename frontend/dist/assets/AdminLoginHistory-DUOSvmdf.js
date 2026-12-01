import { Jn as __toESM, Jt as Paper, Nt as Chip, R as api, St as Box, Un as require_react, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Divider } from "./Divider-CxcBsH4A.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as Grid } from "./Grid-BMhnBgjb.js";
// src/crewLegacy/AdminLoginHistory.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function AdminLoginHistory() {
	const [data, setData] = (0, import_react.useState)([]);
	const [summary, setSummary] = (0, import_react.useState)({});
	const [startDate, setStartDate] = (0, import_react.useState)("");
	const [endDate, setEndDate] = (0, import_react.useState)("");
	const fetchData = async () => {
		const res = await api.get("/auth/admin/login-history", { params: {
			startDate,
			endDate
		} });
		setData(res.data);
		const sum = await api.get("/auth/admin/login-summary", { params: {
			startDate,
			endDate
		} });
		setSummary(sum.data);
	};
	(0, import_react.useEffect)(() => {
		fetchData();
	}, []);
	(0, import_react.useEffect)(() => {
		const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
		setStartDate(today);
		setEndDate(today);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
		sx: { p: 3 },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
			sx: {
				p: 3,
				borderRadius: 4
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					variant: "h6",
					fontWeight: "bold",
					children: "Login Audit"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, { sx: { my: 2 } }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
					sx: {
						display: "flex",
						gap: 2,
						mb: 2
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "date",
							value: startDate,
							onChange: (e) => setStartDate(e.target.value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "date",
							value: endDate,
							onChange: (e) => setEndDate(e.target.value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: fetchData,
							children: "Filter"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Grid, {
					container: true,
					spacing: 2,
					mb: 2,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
							item: true,
							xs: 12,
							md: 3,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								sx: {
									p: 2,
									borderRadius: 3,
									background: "linear-gradient(135deg,#42a5f5,#478ed1)",
									color: "#fff"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, { children: "Total Logins" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									variant: "h5",
									children: summary.total || 0
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
							item: true,
							xs: 12,
							md: 3,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								sx: {
									p: 2,
									borderRadius: 3,
									background: "linear-gradient(135deg,#66bb6a,#43a047)",
									color: "#fff"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, { children: "Success" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									variant: "h5",
									children: summary.success || 0
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
							item: true,
							xs: 12,
							md: 3,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								sx: {
									p: 2,
									borderRadius: 3,
									background: "linear-gradient(135deg,#ef5350,#e53935)",
									color: "#fff"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, { children: "Failed" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									variant: "h5",
									children: summary.failed || 0
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
							item: true,
							xs: 12,
							md: 3,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
								sx: {
									p: 2,
									borderRadius: 3,
									background: "linear-gradient(135deg,#ab47bc,#8e24aa)",
									color: "#fff"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, { children: "Active Sessions" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									variant: "h5",
									children: summary.active || 0
								})]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
					sx: { background: "#263238" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { color: "#fff" },
							children: "User"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { color: "#fff" },
							children: "Role"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { color: "#fff" },
							children: "Login Time"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { color: "#fff" },
							children: "Status"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { color: "#fff" },
							children: "IP"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							sx: { color: "#fff" },
							children: "Logout"
						})
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: data.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
					hover: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: d.name || d.employeeId }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: d.role || "-" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: d.loginTime ? new Date(d.loginTime).toLocaleString() : "-" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							label: d.status,
							size: "small",
							sx: {
								background: d.status === "Success" ? "#4caf50" : "#e53935",
								color: "#fff"
							}
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: d.ip || "-" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: d.logoutTime ? new Date(d.logoutTime).toLocaleString() : "Active" })
					]
				}, i)) })] })
			]
		})
	});
}
export { AdminLoginHistory as default };
