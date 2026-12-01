import { F as Activity, I as createLucideIcon, Jn as __toESM, Jt as Paper, Nt as Chip, O as ClipboardList, St as Box, Un as require_react, V as axios, Vt as Alert, X as TextField, Z as Stack, g as RefreshCw, n as AppShell, q as useSearchParams, ut as FormControlLabel, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { t as Switch } from "./Switch-5KtoXvbI.js";
import { n as Tab, t as Tabs } from "./Tabs-8KoQEttD.js";
// node_modules/lucide-react/dist/esm/icons/server.js
/**
* lucide-react v0.284.0 - ISC
*/
var Server = createLucideIcon("Server", [
	["rect", {
		width: "20",
		height: "8",
		x: "2",
		y: "2",
		rx: "2",
		ry: "2",
		key: "ngkwjq"
	}],
	["rect", {
		width: "20",
		height: "8",
		x: "2",
		y: "14",
		rx: "2",
		ry: "2",
		key: "iecqi9"
	}],
	["line", {
		x1: "6",
		x2: "6.01",
		y1: "6",
		y2: "6",
		key: "16zg32"
	}],
	["line", {
		x1: "6",
		x2: "6.01",
		y1: "18",
		y2: "18",
		key: "nzw8ys"
	}]
]);
// src/pages/AuditTrail.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var BASE_URL = "/api";
var headers = () => {
	const h = { Authorization: `Bearer ${localStorage.getItem("portalToken") || ""}` };
	const empId = localStorage.getItem("crewEmployeeId") || localStorage.getItem("employeeId");
	if (empId) h["X-Crew-Employee-ID"] = empId;
	return h;
};
var formatTime = (value) => value ? new Date(value).toLocaleString("en-IN", {
	dateStyle: "medium",
	timeStyle: "short"
}) : "-";
var formatUptime = (seconds = 0) => {
	return `${Math.floor(seconds / 3600)}h ${Math.floor(seconds % 3600 / 60)}m ${seconds % 60}s`;
};
function AuditTrail() {
	const [searchParams] = useSearchParams();
	const [tab, setTab] = (0, import_react.useState)(searchParams.get("tab") === "api-hits" ? 1 : 0);
	const [data, setData] = (0, import_react.useState)({
		items: [],
		sections: [],
		actors: []
	});
	const [filters, setFilters] = (0, import_react.useState)({
		section: searchParams.get("section") || "",
		actorId: "",
		startDate: "",
		endDate: ""
	});
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [expanded, setExpanded] = (0, import_react.useState)("");
	const [apiHitsData, setApiHitsData] = (0, import_react.useState)({
		server: null,
		hits: []
	});
	const [hitsLoading, setHitsLoading] = (0, import_react.useState)(false);
	const [hitsError, setHitsError] = (0, import_react.useState)("");
	const [hitSearch, setHitSearch] = (0, import_react.useState)("");
	const [hitMethod, setHitMethod] = (0, import_react.useState)("ALL");
	const [autoRefresh, setAutoRefresh] = (0, import_react.useState)(false);
	const load = async () => {
		setLoading(true);
		setError("");
		try {
			const { data: response } = await axios.get(`${BASE_URL}/crew/audit-trail`, {
				headers: headers(),
				params: filters
			});
			setData(response || {
				items: [],
				sections: [],
				actors: []
			});
		} catch (requestError) {
			setError(requestError.response?.data?.detail || "Audit trail could not be loaded.");
		} finally {
			setLoading(false);
		}
	};
	const loadApiHits = async () => {
		setHitsLoading(true);
		setHitsError("");
		try {
			const { data: response } = await axios.get(`${BASE_URL}/crew/audit-trail/api-hits`, {
				headers: headers(),
				params: { limit: 250 }
			});
			setApiHitsData(response || {
				server: null,
				hits: []
			});
		} catch (requestError) {
			setHitsError(requestError.response?.data?.detail || "Live API hits could not be loaded.");
		} finally {
			setHitsLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		load();
		loadApiHits();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!autoRefresh || tab !== 1) return;
		const id = setInterval(() => {
			loadApiHits();
		}, 4e3);
		return () => clearInterval(id);
	}, [autoRefresh, tab]);
	const hasItems = (0, import_react.useMemo)(() => data.items?.length > 0, [data.items]);
	const filteredHits = (0, import_react.useMemo)(() => {
		const q = hitSearch.trim().toLowerCase();
		return (apiHitsData.hits || []).filter((h) => {
			if (hitMethod !== "ALL" && h.method !== hitMethod) return false;
			if (!q) return true;
			return `${h.path || ""} ${h.query || ""} ${h.employeeId || ""} ${h.clientIp || ""} ${h.status || ""}`.toLowerCase().includes(q);
		});
	}, [
		apiHitsData.hits,
		hitSearch,
		hitMethod
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
		className: "ui-kit-page",
		sx: {
			display: "grid",
			gap: 2
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					px: 3,
					py: 2.4,
					borderRadius: 3,
					color: "#fff",
					background: "linear-gradient(105deg,#081D52,#0675D8)"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					justifyContent: "space-between",
					alignItems: "center",
					gap: 2,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 24,
							fontWeight: 950
						},
						children: "Portal Audit Trail & Live API Monitor"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							fontSize: 12,
							opacity: .9
						},
						children: "User-wise approvals, data changes, active server status, and real-time API hits in one place."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { size: 30 })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				sx: { px: 2 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
					value: tab,
					onChange: (_, v) => setTab(v),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { size: 16 }),
						iconPosition: "start",
						label: "Audit Events",
						sx: {
							fontWeight: 900,
							textTransform: "none"
						}
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 16 }),
						iconPosition: "start",
						label: `Live API Hits & Server (${apiHitsData.hits?.length || 0})`,
						sx: {
							fontWeight: 900,
							textTransform: "none"
						}
					})]
				})
			}),
			tab === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
					sx: { p: 1.5 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: {
							xs: "column",
							md: "row"
						},
						spacing: 1,
						alignItems: { md: "center" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
								select: true,
								size: "small",
								label: "Section",
								value: filters.section,
								onChange: (e) => setFilters((old) => ({
									...old,
									section: e.target.value
								})),
								sx: { minWidth: 190 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "",
									children: "All sections"
								}), (data.sections || []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: item,
									children: item
								}, item))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TextField, {
								select: true,
								size: "small",
								label: "User",
								value: filters.actorId,
								onChange: (e) => setFilters((old) => ({
									...old,
									actorId: e.target.value
								})),
								sx: { minWidth: 210 },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: "",
									children: "All users"
								}), (data.actors || []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuItem, {
									value: item.employeeId,
									children: [
										item.name,
										" · ",
										item.employeeId
									]
								}, item.employeeId))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								type: "date",
								label: "From",
								value: filters.startDate,
								onChange: (e) => setFilters((old) => ({
									...old,
									startDate: e.target.value
								})),
								InputLabelProps: { shrink: true }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								type: "date",
								label: "To",
								value: filters.endDate,
								onChange: (e) => setFilters((old) => ({
									...old,
									endDate: e.target.value
								})),
								InputLabelProps: { shrink: true }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 15 }),
								onClick: load,
								disabled: loading,
								children: loading ? "Loading…" : "Load audit trail"
							})
						]
					})
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
					severity: "error",
					children: error
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					sx: { overflow: "hidden" },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							p: 1.5,
							borderBottom: "1px solid #E2E8F0"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: { fontWeight: 950 },
							children: [data.items?.length || 0, " audit events"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							overflow: "auto",
							maxHeight: "68vh"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "table theme-table mb-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Time" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Section" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "User" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Action" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Details" })
							] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [(data.items || []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: { whiteSpace: "nowrap" },
									children: formatTime(item.createdOn)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: item.section,
									sx: { fontWeight: 800 }
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.actorName }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										color: "#64748B",
										fontSize: 11
									},
									children: item.actorId
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: item.action }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "small",
									variant: "text",
									onClick: () => setExpanded(expanded === item.id ? "" : item.id),
									children: expanded === item.id ? "Hide" : "View"
								}), expanded === item.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
									style: {
										margin: "8px 0 0",
										maxWidth: 460,
										whiteSpace: "pre-wrap",
										fontSize: 11,
										color: "#334155"
									},
									children: JSON.stringify({
										changes: item.changes,
										query: item.query
									}, null, 2)
								})] })
							] }, item.id)), !hasItems && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: "5",
								style: {
									textAlign: "center",
									padding: 40,
									color: "#64748B"
								},
								children: "No audit events match the selected filters."
							}) })] })]
						})
					})]
				})
			] }),
			tab === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				apiHitsData.server && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
					sx: {
						p: 2,
						border: "1px solid #BFDBFE",
						bgcolor: "#F0F9FF"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: {
							xs: "column",
							md: "row"
						},
						justifyContent: "space-between",
						alignItems: { md: "center" },
						gap: 1.5,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
							direction: "row",
							spacing: 1.5,
							alignItems: "center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Server, {
								size: 22,
								color: "#0369A1"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									fontWeight: 950,
									color: "#0C4A6E",
									fontSize: 15
								},
								children: ["Operating Server: ", apiHitsData.server.mode]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									fontSize: 12,
									color: "#0369A1"
								},
								children: [
									"Entry URL: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: window.location.origin }),
									" · Backend PID: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: apiHitsData.server.backendPid }),
									" · Started: ",
									apiHitsData.server.startedAt,
									" · Uptime: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatUptime(apiHitsData.server.uptimeSeconds) })
								]
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							label: "ACTIVE",
							color: "success",
							size: "small",
							sx: { fontWeight: 900 }
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
					sx: { p: 1.5 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: {
							xs: "column",
							md: "row"
						},
						spacing: 1,
						alignItems: { md: "center" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								size: "small",
								label: "Search API path, query, employee ID or status",
								value: hitSearch,
								onChange: (e) => setHitSearch(e.target.value),
								sx: {
									minWidth: 280,
									flex: 1
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								select: true,
								size: "small",
								label: "Method",
								value: hitMethod,
								onChange: (e) => setHitMethod(e.target.value),
								sx: { minWidth: 130 },
								children: [
									"ALL",
									"GET",
									"POST",
									"PUT",
									"DELETE",
									"PATCH"
								].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
									value: m,
									children: m
								}, m))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControlLabel, {
								control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									checked: autoRefresh,
									onChange: (e) => setAutoRefresh(e.target.checked)
								}),
								label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
									sx: {
										fontSize: 13,
										fontWeight: 800
									},
									children: "Auto-refresh (4s)"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 15 }),
								onClick: loadApiHits,
								disabled: hitsLoading,
								children: hitsLoading ? "Refreshing…" : "Refresh"
							})
						]
					})
				}),
				hitsError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
					severity: "error",
					children: hitsError
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
					sx: { overflow: "hidden" },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							p: 1.5,
							borderBottom: "1px solid #E2E8F0"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: { fontWeight: 950 },
							children: [filteredHits.length, " recent API hit(s)"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
						sx: {
							overflow: "auto",
							maxHeight: "65vh"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "table theme-table mb-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Time" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Method" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "API Endpoint" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Time (ms)" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "User / IP" })
							] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [filteredHits.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									style: {
										whiteSpace: "nowrap",
										fontSize: 12
									},
									children: h.timestamp
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: h.method,
									color: h.method === "GET" ? "info" : h.method === "DELETE" ? "error" : "warning",
									sx: { fontWeight: 900 }
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									style: {
										fontFamily: "monospace",
										fontSize: 12,
										wordBreak: "break-all"
									},
									children: [h.path, h.query ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										style: { color: "#64748B" },
										children: ["?", h.query]
									}) : ""]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: h.status,
									color: h.status < 400 ? "success" : "error",
									variant: "outlined",
									sx: { fontWeight: 900 }
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									style: {
										whiteSpace: "nowrap",
										fontSize: 12
									},
									children: [h.durationMs, " ms"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									style: { fontSize: 12 },
									children: [h.employeeId || "-", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											color: "#64748B",
											fontSize: 11
										},
										children: h.clientIp
									})]
								})
							] }, `${h.timestamp}-${i}`)), !filteredHits.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: "6",
								style: {
									textAlign: "center",
									padding: 40,
									color: "#64748B"
								},
								children: "No API hits match the filter."
							}) })] })]
						})
					})]
				})
			] })
		]
	}) });
}
export { AuditTrail as default };
