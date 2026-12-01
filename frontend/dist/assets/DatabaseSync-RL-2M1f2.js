import { I as createLucideIcon, Jn as __toESM, Jt as Paper, Nt as Chip, Q as Select, St as Box, T as Database, Un as require_react, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, _t as Checkbox, b as LockKeyhole, dt as FormControl, g as RefreshCw, m as Search, n as AppShell, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as Autocomplete } from "./Autocomplete-C4iiUB99.js";
import { t as InputAdornment } from "./InputAdornment-C_MsrviZ.js";
import { t as MenuItem } from "./MenuItem-BQ7RZ8HK.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as TableContainer } from "./TableContainer-CGXtb2DT.js";
import { t as CheckCheck } from "./check-check-Px9BIpwi.js";
import { t as ArrowLeftRight } from "./arrow-left-right-CZylQkFv.js";
import { t as UploadCloud } from "./upload-cloud-CB4gc9n2.js";
import { t as PlantMappingGrid } from "./PlantMappingGrid-C4lFQ2lZ.js";
import { t as API } from "./api-vfkz3Qb2.js";
import { t as showModernPopup } from "./ModernPopup-C1b4n4UB.js";
// node_modules/lucide-react/dist/esm/icons/server-cog.js
/**
* lucide-react v0.284.0 - ISC
*/
var ServerCog = createLucideIcon("ServerCog", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "3",
		key: "1v7zrd"
	}],
	["path", {
		d: "M4.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5",
		key: "tn8das"
	}],
	["path", {
		d: "M4.5 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-.5",
		key: "1g2pve"
	}],
	["path", {
		d: "M6 6h.01",
		key: "1utrut"
	}],
	["path", {
		d: "M6 18h.01",
		key: "uhywen"
	}],
	["path", {
		d: "m15.7 13.4-.9-.3",
		key: "1jwmzr"
	}],
	["path", {
		d: "m9.2 10.9-.9-.3",
		key: "qapnim"
	}],
	["path", {
		d: "m10.6 15.7.3-.9",
		key: "quwk0k"
	}],
	["path", {
		d: "m13.6 15.7-.4-1",
		key: "cb9xp7"
	}],
	["path", {
		d: "m10.8 9.3-.4-1",
		key: "1uaiz5"
	}],
	["path", {
		d: "m8.3 13.6 1-.4",
		key: "s6srou"
	}],
	["path", {
		d: "m14.7 10.8 1-.4",
		key: "4d31cq"
	}],
	["path", {
		d: "m13.4 8.3-.3.9",
		key: "1bm987"
	}]
]);
// src/pages/DatabaseSync.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var STATUS_STYLE = {
	MATCHED: {
		color: "#047857",
		bgcolor: "#DCFCE7",
		label: "Matched"
	},
	REVIEW: {
		color: "#B45309",
		bgcolor: "#FEF3C7",
		label: "Review"
	},
	UNMATCHED: {
		color: "#B91C1C",
		bgcolor: "#FEE2E2",
		label: "Unmatched"
	},
	RTG_ONLY: {
		color: "#1D4ED8",
		bgcolor: "#DBEAFE",
		label: "RTG only"
	}
};
var formatNumber = (value) => value === null || value === void 0 || value === "" ? "—" : Number(value).toLocaleString("en-IN", { maximumFractionDigits: 2 });
function SummaryCard({ label, value, color = "#0057B7" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			minWidth: 135,
			px: 1.6,
			py: 1.15,
			border: "1px solid #D9E7F7",
			borderRadius: 2.5,
			bgcolor: "#fff"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
			sx: {
				color: "#64748B",
				fontSize: 10.5,
				fontWeight: 800,
				textTransform: "uppercase"
			},
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
			sx: {
				mt: .15,
				color,
				fontSize: 21,
				lineHeight: 1.1,
				fontWeight: 900
			},
			children: value || 0
		})]
	});
}
function DatabaseSync() {
	const [rows, setRows] = (0, import_react.useState)([]);
	const [rtgMaster, setRtgMaster] = (0, import_react.useState)([]);
	const [summary, setSummary] = (0, import_react.useState)({});
	const [selected, setSelected] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [choices, setChoices] = (0, import_react.useState)({});
	const [createFlags, setCreateFlags] = (0, import_react.useState)({});
	const [search, setSearch] = (0, import_react.useState)("");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("ALL");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [committing, setCommitting] = (0, import_react.useState)(false);
	const [updatingRtg, setUpdatingRtg] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [mapData, setMapData] = (0, import_react.useState)([]);
	const [mapSearch, setMapSearch] = (0, import_react.useState)("");
	const [mapLoading, setMapLoading] = (0, import_react.useState)(false);
	const applyReview = (response) => {
		if (!response?.success) throw new Error(response?.message || "Unable to prepare the comparison.");
		const nextRows = response.rows || [];
		setRows(nextRows);
		setRtgMaster(response.rtg_master || []);
		setSummary(response.summary || {});
		setChoices(Object.fromEntries(nextRows.map((row) => [row.review_id, row.selected_rtg_plant_id || ""])));
		setCreateFlags({});
		setSelected(/* @__PURE__ */ new Set());
	};
	const loadReview = async () => {
		try {
			setLoading(true);
			setError("");
			applyReview(await API.getDatabaseSyncReview());
		} catch (err) {
			setError(err.response?.data?.detail || err.message || "Unable to load staged comparison.");
		} finally {
			setLoading(false);
		}
	};
	const refreshReview = async () => {
		try {
			setLoading(true);
			setError("");
			const response = await API.refreshDatabaseSyncReview();
			applyReview(response);
			showModernPopup({
				type: "success",
				title: "Staging refreshed",
				subtitle: "Reporting data compared with RTG master",
				description: `${response.summary?.reporting_units || 0} units and ${response.summary?.rtg_master_records || 0} RTG plants are ready for review.`
			});
		} catch (err) {
			const message = err.response?.data?.detail || err.message || "Unable to fetch source APIs.";
			setError(message);
			showModernPopup({
				type: "error",
				title: "API loading failed",
				subtitle: "Staging was not changed",
				description: message
			});
		} finally {
			setLoading(false);
		}
	};
	const loadMapData = async () => {
		try {
			setMapLoading(true);
			const response = await API.fetchMapTable();
			setMapData(response?.data || []);
		} finally {
			setMapLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadReview();
		loadMapData();
	}, []);
	const rtgById = (0, import_react.useMemo)(() => Object.fromEntries(rtgMaster.map((row) => [row.plant_id, row])), [rtgMaster]);
	const filteredRows = (0, import_react.useMemo)(() => {
		const query = search.trim().toLowerCase();
		return rows.filter((row) => {
			if (statusFilter !== "ALL" && row.status !== statusFilter) return false;
			if (!query) return true;
			return [
				row.reporting_plant_name,
				row.reporting_stage_name,
				row.reporting_stage_id,
				row.rtg_plant_name,
				choices[row.review_id],
				row.reporting_state_name,
				row.rtg_state_name
			].some((value) => String(value || "").toLowerCase().includes(query));
		});
	}, [
		rows,
		choices,
		search,
		statusFilter
	]);
	const toggle = (reviewId) => {
		setSelected((current) => {
			const next = new Set(current);
			if (next.has(reviewId)) next.delete(reviewId);
			else next.add(reviewId);
			return next;
		});
	};
	const selectSuggested = () => {
		setSelected(new Set(filteredRows.filter((row) => row.reporting_stage_id && (choices[row.review_id] || createFlags[row.review_id])).map((row) => row.review_id)));
	};
	const selectAllVisible = (checked) => {
		setSelected((current) => {
			const next = new Set(current);
			filteredRows.forEach((row) => {
				if (!choices[row.review_id] && !createFlags[row.review_id]) return;
				if (checked) next.add(row.review_id);
				else next.delete(row.review_id);
			});
			return next;
		});
	};
	const commitSelected = async () => {
		const payload = rows.filter((row) => selected.has(row.review_id)).map((row) => ({
			review_id: row.review_id,
			selected_rtg_plant_id: choices[row.review_id] || "",
			create_in_rtg: Boolean(createFlags[row.review_id])
		}));
		if (!payload.length) {
			showModernPopup({
				type: "info",
				title: "Nothing selected",
				subtitle: "Select reviewed mappings to accept"
			});
			return;
		}
		try {
			setCommitting(true);
			const response = await API.commitDatabaseSyncReview(payload);
			if (response.errors?.length) throw new Error(response.errors.join("\n"));
			showModernPopup({
				type: "success",
				title: "Mappings accepted",
				subtitle: `${response.committed_mappings || 0} plant mappings committed`,
				description: `${response.committed_units || 0} staged unit records were applied using RTG master plant IDs.${response.created_rtg_plants ? ` ${response.created_rtg_plants} new RTG plant was created and verified.` : ""}`
			});
			await Promise.all([loadReview(), loadMapData()]);
		} catch (err) {
			showModernPopup({
				type: "error",
				title: "Commit failed",
				subtitle: "No further rows were accepted",
				description: err.message
			});
		} finally {
			setCommitting(false);
		}
	};
	const updateRtgStatic = async (row) => {
		try {
			setUpdatingRtg(row.review_id);
			const response = await API.updateDatabaseSyncRtgStatic([{ review_id: row.review_id }]);
			if (response.errors?.length) throw new Error(response.errors.join("\n"));
			showModernPopup({
				type: "success",
				title: "RTG static data updated",
				subtitle: `${row.rtg_plant_name || row.selected_rtg_plant_id} verified from RTG master`,
				description: `Installed capacity and reporting-authoritative static fields were updated for ${response.updated_rtg_plants || 0} RTG plant.`
			});
			await loadReview();
		} catch (err) {
			showModernPopup({
				type: "error",
				title: "RTG update failed",
				subtitle: "The local locked mapping was not changed",
				description: err.response?.data?.detail || err.message
			});
		} finally {
			setUpdatingRtg("");
		}
	};
	const saveMapTable = async (dirtyRows) => {
		try {
			setMapLoading(true);
			const response = await API.saveMapTable(dirtyRows);
			if (!response?.success) throw new Error(response?.message || "Unable to save mapping fields.");
			showModernPopup({
				type: "success",
				title: "Mapping fields saved",
				subtitle: `${response.updated || 0} rows updated`
			});
			await loadMapData();
		} catch (err) {
			showModernPopup({
				type: "error",
				title: "Save failed",
				subtitle: err.message
			});
		} finally {
			setMapLoading(false);
		}
	};
	const visibleSelectedCount = filteredRows.filter((row) => selected.has(row.review_id)).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				borderRadius: 3,
				px: {
					xs: 2,
					md: 3
				},
				py: 2.2,
				color: "#fff",
				background: "linear-gradient(105deg, #08103A 0%, #0057B7 62%, #0F86D7 100%)",
				display: "flex",
				justifyContent: "space-between",
				alignItems: {
					xs: "flex-start",
					md: "center"
				},
				flexDirection: {
					xs: "column",
					md: "row"
				},
				gap: 2
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServerCog, { size: 13 }),
					label: "MASTER DATA",
					size: "small",
					sx: {
						mb: .7,
						color: "#fff",
						bgcolor: "rgba(255,255,255,.12)",
						fontWeight: 800,
						"& .MuiChip-icon": { color: "#fff" }
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						fontSize: {
							xs: 23,
							md: 28
						},
						lineHeight: 1.1,
						fontWeight: 900
					},
					children: "RTG Data Sync Portal"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: .5,
						color: "rgba(255,255,255,.82)",
						fontSize: 12.5
					},
					children: "Master Database Sync & Mapping — stage, compare, review, then accept."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: 1,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outlined",
					startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 16 }),
					onClick: loadReview,
					disabled: loading,
					sx: {
						color: "#fff",
						borderColor: "rgba(255,255,255,.55)",
						fontWeight: 800
					},
					children: "Reload review"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "contained",
					startIcon: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
						size: 15,
						color: "inherit"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { size: 16 }),
					onClick: refreshReview,
					disabled: loading,
					sx: {
						bgcolor: "#fff",
						color: "#0057B7",
						fontWeight: 900
					},
					children: "Fetch APIs into staging"
				})]
			})]
		}),
		error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
			severity: "error",
			sx: { borderRadius: 2 },
			children: error
		}),
		!summary.generator_push_configured && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
			severity: "warning",
			sx: { borderRadius: 2 },
			children: [
				"Existing RTG mappings can be accepted. To create reporting-only plants in RTG, configure ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "rtg_generator_push_url" }),
				" in the protected RTG pipeline configuration."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
			elevation: 0,
			sx: {
				p: 1.5,
				border: "1px solid #D9E7F7",
				borderRadius: 3
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: {
					xs: "column",
					lg: "row"
				},
				spacing: 1.2,
				alignItems: {
					xs: "stretch",
					lg: "center"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						sx: {
							overflowX: "auto",
							pb: .25
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryCard, {
								label: "Reporting units",
								value: summary.reporting_units
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryCard, {
								label: "RTG master",
								value: summary.rtg_master_records
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryCard, {
								label: "Matched",
								value: summary.matched,
								color: "#047857"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryCard, {
								label: "Needs review",
								value: summary.review,
								color: "#B45309"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryCard, {
								label: "Unmatched",
								value: summary.unmatched,
								color: "#B91C1C"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryCard, {
								label: "RTG only",
								value: summary.rtg_only,
								color: "#1D4ED8"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { sx: { flex: 1 } }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outlined",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeftRight, { size: 15 }),
							onClick: selectSuggested,
							disabled: !rows.length,
							sx: { fontWeight: 800 },
							children: "Select suggested"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "contained",
							startIcon: committing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
								size: 14,
								color: "inherit"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { size: 15 }),
							onClick: commitSelected,
							disabled: !selected.size || committing,
							sx: {
								bgcolor: "#006845",
								fontWeight: 900
							},
							children: [
								"Accept selected (",
								selected.size,
								")"
							]
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
			elevation: 0,
			sx: {
				border: "1px solid #D9E7F7",
				borderRadius: 3,
				overflow: "hidden"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					px: 1.5,
					py: 1.1,
					display: "flex",
					gap: 1,
					alignItems: "center",
					flexWrap: "wrap",
					bgcolor: "#F8FAFC",
					borderBottom: "1px solid #E2E8F0"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						size: "small",
						value: search,
						onChange: (event) => setSearch(event.target.value),
						placeholder: "Search reporting or RTG plant…",
						InputProps: { startAdornment: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputAdornment, {
							position: "start",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 14 })
						}) },
						sx: {
							width: 310,
							"& .MuiOutlinedInput-root": {
								height: 36,
								bgcolor: "#fff"
							}
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormControl, {
						size: "small",
						sx: { minWidth: 150 },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: statusFilter,
							onChange: (event) => setStatusFilter(event.target.value),
							sx: {
								height: 36,
								bgcolor: "#fff"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value: "ALL",
								children: "All statuses"
							}), Object.entries(STATUS_STYLE).map(([value, style]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
								value,
								children: style.label
							}, value))]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
						sx: {
							color: "#64748B",
							fontSize: 11.5,
							fontWeight: 700
						},
						children: [
							filteredRows.length,
							" rows · ",
							visibleSelectedCount,
							" selected in view"
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
				sx: { maxHeight: "52vh" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					stickyHeader: true,
					size: "small",
					sx: {
						minWidth: 1450,
						"& .MuiTableCell-root": {
							borderRight: "1px solid #E2E8F0",
							py: .55
						}
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						padding: "checkbox",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							checked: filteredRows.length > 0 && filteredRows.every((row) => !choices[row.review_id] && !createFlags[row.review_id] || selected.has(row.review_id)),
							indeterminate: visibleSelectedCount > 0 && visibleSelectedCount < filteredRows.filter((row) => choices[row.review_id] || createFlags[row.review_id]).length,
							onChange: (event) => selectAllVisible(event.target.checked)
						})
					}), [
						"Status",
						"Reporting plant / stage",
						"Reporting details",
						"RTG master mapping",
						"RTG details",
						"Method",
						"Confidence",
						"Review"
					].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						sx: {
							bgcolor: "#08103A",
							color: "#fff",
							fontWeight: 900,
							whiteSpace: "nowrap"
						},
						children: label
					}, label))] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [filteredRows.map((row) => {
						const status = STATUS_STYLE[row.status] || STATUS_STYLE.REVIEW;
						const choice = choices[row.review_id] || "";
						const createInRtg = Boolean(createFlags[row.review_id]);
						const selectedRtg = rtgById[choice] || (choice ? {
							plant_id: choice,
							plant_name: row.rtg_plant_name,
							installed_capacity: row.rtg_capacity_mw,
							state_name: row.rtg_state_name,
							owner_name: row.rtg_owner_name
						} : {});
						const reportingCapacity = Number(row.reporting_capacity_mw);
						const rtgCapacity = Number(selectedRtg.installed_capacity);
						const capacityMismatch = Number.isFinite(reportingCapacity) && Number.isFinite(rtgCapacity) && Math.abs(reportingCapacity - rtgCapacity) > .01;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							hover: true,
							sx: { bgcolor: row.review_status === "ACCEPTED" ? "#F0FDF4" : "#fff" },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									padding: "checkbox",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										checked: selected.has(row.review_id),
										disabled: !choice && !createInRtg,
										onChange: () => toggle(row.review_id)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: status.label,
									sx: {
										color: status.color,
										bgcolor: status.bgcolor,
										fontWeight: 900
									}
								}), row.review_status === "ACCEPTED" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									size: "small",
									label: "Accepted",
									sx: {
										ml: .5,
										color: "#047857",
										bgcolor: "#DCFCE7",
										fontWeight: 800
									}
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
									sx: { minWidth: 230 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											fontSize: 12,
											color: "#0F172A",
											fontWeight: 900
										},
										children: row.reporting_plant_name || "—"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											fontSize: 10.5,
											color: "#64748B"
										},
										children: [
											"Stage ",
											row.reporting_stage_name || "—",
											" · ID ",
											row.reporting_stage_id || "—",
											" · ",
											row.unit_count || 0,
											" units"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
									sx: {
										minWidth: 190,
										fontSize: 11
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [formatNumber(row.reporting_capacity_mw), " MW"] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										row.reporting_state_name || "—",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										row.reporting_owner_name || "—"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
									sx: { minWidth: 330 },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Autocomplete, {
											size: "small",
											options: rtgMaster,
											value: choice ? selectedRtg : null,
											disabled: Boolean(row.mapping_locked),
											disableClearable: Boolean(row.mapping_locked),
											isOptionEqualToValue: (option, value) => option.plant_id === value.plant_id,
											getOptionLabel: (plant) => `${plant.plant_id || ""} — ${plant.plant_name || ""} (${formatNumber(plant.installed_capacity)} MW)`,
											onChange: (_, plant) => {
												const plantId = plant?.plant_id || "";
												setChoices((current) => ({
													...current,
													[row.review_id]: plantId
												}));
												setCreateFlags((current) => ({
													...current,
													[row.review_id]: false
												}));
												if (plantId) setSelected((current) => new Set(current).add(row.review_id));
											},
											renderInput: (params) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												...params,
												placeholder: "Search RTG ID or plant name",
												sx: { "& .MuiOutlinedInput-root": {
													minHeight: 36,
													bgcolor: choice ? "#fff" : "#FFF7ED",
													fontSize: 11.5
												} }
											})
										}),
										!row.mapping_locked && row.reporting_stage_id && !choice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "small",
											variant: createInRtg ? "contained" : "outlined",
											color: createInRtg ? "success" : "primary",
											startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UploadCloud, { size: 13 }),
											disabled: !summary.generator_push_configured,
											onClick: () => {
												setCreateFlags((current) => ({
													...current,
													[row.review_id]: !createInRtg
												}));
												setSelected((current) => {
													const next = new Set(current);
													if (!createInRtg) next.add(row.review_id);
													else next.delete(row.review_id);
													return next;
												});
											},
											sx: {
												mt: .55,
												fontSize: 10.5,
												fontWeight: 850
											},
											children: createInRtg ? "New RTG plant selected" : "Create as new RTG plant"
										}),
										row.mapping_locked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
											direction: "row",
											spacing: .4,
											alignItems: "center",
											sx: {
												mt: .4,
												color: "#047857"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { size: 11 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
												sx: {
													fontSize: 9.5,
													fontWeight: 800
												},
												children: "Saved reference — RTG ID is locked"
											})]
										}),
										row.candidates?.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
											sx: {
												mt: .35,
												color: "#64748B",
												fontSize: 9.5
											},
											children: ["Suggested alternatives: ", row.candidates.slice(0, 3).map((candidate) => `${candidate.plant_name} ${candidate.score}%`).join(" · ")]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
									sx: {
										minWidth: 190,
										fontSize: 11
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [formatNumber(selectedRtg.installed_capacity), " MW"] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										selectedRtg.state_name || "—",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										selectedRtg.owner_name || "—"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
									sx: {
										fontSize: 10.5,
										color: "#475569"
									},
									children: [String(row.match_method || "").replaceAll("_", " "), row.current_rtg_plant_id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
										sx: {
											mt: .25,
											color: row.current_mapping_score >= 70 ? "#64748B" : "#B91C1C",
											fontSize: 9.5,
											fontWeight: 700
										},
										children: [
											"Previous: ",
											row.current_rtg_plant_id,
											" (",
											formatNumber(row.current_mapping_score),
											"%)"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
									sx: {
										color: row.confidence >= 85 ? "#047857" : row.confidence >= 65 ? "#B45309" : "#B91C1C",
										fontWeight: 900
									},
									children: [formatNumber(row.confidence), "%"]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: { minWidth: 145 },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
										spacing: .55,
										alignItems: "flex-start",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: selected.has(row.review_id) ? "contained" : "outlined",
												disabled: !choice && !createInRtg,
												onClick: () => toggle(row.review_id),
												sx: {
													minWidth: 78,
													fontWeight: 800
												},
												children: selected.has(row.review_id) ? "Selected" : "Accept"
											}),
											row.mapping_locked && capacityMismatch && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "small",
												variant: "contained",
												color: "warning",
												startIcon: updatingRtg === row.review_id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
													size: 12,
													color: "inherit"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 13 }),
												disabled: updatingRtg === row.review_id || !summary.generator_push_configured,
												onClick: () => updateRtgStatic(row),
												sx: {
													whiteSpace: "nowrap",
													fontSize: 10,
													fontWeight: 900
												},
												children: "Update RTG data"
											}),
											row.mapping_locked && capacityMismatch && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
												sx: {
													color: "#B45309",
													fontSize: 9.5,
													fontWeight: 800
												},
												children: [
													formatNumber(rtgCapacity),
													" → ",
													formatNumber(reportingCapacity),
													" MW"
												]
											})
										]
									})
								})
							]
						}, row.review_id);
					}), !filteredRows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						colSpan: 9,
						align: "center",
						sx: {
							py: 7,
							color: "#64748B"
						},
						children: loading ? "Loading comparison…" : "Fetch the APIs into staging to prepare the comparison."
					}) })] })]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
			elevation: 0,
			sx: {
				p: 1.5,
				border: "1px solid #D9E7F7",
				borderRadius: 3
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: {
					xs: "column",
					md: "row"
				},
				justifyContent: "space-between",
				spacing: 1,
				sx: { mb: 1 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						color: "#08103A",
						fontSize: 17,
						fontWeight: 900
					},
					children: "Operational Mapping Fields"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						color: "#64748B",
						fontSize: 11.5
					},
					children: "After accepting the RTG identity, maintain WBES, SCADA, CRMS and source selections here."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					size: "small",
					value: mapSearch,
					onChange: (event) => setMapSearch(event.target.value),
					placeholder: "Search accepted mappings…",
					InputProps: { startAdornment: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputAdornment, {
						position: "start",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 14 })
					}) },
					sx: {
						width: 290,
						"& .MuiOutlinedInput-root": { height: 36 }
					}
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlantMappingGrid, {
				data: mapData,
				loading: mapLoading,
				onSave: saveMapTable,
				maxHeight: "45vh",
				searchText: mapSearch
			})]
		})
	] });
}
export { DatabaseSync as default };
