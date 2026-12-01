import { I as createLucideIcon, Jn as __toESM, Jt as Paper, Nt as Chip, St as Box, T as Database, Un as require_react, Vt as Alert, Wt as CircularProgress, X as TextField, Z as Stack, g as RefreshCw, m as Search, n as AppShell, y as Mail, yt as Button, zn as require_jsx_runtime, zt as Typography } from "./index-Deu2YKSe.js";
import { t as InputAdornment } from "./InputAdornment-C_MsrviZ.js";
import { n as Tab, t as Tabs } from "./Tabs-8KoQEttD.js";
import { i as TableBody, n as TableHead, o as Table, r as TableCell, t as TableRow } from "./TableRow-pcThRHno.js";
import { t as TableContainer } from "./TableContainer-CGXtb2DT.js";
import { t as Download } from "./download-Do9QLVWB.js";
import { t as Copy } from "./copy-W7Ke-NNm.js";
import { t as RotateCcw } from "./rotate-ccw-Dr-Wxo02.js";
import { t as Save } from "./save-MLaMCxoA.js";
import { t as API } from "./api-vfkz3Qb2.js";
// node_modules/lucide-react/dist/esm/icons/droplets.js
/**
* lucide-react v0.284.0 - ISC
*/
var Droplets = createLucideIcon("Droplets", [["path", {
	d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
	key: "1ptgy4"
}], ["path", {
	d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
	key: "1sl1rz"
}]]);
// node_modules/lucide-react/dist/esm/icons/factory.js
/**
* lucide-react v0.284.0 - ISC
*/
var Factory = createLucideIcon("Factory", [
	["path", {
		d: "M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
		key: "159hny"
	}],
	["path", {
		d: "M17 18h1",
		key: "uldtlt"
	}],
	["path", {
		d: "M12 18h1",
		key: "s9uhes"
	}],
	["path", {
		d: "M7 18h1",
		key: "1neino"
	}]
]);
// src/pages/PlantDeviationMOP.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var formatCapacity = (value) => value === null || value === void 0 ? "—" : Number(value).toLocaleString("en-IN", { maximumFractionDigits: 2 });
var localDate = () => {
	const value = /* @__PURE__ */ new Date();
	value.setDate(value.getDate() - 1);
	value.setMinutes(value.getMinutes() - value.getTimezoneOffset());
	return value.toISOString().slice(0, 10);
};
var EDITABLE_FIELDS = [
	"running_capacity_mw",
	"max_generation_1900_2400_mw",
	"max_generation_1900_2400_time",
	"generation_max_min_1900_2400",
	"reason_for_not_attaining_full_generation"
];
var rowDraft = (row) => ({
	running_capacity_mw: row.capacity_on_bar_mw ?? "",
	max_generation_1900_2400_mw: row.max_generation_1900_2400_mw ?? "",
	max_generation_1900_2400_time: row.max_generation_1900_2400_time || "",
	generation_max_min_1900_2400: row.generation_max_min_1900_2400 || "",
	reason_for_not_attaining_full_generation: row.reason_for_not_attaining_full_generation || ""
});
function StaticPlantTable({ title, subtitle, icon, rows, tone, onSaveEdits }) {
	const [drafts, setDrafts] = (0, import_react.useState)(() => Object.fromEntries(rows.map((row) => [row.plant_id, rowDraft(row)])));
	const [dirtyIds, setDirtyIds] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [savedIds, setSavedIds] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [search, setSearch] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const revertEdits = () => {
		setDrafts(Object.fromEntries(rows.map((row) => [row.plant_id, rowDraft(row)])));
		setDirtyIds(/* @__PURE__ */ new Set());
		setSavedIds(/* @__PURE__ */ new Set());
	};
	const updateCell = (plantId, field, value) => {
		setDrafts((current) => ({
			...current,
			[plantId]: {
				...current[plantId] || {},
				[field]: value
			}
		}));
		setDirtyIds((current) => new Set(current).add(plantId));
		setSavedIds((current) => {
			const next = new Set(current);
			next.delete(plantId);
			return next;
		});
	};
	const visibleRows = (0, import_react.useMemo)(() => {
		if (!search.trim()) return rows;
		const query = search.trim().toLowerCase();
		return rows.filter((row) => [
			row.plant_name,
			row.plant_id,
			row.section,
			row.owner_name,
			row.state_name
		].some((value) => String(value || "").toLowerCase().includes(query)));
	}, [rows, search]);
	const pasteSeries = (event, startRow, startField) => {
		const text = event.clipboardData?.getData("text/plain");
		if (!text || !text.includes("	") && !text.includes("\n") && !text.includes("\r")) return;
		event.preventDefault();
		const matrix = text.replace(/\r/g, "").split("\n").filter((line, index, lines) => line.length || index < lines.length - 1).map((line) => line.split("	"));
		const pastedIds = matrix.map((_, rowOffset) => visibleRows[startRow + rowOffset]?.plant_id).filter(Boolean);
		setDrafts((current) => {
			const next = { ...current };
			matrix.forEach((values, rowOffset) => {
				const targetRow = visibleRows[startRow + rowOffset];
				if (!targetRow) return;
				const targetDraft = { ...next[targetRow.plant_id] || rowDraft(targetRow) };
				values.forEach((value, columnOffset) => {
					const field = EDITABLE_FIELDS[startField + columnOffset];
					if (field) targetDraft[field] = value.trim();
				});
				next[targetRow.plant_id] = targetDraft;
			});
			return next;
		});
		setDirtyIds((current) => {
			const next = new Set(current);
			pastedIds.forEach((plantId) => next.add(plantId));
			return next;
		});
	};
	const saveAll = async () => {
		if (!dirtyIds.size) return;
		setSaving(true);
		try {
			const saved = new Set(dirtyIds);
			await onSaveEdits(rows, drafts, saved);
			setSavedIds(saved);
			setDirtyIds(/* @__PURE__ */ new Set());
		} finally {
			setSaving(false);
		}
	};
	const copyEditableData = async () => {
		const text = visibleRows.map((row) => {
			const values = drafts[row.plant_id] || rowDraft(row);
			return EDITABLE_FIELDS.map((field) => values[field] ?? "").join("	");
		}).join("\n");
		if (navigator.clipboard?.writeText) {
			await navigator.clipboard.writeText(text);
			return;
		}
		const textarea = document.createElement("textarea");
		textarea.value = text;
		textarea.style.position = "fixed";
		textarea.style.opacity = "0";
		document.body.appendChild(textarea);
		textarea.select();
		document.execCommand("copy");
		textarea.remove();
	};
	const editField = (row, rowIndex, field, extra = {}) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
		size: "small",
		variant: "standard",
		fullWidth: true,
		value: drafts[row.plant_id]?.[field] ?? rowDraft(row)[field] ?? "",
		onChange: (event) => updateCell(row.plant_id, field, event.target.value),
		onPaste: (event) => pasteSeries(event, rowIndex, EDITABLE_FIELDS.indexOf(field)),
		...extra,
		InputProps: { disableUnderline: true },
		sx: {
			minWidth: extra.type === "time" ? 88 : 105,
			bgcolor: dirtyIds.has(row.plant_id) ? "rgba(245,158,11,.08)" : "transparent",
			"& .MuiInputBase-root": { m: 0 },
			"& .MuiInputBase-input": {
				px: .65,
				py: .3,
				fontSize: 11.5,
				fontWeight: 700,
				border: "1px solid transparent",
				borderRadius: "3px"
			},
			"& .MuiInputBase-input:focus": {
				bgcolor: "#EFF6FF",
				borderColor: "#3B82F6"
			},
			...extra.sx
		}
	});
	const groupedRows = (0, import_react.useMemo)(() => {
		const groups = [];
		visibleRows.forEach((row) => {
			let group = groups.at(-1);
			if (!group || group.section !== row.section) {
				group = {
					section: row.section,
					category: row.category,
					rows: []
				};
				groups.push(group);
			}
			group.rows.push(row);
		});
		return groups;
	}, [visibleRows]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
		elevation: 0,
		sx: {
			minWidth: 0,
			border: "1px solid #CFE0F6",
			borderRadius: 3,
			overflow: "hidden",
			bgcolor: "#fff"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					px: 2,
					py: 1.5,
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: 1,
					bgcolor: tone,
					borderBottom: "1px solid #CFE0F6"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: 1.2,
					alignItems: "center",
					children: [icon, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							color: "#08103A",
							fontSize: 18,
							fontWeight: 900
						},
						children: title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							color: "#475569",
							fontSize: 11.5
						},
						children: subtitle
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: .75,
					alignItems: "center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							label: `${visibleRows.length}/${rows.length} plants`,
							size: "small",
							sx: {
								bgcolor: "#fff",
								color: "#0057B7",
								fontWeight: 800
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: "outlined",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 14 }),
							onClick: copyEditableData,
							sx: {
								bgcolor: "#fff",
								fontWeight: 800
							},
							children: "Copy data"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "small",
							variant: "outlined",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 14 }),
							onClick: revertEdits,
							disabled: !dirtyIds.size || saving,
							sx: {
								bgcolor: "#fff",
								fontWeight: 800
							},
							children: "Revert"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "small",
							variant: "contained",
							startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 14 }),
							onClick: saveAll,
							disabled: !dirtyIds.size || saving,
							sx: { fontWeight: 900 },
							children: ["Save", dirtyIds.size ? ` (${dirtyIds.size})` : ""]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
				sx: {
					px: 1.25,
					py: .8,
					display: "flex",
					alignItems: "center",
					gap: 1.5,
					borderBottom: "1px solid #E2E8F0",
					bgcolor: "#fff"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					size: "small",
					value: search,
					onChange: (event) => setSearch(event.target.value),
					placeholder: "Search plants, state, owner…",
					InputProps: { startAdornment: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputAdornment, {
						position: "start",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							size: 13,
							color: "#94A3B8"
						})
					}) },
					sx: {
						width: 260,
						"& .MuiOutlinedInput-root": {
							bgcolor: "#F1F5F9",
							height: 32
						},
						"& input": {
							fontSize: 11.5,
							py: .5
						}
					}
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: 1.5,
					alignItems: "center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								color: "#92400E",
								fontSize: 10.5
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								component: "span",
								sx: {
									display: "inline-block",
									width: 9,
									height: 9,
									mr: .5,
									borderRadius: .5,
									bgcolor: "rgba(245,158,11,.3)"
								}
							}), "Unsaved"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								color: "#047857",
								fontSize: 10.5
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								component: "span",
								sx: {
									display: "inline-block",
									width: 9,
									height: 9,
									mr: .5,
									borderRadius: .5,
									bgcolor: "rgba(16,185,129,.25)"
								}
							}), "Saved"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#94A3B8",
								fontSize: 10.5
							},
							children: "Ctrl+V to paste from Excel into editable cells"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
				sx: {
					maxHeight: "calc(100vh - 300px)",
					minHeight: 420,
					width: "100%"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					stickyHeader: true,
					size: "small",
					"aria-label": `${title} static plant table`,
					sx: {
						minWidth: 1540,
						tableLayout: "fixed",
						"& .MuiTableCell-root": {
							px: .8,
							py: .35,
							height: 32,
							borderRight: "1px solid #E2E8F0",
							borderBottom: "1px solid #E2E8F0"
						}
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: [
						"Station / Constituents",
						"Section / State",
						"Installed Capacity (MW)",
						"Running Capacity (MW)",
						"Max Generation 19:00–24:00 (MW)",
						"Time (Hrs)",
						"Generation Max / Min (MW)",
						"Margin on Running Units (MW)",
						"Outage Capacity (MW)",
						"Reason for Not Attaining Full Generation",
						"Loading Factor (%)",
						"Expected Revival Dates of Units Under Outage"
					].map((heading, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						sx: {
							bgcolor: "#071F2A",
							color: "#FFFFFF",
							fontSize: 10.5,
							fontWeight: 900,
							borderColor: "#334155",
							whiteSpace: "nowrap",
							py: .8,
							...index === 0 ? {
								position: "sticky",
								left: 0,
								zIndex: 4,
								width: 190,
								minWidth: 190
							} : {}
						},
						children: heading
					}, heading)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [groupedRows.map((group) => [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						colSpan: 12,
						sx: {
							py: .75,
							bgcolor: group.category === "ISGS" ? "#EAF2FF" : group.category === "Regional IPP" ? "#F3E8FF" : "#E9F8F0",
							color: group.category === "ISGS" ? "#0057B7" : group.category === "Regional IPP" ? "#7E22CE" : "#006845",
							fontWeight: 900,
							borderColor: "#CFE0F6"
						},
						children: [group.section, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							component: "span",
							sx: {
								ml: 1,
								color: "#64748B",
								fontSize: 10.5,
								fontWeight: 700
							},
							children: [
								group.rows.length,
								" plant stage",
								group.rows.length === 1 ? "" : "s"
							]
						})]
					}) }, `${group.section}-heading`), ...group.rows.map((row) => {
						const rowIndex = visibleRows.findIndex((item) => item.plant_id === row.plant_id);
						const rowBackground = dirtyIds.has(row.plant_id) ? "rgba(245,158,11,.08)" : savedIds.has(row.plant_id) ? "rgba(16,185,129,.08)" : "#fff";
						const currentDraft = drafts[row.plant_id] || rowDraft(row);
						const draftNumber = (value) => {
							if (value === "" || value === null || value === void 0) return null;
							const parsed = Number(String(value).replace(/,/g, ""));
							return Number.isNaN(parsed) ? null : parsed;
						};
						const running = draftNumber(currentDraft.running_capacity_mw);
						const maximum = draftNumber(currentDraft.max_generation_1900_2400_mw);
						const installed = draftNumber(row.installed_capacity_mw);
						const exBus = running === null ? null : running * .93;
						const liveMargin = exBus === null || maximum === null ? null : exBus - maximum;
						const liveOutage = installed === null || running === null ? null : installed - running;
						const liveLoading = exBus && maximum !== null ? maximum / exBus * 100 : null;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							hover: true,
							sx: { bgcolor: rowBackground },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
									sx: {
										width: 190,
										minWidth: 190,
										position: "sticky",
										left: 0,
										zIndex: 2,
										bgcolor: rowBackground
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											color: "#0F172A",
											fontSize: 12,
											fontWeight: 800
										},
										children: row.plant_name || "—"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
										sx: {
											color: "#64748B",
											fontSize: 10.5
										},
										children: [row.owner_name, row.plant_id && `ID ${row.plant_id}`].filter(Boolean).join(" · ") || "—"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: {
										color: "#0F172A",
										fontSize: 11.5,
										fontWeight: 700
									},
									children: row.section
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "right",
									sx: {
										color: "#0057B7",
										fontSize: 11.5,
										fontWeight: 900
									},
									children: formatCapacity(row.installed_capacity_mw)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "right",
									sx: {
										color: "#008645",
										fontSize: 11.5,
										fontWeight: 900
									},
									children: editField(row, rowIndex, "running_capacity_mw", { type: "number" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "right",
									sx: {
										color: "#0057B7",
										fontSize: 11.5,
										fontWeight: 900,
										whiteSpace: "nowrap"
									},
									children: editField(row, rowIndex, "max_generation_1900_2400_mw", { type: "number" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "center",
									sx: {
										color: "#0F172A",
										fontSize: 11.5,
										fontWeight: 800,
										whiteSpace: "nowrap"
									},
									children: editField(row, rowIndex, "max_generation_1900_2400_time", { type: "time" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "center",
									sx: {
										color: "#0F172A",
										fontSize: 11.5,
										fontWeight: 900,
										whiteSpace: "nowrap"
									},
									children: editField(row, rowIndex, "generation_max_min_1900_2400", { placeholder: "Max / Min" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "right",
									sx: {
										bgcolor: "#FFFDE7",
										color: Number(liveMargin) < 0 ? "#DC2626" : "#008645",
										fontSize: 11.5,
										fontWeight: 900,
										whiteSpace: "nowrap"
									},
									children: formatCapacity(liveMargin)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "right",
									sx: {
										color: "#DC2626",
										fontSize: 11.5,
										fontWeight: 900,
										whiteSpace: "nowrap"
									},
									children: formatCapacity(liveOutage)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: {
										minWidth: 260,
										color: "#0F172A",
										fontSize: 11
									},
									children: editField(row, rowIndex, "reason_for_not_attaining_full_generation", {
										multiline: true,
										minRows: 1,
										sx: { minWidth: 250 }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									align: "right",
									sx: {
										bgcolor: "#FFF8E1",
										color: Number(liveLoading) > 100 ? "#DC2626" : "#0057B7",
										fontSize: 11.5,
										fontWeight: 900,
										whiteSpace: "nowrap"
									},
									children: liveLoading === null || liveLoading === void 0 ? "—" : `${Number(liveLoading).toLocaleString("en-IN", { maximumFractionDigits: 2 })}%`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									sx: {
										minWidth: 220,
										color: "#7C2D12",
										fontSize: 10.5,
										fontWeight: 800
									},
									children: row.expected_revival_time || "—"
								})
							]
						}, `${row.plant_id}-${row.serial}`);
					})]), !rows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						colSpan: 12,
						align: "center",
						sx: {
							py: 8,
							color: "#64748B"
						},
						children: [
							"No mapped ",
							title.toLowerCase(),
							" plants were found."
						]
					}) })] })]
				})
			})
		]
	});
}
function PlantDeviationMOP() {
	const [report, setReport] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [downloading, setDownloading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [reportDate, setReportDate] = (0, import_react.useState)(localDate());
	const [activeTab, setActiveTab] = (0, import_react.useState)(0);
	const [dayAheadReport, setDayAheadReport] = (0, import_react.useState)(null);
	const [dayAheadLoading, setDayAheadLoading] = (0, import_react.useState)(false);
	const [dayAheadDownloading, setDayAheadDownloading] = (0, import_react.useState)(false);
	const [dayAheadSaving, setDayAheadSaving] = (0, import_react.useState)(false);
	const [dayAheadError, setDayAheadError] = (0, import_react.useState)("");
	const [dayAheadDrafts, setDayAheadDrafts] = (0, import_react.useState)({});
	const [allIndiaReport, setAllIndiaReport] = (0, import_react.useState)(null);
	const [allIndiaLoading, setAllIndiaLoading] = (0, import_react.useState)(false);
	const [allIndiaError, setAllIndiaError] = (0, import_react.useState)("");
	const [allIndiaDownloading, setAllIndiaDownloading] = (0, import_react.useState)(false);
	const load = (0, import_react.useCallback)(async (refresh = false) => {
		setLoading(true);
		setError("");
		try {
			setReport(await API.getPlantDeviationStatic(reportDate, refresh));
		} catch (loadError) {
			setError(loadError.response?.data?.detail || loadError.message || "Unable to load static plant data.");
		} finally {
			setLoading(false);
		}
	}, [reportDate]);
	(0, import_react.useEffect)(() => {
		load();
	}, [load]);
	const downloadExcel = async () => {
		setDownloading(true);
		setError("");
		try {
			const blob = await API.downloadPlantDeviationStatic(reportDate);
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = `Plant_Deviation_IC_MOP_${reportDate}.xlsx`;
			document.body.appendChild(link);
			link.click();
			link.remove();
			URL.revokeObjectURL(url);
		} catch (downloadError) {
			setError(downloadError.response?.data?.detail || downloadError.message || "Unable to download Excel.");
		} finally {
			setDownloading(false);
		}
	};
	const fetchDayAhead = async () => {
		setDayAheadLoading(true);
		setDayAheadError("");
		try {
			const fetched = await API.getPlantDeviationDayAhead(reportDate, true);
			setDayAheadReport(fetched);
			setDayAheadDrafts(Object.fromEntries((fetched.rows || []).map((row) => [`${row.source_row}-${row.plant_name}`, {
				coal_stock_days_left: row.coal_stock_days_left ?? "",
				daily_coal_requirement: row.daily_coal_requirement ?? ""
			}])));
		} catch (loadError) {
			setDayAheadReport(null);
			setDayAheadError(loadError.response?.data?.detail || loadError.message || "Unable to fetch the day-ahead MOP workbook.");
		} finally {
			setDayAheadLoading(false);
		}
	};
	const updateDayAheadCoal = (row, field, value) => {
		const key = `${row.source_row}-${row.plant_name}`;
		setDayAheadDrafts((current) => ({
			...current,
			[key]: {
				...current[key] || {},
				[field]: value
			}
		}));
	};
	const saveDayAhead = async () => {
		setDayAheadSaving(true);
		setDayAheadError("");
		try {
			const numberOrNull = (value, plantName, label) => {
				if (value === "" || value === null || value === void 0) return null;
				const parsed = Number(String(value).replace(/,/g, "").trim());
				if (!Number.isFinite(parsed) || parsed < 0) throw new Error(`${plantName}: ${label} must be a non-negative number.`);
				return parsed;
			};
			const rows = (dayAheadReport?.rows || []).map((row) => {
				const draft = dayAheadDrafts[`${row.source_row}-${row.plant_name}`] || {};
				return {
					source_row: row.source_row,
					plant_name: row.plant_name,
					coal_stock_days_left: numberOrNull(draft.coal_stock_days_left, row.plant_name, "No. of days left"),
					daily_coal_requirement: numberOrNull(draft.daily_coal_requirement, row.plant_name, "Daily coal requirement")
				};
			});
			const result = await API.savePlantDeviationDayAhead({
				report_date: reportDate,
				rows
			});
			setDayAheadReport((current) => ({
				...current,
				saved_at: result.saved_at,
				rows: (current?.rows || []).map((row) => ({
					...row,
					...rows.find((item) => item.source_row === row.source_row && item.plant_name === row.plant_name) || {}
				}))
			}));
		} catch (saveError) {
			setDayAheadError(saveError.response?.data?.detail || saveError.message || "Unable to save the day-ahead report.");
		} finally {
			setDayAheadSaving(false);
		}
	};
	const fetchAllIndia = async () => {
		setAllIndiaLoading(true);
		setAllIndiaError("");
		try {
			setAllIndiaReport(await API.getPlantDeviationAllIndia(reportDate, true));
		} catch (loadError) {
			setAllIndiaReport(null);
			setAllIndiaError(loadError.response?.data?.detail || loadError.message || "Unable to fetch the All India report from Microsoft 365.");
		} finally {
			setAllIndiaLoading(false);
		}
	};
	const downloadAllIndia = async () => {
		setAllIndiaDownloading(true);
		setAllIndiaError("");
		try {
			const blob = await API.downloadPlantDeviationAllIndia(reportDate);
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = `All_India_Partial_Outage_${reportDate}.xlsx`;
			document.body.appendChild(link);
			link.click();
			link.remove();
			URL.revokeObjectURL(url);
		} catch (downloadError) {
			setAllIndiaError(downloadError.response?.data?.detail || downloadError.message || "Unable to download the All India report.");
		} finally {
			setAllIndiaDownloading(false);
		}
	};
	const downloadDayAhead = async () => {
		setDayAheadDownloading(true);
		setDayAheadError("");
		try {
			const blob = await API.downloadPlantDeviationDayAhead(reportDate);
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = `ER_Thermal_Outage_Consolidated_${reportDate}.xlsx`;
			document.body.appendChild(link);
			link.click();
			link.remove();
			URL.revokeObjectURL(url);
		} catch (downloadError) {
			setDayAheadError(downloadError.response?.data?.detail || downloadError.message || "Unable to download the consolidated thermal report.");
		} finally {
			setDayAheadDownloading(false);
		}
	};
	const saveTableEdits = async (rows, drafts, dirtyIds) => {
		setError("");
		const numberOrNull = (value, plantName, fieldName) => {
			if (value === "" || value === null || value === void 0) return null;
			const number = Number(String(value).replace(/,/g, "").trim());
			if (Number.isNaN(number)) throw new Error(`${plantName}: ${fieldName} must be numeric.`);
			return number;
		};
		const dirtySet = new Set(dirtyIds);
		let edits;
		try {
			edits = rows.filter((row) => dirtySet.has(row.plant_id)).map((row) => {
				const draft = drafts[row.plant_id] || rowDraft(row);
				return {
					plant_id: row.plant_id,
					running_capacity_mw: numberOrNull(draft.running_capacity_mw, row.plant_name, "Running Capacity"),
					max_generation_1900_2400_mw: numberOrNull(draft.max_generation_1900_2400_mw, row.plant_name, "Max Generation"),
					max_generation_1900_2400_time: draft.max_generation_1900_2400_time || "",
					generation_max_min_1900_2400: draft.generation_max_min_1900_2400 || "",
					reason_for_not_attaining_full_generation: draft.reason_for_not_attaining_full_generation || ""
				};
			});
			await API.savePlantDeviationEdits({
				report_date: reportDate,
				edits
			});
			const editMap = new Map(edits.map((edit) => [edit.plant_id, edit]));
			setReport((current) => {
				const updateRows = (rows = []) => rows.map((item) => {
					const edit = editMap.get(item.plant_id);
					if (!edit) return item;
					const running = edit.running_capacity_mw;
					const maximum = edit.max_generation_1900_2400_mw;
					const installed = Number(item.installed_capacity_mw);
					const exBus = running === null ? null : running * .93;
					return {
						...item,
						capacity_on_bar_mw: running,
						max_generation_1900_2400_mw: maximum,
						max_generation_1900_2400_time: edit.max_generation_1900_2400_time,
						generation_max_min_1900_2400: edit.generation_max_min_1900_2400,
						reason_for_not_attaining_full_generation: edit.reason_for_not_attaining_full_generation,
						reason_source: "selected_date",
						outage_capacity_mw: running === null || Number.isNaN(installed) ? null : installed - running,
						ex_bus_running_capacity_mw: exBus,
						running_units_margin_mw: exBus === null || maximum === null ? null : exBus - maximum,
						loading_factor_pct: exBus && maximum !== null ? maximum / exBus * 100 : null,
						manual_edit_fields: [
							"running_capacity_mw",
							"max_generation_1900_2400_mw",
							"max_generation_1900_2400_time",
							"generation_max_min_1900_2400"
						]
					};
				});
				return {
					...current,
					thermal: updateRows(current?.thermal),
					hydro: updateRows(current?.hydro)
				};
			});
		} catch (saveError) {
			setError(saveError.response?.data?.detail || saveError.message || "Unable to save table changes.");
			throw saveError;
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
			sx: {
				borderRadius: 3,
				px: {
					xs: 2.25,
					md: 3
				},
				py: 2.2,
				color: "#fff",
				background: "linear-gradient(105deg, #08103A 0%, #0057B7 62%, #0F86D7 100%)",
				display: "flex",
				alignItems: {
					xs: "flex-start",
					md: "center"
				},
				justifyContent: "space-between",
				flexDirection: {
					xs: "column",
					md: "row"
				},
				gap: 2
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { size: 13 }),
					label: "REPORT PREPARATION",
					size: "small",
					sx: {
						mb: .8,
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
						lineHeight: 1.15,
						fontWeight: 900
					},
					children: "Plant Deviation from I/C - MOP"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						mt: .5,
						color: "rgba(255,255,255,.82)",
						fontSize: 12.5
					},
					children: "Static thermal and hydro plant master, prepared for SCADA deviation processing."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: 1,
				useFlexGap: true,
				flexWrap: "wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						type: "date",
						size: "small",
						label: "Report date",
						value: reportDate,
						onChange: (event) => {
							setReportDate(event.target.value);
							setDayAheadReport(null);
							setDayAheadDrafts({});
							setDayAheadError("");
							setAllIndiaReport(null);
							setAllIndiaError("");
						},
						InputLabelProps: { shrink: true },
						sx: {
							width: 158,
							"& .MuiOutlinedInput-root": { bgcolor: "#fff" },
							"& .MuiInputLabel-root": {
								color: "#fff",
								fontWeight: 700
							},
							"& .MuiInputLabel-root.Mui-focused": { color: "#fff" }
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outlined",
						startIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 16 }),
						onClick: () => load(true),
						disabled: loading,
						sx: {
							color: "#fff",
							borderColor: "rgba(255,255,255,.55)",
							fontWeight: 800,
							"&:hover": {
								borderColor: "#fff",
								bgcolor: "rgba(255,255,255,.08)"
							}
						},
						children: "Refresh"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						startIcon: downloading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
							size: 15,
							color: "inherit"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }),
						onClick: downloadExcel,
						disabled: downloading || loading || !report,
						sx: {
							bgcolor: "#fff",
							color: "#0057B7",
							fontWeight: 900,
							"&:hover": { bgcolor: "#EAF2FF" }
						},
						children: "Excel"
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
			elevation: 0,
			sx: {
				p: 2,
				border: "1px solid #F6C45C",
				borderRadius: 3,
				background: "linear-gradient(90deg,#FFF7ED,#FFFBEB)"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: {
					xs: "column",
					md: "row"
				},
				alignItems: { md: "center" },
				justifyContent: "space-between",
				gap: 1.5,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: "row",
					spacing: 1,
					alignItems: "center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Factory, {
						size: 21,
						color: "#C2410C"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							color: "#7C2D12",
							fontSize: 17,
							fontWeight: 950
						},
						children: "Day-ahead Thermal Margin Consolidation"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
					sx: {
						mt: .45,
						color: "#64748B",
						fontSize: 12.2
					},
					children: [
						"Reads ER_Thermal from ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: `ER_Plantwise Deviation from IC_${reportDate.split("-").reverse().join("-")}.xlsx` }),
						", retains non-zero Margin on running units, and sorts highest margin first."
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "contained",
					startIcon: dayAheadLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
						size: 15,
						color: "inherit"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Factory, { size: 16 }),
					onClick: fetchDayAhead,
					disabled: dayAheadLoading || !reportDate,
					sx: {
						minWidth: 235,
						bgcolor: "#F59E0B",
						color: "#111827",
						fontWeight: 950,
						textTransform: "none",
						"&:hover": { bgcolor: "#FBBF24" }
					},
					children: "Fetch day-ahead Thermal file"
				})]
			})
		}),
		error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
			severity: "error",
			children: error
		}),
		dayAheadError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
			severity: "error",
			children: dayAheadError
		}),
		allIndiaError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
			severity: "error",
			children: allIndiaError
		}),
		dayAheadLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
			elevation: 0,
			sx: {
				minHeight: 150,
				display: "grid",
				placeItems: "center",
				border: "1px solid #FCD34D",
				borderRadius: 3,
				background: "#FFFBEB"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				alignItems: "center",
				spacing: 1,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
					size: 27,
					sx: { color: "#B45309" }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						color: "#92400E",
						fontWeight: 800
					},
					children: "Reading ER_Thermal from the network workbook…"
				})]
			})
		}),
		dayAheadReport && !dayAheadLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
			elevation: 0,
			sx: {
				border: "1px solid #F6C45C",
				borderRadius: 3,
				overflow: "hidden"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					p: 2,
					background: "linear-gradient(90deg,#FFF7ED,#FFFBEB)",
					borderBottom: "1px solid #F6C45C"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						lg: "row"
					},
					alignItems: { lg: "center" },
					justifyContent: "space-between",
					gap: 1.5,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								color: "#7C2D12",
								fontSize: 18,
								fontWeight: 950
							},
							children: "Consolidated Thermal Margin Report"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
							sx: {
								mt: .35,
								color: "#64748B",
								fontSize: 12
							},
							children: [
								dayAheadReport.source_file,
								" · ",
								dayAheadReport.sheet_name,
								" · non-zero running-unit margin · descending order"
							]
						}),
						dayAheadReport.saved_at && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
							sx: {
								mt: .25,
								color: "#15803D",
								fontSize: 10.5,
								fontWeight: 800
							},
							children: "Saved report available"
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
						direction: "row",
						spacing: 1,
						useFlexGap: true,
						flexWrap: "wrap",
						alignItems: "center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								label: `${dayAheadReport.summary?.thermal_margin_stations || 0} stations`,
								sx: {
									color: "#9A3412",
									background: "#FFEDD5",
									fontWeight: 900
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								label: `Total margin ${formatCapacity(dayAheadReport.summary?.total_margin_mw)} MW`,
								sx: {
									color: "#FFF",
									background: "#C2410C",
									fontWeight: 950,
									fontSize: 13
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								label: `Total outage ${formatCapacity(dayAheadReport.summary?.all_thermal_outage_capacity_mw)} MW`,
								variant: "outlined",
								sx: { fontWeight: 900 }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								label: `${dayAheadReport.summary?.zero_margin_stations_excluded || 0} zero-margin rows excluded`,
								variant: "outlined",
								sx: { fontWeight: 850 }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "contained",
								startIcon: dayAheadSaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
									size: 14,
									color: "inherit"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 16 }),
								disabled: dayAheadSaving,
								onClick: saveDayAhead,
								sx: {
									bgcolor: "#15803D",
									fontWeight: 900,
									textTransform: "none",
									"&:hover": { bgcolor: "#166534" }
								},
								children: "Save report"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outlined",
								startIcon: dayAheadDownloading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }),
								disabled: dayAheadDownloading,
								onClick: downloadDayAhead,
								sx: {
									borderColor: "#C2410C",
									color: "#9A3412",
									fontWeight: 900,
									textTransform: "none"
								},
								children: "Consolidated Excel"
							})
						]
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
				sx: { maxHeight: 560 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					stickyHeader: true,
					size: "small",
					sx: { minWidth: 2200 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: [
						[
							"Station/Constituents",
							"left",
							260
						],
						[
							"Installed Capacity (A) MW",
							"right",
							125
						],
						[
							"Running Capacity (B=A-E) MW",
							"right",
							135
						],
						[
							"Max generation 1900–2400 (C) MW",
							"right",
							145
						],
						[
							"Time",
							"center",
							80
						],
						[
							"Generation range 1900–2400 Max/Min",
							"center",
							180
						],
						[
							"Margin on running units (D=B×0.93-C) MW",
							"right",
							170
						],
						[
							"Outage Capacity (E) MW",
							"right",
							140
						],
						[
							"Reason for not attaining full generation",
							"left",
							290
						],
						[
							"Loading Factor %",
							"right",
							125
						],
						[
							"Expected revival dates",
							"left",
							230
						],
						[
							"No. of days left",
							"center",
							125
						],
						[
							"Daily coal requirement",
							"center",
							160
						]
					].map(([label, align, width], columnIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						align,
						sx: {
							minWidth: width,
							py: 1,
							color: columnIndex === 6 ? "#713F12" : "#0F172A",
							background: columnIndex === 6 ? "#FDE68A" : "#FEF3C7",
							borderLeft: columnIndex === 6 ? "2px solid #F59E0B" : void 0,
							borderRight: columnIndex === 6 ? "2px solid #F59E0B" : void 0,
							fontSize: 10.5,
							lineHeight: 1.25,
							fontWeight: 950
						},
						children: label
					}, label)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [(dayAheadReport.rows || []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						hover: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
								sx: {
									fontSize: 11.5,
									fontWeight: 900
								},
								children: row.plant_name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
								sx: {
									color: "#64748B",
									fontSize: 9.5
								},
								children: [
									row.category,
									" · ",
									row.section
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								children: formatCapacity(row.installed_capacity_mw)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								children: formatCapacity(row.capacity_on_bar_mw)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								children: formatCapacity(row.max_generation_1900_2400_mw)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "center",
								children: row.max_generation_1900_2400_time || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "center",
								children: row.generation_max_min_1900_2400 || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: {
									color: "#713F12",
									fontWeight: 950,
									background: "#FEF3C7",
									borderLeft: "2px solid #F59E0B",
									borderRight: "2px solid #F59E0B"
								},
								children: formatCapacity(row.running_units_margin_mw)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								children: formatCapacity(row.outage_capacity_mw)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.reason_for_not_attaining_full_generation || "—" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								children: row.loading_factor_pct === null || row.loading_factor_pct === void 0 ? "—" : `${formatCapacity(row.loading_factor_pct)}%`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.expected_revival_time || "—" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									type: "number",
									size: "small",
									value: dayAheadDrafts[`${row.source_row}-${row.plant_name}`]?.coal_stock_days_left ?? "",
									onChange: (event) => updateDayAheadCoal(row, "coal_stock_days_left", event.target.value),
									inputProps: {
										min: 0,
										step: "any"
									},
									sx: {
										width: 105,
										"& input": {
											py: .65,
											textAlign: "center",
											fontSize: 11
										}
									}
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									type: "number",
									size: "small",
									value: dayAheadDrafts[`${row.source_row}-${row.plant_name}`]?.daily_coal_requirement ?? "",
									onChange: (event) => updateDayAheadCoal(row, "daily_coal_requirement", event.target.value),
									inputProps: {
										min: 0,
										step: "any"
									},
									sx: {
										width: 135,
										"& input": {
											py: .65,
											textAlign: "center",
											fontSize: 11
										}
									}
								})
							})
						]
					}, `${row.source_row}-${row.plant_name}`)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						sx: {
							position: "sticky",
							bottom: 0,
							zIndex: 2,
							background: "#FFFBEB"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
								sx: { fontWeight: 950 },
								children: [
									"TOTAL (",
									dayAheadReport.rows?.length || 0,
									" stations)"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: { fontWeight: 900 },
								children: formatCapacity(dayAheadReport.summary?.total_installed_capacity_mw)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: { fontWeight: 900 },
								children: formatCapacity(dayAheadReport.summary?.total_running_capacity_mw)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { colSpan: 3 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: {
									color: "#713F12",
									background: "#FDE68A",
									borderLeft: "2px solid #F59E0B",
									borderRight: "2px solid #F59E0B",
									fontSize: 13,
									fontWeight: 950
								},
								children: formatCapacity(dayAheadReport.summary?.total_margin_mw)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: { fontWeight: 900 },
								children: formatCapacity(dayAheadReport.summary?.total_outage_capacity_mw)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { colSpan: 5 })
						]
					})] })]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Paper, {
			elevation: 0,
			sx: {
				border: "1px solid #C4B5FD",
				borderRadius: 3,
				overflow: "hidden"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					p: 2,
					background: "linear-gradient(90deg,#F5F3FF,#FAF5FF)"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
					direction: {
						xs: "column",
						md: "row"
					},
					alignItems: { md: "center" },
					justifyContent: "space-between",
					gap: 1.5,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							color: "#4C1D95",
							fontSize: 17,
							fontWeight: 950
						},
						children: "All India Partial Outage Report · NR / SR / WR"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
						sx: {
							mt: .35,
							color: "#64748B",
							fontSize: 12
						},
						children: "Fetches the dated consolidated XLSM attachment from the configured Microsoft 365 report mailbox. Only non-zero Margin on running units is retained and sorted highest first."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "contained",
						startIcon: allIndiaLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, {
							size: 15,
							color: "inherit"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { size: 16 }),
						onClick: fetchAllIndia,
						disabled: allIndiaLoading || !reportDate,
						sx: {
							minWidth: 230,
							bgcolor: "#6D28D9",
							fontWeight: 950,
							textTransform: "none",
							"&:hover": { bgcolor: "#5B21B6" }
						},
						children: allIndiaLoading ? "Fetching mailbox..." : "Fetch All India report"
					})]
				})
			}), allIndiaReport && !allIndiaLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: "row",
				spacing: 1,
				useFlexGap: true,
				flexWrap: "wrap",
				sx: {
					px: 2,
					py: 1.25,
					borderTop: "1px solid #DDD6FE",
					borderBottom: "1px solid #DDD6FE"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						label: `${allIndiaReport.summary?.stations || 0} stations`,
						size: "small"
					}),
					Object.entries(allIndiaReport.summary?.regions || {}).map(([region, count]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						label: `${region}: ${count}`,
						size: "small",
						variant: "outlined"
					}, region)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						label: `Total margin ${formatCapacity(allIndiaReport.summary?.total_margin_mw)} MW`,
						size: "small",
						sx: {
							bgcolor: "#FDE68A",
							color: "#713F12",
							fontWeight: 900
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						label: allIndiaReport.source_file,
						size: "small",
						variant: "outlined"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "small",
						variant: "outlined",
						startIcon: allIndiaDownloading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 }),
						disabled: allIndiaDownloading,
						onClick: downloadAllIndia,
						sx: {
							color: "#5B21B6",
							borderColor: "#8B5CF6",
							fontWeight: 900,
							textTransform: "none"
						},
						children: "Excel"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableContainer, {
				sx: { maxHeight: 500 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					stickyHeader: true,
					size: "small",
					sx: { minWidth: 1450 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: [
						"Region",
						"Station/Constituents",
						"Section",
						"Installed MW",
						"Running MW",
						"Max generation MW",
						"Time",
						"Margin on running units MW",
						"Outage MW",
						"Reason",
						"Loading Factor %",
						"Expected revival"
					].map((label, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						align: index >= 3 && index <= 8 && index !== 6 ? "right" : "left",
						sx: {
							bgcolor: index === 7 ? "#FDE68A" : "#EDE9FE",
							color: index === 7 ? "#713F12" : "#312E81",
							fontSize: 10.5,
							fontWeight: 950
						},
						children: label
					}, label)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: (allIndiaReport.rows || []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						hover: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								sx: { fontWeight: 950 },
								children: row.region
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								sx: { fontWeight: 850 },
								children: row.plant_name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.section }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								children: formatCapacity(row.installed_capacity_mw)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								children: formatCapacity(row.capacity_on_bar_mw)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								children: formatCapacity(row.max_generation_1900_2400_mw)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.max_generation_1900_2400_time || "—" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								sx: {
									bgcolor: "#FEF3C7",
									color: "#713F12",
									fontWeight: 950
								},
								children: formatCapacity(row.running_units_margin_mw)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								children: formatCapacity(row.outage_capacity_mw)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.reason_for_not_attaining_full_generation || "—" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								align: "right",
								children: row.loading_factor_pct == null ? "—" : `${formatCapacity(row.loading_factor_pct)}%`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row.expected_revival_time || "—" })
						]
					}, `${row.region}-${row.source_row}-${row.plant_name}`)) })]
				})
			})] })]
		}),
		loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
			elevation: 0,
			sx: {
				minHeight: 420,
				display: "grid",
				placeItems: "center",
				border: "1px solid #CFE0F6",
				borderRadius: 3
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				alignItems: "center",
				spacing: 1.2,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularProgress, { size: 30 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typography, {
					sx: {
						color: "#64748B",
						fontWeight: 700
					},
					children: "Preparing static plant tables…"
				})]
			})
		}) : report && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Stack, {
				direction: {
					xs: "column",
					sm: "row"
				},
				spacing: 1,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { label: "Static source: RTG Generator Master API" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { label: `Capacity on Bar: ${report.capacity_on_bar_date} (D-1)` }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						color: "primary",
						variant: "outlined",
						label: `Thermal ${report.summary?.thermal_records || 0}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						color: "success",
						variant: "outlined",
						label: `Hydro ${report.summary?.hydro_records || 0}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						color: report.summary?.capacity_on_bar_missing ? "warning" : "success",
						variant: "outlined",
						label: `CoB available ${report.summary?.capacity_on_bar_available || 0}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						color: report.summary?.scada_evening_missing ? "warning" : "success",
						variant: "outlined",
						label: `19:00–24:00 SCADA ${report.summary?.scada_evening_available || 0}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						color: "info",
						variant: "outlined",
						label: `Expected revival ${report.summary?.plants_with_expected_revival || 0} plants`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paper, {
				elevation: 0,
				sx: {
					border: "1px solid #CFE0F6",
					borderRadius: 3,
					overflow: "hidden"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
					value: activeTab,
					onChange: (_, value) => setActiveTab(value),
					variant: "fullWidth",
					sx: {
						bgcolor: "#F8FAFC",
						"& .MuiTab-root": {
							minHeight: 52,
							color: "#475569",
							fontWeight: 900,
							fontSize: 14
						},
						"& .Mui-selected": { color: "#0057B7" }
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Factory, { size: 18 }),
						iconPosition: "start",
						label: `Thermal (${report.thermal?.length || 0})`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplets, { size: 18 }),
						iconPosition: "start",
						label: `Hydro (${report.hydro?.length || 0})`
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
				sx: {
					minWidth: 0,
					width: "100%"
				},
				children: activeTab === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaticPlantTable, {
					title: "Thermal",
					subtitle: "State/State IPP, Regional IPP, and ISGS thermal plants",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Factory, {
						size: 22,
						color: "#C2410C"
					}),
					rows: report.thermal || [],
					tone: "#FFF7ED",
					onSaveEdits: saveTableEdits
				}, "thermal") : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaticPlantTable, {
					title: "Hydro",
					subtitle: "State/State IPP, Regional IPP, and ISGS hydro plants",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplets, {
						size: 22,
						color: "#0057B7"
					}),
					rows: report.hydro || [],
					tone: "#EFF6FF",
					onSaveEdits: saveTableEdits
				}, "hydro")
			})
		] })
	] });
}
export { PlantDeviationMOP as default };
