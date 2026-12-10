import { Jn as __toESM, Un as require_react, V as axios, m as Search, zn as require_jsx_runtime } from "./index-GYm6gZE8.js";
import { t as Save } from "./save-BYxjfwh_.js";
import { t as RotateCcw } from "./rotate-ccw-LQ2t6XUI.js";
import { t as GripVertical } from "./grip-vertical-DeydD08c.js";
import { t as Download } from "./download-Bq_cJz82.js";
// src/components/PlantMappingGrid.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var API_BASE = "/api";
var READ_COLS = [
	{
		key: "plant_id",
		label: "RTG Plant ID",
		w: 130
	},
	{
		key: "plant_name",
		label: "Plant Name",
		w: 200
	},
	{
		key: "STAGE_NAME",
		label: "Stage",
		w: 130
	},
	{
		key: "state_name",
		label: "State",
		w: 100
	},
	{
		key: "fuel_type",
		label: "Fuel",
		w: 80
	},
	{
		key: "owner_name",
		label: "Owner",
		w: 100
	},
	{
		key: "stage_installed_capacity",
		label: "Cap (MW)",
		w: 80
	}
];
var EDIT_COLS = [
	{
		key: "mis_name",
		label: "MIS Name",
		w: 170,
		type: "text"
	},
	{
		key: "curve_actual",
		label: "Curve Actual",
		w: 175,
		type: "text",
		listId: "curve-actual-headers"
	},
	{
		key: "wbes_name",
		label: "WBES Name",
		w: 150,
		type: "text"
	},
	{
		key: "crms_utility_name",
		label: "CRMS Utility",
		w: 130,
		type: "text"
	},
	{
		key: "rtg_plant_id",
		label: "RTG Plant ID",
		w: 120,
		type: "text"
	},
	{
		key: "aux_consumption",
		label: "Aux. Cons. (%)",
		w: 115,
		type: "text"
	},
	{
		key: "scada_key",
		label: "SCADA Actual Key",
		w: 140,
		type: "text"
	},
	{
		key: "scada_header",
		label: "SCADA Actual Name",
		w: 160,
		type: "text"
	},
	{
		key: "scada_schedule_key",
		label: "SCADA Sched Key",
		w: 140,
		type: "text"
	},
	{
		key: "scada_schedule_header",
		label: "SCADA Sched Name",
		w: 160,
		type: "text"
	},
	{
		key: "scada_dc_key",
		label: "SCADA DC Key",
		w: 140,
		type: "text"
	},
	{
		key: "scada_dc_header",
		label: "SCADA DC Name",
		w: 160,
		type: "text"
	},
	{
		key: "schedule_source",
		label: "Sched. Source",
		w: 120,
		type: "select",
		options: [
			"RTG",
			"WBES",
			"SCADA",
			"Manual"
		]
	},
	{
		key: "dc_source",
		label: "DC Source",
		w: 110,
		type: "select",
		options: [
			"RTG",
			"WBES",
			"SCADA",
			"Manual"
		]
	},
	{
		key: "actual_source",
		label: "Actual Source",
		w: 110,
		type: "select",
		options: ["RTG", "SCADA"]
	},
	{
		key: "type",
		label: "Plant Type",
		w: 100,
		type: "select",
		options: [
			"ISGS",
			"IPP",
			"State"
		]
	}
];
var SOURCE_COLOR = {
	WBES: "#6366F1",
	RTG: "#10B981",
	SCADA: "#8B5CF6",
	Manual: "#F59E0B",
	ISGS: "#0EA5E9",
	IPP: "#EC4899",
	State: "#F97316"
};
var SCADA_KEY_FIELDS = /* @__PURE__ */ new Set([
	"scada_key",
	"scada_schedule_key",
	"scada_dc_key"
]);
var normalizeScadaKey = (value) => {
	if (value === null || value === void 0 || value === "") return "";
	const text = String(value).trim().replace(/\.0$/, "");
	if (/^\d+$/.test(text) && !text.startsWith("0")) return `0${text}`;
	return text;
};
var normalizeMappingRow = (row) => {
	const next = { ...row };
	SCADA_KEY_FIELDS.forEach((key) => {
		next[key] = normalizeScadaKey(next[key]);
	});
	[
		"plant_id",
		"STAGE_ID",
		"rtg_plant_id"
	].forEach((key) => {
		if (next[key] !== null && next[key] !== void 0) next[key] = String(next[key]).trim().replace(/\.0$/, "");
	});
	return next;
};
var cell = {
	borderRight: "1px solid #E5E7EB",
	borderBottom: "1px solid #E5E7EB",
	padding: "3px 7px",
	whiteSpace: "nowrap",
	overflow: "hidden",
	textOverflow: "ellipsis",
	fontSize: "0.75rem",
	lineHeight: "1.4",
	height: "32px",
	verticalAlign: "middle",
	boxSizing: "border-box",
	userSelect: "text",
	WebkitUserSelect: "text"
};
var stickyHdr = {
	...cell,
	position: "sticky",
	top: 0,
	zIndex: 20,
	background: "#022726",
	color: "#fff",
	fontWeight: 700,
	fontSize: "0.7rem",
	userSelect: "none"
};
var editHdr = {
	...stickyHdr,
	background: "#0F172A",
	color: "#94A3B8"
};
function PlantMappingGrid({ data = [], loading = false, onSave, onExport, maxHeight = "45vh", searchText = void 0 }) {
	const [rows, setRows] = (0, import_react.useState)([]);
	const [dirtyIds, setDirtyIds] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [savedIds, setSavedIds] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [search, setSearch] = (0, import_react.useState)("");
	const [editCell, setEditCell] = (0, import_react.useState)(null);
	const [dragIdx, setDragIdx] = (0, import_react.useState)(null);
	const [overIdx, setOverIdx] = (0, import_react.useState)(null);
	const [curveHeaders, setCurveHeaders] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		const token = localStorage.getItem("portalToken") || "";
		axios.get(`${API_BASE}/frequency/curve-headers`, { headers: token ? { Authorization: `Bearer ${token}` } : {} }).then((res) => {
			if (res.data?.success && Array.isArray(res.data.headers)) setCurveHeaders(res.data.headers);
		}).catch(() => {});
	}, []);
	const inputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		setRows(data.map((r, i) => {
			const row = normalizeMappingRow(r);
			return {
				...row,
				_id: row.plant_id + "_" + (row.STAGE_ID || i)
			};
		}));
		setDirtyIds(/* @__PURE__ */ new Set());
		setSavedIds(/* @__PURE__ */ new Set());
	}, [data]);
	(0, import_react.useEffect)(() => {
		if (editCell) {
			const selectEl = document.getElementById(`select-${editCell.rowId}-${editCell.key}`);
			if (selectEl) selectEl.focus();
			else if (inputRef.current) {
				inputRef.current.focus();
				inputRef.current.select?.();
			}
		}
	}, [editCell]);
	const filtered = (0, import_react.useMemo)(() => {
		const activeSearch = searchText !== void 0 ? searchText : search;
		if (!activeSearch) return rows;
		const q = activeSearch.toLowerCase();
		return rows.filter((r) => READ_COLS.concat(EDIT_COLS).some((c) => String(r[c.key] ?? "").toLowerCase().includes(q)));
	}, [
		rows,
		search,
		searchText
	]);
	const handleKeyDown = (0, import_react.useCallback)((e, rowIdx, colKey) => {
		const colOrder = EDIT_COLS.map((c) => c.key);
		const colIdx = colOrder.indexOf(colKey);
		if (e.key === "ArrowDown") {
			e.preventDefault();
			const nextIdx = Math.min(rowIdx + 1, filtered.length - 1);
			const nextRow = filtered[nextIdx];
			if (nextRow) setEditCell({
				rowId: nextRow._id,
				key: colKey
			});
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			const prevIdx = Math.max(rowIdx - 1, 0);
			const prevRow = filtered[prevIdx];
			if (prevRow) setEditCell({
				rowId: prevRow._id,
				key: colKey
			});
		} else if (e.key === "ArrowLeft") {
			if (e.target.tagName === "INPUT" ? e.target.selectionStart === 0 : true) {
				e.preventDefault();
				const prevColIdx = colIdx - 1;
				if (prevColIdx >= 0) setEditCell({
					rowId: filtered[rowIdx]._id,
					key: colOrder[prevColIdx]
				});
			}
		} else if (e.key === "ArrowRight") {
			if (e.target.tagName === "INPUT" ? e.target.selectionStart === e.target.value.length : true) {
				e.preventDefault();
				const nextColIdx = colIdx + 1;
				if (nextColIdx < colOrder.length) setEditCell({
					rowId: filtered[rowIdx]._id,
					key: colOrder[nextColIdx]
				});
			}
		} else if (e.key === "Tab") {
			e.preventDefault();
			if (e.shiftKey) {
				const prevColIdx = colIdx - 1;
				if (prevColIdx >= 0) setEditCell({
					rowId: filtered[rowIdx]._id,
					key: colOrder[prevColIdx]
				});
				else {
					const prevRowIdx = rowIdx - 1;
					if (prevRowIdx >= 0) setEditCell({
						rowId: filtered[prevRowIdx]._id,
						key: colOrder[colOrder.length - 1]
					});
				}
			} else {
				const nextColIdx = colIdx + 1;
				if (nextColIdx < colOrder.length) setEditCell({
					rowId: filtered[rowIdx]._id,
					key: colOrder[nextColIdx]
				});
				else {
					const nextRowIdx = rowIdx + 1;
					if (nextRowIdx < filtered.length) setEditCell({
						rowId: filtered[nextRowIdx]._id,
						key: colOrder[0]
					});
				}
			}
		} else if (e.key === "Enter") {
			e.preventDefault();
			setEditCell(null);
		} else if (e.key === "Escape") {
			e.preventDefault();
			setEditCell(null);
		}
	}, [filtered]);
	const change = (0, import_react.useCallback)((id, key, val) => {
		setRows((prev) => prev.map((r) => r._id === id ? {
			...r,
			[key]: val
		} : r));
		setDirtyIds((prev) => /* @__PURE__ */ new Set([...prev, id]));
		setSavedIds((prev) => {
			const s = new Set(prev);
			s.delete(id);
			return s;
		});
	}, []);
	const handlePaste = (0, import_react.useCallback)((e, rowIdx, colKey) => {
		const text = e.clipboardData.getData("text/plain");
		if (!text.includes("	") && !text.includes("\n")) return;
		e.preventDefault();
		const pasteRows = text.replace(/\r/g, "").split("\n").filter((l) => l !== "");
		const colOrder = EDIT_COLS.map((c) => c.key);
		const startColIdx = colOrder.indexOf(colKey);
		setRows((prev) => {
			const next = [...prev];
			const globalStartIdx = prev.findIndex((r) => r._id === filtered[rowIdx]?._id);
			pasteRows.forEach((line, ri) => {
				const gIdx = globalStartIdx + ri;
				if (gIdx >= next.length) return;
				line.split("	").forEach((val, ci) => {
					const cIdx = startColIdx + ci;
					if (cIdx >= colOrder.length) return;
					const col = EDIT_COLS[cIdx];
					if (!col) return;
					next[gIdx] = {
						...next[gIdx],
						[col.key]: val.trim()
					};
					setDirtyIds((d) => /* @__PURE__ */ new Set([...d, next[gIdx]._id]));
				});
			});
			return next;
		});
	}, [filtered]);
	const handleSave = async () => {
		const dirtyRows = rows.filter((r) => dirtyIds.has(r._id));
		if (!dirtyRows.length) return;
		await onSave?.(dirtyRows);
		setSavedIds(/* @__PURE__ */ new Set([...savedIds, ...dirtyIds]));
		setDirtyIds(/* @__PURE__ */ new Set());
	};
	const dragStart = (idx) => setDragIdx(idx);
	const dragOver = (e, idx) => {
		e.preventDefault();
		setOverIdx(idx);
	};
	const drop = () => {
		if (dragIdx === null || overIdx === null || dragIdx === overIdx) {
			setDragIdx(null);
			setOverIdx(null);
			return;
		}
		setRows((prev) => {
			const next = [...prev];
			const [moved] = next.splice(dragIdx, 1);
			next.splice(overIdx, 0, moved);
			return next;
		});
		setDragIdx(null);
		setOverIdx(null);
	};
	const rowBg = (id, i) => {
		if (dirtyIds.has(id)) return "rgba(245,158,11,0.08)";
		if (savedIds.has(id)) return "rgba(16,185,129,0.08)";
		return i % 2 === 0 ? "#fff" : "#F9FAFB";
	};
	const totalW = READ_COLS.reduce((a, c) => a + c.w, 0) + EDIT_COLS.reduce((a, c) => a + c.w, 0) + 32;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: { fontFamily: "'Inter', sans-serif" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					alignItems: "center",
					gap: "10px",
					padding: "10px 0 10px",
					flexWrap: "wrap"
				},
				children: [
					searchText === void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: "6px",
							background: "#F1F5F9",
							borderRadius: "8px",
							padding: "5px 10px",
							flex: "0 0 260px"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							size: 13,
							style: { color: "#94A3B8" }
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: search,
							onChange: (e) => setSearch(e.target.value),
							placeholder: "Search plants, state, fuel…",
							style: {
								border: "none",
								background: "transparent",
								outline: "none",
								fontSize: "0.78rem",
								color: "#374151",
								width: "100%"
							}
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							fontSize: "0.72rem",
							color: "#64748B",
							marginLeft: "4px"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								style: {
									fontWeight: 700,
									color: "#0F172A"
								},
								children: filtered.length
							}),
							"/",
							rows.length,
							" plants \xA0·\xA0",
							dirtyIds.size > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								style: {
									color: "#F59E0B",
									fontWeight: 700
								},
								children: [dirtyIds.size, " unsaved"]
							}),
							savedIds.size > 0 && dirtyIds.size === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								style: {
									color: "#10B981",
									fontWeight: 700
								},
								children: "✓ All saved"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							marginLeft: "auto",
							display: "flex",
							gap: "8px"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									setRows(data.map((r, i) => {
										const row = normalizeMappingRow(r);
										return {
											...row,
											_id: row.plant_id + "_" + (row.STAGE_ID || i)
										};
									}));
									setDirtyIds(/* @__PURE__ */ new Set());
								},
								disabled: dirtyIds.size === 0,
								style: {
									display: "flex",
									alignItems: "center",
									gap: "5px",
									background: dirtyIds.size > 0 ? "#F8FAFC" : "#F1F5F9",
									border: "1px solid #E2E8F0",
									borderRadius: "8px",
									padding: "6px 12px",
									fontSize: "0.75rem",
									color: dirtyIds.size > 0 ? "#64748B" : "#CBD5E1",
									cursor: dirtyIds.size > 0 ? "pointer" : "not-allowed"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 12 }), " Revert"]
							}),
							onExport && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: onExport,
								style: {
									display: "flex",
									alignItems: "center",
									gap: "5px",
									background: "#F8FAFC",
									border: "1px solid #E2E8F0",
									borderRadius: "8px",
									padding: "6px 12px",
									fontSize: "0.75rem",
									color: "#374151",
									cursor: "pointer"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 12 }), " Export"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handleSave,
								disabled: dirtyIds.size === 0 || loading,
								style: {
									display: "flex",
									alignItems: "center",
									gap: "5px",
									background: dirtyIds.size > 0 ? "#022726" : "#94A3B8",
									border: "none",
									borderRadius: "8px",
									padding: "6px 16px",
									fontSize: "0.75rem",
									color: "#fff",
									cursor: dirtyIds.size > 0 ? "pointer" : "not-allowed",
									fontWeight: 700
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 12 }), loading ? "Saving…" : `Save ${dirtyIds.size > 0 ? `(${dirtyIds.size})` : ""}`]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					gap: "14px",
					marginBottom: "8px",
					fontSize: "0.68rem"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: "4px"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: {
							width: 10,
							height: 10,
							borderRadius: 2,
							background: "rgba(245,158,11,0.3)",
							display: "inline-block"
						} }), "Unsaved"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: "4px"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: {
							width: 10,
							height: 10,
							borderRadius: 2,
							background: "rgba(16,185,129,0.25)",
							display: "inline-block"
						} }), "Saved"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						style: { color: "#94A3B8" },
						children: "Ctrl+V to paste from Excel into editable cells"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: {
					overflowX: "auto",
					overflowY: "auto",
					maxHeight,
					borderRadius: "10px",
					border: "1px solid #E5E7EB",
					boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					style: {
						borderCollapse: "collapse",
						tableLayout: "fixed",
						width: totalW,
						minWidth: "100%"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { style: {
							...stickyHdr,
							width: 32,
							left: 0,
							zIndex: 30,
							background: "#022726"
						} }),
						READ_COLS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							style: {
								...stickyHdr,
								width: c.w,
								minWidth: c.w
							},
							children: c.label
						}, c.key)),
						EDIT_COLS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							style: {
								...editHdr,
								width: c.w,
								minWidth: c.w
							},
							children: c.label
						}, c.key))
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [filtered.map((row, ri) => {
						dirtyIds.has(row._id);
						savedIds.has(row._id);
						const isDragging = dragIdx === ri;
						const isOver = overIdx === ri;
						const bg = rowBg(row._id, ri);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							onDragOver: (e) => dragOver(e, ri),
							onDrop: drop,
							style: {
								background: bg,
								outline: isOver ? "2px solid #10B981" : "none",
								opacity: isDragging ? .5 : 1,
								transition: "opacity 0.15s"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									draggable: true,
									onDragStart: () => dragStart(ri),
									onDragEnd: () => {
										setDragIdx(null);
										setOverIdx(null);
									},
									title: "Drag to reorder row",
									style: {
										...cell,
										width: 32,
										textAlign: "center",
										color: "#CBD5E1",
										cursor: "grab",
										userSelect: "none"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GripVertical, { size: 12 })
								}),
								READ_COLS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									title: String(row[c.key] ?? ""),
									style: {
										...cell,
										width: c.w,
										minWidth: c.w,
										background: bg,
										fontWeight: c.key === "plant_name" ? 600 : 400,
										color: c.key === "plant_name" ? "#0F172A" : "#374151"
									},
									children: c.key === "stage_installed_capacity" ? row[c.key] || row.installed_capacity || "" : row[c.key] ?? ""
								}, c.key)),
								EDIT_COLS.map((c) => {
									const isEditing = editCell?.rowId === row._id && editCell?.key === c.key;
									if (c.type === "select") {
										const val = row[c.key] || c.options[0];
										const clr = SOURCE_COLOR[val] || "#64748B";
										const isSelected = editCell?.rowId === row._id && editCell?.key === c.key;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: {
												...cell,
												width: c.w,
												minWidth: c.w,
												background: bg
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
												id: `select-${row._id}-${c.key}`,
												value: val,
												onChange: (e) => change(row._id, c.key, e.target.value),
												onFocus: () => setEditCell({
													rowId: row._id,
													key: c.key
												}),
												onKeyDown: (e) => handleKeyDown(e, ri, c.key),
												style: {
													width: "100%",
													border: isSelected ? "1.5px solid #3B82F6" : "none",
													background: isSelected ? "#EFF6FF" : `${clr}18`,
													color: clr,
													fontWeight: 700,
													fontSize: "0.7rem",
													borderRadius: "4px",
													padding: "2px 4px",
													cursor: "pointer",
													outline: "none"
												},
												children: c.options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: o,
													children: o
												}, o))
											})
										}, c.key);
									}
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										style: {
											...cell,
											width: c.w,
											minWidth: c.w,
											background: isEditing ? "#EFF6FF" : bg,
											cursor: "text",
											borderLeft: isEditing ? "2px solid #3B82F6" : cell.borderRight
										},
										onClick: () => setEditCell({
											rowId: row._id,
											key: c.key
										}),
										onPaste: (e) => handlePaste(e, ri, c.key),
										children: isEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											ref: inputRef,
											list: c.listId || void 0,
											value: row[c.key] ?? "",
											onChange: (e) => change(row._id, c.key, e.target.value),
											onBlur: () => setEditCell(null),
											onKeyDown: (e) => handleKeyDown(e, ri, c.key),
											onPaste: (e) => {
												handlePaste(e, ri, c.key);
											},
											style: {
												width: "100%",
												border: "none",
												background: "transparent",
												outline: "none",
												fontSize: "0.75rem",
												color: "#1E293B",
												fontFamily: "inherit"
											}
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											style: {
												color: row[c.key] ? "#1E293B" : "#CBD5E1",
												fontStyle: row[c.key] ? "normal" : "italic"
											},
											children: row[c.key] || "—"
										})
									}, c.key);
								})
							]
						}, row._id);
					}), filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						colSpan: READ_COLS.length + EDIT_COLS.length + 1,
						style: {
							...cell,
							textAlign: "center",
							color: "#94A3B8",
							padding: "32px",
							fontStyle: "italic"
						},
						children: loading ? "Loading plants…" : "No plants found"
					}) })] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
				id: "curve-actual-headers",
				children: curveHeaders.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: item.header,
					children: `${item.column}: ${item.header}`
				}, `${item.column}-${item.header}`))
			})
		]
	});
}
export { PlantMappingGrid as t };
